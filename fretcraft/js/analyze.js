// Recording analysis: Spotify's open-source Basic Pitch model (runs in the browser) turns audio
// into notes, then we find tempo, key, the top melody line and a chord per half bar.
import { parseChord, pcName } from './music.js';

const SR = 22050;
export const MAX_SECONDS = 60;
let loaded = null;

async function loadModel() {
  if (!loaded) {
    loaded = import('../vendor/basicpitch.js').then((mod) => ({
      mod, bp: new mod.BasicPitch(new URL('../vendor/model/model.json', import.meta.url).href),
    }));
  }
  return loaded;
}

export async function decodeToMono(blob) {
  const data = await blob.arrayBuffer();
  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = new AC();
  let buf;
  try { buf = await ac.decodeAudioData(data); } finally { ac.close(); }
  const dur = Math.min(buf.duration, MAX_SECONDS);
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(dur * SR)), SR);
  const src = off.createBufferSource();
  src.buffer = buf;
  src.connect(off.destination);
  src.start(0);
  const out = await off.startRendering();
  return { audio: out, duration: dur, truncated: buf.duration > MAX_SECONDS };
}

export async function transcribe(audioBuffer, onProgress) {
  const { mod, bp } = await loadModel();
  const frames = [], onsets = [], contours = [];
  await bp.evaluateModel(audioBuffer, (f, o, c) => { frames.push(...f); onsets.push(...o); contours.push(...c); }, (p) => onProgress && onProgress(p));
  const raw = mod.outputToNotesPoly(frames, onsets, 0.5, 0.3, 5);
  return mod.noteFramesToTime(mod.addPitchBendsToNoteEvents(contours, raw)).map((n) => ({
    start: n.startTimeSeconds, dur: n.durationSeconds, midi: n.pitchMidi, amp: n.amplitude,
  }));
}

// ---- symbolic analysis (pure, testable) ----
const MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

function corr(a, b) {
  const ma = a.reduce((x, y) => x + y) / a.length, mb = b.reduce((x, y) => x + y) / b.length;
  let n = 0, da = 0, db = 0;
  for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
  return n / Math.sqrt(da * db || 1);
}

export function detectKey(notes) {
  const chroma = new Array(12).fill(0);
  for (const n of notes) chroma[((n.midi % 12) + 12) % 12] += n.dur * (n.amp || 1);
  let best = { tonic: 0, mode: 'major', score: -2 };
  for (let t = 0; t < 12; t++) {
    const rot = chroma.map((_, i) => chroma[(i + t) % 12]);
    const a = corr(rot, MAJOR), b = corr(rot, MINOR);
    if (a > best.score) best = { tonic: t, mode: 'major', score: a };
    if (b > best.score) best = { tonic: t, mode: 'minor', score: b };
  }
  return best;
}

export function detectTempo(notes) {
  const fps = 100;
  const end = Math.max(...notes.map((n) => n.start)) + 1;
  const env = new Float32Array(Math.ceil(end * fps) + 1);
  for (const n of notes) env[Math.round(n.start * fps)] += 0.3 + (n.amp || 1);
  // smooth a little
  const sm = env.map((_, i) => (env[i - 1] || 0) * 0.5 + env[i] + (env[i + 1] || 0) * 0.5);
  let best = { bpm: 100, score: -1, lag: 60 };
  for (let bpm = 56; bpm <= 184; bpm += 1) {
    const lag = (60 / bpm) * fps;
    let s = 0;
    for (let i = 0; i + lag < sm.length; i++) {
      const j = i + lag, j0 = Math.floor(j), fr = j - j0;
      s += sm[i] * (sm[j0] * (1 - fr) + (sm[j0 + 1] || 0) * fr);
    }
    // gentle preference for moderate tempos
    s *= Math.exp(-0.5 * (Math.log2(bpm / 100) / 0.7) ** 2);
    if (s > best.score) best = { bpm, score: s, lag };
  }
  // phase: where do the beats fall?
  let bestOff = 0, bestS = -1;
  for (let off = 0; off < best.lag; off++) {
    let s = 0;
    for (let x = off; x < sm.length; x += best.lag) s += sm[Math.round(x)] || 0;
    if (s > bestS) { bestS = s; bestOff = off; }
  }
  return { bpm: best.bpm, offset: bestOff / fps };
}

