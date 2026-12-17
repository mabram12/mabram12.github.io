// Orbit Hop: one-tap arcade. Leap off a spinning planet, land on the next.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const store = { get: (k, d) => { try { const v = localStorage.getItem('orbithop.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('orbithop.' + k, JSON.stringify(v)); } catch {} } };
const SKINS = [
  { name: 'Comet', col: '#ffd36b', cost: 0 }, { name: 'Nebula', col: '#ff7ad9', cost: 25 }, { name: 'Ice', col: '#7ae8ff', cost: 50 },
  { name: 'Plasma', col: '#9dff7a', cost: 100 }, { name: 'Void', col: '#b48bff', cost: 200 }, { name: 'Sun', col: '#ff6a3d', cost: 400 },
];
const PLANET_COLS = [['#6a8cff', '#2a3a8a'], ['#ff8a5c', '#8a2f1a'], ['#5cffc8', '#1a7a5a'], ['#ffd35c', '#8a6a1a'], ['#d35cff', '#5a1a8a'], ['#5cc8ff', '#1a5a8a']];
const meta = { best: store.get('best', 0), coins: store.get('coins', 0), skin: store.get('skin', 0), owned: store.get('owned', [0]), runs: store.get('runs', 0) };
const saveMeta = () => { for (const k in meta) store.set(k, meta[k]); };

const cv = $('cv'), ctx = cv.getContext('2d');
let W = 0, H = 0, WW = 0, OX = 0, dpr = 1;
function resize() { dpr = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); WW = Math.min(W, 480); OX = (W - WW) / 2; }
addEventListener('resize', resize); resize();

const BG = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.3, d: Math.random() * 0.5 + 0.1 }));
const PR = 9, SPEED = 560;
let G = null, parts = [], playing = false;
const rand = (a, b) => a + Math.random() * (b - a);
// Course generation has its own RNG so the Daily Orbit is the same for everyone.
let genR = Math.random;
const grand = (a, b) => a + genR() * (b - a);
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dailySeed = () => { let h = 2166136261; for (const c of 'orbithop-' + today()) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h; };

