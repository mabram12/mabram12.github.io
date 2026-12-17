// Fusefall: drop tiles into columns; matching neighbours fuse and double.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const store = { get: (k, d) => { try { const v = localStorage.getItem('fusefall.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('fusefall.' + k, JSON.stringify(v)); } catch {} } };
const COLS = 5, ROWS = 7;
const meta = { best: store.get('best', 0), topTile: store.get('topTile', 2), games: store.get('games', 0) };
let S = null, uid = 1, busy = false, smashMode = false, history = null;

const lg = v => Math.round(Math.log2(v));
function tileColor(v) { const k = lg(v); const hues = [0, 40, 25, 10, 345, 320, 280, 250, 210, 180, 150, 120, 90, 55, 0, 300]; const h = hues[k % hues.length]; return [`hsl(${h} 85% ${k > 10 ? 55 : 62}%)`, `hsl(${h} 70% ${k > 10 ? 35 : 42}%)`]; }
const fmt = v => v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'K' : String(v);

function nextValue() {
  const cap = Math.max(8, Math.min(256, (S ? S.max : 2) / 4));
  const opts = []; for (let v = 2; v <= cap; v *= 2) opts.push(v);
  const w = opts.map((_, i) => Math.pow(0.62, i)), tot = w.reduce((a, b) => a + b, 0);
  let r = Math.random() * tot; for (let i = 0; i < opts.length; i++) { r -= w[i]; if (r <= 0) return opts[i]; }
  return 2;
}
function newGame(preview) {
  S = { cols: Array.from({ length: COLS }, () => []), score: 0, max: 2, next: [], smash: 1, undo: 1, over: false, drops: 0 };
  S.next = [nextValue(), nextValue()];
  history = null; smashMode = false; if (preview === true) { render(); return; } save(); render(); show(null);
}
function save() { if (S && !S.over) store.set('game', { S, uid }); else store.set('game', null); }
const snapshot = () => JSON.stringify(S);

// ---------- core ----------
const sleep = ms => new Promise(r => setTimeout(r, ms));
function locate(id) { for (let c = 0; c < COLS; c++) { const r = S.cols[c].findIndex(t => t.id === id); if (r >= 0) return [c, r]; } return null; }
const at = (c, r) => (c >= 0 && c < COLS && r >= 0 ? S.cols[c][r] : undefined);
function canDrop(c, v) { const col = S.cols[c]; return col.length < ROWS || col[col.length - 1].v === v; }

