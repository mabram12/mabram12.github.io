// Turns a melody + chord chart into a two-hand piano arrangement at one of three levels,
// with a fingering (1 thumb ... 5 little finger) for every note and a hand pose per moment.
import { pcName, chordName, isBlack, keyX, keySig, accidentals, usesFlats, keyName } from './music.js';

export const LEVELS = [
  { id: 0, name: 'Beginner', blurb: 'Right hand plays the tune, left hand holds one note per chord. Easy keys, few black keys.', maxAcc: 1 },
  { id: 1, name: 'Intermediate', blurb: 'Tune over a left-hand bass note and chord: oom-pah in 4/4, waltz in 3/4.', maxAcc: 3 },
  { id: 2, name: 'Advanced', blurb: 'Harmonised tune over a flowing broken-chord left hand, in the original key.', maxAcc: 99 },
];

const EPS = 1e-6;
const key6 = (t) => Math.round(t * 1000);
const mod12 = (x) => ((x % 12) + 12) % 12;
const transposeChord = (c, k) => c && { root: mod12(c.root + k), quality: c.quality, pcs: c.pcs.map((p) => mod12(p + k)) };

// Melody register the right hand is happiest in.
const MEL_LO = 60, MEL_HI = 84, MEL_MID = [67, 69, 71];

export function chooseKey(song, levelIdx, opts = {}) {
  const L = LEVELS[levelIdx];
  const original = levelIdx === 2 || !!opts.original;
  const mel = song.melody.map((n) => n.midi);
  const lo = mel.length ? Math.min(...mel) : 60, hi = mel.length ? Math.max(...mel) : 72;
  let best = null;
  for (let shift = -6; shift <= 6; shift++) {
    if (original && shift !== 0) continue;
    const tonic = mod12(song.tonic + shift);
    const acc = accidentals(tonic, song.mode);
    if (acc > L.maxAcc && !original) continue;
    for (let oct = -3; oct <= 3; oct++) {
      const k = shift + 12 * oct;
      const a = lo + k, b = hi + k;
      let score = acc * (levelIdx === 0 ? 1.2 : 0.6) + Math.abs(shift) * 0.35;
      score += a < MEL_LO ? (MEL_LO - a) * 3 : 0;
      score += b > MEL_HI ? (b - MEL_HI) * 2 : 0;
      score += Math.abs((a + b) / 2 - MEL_MID[levelIdx]) * 0.2;
      if (levelIdx === 0) score += mel.filter((m) => isBlack(m + k)).length / Math.max(1, mel.length) * 6;
      if (!best || score < best.score) best = { k, tonic, score };
    }
  }
  return best || { k: 0, tonic: song.tonic, score: 0 };
}

function findAt(list, t) {
  let lo = 0, hi = list.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid].t <= t + EPS) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  return ans;
}
const pitchAbove = (pc, lo) => lo + mod12(pc - lo); // lowest midi >= lo with this pitch class

