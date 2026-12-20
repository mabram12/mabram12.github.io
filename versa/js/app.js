import { parseAny, guessTitle, searchLyrics, linesFromRecord, lineAt, scoreRecord } from './lyrics.js';
import { LANGS, langName, translateLines, translateText, defaultTarget } from './translate.js';
import { spotifyTrackId, youtubeId, spotifySource, youtubeSource, audioSource, clockSource, oembedTitle } from './sources.js';
import { DEMOS, demoSong } from './demo.js';
import { readTags } from './id3.js';
import { makeYouTubeSearch } from './ytsearch.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// ---------------- storage (localStorage prefix "versa.", audio files in IndexedDB) ----------------
const P = 'versa.';
const store = {
  get(k, d) { try { const v = localStorage.getItem(P + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { toast('This browser is out of storage space. Delete a song or two.'); } },
};
let songs = store.get('songs', []);
const prefs = Object.assign({ target: defaultTarget(), mode: 'both', rom: true, fs: 1 }, store.get('prefs', {}));
const savePrefs = () => store.set('prefs', prefs);
let saveTimer = null;
const saveSongs = (now) => { clearTimeout(saveTimer); if (now) store.set('songs', songs); else saveTimer = setTimeout(() => store.set('songs', songs), 400); };
const blobs = new Map(); // audio files picked this session
const findSong = (id) => songs.find((s) => s.id === id);

const idb = (() => {
  let p;
  const open = () => (p = p || new Promise((res, rej) => {
    const r = indexedDB.open('versa-audio', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('files');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('files', mode);
      const req = fn(t.objectStore('files'));
      t.oncomplete = () => res(req && req.result);
      t.onerror = () => rej(t.error);
    });
  };
  return { put: (k, v) => tx('readwrite', (s) => s.put(v, k)), get: (k) => tx('readonly', (s) => s.get(k)), del: (k) => tx('readwrite', (s) => s.delete(k)) };
})();

let toastTimer = null;
function toast(msg, action) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (action ? ` <button class="btn small" id="toast-act">${esc(action.label)}</button>` : '');
  t.hidden = false;
  if (action) $('#toast-act').onclick = () => { t.hidden = true; action.run(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), action ? 6000 : 4000);
}

// ---------------- language picker ----------------
const targetSel = $('#target');
targetSel.innerHTML = LANGS.map(([c, n]) => `<option value="${c}">${n}</option>`).join('');
targetSel.value = prefs.target;
targetSel.onchange = () => {
  prefs.target = targetSel.value;
  savePrefs();
  if (current) { renderLines(); translateCurrent(); paintHead(); } else renderMine();
};
const sameLang = (a, b) => !!a && !!b && a.split('-')[0] === b.split('-')[0];

// ---------------- home ----------------
const SRC_ICON = { spotify: '🎧', youtube: '▶️', file: '🎵', clock: '⏱️' };
const SRC_NAME = { spotify: 'Spotify', youtube: 'YouTube', file: 'Audio file', clock: 'Timer' };
function renderMine() {
  const list = [...songs].sort((a, b) => (b.opened || b.created || 0) - (a.opened || a.created || 0));
  $('#mine').innerHTML = list.length
    ? '<h2>Your songs</h2>' + list.map((s) => `<a class="songcard" href="#/s/${encodeURIComponent(s.id)}">
        <span class="art">${SRC_ICON[s.source && s.source.kind] || '🎵'}</span>
        <span class="t"><b>${esc(s.title || 'Untitled')}</b><small>${esc(s.artist || SRC_NAME[s.source && s.source.kind] || '')}</small>
        <small>${s.lang ? esc(langName(s.lang)) + ' → ' + esc(langName(prefs.target)) : s.lines && s.lines.length ? 'Not translated yet' : 'No lyrics yet'}</small></span>
        <button class="del" data-del="${esc(s.id)}" aria-label="Delete ${esc(s.title)}" title="Delete">✕</button></a>`).join('')
    : '<h2>Your songs</h2><div class="empty">Songs you import show up here. Search for one above, paste a link, or try a demo.</div>';
}
$('#mine').addEventListener('click', (e) => {
  const b = e.target.closest('[data-del]');
  if (!b) return;
  e.preventDefault();
  const i = songs.findIndex((s) => s.id === b.dataset.del);
  if (i < 0) return;
  const [gone] = songs.splice(i, 1);
  saveSongs(true);
  renderMine();
  toast(`Deleted “${gone.title}”.`, { label: 'Undo', run: () => { songs.splice(i, 0, gone); saveSongs(true); renderMine(); } });
  if (gone.source && gone.source.kind === 'file') setTimeout(() => { if (!findSong(gone.id)) idb.del(gone.id).catch(() => {}); }, 6500);
});

function recSnippet(r) {
  const txt = (r.syncedLyrics || r.plainLyrics || '').split('\n').map((l) => l.replace(/\[[^\]]*\]/g, '').trim()).filter(Boolean);
  return txt.slice(0, 2).join(' / ');
}
function recButton(r, i) {
  return `<button class="res" type="button" data-rec="${i}"><span class="t"><b>${esc(r.trackName)}</b><small>${esc(r.artistName)}${r.albumName ? ' · ' + esc(r.albumName) : ''}${r.duration ? ' · ' + fmt(r.duration) : ''}</small><span class="snip">${esc(recSnippet(r))}</span></span>
    <span class="pill ${r.syncedLyrics ? 'good' : ''}">${r.syncedLyrics ? 'Synced' : 'Lyrics only'}</span></button>`;
}

let homeRecs = [];
async function searchText(q) {
  const g = guessTitle(q);
  const res = $('#results');
  res.innerHTML = '<div class="muted">Searching lyrics…</div>';
  try {
    homeRecs = (await searchLyrics({ title: q })).slice(0, 12);
    if (!homeRecs.length && g.artist) homeRecs = (await searchLyrics(g)).slice(0, 12);
  } catch {
    res.innerHTML = '<div class="empty">Couldn\'t reach the lyrics database. Check your connection and try again, or paste the lyrics yourself.</div>';
    return;
  }
  res.innerHTML = homeRecs.length
    ? `<h2>Pick your song</h2>${homeRecs.map(recButton).join('')}`
    : `<div class="empty">No lyrics found for “${esc(q)}”. Try the song title with the artist, or <button class="btn small" id="res-paste">paste the lyrics</button>.</div>`;
  const pb = $('#res-paste');
  if (pb) pb.onclick = () => openPaste(q);
}
$('#results').addEventListener('click', (e) => {
  const b = e.target.closest('[data-rec]');
  if (!b) return;
  const r = homeRecs[Number(b.dataset.rec)];
  const song = newSong({ id: 'l-' + r.id, title: r.trackName, artist: r.artistName, source: { kind: 'clock' } });
  applyRecord(song, r);
  saveSongs(true);
  $('#results').innerHTML = '';
  $('#q').value = '';
  go(song.id);
});

function newSong(o) {
  let s = findSong(o.id);
  if (s) return s;
  s = Object.assign({ title: '', artist: '', lines: [], synced: false, offset: 0, tx: {}, created: Date.now() }, o);
  songs.push(s);
  return s;
}
const go = (id) => { location.hash = '#/s/' + encodeURIComponent(id); };

function handleLink(str) {
  const sp = spotifyTrackId(str), yt = youtubeId(str);
  if (!sp && !yt) {
    if (/spotify\.link\/|spotify\.app\.link\//.test(str || '')) { toast('Open that link in Spotify, then use Share › Copy song link and paste it here.'); return true; }
    return false;
  }
  const kind = sp ? 'spotify' : 'youtube', id = sp || yt;
  const song = newSong({ id: `${kind}-${id}`, source: { kind, id } });
  saveSongs(true);
  go(song.id);
  return true;
}

// ---- YouTube search inside the app (official YouTube Data API; needs a free key) ----
const yts = makeYouTubeSearch(P);
const yt = { q: '', results: null, loading: false, error: '', setup: false };
const cleanVideoTitle = (t) => t.replace(/\s*[([][^)\]]*(official|video|audio|lyric|visuali[sz]er|hd|4k|remaster|mv)[^)\]]*[)\]]/gi, '').replace(/\s+/g, ' ').trim();
function renderYt() {
  const q = yt.q;
  const box = $('#yt');
  box.hidden = !q && !yt.setup;
  if (box.hidden) return;
  let html = `<div class="yt-head"><h2>On YouTube</h2>
    ${yt.results || yt.error || yt.loading ? '' : `<button class="btn small" id="yt-go" type="button">Search YouTube for “${esc(q)}”</button>`}
    ${yt.loading ? '<span class="muted">Searching YouTube…</span>' : ''}
    ${yts.userKey() ? '<button class="linkish" id="yt-key" type="button">Change key</button>' : ''}</div>`;
  if (yt.setup) {
    html += `<div class="yt-setup">
      ${yt.error ? `<p class="warn">${esc(yt.error)}</p>` : ''}<p><b>One-time setup.</b> YouTube only lets apps search with a free API key, so Versa needs one before it can search.</p>
      <ol class="fine">
        <li>Open <a href="https://console.cloud.google.com/apis/library/youtube.googleapis.com" target="_blank" rel="noopener">YouTube Data API v3</a> in Google Cloud (sign in with any Google account) and tap <b>Enable</b>.</li>
        <li>Go to <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">Credentials</a>, then <b>Create credentials › API key</b>.</li>
        <li>Optional but safer: under the key's restrictions choose <b>Websites</b> and add <code>${esc(location.origin)}/*</code>.</li>
        <li>Copy the key and paste it here. It stays in this browser only.</li>
      </ol>
      <div class="yt-keyrow"><input id="yt-keyin" type="text" placeholder="Paste your API key (starts with AIza)" autocomplete="off" spellcheck="false" value="${esc(yts.userKey() ? yts.getKey() : '')}">
      <button class="btn small primary" id="yt-save" type="button">Save</button>${yts.userKey() ? '<button class="btn small" id="yt-del" type="button">Remove</button>' : ''}</div>
      <p class="fine muted">Free allowance: about 100 searches a day. You can always paste a YouTube link instead.</p>
    </div>`;
  } else if (yt.error) html += `<p class="muted">${esc(yt.error)}</p>`;
  else if (yt.results) {
    html += yt.results.length ? `<div class="yt-list">${yt.results.map((r) => `<button class="yt-item" type="button" data-id="${r.id}" data-title="${esc(r.title)}">
      <span class="yt-thumb"><img loading="lazy" alt="" src="${esc(r.thumb)}">${r.duration ? `<span class="yt-dur">${r.duration}</span>` : ''}</span>
      <span class="yt-meta"><b>${esc(r.title)}</b><span class="muted fine">${esc(r.channel)}</span></span></button>`).join('')}</div>`
      : '<p class="muted">No playable videos found. Try other words.</p>';
  }
  box.innerHTML = html;
}
async function runYt(q, ask) {
  yt.q = q; yt.results = null; yt.error = '';
  if (!yts.hasKey()) { yt.setup = !!ask; renderYt(); return; }
  yt.setup = false; yt.loading = true; renderYt();
  try { yt.results = await yts.search(q); } catch (e) { yt.error = e.message; if (e.status === 400) yt.setup = true; }
  yt.loading = false; renderYt();
}
$('#yt').addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('#yt-go')) { runYt(yt.q, true); return; }
  if (t.closest('#yt-key')) { yt.setup = !yt.setup; renderYt(); return; }
  if (t.closest('#yt-save')) { const k = $('#yt-keyin').value.trim(); if (!/^AIza[0-9A-Za-z_-]{30,}$/.test(k)) { toast('That doesn’t look like an API key. It starts with AIza.'); return; } yts.setKey(k); runYt(yt.q, true); return; }
  if (t.closest('#yt-del')) { yts.setKey(''); yt.results = null; renderYt(); return; }
  const it = t.closest('.yt-item');
  if (it) {
    const g = guessTitle(cleanVideoTitle(it.dataset.title));
    const song = newSong({ id: 'youtube-' + it.dataset.id, source: { kind: 'youtube', id: it.dataset.id }, title: g.title || '', artist: g.artist || '' });
    saveSongs(true);
    $('#q').value = '';
    go(song.id);
  }
});

