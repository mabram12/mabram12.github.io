// Prism Path: bend a laser with mirrors to light every crystal.
// Levels are generated from a seed by walking a beam and dropping mirrors along it, so every level is solvable.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const store = { get: (k, d) => { try { const v = localStorage.getItem('prism.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('prism.' + k, JSON.stringify(v)); } catch {} } };

// ---------- seeded RNG ----------
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h | 0; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// ---------- level generation ----------
const K = (x, y) => x + ',' + y;
function params(L) {
  const n = Math.min(9, 5 + Math.floor((L - 1) / 8));
  return { n, mirrors: Math.min(10, 1 + Math.floor((L + 1) / 3)), crystals: Math.min(5, 1 + Math.floor(L / 4)),
    walls: Math.min(Math.floor(n * n / 5), 1 + Math.floor(L / 3)), fixed: L >= 25 ? 2 : L >= 10 ? 1 : 0 };
}
function generate(seed, P) {
  const rnd = mulberry(seed), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const { n } = P;
  const inB = (x, y) => x >= 0 && y >= 0 && x < n && y < n;
  for (let attempt = 0; attempt < 2000; attempt++) {
    const side = ri(0, 3), idx = ri(0, n - 1);
    const em = [[idx, -1, 0, 1], [n, idx, -1, 0], [idx, n, 0, -1], [-1, idx, 1, 0]][side];
    let [x, y, dx, dy] = em;
    const mirrors = new Map(), pass = new Set();
    let turns = 0, ok = true, end = null;
    while (true) {
      // how far can we go before leaving the grid or hitting a mirror
      const run = [];
      let cx = x, cy = y;
      while (true) { cx += dx; cy += dy; if (!inB(cx, cy) || mirrors.has(K(cx, cy))) break; run.push([cx, cy]); }
      if (!run.length) { ok = false; break; }
      if (turns < P.mirrors) {
        const choices = run.map((c, i) => i).filter(i => !pass.has(K(...run[i])));
        if (!choices.length) { ok = false; break; }
        const i = choices[ri(0, choices.length - 1)];
        for (let j = 0; j < i; j++) pass.add(K(...run[j]));
        const [mx, my] = run[i];
        const opts = dx ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]];
        const [ndx, ndy] = opts[ri(0, 1)];
        mirrors.set(K(mx, my), (ndx === -dy && ndy === -dx) ? '/' : '\\');
        x = mx; y = my; dx = ndx; dy = ndy; turns++;
      } else {
        const i = ri(0, run.length - 1);
        for (let j = 0; j <= i; j++) pass.add(K(...run[j]));
        end = K(...run[i]); break;
      }
    }
    if (!ok) continue;
    for (const m of mirrors.keys()) if (pass.has(m)) { ok = false; }
    if (!ok) continue;
    const passArr = [...pass].filter(c => c !== end);
    if (passArr.length < P.crystals - 1) continue;
    const crystals = new Set([end]);
    while (crystals.size < P.crystals) crystals.add(passArr[ri(0, passArr.length - 1)]);
    const free = [];
    for (let yy = 0; yy < n; yy++) for (let xx = 0; xx < n; xx++) { const k = K(xx, yy); if (!pass.has(k) && !mirrors.has(k)) free.push(k); }
    const walls = new Set();
    // Prefer a wall right in front of the emitter's straight line when it would otherwise be trivial.
    for (let w = 0; w < P.walls && free.length; w++) walls.add(free.splice(ri(0, free.length - 1), 1)[0]);
    const solKeys = [...mirrors.keys()];
    const fixed = new Map();
    for (let f = 0; f < P.fixed && f < solKeys.length - 1; f++) { const k = solKeys.splice(ri(0, solKeys.length - 1), 1)[0]; fixed.set(k, mirrors.get(k)); }
    const lvl = { n, emitter: em, crystals, walls, fixed, solution: mirrors, inv: mirrors.size - fixed.size };
    if (lvl.inv < 1) continue;
    const sol = trace(lvl, mirrors); if (sol.lit.size !== crystals.size) continue;
    const bare = trace(lvl, fixed); if (bare.lit.size === crystals.size) continue;
    return lvl;
  }
  throw new Error('generation failed');
}
function trace(lvl, mirrors) {
  let [x, y, dx, dy] = lvl.emitter;
  const pts = [[x, y]], lit = new Set(), n = lvl.n;
  for (let s = 0; s < 500; s++) {
    x += dx; y += dy;
    if (x < 0 || y < 0 || x >= n || y >= n) { pts.push([x - dx * 0.5, y - dy * 0.5]); break; }
    const k = K(x, y);
    if (lvl.walls.has(k)) { pts.push([x - dx * 0.5, y - dy * 0.5]); break; }
    if (lvl.crystals.has(k)) lit.add(k);
    const m = mirrors.get(k);
    if (m) { pts.push([x, y]); if (m === '/') [dx, dy] = [-dy, -dx]; else [dx, dy] = [dy, dx]; }
  }
  return { pts, lit };
}

