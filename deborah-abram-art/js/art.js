// Generates colourful sample artworks (SVG) so the app looks alive before real photos are added.
// "gen:<style>:<seed>" image refs are drawn here. Replace them with photos in Host mode.
(function () {
  const PALETTES = [
    ["#ff3d7f", "#ffd23f", "#00c2a8", "#7b2cff", "#ff9f1c", "#fff3e0"],
    ["#2f80ff", "#ff5e5b", "#ffe156", "#8ac926", "#ff9fdc", "#fffaf0"],
    ["#ff006e", "#fb5607", "#ffbe0b", "#3a86ff", "#8338ec", "#fdf6ff"],
    ["#06d6a0", "#118ab2", "#ef476f", "#ffd166", "#f78c6b", "#f4fff9"],
    ["#ff477e", "#ff7096", "#ffbe0b", "#00bbf9", "#9b5de5", "#fff8e7"],
  ];
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function blob(r, cx, cy, rad, pts) {
    const n = pts || 7, p = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = rad * (0.7 + r() * 0.5); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    let d = "";
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      if (i === 0) d += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const WORDS = ["hope", "love", "courage", "strength", "light", "together", "family", "faith", "joy", "home", "believe", "unity", "peace", "resilience", "dream", "kindness", "smile", "forever", "mazal tov", "thank you", "shine", "brave"];
  const HANDS = ["'Segoe Print','Bradley Hand','Comic Sans MS',cursive", "'Brush Script MT','Snell Roundhand',cursive", "'Marker Felt','Chalkboard SE','Comic Sans MS',cursive", "Impact,'Arial Black',sans-serif"];
  const STYLES = {
    words(r, P, w, h) { // interactive canvas: palette-knife colour blocks covered in guests' handwritten words + hearts
      const V = ["#ff3d9a", "#b14cff", "#ffd400", "#3fa9ff", "#ff4b3e", "#ff8ad8", "#7ee0ff", "#fff36b"];
      let s = `<rect width="${w}" height="${h}" fill="#fff"/>`;
      for (let i = 0; i < 26; i++) { const x = r() * w - 60, y = r() * h - 40, ww = 80 + r() * 220, hh = 30 + r() * 90; s += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${ww.toFixed(0)}" height="${hh.toFixed(0)}" rx="${(r() * 30).toFixed(0)}" fill="${pick(r, V)}" opacity="${(.25 + r() * .45).toFixed(2)}" transform="rotate(${((r() - .5) * 40).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }
      for (let i = 0; i < 10; i++) s += `<path d="M${(r() * w).toFixed(0)} ${(r() * h).toFixed(0)}q${((r() - .5) * 200).toFixed(0)} ${((r() - .5) * 200).toFixed(0)} ${((r() - .5) * 300).toFixed(0)} ${((r() - .5) * 120).toFixed(0)}" stroke="${pick(r, V)}" stroke-width="${(3 + r() * 9).toFixed(0)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
      const big = pick(r, ["HOPE", "LOVE", "LIGHT", "TOGETHER", "COURAGE", "HOME"]);
      s += `<text x="${w / 2}" y="${h * (.35 + r() * .3)}" text-anchor="middle" font-family="Impact,'Arial Black',sans-serif" font-size="${Math.min(w * 1.5 / big.length, 170).toFixed(0)}" fill="none" stroke="${pick(r, ["#24133a", "#3a1fd1", "#e0005a"])}" stroke-width="5" transform="rotate(${((r() - .5) * 14).toFixed(0)} ${w / 2} ${h / 2})">${big}</text>`;
      for (let i = 0; i < 26; i++) {
        const x = 20 + r() * (w - 40), y = 30 + r() * (h - 40), fs = 16 + r() * 28, word = pick(r, WORDS);
        s += `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-family="${pick(r, HANDS)}" font-size="${fs.toFixed(0)}" fill="${pick(r, ["#24133a", "#e0005a", "#3a1fd1", "#d62828", "#7b2cff", "#0077b6", "#ff6a00"])}" text-anchor="middle" transform="rotate(${((r() - .5) * 50).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})">${word}</text>`;
      }
      for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, k = 8 + r() * 16; s += `<path d="M${x} ${y + k * .3}c0-${k * .6} ${k * .9}-${k * .6} ${k * .9} 0c0-${k * .6} ${k * .9}-${k * .6} ${k * .9} 0c0 ${k * .6}-${k * .9} ${k}-${k * .9} ${k * 1.2}c0-${k * .2}-${k * .9}-${k * .6}-${k * .9}-${k * 1.2}z" fill="none" stroke="${pick(r, V.concat(["#e0005a"]))}" stroke-width="3"/>`; }
      return s;
    },
    blooms(r, P, w, h) { // abstract flowers
      let s = `<rect width="${w}" height="${h}" fill="${P[5]}"/>`;
      for (let i = 0; i < 5; i++) s += `<path d="${blob(r, r() * w, r() * h, 120 + r() * 140, 9)}" fill="${pick(r, P.slice(0, 5))}" opacity=".35"/>`;
      for (let k = 0; k < 7; k++) {
        const cx = 60 + r() * (w - 120), cy = 60 + r() * (h - 120), R = 40 + r() * 70, n = 5 + Math.floor(r() * 4), c = pick(r, P.slice(0, 5));
        s += `<path d="M${cx} ${h}Q${cx + (r() - .5) * 80} ${(cy + h) / 2} ${cx} ${cy}" stroke="${P[2]}" stroke-width="6" fill="none"/>`;
        for (let i = 0; i < n; i++) { const a = i / n * 360; s += `<ellipse cx="${cx}" cy="${cy - R * .55}" rx="${R * .32}" ry="${R * .6}" fill="${c}" transform="rotate(${a} ${cx} ${cy})" stroke="#24133a" stroke-width="3"/>`; }
        s += `<circle cx="${cx}" cy="${cy}" r="${R * .28}" fill="${pick(r, P.slice(0, 5))}" stroke="#24133a" stroke-width="3"/>`;
      }
      for (let i = 0; i < 40; i++) s += `<circle cx="${r() * w}" cy="${r() * h}" r="${2 + r() * 6}" fill="${pick(r, P.slice(0, 5))}"/>`;
      return s;
    },
    swirls(r, P, w, h) {
      let s = `<rect width="${w}" height="${h}" fill="${P[Math.floor(r() * 5)]}"/>`;
      for (let i = 0; i < 9; i++) {
        const cx = r() * w, cy = r() * h, c = pick(r, P);
        let d = `M${cx} ${cy}`; for (let t = 0; t < 40; t++) { const a = t * .45, rr = t * (3 + r() * 3); d += `L${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`; }
        s += `<path d="${d}" stroke="${c}" stroke-width="${8 + r() * 14}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      for (let i = 0; i < 6; i++) s += `<path d="${blob(r, r() * w, r() * h, 40 + r() * 60)}" fill="${pick(r, P)}" stroke="#24133a" stroke-width="4"/>`;
      return s;
    },
    mosaic(r, P, w, h) {
      let s = ""; const n = 6 + Math.floor(r() * 3), cw = w / n, ch = h / n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const c = pick(r, P), X = x * cw, Y = y * ch; s += `<rect x="${X}" y="${Y}" width="${cw}" height="${ch}" fill="${c}"/>`;
        const t = r(), c2 = pick(r, P);
        if (t < .3) s += `<circle cx="${X + cw / 2}" cy="${Y + ch / 2}" r="${cw * .36}" fill="${c2}"/>`;
        else if (t < .55) s += `<path d="M${X} ${Y + ch}A${cw} ${ch} 0 0 1 ${X + cw} ${Y}L${X + cw} ${Y + ch}Z" fill="${c2}"/>`;
        else if (t < .75) s += `<path d="M${X} ${Y}L${X + cw} ${Y}L${X} ${Y + ch}Z" fill="${c2}"/>`;
        else s += `<circle cx="${X + cw / 2}" cy="${Y + ch / 2}" r="${cw * .16}" fill="${c2}"/>`;
      }
      return s;
    },
    landscape(r, P, w, h) {
      const sky = pick(r, [P[1], P[4], P[3]]);
      let s = `<rect width="${w}" height="${h}" fill="${sky}"/><circle cx="${w * (.2 + r() * .6)}" cy="${h * .25}" r="${60 + r() * 40}" fill="${P[1] === sky ? P[0] : P[1]}" stroke="#24133a" stroke-width="4"/>`;
      for (let l = 0; l < 5; l++) {
        const base = h * (.4 + l * .13), c = P[(l + 2) % 5]; let d = `M0 ${h}L0 ${base}`;
        for (let x = 0; x <= w; x += w / 8) d += `Q${x + w / 16} ${base - 40 - r() * 80} ${x + w / 8} ${base + (r() - .5) * 30}`;
        s += `<path d="${d}L${w} ${h}Z" fill="${c}" stroke="#24133a" stroke-width="4"/>`;
        for (let i = 0; i < 6; i++) s += `<circle cx="${r() * w}" cy="${base + 30 + r() * 40}" r="${3 + r() * 5}" fill="${P[5]}"/>`;
      }
      return s;
    },
    faces(r, P, w, h) { // playful abstract portrait
      let s = `<rect width="${w}" height="${h}" fill="${P[Math.floor(r() * 5)]}"/>`;
      for (let i = 0; i < 4; i++) s += `<path d="${blob(r, r() * w, r() * h, 90 + r() * 80)}" fill="${pick(r, P)}" opacity=".6"/>`;
      const cx = w / 2, cy = h * .52;
      s += `<path d="${blob(r, cx, cy, Math.min(w, h) * .3, 8)}" fill="${pick(r, P)}" stroke="#24133a" stroke-width="6"/>`;
      const ey = cy - 30; [-1, 1].forEach(k => { s += `<circle cx="${cx + k * 50}" cy="${ey}" r="26" fill="#fff" stroke="#24133a" stroke-width="5"/><circle cx="${cx + k * 50 + 6}" cy="${ey + 4}" r="11" fill="#24133a"/>`; });
      s += `<path d="M${cx - 50} ${cy + 50}Q${cx} ${cy + 100} ${cx + 50} ${cy + 50}" stroke="#24133a" stroke-width="7" fill="${P[0]}"/>`;
      for (let i = 0; i < 9; i++) { const a = -Math.PI + i * Math.PI / 8; s += `<path d="M${cx + Math.cos(a) * 140} ${cy - 40 + Math.sin(a) * 150}l${Math.cos(a) * 60} ${Math.sin(a) * 70}" stroke="${pick(r, P)}" stroke-width="16" stroke-linecap="round"/>`; }
      return s;
    },
  };
  function svg(style, seed, w, h) {
    const r = rng(seed * 9973 + 7), P = PALETTES[seed % PALETTES.length];
    const body = (STYLES[style] || STYLES.blooms)(r, P, w, h);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="#fff" stroke-width="12" opacity=".0"/></svg>`;
  }
  const cache = {};
  window.ArtGen = {
    styles: Object.keys(STYLES),
    // ref "gen:style:seed[:w:h]"
    url(ref) {
      if (cache[ref]) return cache[ref];
      const [, style, seed, w, h] = ref.split(":");
      return (cache[ref] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(style, +seed || 1, +w || 600, +h || 760)));
    },
  };
})();
