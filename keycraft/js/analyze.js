// Recording analysis: Spotify's open-source Basic Pitch model (runs in the browser) turns audio
// into notes, then we find tempo, key, the top melody line and a chord per half bar.
import { parseChord, pcName } from './music.js';

const SR = 22050;
export const MAX_SECONDS = 600; // 10 minutes: whole songs
let loaded = null;

async function loadModel() {
  if (!loaded) {
    loaded = import('../vendor/basicpitch.js').then((mod) => ({
      mod, bp: new mod.BasicPitch(new URL('../vendor/model/model.json', import.meta.url).href),
    }));
  }
  return loaded;
}

export async function decodeToMono(blob, skip = 0) {
  const data = await blob.arrayBuffer();
  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = new AC();
  let buf;
  try { buf = await ac.decodeAudioData(data); } finally { ac.close(); }
  skip = Math.max(0, Math.min(skip || 0, buf.duration - 1));
  const dur = Math.min(buf.duration - skip, MAX_SECONDS);
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(dur * SR)), SR);
  const src = off.createBufferSource();
  src.buffer = buf;
  src.connect(off.destination);
  src.start(0, skip);
  const out = await off.startRendering();
  return { audio: out, duration: dur, truncated: buf.duration - skip > MAX_SECONDS };
}

export async function transcribe(audioBuffer, onProgress) {
  const { mod, bp } = await loadModel();
  const frames = [], onsets = [], contours = [];
  await bp.evaluateModel(audioBuffer, (f, o, c) => { frames.push(...f); onsets.push(...o); contours.push(...c); }, (p) => onProgress && onProgress(p));
  const raw = mod.outputToNotesPoly(frames, onsets, 0.5, 0.3, 5);
  const x = audioBuffer.getChannelData ? audioBuffer.getChannelData(0) : audioBuffer;
  const env = onsetEnvelope(x);
  const out = mod.noteFramesToTime(mod.addPitchBendsToNoteEvents(contours, raw)).map((n) => {
    const bends = n.pitchBends || [];
    const mean = bends.reduce((a, b) => a + b, 0) / (bends.length || 1);
    const bend = Math.sqrt(bends.reduce((a, b) => a + (b - mean) ** 2, 0) / (bends.length || 1));
    return {
      start: n.startTimeSeconds, dur: n.durationSeconds, midi: n.pitchMidi, amp: n.amplitude,
      bend: +bend.toFixed(3), bendMean: +mean.toFixed(3), attack: +attackRatio(x, n.startTimeSeconds, n.pitchMidi).toFixed(3),
    };
  });
  // keep a compact copy of the frame activations in the vocal/lead range for melody tracking
  const lo = TRACK_LO - 21, hi = TRACK_HI - 21;
  const fr = frames.map((row) => row.slice(lo, hi + 1).map((v) => Math.round(v * 100) / 100));
  const on = onsets.map((row) => row.slice(lo, hi + 1).map((v) => Math.round(v * 100) / 100));
  return { notes: out, env, frames: fr, onsets: on, fps: SR / 256 };
}

// Spectral-flux onset strength at ~100 frames/s, from the audio itself (drums, strums and syllables
// all show up here, which makes the beat far easier to find than from pitched notes alone).
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ar = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci, ai = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k + len / 2] = re[i + k] - ar; im[i + k + len / 2] = im[i + k] - ai;
        re[i + k] += ar; im[i + k] += ai;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
export function onsetEnvelope(x) {
  const N = 1024, hop = 220, bins = 400;
  const win = new Float32Array(N).map((_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1)));
  const frames = Math.max(0, Math.floor((x.length - N) / hop));
  const flux = new Float32Array(frames);
  let prev = new Float32Array(bins);
  const re = new Float32Array(N), im = new Float32Array(N);
  for (let f = 0; f < frames; f++) {
    for (let i = 0; i < N; i++) { re[i] = (x[f * hop + i] || 0) * win[i]; im[i] = 0; }
    fft(re, im);
    const cur = new Float32Array(bins);
    let sum = 0;
    for (let k = 1; k < bins; k++) {
      cur[k] = Math.log1p(100 * Math.hypot(re[k], im[k]));
      const d = cur[k] - prev[k];
      if (d > 0) sum += d;
    }
    flux[f] = sum;
    prev = cur;
  }
  // remove the slowly varying part so only onsets remain
  const out = new Array(frames);
  const W = 15;
  for (let f = 0; f < frames; f++) {
    let m = 0, c = 0;
    for (let k = Math.max(0, f - W); k <= Math.min(frames - 1, f + W); k++) { m += flux[k]; c++; }
    out[f] = +Math.max(0, flux[f] - m / c).toFixed(2);
  }
  return { fps: SR / hop, data: out };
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

