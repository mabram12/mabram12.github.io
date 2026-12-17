"use strict";
// Rampart for the web: a port of the iOS SpriteKit game. Board is 9 × 14 tiles of 100 units.
const COLS = 9, ROWS = 14, TILE = 100, BW = COLS * TILE, BH = ROWS * TILE, TOTAL_WAVES = 12, WARDEN_WAVE = 6;
const store = { get: (k, d) => { try { const v = localStorage.getItem("rampart." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("rampart." + k, JSON.stringify(v)); } catch {} } };
const buzz = (p) => navigator.vibrate && navigator.vibrate(p);

const TOWERS = {
  bolt: { name: "Bolt Spire", short: "Bolt", icon: "⚡", blurb: "Fast single-target darts.", cost: 50, range: 260, interval: 0.5, dmg: 12 },
  mortar: { name: "Quake Mortar", short: "Mortar", icon: "💥", blurb: "Slow shells that splash crowds.", cost: 90, range: 330, interval: 1.8, dmg: 38 },
  frost: { name: "Rime Obelisk", short: "Rime", icon: "❄️", blurb: "Chilling pulse that slows everything nearby.", cost: 70, range: 200, interval: 1.0, dmg: 4 },
  arc: { name: "Storm Coil", short: "Storm", icon: "✨", blurb: "Lightning that jumps between foes.", cost: 120, range: 240, interval: 1.1, dmg: 24 },
};
const ENEMIES = {
  grunt: { name: "Husk", hp: 40, speed: 70, armor: 0, bounty: 4, leak: 1, r: 22, color: "#D9534F" },
  runner: { name: "Skitter", hp: 26, speed: 125, armor: 0, bounty: 3, leak: 1, r: 18, color: "#F0AD4E" },
  brute: { name: "Bulwark", hp: 150, speed: 48, armor: 5, bounty: 10, leak: 2, r: 30, color: "#8E6BBF" },
  swarm: { name: "Mite", hp: 14, speed: 95, armor: 0, bounty: 1, leak: 1, r: 13, color: "#5CB85C" },
  warden: { name: "Ashen Warden", hp: 2200, speed: 42, armor: 6, bounty: 80, leak: 6, r: 38, color: "#3B7DD8", boss: true },
  colossus: { name: "The Hollow Colossus", hp: 16000, speed: 30, armor: 8, bounty: 0, leak: 20, r: 52, color: "#E6E1D6", boss: true },
};
const THEMES = {
  classic: { name: "Dusk Keep", bg: "#161B28", tile: "#262F42", path: "#7D6447", accent: "#F0C45A", base: "#3A465E", t: { bolt: "#F0C45A", mortar: "#E0703A", frost: "#7FD4F5", arc: "#B98CFF" } },
  neon: { name: "Neon Grid", bg: "#0A0614", tile: "#170F2C", path: "#2A1850", accent: "#FF3FD8", base: "#24164A", t: { bolt: "#3CF2FF", mortar: "#FF3FD8", frost: "#9DFF5C", arc: "#FFF04A" } },
  ember: { name: "Ember Vale", bg: "#180B08", tile: "#2C1611", path: "#4D2A18", accent: "#FF7A2F", base: "#42221A", t: { bolt: "#FFB347", mortar: "#E8442E", frost: "#8FD3FF", arc: "#FFE070" } },
  gilded: { name: "Gilded Bastion", bg: "#14110A", tile: "#29231A", path: "#5E4C25", accent: "#FFD86B", base: "#3D3320", t: { bolt: "#F5D27A", mortar: "#D99A3D", frost: "#E8F1F5", arc: "#FFF2B0" } },
};
const CARDS = [
  ["bolt_dmg", "Overcharged Darts", "Bolt Spires deal +35% damage.", 0, (m) => (m.dmg.bolt *= 1.35)],
  ["bolt_rate", "Twin Quivers", "Bolt Spires fire 30% faster.", 0, (m) => (m.rate.bolt *= 1.3)],
  ["mortar_dmg", "Heavy Shells", "Quake Mortars deal +40% damage.", 0, (m) => (m.dmg.mortar *= 1.4)],
  ["mortar_splash", "Wide Blast", "Mortar splash radius +30%.", 0, (m) => (m.splash *= 1.3)],
  ["frost_slow", "Deep Freeze", "Rime Obelisks slow 12% harder.", 0, (m) => (m.slow += 0.12)],
  ["frost_dmg", "Frostbite", "Rime pulses deal 3x damage.", 0, (m) => (m.dmg.frost *= 3)],
  ["arc_chain", "Forked Lightning", "Storm Coils chain to 2 more foes.", 1, (m) => (m.chains += 2)],
  ["arc_dmg", "Static Build-up", "Storm Coils deal +35% damage.", 0, (m) => (m.dmg.arc *= 1.35)],
  ["range", "Keen Lenses", "All towers gain +12% range.", 0, (m) => (m.range *= 1.12)],
  ["rate", "Clockwork Gears", "All towers fire 15% faster.", 1, (m) => (m.grate *= 1.15)],
  ["power", "Rallying Banner", "All towers deal +15% damage.", 1, (m) => (m.gdmg *= 1.15)],
  ["crit", "Honed Edge", "+10% chance for hits to deal double damage.", 1, (m) => (m.crit += 0.1)],
  ["gold", "War Chest", "Gain 120 gold now.", 0, null, 120],
  ["lives", "Masonry", "Repair the gate: +5 lives.", 0, null, 0, 5],
  ["discount", "Guild Discount", "Building and upgrading cost 15% less.", 0, (m) => (m.cost = Math.max(0.5, m.cost * 0.85))],
  ["interest", "Compound Interest", "Earn 6% interest on unspent gold after each wave.", 0, (m) => (m.interest += 0.06)],
  ["bounty", "Bounty Hunter", "+25% gold from defeated enemies.", 0, (m) => (m.bounty *= 1.25)],
  ["pierce", "Sunder", "Enemy armor reduced by 3.", 1, (m) => (m.pierce += 3)],
].map(([id, title, detail, rare, apply, gold = 0, lives = 0]) => ({ id, title, detail, rare: !!rare, apply, gold, lives }));
const RELICS = {
  coffers: { name: "Old Coffers", detail: "Start every run with +40 gold.", cost: 15 },
  walls: { name: "Thick Walls", detail: "Start every run with +5 lives.", cost: 15 },
  insight: { name: "Seer's Insight", detail: "Reroll each boon offer once.", cost: 30 },
  keystone: { name: "Keystone", detail: "Pick a free rare boon before wave 1.", cost: 40 },
};
const LAYOUTS = [
  [[1, -1], [1, 3], [7, 3], [7, 7], [2, 7], [2, 11], [6, 11], [6, 14]],
  [[4, -1], [4, 2], [1, 2], [1, 6], [7, 6], [7, 10], [4, 10], [4, 14]],
  [[7, -1], [7, 2], [2, 2], [2, 5], [6, 5], [6, 9], [1, 9], [1, 12], [5, 12], [5, 14]],
  [[1, -1], [1, 10], [4, 10], [4, 1], [7, 1], [7, 14]],
];

function drawCards(n = 3, raresOnly = false) {
  let pool = [];
  for (const c of CARDS) { if (raresOnly && !c.rare) continue; pool.push(c); if (!c.rare) pool.push(c); }
  const out = [];
  while (out.length < n && pool.length) { const c = pool[Math.floor(Math.random() * pool.length)]; out.push(c); pool = pool.filter((x) => x.id !== c.id); }
  return out;
}
const hpMult = (w) => { const x = Math.max(0, w - 1); return 1 + 0.3 * x + 0.035 * x * x; };
function makeWave(w) {
  const out = [], m = hpMult(w), pool = ["grunt", "grunt"];
  if (w >= 2) pool.push("runner"); if (w >= 3) pool.push("swarm"); if (w >= 4) pool.push("brute");
  let pts = w === TOTAL_WAVES ? 30 : w > TOTAL_WAVES ? 30 + (w - TOTAL_WAVES) * 3 : 10 + w * 4;
  while (pts > 0) {
    const k = pool[Math.floor(Math.random() * pool.length)];
    if (k === "swarm") { for (let i = 0; i < 5; i++) out.push({ k: "swarm", d: 0.18, m }); out.push({ k: "grunt", d: 0.8, m }); pts -= 4; }
    else if (k === "brute") { out.push({ k, d: 1.2, m }); pts -= 3; }
    else if (k === "runner") { out.push({ k, d: 0.45, m }); pts -= 1; }
    else { out.push({ k: "grunt", d: 0.7, m }); pts -= 1; }
  }
  if (w === WARDEN_WAVE) out.splice(Math.floor(out.length / 2), 0, { k: "warden", d: 2.5, m: 1 });
  if (w === TOTAL_WAVES) out.unshift({ k: "colossus", d: 4, m: 1 });
  // Endless: a Warden every 6th wave and a Colossus every 12th, scaled with the wave.
  if (w > TOTAL_WAVES && w % 12 === 0) out.unshift({ k: "colossus", d: 4, m: hpMult(w) / hpMult(TOTAL_WAVES) });
  else if (w > TOTAL_WAVES && w % 6 === 0) out.splice(Math.floor(out.length / 2), 0, { k: "warden", d: 2.5, m: hpMult(w) / hpMult(WARDEN_WAVE) });
  return out;
}

// ---------- meta ----------
const meta = { shards: store.get("shards", 0), relics: store.get("relics", []), best: store.get("best", 0), wins: store.get("wins", 0), theme: store.get("theme", "classic"), endless: store.get("endless", 0) };
const saveMeta = () => { store.set("endless", meta.endless); store.set("shards", meta.shards); store.set("relics", meta.relics); store.set("best", meta.best); store.set("wins", meta.wins); store.set("theme", meta.theme); };
const has = (r) => meta.relics.includes(r);

// ---------- run state ----------
let R = null;
function newRun(endless) {
  const layout = LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)];
  const wp = layout.map(([c, r]) => ({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE }));
  const seg = []; let total = 0;
  for (let i = 1; i < wp.length; i++) { const l = Math.hypot(wp[i].x - wp[i - 1].x, wp[i].y - wp[i - 1].y); seg.push(l); total += l; }
  const pathTiles = new Set();
  for (let i = 1; i < layout.length; i++) {
    const [ac, ar] = layout[i - 1], [bc, br] = layout[i], dc = Math.sign(bc - ac), dr = Math.sign(br - ar);
    let c = ac, r = ar;
    for (;;) { if (c >= 0 && c < COLS && r >= 0 && r < ROWS) pathTiles.add(r * COLS + c); if (c === bc && r === br) break; c += dc; r += dr; }
  }
  const inGrid = (p) => p[0] >= 0 && p[0] < COLS && p[1] >= 0 && p[1] < ROWS;
  R = { layout, wp, seg, total, pathTiles, rift: layout.find(inGrid), gate: [...layout].reverse().find(inGrid),
    gold: 160 + (has("coffers") ? 40 : 0), lives: 20 + (has("walls") ? 5 : 0), cleared: 0, phase: "building", sel: null,
    mods: { dmg: { bolt: 1, mortar: 1, frost: 1, arc: 1 }, rate: { bolt: 1, mortar: 1, frost: 1, arc: 1 }, gdmg: 1, grate: 1, range: 1, splash: 1, slow: 0, chains: 0, crit: 0, cost: 1, interest: 0, bounty: 1, pierce: 0 },
    taken: [], offered: [], rerolls: 0, endless: !!endless, banked: 0, speed: 1, paused: false, towers: new Map(), enemies: [], shots: [], fx: [], queue: [], spawnT: 0, waveOn: false, wave: 0 };
  if (has("keystone")) offer("Keystone: choose a starting boon", true);
  else renderOverlay();
  renderAll();
}
const posAt = (p) => {
  let d = Math.max(0, p);
  for (let i = 0; i < R.seg.length; i++) {
    if (d <= R.seg[i]) { const a = R.wp[i], b = R.wp[i + 1], f = R.seg[i] ? d / R.seg[i] : 0; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; }
    d -= R.seg[i];
  }
  return R.wp[R.wp.length - 1];
};
const M = () => R.mods;
const tDmg = (k, l) => TOWERS[k].dmg * Math.pow(1.6, l - 1) * M().dmg[k] * M().gdmg;
const tRange = (k, l) => TOWERS[k].range * (1 + 0.12 * (l - 1)) * M().range;
const tInt = (k, l) => TOWERS[k].interval / (M().rate[k] * M().grate * (1 + 0.1 * (l - 1)));
const tSlow = (l) => Math.min(0.75, 0.35 + 0.05 * (l - 1) + M().slow);
const tChains = (l) => 3 + (l - 1) + M().chains;
const tSplash = (l) => (95 + 10 * (l - 1)) * M().splash;
const buildCost = (k) => Math.max(1, Math.round(TOWERS[k].cost * M().cost));
const upCost = (k, l) => Math.max(1, Math.round(TOWERS[k].cost * 0.8 * l * M().cost));
const cellCenter = (i) => ({ x: (i % COLS + 0.5) * TILE, y: (Math.floor(i / COLS) + 0.5) * TILE });

