// Two public-domain songs so the app can be tried with no link, file or network.
// Timings fit a relaxed sing-along; they run on the built-in timer.
const L = (rows) => rows.map(([t, text, tr, rom]) => ({ t, text, tr, rom }));

export const DEMOS = [
  {
    id: 'demo-cielito',
    title: 'Cielito Lindo',
    artist: 'Quirino Mendoza y Cortés (1882)',
    lang: 'es',
    duration: 66,
    rows: L([
      [2, 'De la Sierra Morena, cielito lindo, vienen bajando', 'From the Sierra Morena, lovely sweetheart, they come down'],
      [8, 'un par de ojitos negros, cielito lindo, de contrabando', 'a pair of little dark eyes, lovely sweetheart, smuggled in'],
      [15, 'Ay, ay, ay, ay, canta y no llores', 'Ay, ay, ay, ay, sing and don\'t cry'],
      [20, 'porque cantando se alegran, cielito lindo, los corazones', 'because singing makes hearts happy, lovely sweetheart'],
      [27, 'Ese lunar que tienes, cielito lindo, junto a la boca', 'That beauty mark you have, lovely sweetheart, beside your mouth'],
      [33, 'no se lo des a nadie, cielito lindo, que a mí me toca', 'don\'t give it to anyone, lovely sweetheart, it belongs to me'],
      [40, 'Ay, ay, ay, ay, canta y no llores', 'Ay, ay, ay, ay, sing and don\'t cry'],
      [45, 'porque cantando se alegran, cielito lindo, los corazones', 'because singing makes hearts happy, lovely sweetheart'],
      [52, 'Pájaro que abandona, cielito lindo, su primer nido', 'A bird that leaves, lovely sweetheart, its first nest'],
      [58, 'si lo encuentra ocupado, cielito lindo, bien merecido', 'if it finds it taken, lovely sweetheart, it got what it deserved'],
    ]),
  },
  {
    id: 'demo-sakura',
    title: 'Sakura Sakura',
    artist: 'Traditional Japanese',
    lang: 'ja',
    duration: 46,
    rows: L([
      [2, 'さくら さくら', 'Cherry blossoms, cherry blossoms', 'sakura sakura'],
      [7, 'やよいの空は', 'across the spring sky', 'yayoi no sora wa'],
      [11, '見わたす限り', 'as far as the eye can see', 'miwatasu kagiri'],
      [15, 'かすみか雲か', 'is it mist, or is it clouds?', 'kasumi ka kumo ka'],
      [19, '匂いぞ出ずる', 'their fragrance drifts out', 'nioi zo izuru'],
      [24, 'いざや いざや', 'come now, come now', 'iza ya iza ya'],
      [29, '見にゆかん', 'let\'s go and see them', 'mi ni yukan'],
      [34, 'さくら さくら', 'Cherry blossoms, cherry blossoms', 'sakura sakura'],
      [39, '花ざかり', 'in full bloom', 'hanazakari'],
    ]),
  },
];

// Turn a demo into a stored song (English translations included so it works offline).
export function demoSong(d) {
  const cache = {};
  for (const r of d.rows) cache[r.text] = { tr: r.tr, rom: r.rom || '', lang: d.lang };
  return {
    id: d.id, title: d.title, artist: d.artist, duration: d.duration, lang: d.lang,
    source: { kind: 'clock' }, synced: true, offset: 0, demo: true,
    lines: d.rows.map((r) => ({ t: r.t, text: r.text })),
    tx: { en: cache },
    created: Date.now(),
  };
}