// ---- fingering ---------------------------------------------------------------------------
// Finger-pair spans in semitones (right hand; the left hand mirrors pitch), after Parncutt et al. 1997:
// [MinPrac, MinComf, MinRel, MaxRel, MaxComf, MaxPrac], interval = pitch(higher finger) - pitch(lower finger).
const SPAN = {
  '1-2': [-5, -3, 1, 5, 8, 10], '1-3': [-4, -2, 3, 7, 10, 12], '1-4': [-3, -1, 5, 9, 12, 14], '1-5': [-1, 1, 7, 10, 13, 15],
  '2-3': [1, 1, 1, 2, 3, 5], '2-4': [1, 1, 3, 4, 5, 7], '2-5': [2, 2, 5, 6, 8, 10],
  '3-4': [1, 1, 1, 2, 2, 4], '3-5': [1, 1, 3, 4, 5, 7], '4-5': [1, 1, 1, 2, 3, 5],
};
// Cost of finger f1 on pitch p1 followed by (or together with) finger f2 on p2.
export function pairCost(p1, f1, p2, f2, hand, vertical = false) {
  if (f1 === f2) return p1 === p2 ? 0 : vertical ? 99 : 6 + 0.5 * Math.abs(p2 - p1);
  const q1 = hand === 'L' ? -p1 : p1, q2 = hand === 'L' ? -p2 : p2;
  let a = f1, b = f2, iv = q2 - q1, pa = p1, pb = p2;
  if (f1 > f2) { a = f2; b = f1; iv = q1 - q2; pa = p2; pb = p1; }
  const [minP, minC, minR, maxR, maxC, maxP] = SPAN[a + '-' + b];
  const thumb = a === 1;
  let c = 0;
  if (iv < minP || iv > maxP) {
    if (vertical) return 99;
    c += 9 + 0.35 * (iv < minP ? minP - iv : iv - maxP); // the whole hand has to jump
  } else {
    if (iv < minC) c += 2 * (minC - iv);
    if (iv > maxC) c += 2 * (iv - maxC);
    if (thumb && iv < 0) c += 1 + 0.5 * -iv; // thumb under / finger over: fine for small steps
    else if (iv < minR) c += (minR - iv) * (thumb ? 2 : 1) * (vertical ? 0.5 : 1);
    if (iv > maxR) c += (iv - maxR) * (thumb ? 1 : 2);
  }
  if (!vertical) {
    if (thumb && iv < 0 && isBlack(pa) && !isBlack(pb)) c += 2; // passing with the thumb on a black key
    if (f2 === 1 && isBlack(p2)) c += 1.5;
    if (f2 === 5 && isBlack(p2)) c += 0.5;
    if (f2 === 4) c += 0.5;
    if (f1 === 3 && f2 === 4) c += 1 + (!isBlack(p1) && isBlack(p2) ? 1 : 0);
  } else if (thumb && isBlack(pa)) c += 1;
  return c;
}

const COMBOS = {};
function combos(k) {
  if (COMBOS[k]) return COMBOS[k];
  const out = [];
  const rec = (start, cur) => {
    if (cur.length === k) { out.push(cur.slice()); return; }
    for (let f = start; f <= 5; f++) { cur.push(f); rec(f + 1, cur); cur.pop(); }
  };
  rec(1, []);
  return (COMBOS[k] = out);
}

// Dynamic programming over every attack of one hand; each state is a finger set for a chord.
export function fingerHand(notes, hand) {
  const groups = [];
  for (const n of notes.slice().sort((a, b) => a.t - b.t || a.midi - b.midi)) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.t - n.t) < EPS) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
  }
  if (!groups.length) return 0;
  for (const g of groups) {
    if (g.notes.length > 5) g.notes.splice(5); // never happens with our patterns
    const ps = g.notes.map((n) => n.midi);
    g.states = combos(ps.length).map((fs) => {
      const fingers = hand === 'L' ? fs.slice().reverse() : fs; // low notes get high fingers in the left hand
      let c = 0;
      for (let i = 1; i < ps.length; i++) c += pairCost(ps[i - 1], fingers[i - 1], ps[i], fingers[i], hand, true);
      return { fingers, c };
    }).filter((s) => s.c < 99);
    if (!g.states.length) g.states = [{ fingers: g.notes.map((_, i) => (hand === 'L' ? 5 - i : 1 + i)), c: 50 }];
  }
  const cost = groups.map((g) => g.states.map((s) => s.c));
  const back = groups.map((g) => g.states.map(() => -1));
  for (let i = 1; i < groups.length; i++) {
    const g = groups[i], pg = groups[i - 1];
    const prevEnd = Math.max(...pg.notes.map((n) => n.t + n.d));
    const gap = g.t - prevEnd;
    const ioi = g.t - pg.t;
    g.states.forEach((s, j) => {
      let bestC = Infinity, bestK = -1;
      pg.states.forEach((ps, kk) => {
        let tr = 0, pairs = 0;
        pg.notes.forEach((pn, a) => g.notes.forEach((nn, b) => {
          let pc = pairCost(pn.midi, ps.fingers[a], nn.midi, s.fingers[b], hand);
          if (pc >= 9 && gap >= 0.99) pc *= 0.45; // a rest gives the hand time to move
          else if (pc >= 9 && ioi <= 0.5 + EPS) pc *= 1.3;
          tr += pc; pairs++;
        }));
        const v = cost[i - 1][kk] + tr / pairs;
        if (v < bestC) { bestC = v; bestK = kk; }
      });
      cost[i][j] += bestC;
      back[i][j] = bestK;
    });
  }
  let j = cost[groups.length - 1].indexOf(Math.min(...cost[groups.length - 1]));
  let jumps = 0;
  for (let i = groups.length - 1; i >= 0; i--) {
    const s = groups[i].states[j];
    groups[i].notes.forEach((n, x) => (n.finger = s.fingers[x]));
    j = back[i][j];
  }
  for (let i = 1; i < groups.length; i++) {
    const a = groups[i - 1].notes[0], b = groups[i].notes[0];
    if (pairCost(a.midi, a.finger, b.midi, b.finger, hand) >= 9) jumps++;
  }
  return jumps;
}