// ---------- state ----------
let G = null; // { mode, L, lvl, placed: Map, hist: [], hinted: Set, t0, hintsUsed, solved }
const prog = { level: store.get('level', 1), solved: store.get('solved', 0), hints: store.get('hints', 3), daily: store.get('daily', {}) };
const saveProg = () => { store.set('level', prog.level); store.set('solved', prog.solved); store.set('hints', prog.hints); store.set('daily', prog.daily); };

function start(mode, L) {
  const lvl = mode === 'daily' ? generate(hashStr('prism-daily-' + today()), params(22)) : generate(hashStr('prism-level-' + L), params(L));
  G = { mode, L, lvl, placed: new Map(), hist: [], hinted: new Map(), t0: Date.now(), hintsUsed: 0, solved: false };
  showOv(null); layout(); update();
}
const allMirrors = () => { const m = new Map(G.lvl.fixed); for (const [k, v] of G.hinted) m.set(k, v); for (const [k, v] of G.placed) m.set(k, v); return m; };
const invLeft = () => G.lvl.inv - G.placed.size - G.hinted.size;

function tapCell(x, y) {
  if (!G || G.solved) return;
  const k = K(x, y), L = G.lvl;
  if (L.walls.has(k) || L.crystals.has(k) || L.fixed.has(k) || G.hinted.has(k)) { flash = { k, t: performance.now() }; return; }
  const cur = G.placed.get(k);
  G.hist.push(new Map(G.placed));
  if (!cur) { if (invLeft() <= 0) { G.hist.pop(); tipOverride = 'No mirrors left. Tap a mirror to flip or remove it.'; return update(); } G.placed.set(k, '/'); }
  else if (cur === '/') G.placed.set(k, '\\');
  else G.placed.delete(k);
  if (navigator.vibrate) navigator.vibrate(6);
  update();
}
function undo() { if (!G || G.solved || !G.hist.length) return; G.placed = G.hist.pop(); update(); }
function reset() { if (!G || G.solved || !G.placed.size) return; G.hist.push(new Map(G.placed)); G.placed.clear(); update(); }
function hint() {
  if (!G || G.solved) return;
  if (prog.hints <= 0) { tipOverride = 'No hints left. You earn one every 5 levels.'; return update(); }
  const cands = [...G.lvl.solution].filter(([k, v]) => !G.lvl.fixed.has(k) && !G.hinted.has(k) && G.placed.get(k) !== v);
  if (!cands.length) { tipOverride = 'Your mirrors that are placed are right, keep going!'; return update(); }
  const [k, v] = cands[0];
  G.placed.delete(k);
  if (invLeft() <= 0) { // free up a wrong mirror
    const wrong = [...G.placed.keys()].find(p => G.lvl.solution.get(p) !== G.placed.get(p));
    if (wrong) G.placed.delete(wrong);
  }
  G.hinted.set(k, v); G.hintsUsed++; prog.hints--; saveProg(); G.hist = [];
  update();
}