$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#q').value.trim();
  if (!q) return;
  if (handleLink(q)) { $('#q').value = ''; return; }
  searchText(q);
  runYt(q, false);
});
$('#q').addEventListener('paste', (e) => {
  const t = (e.clipboardData || window.clipboardData).getData('text');
  if (handleLink(t)) { e.preventDefault(); $('#q').value = ''; }
});

async function importFile(file, intoSong) {
  if (!file) return;
  const tags = await readTags(file);
  const g = guessTitle(file.name);
  const song = intoSong || newSong({ id: 'file-' + Date.now().toString(36), title: (tags && tags.title) || g.title, artist: (tags && tags.artist) || g.artist });
  song.source = { kind: 'file', name: file.name };
  blobs.set(song.id, file);
  try { await idb.put(song.id, file); } catch { toast('This browser couldn\'t store the file, so you\'ll need to choose it again next time.'); }
  saveSongs(true);
  if (intoSong) openSong(song.id, true); else go(song.id);
}
$('#file').addEventListener('change', (e) => { importFile(e.target.files[0]); e.target.value = ''; });

document.querySelectorAll('[data-demo]').forEach((b) => (b.onclick = () => {
  const d = DEMOS.find((x) => x.id === b.dataset.demo);
  const existing = findSong(d.id);
  if (!existing) { songs.push(demoSong(d)); saveSongs(true); }
  go(d.id);
}));

