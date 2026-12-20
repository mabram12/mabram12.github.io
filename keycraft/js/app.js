import { SONGS } from './songs.js';
import { parseSong, midiName, keyName } from './music.js';
import { arrange, textLesson, LEVELS } from './arrange.js';
import { renderScore } from './notation.js';
import { Player } from './synth.js';
import { createSection } from './spotify.js';
import { makeYouTubeSearch } from './ytsearch.js';
import { detectKey, decodeToMono, transcribe, notesToSong, packSong, unpackSong, MAX_SECONDS } from './analyze.js';

const $ = (s) => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem('keycraft.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('keycraft.' + k, JSON.stringify(v)); } catch { /* storage full or blocked */ } },
};
const prefs = Object.assign({ original: false, level: 0, speed: 0.8, fingers: true, view: 'player', metronome: false, loop: false, sound: true, roll: true, hands: 'both', wait: false }, store.get('prefs', {}));
const savePrefs = () => store.set('prefs', prefs);
let favs = new Set(store.get('favs', []));
let recordings = store.get('recordings', []).map(unpackSong);
// Whole-song recordings carry a few hundred KB of source data for "Fix the analysis".
// If the browser's storage fills up, drop that data from the oldest recordings first.
function saveRecordings() {
  const packed = recordings.map(packSong);
  for (let keep = packed.length; keep >= 0; keep--) {
    const list = packed.map((r, i) => (i < keep ? r : { ...r, src: undefined }));
    try { localStorage.setItem('keycraft.recordings', JSON.stringify(list)); return; } catch { /* full: try with less */ }
  }
}
const analysedOnce = new Set(store.get('analysed', []));

const library = SONGS.map((e) => ({ entry: e, song: parseSong(e) }));
const findSong = (id) => (library.find((x) => x.song.id === id) || {}).song || recordings.find((r) => r.id === id);
const ART = ['#f0a64a', '#4da3ff', '#3fd19a', '#ff6fa8', '#b39dff', '#ffcf8a'];

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => (t.hidden = true), 2600);
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------------- home ----------------
let chip = 'All';
const CHIPS = ['All', 'Favourites', 'Easy', 'Folk', 'Classical', 'Christmas', 'Hymn', 'Kids'];
function renderChips() {
  $('#chips').innerHTML = CHIPS.map((c) => `<button class="chip${c === chip ? ' on' : ''}" data-c="${c}">${c}</button>`).join('');
}
$('#chips').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  chip = b.dataset.c;
  renderChips();
  renderResults();
});

function songCard(s, entry, i) {
  const ts = s.beatsPerBar + '/4';
  const sub = entry ? `${esc(entry.artist)} · ${entry.year}` : 'Your recording';
  const letter = s.title.replace(/^[^A-Za-z]*/, '')[0] || '♪';
  return `<button class="songcard" data-id="${s.id}"><span class="art" style="background:${ART[i % ART.length]}">${esc(letter)}</span>
    <span><b>${esc(s.title)}${favs.has(s.id) ? ' ★' : ''}</b><small>${sub}</small></span>
    <span class="meta">${ts} · ${s.bpm} bpm</span></button>`;
}