// Where each finger of each hand is at time t (x in white-key widths). Unplayed fingers spread out
// one white key apart from the ones that are down; a resting hand hovers over its next notes.
function handPose(handNotes, t, hand, prev) {
  const sounding = handNotes.filter((n) => n.t <= t + EPS && t < n.t + n.d - EPS);
  let src = sounding, down = true;
  if (!src.length) {
    const nxt = handNotes.find((n) => n.t > t + EPS);
    if (nxt) { src = handNotes.filter((n) => Math.abs(n.t - nxt.t) < EPS); down = false; }
  }
  if (!src.length) return prev ? { ...prev, down: [false, false, false, false, false, false], play: [] } : null;
  const known = new Map();
  for (const n of src) known.set(n.finger, n);
  const dir = hand === 'L' ? -1 : 1;
  const x = [0], black = [false], isDown = [false], midi = [null];
  const ks = [...known.keys()].sort((a, b) => a - b);
  for (let f = 1; f <= 5; f++) {
    if (known.has(f)) {
      const n = known.get(f);
      x[f] = keyX(n.midi); black[f] = isBlack(n.midi); isDown[f] = down; midi[f] = n.midi;
      continue;
    }
    const fa = ks.filter((k) => k < f).pop(), fb = ks.find((k) => k > f);
    const xa = fa !== undefined ? keyX(known.get(fa).midi) : null, xb = fb !== undefined ? keyX(known.get(fb).midi) : null;
    if (xa !== null && xb !== null) x[f] = xa + ((xb - xa) * (f - fa)) / (fb - fa);
    else if (xa !== null) x[f] = xa + dir * (f - fa);
    else x[f] = xb - dir * (fb - f);
    black[f] = false; isDown[f] = false; midi[f] = null;
  }
  const play = down ? src.filter((n) => Math.abs(n.t - t) < EPS).map((n) => n.finger) : [];
  return { x, black, down: isDown, midi, play };
}