// ---------------- paste lyrics ----------------
function openPaste(title = '') {
  const g = guessTitle(title);
  $('#p-title').value = (current && current.title) || g.title || '';
  $('#p-artist').value = (current && current.artist) || g.artist || '';
  $('#p-text').value = '';
  $('#dlg-paste').showModal();
}
$('#paste-btn').onclick = () => { if (current) closeSong(); openPaste(); };
$('#dlg-paste').addEventListener('close', () => {
  if ($('#dlg-paste').returnValue !== 'ok') return;
  const text = $('#p-text').value;
  const lines = parseAny(text);
  if (!lines.length) return;
  const target = current || newSong({ id: 'paste-' + Date.now().toString(36), source: { kind: 'clock' } });
  target.title = $('#p-title').value.trim() || target.title || 'Untitled';
  target.artist = $('#p-artist').value.trim();
  setLines(target, lines, lines[0].t != null);
  target.lrclibId = null;
  saveSongs(true);
  if (current === target) openSong(target.id, true); else go(target.id);
});

// ---------------- song model helpers ----------------
function setLines(song, lines, synced) {
  song.lines = lines.map((l) => ({ t: l.t, text: l.text }));
  song.synced = synced;
  song.lang = '';
  song.noLyrics = false;
}
function applyRecord(song, rec) {
  const { lines, synced } = linesFromRecord(rec);
  setLines(song, lines, synced);
  song.lrclibId = rec.id;
  if (!song.title) song.title = rec.trackName;
  if (!song.artist) song.artist = rec.artistName;
  if (rec.duration) song.duration = rec.duration;
  song.offset = 0;
}

// ---------------- song view ----------------
let current = null, src = null, embed = null, idx = -2, abortTx = null, raf = 0;
let userScrollAt = 0, ts = null, lineEls = [], byText = new Map();