async function drop(c) {
  if (busy || S.over) return;
  const v = S.next[0];
  if (!canDrop(c, v)) { shakeCol = { c, t: performance.now() }; if (navigator.vibrate) navigator.vibrate(30); return; }
  busy = true;
  history = snapshot();
  S.next.shift(); S.next.push(nextValue()); S.drops++;
  const col = S.cols[c];
  let start;
  if (col.length >= ROWS) { const top = col[col.length - 1]; top.v *= 2; top.pop = 1; S.score += top.v; start = [top.id]; floats.push({ c, r: col.length - 1, text: '+' + fmt(top.v), t: performance.now() }); }
  else { const t = { id: uid++, v, y: ROWS + 0.6, pop: 0 }; col.push(t); start = [t.id]; }
  if (navigator.vibrate) navigator.vibrate(6);
  render();
  await sleep(150);
  await resolve(start);
  S.max = Math.max(S.max, ...S.cols.flat().map(t => t.v));
  if (S.max > meta.topTile) { meta.topTile = S.max; store.set('topTile', meta.topTile); }
  // rewards for big tiles
  if (S.max >= 128 && !(S.rewarded || []).includes(S.max)) { S.rewarded = [...(S.rewarded || []), S.max]; S.smash++; if (S.max >= 1024) S.undo++; toast(`${fmt(S.max)} tile! +1 🔨${S.max >= 1024 ? ' +1 ↶' : ''}`); }
  if (S.score > meta.best) { meta.best = S.score; store.set('best', meta.best); }
  if (!S.cols.some((_, k) => canDrop(k, S.next[0]))) {
    if (S.smash > 0 || S.undo > 0) toast(S.smash ? 'Stuck! Smash a tile to make room.' : 'Stuck! Undo your last drop.');
    else gameOver();
  }
  busy = false; save(); render();
}
async function resolve(ids) {
  let queue = [...ids], combo = 0;
  while (queue.length) {
    const id = queue.shift(), pos = locate(id);
    if (!pos) continue;
    const [c, r] = pos, t = S.cols[c][r];
    const nb = [[c - 1, r], [c + 1, r], [c, r - 1], [c, r + 1]].filter(([x, y]) => { const n = at(x, y); return n && n.v === t.v; });
    if (!nb.length) continue;
    combo++;
    const moved = new Set();
    // remove neighbours (higher rows first so indices stay valid), remember tiles above them which will fall
    nb.sort((a, b) => b[1] - a[1]);
    for (const [x, y] of nb) { for (let k = y + 1; k < S.cols[x].length; k++) moved.add(S.cols[x][k].id); S.cols[x].splice(y, 1); }
    t.v *= Math.pow(2, nb.length); t.pop = 1;
    const gain = t.v * combo; S.score += gain;
    const p2 = locate(t.id);
    floats.push({ c: p2[0], r: p2[1], text: (combo > 1 ? `x${combo} ` : '') + '+' + fmt(gain), t: performance.now(), combo });
    if (navigator.vibrate) navigator.vibrate(combo > 1 ? [10, 30, 10] : 12);
    queue.unshift(t.id); for (const m of moved) if (m !== t.id) queue.push(m);
    render();
    await sleep(170);
  }
}
function gameOver() {
  S.over = true; meta.games++; store.set('games', meta.games); store.set('game', null);
  setTimeout(() => { $('fin').textContent = S.score.toLocaleString(); $('finS').textContent = `Top tile ${fmt(S.max)} · Best ${meta.best.toLocaleString()}${S.score >= meta.best ? ' · New best! 🏆' : ''}`; show('over'); }, 500);
}
function undo() {
  if (busy || !history || S.undo <= 0) return;
  const u = S.undo - 1, sm = S.smash; S = JSON.parse(history); S.undo = u; S.smash = Math.max(S.smash, sm); history = null; S.over = false; save(); render(); show(null);
}
function smashAt(c, r) {
  if (!S.cols[c][r]) return;
  S.cols[c].splice(r, 1); S.smash--; smashMode = false; history = null;
  floats.push({ c, r, text: '💥', t: performance.now() }); if (navigator.vibrate) navigator.vibrate(25);
  save(); render();
}

