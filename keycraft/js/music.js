// Music theory helpers, song parsing and piano keyboard geometry.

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

// ---- piano keyboard ------------------------------------------------------
export const isBlack = (m) => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);
// Horizontal centre of a key in white-key widths (C4 = middle C sits at 28.5 for midi 60 when A0 = 0).
const WHITE_OF_PC = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
const BLACK_OFF = { 1: -0.08, 3: 0.08, 6: -0.1, 8: 0, 10: 0.1 };
export function keyX(m) {
  const oct = Math.floor(m / 12), pc = m % 12;
  const w = oct * 7 + WHITE_OF_PC[pc];
  return isBlack(m) ? w + 1 + BLACK_OFF[pc] : w + 0.5;
}
// Key signatures: number of sharps (+) or flats (-) for a major tonic pc.
const SIG_MAJOR = [0, -5, 2, -3, 4, -1, 6, 1, -4, 3, -2, 5];
export const keySig = (tonic, mode) => SIG_MAJOR[mode === 'minor' ? (tonic + 3) % 12 : tonic];
export const accidentals = (tonic, mode) => Math.abs(keySig(tonic, mode));
export const usesFlats = (tonic, mode) => keySig(tonic, mode) < 0;
export const keyName = (tonic, mode) => pcName(tonic, usesFlats(tonic, mode)) + (mode === 'minor' ? ' minor' : ' major');
