// Spotify embed control (official iFrame API) + a section picker for what gets analysed.
const $ = (s) => document.querySelector(s);
export const MIN_LEN = 8, MAX_LEN = 600; // up to 10 minutes: a whole song
const fmt = (s) => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

let apiPromise = null;
function loadApi() {
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const prev = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = (API) => { if (prev) prev(API); resolve(API); };
      const s = document.createElement('script');
      s.src = 'https://open.spotify.com/embed/iframe-api/v1';
      s.async = true;
      s.onerror = () => reject(new Error('Spotify player API blocked'));
      document.head.appendChild(s);
      setTimeout(() => reject(new Error('Spotify player API timed out')), 15000);
    });
    apiPromise.catch(() => { apiPromise = null; });
  }
  return apiPromise;
}

let ytPromise = null;
function loadYouTube() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytPromise) {
    ytPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      s.onerror = () => reject(new Error('YouTube player API blocked'));
      document.head.appendChild(s);
      setTimeout(() => reject(new Error('YouTube player API timed out')), 15000);
    });
    ytPromise.catch(() => { ytPromise = null; });
  }
  return ytPromise;
}

// kind: 'spotify' (track id) or 'youtube' (video id). onTitle(title) fires if the player reports one.
export function createSection(kind, id, { onTitle } = {}) {
  const st = {
    kind, id, controller: null, duration: 0, position: 0, paused: true, start: 0, len: 30,
    preview: false, loop: false, onUpdate: null, durationKnown: false, lastUpdate: 0,
  };
  const host = $('#sp-embed-host');
  host.classList.toggle('yt', kind === 'youtube');
  const label = kind === 'youtube' ? 'YouTube' : 'Spotify';
  const note = (t) => { $('#sec-note').textContent = t; };
  const fallback = () => {
    host.innerHTML = kind === 'youtube'
      ? `<iframe id="sp-embed" title="YouTube player" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube.com/embed/${id}?playsinline=1&rel=0"></iframe>`
      : `<iframe id="sp-embed" title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" src="https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0"></iframe>`;
    note(`Fretcraft couldn't control this ${label} player, so the section picker can't play for you. Use “Listen & analyse”, then press play on the player yourself.`);
  };

  // Shared handler: every player reports {position, duration, paused} in seconds.
  function update(position, duration, paused) {
    st.position = position;
    st.paused = paused;
    st.lastUpdate = performance.now();
    if (duration && Math.abs(duration - st.duration) > 0.5) {
      st.duration = duration;
      st.durationKnown = true;
      clamp();
      paint();
      note(kind === 'spotify' && st.duration <= 31
        ? 'Spotify is only giving this browser a 30-second preview. Log in at open.spotify.com in this browser to pick from the whole song.'
        : '');
    }
    const c = st.controller;
    if (c && st.preview && !st.paused && st.position >= st.start + st.len - 0.15) {
      if (st.loop) c.seek(st.start);
      else { c.pause(); st.preview = false; paintPreview(); }
    }
    if (st.onUpdate) st.onUpdate(st);
    paintPos();
    paintPreview();
  }

  // ---- player ----
  if (kind === 'spotify') {
    loadApi().then((API) => {
      if (st.dead) return;
      host.innerHTML = '<div></div>';
      API.createController(host.firstChild, { uri: 'spotify:track:' + id, width: Math.max(250, host.clientWidth), height: 152 }, (c) => {
        if (st.dead) { c.destroy && c.destroy(); return; }
        st.controller = {
          seek: (sec) => c.seek(Math.floor(sec)), resume: () => c.resume(), pause: () => c.pause(),
          destroy: () => c.destroy && c.destroy(),
        };
        c.addListener('playback_update', (e) => {
          const d = e.data || {};
          update((d.position || 0) / 1000, (d.duration || 0) / 1000, !!d.isPaused);
        });
        c.addListener('ready', () => { if (!st.durationKnown) note('Press Preview (or play) once to load the song length.'); });
      });
    }).catch(fallback);
  } else {
    loadYouTube().then((YT) => {
      if (st.dead) return;
      host.innerHTML = '<div></div>';
      let poll = null;
      const p = new YT.Player(host.firstChild, {
        videoId: id, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onReady: () => {
            if (st.dead) return;
            st.controller = {
              seek: (sec) => p.seekTo(sec, true), resume: () => p.playVideo(), pause: () => p.pauseVideo(),
              destroy: () => { clearInterval(poll); p.destroy(); },
            };
            const data = p.getVideoData && p.getVideoData();
            if (data && data.title && onTitle) onTitle(data.title, data.author);
            const tick = () => {
              if (st.dead) return;
              const ps = p.getPlayerState();
              update(p.getCurrentTime() || 0, p.getDuration() || 0, ps !== YT.PlayerState.PLAYING);
            };
            poll = setInterval(tick, 150);
            tick();
          },
          onError: (e) => {
            note(e.data === 101 || e.data === 150
              ? "This video's owner doesn't allow it to play inside other apps. Play it in the YouTube app out loud and use “Listen & analyse”, pressing play yourself."
              : "YouTube couldn't play this video here.");
            st.controller = null;
          },
        },
      });
    }).catch(fallback);
  }

  // ---- picker ----
  const track = $('#sec-track'), sel = $('#sec-sel');
  const total = () => (st.durationKnown ? st.duration : Math.max(240, st.start + st.len + 10));
  function clamp() {
    st.len = Math.max(MIN_LEN, Math.min(MAX_LEN, st.len));
    if (st.durationKnown) { st.len = Math.min(st.len, st.duration); st.start = Math.min(st.start, st.duration - st.len); }
    st.start = Math.max(0, st.start);
  }
  function paint() {
    const T = total();
    sel.style.left = (st.start / T) * 100 + '%';
    sel.style.width = (st.len / T) * 100 + '%';
    $('#sec-len').textContent = Math.round(st.len) + ' s';
    $('#sec-times').textContent = `${fmt(st.start)} – ${fmt(st.start + st.len)}`;
    $('#sec-dur').textContent = st.durationKnown ? fmt(st.duration) : '--:--';
    $('#sec-mid').textContent = st.durationKnown ? fmt(st.duration / 2) : '';
    const whole = st.durationKnown && st.start < 0.5 && st.len >= Math.min(MAX_LEN, st.duration) - 0.5;
    document.querySelectorAll('.lenbtn').forEach((b) => b.classList.toggle('on', b.dataset.len === 'all' ? whole : !whole && Number(b.dataset.len) === Math.round(st.len)));
  }
  function paintPos() { $('#sec-pos').style.left = Math.min(100, (st.position / total()) * 100) + '%'; }
  function paintPreview() { $('#sec-preview').textContent = st.preview && !st.paused ? '❚❚ Stop preview' : '▶ Preview section'; }
  $('#sec-lens').innerHTML = [15, 30, 60].map((n) => `<button class="btn small lenbtn" data-len="${n}">${n < 60 ? n + ' s' : '1 min'}</button>`).join('')
    + '<button class="btn small lenbtn" data-len="all">Whole song</button>';
  $('#sec-lens').onclick = (e) => {
    const b = e.target.closest('.lenbtn'); if (!b) return;
    if (b.dataset.len === 'all') {
      if (!st.durationKnown) { note(kind === 'spotify' ? 'Press Preview (or play) once so Fretcraft knows how long the song is.' : 'The video is still loading. Try again in a moment.'); return; }
      st.start = 0; st.len = Math.min(MAX_LEN, st.duration);
    } else st.len = Number(b.dataset.len);
    clamp(); paint();
  };
  document.querySelectorAll('[data-nudge]').forEach((b) => (b.onclick = () => { st.start += Number(b.dataset.nudge); clamp(); paint(); }));
  $('#sec-here').onclick = () => { st.start = Math.floor(st.position); clamp(); paint(); };

  let drag = null;
  const timeAt = (clientX) => { const r = track.getBoundingClientRect(); return ((clientX - r.left) / r.width) * total(); };
  track.onpointerdown = (e) => {
    const h = e.target.dataset && e.target.dataset.h;
    const t = timeAt(e.clientX);
    if (h) drag = { mode: h, t0: t, start: st.start, len: st.len };
    else if (e.target.closest('#sec-sel')) drag = { mode: 'move', t0: t, start: st.start, len: st.len };
    else { st.start = t - st.len / 2; clamp(); paint(); drag = { mode: 'move', t0: t, start: st.start, len: st.len }; }
    track.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  track.onpointermove = (e) => {
    if (!drag) return;
    const dt = timeAt(e.clientX) - drag.t0;
    if (drag.mode === 'move') st.start = drag.start + dt;
    else if (drag.mode === 'l') { const end = drag.start + drag.len; st.start = Math.min(end - MIN_LEN, Math.max(end - MAX_LEN, drag.start + dt)); st.len = end - st.start; }
    else st.len = drag.len + dt;
    clamp();
    paint();
  };
  track.onpointerup = () => { drag = null; st.start = Math.round(st.start); st.len = Math.round(st.len); clamp(); paint(); };

  $('#sec-preview').onclick = () => {
    if (!st.controller) { note('The Spotify player is still loading (or blocked). Try again in a moment.'); return; }
    if (st.preview && !st.paused) { st.controller.pause(); st.preview = false; paintPreview(); return; }
    st.preview = true;
    playFromStart();
    paintPreview();
  };
  const loopBtn = $('#sec-loop');
  loopBtn.classList.remove('on');
  loopBtn.onclick = () => { st.loop = !st.loop; loopBtn.classList.toggle('on', st.loop); };

  function playFromStart() {
    const c = st.controller;
    c.seek(st.start);
    c.resume();
    // the first resume can be swallowed while the embed loads; nudge once more
    setTimeout(() => { if (st.paused && st.controller) { c.seek(st.start); c.resume(); } }, 900);
  }

  paint();
  paintPreview();
  note('');

  return {
    state: st,
    get controllable() { return !!st.controller; },
    playSection() { st.preview = false; playFromStart(); },
    pause() { if (st.controller) st.controller.pause(); st.preview = false; paintPreview(); },
    destroy() { st.dead = true; st.onUpdate = null; if (st.controller) { try { st.controller.pause(); st.controller.destroy(); } catch { /* gone */ } } },
  };
}

export const createSpotifySection = (id) => createSection('spotify', id);
