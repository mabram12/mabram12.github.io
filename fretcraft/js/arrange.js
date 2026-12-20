// Turns a melody + chord chart into a fingerstyle arrangement at one of three levels,
// with string/fret positions, fretting-hand fingers and picking-hand letters (p i m a).
import { TUNING, shapeFor, pitchAt, pcName, chordName } from './music.js';

export const LEVELS = [
  { id: 0, name: 'Beginner', blurb: 'Melody with a thumb bass note on each chord change. Open position only.',
    maxFret: 7, hi: 69, center: 63, keysMaj: [0, 7, 2], keysMin: [9, 4, 2], chordPenalty: 8 },
  { id: 1, name: 'Intermediate', blurb: 'Melody over an alternating thumb bass, with waltz pinches in 3/4.',
    maxFret: 12, hi: 74, center: 66, keysMaj: [0, 7, 2, 9, 4], keysMin: [9, 4, 2], chordPenalty: 2.5 },
  { id: 2, name: 'Advanced', blurb: 'Travis-style steady bass on every beat, off-beat fills and harmony pinches.',
    maxFret: 15, hi: 77, center: 67, keysMaj: [0, 7, 2, 9, 4, 5], keysMin: [9, 4, 2, 11], chordPenalty: 0.6 },
];

const EPS = 1e-6;
const key6 = (t) => Math.round(t * 1000);
const transposeChord = (c, k) => c && { root: (c.root + k + 120) % 12, quality: c.quality, pcs: c.pcs.map((p) => (p + k + 120) % 12) };
export const usesFlats = (tonic, mode) => [5, 10, 3, 8, 1].includes(mode === 'minor' ? (tonic + 3) % 12 : tonic);

export function chooseKey(song, L, opts = {}) {
  const tonics = song.mode === 'minor' ? L.keysMin : L.keysMaj;
  const lo = Math.min(...song.melody.map((n) => n.midi));
  const hi = Math.max(...song.melody.map((n) => n.midi));
  let best = null;
  tonics.forEach((tonic, idx) => {
    const base = (tonic - song.tonic + 120) % 12;
    for (let j = -4; j <= 3; j++) {
      const k = base + 12 * j;
      const a = lo + k, b = hi + k;
      if (a < 40 || b > 64 + L.maxFret) continue;
      let score = idx * 0.4;
      if (opts.capo !== false) { const c = (((-k % 12) + 12) % 12); score += c > 7 ? 4 : c * 0.25; }
      score += a < 55 ? 30 + (55 - a) * 4 : a < 57 ? (57 - a) * 2 : 0;
      score += b > L.hi ? (b - L.hi) * 3 : 0;
      score += Math.abs((a + b) / 2 - L.center) * 0.25;
      const seen = new Set();
      for (const c of song.chords) {
        if (!c.chord) continue;
        const tc = transposeChord(c.chord, k);
        const nm = chordName(tc);
        if (seen.has(nm)) continue;
        seen.add(nm);
        if (shapeFor(tc).hard) score += L.chordPenalty;
      }
      if (!best || score < best.score) best = { k, tonic, score };
    }
  });
  if (!best) best = { k: 0, tonic: song.tonic, score: 0 };
  return best;
}

function findAt(list, t) {
  let lo = 0, hi = list.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid].t <= t + EPS) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
}