function addPlanet() {
  const last = G.planets[G.planets.length - 1], i = G.planets.length;
  const r = grand(24, 44) - Math.min(8, i * 0.15);
  const gap = grand(170, 215) + Math.min(70, i * 2.2);
  let x; do { x = grand(r + 24, WW - r - 24); } while (last && Math.abs(x - last.x) < 40);
  const p = { i, x, y: last ? last.y - gap : 0, r, w: (genR() < 0.5 ? -1 : 1) * (1.4 + Math.min(1.5, i * 0.045) + grand(0, 0.4)),
    col: PLANET_COLS[i % PLANET_COLS.length], ring: genR() < 0.3, rocks: [], vx: 0 };
  if (i >= 5 && genR() < Math.min(0.75, 0.25 + i * 0.02)) {
    const n = i >= 20 && genR() < 0.5 ? 2 : 1, w = (genR() < 0.5 ? -1 : 1) * grand(0.8, 1.5);
    for (let k = 0; k < n; k++) p.rocks.push({ a: grand(0, 6.28) + k * Math.PI, d: r + 30, w });
  }
  if (i >= 14 && genR() < Math.min(0.6, 0.15 + (i - 14) * 0.02)) p.vx = (genR() < 0.5 ? -1 : 1) * grand(25, 55 + Math.min(40, i));
  G.planets.push(p);
  if (last && genR() < 0.6) { // a star somewhere between this planet and the last
    const t = grand(0.35, 0.65); G.stars.push({ x: Math.max(20, Math.min(WW - 20, last.x + (x - last.x) * t + grand(-60, 60))), y: last.y + (p.y - last.y) * t, got: false });
  }
}
function start(daily) {
  genR = daily === true ? mulberry(dailySeed()) : Math.random;
  G = { daily: daily === true, planets: [], stars: [], score: 0, coins: 0, on: 0, a: -Math.PI / 2, fly: null, camY: 0, t: 0, dead: false, trail: [] };
  addPlanet(); G.planets[0].x = WW / 2; G.planets[0].y = H * 0.7; G.planets[0].r = 46; G.planets[0].w = 1.5; G.planets[0].rocks = [];
  for (let i = 0; i < 6; i++) addPlanet();
  G.camY = 0; parts = []; playing = true; show(null); hud();
}
function playerPos() {
  if (G.fly) return G.fly;
  const p = G.planets[G.on];
  return { x: p.x + Math.cos(G.a) * (p.r + PR), y: p.y + Math.sin(G.a) * (p.r + PR) };
}
function tap() {
  if (!playing || !G || G.dead || G.fly) return;
  const pos = playerPos();
  G.fly = { x: pos.x, y: pos.y, vx: Math.cos(G.a) * SPEED, vy: Math.sin(G.a) * SPEED, from: G.on, t: 0 };
  G.trail = [];
  if (navigator.vibrate) navigator.vibrate(8);
}
function burst(x, y, col, n = 18, sp = 220) { for (let i = 0; i < n; i++) { const a = rand(0, 6.28), s = rand(40, sp); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(0.4, 0.9), col }); } }
function die() {
  if (G.dead) return;
  const pos = playerPos(); G.dead = true; burst(pos.x, pos.y, SKINS[meta.skin].col, 34, 300);
  if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
  const nb = !G.daily && G.score > meta.best; if (!G.daily) meta.best = Math.max(meta.best, G.score);
  let dailyNote = '';
  if (G.daily) { const d = store.get('daily', {}), prev = d[today()]; if (prev == null) { d[today()] = G.score; store.set('daily', d); dailyNote = 'Daily Orbit scored! · '; } else dailyNote = `Practice run (today's score: ${prev}) · `; } meta.coins += G.coins; meta.runs++; saveMeta();
  setTimeout(() => { playing = false; $('final').textContent = G.score; $('overS').textContent = `${dailyNote}${nb && G.score ? '🏆 New best! · ' : `Best ${meta.best} · `}⭐ +${G.coins} (total ${meta.coins})`; $('share').style.display = G.daily ? '' : 'none'; $('again').onclick = () => start(G.daily); show('over'); }, 900);
}
function update(dt) {
  if (!G) return;
  G.t += dt;
  for (const p of G.planets) {
    if (p.vx) { p.x += p.vx * dt; if (p.x < p.r + 14 || p.x > WW - p.r - 14) { p.vx *= -1; p.x = Math.max(p.r + 14, Math.min(WW - p.r - 14, p.x)); } }
    for (const r of p.rocks) r.a += r.w * dt;
  }
  if (!G.dead) {
    if (!G.fly) G.a += G.planets[G.on].w * dt;
    else {
      const f = G.fly; f.t += dt;
      f.x += f.vx * dt; f.y += f.vy * dt;
      G.trail.push([f.x, f.y]); if (G.trail.length > 18) G.trail.shift();
      for (const p of G.planets) {
        if (p.i === f.from && f.t < 0.25) continue;
        if (Math.hypot(f.x - p.x, f.y - p.y) < p.r + PR) {
          G.on = p.i; G.a = Math.atan2(f.y - p.y, f.x - p.x); G.fly = null;
          if (p.i > G.score) { G.score = p.i; burst(f.x, f.y, '#ffffff', 10, 120); if (navigator.vibrate) navigator.vibrate(12); }
          hud(); break;
        }
        for (const r of p.rocks) if (Math.hypot(f.x - (p.x + Math.cos(r.a) * r.d), f.y - (p.y + Math.sin(r.a) * r.d)) < PR + 9) return die();
      }
      if (G.fly) {
        for (const s of G.stars) if (!s.got && Math.hypot(f.x - s.x, f.y - s.y) < PR + 14) { s.got = true; G.coins++; burst(s.x, s.y, '#ffd36b', 14, 160); hud(); }
        if (f.x < -40 || f.x > WW + 40 || f.y > G.camY + H + 40 || f.y < G.camY - 160 || f.t > 2.2) die();
      }
    }
    while (G.planets[G.planets.length - 1].y > G.camY - H) addPlanet();
    if (G.planets.length > 40) { /* keep indices stable; old planets are just skipped when drawing */ }
    const target = (G.fly ? G.planets[G.on] : G.planets[G.on]).y - H * 0.68;
    G.camY += (target - G.camY) * Math.min(1, dt * 3);
  }
  for (const q of parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.96; q.vy *= 0.96; q.life -= dt; }
  parts = parts.filter(q => q.life > 0);
}
function starShape(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
function draw(now) {
  ctx.fillStyle = '#05060f'; ctx.fillRect(0, 0, W, H);
  const cam = G ? G.camY : 0;
  for (const s of BG) { const y = ((s.y * H - cam * s.d) % H + H) % H; ctx.fillStyle = `rgba(200,210,255,${0.25 + s.d})`; ctx.fillRect(s.x * W, y, s.s, s.s); }
  if (!G) return;
  ctx.save(); ctx.translate(OX, -cam);
  const vis = (y, m = 120) => y > cam - m && y < cam + H + m;
  for (const s of G.stars) if (!s.got && vis(s.y)) { ctx.save(); ctx.shadowColor = '#ffd36b'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffd36b'; starShape(s.x, s.y + Math.sin(now / 300 + s.x) * 3, 11); ctx.fill(); ctx.restore(); }
  for (const p of G.planets) {
    if (!vis(p.y)) continue;
    if (p.rocks.length) { ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.arc(p.x, p.y, p.rocks[0].d, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    const g = ctx.createRadialGradient(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r);
    g.addColorStop(0, p.col[0]); g.addColorStop(1, p.col[1]);
    ctx.save(); ctx.shadowColor = p.col[0]; ctx.shadowBlur = p.i === G.on ? 28 : 12; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); ctx.restore();
    // spin marker so you can read the rotation
    const sa = (G.t * p.w) % 6.283;
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(p.x + Math.cos(sa) * p.r * 0.55, p.y + Math.sin(sa) * p.r * 0.55, p.r * 0.14, 0, 7); ctx.fill();
    if (p.ring) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 1.55, p.r * 0.38, -0.35, 0, 7); ctx.stroke(); ctx.lineWidth = 1; }
    for (const r of p.rocks) { const rx = p.x + Math.cos(r.a) * r.d, ry = p.y + Math.sin(r.a) * r.d; ctx.fillStyle = '#8a8fa8'; ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283 + r.a, rr = 9 + (k % 2) * 3; ctx.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  }
  const col = SKINS[meta.skin].col;
  if (G.fly && G.trail.length > 1) { ctx.strokeStyle = col; ctx.lineCap = 'round'; for (let i = 1; i < G.trail.length; i++) { ctx.globalAlpha = i / G.trail.length * 0.6; ctx.lineWidth = PR * 1.4 * i / G.trail.length; ctx.beginPath(); ctx.moveTo(...G.trail[i - 1]); ctx.lineTo(...G.trail[i]); ctx.stroke(); } ctx.globalAlpha = 1; }
  if (!G.dead) {
    const pos = playerPos();
    if (!G.fly) { // aim guide
      ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.setLineDash([3, 7]); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); ctx.lineTo(pos.x + Math.cos(G.a) * 90, pos.y + Math.sin(G.a) * 90); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pos.x, pos.y, PR, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pos.x - 2.5, pos.y - 2.5, 3, 0, 7); ctx.fill();
  }
  for (const q of parts) { ctx.globalAlpha = Math.max(0, q.life); ctx.fillStyle = q.col; ctx.fillRect(q.x - 2, q.y - 2, 4, 4); }
  ctx.globalAlpha = 1; ctx.restore();
}
let last = performance.now();
function frame(now) { const dt = Math.min(0.033, (now - last) / 1000); last = now; update(dt); draw(now); requestAnimationFrame(frame); }
requestAnimationFrame(frame);

function hud() { $('score').textContent = G ? G.score : ''; $('coins').textContent = G ? `⭐ ${G.coins}` : ''; }
function show(id) { for (const o of document.querySelectorAll('.ov')) o.classList.toggle('show', o.id === id); $('hud').style.display = id ? 'none' : ''; }
function title() {
  const box = $('skins'); box.innerHTML = '';
  SKINS.forEach((s, i) => {
    const own = meta.owned.includes(i), el = document.createElement('div');
    el.className = 'skin' + (meta.skin === i ? ' sel' : '') + (own ? '' : ' lock');
    el.style.background = `radial-gradient(circle at 35% 35%, #fff, ${s.col} 45%, ${s.col}55)`;
    el.innerHTML = own ? '' : `<span style="color:#111;background:#fff;border-radius:8px;padding:1px 4px">⭐${s.cost}</span>`;
    el.onclick = () => {
      if (own) { meta.skin = i; saveMeta(); title(); return; }
      if (meta.coins >= s.cost) { meta.coins -= s.cost; meta.owned.push(i); meta.skin = i; saveMeta(); title(); }
      else { $('skinTip').textContent = `${s.name} costs ⭐${s.cost}. You have ⭐${meta.coins}.`; }
    };
    box.appendChild(el);
  });
  $('skinTip').textContent = `${SKINS[meta.skin].name} · ⭐ ${meta.coins} stars to spend`;
  const dd = store.get('daily', {})[today()];
  $('dailyBtn').textContent = dd != null ? `🌅 Daily Orbit · today ${dd} (practice)` : '🌅 Daily Orbit';
  $('best').textContent = meta.runs ? `Best ${meta.best} · ${meta.runs} runs` : '';
  show('title');
}
$('play').onclick = () => start(false); $('dailyBtn').onclick = () => start(true);
$('share').onclick = () => { const d = store.get('daily', {})[today()]; const t = `Orbit Hop Daily ${today()}: 🪐 ${d ?? G.score} planets\nhttps://mabram12.github.io/orbithop/`; (navigator.share ? navigator.share({ text: t }) : navigator.clipboard.writeText(t)).catch(() => {}); $('share').textContent = 'Shared!'; setTimeout(() => ($('share').textContent = 'Share daily score'), 1200); }; $('toTitle').onclick = title;
cv.addEventListener('pointerdown', e => { e.preventDefault(); tap(); });
addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); if (playing) tap(); else if ($('over').classList.contains('show')) start(G && G.daily); } });
window.__oh = { get G() { return G; }, tap, start };
// Demo planets behind the title screen
start(false); playing = false; title();
})();
