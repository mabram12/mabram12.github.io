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
  const x = audioBuffer.getChannelData ? audioBuffer.getChannelData(0) : audioBuffer;
  return mod.noteFramesToTime(mod.addPitchBendsToNoteEvents(contours, raw)).map((n) => {
    const bends = n.pitchBends || [];
    const mean = bends.reduce((a, b) => a + b, 0) / (bends.length || 1);
    const bend = Math.sqrt(bends.reduce((a, b) => a + (b - mean) ** 2, 0) / (bends.length || 1));
    return {
      start: n.startTimeSeconds, dur: n.durationSeconds, midi: n.pitchMidi, amp: n.amplitude,
      bend: +bend.toFixed(3), attack: +attackRatio(x, n.startTimeSeconds, n.pitchMidi).toFixed(3),
    };
  });
}

// Energy at the note's own pitch just after vs just before its start. A real re-attack rises;
// a note that Basic Pitch merely split in two (vibrato) doesn't.
function bandEnergy(x, from, len, f) {
  let e = 0;
  for (const h of [1, 2]) {
    const w = (2 * Math.PI * f * h) / SR;
    const c = 2 * Math.cos(w);
    let s1 = 0, s2 = 0;
    for (let i = 0; i < len; i++) {
      const v = x[from + i] || 0;
      const hann = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (len - 1));
      const s0 = v * hann + c * s1 - s2;
      s2 = s1; s1 = s0;
    }
    e += s1 * s1 + s2 * s2 - c * s1 * s2;
  }
  return e;
}
export function attackRatio(x, startSec, midi) {
  const f = 440 * 2 ** ((midi - 69) / 12);
  const len = Math.round(0.04 * SR);
  const at = Math.round(startSec * SR);
  const before = bandEnergy(x, Math.max(0, at - Math.round(0.07 * SR)), len, f);
  const after = bandEnergy(x, at + Math.round(0.015 * SR), len, f);
  return Math.sqrt((after + 1e-9) / (before + 1e-9));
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

// Melody = the strongest smooth line through the notes (dynamic programming), not just the top
// note: accompaniment often sits above the tune. Sustained, vibrato-rich notes (voices, leads) score
// higher; big leaps cost a little. Then notes that Basic Pitch split mid-note get re-joined.
export function extractMelody(notes, spb = 0.6) {
  const c = notes.filter((n) => n.midi >= 50 && n.midi <= 88 && n.dur >= 0.05).sort((a, b) => a.start - b.start);
  if (!c.length) return [];
  const sal = c.map((n) => {
    const prior = Math.exp(-0.5 * ((n.midi - 68) / 11) ** 2);
    const vib = n.bend !== undefined ? 1 + Math.min(1, n.bend / 1.5) * 0.6 : 1;
    return (n.amp || 0.5) * Math.pow(Math.min(n.dur, 1.5), 0.75) * prior * vib;
  });
  const best = sal.slice(), prev = new Array(c.length).fill(-1);
  for (let i = 0; i < c.length; i++) {
    for (let j = i - 1; j >= 0 && c[i].start - c[j].start < 6; j--) {
      const ej = c[j].start + c[j].dur;
      if (c[i].start < ej - Math.min(0.12, 0.35 * c[j].dur) || c[i].start <= c[j].start + 0.03) continue;
      const jump = Math.abs(c[i].midi - c[j].midi);
      const gap = Math.max(0, c[i].start - ej);
      const v = best[j] + sal[i] - 0.035 * Math.max(0, jump - 2) - (jump > 9 ? 0.12 : 0) - 0.02 * Math.min(gap / spb, 4);
      if (v > best[i]) { best[i] = v; prev[i] = j; }
    }
  }
  let k = best.indexOf(Math.max(...best));
  const path = [];
  while (k >= 0) { c[k].isMel = true; path.push({ ...c[k] }); k = prev[k]; }
  path.reverse();
  const out = [];
  for (const n of path) {
    const p = out[out.length - 1];
    if (p) {
      const pe = p.start + p.dur;
      if (n.start < pe) { p.dur = Math.max(0.05, n.start - p.start); p.bd = p.dur / spb; } // trim overlaps
      const split = p.midi === n.midi && n.start - (p.start + p.dur) < 0.06 && (n.attack === undefined ? false : n.attack < 1.35);
      if (split) { p.dur = n.start + n.dur - p.start; p.bd = p.dur / spb; continue; }
    }
    out.push(n);
  }
  return out;
}

// notes: [{start, dur, midi, amp, bend?, attack?}] in seconds. Returns a song for the arranger.
export function notesToSong(notes, title = 'My recording') {
  notes = notes.filter((n) => n.dur > 0.04 && n.midi >= 28 && n.midi <= 96);
  if (notes.length < 6) throw new Error("Couldn't hear enough clear notes. Try a cleaner recording or play/hum the melody on its own.");
  const { bpm, offset } = detectTempo(notes);
  const spb = 60 / bpm;
  const raw = notes.map((n) => ({ ...n, b: (n.start - offset) / spb, bd: n.dur / spb }));
  const minB = Math.floor(Math.min(...raw.map((n) => n.b)));
  const maxB = Math.ceil(Math.max(...raw.map((n) => n.b + n.bd)));
  const key = detectKey(notes);
  const cands = chordCandidates(key.tonic, key.mode);

  // 1. melody (flags the notes it used so harmony can down-weight them)
  const mel = extractMelody(raw, spb);
  if (mel.length < 4) throw new Error("Couldn't find a clear melody line in this recording.");

  // 2. per-beat chroma, bass chroma and accents
  const nB = maxB - minB + 1;
  const chroma = Array.from({ length: nB }, () => new Array(12).fill(0));
  const bass = Array.from({ length: nB }, () => new Array(12).fill(0));
  const accent = new Array(nB).fill(0);
  const lowest = Math.min(...raw.map((n) => n.midi));
  for (const n of raw) {
    const w0 = (n.amp || 0.5) * (n.isMel ? 0.45 : 1);
    const isBass = n.midi < Math.max(55, lowest + 7);
    for (let k = Math.floor(n.b); k < n.b + n.bd; k++) {
      const ov = Math.min(k + 1, n.b + n.bd) - Math.max(k, n.b);
      if (ov <= 0 || k - minB < 0 || k - minB >= nB) continue;
      chroma[k - minB][n.midi % 12] += ov * w0;
      if (isBass) bass[k - minB][n.midi % 12] += ov * (n.amp || 0.5);
    }
    const kb = Math.round(n.b);
    if (Math.abs(n.b - kb) < 0.2 && kb - minB >= 0 && kb - minB < nB) accent[kb - minB] += (n.amp || 0.5) * Math.min(n.bd, 2) * (n.midi < 55 ? 1.5 : 1);
  }
  const sumWin = (arr, s, len) => {
    const out = new Array(12).fill(0);
    for (let k = s; k < s + len; k++) if (k - minB >= 0 && k - minB < nB) arr[k - minB].forEach((v, i) => (out[i] += v));
    return out;
  };
  const scoreChord = (c, ch, bs) => {
    let dot = 0, nt = 0, e = 0;
    for (let i = 0; i < 12; i++) { dot += c.tpl[i] * ch[i]; nt += c.tpl[i] * c.tpl[i]; e += ch[i]; }
    let bassTot = 0; for (let i = 0; i < 12; i++) bassTot += bs[i];
    const bassFit = bassTot ? (bs[c.c.root] * 1 + (bs[c.c.pcs[2]] || 0) * 0.35 + (bs[c.c.pcs[1]] || 0) * 0.2) / bassTot : 0;
    return dot / Math.sqrt(nt) / (e || 1) + 0.35 * bassFit + c.prior * 0.6;
  };
  const bestChord = (s, len) => {
    const ch = sumWin(chroma, s, len), bs = sumWin(bass, s, len);
    const e = ch.reduce((a, b) => a + b, 0);
    if (!e) return { c: null, s: 0, e: 0, all: [] };
    const all = cands.map((c) => ({ c, s: scoreChord(c, ch, bs) })).sort((a, b) => b.s - a.s);
    return { c: all[0].c, s: all[0].s, e, all };
  };

  // 3. metre and downbeat: which bar grid makes the harmony most stable and puts accents on beat 1?
  let hyp = null;
  for (const B of [4, 3]) {
    for (let ph = 0; ph < B; ph++) {
      let fit = 0, energy = 0, acc = 0, accAll = 0;
      const start = minB - ((((minB - ph) % B) + B) % B);
      for (let s = start; s <= maxB; s += B) {
        const r = bestChord(s, B);
        fit += r.s * r.e; energy += r.e;
        if (s - minB >= 0 && s - minB < nB) acc += accent[s - minB];
      }
      for (const a of accent) accAll += a;
      const score = fit / (energy || 1) + 0.5 * (acc / (accAll || 1)) * (B / 4);
      if (!hyp || score > hyp.score) hyp = { B, ph, start, score };
    }
  }
  const B = hyp.B;
  const first = hyp.start;

  // 4. chords per bar (4/4 may change at the half bar when that clearly fits better)
  const chords = [];
  let prev = null;
  const push = (t, d, r) => {
    let pick = r.c || prev || cands[0].c;
    if (prev && r.all.length) { const ps = r.all.find((x) => x.c === prev); if (ps && ps.s >= r.s * 0.94) pick = prev; }
    const last = chords[chords.length - 1];
    if (last && last.name === pick.name) last.d += d;
    else chords.push({ t, d, name: pick.name, chord: pick.c });
    prev = pick;
  };
  const melEnd = Math.max(...mel.map((n) => n.b + n.bd));
  const lastBeat = Math.max(melEnd, maxB);
  for (let s = first; s < lastBeat; s += B) {
    const whole = bestChord(s, B);
    if (B === 4) {
      const h1 = bestChord(s, 2), h2 = bestChord(s + 2, 2);
      if (h1.c && h2.c && h1.c !== h2.c && (h1.s * h1.e + h2.s * h2.e) > whole.s * whole.e * 1.06) {
        push(s - first, 2, h1); push(s + 2 - first, 2, h2); continue;
      }
    }
    push(s - first, B, whole);
  }

  // 5. quantise the melody to an eighth-note grid
  const grid = new Map();
  for (const n of mel) {
    const q = Math.max(0, Math.round((n.b - first) * 2) / 2);
    const cur = grid.get(q);
    if (!cur || n.dur > cur.dur) grid.set(q, n);
  }
  const qs = [...grid.keys()].sort((a, b) => a - b);
  const melody = qs.map((q, i) => {
    const n = grid.get(q);
    const own = Math.max(0.5, Math.round(n.bd * 2) / 2);
    const next = qs[i + 1] !== undefined ? qs[i + 1] - q : own;
    return { t: q, d: Math.max(0.5, Math.min(4, next, own + 0.5)), midi: n.midi };
  });
  const end = Math.max(...melody.map((n) => n.t + n.d), chords.reduce((a, c) => a + c.d, 0));
  const length = Math.ceil(end / B) * B;
  const cl = chords.reduce((a, c) => a + c.d, 0);
  if (cl < length) chords[chords.length - 1].d += length - cl;
  return {
    id: 'rec-' + Date.now().toString(36), title, artist: 'Your recording', recorded: true,
    beatsPerBar: B, bpm, tonic: key.tonic, mode: key.mode, melody, chords, length, t0: offset + first * spb,
  };
}

// Compact storage form (chords by name) and back.
export const packSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name })) });
export const unpackSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name, chord: c.name === 'N' ? null : parseChord(c.name) })) });