export function arrange(song, levelIdx, opts = {}) {
  const L = LEVELS[levelIdx];
  const { k, tonic } = chooseKey(song, L, opts);
  const B = song.beatsPerBar;
  const flats = usesFlats(tonic, song.mode);
  const melody = song.melody
    .map((n) => {
      let m = n.midi + k;
      while (m < 55) m += 12;
      while (m > 64 + L.maxFret) m -= 12;
      return { t: n.t, d: n.d, midi: m };
    })
    .sort((a, b) => a.t - b.t);
  const segs = song.chords.map((c) => {
    const chord = transposeChord(c.chord, k);
    return { t: c.t, d: c.d, chord, shape: shapeFor(chord), name: chordName(chord, flats) };
  });
  const segAt = (t) => { const i = findAt(segs, t); return i >= 0 && t < segs[i].t + segs[i].d - EPS ? segs[i] : null; };
  const melodyAttacks = new Set(melody.map((n) => key6(n.t)));

  // ---- 1. plan where the thumb and fills go ----
  const plan = [];
  for (const seg of segs) {
    if (!seg.shape) continue;
    const end = seg.t + seg.d;
    for (let b = Math.ceil(seg.t - EPS); b < end - EPS; b++) {
      const pos = ((b % B) + B) % B;
      const first = Math.abs(b - seg.t) < EPS || pos === 0;
      if (levelIdx === 0) {
        if (first) plan.push({ t: b, role: 'bass', which: 'root', seg });
      } else if (levelIdx === 1) {
        if (B === 3) {
          if (first) plan.push({ t: b, role: 'bass', which: 'root', seg });
          else if (!melodyAttacks.has(key6(b))) plan.push({ t: b, role: 'dyad', seg });
        } else if (pos % 2 === 0) {
          plan.push({ t: b, role: 'bass', which: first && pos === 0 ? 'root' : first ? 'root' : 'alt', seg });
        }
      } else {
        const which = first ? 'root' : B === 3 ? 'alt' : pos % 2 === 0 ? 'root' : 'alt';
        plan.push({ t: b, role: 'bass', which, seg });
        if (b + 0.5 < end - EPS && !melodyAttacks.has(key6(b + 0.5))) plan.push({ t: b + 0.5, role: 'fill', seg });
        if (pos === 0 && melodyAttacks.has(key6(b))) plan.push({ t: b, role: 'harm', seg });
      }
    }
  }
  const bassTimes = new Set(plan.filter((p) => p.role === 'bass').map((p) => key6(p.t)));

  // ---- 2. place the melody (Viterbi over string/fret choices) ----
  const strPref = [0, 0, 0.3, 2.5, 4, 6];
  const cands = melody.map((n) => {
    const seg = segAt(n.t);
    const shape = seg && seg.shape;
    const withBass = bassTimes.has(key6(n.t));
    const out = [];
    for (let s = 1; s <= 6; s++) {
      const f = n.midi - TUNING[s - 1];
      if (f < 0 || f > L.maxFret) continue;
      let c = strPref[s - 1] + (withBass && s >= 4 ? 6 : 0);
      if (shape) {
        if (shape.frets[s] === f) c += 0;
        else if (f === 0) c += shape.frets[s] > 0 ? 1.0 : 0.2;
        else {
          const hp = shape.minFret;
          if (f >= hp - 1 && f <= Math.max(shape.maxFret, hp + 3)) c += 0.8 + 0.05 * f;
          else c += (levelIdx === 0 ? 2.2 : 3) + 0.12 * f;
        }
      } else c += f === 0 ? 0.1 : 0.5 + 0.08 * f;
      if (levelIdx === 0 && f > 5) c += (f - 5) * 1.5;
      out.push({ s, f, c });
    }
    if (!out.length) out.push({ s: 1, f: Math.max(0, Math.min(L.maxFret, n.midi - 64)), c: 50 });
    return out;
  });
  const cost = cands.map((cs) => cs.map((x) => x.c));
  const back = cands.map((cs) => cs.map(() => -1));
  for (let i = 1; i < cands.length; i++) {
    cands[i].forEach((cur, j) => {
      let bestC = Infinity, bestK = -1;
      cands[i - 1].forEach((prev, kk) => {
        let tr = 0;
        if (prev.f > 0 && cur.f > 0) tr = 0.18 * Math.abs(prev.f - cur.f);
        const v = cost[i - 1][kk] + tr;
        if (v < bestC) { bestC = v; bestK = kk; }
      });
      cost[i][j] += bestC;
      back[i][j] = bestK;
    });
  }
  const mPos = new Array(melody.length);
  if (melody.length) {
    let j = cost[melody.length - 1].indexOf(Math.min(...cost[melody.length - 1]));
    for (let i = melody.length - 1; i >= 0; i--) { mPos[i] = cands[i][j]; j = back[i][j]; }
  }

  const notes = [];
  melody.forEach((n, i) => notes.push({ t: n.t, d: n.d, s: mPos[i].s, f: mPos[i].f, midi: n.midi, role: 'melody' }));

  // Hand context at time t: is the chord shape still held, or has the melody pulled the hand away?
  const melAt = (t) => {
    const i = findAt(melody, t);
    return i >= 0 && t < melody[i].t + melody[i].d - EPS ? i : -1;
  };
  function context(t, seg) {
    const mi = melAt(t);
    const shape = seg && seg.shape;
    const ctx = { shape, held: !!shape, window: [1, 4], melString: 0, mi };
    if (mi >= 0) {
      const p = mPos[mi];
      ctx.melString = p.s;
      ctx.melMidi = melody[mi].midi;
      if (shape && p.f > 0 && shape.frets[p.s] !== p.f) {
        const hp = shape.minFret;
        if (!(p.f >= hp - 1 && p.f <= Math.max(shape.maxFret, hp + 3))) {
          ctx.held = false;
          ctx.window = [Math.max(1, p.f - 3), p.f + 1];
        }
      }
    }
    return ctx;
  }
  // Intervals that sound like a wrong note against the melody: minor 2nd / major 7th.
  const clashes = (a, b) => { const d = (((a - b) % 12) + 12) % 12; return d === 1 || d === 11; };
  function pick(pcs, strings, ctx, busy, avoidClash = true) {
    let best = null;
    strings.forEach((s, si) => {
      if (busy.has(s) || s <= ctx.melString) return;
      pcs.forEach((pc, pi) => {
        const consider = (f, extra) => {
          if (f < 0 || f > L.maxFret || pitchAt(s, f) % 12 !== pc) return;
          if (avoidClash && ctx.melMidi !== undefined && clashes(pitchAt(s, f), ctx.melMidi)) return;
          const c = si * 0.6 + pi + extra;
          if (!best || c < best.c) best = { s, f, c };
        };
        if (ctx.held && ctx.shape && ctx.shape.frets[s] >= 0) consider(ctx.shape.frets[s], 0);
        if (!(ctx.held && ctx.shape && ctx.shape.frets[s] > 0)) consider(0, 0.3);
        if (!ctx.held) for (let f = ctx.window[0]; f <= ctx.window[1]; f++) consider(f, 1.5);
      });
    });
    return best;
  }

  // ---- 3. realise bass, pinches and fills ----
  const lastRootString = new Map();
  for (const p of plan) {
    const seg = p.seg;
    const ch = seg.chord;
    const ctx = context(p.t, seg);
    const busy = new Set(notes.filter((n) => Math.abs(n.t - p.t) < EPS).map((n) => n.s));
    const root = ch.root, third = ch.pcs[1], fifth = ch.pcs[2];
    if (p.role === 'bass') {
      let n;
      if (p.which === 'root') {
        n = pick([root], [6, 5, 4], ctx, busy, false) || pick([root, fifth], [6, 5, 4, 3], ctx, busy, false);
        if (n) lastRootString.set(seg, n.s);
      } else {
        const rs = lastRootString.get(seg);
        const b2 = new Set(busy);
        if (rs) b2.add(rs);
        n = pick([fifth, third, root], [4, 5, 6], ctx, b2) || pick([root], [6, 5, 4], ctx, busy, false);
      }
      if (n) notes.push({ t: p.t, d: 1, s: n.s, f: n.f, midi: pitchAt(n.s, n.f), role: 'bass' });
    } else if (p.role === 'dyad') {
      if (!ctx.held) continue;
      let count = 0;
      for (const s of [3, 2, 4]) {
        if (count >= 2) break;
        const n = pick(ch.pcs, [s], ctx, busy);
        if (n) { busy.add(n.s); count++; notes.push({ t: p.t, d: 1, s: n.s, f: n.f, midi: pitchAt(n.s, n.f), role: 'fill' }); }
      }
    } else if (p.role === 'fill' || p.role === 'harm') {
      if (!ctx.held) continue;
      const order = p.role === 'harm' ? [ctx.melString + 1, ctx.melString + 2] : [3, 2, 4];
      const n = pick([third, fifth, root, ...ch.pcs.slice(3)], order.filter((s) => s <= 4), ctx, busy);
      if (n) notes.push({ t: p.t, d: 0.5, s: n.s, f: n.f, midi: pitchAt(n.s, n.f), role: p.role === 'harm' ? 'harm' : 'fill' });
    }
  }

  // bass notes ring until the next bass note (max 2 beats)
  const bassNotes = notes.filter((n) => n.role === 'bass').sort((a, b) => a.t - b.t);
  bassNotes.forEach((n, i) => { n.d = Math.min(2, (bassNotes[i + 1] ? bassNotes[i + 1].t : n.t + 2) - n.t); });

  notes.sort((a, b) => a.t - b.t || b.s - a.s);

  // ---- 4. group by time, assign fingers and picking letters ----
  const groups = [];
  for (const n of notes) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.t - n.t) < EPS) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
  }
  const sounding = []; // fretted notes still ringing, with fingers
  let prevBase = 1, shifts = 0, maxFretUsed = 0;
  for (const g of groups) {
    const seg = segAt(g.t);
    const ctx = context(g.t, seg);
    g.chord = seg ? seg.name : '';
    const shape = ctx.shape;
    const fretted = g.notes.filter((n) => n.f > 0).sort((a, b) => a.f - b.f);
    const base = ctx.held && shape ? shape.minFret : fretted.length ? fretted[0].f : prevBase;
    const used = new Map(); // finger -> fret
    for (const n of fretted) {
      if (ctx.held && shape && shape.frets[n.s] === n.f && shape.fingers[n.s]) {
        n.finger = shape.fingers[n.s];
        used.set(n.finger, n.f);
      }
    }
    for (const n of fretted) {
      if (n.finger) continue;
      const ideal = Math.min(4, Math.max(1, n.f - base + 1));
      const order = [ideal, ideal + 1, ideal - 1, ideal + 2, ideal - 2, ideal + 3, ideal - 3].filter((x) => x >= 1 && x <= 4);
      n.finger = order.find((x) => !used.has(x) || used.get(x) === n.f) || ideal;
      used.set(n.finger, n.f);
    }
    for (const n of g.notes) {
      n.pluck = n.role === 'bass' || (n.role !== 'melody' && n.s >= 4) ? 'p' : ({ 1: 'a', 2: 'm', 3: 'i', 4: 'i', 5: 'p', 6: 'p' })[n.s];
      maxFretUsed = Math.max(maxFretUsed, n.f);
    }
    // what the fretting hand looks like during this group
    for (let i = sounding.length - 1; i >= 0; i--) {
      const sn = sounding[i];
      if (sn.t + sn.d <= g.t + EPS || g.notes.some((n) => n.s === sn.s) || used.has(sn.finger)) sounding.splice(i, 1);
    }
    const hand = [];
    const taken = new Set();
    const busyStr = new Set();
    for (const n of fretted) { hand.push({ finger: n.finger, s: n.s, f: n.f, play: true }); busyStr.add(n.s); }
    for (const n of g.notes) busyStr.add(n.s);
    for (const sn of sounding) if (!busyStr.has(sn.s)) { hand.push({ finger: sn.finger, s: sn.s, f: sn.f, play: false }); busyStr.add(sn.s); used.set(sn.finger, sn.f); }
    if (ctx.held && shape) {
      for (let s = 1; s <= 6; s++) {
        const fg = shape.fingers[s];
        if (!fg || shape.frets[s] <= 0 || busyStr.has(s)) continue;
        if (used.has(fg) && used.get(fg) !== shape.frets[s]) continue;
        hand.push({ finger: fg, s, f: shape.frets[s], play: false });
      }
    }
    for (const h of hand) taken.add(h.finger);
    g.hand = hand;
    g.base = hand.length ? Math.min(...hand.map((h) => h.f)) : prevBase;
    if (Math.abs(g.base - prevBase) >= 3) shifts++;
    prevBase = g.base;
    for (const n of fretted) sounding.push(n);
  }

  const length = Math.ceil(Math.max(song.length, ...notes.map((n) => n.t + 0.01)) / B - EPS) * B;
  const keyLabel = pcName(tonic, flats) + (song.mode === 'minor' ? ' minor' : ' major');
  // A capo lets the easy shapes sound in the song's own key.
  let capo = opts.capo === false ? 0 : (((-k % 12) + 12) % 12);
  if (capo > 7) capo = 0;
  for (const n of notes) n.sound = n.midi + capo;
  const soundTonic = (tonic + capo) % 12;
  const soundKey = pcName(soundTonic, usesFlats(soundTonic, song.mode)) + (song.mode === 'minor' ? ' minor' : ' major');
  const chordNames = [...new Set(segs.filter((s) => s.chord).map((s) => s.name))];
  const hardChords = chordNames.filter((nm) => { const sg = segs.find((s) => s.name === nm); return sg.shape.hard; });
  return {
    level: levelIdx, levelName: L.name, blurb: L.blurb, transpose: capo ? k + capo : k, key: keyLabel, flats, capo, soundKey,
    bpm: song.bpm, beatsPerBar: B, length, notes, groups,
    chords: segs.filter((s) => s.chord).map((s) => ({ t: s.t, d: s.d, name: s.name, shape: s.shape })),
    stats: {
      notes: notes.length, maxFret: maxFretUsed, shifts, chords: chordNames, hardChords,
      bars: length / B, perBar: +(notes.length / (length / B)).toFixed(1),
      range: melody.length ? [Math.min(...melody.map((n) => n.midi)), Math.max(...melody.map((n) => n.midi))] : [0, 0],
    },
  };
}