// ---- frame-level melody tracking (Viterbi over Basic Pitch's per-frame activations) ----
// Sung notes come out of Basic Pitch as many short fragments (vibrato, slides, reverb), so instead
// of picking from note events we follow the most salient pitch frame by frame, with a cost for
// jumping, then cut the path into notes where the pitch changes or a fresh onset fires.
export const TRACK_LO = 45, TRACK_HI = 88;
const MEL_LO = 52; // melody rarely sits below E3; lower activations are usually bass
export function trackMelody(frames, onsets, fps) {
  const T = frames.length;
  if (!T) return [];
  const P = frames[0].length;
  const prior = Array.from({ length: P }, (_, p) => (TRACK_LO + p < MEL_LO ? 0 : Math.exp(-0.5 * ((TRACK_LO + p - 67) / 12) ** 2)));
  const U = P; // unvoiced state
  const VOICE_MIN = 0.28, JUMP = 0.05, SWITCH = 0.12, VU = 0.25;
  let score = new Float64Array(P + 1);
  const back = new Array(T);
  for (let t = 0; t < T; t++) {
    const row = frames[t];
    const next = new Float64Array(P + 1);
    const bk = new Int16Array(P + 1);
    // best previous voiced state (for jumps), computed once
    let bestV = -Infinity, bestVi = 0;
    for (let q = 0; q < P; q++) if (score[q] > bestV) { bestV = score[q]; bestVi = q; }
    for (let p = 0; p < P; p++) {
      const e = TRACK_LO + p < MEL_LO ? -1 : (row[p] - VOICE_MIN) * (0.6 + 0.4 * prior[p]);
      let b = score[p], bi = p; // stay
      for (let d = 1; d <= 12; d++) {
        for (const q of [p - d, p + d]) {
          if (q < 0 || q >= P) continue;
          const v = score[q] - SWITCH - JUMP * d;
          if (v > b) { b = v; bi = q; }
        }
      }
      const far = bestV - SWITCH - JUMP * 14;
      if (far > b) { b = far; bi = bestVi; }
      const fromU = score[U] - VU;
      if (fromU > b) { b = fromU; bi = U; }
      next[p] = b + e;
      bk[p] = bi;
    }
    // unvoiced
    let bu = score[U], bui = U;
    for (let q = 0; q < P; q++) if (score[q] - VU > bu) { bu = score[q] - VU; bui = q; }
    next[U] = bu;
    bk[U] = bui;
    back[t] = bk;
    score = next;
  }
  let s = 0;
  for (let p = 0; p <= P; p++) if (score[p] > score[s]) s = p;
  const path = new Int16Array(T);
  for (let t = T - 1; t >= 0; t--) { path[t] = s; s = back[t][s]; }
  // smooth out blips shorter than 3 frames
  for (let t = 1; t < T - 1; t++) {
    if (path[t] !== path[t - 1]) {
      let e = t; while (e < T && path[e] === path[t]) e++;
      if (e - t < 3 && t > 0) for (let k = t; k < e; k++) path[k] = path[t - 1];
    }
  }
  // segment into runs of one pitch, then split a run only where its activation clearly dips
  // (a sung repeated note has a short gap; vibrato and reverb don't make a real dip)
  const notes = [];
  let t = 0, prevP = -1, prevStart = -99;
  while (t < T) {
    const p = path[t];
    let e = t; while (e < T && path[e] === p) e++;
    if (p !== U) {
      const sal = [];
      for (let k = t; k < e; k++) sal.push((frames[k - 1] ? frames[k - 1][p] : 0) * 0.25 + frames[k][p] * 0.5 + (frames[k + 1] ? frames[k + 1][p] : 0) * 0.25);
      const cuts = [0];
      const W = 14;
      for (let i = 4; i < sal.length - 4; i++) {
        if (sal[i] > sal[i - 1] || sal[i] > sal[i + 1]) continue;
        const before = Math.max(...sal.slice(Math.max(cuts[cuts.length - 1], i - W), i));
        const after = Math.max(...sal.slice(i + 1, Math.min(sal.length, i + W + 1)));
        let onsetPeak = 0;
        for (let k = i - 1; k <= i + 4; k++) if (onsets[t + k]) onsetPeak = Math.max(onsetPeak, onsets[t + k][p] || 0);
        const ratio = sal[i] / Math.max(1e-6, Math.min(before, after));
        if (ratio < 0.6 || (ratio < 0.82 && onsetPeak > 0.8)) { if (i - cuts[cuts.length - 1] >= 5) cuts.push(i); }
      }
      cuts.push(sal.length);
      for (let c = 0; c + 1 < cuts.length; c++) {
        const a0 = cuts[c], a1 = cuts[c + 1];
        const dur = (a1 - a0) / fps;
        if (dur < 0.08) continue;
        let sum = 0; for (let k = a0; k < a1; k++) sum += sal[k];
        // the activation lags the real attack (slides, consonants, reverb): pull the start back to
        // the strongest onset for this pitch just before it
        let f0 = t + a0, bestOn = 0.35;
        // never reach back into the previous note, and don't take a semitone-below onset that was the previous note's own
        const lo = Math.max(a0 === 0 ? Math.max(0, f0 - 18) : f0 - 2, prevStart + 6);
        const useBelow = p > 0 && prevP !== p - 1;
        for (let k = lo; k <= f0 + 3 && k < T; k++) {
          const v = Math.max(onsets[k] ? onsets[k][p] || 0 : 0, useBelow && onsets[k] ? (onsets[k][p - 1] || 0) * 0.7 : 0);
          if (v > bestOn) { bestOn = v; f0 = k; }
        }
        const end = t + a1;
        const lag = 0.08; // activations trail the audible attack slightly
        notes.push({ start: Math.max(0, f0 / fps - lag), dur: (end - f0) / fps, midi: TRACK_LO + p, sum, n: a1 - a0 });
        prevStart = f0;
      }
      prevP = p;
    }
    t = e;
  }
  return notes.map((n) => ({ start: n.start, dur: n.dur, midi: n.midi, amp: +(n.sum / n.n).toFixed(3), isMel: true }));
}

