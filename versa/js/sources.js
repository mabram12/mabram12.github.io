// Playback sources that give us a clock: Spotify embed, YouTube embed, a local audio file,
// or a plain timer for songs playing somewhere else (phone speaker, car, the Spotify app).
// Every source exposes: time() seconds, playing, duration, play(), pause(), seek(s), destroy(), status.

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

function loadScript(src, readyName, getter) {
  return new Promise((resolve, reject) => {
    const already = getter && getter();
    if (already) { resolve(already); return; }
    const prev = window[readyName];
    window[readyName] = (arg) => { if (prev) prev(arg); resolve(arg || (getter && getter())); };
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onerror = () => reject(new Error('blocked'));
    document.head.appendChild(s);
    setTimeout(() => reject(new Error('timed out')), 15000);
  });
}
let spApi = null, ytApi = null;
const loadSpotify = () => (spApi = spApi || loadScript('https://open.spotify.com/embed/iframe-api/v1', 'onSpotifyIframeApiReady').catch((e) => { spApi = null; throw e; }));
const loadYouTube = () => (ytApi = ytApi || loadScript('https://www.youtube.com/iframe_api', 'onYouTubeIframeAPIReady', () => window.YT && window.YT.Player && window.YT).catch((e) => { ytApi = null; throw e; }));

function base(kind, onChange) {
  return {
    kind, playing: false, duration: 0, status: 'loading', title: '', author: '',
    changed() { if (onChange) onChange(this); },
  };
}

export function spotifySource(host, id, onChange) {
  const s = base('spotify', onChange);
  let ctl = null, pos = 0, at = performance.now(), dead = false;
  s.time = () => (s.playing ? pos + (performance.now() - at) / 1000 : pos);
  s.play = () => ctl && ctl.resume();
  s.pause = () => ctl && ctl.pause();
  s.seek = (t) => { if (ctl) { ctl.seek(Math.max(0, Math.round(t * 10) / 10)); pos = t; at = performance.now(); } };
  s.destroy = () => { dead = true; try { ctl && ctl.destroy && ctl.destroy(); } catch { /* gone */ } };
  host.innerHTML = '<div></div>';
  host.className = 'player-host sp';
  loadSpotify().then((API) => {
    if (dead) return;
    API.createController(host.firstChild, { uri: 'spotify:track:' + id, width: '100%', height: 152 }, (c) => {
      if (dead) { c.destroy && c.destroy(); return; }
      ctl = c;
      s.status = 'ready';
      c.addListener('playback_update', (e) => {
        const d = e.data || {};
        pos = (d.position || 0) / 1000;
        at = performance.now();
        s.playing = !d.isPaused && !d.isBuffering;
        if (d.duration) s.duration = d.duration / 1000;
        s.preview = !!(d.duration && d.duration <= 31000);
        s.changed();
      });
      s.changed();
    });
  }).catch(() => {
    if (dead) return;
    host.innerHTML = `<iframe title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" src="https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0"></iframe>`;
    s.status = 'nocontrol';
    s.changed();
  });
  return s;
}

export function youtubeSource(host, id, onChange) {
  const s = base('youtube', onChange);
  let p = null, poll = null, dead = false;
  s.time = () => (p && p.getCurrentTime ? p.getCurrentTime() || 0 : 0);
  s.play = () => p && p.playVideo();
  s.pause = () => p && p.pauseVideo();
  s.seek = (t) => p && p.seekTo(Math.max(0, t), true);
  s.destroy = () => { dead = true; clearInterval(poll); try { p && p.destroy(); } catch { /* gone */ } };
  host.innerHTML = '<div></div>';
  host.className = 'player-host yt';
  loadYouTube().then((YT) => {
    if (dead) return;
    p = new YT.Player(host.firstChild, {
      videoId: id, width: '100%', height: '100%',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
      events: {
        onReady: () => {
          if (dead) return;
          s.status = 'ready';
          const d = p.getVideoData && p.getVideoData();
          if (d) { s.title = d.title || ''; s.author = d.author || ''; }
          poll = setInterval(() => {
            const playing = p.getPlayerState() === YT.PlayerState.PLAYING;
            const dur = p.getDuration() || 0;
            if (playing !== s.playing || Math.abs(dur - s.duration) > 0.5) { s.playing = playing; s.duration = dur; s.changed(); }
          }, 200);
          s.changed();
        },
        onError: (e) => { s.status = e.data === 101 || e.data === 150 ? 'embedblocked' : 'error'; s.changed(); },
      },
    });
  }).catch(() => {
    if (dead) return;
    host.innerHTML = `<iframe title="YouTube player" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube.com/embed/${id}?playsinline=1&rel=0"></iframe>`;
    s.status = 'nocontrol';
    s.changed();
  });
  return s;
}

export function audioSource(host, blob, onChange) {
  const s = base('file', onChange);
  const url = URL.createObjectURL(blob);
  host.innerHTML = '';
  host.className = 'player-host file';
  const a = document.createElement('audio');
  a.controls = true; a.preload = 'auto'; a.src = url;
  host.appendChild(a);
  const sync = () => { s.playing = !a.paused && !a.ended; s.duration = isFinite(a.duration) ? a.duration : 0; s.changed(); };
  ['play', 'pause', 'ended', 'loadedmetadata', 'seeked'].forEach((ev) => a.addEventListener(ev, sync));
  a.addEventListener('loadedmetadata', () => { s.status = 'ready'; sync(); });
  a.addEventListener('error', () => { s.status = 'error'; s.changed(); });
  s.audio = a;
  s.time = () => a.currentTime;
  s.play = () => a.play().catch(() => {});
  s.pause = () => a.pause();
  s.seek = (t) => { a.currentTime = Math.max(0, t); };
  s.destroy = () => { a.pause(); URL.revokeObjectURL(url); };
  return s;
}

// A stopwatch for music playing elsewhere. Tap a line to tell it where the song is.
export function clockSource(host, onChange, { duration = 0 } = {}) {
  const s = base('clock', onChange);
  let pos = 0, at = 0;
  s.status = 'ready';
  s.duration = duration;
  host.innerHTML = '';
  host.className = 'player-host clock';
  s.time = () => (s.playing ? pos + (performance.now() - at) / 1000 : pos);
  s.play = () => { if (!s.playing) { at = performance.now(); s.playing = true; s.changed(); } };
  s.pause = () => { if (s.playing) { pos = s.time(); s.playing = false; s.changed(); } };
  s.seek = (t) => { pos = Math.max(0, t); at = performance.now(); s.changed(); };
  s.destroy = () => { s.playing = false; };
  return s;
}

// Song title from a link, without an API key.
export async function oembedTitle(kind, id, fetchImpl = fetch) {
  const url = kind === 'spotify'
    ? `https://open.spotify.com/oembed?url=${encodeURIComponent('https://open.spotify.com/track/' + id)}`
    : `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`;
  try {
    const r = await fetchImpl(url);
    if (!r.ok) return null;
    const j = await r.json();
    return { title: j.title || '', author: j.author_name || '' };
  } catch { return null; }
}