function renderResults() {
  const q = $('#q').value.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  let list = library.filter(({ entry }) => {
    const hay = [entry.title, entry.artist, entry.year, ...entry.tags].join(' ').toLowerCase();
    if (!words.every((w) => hay.includes(w))) return false;
    if (chip === 'Favourites') return favs.has(entry.id);
    if (chip !== 'All') return entry.tags.includes(chip.toLowerCase());
    return true;
  });
  let html = list.map(({ song, entry }, i) => songCard(song, entry, i)).join('');
  const recHits = recordings.filter((r) => !words.length || words.every((w) => r.title.toLowerCase().includes(w)));
  if (!list.length) {
    html = `<div class="empty">${q ? `<b>"${esc(q)}"</b> isn't in the library yet.` : 'Nothing here yet.'} The built-in library only has public-domain songs.
      ${q ? 'Find it on YouTube below, or use <b>Analyse a recording</b>, and Keycraft will arrange it for you.' : ''}</div>`;
  }
  $('#results').innerHTML = html;
  $('#mine').innerHTML = recHits.length ? '<h2>Your analysed recordings</h2>' + recHits.map((s, i) => songCard(s, null, i + 2)).join('') : '';
}

// ---------------- YouTube search (in the app, via the YouTube Data API) ----------------
const yts = makeYouTubeSearch('keycraft.');
const yt = { q: '', results: null, loading: false, error: '', setup: false };
function renderYt() {
  const q = $('#q').value.trim();
  const box = $('#yt');
  box.hidden = !q && !yt.setup;
  if (box.hidden) return;
  const fresh = yt.q === q;
  let html = `<div class="yt-head"><h2>On YouTube</h2>
    <button class="btn small" id="yt-go">${yt.loading ? 'Searching…' : `Search YouTube for “${esc(q)}”`}</button>
    ${yts.userKey() ? '<button class="linkish" id="yt-key">Change key</button>' : ''}</div>`;
  if (yt.setup) {
    html += `<div class="yt-setup card">
      ${yt.error ? `<p class="warn">${esc(yt.error)}</p>` : ''}<p><b>One-time setup.</b> YouTube only lets apps search with a free API key, so Keycraft needs one before it can search.</p>
      <ol class="fine">
        <li>Open <a href="https://console.cloud.google.com/apis/library/youtube.googleapis.com" target="_blank" rel="noopener">YouTube Data API v3</a> in Google Cloud (sign in with any Google account) and tap <b>Enable</b>.</li>
        <li>Go to <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">Credentials</a>, then <b>Create credentials › API key</b>.</li>
        <li>Optional but safer: under the key's restrictions choose <b>Websites</b> and add <code>${esc(location.origin)}/*</code>.</li>
        <li>Copy the key and paste it here. It stays in this browser only.</li>
      </ol>
      <div class="yt-keyrow"><input id="yt-keyin" type="text" placeholder="Paste your API key (starts with AIza)" autocomplete="off" spellcheck="false" value="${esc(yts.userKey() ? yts.getKey() : '')}">
      <button class="btn small primary" id="yt-save">Save</button>${yts.userKey() ? '<button class="btn small" id="yt-del">Remove</button>' : ''}</div>
      <p class="fine muted">Free allowance: about 100 searches a day. You can always paste a YouTube link instead, or <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener">search on YouTube</a> and share the video back.</p>
    </div>`;
  } else if (yt.error && fresh) html += `<p class="muted">${esc(yt.error)}</p>`;
  else if (yt.results && fresh) {
    html += yt.results.length ? `<div class="yt-list">${yt.results.map((r) => `<button class="yt-item" data-id="${r.id}" data-title="${esc(r.title)}">
      <span class="yt-thumb"><img loading="lazy" alt="" src="${esc(r.thumb)}">${r.duration ? `<span class="yt-dur">${r.duration}</span>` : ''}</span>
      <span class="yt-meta"><b>${esc(r.title)}</b><span class="muted fine">${esc(r.channel)}</span></span></button>`).join('')}</div>`
      : '<p class="muted">No playable videos found. Try other words.</p>';
  }
  box.innerHTML = html;
}
async function runYt() {
  const q = $('#q').value.trim();
  if (!q) return;
  if (!yts.hasKey()) { yt.setup = true; renderYt(); return; }
  yt.setup = false; yt.loading = true; yt.error = ''; renderYt();
  try { yt.results = await yts.search(q); yt.q = q; } catch (e) {
    yt.error = e.message; yt.q = q; yt.results = null;
    if (e.status === 400 || /keyInvalid/.test(e.reason || '')) yt.setup = true;
  }
  yt.loading = false; renderYt();
}
$('#yt').addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('#yt-go')) { runYt(); return; }
  if (t.closest('#yt-key')) { yt.setup = !yt.setup; renderYt(); return; }
  if (t.closest('#yt-save')) { const k = $('#yt-keyin').value.trim(); if (!/^AIza[0-9A-Za-z_-]{30,}$/.test(k)) { toast('That doesn’t look like an API key. It starts with AIza.'); return; } yts.setKey(k); yt.setup = false; runYt(); return; }
  if (t.closest('#yt-del')) { yts.setKey(''); yt.results = null; renderYt(); return; }
  const it = t.closest('.yt-item');
  if (it) { saveName('youtube', it.dataset.id, cleanTitle(it.dataset.title)); location.hash = '#/youtube/' + it.dataset.id; }
});
$('#q').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#q').blur(); runYt(); } });
$('#q').addEventListener('input', () => { if (handleLinkText($('#q').value)) { $('#q').value = ''; return; } renderResults(); renderYt(); });
for (const id of ['#results', '#mine']) {
  $(id).addEventListener('click', (e) => {
    const c = e.target.closest('.songcard');
    if (c) location.hash = '#/song/' + c.dataset.id;
  });
}

// ---------------- song view ----------------
const player = new Player();
let kb = null;
let kbPromise = null;
let current = null; // { song, arrs, level }
let score = null;

function ensureKeyboard() {
  if (!kbPromise) {
    kbPromise = import('./keyboard3d.js').then((m) => {
      try {
        kb = m.createKeyboard($('#stage'));
        kb.setView(prefs.view);
        kb.setRoll(prefs.roll);
        kb.setHands(activeHands());
      } catch (err) {
        console.warn(err);
        $('#stage').innerHTML = '<p class="muted" style="padding:20px">The 3D keyboard needs WebGL, which this browser has turned off. The sheet music and sound still work.</p>';
      }
      return kb;
    });
  }
  return kbPromise;
}

const activeHands = () => ({ R: prefs.hands !== 'left', L: prefs.hands !== 'right' });
function applyHands() {
  const a = activeHands();
  player.hands = waiting.on ? { R: a.R ? 0 : 1, L: a.L ? 0 : 1 } : { R: a.R ? 1 : 0, L: a.L ? 1 : 0 };
  if (kb) kb.setHands(a);
  document.querySelectorAll('#hands button').forEach((b) => b.classList.toggle('on', b.dataset.h === prefs.hands));
  document.querySelectorAll('#score .staff').forEach((g, i) => g.classList.toggle('dim', i % 2 === 0 ? !a.R : !a.L));
}

function levelButtons() {
  $('#levels').innerHTML = LEVELS.map((L, i) => `<button role="tab" data-l="${i}" class="${i === current.level ? 'on' : ''}"><span class="dots">${'●'.repeat(i + 1)}${'○'.repeat(2 - i)}</span><b>${L.name}</b><small>${L.blurb}</small></button>`).join('');
}
$('#levels').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  setLevel(Number(b.dataset.l));
});

function renderStats(a) {
  const st = a.stats;
  const moved = !a.original;
  $('#stats').innerHTML = `<span>Key <b>${a.key}</b>${moved ? ` (moved from ${a.originalKey}${a.level < 2 ? '; turn on Original key to play along with the recording' : ''})` : ''}</span>
    <span>Chords <b>${st.chords.join(' · ') || 'none'}</b></span>
    <span>Right hand <b>${st.rh}</b> notes · left hand <b>${st.lh}</b></span>
    <span>Black keys <b>${st.black}</b></span><span>Hand moves <b>${st.jumps}</b></span>`;
}

function setLevel(i) {
  if (!current) return;
  const wasPlaying = player.playing;
  const pos = player.now();
  player.stop();
  stopWaiting();
  current.level = i;
  prefs.level = i;
  savePrefs();
  const a = current.arrs[i];
  levelButtons();
  renderStats(a);
  player.setSong(a.notes, a.bpm, a.length, a.beatsPerBar);
  player.warm(a.notes.map((n) => n.midi));
  player.speed = prefs.speed;
  player.beat = Math.min(pos, a.length);
  score = renderScore($('#score'), a, { showFingers: prefs.fingers, hands: activeHands(), onSeek: (b) => { player.seek(b); stopWaiting(); syncScrub(); } });
  $('#scrub').max = a.length;
  if (kb) kb.setArrangement(a);
  else ensureKeyboard().then((k) => k && current && current.arrs && k.setArrangement(current.arrs[current.level]));
  applyHands();
  if (wasPlaying) player.play(player.beat);
  updatePlayBtn();
}

function analysisSteps(song) {
  const mel = song.melody;
  const lo = Math.min(...mel.map((n) => n.midi)), hi = Math.max(...mel.map((n) => n.midi));
  const key = detectKey(mel.map((n) => ({ midi: n.midi, dur: n.d })));
  const changes = song.chords.filter((c) => c.chord).length;
  const bars = Math.ceil(song.length / song.beatsPerBar);
  return [
    ['Reading the melody', `<b>${mel.length}</b> notes from ${midiName(lo)} to ${midiName(hi)}`],
    ['Finding the key and metre', `<b>${keyName(key.tonic, key.mode)}</b>, ${song.beatsPerBar}/4 at ${song.bpm} bpm, ${bars} bars`],
    ['Mapping the harmony', `<b>${changes}</b> chord changes`],
    ['Choosing a comfortable key per level', ''],
    ['Writing the left hand and harmony', ''],
    ['Working out fingering for both hands', ''],
  ];
}

async function runAnalysis(song, animate) {
  const box = $('#analysis');
  const steps = analysisSteps(song);
  const arrs = [];
  const make = () => { for (let l = 0; l < 3; l++) arrs[l] = arrange(song, l, { original: prefs.original }); };
  if (animate) {
    box.innerHTML = `<h2 style="margin:0 0 4px;font-size:16px">Analysing “${esc(song.title)}”</h2><ol class="steps">${steps.map(([t]) => `<li>${t}</li>`).join('')}</ol>`;
    const lis = box.querySelectorAll('li');
    for (let i = 0; i < steps.length; i++) {
      lis[i].className = 'doing';
      await new Promise((r) => setTimeout(r, 260));
      if (i === 3) { make(); steps[i][1] = arrs.map((a) => `${a.levelName} in <b>${a.key}</b>`).join(', '); }
      if (i === 4) steps[i][1] = arrs.map((a) => `<b>${a.stats.rh}</b>+<b>${a.stats.lh}</b>`).join(' / ') + ' notes (right+left)';
      if (i === 5) steps[i][1] = 'hand moves ' + arrs.map((a) => `<b>${a.stats.jumps}</b>`).join(' / ');
      lis[i].className = 'done';
      lis[i].innerHTML = steps[i][0] + (steps[i][1] ? ': ' + steps[i][1] : '');
    }
    await new Promise((r) => setTimeout(r, 350));
  } else make();
  const k = song.recorded && song.tonic != null ? { tonic: song.tonic, mode: song.mode } : detectKey(song.melody.map((n) => ({ midi: n.midi, dur: n.d })));
  box.innerHTML = `<div class="summary">
    <span><span class="k">Original key</span><span class="v">${keyName(k.tonic, k.mode)}</span></span>
    <span><span class="k">Metre</span><span class="v">${song.beatsPerBar}/4 · ${song.bpm} bpm</span></span>
    <span><span class="k">Melody</span><span class="v">${song.melody.length} notes</span></span>
    <span><span class="k">Key per level</span><span class="v">${arrs.map((a) => a.key.replace(' major', '').replace(' minor', 'm')).join(' / ')}</span></span>
    ${song.recorded ? '<span class="muted fine">From your recording, so expect some rough edges.</span>' : ''}
    <button class="btn small redo" id="redo">Show analysis</button>
    ${song.recorded && song.src ? `<button class="btn small" id="fixbtn" aria-expanded="${fixOpen}">🔧 Fix the analysis</button>` : ''}</div>
    ${song.recorded && song.src ? fixPanel(song) : ''}`;
  $('#redo').onclick = () => runAnalysis(song, true);
  if (song.recorded && song.src) wireFix(song);
  return arrs;
}

// ---- "Fix the analysis": re-run the recording analysis with the person's corrections ----
let fixOpen = false;
const KEY_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
function fixPanel(song) {
  const f = song.fix || {};
  const seg = (name, opts, cur) => `<div class="seg" data-fix="${name}">${opts.map(([v, l]) => `<button class="${String(cur) === String(v) ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const keyVal = f.key ? `${f.key.tonic}:${f.key.mode}` : '';
  const keyOpts = ['<option value="">Auto</option>'];
  for (const mode of ['major', 'minor']) for (let t = 0; t < 12; t++) keyOpts.push(`<option value="${t}:${mode}" ${keyVal === `${t}:${mode}` ? 'selected' : ''}>${KEY_NAMES[t]} ${mode}</option>`);
  return `<div class="fixpanel" id="fixpanel" ${fixOpen ? '' : 'hidden'}>
    <p class="muted fine">If the music doesn't sound like the song, try these. Each one re-does the analysis straight away.</p>
    <div class="fixrow"><span class="k">Speed</span>${seg('tempo', [[0.5, 'Half'], [1, 'As heard'], [2, 'Double']], f.tempo || 1)}<span class="muted fine">Use if every note feels twice too long or too short.</span></div>
    <div class="fixrow"><span class="k">Beats per bar</span>${seg('meter', [['', 'Auto'], [3, '3 (waltz)'], [4, '4']], f.meter || '')}</div>
    <div class="fixrow"><span class="k">Bar starts</span>${seg('shift', [[-1, '◀ 1 beat earlier'], [0, 'As heard'], [1, '1 beat later ▶']], f.shift || 0)}<span class="muted fine">Use if the chords change in the wrong places.</span></div>
    <div class="fixrow"><span class="k">Melody octave</span>${seg('octave', [[-1, 'Lower'], [0, 'As heard'], [1, 'Higher']], f.octave || 0)}</div>
    <div class="fixrow"><span class="k">Key</span><select id="fix-key">${keyOpts.join('')}</select><span class="muted fine">Use if the chords sound wrong under the tune.</span></div>
    <button class="btn small" id="fix-reset">Reset to automatic</button>
  </div>`;
}
function wireFix(song) {
  $('#fixbtn').onclick = () => { fixOpen = !fixOpen; $('#fixpanel').hidden = !fixOpen; $('#fixbtn').setAttribute('aria-expanded', fixOpen); };
  const apply = (fix) => {
    let next;
    try { next = notesToSong(song.src, song.title, fix); } catch (e) { alert(e.message); return; }
    const keep = {}; for (const [k, v] of Object.entries(song)) if (!(k in next) || ['id', 'title', 'artist'].includes(k)) keep[k] = v;
    const updated = Object.assign(next, keep, { fix });
    recordings = recordings.map((r) => (r.id === song.id ? updated : r));
    saveRecordings();
    if (current && current.song === song) {
      current.song = updated;
      runAnalysis(updated, false).then((arrs) => { if (current && current.song === updated) { current.arrs = arrs; setLevel(current.level); } });
    }
  };
  for (const g of document.querySelectorAll('#fixpanel .seg')) {
    g.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const fix = { ...(song.fix || {}) }; const v = b.dataset.v;
      if (v === '') delete fix[g.dataset.fix]; else fix[g.dataset.fix] = Number(v);
      apply(fix);
    };
  }
  $('#fix-key').onchange = (e) => {
    const fix = { ...(song.fix || {}) };
    if (!e.target.value) delete fix.key; else { const [t, mode] = e.target.value.split(':'); fix.key = { tonic: Number(t), mode }; }
    apply(fix);
  };
  $('#fix-reset').onclick = () => apply({});
}

async function openSong(id) {
  const song = findSong(id);
  if (!song) { location.hash = '#/'; return; }
  player.stop();
  stopWaiting();
  $('#home').hidden = true;
  $('#song').hidden = false;
  window.scrollTo(0, 0);
  $('#s-title').textContent = song.title;
  $('#s-artist').textContent = song.artist;
  document.title = song.title + ' · Keycraft';
  $('#fav').textContent = favs.has(id) ? '★' : '☆';
  current = { song, arrs: null, level: prefs.level };
  $('#score').innerHTML = '';
  ensureKeyboard();
  const first = !analysedOnce.has(id);
  const arrs = await runAnalysis(song, first);
  if (!current || current.song !== song) return;
  analysedOnce.add(id);
  store.set('analysed', [...analysedOnce]);
  current.arrs = arrs;
  setLevel(prefs.level);
}

$('#fav').addEventListener('click', () => {
  if (!current) return;
  const id = current.song.id;
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  store.set('favs', [...favs]);
  $('#fav').textContent = favs.has(id) ? '★' : '☆';
});

// transport
function updatePlayBtn() {
  const on = player.playing || waiting.on;
  $('#play').textContent = on ? '❚❚' : '▶';
  $('#play').setAttribute('aria-label', on ? 'Pause' : 'Play');
}
player.onEnd = updatePlayBtn;
$('#play').addEventListener('click', () => {
  if (!current || !current.arrs) return;
  if (player.playing || waiting.on) { player.pause(); stopWaiting(); } else player.play();
  updatePlayBtn();
});
$('#restart').addEventListener('click', () => { stopWaiting(); player.seek(0); syncScrub(); });
let scrubbing = false;
$('#scrub').addEventListener('input', (e) => { scrubbing = true; stopWaiting(); player.seek(Number(e.target.value)); });
$('#scrub').addEventListener('change', () => (scrubbing = false));
function syncScrub() { if (!scrubbing) $('#scrub').value = player.now(); }
function setSpeedLabel() {
  const bpm = current && current.arrs ? Math.round(current.arrs[current.level].bpm * prefs.speed) : '';
  $('#speedv').textContent = Math.round(prefs.speed * 100) + '%' + (bpm ? ` · ${bpm}` : '');
}
$('#speed').value = prefs.speed;
$('#speed').addEventListener('input', (e) => { prefs.speed = Number(e.target.value); player.setSpeed(prefs.speed); setSpeedLabel(); savePrefs(); });
function bindToggle(id, key, apply) {
  const b = $(id);
  const paint = () => b.classList.toggle('on', !!prefs[key]);
  paint();
  apply(prefs[key]);
  b.addEventListener('click', () => { prefs[key] = !prefs[key]; paint(); apply(prefs[key]); savePrefs(); });
}
bindToggle('#t-loop', 'loop', (v) => (player.loop = v));
bindToggle('#t-metro', 'metronome', (v) => { player.metronome = v; if (player.playing) player.seek(player.now()); });
bindToggle('#t-sound', 'sound', (v) => { player.muted = !v; });
bindToggle('#t-roll', 'roll', (v) => { if (kb) kb.setRoll(v); });
bindToggle('#t-orig', 'original', () => {
  if (current && current.arrs) { current.arrs = [0, 1, 2].map((l) => arrange(current.song, l, { original: prefs.original })); setLevel(current.level); }
});
bindToggle('#t-fingers', 'fingers', () => { if (current && current.arrs) setLevel(current.level); });
$('#views').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  prefs.view = b.dataset.v;
  savePrefs();
  [...$('#views').children].forEach((x) => x.classList.toggle('on', x === b));
  if (kb) kb.setView(prefs.view);
});
[...$('#views').children].forEach((x) => x.classList.toggle('on', x.dataset.v === prefs.view));
$('#hands').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  prefs.hands = b.dataset.h;
  savePrefs();
  applyHands();
});

$('#copy').addEventListener('click', async () => {
  if (!current || !current.arrs) return;
  const txt = textLesson(current.song, current.arrs[current.level]);
  try { await navigator.clipboard.writeText(txt); toast('Lesson copied'); } catch { toast('Copy blocked by the browser. Use Download instead.'); }
});
$('#dl').addEventListener('click', () => {
  if (!current || !current.arrs) return;
  const a = current.arrs[current.level];
  const blob = new Blob([textLesson(current.song, a)], { type: 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${current.song.title.replace(/[^\w]+/g, '-')}-${a.levelName.toLowerCase()}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
$('#print').addEventListener('click', () => window.print());

document.addEventListener('keydown', (e) => {
  if ($('#song').hidden || e.target.matches('input[type=search], input[type=text]')) return;
  if (e.code === 'Space') { e.preventDefault(); $('#play').click(); }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const B = current.arrs[current.level].beatsPerBar;
    stopWaiting();
    player.seek(Math.max(0, Math.floor(player.now() / B + 1e-6) * B + (e.key === 'ArrowRight' ? B : -B)));
    syncScrub();
  } else if (['1', '2', '3'].includes(e.key)) setLevel(Number(e.key) - 1);
});

// ---------------- MIDI keyboard + wait mode ----------------
// With a MIDI keyboard connected, "Wait for me" stops at every note of the hand(s) you practise
// until you press the right keys; the other hand plays along.
const held = new Set();
const waiting = { on: false, group: -1, pressed: new Set() };
let midiAccess = null;
function stopWaiting() {
  if (!waiting.on) return;
  waiting.on = false;
  waiting.group = -1;
  applyHands();
  updatePlayBtn();
}
function requiredAt(gi) {
  const a = current.arrs[current.level];
  const act = activeHands();
  return a.groups[gi].notes.filter((n) => act[n.hand]).map((n) => n.midi);
}
function nextGroupFrom(beat) {
  const a = current.arrs[current.level];
  for (let i = 0; i < a.groups.length; i++) if (a.groups[i].t >= beat - 1e-3 && requiredAt(i).length) return i;
  return -1;
}
function checkWait() {
  if (!waiting.on || waiting.group < 0 || player.playing) return;
  const need = requiredAt(waiting.group);
  if (need.every((m) => waiting.pressed.has(m) || held.has(m))) {
    const a = current.arrs[current.level];
    const t = a.groups[waiting.group].t;
    waiting.pressed.clear();
    waiting.group = nextGroupFrom(t + 0.01);
    player.play(t);
  }
}
function onMidi(e) {
  const [st, note, vel] = e.data;
  const cmd = st & 0xf0;
  if (cmd === 0x90 && vel > 0) {
    held.add(note);
    if (prefs.sound) player.strike(note, 0, 0.35 + (vel / 127) * 0.6, 1.2);
    if (waiting.on) { waiting.pressed.add(note); checkWait(); }
  } else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) held.delete(note);
  if (kb) kb.setUserKeys(new Set(held));
}
function hookInputs() {
  let n = 0;
  for (const input of midiAccess.inputs.values()) { input.onmidimessage = onMidi; n++; }
  $('#midi').textContent = n ? `🎹 MIDI: ${n} connected` : '🎹 No MIDI keyboard found';
  $('#midi').classList.toggle('on', n > 0);
  $('#t-wait').hidden = !n;
}
$('#midi').addEventListener('click', async () => {
  if (!navigator.requestMIDIAccess) { toast('This browser has no Web MIDI. Try Chrome or Edge on a computer or Android.'); return; }
  try {
    midiAccess = await navigator.requestMIDIAccess();
    midiAccess.onstatechange = hookInputs;
    hookInputs();
  } catch { toast('MIDI access was blocked.'); }
});
$('#t-wait').addEventListener('click', () => {
  prefs.wait = !prefs.wait;
  savePrefs();
  $('#t-wait').classList.toggle('on', prefs.wait);
  if (!prefs.wait) stopWaiting();
  toast(prefs.wait ? 'Wait for me: playback stops at each note until you play it.' : 'Wait for me is off.');
});
$('#t-wait').classList.toggle('on', !!prefs.wait);

function frame() {
  if (current && current.arrs && !$('#song').hidden) {
    const a = current.arrs[current.level];
    // wait mode: pause on the next note the player has to press
    if (prefs.wait && midiAccess && player.playing) {
      if (!waiting.on) { waiting.on = true; waiting.group = nextGroupFrom(player.now()); waiting.pressed.clear(); applyHands(); }
      const g = a.groups[waiting.group];
      if (g && player.now() >= g.t - 0.02) {
        player.pause();
        player.beat = g.t;
        checkWait();
      }
    }
    const beat = player.now();
    if (score) score.setTime(beat, player.playing || waiting.on);
    if (kb) kb.update(beat, player.playing);
    const bar = Math.floor(beat / a.beatsPerBar + 1e-6) + 1;
    $('#pos').textContent = `Bar ${Math.min(bar, a.length / a.beatsPerBar)} of ${a.length / a.beatsPerBar} · ${a.levelName} · ${a.key}${waiting.on && !player.playing ? ' · waiting for you' : ''}`;
    syncScrub();
    setSpeedLabel();
    if (!player.playing && !waiting.on && $('#play').textContent !== '▶') updatePlayBtn();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------------- recording analysis ----------------
const modal = {
  open(title, steps) {
    $('#m-title').textContent = title;
    $('#m-steps').innerHTML = steps.map((s) => `<li>${s}</li>`).join('');
    $('#m-bar').style.width = '0%';
    $('#m-msg').textContent = '';
    $('#m-stop').hidden = true;
    $('#m-close').textContent = 'Cancel';
    $('#modal').hidden = false;
  },
  step(i, cls = 'doing', extra) {
    const li = $('#m-steps').children[i];
    if (!li) return;
    li.className = cls;
    if (extra) li.innerHTML = li.textContent.split(':')[0] + ': ' + extra;
  },
  progress(p) { $('#m-bar').style.width = Math.round(p * 100) + '%'; },
  msg(m) { $('#m-msg').textContent = m; },
  close() { $('#modal').hidden = true; },
};
let cancelled = false;
let recorder = null;
$('#m-close').addEventListener('click', () => {
  cancelled = true;
  if (recorder && recorder.state === 'recording') recorder.stop();
  modal.close();
});

async function analyseBlob(blob, name, meta = {}, skip = 0) {
  cancelled = false;
  modal.open('Analysing your recording', ['Decoding audio', 'Listening for notes (Basic Pitch)', 'Finding tempo, key, melody and chords', 'Arranging for three levels']);
  try {
    modal.step(0);
    const { audio, duration, truncated } = await decodeToMono(blob, skip);
    modal.step(0, 'done', `<b>${duration.toFixed(1)} s</b>${truncated ? ` (first ${MAX_SECONDS} s)` : ''}`);
    if (cancelled) return;
    modal.step(1);
    modal.msg('The first run downloads a small model (about 1 MB plus 1 MB of code).');
    const tr = await transcribe(audio, (p) => modal.progress(p));
    const notes = tr.notes;
    modal.msg('');
    modal.step(1, 'done', `<b>${notes.length}</b> notes heard`);
    if (cancelled) return;
    modal.step(2);
    const song = Object.assign(notesToSong(tr, name), meta);
    const keyName = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'][song.tonic] + ' ' + song.mode;
    modal.step(2, 'done', `<b>${song.bpm} bpm</b>, <b>${keyName}</b>, ${song.melody.length} melody notes, ${song.chords.length} chords`);
    modal.step(3);
    for (let l = 0; l < 3; l++) arrange(song, l, { original: prefs.original });
    modal.step(3, 'done');
    recordings = [song, ...recordings.filter((r) => r.id !== song.id)].slice(0, 20);
    saveRecordings();
    analysedOnce.add(song.id);
    store.set('analysed', [...analysedOnce]);
    await new Promise((r) => setTimeout(r, 500));
    modal.close();
    renderResults();
    location.hash = '#/song/' + song.id;
  } catch (err) {
    console.error(err);
    modal.msg(err.message || 'Something went wrong while analysing.');
    $('#m-close').textContent = 'Close';
  }
}

$('#file').addEventListener('change', (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (f) analyseBlob(f, f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 60) || 'My recording');
});

async function startRecording(name, extra = {}) {
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast('Recording is not supported in this browser. Upload a file instead.'); return; }
  let stream, recStream;
  if (extra.via === 'tab') {
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: true, preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude', systemAudio: 'include',
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, suppressLocalAudioPlayback: false },
      });
    } catch { toast('Tab sharing was cancelled.'); return; }
    if (!stream.getAudioTracks().length) {
      stream.getTracks().forEach((t) => t.stop());
      toast('No sound was shared. Pick “This tab” and tick “Share tab audio”, or switch to Microphone.');
      return;
    }
    recStream = new MediaStream(stream.getAudioTracks());
  } else {
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }); } catch { toast('Microphone permission was denied.'); return; }
    recStream = stream;
  }
  cancelled = false;
  const chunks = [];
  recorder = new MediaRecorder(recStream);
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const started = Date.now();
  const maxSec = extra.maxSec || MAX_SECONDS;
  const limit = () => (extra.maxSecFn ? extra.maxSecFn() : maxSec);
  const elapsed = () => (Date.now() - started) / 1000;
  modal.open(extra.title || 'Recording', [extra.hint || 'Play, sing or hum the tune. Tap “Stop & analyse” when done.']);
  modal.step(0);
  $('#m-stop').hidden = false;
  const timer = setInterval(() => {
    const s = (Date.now() - started) / 1000;
    if (!extra.quietTimer) { modal.progress(Math.min(1, s / maxSec)); modal.msg(`${s.toFixed(0)} s of ${maxSec} s`); }
    if (s >= limit() && recorder.state === 'recording') recorder.stop();
  }, 200);
  recorder.onstop = () => {
    clearInterval(timer);
    stream.getTracks().forEach((t) => t.stop());
    if (extra.onEnded) extra.onEnded();
    if (cancelled) return;
    const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
    const d = new Date();
    analyseBlob(blob, name || `Recording ${d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`, extra.meta, extra.skip ? extra.skip() : 0);
  };
  $('#m-stop').onclick = () => recorder.state === 'recording' && recorder.stop();
  recorder.start(250);
  if (extra.onStarted) extra.onStarted(() => recorder && recorder.state === 'recording' && recorder.stop(), elapsed);
}
$('#rec').addEventListener('click', () => startRecording());

// ---------------- Spotify / YouTube links ----------------
export function spotifyTrackId(str) {
  if (!str) return null;
  const m = /open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/([A-Za-z0-9]{22})/.exec(str) || /spotify:track:([A-Za-z0-9]{22})/.exec(str);
  return m ? m[1] : null;
}
export function youtubeId(str) {
  if (!str) return null;
  const m = /(?:youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(str);
  return m ? m[1] : null;
}
const KINDS = { spotify: { label: 'Spotify', metaKey: 'spotifyId' }, youtube: { label: 'YouTube', metaKey: 'youtubeId' } };
const normT = (t) => t.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const cleanTitle = (t) => t.replace(/\s*[([][^)\]]*(official|video|audio|lyric|visuali[sz]er|hd|4k|remaster|live|mv)[^)\]]*[)\]]/gi, '').replace(/\s+/g, ' ').trim();
function libraryMatch(name) {
  const parts = [name, ...name.split(/\s[-–—|:]\s/)].map(normT).filter((x) => x.length > 2);
  for (const { song } of library) {
    const t = normT(song.title);
    if (parts.some((p) => p === t || (t.length > 5 && p.includes(t)) || (p.length > 5 && t.includes(p)))) return song;
  }
  return null;
}
const linkNames = Object.assign({}, ...Object.entries(store.get('spotifyNames', {})).map(([k, v]) => ({ ['spotify:' + k]: v })), store.get('linkNames', {}));
const saveName = (kind, id, name) => { linkNames[kind + ':' + id] = name; store.set('linkNames', linkNames); };
const canCaptureTab = !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
function paintVia() {
  $('#via').hidden = !canCaptureTab;
  const via = canCaptureTab ? prefs.listenVia || 'tab' : 'mic';
  document.querySelectorAll('#via button').forEach((b) => b.classList.toggle('on', b.dataset.via === via));
  $('#via-hint').textContent = via === 'tab'
    ? 'Keycraft records this tab’s own sound, so nothing plays through your speakers into a mic. When asked, choose this tab and tick “Share tab audio”.'
    : 'Keycraft plays the section out loud and records it through your microphone. Keep the volume up and use the speaker, not headphones.';
  return via;
}
$('#via').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; prefs.listenVia = b.dataset.via; savePrefs(); paintVia(); });

async function openSource(kind, id, hint) {
  player.stop();
  current = null;
  for (const v of ['#home', '#song']) $(v).hidden = true;
  $('#spotify').hidden = false;
  window.scrollTo(0, 0);
  const K = KINDS[kind];
  let name = linkNames[kind + ':' + id] || cleanTitle((hint || '').replace(/https?:\/\/\S+/g, '').trim());
  const paint = () => {
    const shown = name || `${K.label} song`;
    $('#sp-title').textContent = shown;
    $('#sp-sub').textContent = `From ${K.label}`;
    document.title = shown + ' · Keycraft';
    $('#sp-name').value = shown;
    const lib = name && libraryMatch(name);
    const prev = recordings.find((r) => r[K.metaKey] === id);
    $('#sp-match').innerHTML = (lib ? `<div class="match"><span>“${esc(lib.title)}” is in the Keycraft library, already arranged.</span><a class="btn primary small" href="#/song/${lib.id}">Open it</a></div>` : '')
      + (prev ? `<div class="match"><span>You analysed this before.</span><a class="btn small" href="#/song/${prev.id}">Open your analysis</a></div>` : '');
  };
  const setName = (t) => { if (!t) return; name = cleanTitle(t); saveName(kind, id, name); paint(); };
  if (!spotSection || spotSection.state.id !== id) {
    if (spotSection) spotSection.destroy();
    spotSection = createSection(kind, id, { onTitle: (t) => { if (!linkNames[kind + ':' + id]) setName(t); } });
  }
  paint();
  paintVia();
  $('#sp-listen').onclick = () => listenToSection(kind, id, $('#sp-name').value.trim() || name || `${K.label} song`);
  if (!linkNames[kind + ':' + id]) {
    const url = kind === 'spotify'
      ? `https://open.spotify.com/oembed?url=${encodeURIComponent('https://open.spotify.com/track/' + id)}`
      : `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`;
    try {
      const r = await fetch(url);
      if (r.ok) { const j = await r.json(); if (j.title) setName(j.title); }
    } catch { /* blocked: the player may still report a title, or the user types one */ }
  }
}
let spotSection = null;
const fmtT = (x) => { x = Math.max(0, Math.round(x)); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; };
function listenToSection(kind, id, name) {
  const K = KINDS[kind];
  const via = paintVia();
  const sec = spotSection;
  if (!sec || !sec.controllable) {
    startRecording(name, { via, title: 'Listening', hint: `Press play on the ${K.label} player${via === 'mic' ? ', out loud' : ''}. Tap “Stop & analyse” after the part you want to learn.`, meta: { [K.metaKey]: id } });
    return;
  }
  const st = sec.state;
  const start = st.start, end = st.start + st.len;
  // Only the section itself is kept: anything before it (an ad, buffering) is cut off the recording.
  let begun = false, skip = 0, lastPos = null;
  startRecording(name, {
    via,
    title: `Listening to ${fmtT(start)} – ${fmtT(end)}`,
    hint: via === 'tab' ? 'Recording this tab’s sound while your section plays.' : 'Playing your section out loud. Keep the speaker on and the room quiet.',
    meta: { [K.metaKey]: id, section: [start, st.len] },
    maxSec: Math.ceil(st.len + 12),
    maxSecFn: () => (begun ? skip + st.len + 6 : 180),
    skip: () => skip,
    quietTimer: true,
    onStarted(stop, elapsed) {
      sec.playSection();
      modal.msg('Starting the player…');
      st.onUpdate = (s) => {
        // the song's own clock has to move: during an ad it stays put
        const moving = lastPos !== null && s.position > lastPos + 0.02 && s.position < lastPos + 1.5;
        lastPos = s.position;
        if (!begun && !s.paused && moving && s.position >= start - 0.5 && s.position < end) {
          begun = true;
          skip = Math.max(0, elapsed() - Math.max(0, s.position - start) - 0.3);
        }
        if (begun) {
          modal.progress((s.position - start) / (end - start));
          modal.msg(`${fmtT(s.position)} of ${fmtT(end)}`);
        }
        if (begun && s.position >= end - 0.1) { st.onUpdate = null; sec.pause(); setTimeout(stop, 350); }
      };
      setTimeout(() => {
        if (!begun && !$('#modal').hidden) modal.msg(kind === 'spotify'
          ? 'Spotify hasn\'t started playing. Press play on the Spotify player, or log in to Spotify in this browser.'
          : 'Waiting for your section to start. If an ad is playing, Keycraft waits for it and leaves it out of the analysis.');
      }, 4500);
    },
    onEnded() { st.onUpdate = null; sec.pause(); },
  });
}
function handleLinkText(str) {
  const sp = spotifyTrackId(str);
  if (sp) { location.hash = '#/spotify/' + sp; return true; }
  const yt = youtubeId(str);
  if (yt) { location.hash = '#/youtube/' + yt; return true; }
  if (/spotify\.link\/|spotify\.app\.link\//.test(str || '')) { toast('Open that link in Spotify, then use Share › Copy song link and paste it here.'); return true; }
  return false;
}
$('#q').addEventListener('paste', (e) => {
  const t = (e.clipboardData || window.clipboardData).getData('text');
  if (handleLinkText(t)) { e.preventDefault(); $('#q').value = ''; }
});

// ---------------- routing ----------------
function route() {
  stopWaiting();
  if (spotSection && !/^#\/(spotify|youtube)\//.test(location.hash)) spotSection.pause();
  const m = /^#\/song\/(.+)$/.exec(location.hash);
  const sp = /^#\/spotify\/([A-Za-z0-9]{22})$/.exec(location.hash);
  const yt = /^#\/youtube\/([A-Za-z0-9_-]{11})$/.exec(location.hash);
  if (sp) { $('#spotify').hidden = true; openSource('spotify', sp[1], shareHint); }
  else if (yt) { $('#spotify').hidden = true; openSource('youtube', yt[1], shareHint); }
  else if (m) { $('#spotify').hidden = true; openSong(decodeURIComponent(m[1])); }
  else {
    player.stop();
    updatePlayBtn();
    current = null;
    document.title = 'Keycraft · piano lessons + 3D keyboard';
    $('#song').hidden = true;
    $('#spotify').hidden = true;
    $('#home').hidden = false;
    renderResults();
  }
}
window.addEventListener('hashchange', route);
renderChips();
// Arrived through the share sheet (Android / installed web app)?
let shareHint = '';
{
  const qp = new URLSearchParams(location.search);
  const shared = [qp.get('url'), qp.get('text'), qp.get('title')].filter(Boolean).join(' ');
  if (shared) {
    shareHint = [qp.get('title'), qp.get('text')].filter(Boolean).join(' ');
    history.replaceState(null, '', location.pathname + location.hash);
    if (!handleLinkText(shared)) toast("That share wasn't a Spotify or YouTube link.");
  }
}
route();
window.keycraft = { player, get current() { return current; }, get kb() { return kb; } };