// ---------- actions ----------
function build(k) {
  const i = R.sel; if (i == null || R.towers.has(i) || R.pathTiles.has(i)) return;
  const c = buildCost(k); if (R.gold < c) return;
  R.gold -= c; R.towers.set(i, { k, l: 1, inv: c, cd: 0.2, ang: 0, pop: 0 }); buzz(10); renderAll();
}
function upgrade() { const t = R.towers.get(R.sel); if (!t || t.l >= 3) return; const c = upCost(t.k, t.l); if (R.gold < c) return; R.gold -= c; t.l++; t.inv += c; buzz(10); renderAll(); }
function sell() { const t = R.towers.get(R.sel); if (!t) return; R.gold += Math.floor(t.inv * 0.6); R.towers.delete(R.sel); R.sel = null; renderAll(); }
function startWave() {
  if (R.phase !== "building") return;
  R.phase = "wave"; R.wave = R.cleared + 1; R.queue = makeWave(R.wave); R.spawnT = 0.4; R.waveOn = true;
  banner(R.wave === TOTAL_WAVES && !R.endless ? "Final wave!" : R.endless && R.wave > TOTAL_WAVES ? `Endless wave ${R.wave}` : `Wave ${R.wave}`); renderAll();
}
function waveCleared() {
  R.cleared++;
  if (R.cleared >= TOTAL_WAVES && !R.endless) return finish(true);
  if (R.endless && R.cleared === TOTAL_WAVES) banner("The Colossus falls! Endless continues...");
  const bonus = 20 + 5 * R.cleared, interest = Math.min(60, Math.floor(R.gold * M().interest));
  R.gold += bonus + interest;
  banner(interest ? `Wave cleared! +${bonus} gold, +${interest} interest` : `Wave cleared! +${bonus} gold`);
  offer(`Wave ${R.cleared} cleared: choose a boon`, false);
}
function offer(title, rares) { R.phase = "choosing"; R.offerTitle = title; R.rerolls = has("insight") ? 1 : 0; R.raresOnly = rares; R.offered = drawCards(3, rares); renderOverlay(); renderAll(); }
function pick(i) {
  const c = R.offered[i]; if (!c) return;
  if (c.apply) c.apply(R.mods); R.gold += c.gold; R.lives += c.lives; R.taken.push(c); R.offered = []; R.phase = "building"; renderOverlay(); renderAll();
}
function reroll() { if (R.rerolls <= 0) return; R.rerolls--; R.offered = drawCards(3, R.raresOnly); renderOverlay(); }
function goEndless() { R.endless = true; R.winCounted = true; R.phase = "choosing"; offer("Endless mode: choose a boon", false); }
function leak(n) { if (R.phase !== "wave" && R.phase !== "building") return; R.lives = Math.max(0, R.lives - n); buzz(40); if (R.lives === 0) finish(false); }
function finish(won) {
  R.phase = won ? "won" : "lost"; R.sel = null;
  const total = R.cleared * 2 + (won || R.cleared >= TOTAL_WAVES ? 30 : 0);
  R.shardsEarned = total - R.banked; R.banked = total;
  meta.shards += R.shardsEarned; meta.best = Math.max(meta.best, Math.min(R.cleared, TOTAL_WAVES)); if (won || (R.endless && R.cleared >= TOTAL_WAVES && !R.winCounted)) { meta.wins++; R.winCounted = true; }
  if (R.endless) meta.endless = Math.max(meta.endless, R.cleared);
  saveMeta();
  renderOverlay(); renderAll();
}