function closeSong() {
  if (embed) embed.destroy();
  if (src && src !== embed) src.destroy();
  embed = src = null;
  if (abortTx) abortTx.abort();
  abortTx = null;
  cancelAnimationFrame(raf);
  current = null;
  ts = null;
  exitFocus();
  $('#word').hidden = true;
}

function openSong(id, reload) {
  const song = findSong(id);
  if (!song) { location.hash = '#/'; return; }
  if (current === song && !reload) return;
  closeSong();
  current = song;
  song.opened = Date.now();
  saveSongs();
  $('#home').hidden = true;
  $('#song').hidden = false;
  window.scrollTo(0, 0);
  idx = -2;
  paintHead();
  setupSource();
  renderLines();
  paintPrefs();
  if (!song.lines.length && !song.noLyrics) findLyrics(song);
  else translateCurrent();
  loop();
}

function paintHead() {
  const s = current;
  if (!s) return;
  $('#s-title').textContent = s.title || (s.source && s.source.kind === 'spotify' ? 'Spotify song' : s.source && s.source.kind === 'youtube' ? 'YouTube video' : 'Untitled');
  const bits = [];
  if (s.artist) bits.push(s.artist);
  if (s.lang) bits.push(`${langName(s.lang)} → ${langName(prefs.target)}`);
  $('#s-sub').textContent = bits.join(' · ');
  document.title = (s.title || 'Song') + ' · Versa';
  const rec = s.lrclibId ? 'Lyrics from LRCLIB.' : s.demo ? 'Public-domain demo, playing on the built-in timer.' : s.lines.length ? 'Your own lyrics.' : '';
  $('#song-foot').innerHTML = `${esc(rec)} ${s.lines.length ? '<button class="btn small" id="f-pick">Wrong lyrics?</button> <button class="btn small" id="f-paste">Paste my own</button>' : ''}`;
  const fp = $('#f-pick'); if (fp) fp.onclick = () => openPicker();
  const fq = $('#f-paste'); if (fq) fq.onclick = () => openPaste();
}

function note(html) { const n = $('#note'); n.hidden = !html; n.innerHTML = html || ''; }

function onSrc(s) {
  if (!current) return;
  if (s === embed) {
    if (s.kind === 'youtube' && s.title && !current.title) {
      const g = guessTitle(s.title);
      current.title = g.title;
      current.artist = current.artist || g.artist || cleanAuthor(s.author);
      saveSongs();
      paintHead();
      if (!current.lines.length) findLyrics(current);
    }
    if (s.status === 'nocontrol' || s.status === 'embedblocked') useTimerFor(s);
    else if (s.kind === 'spotify' && s.preview) note('Spotify is only giving this browser a <b>30-second preview</b>. Log in at <a href="https://open.spotify.com" target="_blank" rel="noopener">open.spotify.com</a> in this browser for the full song, or play it in the Spotify app and switch Audio to <b>Somewhere else</b>.');
    if (s.duration && !current.duration) { current.duration = s.duration; saveSongs(); }
  }
  paintPlay();
}
function useTimerFor(s) {
  if (src !== embed) return;
  src = clockSource(document.createElement('div'), onSrc, { duration: current.duration });
  note(s.status === 'embedblocked'
    ? 'This video\'s owner doesn\'t allow it to play inside other apps. Play it on YouTube, press ▶ here when it starts, then tap any line to line the lyrics up.'
    : 'Versa can\'t follow this player directly. Press play on it and ▶ here at the same time, then tap the line being sung to line them up.');
}
const cleanAuthor = (a) => (a || '').replace(/VEVO$/i, '').replace(/\s*-\s*Topic$/i, '').trim();

async function setupSource() {
  const s = current;
  const host = $('#player-host');
  note('');
  const k = (s.source && s.source.kind) || 'clock';
  if (k === 'spotify') embed = src = spotifySource(host, s.source.id, onSrc);
  else if (k === 'youtube') embed = src = youtubeSource(host, s.source.id, onSrc);
  else if (k === 'file') {
    embed = src = clockSource(host, onSrc, { duration: s.duration });
    let blob = blobs.get(s.id);
    if (!blob) { try { blob = await idb.get(s.id); } catch { blob = null; } }
    if (current !== s) return;
    if (blob instanceof Blob) {
      embed = src = audioSource(host, blob, (x) => { if (x.duration && !s.duration) { s.duration = x.duration; saveSongs(); } onSrc(x); });
    } else note(`The audio file${s.source.name ? ` “${esc(s.source.name)}”` : ''} isn't saved in this browser. <label class="btn small"><input type="file" accept="audio/*,video/*" hidden id="refile">Choose it again</label> or use the timer below.`);
    const rf = $('#refile'); if (rf) rf.onchange = (e) => importFile(e.target.files[0], s);
  } else {
    embed = src = clockSource(host, onSrc, { duration: s.duration });
    if (s.lines.length && s.synced) note(s.demo
      ? 'Demo: press ▶ to start the timer. The highlighted line shows what is being sung. Tap any line to jump to it, or a word in the highlighted line to look it up.'
      : 'Playing the song somewhere else? Press ▶ when it starts, then tap the line being sung to line them up. Or connect it with 🔊 Audio.');
  }
  if (k !== 'spotify' && k !== 'youtube') {
    // metadata-only lookups for links happen in findLyrics; nothing else to do
  }
  paintPlay();
}

