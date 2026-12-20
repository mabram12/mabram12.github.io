"use strict";
// Wobble: hum telephone. Each player hears only the previous hum, copies it, and the reveal shows how the tune wobbled.
const $ = (s) => document.querySelector(s);
const app = $("#app");
const store = {
  get: (k, d) => { try { const v = localStorage.getItem("wobble." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("wobble." + k, JSON.stringify(v)); } catch {} },
};
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const COLORS = ["#ff5d8f", "#ffb020", "#3ddc97", "#4cc9f0", "#9b5de5", "#f15bb5", "#fee440", "#00bbf9", "#00f5d4", "#ff8c42", "#a0e426", "#ef476f"];
const MODES = {
  classic: { name: "Classic", icon: "🌀", desc: "Copy the hum you hear as closely as you can. See how far the tune drifts." },
  saboteur: { name: "Saboteur", icon: "🕵️", desc: "One player is secretly told to change the tune a little. Can the group catch them?", min: 4 },
  secret: { name: "Secret Song", icon: "🤫", desc: "The first player hums a famous tune from a secret title. The last player has to name it.", min: 3 },
};
const LENGTHS = { easy: [5, "Easy"], medium: [7, "Medium"], hard: [9, "Hard"] };
const MAX_SECONDS = 12;
// Pro features are unlocked on the web version (the iOS app sells them).
const PRO = true;

let ctx = null;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// ---------- Synth ----------
let playing = [];
function stopAll() { playing.forEach((n) => { try { n.stop(); } catch {} }); playing = []; }
function playTune(tune, bpm = 104) {
  const c = audio(); stopAll();
  const beat = 60 / bpm; let t = c.currentTime + 0.08;
  for (const [m, b] of tune) {
    const o = c.createOscillator(), g = c.createGain(), o2 = c.createOscillator(), g2 = c.createGain();
    o.type = "triangle"; o.frequency.value = Pitch.midiToHz(m); o2.type = "sine"; o2.frequency.value = Pitch.midiToHz(m) * 2; g2.gain.value = 0.25;
    const d = b * beat;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.02); g.gain.setValueAtTime(0.28, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.001, t + d * 0.95);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(c.destination);
    o.start(t); o2.start(t); o.stop(t + d); o2.stop(t + d); playing.push(o, o2);
    t += d;
  }
  return (t - c.currentTime) * 1000;
}
function playSamples(samples, sr) {
  const c = audio(); stopAll();
  const buf = c.createBuffer(1, samples.length, sr); buf.getChannelData(0).set(samples);
  const src = c.createBufferSource(), g = c.createGain(); g.gain.value = 1.6;
  src.buffer = buf; src.connect(g); g.connect(c.destination); src.start(); playing.push(src);
  return (samples.length / sr) * 1000;
}
const tuneToNotes = (tune, bpm = 104) => { let t = 0; return tune.map(([m, b]) => { const n = { midi: m, t, dur: (b * 60) / bpm }; t += n.dur; return n; }); };