// Plain-text tab, 4 bars per line (or 3 in 3/4).
export function asciiTab(song, arr) {
  const B = arr.beatsPerBar;
  const perLine = B === 3 ? 4 : 4;
  const cell = 2; // characters per eighth-note
  const bars = arr.length / B;
  const lines = [`${song.title} - ${song.artist}`, `Fretcraft ${arr.levelName} arrangement: ${arr.capo ? `capo ${arr.capo}, ` : ''}chord shapes in ${arr.key}${arr.capo ? ` (sounds in ${arr.soundKey})` : ''}, ${arr.bpm} bpm, ${B}/4`, ''];
  for (let b0 = 0; b0 < bars; b0 += perLine) {
    const b1 = Math.min(bars, b0 + perLine);
    const width = (b1 - b0) * (B * 2 * cell + 1) + 1;
    const rows = Array.from({ length: 6 }, () => Array(width).fill('-'));
    const chordRow = Array(width).fill(' ');
    for (let b = b0; b <= b1; b++) {
      const x = (b - b0) * (B * 2 * cell + 1);
      if (x < width) rows.forEach((r) => (r[x] = '|'));
    }
    for (const n of arr.notes) {
      if (n.t < b0 * B - EPS || n.t >= b1 * B - EPS) continue;
      const bar = Math.floor(n.t / B + EPS);
      const x = (bar - b0) * (B * 2 * cell + 1) + 1 + Math.round((n.t - bar * B) * 2) * cell;
      const txt = String(n.f);
      for (let i = 0; i < txt.length; i++) rows[n.s - 1][x + i] = txt[i];
    }
    for (const c of arr.chords) {
      if (c.t < b0 * B - EPS || c.t >= b1 * B - EPS) continue;
      const bar = Math.floor(c.t / B + EPS);
      const x = (bar - b0) * (B * 2 * cell + 1) + 1 + Math.round((c.t - bar * B) * 2) * cell;
      for (let i = 0; i < c.name.length && x + i < width; i++) chordRow[x + i] = c.name[i];
    }
    lines.push('  ' + chordRow.join('').trimEnd());
    rows.forEach((r, i) => lines.push(['e', 'B', 'G', 'D', 'A', 'E'][i] + '|' + r.join('')));
    lines.push('');
  }
  return lines.join('\n');
}