export function arrange(song, levelIdx, opts = {}) {
  const L = LEVELS[levelIdx];
  const original = levelIdx === 2 || !!opts.original;
  const { k, tonic } = chooseKey(song, levelIdx, opts);
  const B = song.beatsPerBar;
  const flats = usesFlats(tonic, song.mode);
  const melody = song.melody.map((n) => ({ t: n.t, d: n.d, midi: n.midi + k })).sort((a, b) => a.t - b.t);
  for (let i = 0; i < melody.length - 1; i++) melody[i].d = Math.max(0.25, Math.min(melody[i].d, melody[i + 1].t - melody[i].t));
  const segs = song.chords.map((c) => {
    const chord = transposeChord(c.chord, k);
    return { t: c.t, d: c.d, chord, name: chordName(chord, flats) };
  });
  const segAt = (t) => { const i = findAt(segs, t); return i >= 0 && t < segs[i].t + segs[i].d - EPS ? segs[i] : null; };
  const notes = [];
  for (const n of melody) notes.push({ t: n.t, d: n.d, midi: n.midi, hand: 'R', role: 'melody' });

  // ---- right-hand harmony (advanced): a chord tone a 3rd-6th under the tune on strong beats ----
  if (levelIdx === 2) {
    melody.forEach((n, i) => {
      const inBar = ((n.t % B) + B) % B;
      const strong = Math.abs(inBar) < EPS || (B === 4 && Math.abs(inBar - 2) < EPS);
      const last = i === melody.length - 1;
      const seg = segAt(n.t);
      if (!seg || !seg.chord || (!strong && !last) || n.d < 0.5 - EPS) return;
      const tones = [];
      for (const pc of seg.chord.pcs.slice(0, 3)) {
        for (let m = n.midi - 9; m <= n.midi - 3; m++) {
          if (mod12(m) !== pc || mod12(m) === mod12(n.midi)) continue;
          const iv = n.midi - m;
          if (iv === 1 || iv === 11 || iv === 6) continue;
          tones.push({ m, c: Math.abs(iv - 4) * 0.5 + (iv === 5 ? 1 : 0) });
        }
      }
      tones.sort((a, b) => a.c - b.c);
      const picks = tones.length ? [tones[0].m] : [];
      if (last && tones.length > 1) { const two = tones.find((x) => Math.abs(x.m - tones[0].m) >= 3); if (two) picks.push(two.m); }
      for (const m of picks) if (m >= 55) notes.push({ t: n.t, d: n.d, midi: m, hand: 'R', role: 'harm' });
    });
  }

  // ---- left hand ----
  const lhRange = levelIdx === 0 ? [48, 59] : [41, 52];
  const lhNote = (t, d, midi, role) => {
    const rTop = notes.filter((n) => n.hand === 'R' && n.t < t + d - EPS && n.t + n.d > t + EPS).reduce((a, n) => Math.min(a, n.midi), 999);
    if (midi > rTop - 3) return; // keep the hands apart
    notes.push({ t, d, midi, hand: 'L', role });
  };
  for (const seg of segs) {
    if (!seg.chord) continue;
    const end = seg.t + seg.d;
    const [r, third, fifth] = seg.chord.pcs;
    const root = pitchAbove(r, lhRange[0]);
    const up3 = pitchAbove(third, root + 1), up5 = pitchAbove(fifth, root + 1);
    for (let b = Math.ceil(seg.t - EPS); b < end - EPS; b++) {
      const pos = ((b % B) + B) % B;
      const first = Math.abs(b - seg.t) < EPS;
      const barEnd = Math.min(end, (Math.floor(b / B + EPS) + 1) * B);
      if (levelIdx === 0) {
        if (first || pos === 0) lhNote(b, barEnd - b, root, 'bass');
      } else if (levelIdx === 1) {
        const bassBeat = first || (B === 3 ? pos === 0 : pos % 2 === 0);
        const d = Math.min(1, end - b);
        if (bassBeat) lhNote(b, d, root, 'bass');
        else {
          const chordTones = [up3, up5, root + 12].sort((x, y) => x - y);
          for (const m of chordTones) lhNote(b, d, m, 'chord');
        }
      } else {
        const lowBeat = first || (B === 3 ? pos === 0 : pos % 2 === 0);
        const pair = lowBeat ? [root, up5] : [up3, up5];
        lhNote(b, Math.min(0.5, end - b), pair[0], lowBeat ? 'bass' : 'chord');
        if (b + 0.5 < end - EPS) lhNote(b + 0.5, Math.min(0.5, end - b - 0.5), pair[1], 'chord');
      }
    }
  }
  // final bar: let the last chord ring in both hands
  const lastSeg = [...segs].reverse().find((s) => s.chord);
  if (lastSeg && levelIdx > 0) {
    const tEnd = lastSeg.t + lastSeg.d;
    const lastMel = melody[melody.length - 1];
    if (lastMel && lastMel.t >= lastSeg.t - EPS) {
      for (let i = notes.length - 1; i >= 0; i--) if (notes[i].hand === 'L' && notes[i].t > lastMel.t - EPS) notes.splice(i, 1);
      for (const n of notes) if (n.hand === 'L' && n.t <= lastMel.t + EPS && n.t + n.d > lastMel.t + EPS) n.d = lastMel.t - n.t;
      const root = pitchAbove(lastSeg.chord.pcs[0], lhRange[0]);
      const tones = levelIdx === 2 ? [root - 12 >= 36 ? root - 12 : root, root, pitchAbove(lastSeg.chord.pcs[1], root + 1), pitchAbove(lastSeg.chord.pcs[2], root + 1)] : [root, pitchAbove(lastSeg.chord.pcs[2], root + 1)];
      for (const m of [...new Set(tones)].filter((m) => m <= root + 12)) lhNote(lastMel.t, Math.max(1, tEnd - lastMel.t), m, 'chord');
      // octave span needs 5 and 1: drop a doubled root an octave below if it makes > an octave
      const ln = notes.filter((n) => n.hand === 'L' && Math.abs(n.t - lastMel.t) < EPS).sort((a, b) => a.midi - b.midi);
      if (ln.length > 1 && ln[ln.length - 1].midi - ln[0].midi > 12) notes.splice(notes.indexOf(ln[0]), 1);
    }
  }
  for (const n of notes) n.d = Math.max(0.25, n.d);

  // ---- fingering ----
  const rh = notes.filter((n) => n.hand === 'R');
  const lh = notes.filter((n) => n.hand === 'L');
  const jumps = fingerHand(rh, 'R') + fingerHand(lh, 'L');
  notes.sort((a, b) => a.t - b.t || a.midi - b.midi);

  // ---- groups (every attack, both hands) with a pose for each hand ----
  const groups = [];
  for (const n of notes) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g.t - n.t) < EPS) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
  }
  let pr = null, pl = null;
  const rhS = rh.slice().sort((a, b) => a.t - b.t), lhS = lh.slice().sort((a, b) => a.t - b.t);
  for (const g of groups) {
    const seg = segAt(g.t);
    g.chord = seg && seg.chord ? seg.name : '';
    g.pose = { R: (pr = handPose(rhS, g.t, 'R', pr)), L: (pl = handPose(lhS, g.t, 'L', pl)) };
  }

  const length = Math.ceil(Math.max(song.length, ...notes.map((n) => n.t + n.d - 0.01)) / B - EPS) * B;
  const chordNames = [...new Set(segs.filter((s) => s.chord).map((s) => s.name))];
  const all = notes.map((n) => n.midi);
  const soundsOriginal = k % 12 === 0;
  return {
    level: levelIdx, levelName: L.name, blurb: L.blurb, transpose: k, original: soundsOriginal,
    tonic, mode: song.mode, key: keyName(tonic, song.mode), sig: keySig(tonic, song.mode), flats,
    originalKey: keyName(song.tonic, song.mode),
    bpm: song.bpm, beatsPerBar: B, length, notes, groups,
    chords: segs.filter((s) => s.chord).map((s) => ({ t: s.t, d: s.d, name: s.name })),
    stats: {
      notes: notes.length, rh: rh.length, lh: lh.length, jumps, chords: chordNames,
      black: notes.filter((n) => isBlack(n.midi)).length,
      bars: length / B, perBar: +(notes.length / (length / B)).toFixed(1),
      range: all.length ? [Math.min(...all), Math.max(...all)] : [60, 72],
    },
  };
}