let tipOverride = '';
function update() {
  const r = trace(G.lvl, allMirrors());
  G.beam = r.pts; G.lit = r.lit;
  const total = G.lvl.crystals.size;
  $('title').innerHTML = (G.mode === 'daily' ? 'Daily prism' : `Level ${G.L}`) + `<small>${G.mode === 'daily' ? today() : `${G.lvl.n}×${G.lvl.n}`}</small>`;
  const left = invLeft();
  $('inv').textContent = `🪞 ${left} mirror${left === 1 ? '' : 's'} left · 💎 ${r.lit.size}/${total}`;
  $('tip').textContent = tipOverride || (G.mode === 'level' && G.L === 1 ? 'Tap a tile to drop a mirror. Tap it again to flip it.' : G.L === 10 && G.mode === 'level' ? 'Gold mirrors are fixed in place.' : '');
  tipOverride = '';
  $('hintBtn').textContent = `💡${prog.hints}`;
  $('undoBtn').disabled = !G.hist.length; $('resetBtn').disabled = !G.placed.size;
  if (r.lit.size === total && !G.solved) win();
}
function win() {
  G.solved = true; G.winT = performance.now();
  const secs = Math.round((Date.now() - G.t0) / 1000);
  G.secs = secs;
  if (G.mode === 'level') {
    if (G.L >= prog.level) { prog.level = G.L + 1; prog.solved++; if (prog.solved % 5 === 0) prog.hints++; }
  } else if (!prog.daily[today()]) prog.daily[today()] = { secs, hints: G.hintsUsed };
  saveProg();
  setTimeout(() => {
    $('winT').textContent = G.mode === 'daily' ? 'Daily prism solved!' : `Level ${G.L} solved!`;
    $('winS').textContent = `${fmt(secs)}${G.hintsUsed ? ` · ${G.hintsUsed} hint${G.hintsUsed > 1 ? 's' : ''}` : ' · no hints'}` + (G.mode === 'level' && prog.solved % 5 === 0 && G.L + 1 === prog.level ? ' · +1 💡 earned' : '');
    $('nextBtn').textContent = G.mode === 'daily' ? 'Play levels' : 'Next level';
    showOv('win');
  }, 900);
}
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function shareText() {
  const what = G.mode === 'daily' ? `Daily ${today()}` : `Level ${G.L}`;
  return `Prism Path ${what} 💎 ${fmt(G.secs)}${G.hintsUsed ? ' 💡'.repeat(G.hintsUsed) : ''}\nhttps://mabram12.github.io/prismpath/`;
}

// ---------- canvas ----------
const cv = $('cv'), ctx = cv.getContext('2d');
let cs = 40, ox = 0, oy = 0, flash = null;
function layout() {
  if (!G) return;
  const st = $('stage'), w = st.clientWidth, h = st.clientHeight, dpr = devicePixelRatio || 1;
  const cells = G.lvl.n + 2;
  cs = Math.floor(Math.min(w, h, 520) / cells);
  const size = cs * cells;
  cv.width = size * dpr; cv.height = size * dpr; cv.style.width = size + 'px'; cv.style.height = size + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ox = cs; oy = cs;
}
addEventListener('resize', layout);
const cx = x => ox + (x + 0.5) * cs, cy = y => oy + (y + 0.5) * cs;
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function draw(now) {
  requestAnimationFrame(draw);
  if (!G) return;
  const L = G.lvl, n = L.n, size = cs * (n + 2);
  ctx.clearRect(0, 0, size, size);
  rr(ox - 6, oy - 6, n * cs + 12, n * cs + 12, 14); ctx.fillStyle = '#0d1530'; ctx.fill();
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = K(x, y);
    rr(ox + x * cs + 2, oy + y * cs + 2, cs - 4, cs - 4, 7);
    if (L.walls.has(k)) { ctx.fillStyle = '#2b3557'; ctx.fill(); ctx.fillStyle = '#3a4670'; rr(ox + x * cs + 5, oy + y * cs + 5, cs - 10, cs * 0.35, 5); ctx.fill(); }
    else { ctx.fillStyle = flash && flash.k === k && now - flash.t < 250 ? '#2a3a6a' : '#141e3d'; ctx.fill(); }
  }
  // beam
  const pulse = 0.75 + 0.25 * Math.sin(now / 180);
  const pts = G.beam.map(([x, y]) => [cx(x), cy(y)]);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.save(); ctx.shadowColor = '#ff4d6d'; ctx.shadowBlur = cs * 0.5;
  ctx.strokeStyle = `rgba(255,77,109,${0.85 * pulse})`; ctx.lineWidth = cs * 0.16;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#fff2f4'; ctx.lineWidth = cs * 0.05;
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  // emitter
  const [ex, ey, edx, edy] = L.emitter;
  ctx.save(); ctx.translate(cx(ex), cy(ey)); ctx.rotate(Math.atan2(edy, edx));
  ctx.fillStyle = '#3a1020'; ctx.strokeStyle = '#ff4d6d'; ctx.lineWidth = 3;
  rr(-cs * 0.32, -cs * 0.28, cs * 0.6, cs * 0.56, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff4d6d'; ctx.beginPath(); ctx.moveTo(cs * 0.36, 0); ctx.lineTo(cs * 0.12, -cs * 0.16); ctx.lineTo(cs * 0.12, cs * 0.16); ctx.fill();
  ctx.restore();
  // crystals
  for (const k of L.crystals) {
    const [x, y] = k.split(',').map(Number), lit = G.lit.has(k), r = cs * 0.3 * (lit && G.solved ? 1 + 0.12 * Math.sin((now - G.winT) / 90) : 1);
    ctx.save(); ctx.translate(cx(x), cy(y));
    if (lit) { ctx.shadowColor = '#5ee7ff'; ctx.shadowBlur = cs * 0.6; }
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.8, 0); ctx.lineTo(0, r); ctx.lineTo(-r * 0.8, 0); ctx.closePath();
    ctx.fillStyle = lit ? '#bff6ff' : 'rgba(94,231,255,.12)'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = lit ? '#5ee7ff' : 'rgba(94,231,255,.55)'; ctx.stroke();
    ctx.restore();
  }
  // mirrors
  const drawMirror = (k, t, kind) => {
    const [x, y] = k.split(',').map(Number), h = cs * 0.36;
    ctx.save(); ctx.translate(cx(x), cy(y));
    ctx.strokeStyle = kind === 'fixed' ? '#ffcf5a' : kind === 'hint' ? '#b48bff' : '#e6eeff'; ctx.lineWidth = cs * 0.11;
    ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = cs * 0.15;
    ctx.beginPath(); if (t === '/') { ctx.moveTo(-h, h); ctx.lineTo(h, -h); } else { ctx.moveTo(-h, -h); ctx.lineTo(h, h); } ctx.stroke();
    if (kind !== 'player') { ctx.shadowBlur = 0; ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(cs * 0.3, cs * 0.3 * (t === '/' ? 1 : -1), cs * 0.06, 0, 7); ctx.fill(); }
    ctx.restore();
  };
  for (const [k, t] of L.fixed) drawMirror(k, t, 'fixed');
  for (const [k, t] of G.hinted) drawMirror(k, t, 'hint');
  for (const [k, t] of G.placed) drawMirror(k, t, 'player');
}
requestAnimationFrame(draw);
cv.addEventListener('pointerdown', e => {
  const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - ox) / cs), y = Math.floor((e.clientY - r.top - oy) / cs);
  if (G && x >= 0 && y >= 0 && x < G.lvl.n && y < G.lvl.n) tapCell(x, y);
});

