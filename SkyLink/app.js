"use strict";
// SkyLink Arcade: the solo side of SkyLink, playable in a browser.
const $app = document.getElementById("app");
const load = (k, d) => { try { const v = localStorage.getItem("skylink." + k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem("skylink." + k, JSON.stringify(v)); } catch {} };
let toastT;
function toast(m) { const t = document.getElementById("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 1800); }
const buzz = (p) => { if (navigator.vibrate) navigator.vibrate(p); };
const fmt = (s) => { const m = Math.floor(s / 60), r = s - m * 60; return `${m}:${r < 10 ? "0" : ""}${r.toFixed(1)}`; };
function todayKey(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }

// ---------- seeded random ----------
function hashSeed(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
function rng(seed) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { next, int: (n) => Math.floor(next() * n), shuffle(arr) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; } };
}
const nbrs = (c, n) => { const r = Math.floor(c / n), k = c % n, o = []; if (r > 0) o.push(c - n); if (r < n - 1) o.push(c + n); if (k > 0) o.push(c - 1); if (k < n - 1) o.push(c + 1); return o; };
const adj = (a, b, n) => Math.abs(Math.floor(a / n) - Math.floor(b / n)) + Math.abs(a % n - b % n) === 1;
const touch = (a, b, n) => a !== b && Math.abs(Math.floor(a / n) - Math.floor(b / n)) <= 1 && Math.abs(a % n - b % n) <= 1;

// ---------- puzzle generators (ported from the app) ----------
function genCrowns(seed, n = 7) {
  const R = rng(seed);
  for (;;) {
    const crowns = placeCrowns(n, R);
    const regions = growRegions(n, crowns, R);
    for (let k = 0; k < 400; k++) {
      const other = altSolution(n, regions, crowns);
      if (!other) return { n, regions, solution: crowns };
      if (!breakAlt(other, crowns, n, regions, R)) break;
    }
  }
}
function placeCrowns(n, R) {
  const cols = [], used = Array(n).fill(false);
  const place = (row) => {
    if (row === n) return true;
    for (const c of R.shuffle([...Array(n).keys()])) {
      if (used[c] || (cols.length && Math.abs(cols[cols.length - 1] - c) <= 1)) continue;
      used[c] = true; cols.push(c);
      if (place(row + 1)) return true;
      cols.pop(); used[c] = false;
    }
    return false;
  };
  place(0); return cols;
}
function growRegions(n, crowns, R) {
  const reg = Array(n * n).fill(-1);
  crowns.forEach((c, r) => (reg[r * n + c] = r));
  let left = n * n - n;
  while (left > 0) {
    const fr = [];
    for (let c = 0; c < n * n; c++) if (reg[c] === -1) for (const m of nbrs(c, n)) if (reg[m] >= 0) fr.push([c, reg[m]]);
    const p = fr[R.int(fr.length)]; reg[p[0]] = p[1]; left--;
  }
  return reg;
}
function altSolution(n, reg, sol) {
  let found = null; const cols = [], uc = Array(n).fill(false), ur = Array(n).fill(false);
  const place = (row, prev) => {
    if (found) return;
    if (row === n) { if (cols.some((c, i) => c !== sol[i])) found = cols.slice(); return; }
    for (let c = 0; c < n; c++) {
      if (uc[c] || Math.abs(c - prev) <= 1) continue;
      const r = reg[row * n + c]; if (ur[r]) continue;
      uc[c] = ur[r] = true; cols.push(c); place(row + 1, c); cols.pop(); uc[c] = ur[r] = false;
    }
  };
  place(0, -10); return found;
}
function connected(reg, region, n) {
  const cells = reg.map((r, i) => (r === region ? i : -1)).filter((i) => i >= 0);
  if (!cells.length) return false;
  const seen = new Set([cells[0]]), st = [cells[0]];
  while (st.length) { const c = st.pop(); for (const m of nbrs(c, n)) if (reg[m] === region && !seen.has(m)) { seen.add(m); st.push(m); } }
  return seen.size === cells.length;
}
function breakAlt(other, crowns, n, reg, R) {
  const cand = R.shuffle(other.map((c, r) => (crowns[r] !== c ? r * n + c : -1)).filter((x) => x >= 0));
  for (const cell of cand) {
    const from = reg[cell];
    const opts = R.shuffle([...new Set(nbrs(cell, n).map((m) => reg[m]).filter((r) => r !== from))].sort());
    for (const to of opts) { reg[cell] = to; if (connected(reg, from, n)) return true; reg[cell] = from; }
  }
  return false;
}
function genTrail(seed, n = 6, clueCount = 8) {
  const R = rng(seed);
  let path = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) path.push(r * n + (r % 2 === 0 ? c : n - 1 - c));
  const N = path.length;
  for (let k = 0; k < N * 40; k++) {
    if (R.int(2) === 0) path.reverse();
    const end = path[N - 1], o = nbrs(end, n), pick = o[R.int(o.length)];
    if (pick === path[N - 2]) continue;
    const i = path.indexOf(pick);
    path = path.slice(0, i + 1).concat(path.slice(i + 1).reverse());
  }
  const m = clueCount, clues = Array(N).fill(0), spacing = (N - 1) / (m - 1), jitter = Math.max(0, Math.floor(spacing / 3));
  let prev = 0;
  for (let k = 0; k < m; k++) {
    let idx = k === 0 ? 0 : k === m - 1 ? N - 1 : Math.round(k * spacing) + (jitter ? R.int(2 * jitter + 1) - jitter : 0);
    if (k > 0 && k < m - 1) idx = Math.min(Math.max(idx, prev + 1), N - 1 - (m - 1 - k));
    clues[path[idx]] = k + 1; prev = idx;
  }
  return { n, clues, last: m, start: path[0] };
}
function genLanterns(seed, n = 5, taps = 7) {
  const R = rng(seed);
  for (;;) {
    const cells = R.shuffle([...Array(n * n).keys()]), lights = Array(n * n).fill(true);
    for (const c of cells.slice(0, taps)) pressLantern(c, lights, n);
    if (lights.includes(false)) return { n, start: lights, par: taps };
  }
}
function pressLantern(c, L, n) { L[c] = !L[c]; for (const m of nbrs(c, n)) L[m] = !L[m]; }

const PUZZLES = {
  crowns: { title: "Crowns", emoji: "👑", tag: "One crown per row, column and colour",
    rules: ["Place exactly one 👑 in every row, every column and every coloured area.", "Crowns can't touch each other, not even diagonally.", "Tap a square once to mark it ✕, twice for a crown, three times to clear it."] },
  trail: { title: "Trail", emoji: "🧵", tag: "Draw one line through every square",
    rules: ["Start on 1 and drag one unbroken line through every square on the board.", "Pass through the numbers in order and finish on the highest number.", "Drag back over your line to undo, or tap a square on it to cut the line there."] },
  lanterns: { title: "Lanterns", emoji: "🏮", tag: "Light every lantern",
    rules: ["Tapping a lantern flips it and the lanterns directly above, below, left and right of it.", "Light up every lantern on the board.", "Try to match par: the fewest taps that solve it."] },
};

// ---------- navigation ----------
let tab = "puzzles", view = null, loop = null;
function stopLoop() { if (loop) { clearInterval(loop); loop = null; } if (window.stopBoss) window.stopBoss(); }
function setTab(t) { stopLoop(); tab = t; view = null; document.body.classList.remove("playing"); render(); }
document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));
function open(v) { stopLoop(); view = v; document.body.classList.add("playing"); render(); window.scrollTo(0, 0); }
function back() { setTab(tab); }
function render() {
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  if (view) return view.render();
  ({ puzzles: renderPuzzles, bosses: renderBosses, trivia: renderTriviaHome, classic: renderClassic })[tab]();
}

