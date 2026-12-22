// Builds the 3D parts. Every part is drawn from its size [width x, height y, depth z] in centimetres,
// centred on its own origin, front facing +Z. Long things (screws, tools, pipes) stand along Y.
globalThis.SM = globalThis.SM || {};
(() => {
  const T = THREE;
  const COLORS = { wood: '#d9b27c', oak: '#c99a5b', pine: '#e6c58f', walnut: '#7a5236', white: '#f7f6f1', black: '#26292c', grey: '#9aa3a8', gray: '#9aa3a8', darkgrey: '#586168', silver: '#c4ccd1', steel: '#b3bdc3', brass: '#d5a637', copper: '#c87a4a', red: '#d2332a', orange: '#ef7d22', yellow: '#f5c330', green: '#3c9a5f', blue: '#2f6fc4', navy: '#24406e', teal: '#1f8a8a', pink: '#e58aa6', purple: '#7d55a8', brown: '#8a5c3b', beige: '#e3d3b7', cream: '#f1e6cf', card: '#c69c6d', glass: '#cfe8f2', skin: '#e9b98f', water: '#6bb9de' };
  SM.color = c => { c = String(c || '').toLowerCase().trim(); if (COLORS[c]) return COLORS[c]; return /^#[0-9a-f]{6}$/.test(c) ? c : /^#[0-9a-f]{3}$/.test(c) ? '#' + [...c.slice(1)].map(x => x + x).join('') : '#d5d9db'; };

  // --- materials -----------------------------------------------------------
  let grain;
  function woodTexture() {
    if (grain) return grain;
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 70; i++) { const y = r() * 256, a = 2 + r() * 7; g.strokeStyle = `rgba(120,80,40,${.05 + r() * .13})`; g.lineWidth = .6 + r() * 2.2; g.beginPath(); for (let x = 0; x <= 256; x += 8) g.lineTo(x, y + Math.sin(x / 256 * Math.PI * 2 + i) * a); g.stroke(); }
    grain = new T.CanvasTexture(c); grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.colorSpace = T.SRGBColorSpace; return grain;
  }
  const WOODS = ['wood', 'oak', 'pine', 'walnut'];
  function material(color, kind) {
    const o = { color: SM.color(color), roughness: .62, metalness: 0 };
    if (kind === 'metal') { o.roughness = .32; o.metalness = .75; }
    if (kind === 'glass') { o.roughness = .08; o.transparent = true; o.opacity = .42; }
    if (kind === 'fabric' || kind === 'rubber' || kind === 'card') o.roughness = .95;
    if (kind === 'wood' || (!kind && WOODS.includes(color))) o.map = woodTexture();
    return new T.MeshStandardMaterial(o);
  }
  const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); return m; };
  const box = (w, h, d, r) => { const m = Math.min(w, h, d); r = Math.min(r ?? .18, m * .3); return m > .4 ? new T.RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d); };
  const cyl = (r, h, r2 = r, n = 32) => new T.CylinderGeometry(r, r2, h, n);
  const lathe = (pts, n = 40) => new T.LatheGeometry(pts.map(p => new T.Vector2(Math.max(0, p[0]), p[1])), n);
  const pipe = (pts, r, n = 48) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), false, 'centripetal'), n, r, 14, false);
  const G = (...m) => { const g = new T.Group(); g.add(...m); return g; };
  const dark = () => material('black'), metal = c => material(c || 'steel', 'metal');

  // --- screens (phone, tablet, TV, laptop...) ---------------------------------
  // screen: {title, style:"home|list|keypad|message|call|video", items:[text], tap: index, text, bg}
  function paintScreen(canvas, s, big = 1) {
    const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height, wide = W > H, u = Math.min(W, H) / 100 * big, hit = [];
    const F = (n, b) => g.font = `${b ? 700 : 500} ${n * u}px Rubik, system-ui, sans-serif`;
    const rr = (x, y, w, h, r, f) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); };
    const fit = (t, w, n, b) => { F(n, b); while (g.measureText(t).width > w && n > 3) F(n -= .4, b); };
    const wrap = (t, x, y, w, n, b, lh = 1.3) => { F(n, b); let line = ''; for (const word of String(t).split(' ')) { if (g.measureText(line + word).width > w && line) { g.fillText(line.trim(), x, y); y += n * u * lh; line = ''; } line += word + ' '; } g.fillText(line.trim(), x, y); return y + n * u * lh; };
    g.textBaseline = 'middle'; g.textAlign = 'left';
    if (!s || s.off) { g.fillStyle = '#14181b'; g.fillRect(0, 0, W, H); return hit; }
    const st = s.style || (s.items?.length ? 'list' : 'message'), night = st === 'call' || st === 'video' || wide && st !== 'keypad';
    g.fillStyle = s.bg ? SM.color(s.bg) : st === 'home' ? '#2a5d86' : night ? '#17232d' : '#fff'; g.fillRect(0, 0, W, H);
    const ink = night || st === 'home' ? '#fff' : '#10202c', items = (s.items || []).slice(0, 12); let y = wide ? 7 * u : 11 * u;
    if (!wide) { g.fillStyle = ink; F(5, 1); g.fillText('9:41', 7 * u, 6 * u); g.textAlign = 'right'; g.fillText('▮▮▮', W - 7 * u, 6 * u); g.textAlign = 'left'; y = 12 * u; }
    if (s.title) { if (st !== 'home' && !night) { g.fillStyle = '#e8f1f6'; g.fillRect(0, y - 1 * u, W, 17 * u); } g.fillStyle = ink; if (night) { g.textAlign = 'center'; fit(s.title, W * .9, 8.5, 1); g.fillText(s.title, W / 2, y + 8 * u); g.textAlign = 'left'; } else { fit(s.title, W - 14 * u, 8.5, 1); g.fillText(s.title, 7 * u, y + 7.5 * u); } y += 20 * u; }
    if (s.text) { g.fillStyle = ink; g.textAlign = 'center'; const n = st === 'message' ? 9 : 6.5; y = wrap(s.text, W / 2, y + (st === 'message' && !items.length ? H * .2 : n * u * .6), W - 16 * u, n, st === 'message') + 3 * u; g.textAlign = 'left'; }
    const btn = (i, x, yy, w, h, r, f, c, n = 7) => { rr(x, yy, w, h, r, f); g.fillStyle = c; g.textAlign = 'center'; fit(items[i], w - 4 * u, n, 1); g.fillText(items[i], x + w / 2, yy + h / 2 + .4 * u); g.textAlign = 'left'; hit[i] = [x + w / 2, yy + h / 2, w, h, r]; };
    const pal = ['#2fae60', '#2f80e0', '#ef7d22', '#8a56c2', '#d2332a', '#1f9a9a', '#e0a51c', '#51606b'];
    if (st === 'home') { const n = wide ? 5 : 3, c = W / n; items.forEach((t, i) => { const q = c * .56, x = c * (i % n) + (c - q) / 2, yy = y + Math.floor(i / n) * c * 1.12; rr(x, yy, q, q, q * .24, /whatsapp/i.test(t) ? '#25b35a' : /^phone/i.test(t) ? '#51606b' : pal[i % 8]); g.fillStyle = '#fff'; g.textAlign = 'center'; F(q / u * .5, 1); g.fillText(t[0] || '', x + q / 2, yy + q / 2); fit(t, c * .94, 5.4, 0); g.fillText(t, x + q / 2, yy + q + 5 * u); g.textAlign = 'left'; hit[i] = [x + q / 2, yy + q / 2, q, q, q * .24]; }); }
    else if (st === 'keypad') { const n = 3, c = Math.min(W / 3.4, (H - y) / Math.ceil(items.length / 3)); items.forEach((t, i) => { const q = c * .82; btn(i, W / 2 + (i % n - 1.5) * c + (c - q) / 2, y + Math.floor(i / n) * c, q, q, q / 2, '#dfe9ef', '#10202c', q / u * .42); }); }
    else if (st === 'call' || st === 'video') { if (st === 'video') { rr(W * .08, y, W * .84, H - y - 34 * u, 4 * u, '#5b8fb0'); const cx = W / 2, cy = y + (H - y - 34 * u) * .42, r = Math.min(W, H) * .13; g.fillStyle = '#f0c9a4'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#d2332a'; g.beginPath(); g.ellipse(cx, cy + r * 2.25, r * 1.7, r * 1.15, 0, Math.PI, 0); g.fill(); g.strokeStyle = '#7a4a2a'; g.lineWidth = 1.2 * u; g.beginPath(); g.arc(cx, cy + r * .1, r * .5, .3, 2.84); g.stroke(); } const n = items.length || 1, w = W / n; items.forEach((t, i) => { const r = Math.min(w * .36, 11 * u), x = w * (i + .5), yy = H - 21 * u, end = /end|hang|decline|reject/i.test(t); g.fillStyle = end ? '#d2332a' : /answer|accept|video|call/i.test(t) ? '#2fae60' : '#51606b'; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; F(r / u * .9, 1); g.fillText(t[0] || '', x, yy); fit(t, w * .95, 5, 0); g.fillText(t, x, yy + r + 5 * u); g.textAlign = 'left'; hit[i] = [x, yy, r * 2, r * 2, r]; }); }
    else if (st === 'message') { const h = 15 * u; let yy = Math.max(y + 3 * u, H - (h + 4 * u) * items.length - 8 * u); if (wide) yy = Math.max(y, H * .55); items.forEach((t, i) => { btn(i, W * .1, yy, W * .8, h, h / 2, i ? '#51606b' : '#2f80e0', '#fff'); yy += h + 4 * u; }); }
    else { const h = Math.min(17 * u, (H - y - 4 * u) / Math.max(1, items.length)); items.forEach((t, i) => { const yy = y + i * h; if (night) rr(W * .1, yy + h * .06, W * .8, h * .88, 2 * u, s.tap === i ? '#2f80e0' : '#2b3a46'); else { g.fillStyle = '#d5e0e6'; g.fillRect(6 * u, yy + h - .4 * u, W - 12 * u, .4 * u); g.fillStyle = pal[i % 8]; g.beginPath(); g.arc(13 * u, yy + h / 2, h * .29, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; F(h / u * .32, 1); g.fillText(t[0] || '', 13 * u, yy + h / 2); g.textAlign = 'left'; } g.fillStyle = ink; const x = night ? W * .14 : 23 * u; fit(t, W * (night ? .72 : .92) - (night ? 0 : 23 * u), Math.min(7.4, h / u * .5), 0); g.fillText(t, x, yy + h / 2); hit[i] = [W / 2, yy + h / 2, W * (night ? .8 : .92), h * .9, 3 * u]; }); }
    const p = hit[s.tap]; if (p) { g.strokeStyle = '#ffcc1f'; g.lineWidth = 2.2 * u; g.beginPath(); g.roundRect(p[0] - p[2] / 2 - 1.5 * u, p[1] - p[3] / 2 - 1.5 * u, p[2] + 3 * u, p[3] + 3 * u, p[4] + 1.5 * u); g.stroke(); }
    return hit;
  }
  function screenMesh(w, h, z, big) {
    const c = document.createElement('canvas'), k = 640 / Math.max(w, h); c.width = Math.max(64, Math.round(w * k)); c.height = Math.max(64, Math.round(h * k));
    const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const m = mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }), 0, 0, z); m.userData.noEdge = m.userData.keep = true;
    m.userData.screen = s => { const hit = paintScreen(c, s, big); tex.needsUpdate = true; const p = hit[s?.tap]; return p ? [((p[0] + (p[2] > p[3] * 3 ? p[2] * .3 : 0)) / c.width - .5) * w, (.5 - (p[1] + p[3] * .22) / c.height) * h, z] : null; };
    m.userData.screen(null); return m;
  }

  // --- the parts -------------------------------------------------------------
  const B = {
    box: (w, h, d, p) => G(mesh(box(w, h, d, p.round), material(p.color, p.material))),
    board: (w, h, d, p) => G(mesh(box(w, h, d, .1), material(p.color || 'wood', p.material))),
    cylinder: (w, h, d, p) => { const m = mesh(cyl(.5, h), material(p.color, p.material)); m.scale.set(w, 1, d); return G(m); },
    cone: (w, h, d, p) => { const m = mesh(cyl(.02, h, .5), material(p.color, p.material)); m.scale.set(w, 1, d); return G(m); },
    sphere: (w, h, d, p) => { const m = mesh(new T.SphereGeometry(.5, 32, 20), material(p.color, p.material)); m.scale.set(w, h, d); return G(m); },
    ring: (w, h, d, p) => { const r = h / 2, m = mesh(new T.TorusGeometry(Math.max(.05, w / 2 - r), r, 14, 44), material(p.color, p.material)); m.rotation.x = Math.PI / 2; return G(m); },
    tube: (w, h, d, p) => { const R = w / 2, r = R * .82, m = mesh(lathe([[r, -h / 2], [R, -h / 2], [R, h / 2], [r, h / 2], [r, -h / 2]]), material(p.color, p.material)); m.material.side = T.DoubleSide; return G(m); },
    cable: (w, h, d, p) => { const pts = p.path?.length > 1 ? p.path : [[-w / 2, 0, 0], [0, -h / 2, 0], [w / 2, 0, 0]]; const m = mesh(pipe(pts, p.thick || .35), material(p.color || 'black')); m.userData.noEdge = true; return G(m); },
    screw: (w, h, d, p) => { const R = w / 2, t = Math.min(h * .14, R), r = R * .48, m = metal(p.color); const g = G(mesh(lathe([[0, h / 2], [R, h / 2], [r, h / 2 - t], [r, -h / 2 + r * 2], [0, -h / 2]], 24), m)); const n = Math.min(14, Math.round((h - t) / (r * .9))); for (let i = 1; i < n; i++) { const k = mesh(new T.TorusGeometry(r * 1.08, r * .2, 6, 18), m, 0, -h / 2 + r * 1.6 + i * (h - t - r * 2) / n); k.rotation.x = Math.PI / 2 + .12; k.userData.noEdge = true; g.add(k); } for (const a of [0, Math.PI / 2]) { const x = mesh(new T.BoxGeometry(R * 1.1, .02 + h * .004, R * .2), dark(), 0, h / 2 + .01); x.rotation.y = a; x.userData.noEdge = true; g.add(x); } return g; },
    bolt: (w, h, d, p) => { const R = w / 2, t = Math.min(h * .25, R * .9), m = metal(p.color); return G(mesh(cyl(R, t, R, 6), m, 0, h / 2 - t / 2), mesh(cyl(R * .5, h - t), m, 0, -t / 2)); },
    stud: (w, h, d, p) => { const m = metal(p.color), g = G(mesh(cyl(w * .4, h * .98, w * .4, 20), m)); for (let i = 1; i < 12; i++) { const k = mesh(new T.TorusGeometry(w * .42, w * .08, 6, 18), m, 0, -h / 2 + i * h / 12); k.rotation.x = Math.PI / 2 + .12; k.userData.noEdge = true; g.add(k); } return g; },
    dowel: (w, h, d, p) => { const r = w / 2; return G(mesh(lathe([[0, -h / 2], [r * .7, -h / 2], [r, -h / 2 + r * .4], [r, h / 2 - r * .4], [r * .7, h / 2], [0, h / 2]], 24), material(p.color || 'pine', 'wood'))); },
    camlock: (w, h, d, p) => { const m = metal(p.color); return G(mesh(cyl(w / 2, h), m), mesh(new T.BoxGeometry(w * .75, h * .1, w * .16), dark(), 0, h / 2)); },
    nail: (w, h, d, p) => { const m = metal(p.color); return G(mesh(cyl(w / 2, h * .04), m, 0, h * .48), mesh(cyl(w * .2, h * .84), m, 0, h * .04), mesh(cyl(w * .2, h * .12, .01), m, 0, -h * .44)); },
    washer: (w, h, d, p) => B.tube(w, h, d, { color: p.color || 'steel', material: 'metal' }),
    hexkey: (w, h, d, p) => { const r = Math.min(w, h) * .05 + .1; return G(mesh(pipe([[0, -h / 2, 0], [0, h / 2 - r * 5, 0], [r * 1.5, h / 2 - r * 1.5, 0], [r * 5, h / 2 - r, 0], [w, h / 2 - r, 0]].map(q => [q[0] - w / 2, q[1], 0]), r), metal('darkgrey'))); },
    screwdriver: (w, h, d, p) => G(mesh(lathe([[0, 0], [w * .3, 0], [w * .5, h * .05], [w * .42, h * .3], [w * .5, h * .42], [w * .2, h * .46], [0, h * .46]].map(q => [q[0], q[1] + h * .04]), 24), material(p.color || 'red')), mesh(cyl(w * .12, h * .5), metal(), 0, -h * .22), mesh(cyl(w * .12, h * .05, w * .04), metal(), 0, -h * .475)),
    drill: (w, h, d, p) => G(mesh(cyl(w * .3, d * .55), material(p.color || 'yellow'), 0, 0, 0), mesh(box(w * .3, h * .5, w * .4), dark(), 0, -h * .1, -w * .5), mesh(cyl(w * .16, h * .16, w * .1), metal('darkgrey'), 0, -d * .35), mesh(cyl(w * .05, h * .2), metal(), 0, -h * .42)),
    hammer: (w, h, d, p) => { const a = mesh(cyl(h * .055, w * .6), metal('darkgrey'), -w * .1, h * .44); a.rotation.z = Math.PI / 2; const c = mesh(box(w * .34, h * .05, h * .08), metal('darkgrey'), w * .33, h * .44); c.rotation.z = -.2; return G(mesh(cyl(h * .032, h * .92, h * .042), material('wood'), 0, -h * .04), a, c); },
    spanner: (w, h, d, p) => { const s = new T.Shape(); const r = w / 2, a = .55; s.absarc(0, h / 2 - r, r, Math.PI / 2 + a, Math.PI * 1.5 - .5, false); s.lineTo(-w * .2, -h / 2 + r); s.absarc(0, -h / 2 + r, r * .9, Math.PI - .5, Math.PI * 2 + .5, false); s.lineTo(w * .2, h / 2 - r * 1.8); s.absarc(0, h / 2 - r, r, -Math.PI / 2 + .5, Math.PI / 2 - a, false); s.lineTo(r * .45, h / 2 - r); s.lineTo(-r * .45, h / 2 - r); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return G(mesh(g, metal())); },
    bulb: (w, h, d, p) => { const R = w / 2, b = h * .28, pts = [[0, h / 2]]; for (let i = 1; i <= 14; i++) { const a = i / 14 * 2.5; pts.push([Math.sin(a) * R, h / 2 - R + Math.cos(a) * R]); } pts.push([R * .45, -h / 2 + b], [0, -h / 2 + b]); const gl = mesh(lathe(pts), new T.MeshStandardMaterial({ color: '#fdf8e8', roughness: .25 })); gl.userData.lamp = gl.userData.noEdge = true; const g = G(gl, mesh(cyl(R * .44, b), metal('silver'), 0, -h / 2 + b / 2), mesh(cyl(R * .2, b * .12), dark(), 0, -h / 2)); if (p.style === 'screw') for (let i = 0; i < 4; i++) { const k = mesh(new T.TorusGeometry(R * .44, R * .06, 6, 24), metal('silver'), 0, -h / 2 + b * (.25 + i * .18)); k.rotation.x = Math.PI / 2; k.userData.noEdge = true; g.add(k); } else for (const s of [-1, 1]) { const k = mesh(cyl(R * .07, R * .2), metal('silver'), s * R * .5, -h / 2 + b * .3); k.rotation.z = Math.PI / 2; g.add(k); } return g; },
    lamp: (w, h, d, p) => { const s = mesh(lathe([[w * .28, h * .5], [w * .5, 0], [w * .485, 0], [w * .265, h * .5]]), material(p.color || 'cream', 'fabric')); s.material.side = T.DoubleSide; return G(s, mesh(cyl(w * .04, h * .5), metal('brass'), 0, -h * .22), mesh(cyl(w * .26, h * .05), metal('brass'), 0, -h * .475)); },
    // A plug's pins point backwards (-Z) so it pushes into a socket on a wall behind it.
    plug: (w, h, d, p) => { const c = material(p.color || 'white'), b = d * .55, m = metal('brass'), g = G(mesh(box(w, h, b, .4), c, 0, 0, d / 2 - b / 2), mesh(cyl(w * .09, h * .3), c, 0, -h * .58, d / 2 - b / 2)); const pin = p.style === 'eu' ? [[-.2, 0], [.2, 0]] : p.style === 'us' ? [[-.17, .06], [.17, .06]] : [[0, .24, 1], [-.24, -.16], [.24, -.16]]; for (const q of pin) { const k = p.style === 'eu' ? mesh(cyl(w * .05, d * .5), m) : mesh(new T.BoxGeometry(q[2] ? w * .09 : w * .14, q[2] ? h * .18 : h * .08, d * .5), m); if (p.style === 'eu') k.rotation.x = Math.PI / 2; k.position.set(q[0] * w, q[1] * h, -d * .25); g.add(k); } return g; },
    socket: (w, h, d, p) => { const g = G(mesh(box(w, h, d, .3), material(p.color || 'white'))), n = w > h * 1.4 ? 2 : 1, z = d / 2 + .02; for (let i = 0; i < n; i++) { const x = n > 1 ? (i - .5) * w * .5 : 0, u = h * .6; for (const q of p.style === 'eu' ? [[-.2, 0, .1, .1], [.2, 0, .1, .1]] : p.style === 'us' ? [[-.17, .06, .06, .2], [.17, .06, .06, .2]] : [[0, .2, .1, .2], [-.24, -.2, .16, .09], [.24, -.2, .16, .09]]) g.add(mesh(new T.BoxGeometry(q[2] * u, q[3] * u, .04), dark(), x + q[0] * u, q[1] * u - h * .06, z)); if (p.style !== 'eu' && p.style !== 'us') g.add(mesh(box(u * .18, u * .3, .5), material('white'), x + (n > 1 ? (i ? 1 : -1) * w * .13 : w * .3), h * .3, z)); } return g; },
    switch: (w, h, d, p) => { const r = mesh(box(w * .34, h * .46, d * .6), material('white'), 0, 0, d * .5); r.rotation.x = .14; return G(mesh(box(w, h, d, .3), material(p.color || 'white')), r); },
    button: (w, h, d, p) => { const b = mesh(cyl(Math.min(w, h) * .36, d * .7), material(p.color || 'red'), 0, 0, d * .35); b.rotation.x = Math.PI / 2; return G(mesh(box(w, h, d * .5), material('grey'), 0, 0, -d * .25), b); },
    phone: (w, h, d, p) => { const s = screenMesh(w * .92, h * .95, d / 2 + .03); return G(mesh(box(w, h, d, .35), material(p.color || 'black')), s); },
    tablet: (w, h, d, p) => { const s = screenMesh(w * .93, h * .93, d / 2 + .03); return G(mesh(box(w, h, d, .4), material(p.color || 'black')), s); },
    tv: (w, h, d, p) => { const H = h * .92, y = h * .04, s = screenMesh(w * .96, H * .93, d * .15 + .05); s.position.y = y; const g = G(mesh(box(w, H, d * .3), material(p.color || 'black'), 0, y), s); for (const x of [-1, 1]) g.add(mesh(box(w * .03, h * .1, d), material('black'), x * w * .33, -h * .45)); return g; },
    laptop: (w, h, d, p) => { const t = 1.2, lid = new T.Group(), s = screenMesh(w * .93, h * .9, .35); lid.add(mesh(box(w, h, .6), material(p.color || 'silver')), s); lid.position.set(0, 0, -d / 2 + .5); const k = mesh(new T.BoxGeometry(w * .86, .1, d * .42), dark(), 0, -h / 2 + t + .02, -d * .1); return G(mesh(box(w, t, d), material(p.color || 'silver'), 0, -h / 2 + t / 2), k, mesh(new T.BoxGeometry(w * .3, .1, d * .26), material('grey'), 0, -h / 2 + t + .02, d * .28), lid); },
    // Buttons named in `buttons` are drawn top to bottom; the first named "power" is red.
    remote: (w, h, d, p) => { const g = G(mesh(box(w, h, d, .5), material(p.color || 'black'))), L = (p.buttons || ['Power', 'Source', 'OK', 'Volume', 'Home']).slice(0, 8), n = L.length; g.userData.spots = {}; L.forEach((t, i) => { const y = h * .42 - i * h * .84 / Math.max(1, n - 1 || 1), R = Math.min(w * .3, h * .36 / n * 1.1); const b = mesh(cyl(R, d * .3), material(/power|off/i.test(t) ? 'red' : /ok|select/i.test(t) ? 'white' : 'grey'), 0, y, d * .55); b.rotation.x = Math.PI / 2; g.add(b); const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = /power|off/i.test(t) ? '#fff' : '#10202c'; x.textAlign = 'center'; x.textBaseline = 'middle'; let f = 76; do x.font = `700 ${f -= 3}px Rubik, sans-serif`; while (x.measureText(t).width > 236); x.fillText(t, 128, 64); const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const l = mesh(new T.PlaneGeometry(R * 1.8, R * .9), new T.MeshBasicMaterial({ map: tx, transparent: true }), 0, y, d * .7 + .03); l.userData.noEdge = l.userData.keep = true; g.add(l); g.userData.spots[t.toLowerCase()] = [0, y, d * .7]; }); return g; },
    router: (w, h, d, p) => { const g = G(mesh(box(w, h, d, .6), material(p.color || 'white'))); for (let i = 0; i < 4; i++) { const l = mesh(new T.SphereGeometry(h * .06, 12, 8), new T.MeshStandardMaterial({ color: '#7d8a90' }), (i - 1.5) * w * .12, 0, d / 2); l.userData.lamp = 'green'; l.userData.noEdge = true; g.add(l); } for (const s of [-1, 1]) g.add(mesh(cyl(w * .018, h * 1.6), dark(), s * w * .42, h * .9, -d * .4)); return g; },
    light: (w, h, d, p) => { const m = mesh(new T.SphereGeometry(.5, 16, 12), new T.MeshStandardMaterial({ color: '#7d8a90' })); m.scale.set(w, h, d); m.userData.lamp = 'green'; m.userData.noEdge = true; return G(m); },
    // Printer body: slot at the front, control panel with a small screen at top right. Lid, paper and ink are separate parts.
    printer: (w, h, d, p) => { const c = p.color || 'darkgrey', s = screenMesh(w * .2, h * .3, d / 2 + .12, 2.1); s.position.x = w * .3; s.position.y = h * .24; const g = G(mesh(box(w, h, d, .9), material(c)), mesh(new T.BoxGeometry(w * .56, h * .2, .3), dark(), -w * .1, -h * .22, d / 2), mesh(box(w * .5, h * .05, d * .3), dark(), -w * .1, -h * .36, d * .6), s); const l = mesh(new T.SphereGeometry(h * .035, 14, 10), new T.MeshStandardMaterial({ color: '#7d8a90' }), w * .42, -h * .05, d / 2); l.userData.lamp = 'green'; l.userData.noEdge = true; const b = mesh(cyl(h * .07, .5), material('white'), w * .33, -h * .05, d / 2); b.rotation.x = Math.PI / 2; g.add(l, b); g.userData.spots = { power: [w * .33, -h * .05, d / 2 + .3], screen: [w * .3, h * .24, d / 2] }; return g; },
    // Ink cartridge: label on the front, contacts at the back.
    cartridge: (w, h, d, p) => G(mesh(box(w, h, d, .2), dark()), mesh(new T.BoxGeometry(w * .8, h * .5, .1), material(p.color || 'blue'), 0, h * .1, d / 2 + .02), mesh(new T.BoxGeometry(w * .6, h * .3, .1), metal('brass'), 0, 0, -d / 2)),
    battery: (w, h, d, p) => G(mesh(cyl(w / 2, h * .62), material('black'), 0, -h * .165), mesh(cyl(w / 2, h * .32), material(p.color || 'copper', 'metal'), 0, h * .305), mesh(cyl(w * .16, h * .05), metal(), 0, h * .485)),
    bottle: (w, h, d, p) => { const r = w / 2; return G(mesh(lathe([[0, -h / 2], [r, -h / 2], [r, h * .15], [r * .38, h * .33], [r * .38, h * .4], [0, h * .4]]), material(p.color || 'blue')), mesh(cyl(r * .45, h * .11), material('white'), 0, h * .445)); },
    mug: (w, h, d, p) => { const r = w * .4, m = material(p.color || 'white'); m.side = T.DoubleSide; const k = mesh(new T.TorusGeometry(h * .26, h * .06, 10, 24, Math.PI), m, r * .95 - w * .1, 0); k.rotation.z = -Math.PI / 2; return G(mesh(lathe([[0, -h / 2], [r, -h / 2], [r, h / 2], [r * .9, h / 2], [r * .9, -h * .42], [0, -h * .42]]).translate(-w * .1, 0, 0), m), k); },
    bucket: (w, h, d, p) => { const r = w / 2, m = material(p.color || 'red'); m.side = T.DoubleSide; const k = mesh(new T.TorusGeometry(r * .97, h * .015 + .1, 8, 32, Math.PI), metal(), 0, h / 2); k.rotation.x = 1.2; return G(mesh(lathe([[0, -h / 2], [r * .75, -h / 2], [r, h / 2], [r * .95, h / 2], [r * .7, -h * .46], [0, -h * .46]]), m), k); },
    kettle: (w, h, d, p) => { const r = w * .36, m = metal(p.color || 'silver'), k = mesh(pipe([[r * .7, h * .36, 0], [w * .46, h * .3, 0], [w * .48, -h * .1, 0], [r * .95, -h * .3, 0]], w * .035), dark()); const s = mesh(cyl(w * .03, h * .3, w * .07), m, -r * 1.12, h * .22); s.rotation.z = .7; return G(mesh(lathe([[0, -h / 2], [r, -h / 2], [r * .75, h * .42], [0, h * .44]]), m), k, s, mesh(new T.SphereGeometry(w * .05, 16, 10), dark(), 0, h * .46)); },
    // Wall/worktop tap: spout comes forward (+Z), levers on top.
    tap: (w, h, d, p) => { const m = metal(p.color || 'silver'), r = Math.min(w, d) * .09, l = mesh(box(w * .8, r * .9, r * 1.4), m, 0, h * .44, -d * .32); return G(mesh(pipe([[0, -h / 2, -d * .32], [0, h * .1, -d * .32], [0, h * .32, -d * .12], [0, h * .3, d * .25], [0, h * .1, d * .4]], r), m), l, mesh(cyl(r, h * .5), m, 0, h * .2, -d * .32), mesh(cyl(r * 1.9, h * .08), m, 0, -h * .46, -d * .32)); },
    basin: (w, h, d, p) => { const m = material(p.color || 'white'); m.side = T.DoubleSide; const s = new T.Shape(); s.moveTo(-w / 2, -d / 2); s.lineTo(w / 2, -d / 2); s.lineTo(w / 2, d / 2); s.lineTo(-w / 2, d / 2); const o = new T.Path(); o.absellipse(0, 0, w * .4, d * .36, 0, Math.PI * 2, true); s.holes.push(o); const rim = new T.ExtrudeGeometry(s, { depth: h * .15, bevelEnabled: false }); rim.rotateX(-Math.PI / 2); rim.translate(0, h * .35, 0); const bowl = mesh(lathe([[.045, -.5], [.25, -.44], [.42, -.1], [.5, .42]]), m); bowl.scale.set(w * .8, h, d * .72); return G(mesh(rim, m), bowl, mesh(cyl(w * .045, h * .06), metal('silver'), 0, -h * .47)); },
    // The U bend under a sink: inlet at top left, outlet at right going back.
    trap: (w, h, d, p) => { const c = material(p.color || 'white'), r = Math.min(w, h) * .1, x = w * .32; const g = G(mesh(pipe([[-x, h * .5, 0], [-x, -h * .15, 0], [-x * .7, -h * .36, 0], [0, -h * .42, 0], [x * .7, -h * .36, 0], [x, -h * .15, 0], [x, h * .3, 0]], r, 70), c)); for (const [a, b] of [[-x, h * .42], [x, h * .24]]) { const n = mesh(cyl(r * 1.55, h * .13, r * 1.55, 12), material('grey'), a, b); g.add(n); } return g; },
    plunger: (w, h, d, p) => { const m = material(p.color || 'red', 'rubber'); m.side = T.DoubleSide; return G(mesh(cyl(w * .09, h * .75), material('wood'), 0, h * .125), mesh(lathe([[w * .1, -h * .22], [w * .34, -h * .3], [w * .5, -h * .5]]), m)); },
    machine: (w, h, d, p) => { const g = G(mesh(box(w, h, d, .8), material(p.color || 'white'))), R = Math.min(w, h) * .3; const r = mesh(new T.TorusGeometry(R, R * .13, 14, 48), metal('silver'), 0, -h * .06, d / 2); const gl = mesh(new T.SphereGeometry(R * .9, 32, 16, 0, 7, 0, .9), material('#5d7785', 'glass'), 0, -h * .06, d / 2 - R * .5); gl.rotation.x = Math.PI / 2; const k = mesh(cyl(h * .045, 2.4), metal('silver'), w * .12, h * .41, d / 2 + .8); k.rotation.x = Math.PI / 2; g.add(r, gl, k, mesh(box(w * .3, h * .1, .5), material('#e4eaed'), -w * .3, h * .41, d / 2), mesh(box(w * .2, h * .05, .4), dark(), w * .33, h * .41, d / 2)); return g; },
    chair: (w, h, d, p) => { const m = () => material(p.color || 'wood'), t = w * .08, sy = -h * .06, g = G(mesh(box(w, t, d), m(), 0, sy), mesh(box(w, h * .3, t), m(), 0, h * .35, -d / 2 + t / 2)); for (const x of [-1, 1]) { g.add(mesh(box(t, h * .44, t), m(), x * (w - t) / 2, -h * .28, (d - t) / 2), mesh(box(t, h, t), m(), x * (w - t) / 2, 0, -(d - t) / 2)); } return g; },
    person: (w, h, d, p) => { const c = material(p.color || 'blue', 'fabric'), s = material('skin'), g = G(mesh(new T.SphereGeometry(h * .07, 24, 16), s, 0, h * .43), mesh(new T.CapsuleGeometry(w * .28, h * .22, 6, 20), c, 0, h * .16)); for (const x of [-1, 1]) g.add(mesh(new T.CapsuleGeometry(w * .1, h * .36, 4, 12), material('navy', 'fabric'), x * w * .16, -h * .25), mesh(new T.CapsuleGeometry(w * .075, h * .28, 4, 12), c, x * w * .42, h * .12)); return g; },
    cloth: (w, h, d, p) => { const g = new T.PlaneGeometry(w, d, 18, 18); g.rotateX(-Math.PI / 2); const a = g.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, Math.sin(a.getX(i) / w * 9) * Math.cos(a.getZ(i) / d * 7) * h * .4); g.computeVertexNormals(); const m = mesh(g, material(p.color || 'yellow', 'fabric')); m.material.side = T.DoubleSide; m.userData.noEdge = true; return G(m); },
    key: (w, h, d, p) => { const m = metal(p.color || 'brass'), k = mesh(new T.TorusGeometry(w * .36, w * .12, 10, 28), m, 0, h * .5 - w * .48); return G(k, mesh(box(w * .2, h - w * .9, d), m, 0, -w * .45), mesh(box(w * .3, h * .07, d), m, w * .2, -h * .42), mesh(box(w * .24, h * .06, d), m, w * .18, -h * .28)); },
  };
  B.pipe = B.tube; B.led = B.button;
  SM.SHAPES = Object.keys(B).concat('custom');

  // part.size is the whole part; a "custom" part is made of bits, each with its own shape, size, at, rot.
  SM.build = part => {
    let g;
    const one = p => { const s = (p.size || [10, 10, 10]).map(v => Math.max(.05, Math.abs(v))); return (B[p.shape] || B.box)(s[0], s[1], s[2], p); };
    if (part.shape === 'custom' && part.bits?.length) { g = new T.Group(); for (const b of part.bits) { const m = one({ color: part.color, material: part.material, ...b }); m.position.set(...(b.at || [0, 0, 0])); m.rotation.set(...(b.rot || [0, 0, 0]).map(v => v * Math.PI / 180)); g.add(m); } }
    else g = one(part);
    const mats = [], lamps = []; let screen = null;
    g.traverse(m => {
      if (!m.isMesh) return; m.castShadow = m.receiveShadow = !m.userData.keep;
      if (m.userData.screen) { screen = m; }
      if (m.userData.lamp) lamps.push(m);
      if (!m.userData.keep) mats.push({ m: m.material, color: m.material.color.clone(), opacity: m.material.opacity, glass: m.material.transparent });
      else mats.push({ m: m.material, keep: true, opacity: 1, glass: m.material.transparent });
      if (!m.userData.noEdge) { const e = new T.LineSegments(new T.EdgesGeometry(m.geometry, 32), new T.LineBasicMaterial({ color: '#0c1a24', transparent: true, opacity: .5 })); e.userData.edge = true; m.add(e); mats.push({ m: e.material, edge: true, opacity: .5, glass: true }); }
    });
    const bb = new T.Box3(); g.updateMatrixWorld(true); bb.setFromObject(g);
    return { obj: g, mats, lamps, screen, box: bb, spots: g.children.length ? g.userData.spots : null };
  };
})();