// ---------- simulation ----------
function spawn(k, m, prog) {
  const d = ENEMIES[k], e = { k, max: d.hp * m, hp: d.hp * m, shield: 0, speed: d.speed, prog, slowF: 1, slowT: 0, alive: true, p2: false, abil: 5, flash: 0, pos: posAt(prog) };
  R.enemies.push(e);
  if (d.boss) banner(k === "colossus" ? "The Hollow Colossus approaches!" : "An Ashen Warden appears!");
}
function damage(e, raw) {
  if (!e.alive) return;
  let a = raw; if (M().crit > 0 && Math.random() < M().crit) a *= 2;
  const d = ENEMIES[e.k], armor = Math.max(0, d.armor - M().pierce); a = Math.max(a * 0.25, a - armor);
  if (e.shield > 0) { const ab = Math.min(e.shield, a); e.shield -= ab; a -= ab; }
  e.hp -= a; e.flash = 0.1;
  if (d.boss && !e.p2 && e.hp < e.max * 0.5 && e.hp > 0) { e.p2 = true; e.shield = e.max * 0.2; e.speed *= 1.3; banner(e.k === "colossus" ? "The Colossus hardens its shell!" : "The Warden raises a ward!"); }
  if (e.hp <= 0) {
    e.alive = false; const b = Math.round(d.bounty * M().bounty); if (b > 0) R.gold += b;
    const n = e.k === "swarm" ? 2 : d.boss ? 14 : 5;
    for (let i = 0; i < n; i++) { const ang = Math.random() * 6.28, dist = 30 + Math.random() * 50; R.fx.push({ t: "bit", x: e.pos.x, y: e.pos.y, vx: Math.cos(ang) * dist / 0.35, vy: Math.sin(ang) * dist / 0.35, c: d.color, life: 0.35, age: 0 }); }
  }
}
function best(o, range) { let b = null; const r2 = range * range; for (const e of R.enemies) { if (!e.alive) continue; const dx = e.pos.x - o.x, dy = e.pos.y - o.y; if (dx * dx + dy * dy <= r2 && e.prog > (b ? b.prog : -1)) b = e; } return b; }
const ring = (x, y, r, c, dur) => R.fx.push({ t: "ring", x, y, r, c, life: dur, age: 0 });
function step(dt) {
  if (R.waveOn) { R.spawnT -= dt; while (R.spawnT <= 0 && R.queue.length) { const s = R.queue.shift(); spawn(s.k, s.m, 0); R.spawnT += s.d; } }
  for (const e of R.enemies) {
    if (!e.alive) continue;
    if (e.slowT > 0) { e.slowT -= dt; if (e.slowT <= 0) e.slowF = 1; }
    e.flash = Math.max(0, e.flash - dt);
    e.prog += e.speed * e.slowF * dt;
    if (e.prog >= R.total) { e.alive = false; leak(ENEMIES[e.k].leak); continue; }
    e.pos = posAt(e.prog);
    if (e.k === "colossus") { e.abil -= dt; if (e.abil <= 0) { e.abil = e.p2 ? 3.5 : 5.5; for (let i = 0; i < 3; i++) spawn("swarm", hpMult(R.wave), Math.max(0, e.prog - (i + 1) * 22)); ring(e.pos.x, e.pos.y, 120, "#FF4A3D", 0.4); } }
  }
  if (R.phase === "lost") return;
  const th = THEMES[meta.theme];
  for (const [i, t] of R.towers) {
    t.cd -= dt; t.pop = Math.max(0, t.pop - dt); if (t.cd > 0) continue;
    const o = cellCenter(i), range = tRange(t.k, t.l), dmg = tDmg(t.k, t.l);
    if (t.k === "frost") {
      const hits = R.enemies.filter((e) => e.alive && (e.pos.x - o.x) ** 2 + (e.pos.y - o.y) ** 2 <= range * range);
      if (!hits.length) continue;
      const sl = tSlow(t.l);
      for (const e of hits) { const ef = e.k === "colossus" ? sl * 0.5 : sl; e.slowF = Math.min(e.slowF, 1 - ef); e.slowT = 1.6; damage(e, dmg); }
      ring(o.x, o.y, range, th.t.frost, 0.35);
    } else if (t.k === "bolt") {
      const tg = best(o, range); if (!tg) continue;
      t.ang = Math.atan2(tg.pos.y - o.y, tg.pos.x - o.x);
      R.shots.push({ m: "home", x: o.x, y: o.y, tg, sp: 950, dmg, alive: true });
    } else if (t.k === "mortar") {
      const tg = best(o, range); if (!tg) continue;
      const aim = posAt(Math.min(tg.prog + tg.speed * tg.slowF * 0.75, R.total));
      t.pop = 0.18;
      R.shots.push({ m: "lob", sx: o.x, sy: o.y, ex: aim.x, ey: aim.y, x: o.x, y: o.y, dur: 0.75, el: 0, dmg, splash: tSplash(t.l), alive: true });
    } else {
      const first = best(o, range); if (!first) continue;
      const hit = [first]; let last = first; const max = tChains(t.l);
      while (hit.length < max) {
        let nx = null, bd = 170 * 170;
        for (const e of R.enemies) { if (!e.alive || hit.includes(e)) continue; const d = (e.pos.x - last.pos.x) ** 2 + (e.pos.y - last.pos.y) ** 2; if (d < bd) { bd = d; nx = e; } }
        if (!nx) break; hit.push(nx); last = nx;
      }
      let from = o, d2 = dmg;
      for (const e of hit) { R.fx.push({ t: "zap", a: { ...from }, b: { ...e.pos }, c: th.t.arc, life: 0.18, age: 0, j: [...Array(4)].map(() => [Math.random() * 28 - 14, Math.random() * 28 - 14]) }); damage(e, d2); d2 *= 0.82; from = e.pos; }
    }
    t.cd = tInt(t.k, t.l);
  }
  for (const p of R.shots) {
    if (!p.alive) continue;
    if (p.m === "home") {
      if (!p.tg.alive) { p.alive = false; continue; }
      const dx = p.tg.pos.x - p.x, dy = p.tg.pos.y - p.y, d = Math.hypot(dx, dy), s = p.sp * dt;
      if (d <= s + ENEMIES[p.tg.k].r * 0.5) { damage(p.tg, p.dmg); p.alive = false; }
      else { p.x += dx / d * s; p.y += dy / d * s; p.ang = Math.atan2(dy, dx); }
    } else {
      p.el += dt; const f = Math.min(1, p.el / p.dur);
      p.x = p.sx + (p.ex - p.sx) * f; p.y = p.sy + (p.ey - p.sy) * f; p.sc = 1 + 0.7 * Math.sin(f * Math.PI);
      if (f >= 1) { p.alive = false; for (const e of R.enemies) if (e.alive && (e.pos.x - p.ex) ** 2 + (e.pos.y - p.ey) ** 2 <= p.splash ** 2) damage(e, p.dmg); ring(p.ex, p.ey, p.splash, th.t.mortar, 0.3); }
    }
  }
  R.enemies = R.enemies.filter((e) => e.alive); R.shots = R.shots.filter((p) => p.alive);
  if (R.waveOn && !R.queue.length && !R.enemies.length && R.phase === "wave") { R.waveOn = false; R.shots = []; waveCleared(); }
}

