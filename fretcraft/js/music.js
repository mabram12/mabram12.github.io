// Music theory helpers, song parsing and the chord-shape library.

// Standard tuning, index 0 = string 1 (high e) ... index 5 = string 6 (low E).
export const TUNING = [64, 59, 55, 50, 45, 40];
export const STRING_NAMES = ['e', 'B', 'G', 'D', 'A', 'E'];

const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export const pcName = (pc, flats = false) => (flats ? FLAT : SHARP)[((pc % 12) + 12) % 12];
export const midiName = (m) => pcName(m) + (Math.floor(m / 12) - 1);

export function parsePc(name) {
  const m = /^([A-G])([#b]?)/.exec(name);
  if (!m) return null;
  let pc = LETTER[m[1]];
  if (m[2] === '#') pc++;
  if (m[2] === 'b') pc--;
  return (pc + 12) % 12;
}

export function parseNote(tok) {
  const m = /^([A-G])([#b]?)(-?\d)$/.exec(tok);
  if (!m) throw new Error('Bad note ' + tok);
  return LETTER[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (Number(m[3]) + 1);
}

export const QUALITIES = {
  '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11],
  dim: [0, 3, 6], sus4: [0, 5, 7], sus2: [0, 2, 7],
};

export function parseChord(name) {
  if (name === 'N') return null;
  const m = /^([A-G][#b]?)(m7|maj7|m|7|dim|sus4|sus2)?$/.exec(name);
  if (!m) throw new Error('Bad chord ' + name);
  const root = parsePc(m[1]);
  const quality = m[2] || '';
  return { root, quality, pcs: QUALITIES[quality].map((i) => (root + i) % 12) };
}

export const chordName = (c, flats) => (c ? pcName(c.root, flats) + c.quality : '');

function tokens(str) {
  return str.replace(/\|/g, ' ').split(/\s+/).filter(Boolean);
}

// Turns a library entry into the common song shape used by the arranger.
export function parseSong(entry) {
  const melody = [];
  let t = 0;
  for (const tok of tokens(entry.melody)) {
    const [n, d] = tok.split(':');
    const dur = d ? Number(d) : 1;
    if (n !== 'r') melody.push({ t, d: dur, midi: parseNote(n) });
    t += dur;
  }
  const chords = [];
  let ct = 0;
  for (const tok of tokens(entry.chords)) {
    const [n, d] = tok.split(':');
    const dur = d ? Number(d) : entry.timeSig[0];
    chords.push({ t: ct, d: dur, chord: parseChord(n) });
    ct += dur;
  }
  const km = /^([A-G][#b]?)(m?)$/.exec(entry.key);
  return {
    id: entry.id, title: entry.title, artist: entry.artist,
    beatsPerBar: entry.timeSig[0], bpm: entry.bpm,
    tonic: parsePc(km[1]), mode: km[2] ? 'minor' : 'major',
    melody, chords, length: Math.max(t, ct),
  };
}

// ---- chord shapes -------------------------------------------------------
// Written low E -> high e like a chord chart ("x" = muted). Fingers 0 = open/none.
const SHAPES = {
  C: ['x32010', '032010'], C7: ['x32310', '032410'], Cmaj7: ['x32000', '032000'],
  D: ['xx0232', '000132'], Dm: ['xx0231', '000231'], D7: ['xx0212', '000213'], Dm7: ['xx0211', '000211'],
  Dsus4: ['xx0233', '000134'], Dsus2: ['xx0230', '000130'],
  E: ['022100', '023100'], Em: ['022000', '023000'], E7: ['020100', '020100'], Em7: ['022030', '012030'],
  F: ['xx3211', '003211'], Fmaj7: ['xx3210', '003210'],
  G: ['320003', '210003'], G7: ['320001', '320001'], Gmaj7: ['320002', '320001'],
  A: ['x02220', '001230'], Am: ['x02210', '002310'], A7: ['x02020', '002030'], Am7: ['x02010', '002010'],
  Asus4: ['x02230', '001230'], Asus2: ['x02200', '001200'],
  B7: ['x21202', '021304'], Bm: ['x24432', '013421'], 'A#': ['x13331', '013331'],
  'F#m': ['244222', '134111'], 'F#': ['244322', '134211'], 'C#m': ['x46654', '013421'],
  'G#m': ['466444', '134111'], B: ['x24442', '013331'], 'F#7': ['242322', '131211'],
  'C#7': ['x43404', '032401'], 'G#7': ['464544', '131211'],
};

function fromChart(frets, fingers, name) {
  const f = [], g = [];
  for (let s = 1; s <= 6; s++) {
    const ch = frets[6 - s];
    f[s] = ch === 'x' ? -1 : parseInt(ch, 36);
    g[s] = Number(fingers[6 - s]) || 0;
  }
  return { name, frets: f, fingers: g };
}

// Movable E-shape / A-shape barre chords for anything not in the table.
function barreShape(chord) {
  const q = chord.quality === 'm' || chord.quality === 'm7' ? 'm' : chord.quality === '7' ? '7' : '';
  const e = (chord.root - 4 + 12) % 12 || 12;
  const a = (chord.root - 9 + 12) % 12 || 12;
  if (e <= a) {
    const r = e;
    const rel = { '': [0, 2, 2, 1, 0, 0], m: [0, 2, 2, 0, 0, 0], '7': [0, 2, 0, 1, 0, 0] }[q];
    const fin = { '': '134211', m: '134111', '7': '131211' }[q];
    return fromChart(rel.map((x) => (x + r).toString(36)).join(''), fin, '');
  }
  const r = a;
  const rel = { '': [null, 0, 2, 2, 2, 0], m: [null, 0, 2, 2, 1, 0], '7': [null, 0, 2, 0, 2, 0] }[q];
  const fin = { '': '013331', m: '013421', '7': '013141' }[q];
  return fromChart(rel.map((x) => (x === null ? 'x' : (x + r).toString(36))).join(''), fin, '');
}

export function shapeFor(chord) {
  if (!chord) return null;
  const key = pcName(chord.root) + chord.quality;
  let s;
  if (SHAPES[key]) s = fromChart(SHAPES[key][0], SHAPES[key][1], key);
  else {
    const tri = pcName(chord.root) + (chord.quality.startsWith('m') && chord.quality !== 'maj7' ? 'm' : chord.quality === '7' ? '7' : '');
    s = SHAPES[tri] ? fromChart(SHAPES[tri][0], SHAPES[tri][1], tri) : barreShape(chord);
  }
  s.chord = chord;
  const fretted = s.frets.filter((f, i) => i > 0 && f > 0);
  s.minFret = fretted.length ? Math.min(...fretted) : 1;
  s.maxFret = fretted.length ? Math.max(...fretted) : 0;
  const used = {};
  for (let i = 1; i <= 6; i++) if (s.fingers[i]) used[s.fingers[i]] = (used[s.fingers[i]] || 0) + 1;
  s.barre = Object.values(used).some((n) => n > 1);
  s.hard = s.barre || s.maxFret > 4;
  return s;
}

export const pitchAt = (s, f) => TUNING[s - 1] + f;