// Plain-text lesson: per bar, each hand's notes with fingers ("C4(1) E4(3)").
export function textLesson(song, arr) {
  const B = arr.beatsPerBar;
  const nm = (m) => pcName(m, arr.flats) + (Math.floor(m / 12) - 1);
  const lines = [`${song.title} - ${song.artist}`, `Keycraft ${arr.levelName} arrangement in ${arr.key}, ${arr.bpm} bpm, ${B}/4. Fingers: 1 thumb, 2 index, 3 middle, 4 ring, 5 little.`, ''];
  for (let b = 0; b < arr.length / B; b++) {
    const inBar = arr.groups.filter((g) => g.t >= b * B - EPS && g.t < (b + 1) * B - EPS);
    const chords = arr.chords.filter((c) => c.t >= b * B - EPS && c.t < (b + 1) * B - EPS).map((c) => c.name);
    const part = (h) => inBar.map((g) => g.notes.filter((n) => n.hand === h)).filter((x) => x.length)
      .map((ns) => ns.map((n) => `${nm(n.midi)}(${n.finger})`).join('+')).join(' ') || '-';
    lines.push(`Bar ${b + 1}${chords.length ? ' [' + chords.join(' ') + ']' : ''}`);
    lines.push('  RH: ' + part('R'));
    lines.push('  LH: ' + part('L'));
  }
  return lines.join('\n');
}