// ---------- Puzzles tab ----------
function puzzleRecord(kind, day = todayKey()) { return load(`puz.${kind}.${day}`, null); }
function streak() {
  let s = 0; const d = new Date();
  for (;;) { const k = todayKey(d); if (["crowns", "trail", "lanterns"].every((p) => puzzleRecord(p, k))) { s++; d.setDate(d.getDate() - 1); } else break; }
  return s;
}
function renderPuzzles() {
  const day = todayKey();
  $app.innerHTML = `<h1>✈️ SkyLink Arcade</h1><p class="sub">Daily puzzles · ${day}${streak() ? ` · 🔥 ${streak()}-day streak` : ""}</p>
    ${Object.entries(PUZZLES).map(([k, p]) => { const r = puzzleRecord(k); return `
      <div class="card tapcard" onclick="openPuzzle('${k}')"><div class="em">${p.emoji}</div>
        <div class="grow"><b>${p.title}</b><div class="muted">${p.tag}</div></div>
        ${r ? `<span class="pill done">${fmt(r.time)}${r.taps ? ` · ${r.taps} taps` : ""}</span>` : `<span class="pill">Play</span>`}</div>`; }).join("")}
    <div class="card tapcard" onclick="openPuzzle(['crowns','trail','lanterns'][Math.floor(Math.random()*3)], true)"><div class="em">🎲</div>
      <div class="grow"><b>Practice puzzle</b><div class="muted">A random extra puzzle. Doesn't count for today.</div></div></div>
    <p class="muted">Everyone gets the same puzzles each day. In the iPhone app your times also swap with friends nearby, even with no internet.</p>`;
}
function openPuzzle(kind, practice) {
  const day = todayKey();
  const seed = practice ? (Math.random() * 2 ** 32) >>> 0 : hashSeed(`skylink.${kind}.${day}`);
  const done = practice ? null : puzzleRecord(kind);
  const st = { kind, practice, start: performance.now(), done: !!done, time: done ? done.time : 0 };
  if (kind === "crowns") { st.p = genCrowns(seed); st.marks = Array(49).fill(0); if (done) st.p.solution.forEach((c, r) => (st.marks[r * 7 + c] = 2)); }
  if (kind === "trail") { st.p = genTrail(seed); st.path = [st.p.start]; }
  if (kind === "lanterns") { st.p = genLanterns(seed); st.lights = st.p.start.slice(); st.taps = 0; if (done) { st.lights.fill(true); st.taps = done.taps; } }
  open({ render: () => renderPuzzle(st) });
  if (!st.done) loop = setInterval(() => { const t = document.getElementById("tm"); if (t) t.textContent = fmt((performance.now() - st.start) / 1000); }, 100);
}
function solved(st) {
  st.done = true; st.time = (performance.now() - st.start) / 1000; stopLoop(); buzz([20, 40, 60]);
  if (!st.practice) save(`puz.${st.kind}.${todayKey()}`, { time: st.time, taps: st.taps || 0 });
  toast(`Solved in ${fmt(st.time)}!`); render();
}
const REGION_COLORS = ["#ffb3ba", "#ffdfba", "#fff6a5", "#baffc9", "#bae1ff", "#d7c0ff", "#ffc6f1", "#c9f2ef"];
function renderPuzzle(st) {
  const P = PUZZLES[st.kind];
  let board = "";
  if (st.kind === "crowns") {
    const n = 7, crowns = st.marks.map((m, i) => (m === 2 ? i : -1)).filter((i) => i >= 0);
    const bad = new Set();
    for (let i = 0; i < crowns.length; i++) for (let j = i + 1; j < crowns.length; j++) {
      const a = crowns[i], b = crowns[j];
      if (Math.floor(a / n) === Math.floor(b / n) || a % n === b % n || st.p.regions[a] === st.p.regions[b] || touch(a, b, n)) { bad.add(a); bad.add(b); }
    }
    board = `<div class="board crowns" style="grid-template-columns:repeat(7,1fr)">${st.marks.map((m, i) => {
      const r = st.p.regions[i], b = [];
      if (i % n < n - 1 && st.p.regions[i + 1] !== r) b.push("border-right:3px solid #0b1530");
      if (i < n * (n - 1) && st.p.regions[i + n] !== r) b.push("border-bottom:3px solid #0b1530");
      return `<div class="cell ${bad.has(i) ? "bad" : ""}" style="background:${REGION_COLORS[r]};${b.join(";")}" onclick="crownTap(${i})">${m === 1 ? '<span class="x">✕</span>' : m === 2 ? "👑" : ""}</div>`;
    }).join("")}</div>`;
    window.crownTap = (i) => {
      if (st.done) return; st.marks[i] = (st.marks[i] + 1) % 3; buzz(5);
      const cr = st.marks.map((m, k) => (m === 2 ? k : -1)).filter((k) => k >= 0);
      const ok = cr.length === 7 && cr.every((a, x) => cr.every((b, y) => x === y || !(Math.floor(a / 7) === Math.floor(b / 7) || a % 7 === b % 7 || st.p.regions[a] === st.p.regions[b] || touch(a, b, 7))));
      if (ok) solved(st); else render();
    };
  }
  if (st.kind === "trail") {
    const n = st.p.n;
    board = `<div class="board trail" id="trail" style="grid-template-columns:repeat(${n},1fr)">${st.p.clues.map((c, i) =>
      `<div class="cell ${st.path.includes(i) ? "on" : ""}" data-i="${i}">${c ? `<span class="num">${c}</span>` : ""}</div>`).join("")}<svg id="trailsvg"></svg></div>`;
  }
  if (st.kind === "lanterns") {
    board = `<div class="board lanterns" style="grid-template-columns:repeat(5,1fr)">${st.lights.map((l, i) =>
      `<div class="cell ${l ? "lit" : ""}" onclick="lanternTap(${i})">${l ? "🏮" : "⚫️"}</div>`).join("")}</div>
      <p style="text-align:center">Taps: <b>${st.taps}</b> · Par: <b>${st.p.par}</b></p>`;
    window.lanternTap = (i) => { if (st.done) return; pressLantern(i, st.lights, 5); st.taps++; buzz(6); if (st.lights.every(Boolean)) solved(st); else render(); };
  }
  $app.innerHTML = `<div class="top"><button class="back" onclick="back()">‹ Back</button><b>${P.emoji} ${P.title}${st.practice ? " (practice)" : ""}</b>
    <span class="timer" id="tm">${st.done ? fmt(st.time) : fmt((performance.now() - st.start) / 1000)}</span></div>
    ${st.done ? `<div class="card" style="text-align:center"><b>Solved in ${fmt(st.time)} 🎉</b></div>` : ""}
    ${board}
    <div class="row">${st.kind === "lanterns" && !st.done ? `<button onclick="lanternReset()">Reset</button>` : ""}
      ${st.kind === "crowns" && !st.done ? `<button onclick="crownClear()">Clear board</button>` : ""}
      ${st.kind === "trail" && !st.done ? `<button onclick="trailReset()">Restart line</button>` : ""}</div>
    <div class="card"><b>How to play</b>${P.rules.map((r) => `<p class="muted" style="margin:6px 0">${r}</p>`).join("")}</div>`;
  window.lanternReset = () => { st.lights = st.p.start.slice(); st.taps = 0; render(); };
  window.crownClear = () => { st.marks.fill(0); render(); };
  window.trailReset = () => { st.path = [st.p.start]; render(); };
  if (st.kind === "trail") setupTrail(st);
}
function setupTrail(st) {
  const el = document.getElementById("trail"), n = st.p.n;
  const draw = () => {
    el.querySelectorAll(".cell").forEach((c) => c.classList.toggle("on", st.path.includes(+c.dataset.i)));
    const svg = document.getElementById("trailsvg"), w = el.clientWidth, cs = w / n;
    const pts = st.path.map((c) => `${(c % n + 0.5) * cs},${(Math.floor(c / n) + 0.5) * cs}`).join(" ");
    svg.setAttribute("viewBox", `0 0 ${w} ${w}`);
    svg.innerHTML = `<polyline points="${pts}" fill="none" stroke="#5ab0ff" stroke-width="${cs * 0.32}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const nextNum = () => Math.max(0, ...st.path.map((c) => st.p.clues[c])) + 1;
  const visit = (i) => {
    if (st.done || i == null) return;
    const L = st.path.length, last = st.path[L - 1];
    if (i === last) return;
    if (L >= 2 && i === st.path[L - 2]) { st.path.pop(); draw(); return; }
    if (st.path.includes(i)) return;
    if (!adj(last, i, n)) return;
    const clue = st.p.clues[i];
    if (clue && clue !== nextNum()) { buzz(30); return; }
    st.path.push(i); buzz(4); draw();
    if (st.path.length === n * n && st.p.clues[i] === st.p.last) solved(st);
  };
  const cellAt = (x, y) => { const t = document.elementFromPoint(x, y); const c = t && t.closest(".cell"); return c && el.contains(c) ? +c.dataset.i : null; };
  let down = false;
  el.addEventListener("pointerdown", (e) => {
    if (st.done) return; down = true; el.setPointerCapture(e.pointerId);
    const i = cellAt(e.clientX, e.clientY); if (i == null) return;
    const k = st.path.indexOf(i);
    if (k >= 0) { st.path = st.path.slice(0, k + 1); draw(); } else visit(i);
  });
  el.addEventListener("pointermove", (e) => { if (down) visit(cellAt(e.clientX, e.clientY)); });
  const up = () => (down = false); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  requestAnimationFrame(draw);
}

// ---------- Bosses tab (fight itself is in boss.js) ----------
const BOSSES = [
  { id: "thunderhead", title: "Thunderhead", emoji: "⛈️", diff: "Normal", blurb: "A grumpy storm cloud. Watch the ground for lightning." },
  { id: "ironGull", title: "The Iron Gull", emoji: "🦅", diff: "Hard", blurb: "A clockwork seabird that fires feather fans and dive-bombs." },
  { id: "wyrm", title: "Jet Stream Wyrm", emoji: "🐉", diff: "Brutal", blurb: "A sky serpent that fills the air with spirals." },
];
function renderBosses() {
  $app.innerHTML = `<h1>⚔️ Boss fights</h1><p class="sub">Your plane fires by itself. Drag anywhere to fly, dodge everything, win fast. Each hit adds 5 seconds.</p>
    ${BOSSES.map((b) => { const best = load("boss." + b.id, null); return `<div class="card tapcard" onclick="openBoss('${b.id}')"><div class="em">${b.emoji}</div>
      <div class="grow"><b>${b.title}</b> <span class="pill">${b.diff}</span><div class="muted">${b.blurb}</div></div>
      ${best != null ? `<span class="pill done">${fmt(best / 100)}</span>` : ""}</div>`; }).join("")}`;
}
function openBoss(id) { open({ render: () => window.renderBossFight(BOSSES.find((b) => b.id === id)) }); }

// ---------- Trivia ----------
const CATS = { aviation: "✈️ Aviation", geography: "🗺️ Geography", science: "🔬 Science", space: "🪐 Space", history: "🏛️ History", nature: "🐾 Animals & Nature", food: "🍜 Food", sports: "🏅 Sports & Games", arts: "🎨 Arts & Books", numbers: "🔢 Numbers" };
let triviaCat = null;
function renderTriviaHome() {
  const best = load("trivia.best", 0);
  $app.innerHTML = `<h1>❓ Sky Trivia</h1><p class="sub">10 questions, 15 seconds each. A right answer is worth 500, plus up to 500 more for speed.</p>
    <div class="card"><b>Topic</b><div class="seg"><button class="${triviaCat ? "" : "on"}" onclick="triviaCat=null;render()">🌍 Everything</button>
      ${Object.entries(CATS).map(([k, v]) => `<button class="${triviaCat === k ? "on" : ""}" onclick="triviaCat='${k}';render()">${v}</button>`).join("")}</div></div>
    <button class="primary wide" onclick="startTrivia()">Start</button>
    ${best ? `<p class="muted" style="text-align:center">Best score: ${best.toLocaleString()}</p>` : ""}`;
}
function startTrivia() {
  const pool = TRIVIA.filter((q) => !triviaCat || q[0] === triviaCat);
  const qs = pool.slice().sort(() => Math.random() - 0.5).slice(0, 10).map((q) => {
    const order = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    return { cat: q[0], prompt: q[1], choices: order.map((i) => q[2][i]), answer: order.indexOf(0) };
  });
  const st = { qs, i: 0, score: 0, right: 0, picked: null, t0: performance.now() };
  open({ render: () => renderTriviaQ(st) });
  startQ(st);
}
function startQ(st) {
  st.picked = null; st.t0 = performance.now(); stopLoop();
  loop = setInterval(() => {
    const el = (performance.now() - st.t0) / 1000, b = document.getElementById("tbar");
    if (b) b.style.width = `${Math.max(0, 100 - el / 15 * 100)}%`;
    if (el >= 15 && st.picked == null) pick(st, -1);
  }, 50);
}
function pick(st, k) {
  if (st.picked != null) return;
  clearInterval(loop); loop = null;
  const q = st.qs[st.i], el = (performance.now() - st.t0) / 1000;
  st.picked = k; st.gained = 0;
  if (k === q.answer) { st.gained = 500 + Math.round(500 * (1 - Math.min(1, el / 15))); st.score += st.gained; st.right++; buzz(15); } else buzz([30, 30, 30]);
  render();
}
function nextQ(st) { st.i++; if (st.i >= st.qs.length) { save("trivia.best", Math.max(load("trivia.best", 0), st.score)); render(); } else { render(); startQ(st); } }
function renderTriviaQ(st) {
  if (st.i >= st.qs.length) {
    $app.innerHTML = `<div class="card" style="text-align:center"><h2>Final score</h2><h1>${st.score.toLocaleString()}</h1>
      <p>${st.right} of ${st.qs.length} right</p><div class="row"><button class="primary" onclick="startTrivia()">Play again</button><button onclick="back()">Done</button></div></div>`;
    return;
  }
  const q = st.qs[st.i];
  window._st = st;
  $app.innerHTML = `<div class="top"><button class="back" onclick="back()">‹ Quit</button><b>${st.i + 1} / ${st.qs.length}</b><b>${st.score.toLocaleString()}</b></div>
    <div class="bar"><div id="tbar" style="width:${st.picked == null ? 100 : 0}%"></div></div>
    <p class="muted">${CATS[q.cat]}</p><h2>${q.prompt}</h2>
    ${q.choices.map((c, k) => `<button class="choice ${st.picked != null && k === q.answer ? "right" : ""} ${st.picked === k && k !== q.answer ? "wrong" : ""}" onclick="pick(_st,${k})">${c}</button>`).join("")}
    ${st.picked != null ? `<p style="text-align:center">${st.picked === q.answer ? `✅ +${st.gained}` : st.picked === -1 ? "⏰ Time's up" : "❌ Not quite"}</p>
      <button class="primary wide" onclick="nextQ(_st)">${st.i + 1 < st.qs.length ? "Next question" : "See score"}</button>` : ""}`;
}

// ---------- Classic: Tic-Tac-Toe and Connect Four ----------
let classicMode = "cpu";
function renderClassic() {
  const w = load("classic.wins", { ttt: 0, c4: 0 });
  $app.innerHTML = `<h1>🎲 Classic</h1><p class="sub">In the app you play these with people nearby. Here you can play the computer, or pass one phone around.</p>
    <div class="seg"><button class="${classicMode === "cpu" ? "on" : ""}" onclick="classicMode='cpu';render()">🤖 vs computer</button>
      <button class="${classicMode === "pass" ? "on" : ""}" onclick="classicMode='pass';render()">👥 Pass and play</button></div>
    <div class="card tapcard" onclick="openTTT()"><div class="em">❌</div><div class="grow"><b>Tic-Tac-Toe</b><div class="muted">Three in a row. The computer never loses, so a draw is a good result.</div></div>${w.ttt ? `<span class="pill done">${w.ttt} wins</span>` : ""}</div>
    <div class="card tapcard" onclick="openC4()"><div class="em">🔴</div><div class="grow"><b>Connect Four</b><div class="muted">Drop discs, get four in a line.</div></div>${w.c4 ? `<span class="pill done">${w.c4} wins</span>` : ""}</div>`;
}
const TTT_LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const tttWinner = (b) => { for (const [a, c, d] of TTT_LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.every(Boolean) ? "draw" : null; };
function tttBest(b, me) {
  const op = me === "X" ? "O" : "X";
  const score = (bb, turn, depth) => {
    const w = tttWinner(bb); if (w === me) return 10 - depth; if (w === op) return depth - 10; if (w) return 0;
    let best = turn === me ? -99 : 99;
    for (let i = 0; i < 9; i++) if (!bb[i]) { bb[i] = turn; const s = score(bb, turn === me ? op : me, depth + 1); bb[i] = null; best = turn === me ? Math.max(best, s) : Math.min(best, s); }
    return best;
  };
  let best = -99, moves = [];
  for (let i = 0; i < 9; i++) if (!b[i]) { b[i] = me; const s = score(b, op, 1); b[i] = null; if (s > best) { best = s; moves = [i]; } else if (s === best) moves.push(i); }
  return moves[Math.floor(Math.random() * moves.length)];
}
let tttFirst = "X";
function openTTT() {
  const st = { b: Array(9).fill(null), turn: tttFirst, cpu: classicMode === "cpu" ? "O" : null };
  tttFirst = tttFirst === "X" ? "O" : "X";
  const play = (i) => {
    if (st.b[i] || tttWinner(st.b)) return;
    st.b[i] = st.turn; st.turn = st.turn === "X" ? "O" : "X"; buzz(6);
    const w = tttWinner(st.b);
    if (w === "X" && st.cpu) { const s = load("classic.wins", { ttt: 0, c4: 0 }); s.ttt++; save("classic.wins", s); }
    render();
    if (!w && st.cpu && st.turn === st.cpu) setTimeout(() => play(tttBest(st.b, st.cpu)), 350);
  };
  window.tttPlay = (i) => { if (st.cpu && st.turn === st.cpu) return; play(i); };
  open({ render: () => {
    const w = tttWinner(st.b);
    $app.innerHTML = `<div class="top"><button class="back" onclick="back()">‹ Back</button><b>Tic-Tac-Toe</b><span></span></div>
      <h2 style="text-align:center">${w ? (w === "draw" ? "Draw 🤝" : st.cpu ? (w === "X" ? "You win! 🎉" : "Computer wins") : `${w} wins! 🎉`) : st.cpu ? (st.turn === "X" ? "Your move (❌)" : "Computer thinking…") : `${st.turn === "X" ? "❌" : "⭕️"} to move`}</h2>
      <div class="board ttt" style="grid-template-columns:repeat(3,1fr);width:min(100%,340px);gap:8px">${st.b.map((v, i) => `<div class="cell" onclick="tttPlay(${i})">${v === "X" ? "❌" : v === "O" ? "⭕️" : ""}</div>`).join("")}</div>
      ${w ? `<button class="primary wide" onclick="openTTT()">Rematch</button>` : ""}`;
  } });
  if (st.cpu && st.turn === st.cpu) setTimeout(() => play(tttBest(st.b, st.cpu)), 400);
}
// Connect Four: 7 columns × 6 rows, row 0 at the top.
const C4W = 7, C4H = 6;
function c4Drop(b, col, p) { for (let r = C4H - 1; r >= 0; r--) if (!b[r * C4W + col]) { b[r * C4W + col] = p; return r; } return -1; }
function c4Win(b) {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < C4H; r++) for (let c = 0; c < C4W; c++) {
    const p = b[r * C4W + c]; if (!p) continue;
    for (const [dr, dc] of dirs) {
      const cells = [0, 1, 2, 3].map((k) => [r + dr * k, c + dc * k]);
      if (cells.every(([rr, cc]) => rr >= 0 && rr < C4H && cc >= 0 && cc < C4W && b[rr * C4W + cc] === p)) return { p, cells: cells.map(([rr, cc]) => rr * C4W + cc) };
    }
  }
  return b.every(Boolean) ? { p: "draw", cells: [] } : null;
}
function c4Eval(b, me) {
  let s = 0; const op = me === 1 ? 2 : 1;
  for (let r = 0; r < C4H; r++) if (b[r * C4W + 3] === me) s += 3;
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < C4H; r++) for (let c = 0; c < C4W; c++) for (const [dr, dc] of dirs) {
    let m = 0, o = 0, ok = true;
    for (let k = 0; k < 4; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr >= C4H || cc < 0 || cc >= C4W) { ok = false; break; } const v = b[rr * C4W + cc]; if (v === me) m++; else if (v === op) o++; }
    if (!ok || (m && o)) continue;
    s += m === 3 ? 6 : m === 2 ? 2 : 0; s -= o === 3 ? 8 : o === 2 ? 2 : 0;
  }
  return s;
}
function c4Best(b, me, depth = 5) {
  const op = me === 1 ? 2 : 1, order = [3, 2, 4, 1, 5, 0, 6];
  const nega = (bb, d, turn, a, beta) => {
    const w = c4Win(bb);
    if (w) return w.p === "draw" ? 0 : (w.p === me ? 1000 + d : -1000 - d) * (turn === me ? 1 : -1);
    if (d === 0) return c4Eval(bb, me) * (turn === me ? 1 : -1);
    let best = -1e9;
    for (const c of order) {
      const r = c4Drop(bb, c, turn); if (r < 0) continue;
      const v = -nega(bb, d - 1, turn === 1 ? 2 : 1, -beta, -a); bb[r * C4W + c] = 0;
      if (v > best) best = v; if (best > a) a = best; if (a >= beta) break;
    }
    return best;
  };
  let best = -1e9, move = 3;
  for (const c of order) { const r = c4Drop(b, c, me); if (r < 0) continue; const v = -nega(b, depth - 1, op, -1e9, 1e9); b[r * C4W + c] = 0; if (v > best) { best = v; move = c; } }
  return move;
}
let c4First = 1;
function openC4() {
  const st = { b: Array(C4W * C4H).fill(0), turn: c4First, cpu: classicMode === "cpu" ? 2 : 0 };
  c4First = c4First === 1 ? 2 : 1;
  const play = (col) => {
    if (c4Win(st.b)) return;
    if (c4Drop(st.b, col, st.turn) < 0) return;
    st.turn = st.turn === 1 ? 2 : 1; buzz(8);
    const w = c4Win(st.b);
    if (w && w.p === 1 && st.cpu) { const s = load("classic.wins", { ttt: 0, c4: 0 }); s.c4++; save("classic.wins", s); }
    render();
    if (!w && st.cpu && st.turn === st.cpu) setTimeout(() => play(c4Best(st.b, st.cpu)), 300);
  };
  window.c4Play = (i) => { if (st.cpu && st.turn === st.cpu) return; play(i % C4W); };
  open({ render: () => {
    const w = c4Win(st.b), win = new Set(w ? w.cells : []);
    const name = (p) => (p === 1 ? "🔴" : "🟡");
    $app.innerHTML = `<div class="top"><button class="back" onclick="back()">‹ Back</button><b>Connect Four</b><span></span></div>
      <h2 style="text-align:center">${w ? (w.p === "draw" ? "Draw 🤝" : st.cpu ? (w.p === 1 ? "You win! 🎉" : "Computer wins") : `${name(w.p)} wins! 🎉`) : st.cpu ? (st.turn === 1 ? "Your move 🔴" : "Computer thinking…") : `${name(st.turn)} to move`}</h2>
      <div class="board c4" style="grid-template-columns:repeat(7,1fr)">${st.b.map((v, i) => `<div class="cell ${v ? "p" + v : ""} ${win.has(i) ? "win" : ""}" onclick="c4Play(${i})"></div>`).join("")}</div>
      <p class="muted" style="text-align:center">Tap a column to drop a disc.</p>
      ${w ? `<button class="primary wide" onclick="openC4()">Rematch</button>` : ""}`;
  } });
  if (st.cpu && st.turn === st.cpu) setTimeout(() => play(3), 400);
}

render();