// ---------- drawing ----------
const cv = $('cv'), ctx = cv.getContext('2d');
let cs = 60, bw = 0, bh = 0, floats = [], shakeCol = null, toastMsg = null;
function layout() {
  const st = $('stage'), w = st.clientWidth, h = st.clientHeight, dpr = devicePixelRatio || 1;
  cs = Math.floor(Math.min(w / COLS, h / ROWS, 88)); bw = cs * COLS; bh = cs * ROWS;
  cv.width = bw * dpr; cv.height = bh * dpr; cv.style.width = bw + 'px'; cv.style.height = bh + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', layout);
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
let hoverCol = -1;
function draw(now) {
  requestAnimationFrame(draw);
  if (!S) return;
  ctx.clearRect(0, 0, bw, bh);
  for (let c = 0; c < COLS; c++) {
    const n = S.cols[c].length, danger = n >= ROWS - 1;
    let sx = 0; if (shakeCol && shakeCol.c === c && now - shakeCol.t < 300) sx = Math.sin((now - shakeCol.t) / 25) * 5;
    rr(c * cs + 3 + sx, 3, cs - 6, bh - 6, 12);
    ctx.fillStyle = danger ? 'rgba(255,90,138,.13)' : c === hoverCol ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.05)'; ctx.fill();
    S.cols[c].forEach((t, r) => {
      if (t.y == null) t.y = r;
      t.y += (r - t.y) * 0.28; if (Math.abs(t.y - r) < 0.01) t.y = r;
      t.pop = Math.max(0, (t.pop || 0) - 0.06);
      const s = 1 + t.pop * 0.18, x = c * cs + cs / 2 + sx, y = bh - (t.y + 0.5) * cs, w = (cs - 10) * s;
      const [a, b] = tileColor(t.v);
      const g = ctx.createLinearGradient(0, y - w / 2, 0, y + w / 2); g.addColorStop(0, a); g.addColorStop(1, b);
      rr(x - w / 2, y - w / 2, w, w, 12 * s); ctx.fillStyle = g; ctx.fill();
      if (smashMode) { ctx.strokeStyle = 'rgba(255,90,138,.9)'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const label = fmt(t.v); ctx.font = `900 ${cs * (label.length > 3 ? 0.3 : label.length > 2 ? 0.36 : 0.42)}px -apple-system,system-ui,sans-serif`;
      ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 4; ctx.fillText(label, x, y + 1); ctx.shadowBlur = 0;
    });
  }
  floats = floats.filter(f => now - f.t < 900);
  for (const f of floats) {
    const k = (now - f.t) / 900, x = f.c * cs + cs / 2, y = bh - (f.r + 0.5) * cs - k * cs * 0.9;
    ctx.globalAlpha = 1 - k; ctx.fillStyle = f.combo > 1 ? '#ffcf5a' : '#fff'; ctx.font = `900 ${cs * (f.combo > 1 ? 0.34 : 0.28)}px -apple-system,system-ui,sans-serif`; ctx.fillText(f.text, x, y); ctx.globalAlpha = 1;
  }
  if (toastMsg && now - toastMsg.t < 1800) {
    ctx.globalAlpha = Math.min(1, (1800 - (now - toastMsg.t)) / 300); ctx.fillStyle = 'rgba(0,0,0,.7)'; rr(bw / 2 - bw * 0.45, 12, bw * 0.9, 40, 20); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '700 15px -apple-system,system-ui,sans-serif'; ctx.fillText(toastMsg.text, bw / 2, 33); ctx.globalAlpha = 1;
  }
}
const toast = text => (toastMsg = { text, t: performance.now() });
requestAnimationFrame(draw);
function tileHTML(v, size) { const [a, b] = tileColor(v); return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:10px;background:linear-gradient(${a},${b});font-weight:900;color:#fff;font-size:${size * 0.4}px">${fmt(v)}</span>`; }
function render() {
  if (!S) return;
  $('score').textContent = S.score.toLocaleString(); $('best').textContent = meta.best.toLocaleString(); $('maxv').textContent = fmt(S.max);
  $('next').innerHTML = `Next ${tileHTML(S.next[0], 44)} then ${tileHTML(S.next[1], 28)}`;
  $('smashBtn').textContent = smashMode ? 'Tap a tile…' : `🔨 Smash ${S.smash}`; $('smashBtn').className = smashMode ? 'on' : ''; $('smashBtn').disabled = S.smash <= 0 && !smashMode;
  $('undoBtn').textContent = `↶ Undo ${S.undo}`; $('undoBtn').disabled = !history || S.undo <= 0 || busy;
}
cv.addEventListener('pointerdown', e => {
  if (!S || S.over) return;
  const r = cv.getBoundingClientRect(), c = Math.floor((e.clientX - r.left) / cs), row = Math.floor((r.bottom - e.clientY) / cs);
  if (c < 0 || c >= COLS) return;
  if (smashMode) return smashAt(c, row);
  drop(c);
});
cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); hoverCol = Math.floor((e.clientX - r.left) / cs); });
cv.addEventListener('pointerleave', () => (hoverCol = -1));
addEventListener('keydown', e => { const k = parseInt(e.key); if (k >= 1 && k <= COLS && S && !document.querySelector('.ov.show')) drop(k - 1); });

function show(id) { for (const o of document.querySelectorAll('.ov')) o.classList.toggle('show', o.id === id); if (!id) setTimeout(layout, 0); }
function title() {
  const g = store.get('game', null);
  $('cont').style.display = g ? '' : 'none';
  $('rec').textContent = meta.games || meta.best ? `Best ${meta.best.toLocaleString()} · top tile ${fmt(meta.topTile)}` : '';
  show('title');
}
$('play').onclick = () => newGame();
$('cont').onclick = () => { const g = store.get('game', null); if (!g) return newGame(); S = g.S; uid = g.uid; history = null; smashMode = false; for (const col of S.cols) for (const t of col) t.y = null; render(); show(null); };
$('again').onclick = () => newGame(); $('home').onclick = title;
$('menuBtn').onclick = () => { save(); title(); };
$('smashBtn').onclick = () => { if (busy) return; if (smashMode) smashMode = false; else if (S.smash > 0) smashMode = true; render(); };
$('undoBtn').onclick = undo;
$('share').onclick = () => { const t = `Fusefall: ${S.score.toLocaleString()} points, top tile ${fmt(S.max)} 🔥\nhttps://mabram12.github.io/fusefall/`; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.resolve()).catch(() => {}); $('share').textContent = 'Copied!'; setTimeout(() => ($('share').textContent = 'Copy score'), 1200); };
window.__ff = { get S() { return S; }, drop, get busy() { return busy; } };
newGame(true); layout(); title();
})();