// ---------- Recording ----------
let mic = null;
async function getMic() {
  if (mic && mic.stream.active) return mic;
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
  const c = audio(), src = c.createMediaStreamSource(stream);
  const proc = c.createScriptProcessor(2048, 1, 1), sink = c.createGain(); sink.gain.value = 0;
  src.connect(proc); proc.connect(sink); sink.connect(c.destination);
  mic = { stream, proc, chunks: null };
  proc.onaudioprocess = (e) => { if (mic.chunks) mic.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
  return mic;
}
function joinChunks(chunks) { const n = chunks.reduce((s, c) => s + c.length, 0), out = new Float32Array(n); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out; }

// ---------- Drawing ----------
function rollSVG(notes, { color = "#fff", ref = null, h = 90, ghost = null } = {}) {
  if (!notes || !notes.length) return `<svg viewBox="0 0 300 ${h}" class="roll"><text x="150" y="${h / 2 + 5}" text-anchor="middle" fill="rgba(255,255,255,.5)" font-size="13">No tune heard</text></svg>`;
  const cen = Pitch.centre(notes), end = notes[notes.length - 1].t + notes[notes.length - 1].dur, t0 = notes[0].t, span = Math.max(0.5, end - t0);
  const y = (v) => h / 2 - Math.max(-11, Math.min(11, v)) * (h / 26);
  let g = "";
  if (ghost && ghost.length) {
    const gc = Pitch.centre(ghost), ge = ghost[ghost.length - 1].t + ghost[ghost.length - 1].dur, g0 = ghost[0].t, gs = Math.max(0.5, ge - g0);
    g = ghost.map((n, i) => `<rect x="${((n.t - g0) / gs) * 292 + 4}" y="${y(gc[i]) - 3}" width="${Math.max(4, (n.dur / gs) * 292 - 2)}" height="6" rx="3" fill="rgba(255,255,255,.16)"/>`).join("");
  }
  const r = notes.map((n, i) => `<rect x="${((n.t - t0) / span) * 292 + 4}" y="${y(cen[i]) - 4}" width="${Math.max(5, (n.dur / span) * 292 - 2)}" height="8" rx="4" fill="${color}"/>`).join("");
  return `<svg viewBox="0 0 300 ${h}" class="roll">${g}${r}</svg>`;
}

// ---------- State ----------
let S = {
  screen: "home",
  players: store.get("players", ["", "", "", ""]),
  mode: store.get("mode", "classic"),
  length: store.get("length", "medium"),
  scores: {},
  round: 0,
};
let G = null; // the current game

function go(screen) { stopAll(); S.screen = screen; render(); window.scrollTo(0, 0); }
function render() { ({ home, setup, pass, turn, vote, guess, reveal, scores, how })[S.screen](); }

function home() {
  app.innerHTML = `<div class="hero"><div class="logo">${"WOBBLE".split("").map((c, i) => `<span style="animation-delay:${i * 0.08}s;color:${COLORS[i]}">${c}</span>`).join("")}</div>
    <p class="tag">The hum telephone. Pass one phone around, copy the tune you hear, and watch it wobble.</p></div>
    <button class="big" onclick="go('setup')">Start a game</button>
    <button class="ghost" onclick="go('how')">How to play</button>
    <div class="stats">${store.get("games", 0) ? `${store.get("games", 0)} games played` : "3 to 12 players · one phone · no sign-up"}</div>`;
}
function how() {
  app.innerHTML = `<button class="back" onclick="go('home')">‹ Back</button><h1>How to play</h1>
    <ol class="how"><li>Everyone sits in a circle with one phone.</li>
    <li>The first player hears a short tune and hums it back.</li>
    <li>The next player hears <b>only that hum</b>, once, and hums what they heard.</li>
    <li>Keep passing until everyone has hummed.</li>
    <li>The reveal plays the whole chain and shows how the tune changed at every step. You score for copying faithfully.</li></ol>
    ${Object.values(MODES).map((m) => `<div class="card"><b>${m.icon} ${m.name}</b><p>${m.desc}</p></div>`).join("")}
    <p class="small">Tip: hum on "doo" or "da" with a clear start to each note. Wobble works in any key or octave, so low and high voices score the same.</p>`;
}
function setup() {
  const ps = S.players;
  app.innerHTML = `<button class="back" onclick="go('home')">‹ Back</button><h1>New game</h1>
    <div class="sec">Mode</div><div class="modes">${Object.entries(MODES).map(([k, m]) => `<button class="mode ${S.mode === k ? "on" : ""}" onclick="S.mode='${k}';store.set('mode','${k}');setup()"><span>${m.icon}</span>${m.name}</button>`).join("")}</div>
    <p class="small">${MODES[S.mode].desc}</p>
    ${S.mode !== "secret" ? `<div class="sec">Tune length</div><div class="seg">${Object.entries(LENGTHS).map(([k, [, l]]) => `<button class="${S.length === k ? "on" : ""}" onclick="S.length='${k}';store.set('length','${k}');setup()">${l}</button>`).join("")}</div>` : ""}
    <div class="sec">Players, in passing order</div>
    <div class="players">${ps.map((p, i) => `<div class="prow"><span class="dot" style="background:${COLORS[i % COLORS.length]}"></span><input value="${esc(p)}" placeholder="Player ${i + 1}" oninput="S.players[${i}]=this.value" maxlength="16">${ps.length > 2 ? `<button class="x" onclick="S.players.splice(${i},1);setup()">✕</button>` : ""}</div>`).join("")}</div>
    ${ps.length < (PRO ? 12 : 5) ? `<button class="ghost" onclick="S.players.push('');setup()">＋ Add player</button>` : ""}
    <div id="err" class="err"></div>
    <button class="big" onclick="startGame()">Let's wobble</button>`;
}
function startGame() {
  const names = S.players.map((p, i) => p.trim() || `Player ${i + 1}`);
  const min = MODES[S.mode].min || 2;
  if (names.length < min) { $("#err").textContent = `${MODES[S.mode].name} needs at least ${min} players.`; return; }
  store.set("players", S.players);
  const order = names.map((n, i) => ({ name: n, color: COLORS[i % COLORS.length] }));
  // Rotate who starts each round so everyone gets a turn at the hard end.
  for (let r = 0; r < S.round % order.length; r++) order.push(order.shift());
  let seed, title = null, choices = null;
  if (S.mode === "secret") {
    const pick = SONGS[Math.floor(Math.random() * SONGS.length)]; seed = pick[1]; title = pick[0];
    const others = SONGS.filter((s) => s !== pick).sort(() => Math.random() - 0.5).slice(0, 3).map((s) => s[0]);
    choices = [title, ...others].sort(() => Math.random() - 0.5);
  } else seed = randomTune(LENGTHS[S.length][0]);
  const saboteur = S.mode === "saboteur" ? 1 + Math.floor(Math.random() * (order.length - 1)) : -1;
  G = { mode: S.mode, order, seed, seedNotes: tuneToNotes(seed), title, choices, saboteur, idx: 0, takes: [], heard: 0, vote: null, guess: null };
  S.round++;
  go("pass");
}
function pass() {
  const p = G.order[G.idx], first = G.idx === 0;
  let brief = first ? (G.mode === "secret" ? "You'll get a secret song title. Hum it from memory so the next player can copy it." : "You'll hear a short tune. Hum it back as closely as you can.")
    : `You'll hear ${esc(G.order[G.idx - 1].name)}'s hum once. Copy it as closely as you can.`;
  if (G.idx === G.saboteur) brief = `<span class="sab">🕵️ You are the saboteur.</span> Change the tune a little: a note or two, not so much that you get caught. Then act innocent.`;
  else if (G.mode === "saboteur") brief += `<br><span class="small">One of you is a saboteur. Listen carefully.</span>`;
  app.innerHTML = `<div class="pass" style="--c:${p.color}"><div class="step">Turn ${G.idx + 1} of ${G.order.length}</div>
    <div class="pass-name">Pass to<br><b>${esc(p.name)}</b></div>
    <p class="small">Everyone else, look away.</p>
    <button class="big" onclick="go('turn')" style="background:${p.color}">I'm ${esc(p.name)}</button></div>`;
  G.brief = brief; G.heard = 0;
}
function turn() {
  const p = G.order[G.idx], first = G.idx === 0, prev = G.takes[G.idx - 1];
  const canListen = G.heard < 1 || (first && G.mode !== "secret" && G.heard < 2);
  const listenBtn = first && G.mode === "secret"
    ? `<div class="secret">🤫 Your song:<b>${esc(G.title)}</b><button class="ghost" onclick="playTune(G.seed)">Remind me how it goes</button></div>`
    : `<button class="listen" ${canListen ? "" : "disabled"} onclick="listen()">${G.heard ? "🔁 Listen again" : "▶︎ Listen"}</button>
       <div class="small">${first ? (G.heard < 2 ? `${2 - G.heard} listen${2 - G.heard === 1 ? "" : "s"} left` : "No listens left") : (G.heard ? "That was your one listen" : "You can only listen once")}</div>`;
  app.innerHTML = `<div class="turn" style="--c:${p.color}"><div class="step">${esc(p.name)} · turn ${G.idx + 1} of ${G.order.length}</div>
    <p class="brief">${G.brief}</p>
    ${listenBtn}
    <canvas id="live" width="600" height="160"></canvas>
    <button id="rec" class="rec" ${!first && !G.heard ? "disabled" : ""} onclick="toggleRec()"><span></span>Tap to hum</button>
    <div id="timer" class="small">Up to ${MAX_SECONDS} seconds</div>
    <div id="err" class="err"></div></div>`;
  drawLive([]);
}
async function listen() {
  audio(); G.heard++;
  const first = G.idx === 0;
  const ms = first ? playTune(G.seed) : playSamples(G.takes[G.idx - 1].samples, G.takes[G.idx - 1].sr);
  turn();
  const b = $(".listen"); if (b) { b.disabled = true; b.textContent = "🔊 Playing…"; }
  setTimeout(() => { if (S.screen === "turn" && $(".listen")) turn(); }, ms + 100);
}
let recState = null;
async function toggleRec() {
  if (recState) return finishRec();
  stopAll();
  try { await getMic(); } catch (e) { $("#err").textContent = "Wobble needs the microphone to hear you hum. Allow it in your browser settings and try again."; return; }
  mic.chunks = []; recState = { start: performance.now(), trace: [] };
  const btn = $("#rec"); btn.classList.add("on"); btn.innerHTML = "<span></span>Done";
  const l = $(".listen"); if (l) l.disabled = true;
  tick();
}
function tick() {
  if (!recState) return;
  const el = (performance.now() - recState.start) / 1000;
  $("#timer").textContent = `${el.toFixed(1)} s`;
  const recent = mic.chunks.slice(-3);
  if (recent.length) {
    const ct = Pitch.contour(joinChunks(recent), audio().sampleRate);
    const v = ct.midi.filter((m) => m != null);
    recState.trace.push(v.length ? Pitch.median(v.slice(-4)) : null);
    drawLive(recState.trace);
  }
  if (el >= MAX_SECONDS) return finishRec();
  recState.raf = requestAnimationFrame(tick);
}
function drawLive(trace) {
  const cv = $("#live"); if (!cv) return; const g = cv.getContext("2d"), W = cv.width, H = cv.height;
  g.clearRect(0, 0, W, H); g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 1;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, (H * i) / 6); g.lineTo(W, (H * i) / 6); g.stroke(); }
  const vals = trace.filter((v) => v != null); if (!vals.length) return;
  const mid = Pitch.median(vals), step = W / Math.max(120, trace.length);
  g.strokeStyle = getComputedStyle(document.querySelector(".turn")).getPropertyValue("--c") || "#fff"; g.lineWidth = 6; g.lineCap = "round";
  g.beginPath(); let pen = false;
  trace.forEach((v, i) => { if (v == null) { pen = false; return; } const x = i * step, y = H / 2 - Math.max(-12, Math.min(12, v - mid)) * (H / 28); pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true; });
  g.stroke();
}
function finishRec() {
  cancelAnimationFrame(recState.raf);
  const samples = joinChunks(mic.chunks); mic.chunks = null; recState = null;
  const sr = audio().sampleRate;
  // Trim leading/trailing silence so the next player isn't waiting.
  const trimmed = trim(samples, sr);
  const { notes } = Pitch.analyse(trimmed, sr);
  if (notes.length < 2) { turn(); $("#err").textContent = "Wobble couldn't hear a tune there. Hum a little louder, closer to the phone, and try again."; return; }
  G.pendingTake = { samples: trimmed, sr, notes };
  review();
}
function trim(s, sr) {
  const win = Math.floor(sr * 0.02); let peak = 0; for (let i = 0; i < s.length; i++) peak = Math.max(peak, Math.abs(s[i]));
  const th = peak * 0.08; let a = 0, b = s.length - 1;
  while (a < s.length && Math.abs(s[a]) < th) a++; while (b > a && Math.abs(s[b]) < th) b--;
  return s.slice(Math.max(0, a - win * 5), Math.min(s.length, b + win * 10));
}
function review() {
  const p = G.order[G.idx], t = G.pendingTake;
  app.innerHTML = `<div class="turn" style="--c:${p.color}"><div class="step">${esc(p.name)}</div><h2>Happy with that?</h2>
    ${rollSVG(t.notes, { color: p.color })}
    <p class="small">Wobble heard ${t.notes.length} notes. Your score stays hidden until the reveal.</p>
    <button class="ghost" onclick="playSamples(G.pendingTake.samples,G.pendingTake.sr)">▶︎ Play it back</button>
    <div class="row"><button class="gray" onclick="G.pendingTake=null;turn()">Hum again</button><button onclick="keepTake()" style="background:${p.color}">Keep it</button></div></div>`;
}
function keepTake() {
  const t = G.pendingTake; G.pendingTake = null;
  const target = G.idx === 0 ? G.seedNotes : G.takes[G.idx - 1].notes;
  t.copy = Pitch.similarity(target, t.notes);
  t.drift = Pitch.similarity(G.seedNotes, t.notes);
  G.takes.push(t); G.idx++;
  if (G.idx < G.order.length) return go("pass");
  if (G.mode === "saboteur") return go("vote");
  if (G.mode === "secret") return go("guess");
  finishGame();
}
function vote() {
  app.innerHTML = `<h1>Who's the saboteur?</h1><p class="small">Talk it over, then tap the player the group suspects.</p>
    <div class="vote">${G.order.map((p, i) => i === 0 ? "" : `<button style="background:${p.color}" onclick="G.vote=${i};finishGame()">${esc(p.name)}</button>`).join("")}</div>
    <p class="small">The first player can't be the saboteur.</p>`;
}
function guess() {
  const last = G.order[G.order.length - 1];
  app.innerHTML = `<h1>${esc(last.name)}, name that tune</h1><p class="small">What was the secret song? You only heard the hum before yours.</p>
    <div class="vote">${G.choices.map((c, i) => `<button onclick="G.guess=${i};finishGame()">${esc(c)}</button>`).join("")}</div>`;
}
function finishGame() {
  // Points: copy accuracy for everyone; bonuses by mode.
  G.points = G.order.map((p, i) => Math.round(G.takes[i].copy / 10));
  if (G.mode === "saboteur") {
    const caught = G.vote === G.saboteur;
    G.order.forEach((p, i) => { if (i === G.saboteur) G.points[i] += caught ? 0 : 10; else if (caught) G.points[i] += 3; });
  }
  if (G.mode === "secret" && G.choices[G.guess] === G.title) { G.points = G.points.map((x) => x + 5); }
  G.order.forEach((p, i) => { S.scores[p.name] = (S.scores[p.name] || 0) + G.points[i]; });
  store.set("games", store.get("games", 0) + 1);
  G.revealStep = -1;
  go("reveal");
}
function reveal() {
  const steps = [{ name: G.mode === "secret" ? G.title : "The original", color: "#ffffff", notes: G.seedNotes }, ...G.order.map((p, i) => ({ ...p, notes: G.takes[i].notes, take: G.takes[i], i }))];
  const best = G.takes.reduce((b, t, i) => (t.copy > G.takes[b].copy ? i : b), 0);
  const worst = G.takes.reduce((b, t, i) => (t.copy < G.takes[b].copy ? i : b), 0);
  const final = G.takes[G.takes.length - 1].drift;
  let banner = "";
  if (G.mode === "saboteur") {
    const s = G.order[G.saboteur], caught = G.vote === G.saboteur;
    banner = `<div class="banner ${caught ? "good" : "bad"}">🕵️ The saboteur was <b>${esc(s.name)}</b>. ${caught ? "Caught red-handed!" : `They got away with it${G.vote != null ? `, and ${esc(G.order[G.vote].name)} took the blame` : ""}.`}</div>`;
  }
  if (G.mode === "secret") {
    const ok = G.choices[G.guess] === G.title;
    banner = `<div class="banner ${ok ? "good" : "bad"}">${ok ? "🎉 Correct!" : "😅 Not quite."} The song was <b>${esc(G.title)}</b>${ok ? "" : `, not ${esc(G.choices[G.guess])}`}.</div>`;
  }
  app.innerHTML = `<h1>The reveal</h1>${banner}
    <div class="drift"><div class="big-num">${final}%</div><div>of the original tune survived the chain</div></div>
    <button class="big" onclick="playChain()">▶︎ Play the whole chain</button>
    <div class="chain">${steps.map((s, k) => `<div class="link ${G.revealStep === k ? "now" : ""}" id="link${k}" style="--c:${s.color}">
      <div class="lhead"><b>${k === 0 ? "🎼" : k + "."} ${esc(s.name)}</b>${s.take ? `<span class="pill">${s.take.copy}% copy</span>` : ""}<button class="mini" onclick="playStep(${k})">▶︎</button></div>
      ${rollSVG(s.notes, { color: s.color, ghost: k ? steps[k - 1].notes : null })}</div>`).join("")}</div>
    <div class="awards"><div class="card">👂 <b>Best ear</b><br>${esc(G.order[best].name)} (${G.takes[best].copy}%)</div><div class="card">🌀 <b>Biggest wobble</b><br>${esc(G.order[worst].name)} (${G.takes[worst].copy}%)</div></div>
    <div class="row"><button class="gray" onclick="go('scores')">Scoreboard</button><button onclick="startGame()">Next round</button></div>
    <button class="ghost" onclick="S.scores={};S.round=0;go('setup')">Change players or mode</button>`;
}
function playStep(k) {
  G.revealStep = k; document.querySelectorAll(".link").forEach((el, i) => el.classList.toggle("now", i === k));
  return k === 0 ? playTune(G.seed) : playSamples(G.takes[k - 1].samples, G.takes[k - 1].sr);
}
let chainTimer = null;
function playChain() {
  clearTimeout(chainTimer); let k = 0;
  const next = () => { if (S.screen !== "reveal" || k > G.takes.length) return; const ms = playStep(k); const el = $("#link" + k); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); k++; chainTimer = setTimeout(next, ms + 500); };
  next();
}
function scores() {
  const rows = Object.entries(S.scores).sort((a, b) => b[1] - a[1]);
  app.innerHTML = `<button class="back" onclick="go('reveal')">‹ Back</button><h1>Scoreboard</h1><p class="small">After ${S.round} round${S.round === 1 ? "" : "s"}. 1 point per 10% copy accuracy, plus mode bonuses.</p>
    <div class="board">${rows.map(([n, s], i) => `<div class="brow"><span>${i === 0 ? "👑" : i + 1}</span><b>${esc(n)}</b><span>${s}</span></div>`).join("")}</div>
    <button class="big" onclick="startGame()">Next round</button>`;
}
render();