// ---------- drawing ----------
const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
let scale = 1;
function layout() {
  const st = document.getElementById("stage"), w = st.clientWidth, h = st.clientHeight, dpr = window.devicePixelRatio || 1;
  scale = Math.min(w / BW, h / BH);
  cv.style.width = BW * scale + "px"; cv.style.height = BH * scale + "px"; cv.width = BW * scale * dpr; cv.height = BH * scale * dpr;
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
}
window.addEventListener("resize", () => { layout(); });
function poly(x, y, n, r, rot) { ctx.beginPath(); for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n; i ? ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
let clock = 0;
function draw() {
  const th = THEMES[meta.theme];
  ctx.fillStyle = th.bg; ctx.fillRect(0, 0, BW, BH);
  for (let i = 0; i < COLS * ROWS; i++) {
    const c = cellCenter(i), p = R.pathTiles.has(i), s = p ? 100 : 92;
    ctx.fillStyle = p ? th.path : th.tile; ctx.fillRect(c.x - s / 2, c.y - s / 2, s, s);
  }
  ctx.strokeStyle = th.accent + "2e"; ctx.lineWidth = 14; ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath(); R.wp.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
  const rc = { x: (R.rift[0] + 0.5) * TILE, y: (R.rift[1] + 0.5) * TILE }, pulse = 1 + 0.12 * Math.sin(clock * 4);
  ctx.fillStyle = "rgba(217,83,79,.35)"; ctx.strokeStyle = "#FF6B6B"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(rc.x, rc.y, 36 * pulse, 0, 7); ctx.fill(); ctx.stroke();
  const gc = { x: (R.gate[0] + 0.5) * TILE, y: (R.gate[1] + 0.5) * TILE };
  ctx.fillStyle = th.accent + "59"; ctx.strokeStyle = th.accent; rrect(gc.x - 42, gc.y - 30, 84, 60, 10); ctx.fill(); ctx.stroke();
  if (R.sel != null) { const c = cellCenter(R.sel); ctx.strokeStyle = "#fff"; ctx.lineWidth = 5; ctx.fillStyle = "rgba(255,255,255,.08)"; rrect(c.x - 47, c.y - 47, 94, 94, 14); ctx.fill(); ctx.stroke(); }
  for (const [i, t] of R.towers) {
    const c = cellCenter(i), col = th.t[t.k], hs = (1 + 0.08 * (t.l - 1)) * (t.pop > 0 ? 0.88 : 1);
    ctx.fillStyle = th.base; ctx.strokeStyle = col + "b3"; ctx.lineWidth = 4; rrect(c.x - 41, c.y - 41, 82, 82, 16); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(hs, hs); ctx.fillStyle = col; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3;
    if (t.k === "bolt") { ctx.rotate(t.ang + Math.PI / 2); ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill(); ctx.stroke(); rrect(-5, -39, 10, 30, 4); ctx.fill(); }
    else if (t.k === "mortar") { ctx.beginPath(); ctx.arc(0, 0, 28, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "rgba(25,25,25,.85)"; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); }
    else if (t.k === "frost") { poly(0, 0, 4, 30, Math.PI / 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff"; poly(0, 0, 4, 14, Math.PI / 2); ctx.fill(); }
    else { poly(0, 0, 6, 28, 0); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 0.7 + 0.3 * Math.sin(clock * 8); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.restore();
    for (let k = 0; k < t.l; k++) { ctx.fillStyle = col; ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c.x + (k - 1) * 16, c.y + 31, 5, 0, 7); ctx.fill(); ctx.stroke(); }
  }
  for (const e of R.enemies) {
    const d = ENEMIES[e.k], { x, y } = e.pos, r = d.r;
    ctx.globalAlpha = e.flash > 0 ? 0.55 : 1; ctx.fillStyle = d.color; ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = d.boss ? 6 : 3;
    if (e.k === "runner") poly(x, y, 3, r * 1.2, -Math.PI / 2 + Math.PI);
    else if (e.k === "brute") rrect(x - r, y - r, r * 2, r * 2, r * 0.3);
    else if (e.k === "warden") poly(x, y, 5, r, -Math.PI / 2);
    else if (e.k === "colossus") poly(x, y, 6, r, 0);
    else { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); }
    ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;
    if (d.boss) { ctx.fillStyle = e.k === "colossus" ? "#FF4A3D" : "#A8E1FF"; ctx.beginPath(); ctx.arc(x, y, r * 0.35 * (1.07 + 0.17 * Math.sin(clock * 5)), 0, 7); ctx.fill(); }
    if (e.slowT > 0) { ctx.strokeStyle = "rgba(189,235,255,.9)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 7); ctx.stroke(); }
    if (e.shield > 0) { ctx.strokeStyle = "#7FE7FF"; ctx.fillStyle = "rgba(127,231,255,.12)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r + 12, 0, 7); ctx.fill(); ctx.stroke(); }
    const bw = Math.max(36, r * 2); ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.fillRect(x - bw / 2, y - r - 16, bw, 7);
    ctx.fillStyle = "#6BE36B"; ctx.fillRect(x - bw / 2, y - r - 16, bw * Math.max(0, e.hp / e.max), 7);
  }
  for (const p of R.shots) {
    if (p.m === "home") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.ang || 0) + Math.PI / 2); ctx.fillStyle = th.t.bolt; rrect(-4, -11, 8, 22, 3); ctx.fill(); ctx.restore(); }
    else { ctx.fillStyle = th.t.mortar; ctx.strokeStyle = "rgba(0,0,0,.5)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, 12 * p.sc, 0, 7); ctx.fill(); ctx.stroke(); }
  }
  for (const f of R.fx) {
    const k = f.age / f.life;
    if (f.t === "ring") { const r = f.r * (0.25 + 0.75 * k); ctx.globalAlpha = 1 - k; ctx.strokeStyle = f.c; ctx.fillStyle = f.c + "1f"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, 7); ctx.fill(); ctx.stroke(); }
    else if (f.t === "bit") { ctx.globalAlpha = 1 - k; ctx.fillStyle = f.c; ctx.fillRect(f.x + f.vx * f.age - 5, f.y + f.vy * f.age - 5, 10, 10); }
    else { ctx.globalAlpha = 1 - k; ctx.strokeStyle = f.c; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(f.a.x, f.a.y);
      f.j.forEach(([jx, jy], i) => { const t = (i + 1) / 5; ctx.lineTo(f.a.x + (f.b.x - f.a.x) * t + jx, f.a.y + (f.b.y - f.a.y) * t + jy); }); ctx.lineTo(f.b.x, f.b.y); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  if (R.sel != null && R.towers.has(R.sel)) { const t = R.towers.get(R.sel), c = cellCenter(R.sel), r = tRange(t.k, t.l); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.fillStyle = "rgba(255,255,255,.06)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 7); ctx.fill(); ctx.stroke(); }
}
let last = performance.now(), hudTick = 0;
function frame(now) {
  const raw = Math.min((now - last) / 1000, 1 / 20); last = now; clock += raw;
  if (R && !R.paused && (R.phase === "building" || R.phase === "wave")) {
    const steps = R.speed > 1.5 ? Math.round(R.speed) : 1, dt = raw * R.speed / steps;
    for (let i = 0; i < steps; i++) { step(dt); if (R.phase !== "wave" && R.phase !== "building") break; }
  }
  if (R) { for (const f of R.fx) f.age += raw; R.fx = R.fx.filter((f) => f.age < f.life); draw(); }
  if ((hudTick += raw) > 0.15) { hudTick = 0; if (R) { renderHUD(); updatePanelAfford(); bossBar(); } }
  requestAnimationFrame(frame);
}

// ---------- input ----------
cv.addEventListener("pointerdown", (ev) => {
  if (!R || (R.phase !== "building" && R.phase !== "wave") || R.paused) return;
  const r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) / scale, y = (ev.clientY - r.top) / scale;
  const c = Math.floor(x / TILE), rw = Math.floor(y / TILE), i = rw * COLS + c;
  if (c >= 0 && c < COLS && rw >= 0 && rw < ROWS && !R.pathTiles.has(i)) R.sel = R.sel === i ? null : i; else R.sel = null;
  renderPanel();
});

// ---------- UI ----------
let bannerT;
function banner(t) { const b = document.getElementById("banner"); b.textContent = t; b.style.opacity = 1; clearTimeout(bannerT); bannerT = setTimeout(() => (b.style.opacity = 0), 2200); }
function bossBar() {
  const b = R.enemies.find((e) => e.alive && ENEMIES[e.k].boss), el = document.getElementById("bossbar");
  if (!b) { el.style.display = "none"; return; }
  el.style.display = "block"; document.getElementById("bossname").textContent = ENEMIES[b.k].name + (b.shield > 0 ? " 🛡️" : "");
  document.getElementById("bossfill").style.width = Math.min(100, (b.hp + b.shield) / b.max * 100) + "%";
}
function renderHUD() {
  document.getElementById("hud").innerHTML = `<span class="stat">💰 ${R.gold}</span><span class="stat">❤️ ${R.lives}</span>
    <span class="stat">🌊 ${R.endless ? `${R.cleared + 1} ♾️` : `${Math.min(R.cleared + 1, TOTAL_WAVES)}/${TOTAL_WAVES}`}</span><span class="grow"></span>
    <button onclick="R.speed=R.speed>=3?1:R.speed+1;renderHUD()">${R.speed}×</button>
    <button onclick="R.paused=!R.paused;renderHUD();renderOverlay()">${R.paused ? "▶" : "❚❚"}</button>`;
}
let panelKey = "";
function renderPanel() {
  const p = document.getElementById("panel"); panelKey = "";
  if (R.sel != null && R.towers.has(R.sel)) {
    const t = R.towers.get(R.sel), T = TOWERS[t.k], uc = t.l < 3 ? upCost(t.k, t.l) : null;
    p.innerHTML = `<div style="margin-bottom:6px"><b>${T.icon} ${T.name}</b> · Level ${t.l} <span class="muted">· dmg ${Math.round(tDmg(t.k, t.l))} · range ${Math.round(tRange(t.k, t.l))}</span></div>
      <div class="row"><button class="gold" id="upb" onclick="upgrade()" ${uc == null ? "disabled" : ""}>${uc == null ? "Max level" : `Upgrade · ${uc}💰`}</button>
      <button onclick="sell()">Sell · ${Math.floor(t.inv * 0.6)}💰</button><button onclick="R.sel=null;renderPanel()">Close</button></div>`;
  } else if (R.sel != null) {
    p.innerHTML = `<div class="row">${Object.entries(TOWERS).map(([k, T]) => `<button class="tb" data-k="${k}" onclick="build('${k}')"><i>${T.icon}</i>${T.short}<small>${buildCost(k)}💰</small></button>`).join("")}</div>
      <div class="muted" style="margin-top:6px;text-align:center">Tap a tower to build it here.</div>`;
  } else if (R.phase === "building") {
    p.innerHTML = `<button class="gold" style="width:100%;padding:14px;font-size:17px" onclick="startWave()">${R.cleared + 1 === TOTAL_WAVES && !R.endless ? "⚔️ Start the final wave" : `⚔️ Start wave ${R.cleared + 1}`}</button>
      <div class="muted" style="margin-top:8px;text-align:center">Tap an empty tile to build. ${R.taken.length ? `Boons: ${R.taken.map((c) => c.title).join(", ")}` : ""}</div>`;
  } else {
    p.innerHTML = `<div class="muted" style="text-align:center;padding-top:14px">Wave ${R.wave} in progress. You can still tap tiles to build and upgrade.</div>`;
  }
  updatePanelAfford();
}
function updatePanelAfford() {
  document.querySelectorAll(".tb").forEach((b) => (b.disabled = R.gold < buildCost(b.dataset.k)));
  const u = document.getElementById("upb"); if (u) { const t = R.towers.get(R.sel); u.disabled = !t || t.l >= 3 || R.gold < upCost(t.k, t.l); }
  const key = R.phase + R.sel; if (panelKey && key !== panelKey) renderPanel(); panelKey = key;
}
function renderAll() { renderHUD(); renderPanel(); }
function renderOverlay() {
  const ov = document.getElementById("ov");
  if (!R) {
    ov.style.display = "flex";
    ov.innerHTML = `<h1>🏰 RAMPART</h1><p class="muted" style="text-align:center;max-width:380px">Hold the gate for 12 waves. Build towers, pick a boon after every wave, and beat the Ashen Warden (wave 6) and the Hollow Colossus (wave 12).</p>
      <button class="gold wide" style="padding:16px;font-size:18px" onclick="newRun()">New run</button>
      ${meta.wins ? `<button class="wide" onclick="newRun(true)">♾️ Endless run</button>` : `<p class="muted">Win once to unlock Endless mode.</p>`}
      <p class="muted">Best: wave ${meta.best}/${TOTAL_WAVES} · Wins: ${meta.wins}${meta.endless ? ` · Endless best: wave ${meta.endless}` : ""} · 💎 ${meta.shards} shards</p>
      <h2>Relics</h2>${Object.entries(RELICS).map(([k, r]) => `<div class="card"><b>${r.name}</b><span class="muted">${r.detail}</span>
        <div style="margin-top:8px">${has(k) ? "✅ Owned" : `<button ${meta.shards < r.cost ? "disabled" : ""} onclick="buyRelic('${k}')">Buy · 💎 ${r.cost}</button>`}</div></div>`).join("")}
      <h2>Theme</h2><div class="themes">${Object.entries(THEMES).map(([k, t]) => `<button class="${meta.theme === k ? "on" : ""}" style="background:${t.tile};color:${t.accent}" onclick="meta.theme='${k}';saveMeta();renderOverlay()">${t.name}</button>`).join("")}</div>
      <p class="muted" style="text-align:center">You earn 2 shards per wave cleared and 30 for a win.</p>`;
    return;
  }
  if (R.phase === "choosing") {
    ov.style.display = "flex";
    ov.innerHTML = `<h2>${R.offerTitle}</h2>${R.offered.map((c, i) => `<div class="card ${c.rare ? "rare" : ""}" onclick="pick(${i})"><span class="tag">${c.rare ? "RARE" : "COMMON"}</span><b>${c.title}</b><span class="muted">${c.detail}</span></div>`).join("")}
      ${R.rerolls ? `<button class="wide" onclick="reroll()">🔄 Reroll (${R.rerolls})</button>` : ""}`;
    return;
  }
  if (R.phase === "won" || R.phase === "lost") {
    ov.style.display = "flex";
    ov.innerHTML = `<h1>${R.phase === "won" ? "🏆 Victory!" : "💀 The gate fell"}</h1><p>${R.phase === "won" ? "The Hollow Colossus is dust." : R.endless ? `Endless: you held for ${R.cleared} waves${R.cleared >= meta.endless ? " (best!)" : ""}.` : `You cleared ${R.cleared} of ${TOTAL_WAVES} waves.`}</p>
      <p>+💎 ${R.shardsEarned} shards</p>${R.phase === "won" ? `<button class="gold wide" onclick="goEndless()">♾️ Keep going (Endless)</button>` : ""}<button class="${R.phase === "won" ? "" : "gold "}wide" onclick="newRun(${R.endless})">Play again</button><button class="wide" onclick="R=null;renderOverlay()">Home</button>`;
    return;
  }
  if (R.paused) { ov.style.display = "flex"; ov.innerHTML = `<h1>Paused</h1><button class="gold wide" onclick="R.paused=false;renderHUD();renderOverlay()">Resume</button><button class="wide" onclick="R=null;renderOverlay()">Abandon run</button>`; return; }
  ov.style.display = "none";
}
function buyRelic(k) { const r = RELICS[k]; if (has(k) || meta.shards < r.cost) return; meta.shards -= r.cost; meta.relics.push(k); saveMeta(); renderOverlay(); }

layout();
// Build a run once to draw a demo board behind the menu, then go back to the menu.
newRun(); const PREVIEW = R; R = null; renderOverlay();
document.getElementById("hud").innerHTML = ""; document.getElementById("panel").innerHTML = "";
requestAnimationFrame(function idle() { if (!R) { R = PREVIEW; draw(); R = null; } requestAnimationFrame(idle); });
requestAnimationFrame(frame);
