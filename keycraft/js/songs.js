// Built-in library. Every song here is public domain (traditional or composer died
// long ago). Melody tokens are NOTE:BEATS (beats default to 1, "r" is a rest).
// Chord tokens are NAME:BEATS ("N" = no chord). Both start at beat 0.
export const SONGS = [
  {
    id: 'greensleeves', title: 'Greensleeves', artist: 'Traditional (English)', year: '16th c.',
    timeSig: [3, 4], bpm: 96, key: 'Am', tags: ['folk', 'ballad', 'minor'],
    melody: `r:2 A3
      C4:2 D4 | E4:1.5 F4:0.5 E4 | D4:2 B3 | G3:1.5 A3:0.5 B3 | C4:2 A3 | A3:1.5 G#3:0.5 A3 | B3:2 G#3 | E3:2 A3 |
      C4:2 D4 | E4:1.5 F4:0.5 E4 | D4:2 B3 | G3:1.5 A3:0.5 B3 | C4:1.5 B3:0.5 A3 | G#3:1.5 F#3:0.5 G#3 | A3:3 |
      G4:3 | G4:1.5 F#4:0.5 E4 | D4:2 B3 | G3:1.5 A3:0.5 B3 | C4:2 A3 | A3:1.5 G#3:0.5 A3 | B3:2 G#3 | E3:3 |
      G4:3 | G4:1.5 F#4:0.5 E4 | D4:2 B3 | G3:1.5 A3:0.5 B3 | C4:1.5 B3:0.5 A3 | G#3:1.5 F#3:0.5 G#3 | A3:3`,
    chords: `N:3 Am:3 C:3 G:3 Em:3 Am:3 E:3 E:3 Am:3
      Am:3 C:3 G:3 Em:3 Am:3 E:3 Am:3
      C:3 C:3 G:3 Em:3 Am:3 E:3 E:3 E:3
      C:3 C:3 G:3 Em:3 Am:3 E:3 Am:3`,
  },
  {
    id: 'amazing-grace', title: 'Amazing Grace', artist: 'John Newton / Traditional', year: '1779',
    timeSig: [3, 4], bpm: 84, key: 'G', tags: ['hymn', 'ballad'],
    melody: `r:2 D4
      G4:2 B4:0.5 G4:0.5 | B4:2 A4 | G4:2 E4 | D4:2 D4 | G4:2 B4:0.5 G4:0.5 | B4:2 A4 | D5:3 | D5:2 B4 |
      D5:2 B4:0.5 G4:0.5 | B4:2 A4 | G4:2 E4 | D4:2 D4 | G4:2 B4:0.5 G4:0.5 | B4:2 A4 | G4:3 | G4:3`,
    chords: `N:3 G:3 G:3 C:3 G:3 G:3 G:3 D:3 D:3
      G:3 G:3 C:3 G:3 G:3 D:3 G:3 G:3`,
  },
  {
    id: 'ode-to-joy', title: 'Ode to Joy', artist: 'Ludwig van Beethoven', year: '1824',
    timeSig: [4, 4], bpm: 104, key: 'C', tags: ['classical'],
    melody: `E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:0.5 D4:2 |
      E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2 |
      D4 D4 E4 C4 | D4 E4:0.5 F4:0.5 E4 C4 | D4 E4:0.5 F4:0.5 E4 D4 | C4 D4 G3:2 |
      E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2`,
    chords: `C:4 G:4 C:4 G:4 C:4 G:4 C:4 G:2 C:2
      G:4 G:2 C:2 G:2 C:2 C:2 G:2
      C:4 G:4 C:4 G:2 C:2`,
  },
  {
    id: 'silent-night', title: 'Silent Night', artist: 'Franz Xaver Gruber', year: '1818',
    timeSig: [3, 4], bpm: 76, key: 'C', tags: ['christmas', 'lullaby'],
    melody: `G4:1.5 A4:0.5 G4 | E4:3 | G4:1.5 A4:0.5 G4 | E4:3 | D5:2 D5 | B4:3 | C5:2 C5 | G4:3 |
      A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3 | A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3 |
      D5:2 D5 | F5:1.5 D5:0.5 B4 | C5:3 | E5:3 | C5:1.5 G4:0.5 E4 | G4:1.5 F4:0.5 D4 | C4:3 | C4:3`,
    chords: `C:3 C:3 C:3 C:3 G:3 G:3 C:3 C:3
      F:3 F:3 C:3 C:3 F:3 F:3 C:3 C:3
      G:3 G7:3 C:3 C:3 C:3 G7:3 C:3 C:3`,
  },
  {
    id: 'twinkle', title: 'Twinkle, Twinkle, Little Star', artist: 'Traditional (French)', year: '1761',
    timeSig: [4, 4], bpm: 100, key: 'C', tags: ['kids', 'easy'],
    melody: `C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 |
      G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2 |
      C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2`,
    chords: `C:4 F:2 C:2 F:2 C:2 G:2 C:2
      C:2 F:2 C:2 G:2 C:2 F:2 C:2 G:2
      C:4 F:2 C:2 F:2 C:2 G:2 C:2`,
  },
  {
    id: 'saints', title: 'When the Saints Go Marching In', artist: 'Traditional (Spiritual)', year: '1890s',
    timeSig: [4, 4], bpm: 120, key: 'C', tags: ['spiritual', 'upbeat'],
    melody: `r C4 E4 F4 | G4:4 | r C4 E4 F4 | G4:4 | r C4 E4 F4 | G4:2 E4:2 | C4:2 E4:2 | D4:4 |
      r E4 E4 D4 | C4:3 E4 | G4:2 G4 F4 | F4:2 E4 F4 | G4 E4 C4 D4 | C4:4`,
    chords: `C:4 C:4 C:4 C:4 C:4 C:4 C:4 G:4
      C:4 C:4 C7:4 F:4 C:2 G:2 C:4`,
  },
  {
    id: 'auld-lang-syne', title: 'Auld Lang Syne', artist: 'Robert Burns / Traditional', year: '1788',
    timeSig: [4, 4], bpm: 88, key: 'C', tags: ['folk', 'new year'],
    melody: `r:3 G3
      C4:1.5 C4:0.5 C4 E4 | D4:1.5 C4:0.5 D4 E4:0.5 D4:0.5 | C4:1.5 C4:0.5 E4 G4 | A4:3 A4 |
      G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 E4:0.5 D4:0.5 | C4:1.5 A3:0.5 A3 G3 | C4:3 A4 |
      G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 A4 | G4:1.5 E4:0.5 E4 G4 | A4:3 C5 |
      G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 E4:0.5 D4:0.5 | C4:1.5 A3:0.5 A3 G3 | C4:4`,
    chords: `N:4 C:4 G:4 C:4 F:4 C:4 G:4 F:2 G:2 C:4
      C:4 G:4 C:4 F:4 C:4 G:4 F:2 G:2 C:4`,
  },
  {
    id: 'brahms-lullaby', title: 'Lullaby (Wiegenlied)', artist: 'Johannes Brahms', year: '1868',
    timeSig: [3, 4], bpm: 80, key: 'C', tags: ['classical', 'lullaby'],
    melody: `r:2 E4:0.5 E4:0.5
      G4:2 E4:0.5 E4:0.5 | G4:2 E4:0.5 G4:0.5 | C5 B4:1.5 A4:0.5 | A4 G4 D4:0.5 E4:0.5 |
      F4 D4 D4:0.5 E4:0.5 | F4:2 D4:0.5 F4:0.5 | B4:0.5 A4:0.5 G4 B4 | C5:2 C4:0.5 C4:0.5 |
      C5:2 A4:0.5 F4:0.5 | G4:2 E4:0.5 C4:0.5 | F4 G4 A4 | G4:2 C4:0.5 C4:0.5 |
      C5:2 A4:0.5 F4:0.5 | G4:2 E4:0.5 C4:0.5 | F4 E4 D4 | C4:3`,
    chords: `N:3 C:3 C:3 F:3 C:3 G7:3 G7:3 G7:3 C:3
      F:3 C:3 F:2 G:1 C:3 F:3 C:3 G7:3 C:3`,
  },
  {
    id: 'oh-susanna', title: 'Oh! Susanna', artist: 'Stephen Foster', year: '1848',
    timeSig: [4, 4], bpm: 112, key: 'C', tags: ['folk', 'upbeat'],
    melody: `r:3 C4:0.5 D4:0.5
      E4 G4 G4:1.5 A4:0.5 | G4 E4 C4:1.5 D4:0.5 | E4 E4 D4 C4 | D4:3 C4:0.5 D4:0.5 |
      E4 G4 G4:1.5 A4:0.5 | G4 E4 C4:1.5 D4:0.5 | E4 E4 D4 D4 | C4:4`,
    chords: `N:4 C:4 C:4 C:4 G:4 C:4 C:4 G:4 C:4`,
  },
  {
    id: 'frere-jacques', title: 'Frère Jacques', artist: 'Traditional (French)', year: '1780',
    timeSig: [4, 4], bpm: 108, key: 'C', tags: ['kids', 'easy', 'round'],
    melody: `C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4 F4 G4:2 |
      G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 | G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 | C4 G3 C4:2 | C4 G3 C4:2`,
    chords: `C:4 C:4 C:4 C:4 C:4 C:4 C:2 G:1 C:1 C:2 G:1 C:1`,
  },
  {
    id: 'happy-birthday', title: 'Happy Birthday to You', artist: 'Patty & Mildred Hill', year: '1893',
    timeSig: [3, 4], bpm: 96, key: 'C', tags: ['party', 'easy'],
    melody: `r:2 G3:0.75 G3:0.25
      A3 G3 C4 | B3:2 G3:0.75 G3:0.25 | A3 G3 D4 | C4:2 G3:0.75 G3:0.25 |
      G4 E4 C4 | B3 A3 F4:0.75 F4:0.25 | E4 C4 D4 | C4:3`,
    chords: `N:3 C:3 G:3 G:3 C:3 C:3 F:3 C:2 G:1 C:3`,
  },
  {
    id: 'jingle-bells', title: 'Jingle Bells (chorus)', artist: 'James Lord Pierpont', year: '1857',
    timeSig: [4, 4], bpm: 120, key: 'C', tags: ['christmas', 'upbeat'],
    melody: `E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4 |
      F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | E4 D4 D4 E4 | D4:2 G4:2 |
      E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4 |
      F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | G4 G4 F4 D4 | C4:4`,
    chords: `C:4 C:4 C:4 C:4 F:4 C:4 D7:4 G:4
      C:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4`,
  },
];