// Two tracked notes starting together means one borrowed the other's attack: move it to its own
// Basic Pitch note event (same pitch, just after), and drop duplicates that still coincide.
export function snapToNotes(tracked, notes) {
  const byPitch = new Map();
  for (const n of notes) { if (!byPitch.has(n.midi)) byPitch.set(n.midi, []); byPitch.get(n.midi).push(n.start); }
  // only notes that landed on top of another one (a stolen onset) are moved
  const clash = tracked.map((m, i) => tracked.some((o, k) => k !== i && Math.abs(o.start - m.start) < 0.06));
  const out = tracked.map((m, i) => {
    const c = byPitch.get(m.midi);
    if (!c || !clash[i]) return { ...m };
    let best = null;
    for (const st of c) if (st - m.start > -0.06 && st - m.start < 0.4 && (best === null || Math.abs(st - m.start) < Math.abs(best - m.start))) best = st;
    if (best === null) return { ...m };
    const end = m.start + m.dur;
    return { ...m, start: best, dur: Math.max(0.06, end - best) };
  }).sort((a, b) => a.start - b.start);
  const kept = [];
  for (const m of out) {
    const last = kept[kept.length - 1];
    if (last && m.start - last.start < 0.06) { if (m.dur * (m.amp || 1) > last.dur * (last.amp || 1)) kept[kept.length - 1] = m; continue; }
    if (last && last.start + last.dur > m.start) last.dur = Math.max(0.06, m.start - last.start);
    kept.push(m);
  }
  return kept;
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

export function detectKey(notes, melody) {
  const chroma = new Array(12).fill(0), bass = new Array(12).fill(0);
  const low = notes.length ? Math.min(...notes.map((n) => n.midi)) : 0;
  for (const n of notes) {
    const pc = ((n.midi % 12) + 12) % 12;
    chroma[pc] += n.dur * (n.amp || 1);
    if (n.midi < Math.max(55, low + 7)) bass[pc] += n.dur * (n.amp || 1);
  }
  const bassMax = Math.max(...bass) || 1;
  const last = melody && melody.length ? ((melody[melody.length - 1].midi % 12) + 12) % 12 : -1;
  const first = melody && melody.length ? ((melody[0].midi % 12) + 12) % 12 : -1;
  // the tune itself is the clearest evidence of the scale: weight melody notes in too
  if (melody) { let tot = 0; for (const n of notes) tot += n.dur * (n.amp || 1); let mt = 0; for (const m of melody) mt += m.dur || 0.3;
    for (const m of melody) chroma[((m.midi % 12) + 12) % 12] += ((m.dur || 0.3) / (mt || 1)) * tot * 0.5; }
  let best = { tonic: 0, mode: 'major', score: -9 };
  for (let t = 0; t < 12; t++) {
    const rot = chroma.map((_, i) => chroma[(i + t) % 12]);
    // tonic tends to be the most common bass note and where the tune ends
    const extra = 0.25 * (bass[t] / bassMax) + (last === t ? 0.08 : 0) + (first === t ? 0.04 : 0);
    const a = corr(rot, MAJOR) + extra, b = corr(rot, MINOR) + extra;
    if (a > best.score) best = { tonic: t, mode: 'major', score: a };
    if (b > best.score) best = { tonic: t, mode: 'minor', score: b };
  }
  return best;
}

export function detectTempo(notes, audioEnv) {
  const fps = 100;
  const end = Math.max(...notes.map((n) => n.start + n.dur)) + 1;
  const len = Math.ceil(end * fps) + 1;
  const env = new Float32Array(len);
  for (const n of notes) { const i = Math.round(n.start * fps); if (i < len) env[i] += 0.3 + (n.amp || 1); }
  if (audioEnv && audioEnv.data && audioEnv.data.length) {
    // resample the audio envelope to 100 fps and blend it in (normalised)
    const a = audioEnv.data, r = audioEnv.fps / fps;
    let ma = 0, mn = 0;
    for (const v of a) ma = Math.max(ma, v);
    for (const v of env) mn = Math.max(mn, v);
    // a frame's flux rises when the attack enters the end of its window, ~4 frames early
    const lead = Math.round((audioEnv.lead || 0.04) * audioEnv.fps);
    for (let i = 0; i < len; i++) { const v = a[Math.round(i * r) - lead]; if (v !== undefined) env[i] = env[i] / (mn || 1) * 0.1 + (v / (ma || 1)) * 1.0; }
  }
  const sm = env.map((_, i) => (env[i - 2] || 0) * 0.25 + (env[i - 1] || 0) * 0.6 + env[i] + (env[i + 1] || 0) * 0.6 + (env[i + 2] || 0) * 0.25);
  let mean = 0; for (const v of sm) mean += v; mean /= sm.length;
  const z = sm.map((v) => v - mean);
  const ac = (lag) => {
    let s = 0;
    const j0 = Math.floor(lag), fr = lag - j0;
    for (let i = 0; i + j0 + 1 < z.length; i++) s += z[i] * (z[i + j0] * (1 - fr) + z[i + j0 + 1] * fr);
    return s;
  };
  const score = (bpm) => {
    const lag = (60 / bpm) * fps;
    // comb: a real beat period also lines up at 2x and 4x the lag
    let s = ac(lag) + 0.5 * ac(2 * lag) + 0.33 * ac(4 * lag) + 0.25 * ac(lag / 2);
    return s * Math.exp(-0.5 * (Math.log2(bpm / 110) / 1.0) ** 2);
  };
  let best = { bpm: 100, s: -Infinity };
  for (let bpm = 58; bpm <= 184; bpm += 1) { const v = score(bpm); if (v > best.s) best = { bpm, s: v }; }
  for (let bpm = best.bpm - 1; bpm <= best.bpm + 1; bpm += 0.1) { const v = score(bpm); if (v > best.s) best = { bpm: +bpm.toFixed(1), s: v }; }
  const lag = (60 / best.bpm) * fps;
  // phase: where do the beats fall?
  let bestOff = 0, bestS = -Infinity;
  for (let off = 0; off < lag; off += 0.5) {
    let s = 0;
    for (let x = off; x < sm.length; x += lag) s += (sm[Math.round(x)] || 0) + 0.5 * ((sm[Math.round(x) - 1] || 0) + (sm[Math.round(x) + 1] || 0));
    if (s > bestS) { bestS = s; bestOff = off; }
  }
  return { bpm: Math.round(best.bpm), offset: bestOff / fps };
}

function chordCandidates(tonic, mode) {
  const deg = mode === 'major'
    ? [[0, '', 0.14], [2, 'm', 0.02], [4, 'm', -0.03], [5, '', 0.11], [7, '', 0.12], [9, 'm', 0.08], [7, '7', 0.04]]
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
// opts lets the person correct the analysis: tempo factor (0.5 / 2), metre (3 / 4),
// bar start shift in beats, melody octave shift, and key ({tonic, mode}).
export function notesToSong(input, title = 'My recording', opts = {}) {
  const audioEnv = input && input.env;
  let notes = Array.isArray(input) ? input : input.notes;
  notes = notes.filter((n) => n.dur > 0.04 && n.midi >= 28 && n.midi <= 96);
  if (notes.length < 6) throw new Error("Couldn't hear enough clear notes. Try a cleaner recording or play/hum the melody on its own.");
  const tempo = detectTempo(notes, audioEnv);
  const bpm = +(tempo.bpm * (opts.tempo || 1)).toFixed(1), offset = tempo.offset;
  const spb = 60 / bpm;
  // tracked melody (seconds); kept so the analysis can be redone without the audio
  const tracked = input && input.melody ? input.melody
    : input && input.frames && input.frames.length ? trackMelody(input.frames, input.onsets, input.fps) : null;
  const raw = notes.map((n) => ({ ...n, b: (n.start - offset) / spb, bd: n.dur / spb }));
  const minB = Math.floor(Math.min(...raw.map((n) => n.b)));
  const maxB = Math.ceil(Math.max(...raw.map((n) => n.b + n.bd)));
  const key = opts.key ? { ...opts.key } : detectKey(notes, tracked);
  const cands = chordCandidates(key.tonic, key.mode);

  // 1. melody: frame-level tracking when the activations are available, else note-level DP
  let mel;
  if (tracked) {
    mel = snapToNotes(tracked, notes).map((n) => ({ ...n, b: (n.start - offset) / spb, bd: n.dur / spb }));
    // down-weight matching notes in the harmony analysis
    for (const r of raw) if (mel.some((m) => m.midi === r.midi && r.start >= m.start - 0.05 && r.start < m.start + m.dur)) r.isMel = true;
  } else mel = extractMelody(raw, spb);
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

  // 3. metre and downbeat: which bar grid makes the harmony most stable, puts chord changes on
  //    bar lines (or half bars in 4/4) and accents on beat 1?
  const beatLab = [];
  for (let k = minB; k <= maxB; k++) beatLab.push(bestChord(k, 1).c);
  const changes = [];
  for (let i = 1; i + 1 < beatLab.length; i++) {
    if (beatLab[i] && beatLab[i] !== beatLab[i - 1] && beatLab[i] === beatLab[i + 1]) changes.push(minB + i);
  }
  let hyp = null;
  for (const B of opts.meter ? [opts.meter] : [4, 3]) {
    for (let ph = 0; ph < B; ph++) {
      let fit = 0, energy = 0, acc = 0, accAll = 0;
      const start = minB - ((((minB - ph) % B) + B) % B);
      for (let s = start; s <= maxB; s += B) {
        const r = bestChord(s, B);
        fit += r.s * r.e; energy += r.e;
        if (s - minB >= 0 && s - minB < nB) acc += accent[s - minB];
      }
      for (const a of accent) accAll += a;
      let onLine = 0;
      for (const c of changes) { const pos = (((c - ph) % B) + B) % B; onLine += pos === 0 ? 1 : B === 4 && pos === 2 ? 0.75 : 0; }
      const changeFit = changes.length >= 3 ? onLine / changes.length : 0.5;
      const score = fit / (energy || 1) + 0.5 * (acc / (accAll || 1)) * (B / 4) + 0.35 * changeFit;
      if (!hyp || score > hyp.score) hyp = { B, ph, start, score };
    }
  }
  const B = hyp.B;
  const first = hyp.start + (opts.shift || 0);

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

  // 5. nudge the grid so melody onsets sit on it (the beat tracker can be a few tens of ms off)
  {
    let bestD = 0, bestE = Infinity;
    for (let d = -0.08; d <= 0.0801; d += 0.02) {
      let e = 0;
      for (const n of mel) { const x = n.b - first - d; e += Math.min(Math.abs(x - Math.round(x * 2) / 2), 0.25) * Math.min(n.bd, 1.5); }
      e += Math.abs(d) * 2;
      if (e < bestE) { bestE = e; bestD = d; }
    }
    for (const n of mel) n.b -= bestD;
    var gridShift = bestD;
  }
  // 6. quantise the melody (beat, eighth or sixteenth)
  const grid = new Map();
  for (const n of mel) {
    const x = n.b - first;
    // snap to the beat when close, otherwise to the nearest eighth, otherwise sixteenth
    const qb = Math.round(x), q8 = Math.round(x * 2) / 2, q16 = Math.round(x * 4) / 4;
    const q = Math.max(0, Math.abs(x - qb) < 0.24 ? qb : Math.abs(x - q8) < 0.18 ? q8 : q16);
    const cur = grid.get(q);
    if (!cur || n.dur > cur.dur) grid.set(q, n);
  }
  const qs = [...grid.keys()].sort((a, b) => a - b);
  const melody = qs.map((q, i) => {
    const n = grid.get(q);
    const own = Math.max(0.25, Math.round(n.bd * 4) / 4);
    const next = qs[i + 1] !== undefined ? qs[i + 1] - q : own;
    return { t: q, d: Math.max(0.25, Math.min(4, next, own + 0.5)), midi: n.midi + 12 * (opts.octave || 0) };
  });
  const end = Math.max(...melody.map((n) => n.t + n.d), chords.reduce((a, c) => a + c.d, 0));
  const length = Math.ceil(end / B) * B;
  const cl = chords.reduce((a, c) => a + c.d, 0);
  if (cl < length) chords[chords.length - 1].d += length - cl;
  return {
    id: 'rec-' + Date.now().toString(36), title, artist: 'Your recording', recorded: true,
    beatsPerBar: B, bpm, tonic: key.tonic, mode: key.mode, melody, chords, length, t0: offset + (first + gridShift) * spb,
    // compact source, so "Fix the analysis" can re-run without the audio
    src: {
      notes: notes.map((n) => ({ start: +n.start.toFixed(3), dur: +n.dur.toFixed(3), midi: n.midi, amp: +(n.amp || 0.5).toFixed(2) })),
      melody: tracked ? tracked.map((n) => ({ start: +n.start.toFixed(3), dur: +n.dur.toFixed(3), midi: n.midi, amp: +(n.amp || 0.5).toFixed(2) })) : null,
      env: audioEnv && audioEnv.data ? { fps: audioEnv.fps, data: Array.from(audioEnv.data, (v) => +v.toFixed(3)) } : null,
    },
    fix: { ...opts },
  };
}

// Compact storage form (chords by name) and back.
export const packSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name })) });
export const unpackSong = (s) => ({ ...s, chords: s.chords.map((c) => ({ t: c.t, d: c.d, name: c.name, chord: c.name === 'N' ? null : parseChord(c.name) })) });