function paintPlay() {
  const playing = !!(src && src.playing);
  $('#play').textContent = playing ? '❚❚' : '▶';
  $('#play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  $('#f-play').textContent = playing ? '❚❚' : '▶';
  const d = (src && src.duration) || (current && current.duration);
  $('#dur').textContent = d ? fmt(d) : '';
}
const togglePlay = () => { if (!src) return; if (src.playing) src.pause(); else src.play(); setTimeout(paintPlay, 50); };
$('#play').onclick = togglePlay;
$('#f-play').onclick = togglePlay;

// ---------------- lyrics lookup ----------------
async function findLyrics(song) {
  const st = $('#status');
  st.hidden = false;
  if (!song.title && song.source && (song.source.kind === 'spotify' || song.source.kind === 'youtube')) {
    st.textContent = 'Getting the song name…';
    const o = await oembedTitle(song.source.kind, song.source.id);
    if (current !== song) return;
    if (o && o.title) {
      if (song.source.kind === 'youtube') { const g = guessTitle(o.title); song.title = g.title; song.artist = g.artist || cleanAuthor(o.author); }
      else song.title = o.title;
      saveSongs();
      paintHead();
    }
  }
  if (!song.title) {
    st.innerHTML = 'Couldn\'t get the song name from the link yet. <button class="btn small" id="st-pick">Search lyrics</button> <button class="btn small" id="st-paste">Paste lyrics</button>';
    wireStatus();
    return;
  }
  st.textContent = `Looking for the lyrics of “${song.title}”…`;
  let recs;
  try { recs = await searchLyrics({ title: song.title, artist: song.artist, duration: song.duration }); } catch {
    if (current !== song) return;
    st.innerHTML = 'Couldn\'t reach the lyrics database. <button class="btn small" id="st-retry">Try again</button> <button class="btn small" id="st-paste">Paste lyrics</button>';
    wireStatus();
    return;
  }
  if (current !== song) return;
  const best = recs[0];
  if (best && scoreRecord(best, song) >= 6) {
    applyRecord(song, best);
    saveSongs(true);
    st.hidden = true;
    paintHead();
    renderLines();
    translateCurrent();
    if (!song.source || song.source.kind === 'clock') setupSource();
    return;
  }
  song.noLyrics = !recs.length;
  saveSongs();
  pickRecs = recs.slice(0, 8);
  st.innerHTML = recs.length
    ? `Which one is it? <button class="btn small" id="st-pick">Search differently</button> <button class="btn small" id="st-paste">Paste lyrics</button><div class="results">${pickRecs.map(recButton).join('')}</div>`
    : `No lyrics found for “${esc(song.title)}”${song.artist ? ' by ' + esc(song.artist) : ''}. <button class="btn small" id="st-pick">Search differently</button> <button class="btn small" id="st-paste">Paste lyrics</button>`;
  wireStatus();
}
let pickRecs = [];
function wireStatus() {
  const st = $('#status');
  const r = $('#st-retry'); if (r) r.onclick = () => findLyrics(current);
  const p = $('#st-pick'); if (p) p.onclick = () => openPicker();
  const q = $('#st-paste'); if (q) q.onclick = () => openPaste();
  st.querySelectorAll('[data-rec]').forEach((b) => (b.onclick = () => chooseRecord(pickRecs[Number(b.dataset.rec)])));
}
function chooseRecord(rec) {
  const s = current;
  if (!s || !rec) return;
  applyRecord(s, rec);
  if (!s.title || /^(Spotify song|YouTube video)$/.test(s.title)) s.title = rec.trackName;
  saveSongs(true);
  $('#status').hidden = true;
  if ($('#dlg-pick').open) $('#dlg-pick').close();
  paintHead();
  renderLines();
  translateCurrent();
}

function openPicker() {
  $('#k-title').value = (current && current.title) || '';
  $('#k-artist').value = (current && current.artist) || '';
  $('#k-list').innerHTML = '';
  $('#dlg-pick').showModal();
  runPicker();
}
async function runPicker() {
  const list = $('#k-list');
  list.innerHTML = '<div class="muted">Searching…</div>';
  try {
    pickRecs = (await searchLyrics({ title: $('#k-title').value.trim(), artist: $('#k-artist').value.trim(), duration: current && current.duration })).slice(0, 10);
    list.innerHTML = pickRecs.length ? pickRecs.map(recButton).join('') : '<div class="muted">Nothing found. Try fewer words, or paste the lyrics.</div>';
  } catch { list.innerHTML = '<div class="muted">Couldn\'t reach the lyrics database.</div>'; }
}
$('#k-search').onclick = runPicker;
$('#k-list').addEventListener('click', (e) => { const b = e.target.closest('[data-rec]'); if (b) chooseRecord(pickRecs[Number(b.dataset.rec)]); });

// ---------------- translation ----------------
async function translateCurrent() {
  const s = current;
  if (!s || !s.lines.length) return;
  const to = prefs.target;
  const cache = (s.tx[to] = s.tx[to] || {});
  if (abortTx) abortTx.abort();
  const ac = (abortTx = new AbortController());
  const texts = s.lines.map((l) => l.text).filter(Boolean);
  const missing = new Set(texts.filter((t) => !cache[t] && /\p{L}/u.test(t))).size;
  const st = $('#status');
  let done = 0;
  if (missing) { st.hidden = false; st.textContent = `Translating into ${langName(to)}… 0/${missing}`; }
  const res = await translateLines(texts, {
    to, cache, signal: ac.signal,
    onLine(t, r) {
      if (current !== s || prefs.target !== to) return;
      done++;
      st.textContent = `Translating into ${langName(to)}… ${done}/${missing}`;
      for (const i of byText.get(t) || []) paintLineTx(i, r);
      if (r.lang && !s.lang) { s.lang = r.lang; paintHead(); }
      saveSongs();
    },
  });
  if (ac.signal.aborted || current !== s) return;
  if (res.lang) s.lang = res.lang;
  saveSongs(true);
  paintHead();
  paintPrefs();
  if (res.failures) {
    st.hidden = false;
    st.innerHTML = `${res.failures} line${res.failures > 1 ? 's' : ''} couldn't be translated (no connection?). <button class="btn small" id="st-retx">Try again</button>`;
    $('#st-retx').onclick = translateCurrent;
  } else if (sameLang(s.lang, to)) {
    st.hidden = false;
    st.textContent = `This song is already in ${langName(to)}. Pick another language at the top to translate it into.`;
  } else if (/^Translating/.test(st.textContent)) st.hidden = true;
  renderFocus(true);
}

// ---------------- lines ----------------
const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;
function wordsHtml(text) {
  if (!text) return '♪';
  if (!seg) return text.split(/(\s+)/).map((w) => (/\S/.test(w) ? `<span class="w">${esc(w)}</span>` : w)).join('');
  return [...seg.segment(text)].map((x) => (x.isWordLike ? `<span class="w">${esc(x.segment)}</span>` : esc(x.segment))).join('');
}
function renderLines() {
  const s = current;
  const box = $('#lines');
  lineEls = [];
  byText = new Map();
  idx = -2;
  if (!s || !s.lines.length) { box.innerHTML = ''; paintTapsync(); return; }
  const cache = s.tx[prefs.target] || {};
  box.innerHTML = s.lines.map((l, i) => {
    const c = cache[l.text];
    return `<div class="line${l.text ? '' : ' gap'}${l.t != null && !s.synced ? ' stamped' : ''}" data-i="${i}">
      <div class="orig">${wordsHtml(l.text)}</div>
      <div class="rom">${c && c.rom ? esc(c.rom) : ''}</div>
      ${l.text ? `<div class="tr${c ? '' : ' pending'}">${c ? esc(c.tr) : '…'}</div>` : ''}</div>`;
  }).join('');
  lineEls = [...box.children];
  s.lines.forEach((l, i) => { if (!byText.has(l.text)) byText.set(l.text, []); byText.get(l.text).push(i); });
  box.classList.toggle('unsynced', !s.synced);
  paintTapsync();
}
function paintLineTx(i, r) {
  const el = lineEls[i];
  if (!el) return;
  const tr = el.querySelector('.tr');
  if (tr) { tr.textContent = r.tr; tr.classList.remove('pending'); }
  el.querySelector('.rom').textContent = r.rom || '';
  if (i === idx) renderFocus(true);
  if (r.rom) $('#t-rom').hidden = false;
}

function paintPrefs() {
  const box = $('#lines'), f = $('#focus');
  for (const el of [box, f]) {
    el.classList.toggle('m-tr', prefs.mode === 'tr');
    el.classList.toggle('m-orig', prefs.mode === 'orig');
    el.classList.toggle('no-rom', !prefs.rom);
  }
  document.querySelectorAll('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.m === prefs.mode));
  const s = current;
  const hasRom = s && Object.values(s.tx[prefs.target] || {}).some((c) => c.rom);
  const rb = $('#t-rom');
  rb.hidden = !hasRom;
  rb.classList.toggle('on', prefs.rom);
  const base = ((s && s.lang) || '').split('-')[0];
  rb.textContent = base === 'ja' ? 'Romaji' : base === 'zh' ? 'Pinyin' : 'Pronunciation';
  document.documentElement.style.setProperty('--fs', prefs.fs);
  const off = s ? s.offset || 0 : 0;
  $('#off-v').textContent = Math.abs(off) < 0.05 ? 'Lyrics on time' : `Lyrics ${Math.abs(off).toFixed(1)} s ${off > 0 ? 'earlier' : 'later'}`;
}
$('#mode').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; prefs.mode = b.dataset.m; savePrefs(); paintPrefs(); };
$('#t-rom').onclick = () => { prefs.rom = !prefs.rom; savePrefs(); paintPrefs(); };
$('#sz-minus').onclick = () => { prefs.fs = Math.max(0.75, +(prefs.fs - 0.1).toFixed(2)); savePrefs(); paintPrefs(); };
$('#sz-plus').onclick = () => { prefs.fs = Math.min(1.8, +(prefs.fs + 0.1).toFixed(2)); savePrefs(); paintPrefs(); };
const nudge = (d) => { if (!current) return; current.offset = +((current.offset || 0) + d).toFixed(2); saveSongs(); paintPrefs(); };
$('#off-plus').onclick = () => nudge(0.5);
$('#off-minus').onclick = () => nudge(-0.5);

const songTime = () => (src ? src.time() + ((current && current.offset) || 0) : 0);

function loop() {
  cancelAnimationFrame(raf);
  const tick = () => {
    if (!current) return;
    const t = songTime();
    $('#pos').textContent = fmt(t);
    if (current.synced && !ts) {
      const i = lineAt(current.lines, t + 0.15);
      if (i !== idx) setNow(i);
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  paintPlay();
}
// slow poll keeps the play button honest for sources that don't push changes
setInterval(() => { if (current) paintPlay(); }, 500);

function setNow(i) {
  const prev = idx;
  idx = i;
  lineEls.forEach((el, k) => { el.classList.toggle('now', k === i); el.classList.toggle('past', k < i); });
  if (i >= 0 && lineEls[i] && Date.now() - userScrollAt > 4000) {
    lineEls[i].scrollIntoView({ block: 'center', behavior: Math.abs(i - prev) > 3 ? 'auto' : 'smooth' });
  }
  renderFocus();
}

// user scrolling pauses auto-follow for a few seconds
const markScroll = () => { if (!current || !current.synced) return; userScrollAt = Date.now(); $('#to-now').hidden = false; clearTimeout(markScroll.t); markScroll.t = setTimeout(() => ($('#to-now').hidden = true), 4000); };
window.addEventListener('wheel', markScroll, { passive: true });
window.addEventListener('touchmove', markScroll, { passive: true });
$('#to-now').onclick = () => { userScrollAt = 0; $('#to-now').hidden = true; if (idx >= 0 && lineEls[idx]) lineEls[idx].scrollIntoView({ block: 'center', behavior: 'smooth' }); };

$('#lines').addEventListener('click', (e) => {
  const lineEl = e.target.closest('.line');
  if (!lineEl || !current) return;
  const i = Number(lineEl.dataset.i);
  const w = e.target.closest('.w');
  if (ts) return;
  if (w && (!current.synced || i === idx || !src.playing)) { showWord(w, i); return; }
  const l = current.lines[i];
  if (!current.synced || l.t == null) return;
  src.seek(Math.max(0, l.t - (current.offset || 0) + 0.02));
  if (!src.playing) src.play();
  userScrollAt = 0;
  setNow(i);
  setTimeout(paintPlay, 80);
});

// ---------------- word lookup ----------------
async function showWord(w, i) {
  const box = $('#word');
  const word = w.textContent;
  const r = w.getBoundingClientRect();
  box.innerHTML = `<b>${esc(word)}</b><div class="muted">Looking up…</div>`;
  box.hidden = false;
  const place = () => {
    const bw = box.offsetWidth, bh = box.offsetHeight;
    box.style.left = Math.max(8, Math.min(innerWidth - bw - 8, r.left)) + 'px';
    box.style.top = (r.bottom + bh + 12 > innerHeight ? r.top - bh - 8 : r.bottom + 8) + 'px';
  };
  place();
  const s = current;
  try {
    const res = await translateText(word, { from: s.lang || 'auto', to: prefs.target, dict: true });
    if (box.hidden || box.dataset.word !== word + i) return;
    const line = s.tx[prefs.target] && s.tx[prefs.target][s.lines[i].text];
    box.innerHTML = `<b>${esc(word)}</b>${res.rom && res.rom.toLowerCase() !== word.toLowerCase() ? ` <span class="muted">${esc(res.rom)}</span>` : ''}
      <div class="wt">${esc(res.text)}</div>
      ${res.dict.slice(0, 3).map((d) => `<div class="pos">${esc(d.pos)}</div><div>${d.terms.map(esc).join(', ')}</div>`).join('')}
      ${line ? `<div class="pos">In this line</div><div class="muted">${esc(line.tr)}</div>` : ''}`;
  } catch { box.innerHTML = `<b>${esc(word)}</b><div class="muted">Couldn't look this up right now.</div>`; }
  place();
}
document.addEventListener('click', (e) => {
  const box = $('#word');
  const w = e.target.closest('.w');
  if (w) { const l = w.closest('.line'); box.dataset.word = w.textContent + (l ? l.dataset.i : ''); return; }
  if (!e.target.closest('#word')) box.hidden = true;
}, true);

// ---------------- focus mode ----------------
function enterFocus() { $('#focus').hidden = false; $('#t-focus').classList.add('on'); renderFocus(true); }
function exitFocus() { $('#focus').hidden = true; $('#t-focus').classList.remove('on'); }
$('#t-focus').onclick = () => ($('#focus').hidden ? enterFocus() : exitFocus());
$('#focus-x').onclick = exitFocus;
function renderFocus() {
  if ($('#focus').hidden || !current) return;
  const s = current, cache = s.tx[prefs.target] || {};
  const at = (i) => s.lines[i];
  const cur = at(Math.max(0, idx));
  const show = idx >= 0 ? cur : null;
  const c = show && cache[show.text];
  $('#f-orig').textContent = show ? show.text || '♪' : s.synced ? '…' : 'Focus mode needs synced lyrics';
  $('#f-rom').textContent = c && c.rom ? c.rom : '';
  $('#f-tr').textContent = c ? c.tr : idx < 0 && s.lines[0] ? '' : '';
  const prev = idx > 0 ? at(idx - 1) : null, next = at(idx + 1);
  $('#f-prev').textContent = prev ? (prefs.mode === 'tr' && cache[prev.text] ? cache[prev.text].tr : prev.text) : '';
  $('#f-next').textContent = next ? (prefs.mode === 'tr' && cache[next.text] ? cache[next.text].tr : next.text) : '';
}

// ---------------- tap-sync for plain lyrics ----------------
function paintTapsync() {
  const s = current;
  const box = $('#tapsync');
  const need = s && s.lines.length && s.lines.some((l) => l.t == null);
  box.hidden = !need;
  if (!need) return;
  const anyStamped = s.lines.some((l) => l.t != null);
  $('#ts-start').hidden = !!ts;
  $('#ts-start').textContent = anyStamped ? 'Continue tap-sync' : 'Start tap-sync';
  $('#ts-next').hidden = $('#ts-undo').hidden = $('#ts-cancel').hidden = !ts;
  lineEls.forEach((el, k) => {
    el.classList.toggle('stamped', s.lines[k].t != null);
    el.classList.toggle('next-stamp', !!ts && k === ts.i);
  });
  $('#ts-hint').textContent = ts
    ? `Line ${ts.i + 1} of ${s.lines.length}: tap “Next line” the moment it starts.`
    : 'Start the song, then tap “Next line” (or press Enter) the moment each line begins. Versa remembers the timings.';
}
$('#ts-start').onclick = () => {
  const s = current;
  const first = s.lines.findIndex((l) => l.t == null);
  ts = { i: first };
  if (!src.playing) src.play();
  paintTapsync();
  if (lineEls[first]) lineEls[first].scrollIntoView({ block: 'center', behavior: 'smooth' });
};
function stampNext() {
  const s = current;
  if (!ts || !s) return;
  const prevT = ts.i > 0 ? s.lines[ts.i - 1].t || 0 : 0;
  s.lines[ts.i].t = Math.max(prevT + 0.05, +(src.time() - 0.15).toFixed(2));
  s.offset = 0;
  ts.i++;
  s.synced = true;
  if (ts.i >= s.lines.length) {
    ts = null;
    toast('All lines synced. Versa will follow along from now on.');
    renderLines();
  } else {
    paintTapsync();
    if (lineEls[ts.i]) lineEls[ts.i].scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  saveSongs();
}
$('#ts-next').onclick = stampNext;
$('#ts-undo').onclick = () => {
  const s = current;
  if (!ts || ts.i === 0) return;
  ts.i--;
  s.lines[ts.i].t = null;
  s.synced = s.lines.some((l) => l.t != null);
  saveSongs();
  paintTapsync();
};
$('#ts-cancel').onclick = () => { ts = null; renderLines(); saveSongs(true); };

// ---------------- audio source dialog ----------------
$('#audio-btn').onclick = () => { $('#a-link').value = ''; $('#dlg-audio').showModal(); };
$('#a-link-go').onclick = () => {
  const str = $('#a-link').value;
  const sp = spotifyTrackId(str), yt = youtubeId(str);
  if (!sp && !yt) { toast('That doesn\'t look like a Spotify track or YouTube link.'); return; }
  current.source = sp ? { kind: 'spotify', id: sp } : { kind: 'youtube', id: yt };
  saveSongs(true);
  $('#dlg-audio').close();
  openSong(current.id, true);
};
$('#a-file').onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; $('#dlg-audio').close(); importFile(f, current); };
$('#a-clock').onclick = () => { current.source = { kind: 'clock' }; saveSongs(true); $('#dlg-audio').close(); openSong(current.id, true); };

// ---------------- keyboard ----------------
document.addEventListener('keydown', (e) => {
  if (!current || e.target.closest('input, textarea, select, dialog')) return;
  if (e.key === 'Escape') { exitFocus(); $('#word').hidden = true; }
  else if (ts && (e.key === 'Enter' || e.key === 'ArrowDown')) { e.preventDefault(); stampNext(); }
  else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); togglePlay(); }
  else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && current.synced && !ts) {
    const l = current.lines[Math.max(0, Math.min(current.lines.length - 1, idx + (e.key === 'ArrowRight' ? 1 : -1)))];
    if (l && l.t != null) src.seek(Math.max(0, l.t - (current.offset || 0) + 0.01));
  }
});

// ---------------- routing ----------------
function route() {
  const m = /^#\/s\/(.+)$/.exec(location.hash);
  if (m) { openSong(decodeURIComponent(m[1])); return; }
  closeSong();
  document.title = 'Versa · live song translation';
  $('#song').hidden = true;
  $('#home').hidden = false;
  renderMine();
}
window.addEventListener('hashchange', route);
{
  const qp = new URLSearchParams(location.search);
  const shared = [qp.get('url'), qp.get('text'), qp.get('title')].filter(Boolean).join(' ');
  if (shared) {
    history.replaceState(null, '', location.pathname + location.hash);
    if (!handleLink(shared)) { $('#q').value = shared.slice(0, 120); searchText(shared.slice(0, 120)); }
  }
}
route();
window.versa = { get current() { return current; }, get src() { return src; }, songs: () => songs, setNowIdx: () => idx };