// ---------- menus ----------
function showOv(id) { for (const o of document.querySelectorAll('.ov')) o.classList.toggle('show', o.id === id); }
function home() {
  const d = prog.daily[today()];
  $('playBtn').textContent = prog.level > 1 ? `Continue · Level ${prog.level}` : 'Play';
  $('dailyBtn').textContent = d ? `Daily prism ✓ ${fmt(d.secs)}` : 'Daily prism';
  $('homeStats').textContent = prog.solved ? `${prog.solved} levels solved · 💡 ${prog.hints} hints` : 'Levels go on forever and get bigger as you climb.';
  showOv('home');
}
function levels() {
  const g = $('lvGrid'); g.innerHTML = '';
  const top = Math.max(prog.level, 1), from = Math.max(1, top - 49);
  for (let L = from; L <= top; L++) {
    const b = document.createElement('button'); b.textContent = L; b.style.padding = '14px 0';
    if (L === top) b.className = 'go';
    b.onclick = () => start('level', L); g.appendChild(b);
  }
  showOv('levels');
}
$('playBtn').onclick = () => start('level', prog.level);
$('dailyBtn').onclick = () => start('daily', 0);
$('pickBtn').onclick = levels;
$('lvBack').onclick = home;
$('menuBtn').onclick = home;
$('undoBtn').onclick = undo;
$('resetBtn').onclick = reset;
$('hintBtn').onclick = hint;
$('nextBtn').onclick = () => start('level', G.mode === 'daily' ? prog.level : G.L + 1);
$('winHome').onclick = home;
$('shareBtn').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(shareText()); $('shareBtn').textContent = 'Copied!'; setTimeout(() => ($('shareBtn').textContent = 'Copy result'), 1200); };
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === 'z') undo(); });

window.__prism = { generate, params, trace, hashStr, get G() { return G; } };
home();
})();