function chordCandidates(tonic, mode) {
  const deg = mode === 'major'
    ? [[0, '', 0.22], [2, 'm', 0.0], [4, 'm', -0.04], [5, '', 0.14], [7, '', 0.15], [9, 'm', 0.07], [7, '7', 0.05]]
    : [[0, 'm', 0.22], [3, '', 0.08], [5, 'm', 0.12], [7, 'm', 0.02], [7, '', 0.14], [8, '', 0.07], [10, '', 0.07], [7, '7', 0.06]];
  return deg.map(([i, q, prior]) => {
    const c = parseChord(pcName((tonic + i) % 12) + q);
    const tpl = new Array(12).fill(0);
    c.pcs.forEach((p, k) => (tpl[p] = k === 0 ? 1.3 : 1));
    return { c, tpl, prior, name: pcName(c.root) + q };
  });
}

// notes: [{start, dur, midi, amp}] in seconds. Returns a song for the arranger.
export function notesToSong(notes, title = 'My recording') {
  notes = notes.filter((n) => n.dur > 0.04 && n.midi >= 36 && n.midi <= 96);
  if (notes.length < 6) throw new Error("Couldn't hear enough clear notes. Try a cleaner recording or play/hum the melody on its own.");
  const { bpm, offset } = detectTempo(notes);
  const spb = 60 / bpm;
  const B = 4;
  const toBeat = (sec) => (sec - offset) / spb;
  let first = Math.floor(Math.min(...notes.map((n) => toBeat(n.start))) / B) * B;
  const beatNotes = notes.map((n) => ({ ...n, b: toBeat(n.start) - first, bd: n.dur / spb }));

  // melody = the top line: drop notes covered by a louder-ish higher note at the same moment
  const sorted = beatNotes.slice().sort((a, b) => a.b - b.b);
  const mel = sorted.filter((n) => n.midi >= 50 && !sorted.some((o) => o !== n && o.midi > n.midi && o.amp >= n.amp * 0.6 && o.b <= n.b + 0.2 && o.b + o.bd > n.b + 0.1));
  const grid = new Map();
  for (const n of mel) {
    const q = Math.max(0, Math.round(n.b * 2) / 2);
    const cur = grid.get(q);
    if (!cur || n.midi > cur.midi) grid.set(q, n);
  }
  const qs = [...grid.keys()].sort((a, b) => a - b);
  if (qs.length < 4) throw new Error("Couldn't find a clear melody line in this recording.");
  const melody = qs.map((q, i) => {
    const n = grid.get(q);
    const next = qs[i + 1] !== undefined ? qs[i + 1] : q + Math.max(1, Math.round(n.bd * 2) / 2);
    return { t: q, d: Math.max(0.5, Math.min(4, next - q, Math.max(0.5, Math.round(n.bd * 2) / 2 || 0.5))), midi: n.midi };
  });
  const key = detectKey(notes);
  const end = Math.max(...melody.map((n) => n.t + n.d), ...beatNotes.map((n) => n.b + n.bd));
  const length = Math.ceil(end / B) * B;

  const cands = chordCandidates(key.tonic, key.mode);
  const chords = [];
  let prev = null;
  for (let w = 0; w < length; w += 2) {
    const chroma = new Array(12).fill(0);
    let lowest = null;
    for (const n of beatNotes) {
      const ov = Math.min(w + 2, n.b + n.bd) - Math.max(w, n.b);
      if (ov <= 0) continue;
      chroma[n.midi % 12] += ov * (n.amp || 1);
      if (!lowest || n.midi < lowest.midi) lowest = n;
    }
    if (lowest) chroma[lowest.midi % 12] += 0.5;
    const tot = chroma.reduce((a, b) => a + b, 0);
    let pick = prev || cands[0];
    if (tot > 0) {
      const scored = cands.map((c) => {
        let dot = 0, nt = 0;
        for (let i = 0; i < 12; i++) { dot += c.tpl[i] * chroma[i]; nt += c.tpl[i] * c.tpl[i]; }
        return { c, s: dot / (Math.sqrt(nt) * Math.sqrt(chroma.reduce((a, b) => a + b * b, 0))) + c.prior };
      }).sort((a, b) => b.s - a.s);
      pick = scored[0].c;
      if (prev) { const ps = scored.find((x) => x.c === prev); if (ps && ps.s >= scored[0].s * 0.93) pick = prev; }
    }
    const last = chords[chords.length - 1];
    if (last && last.name === pick.name) last.d += 2;
    else chords.push({ t: w, d: 2, name: pick.name, chord: pick.c });
    prev = pick;
  }
  return {
    id: 'rec-' + Date.now().toString(36), title, artist: 'Your recording', recorded: true,
    beatsPerBar: B, bpm, tonic: key.tonic, mode: key.mode, melody, chords, length,
  };
}

// Compact storage form (chords by name) and back.
export const packSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name })) });
export const unpackSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name, chord: c.name === 'N' ? null : parseChord(c.name) })) });
