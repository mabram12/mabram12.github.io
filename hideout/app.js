"use strict";
// Hideout: turn your home into an escape room. Name hiding spots, print the cards, play with a timer, hints and a vault.
const $ = document.getElementById("app");
const S = { get: (k, d) => { try { const v = localStorage.getItem("hideout." + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("hideout." + k, JSON.stringify(v)); } catch {} } };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SUGGEST = ["under the sofa cushion", "inside the microwave", "in the fridge door", "under the doormat", "behind the bathroom mirror", "in a shoe", "under a pillow", "inside the washing machine", "in the cutlery drawer", "taped under a chair", "inside a cereal box", "behind a picture frame", "in the bookshelf", "under the rug", "in a coat pocket", "inside the oven glove"];
const PRO = true; // web version: everything unlocked (the iOS app sells extra themes and spots)
let games = S.get("games", []), draft = S.get("draft", { theme: "heist", level: "tweens", spots: ["", "", "", ""] }), cur = null, play = null;
const saveDraft = () => S.set("draft", draft), saveGames = () => S.set("games", games);
function view(fn) { $.innerHTML = fn(); window.scrollTo(0, 0); }

function home() {
  view(() => `<div class="hero"><div class="logo">🔐</div><h1>Hideout</h1><p class="tag">Turn your home into an escape room in five minutes. Tell Hideout where you can hide things, print the clue cards, and play.</p></div>
    <button class="big" onclick="setup()">Build a new escape room</button>
    ${games.length ? `<div class="sec">Your rooms</div>${games.map((g) => `<div class="row-card" onclick="open_('${g.id}')"><span class="em">${Gen.THEMES[g.theme].icon}</span><span class="t"><b>${Gen.THEMES[g.theme].name}</b><small>${g.names.length} spots · ${Gen.LEVELS[g.level].label} · ${g.mins} min${g.best ? ` · best ${fmt(g.best)}` : ""}</small></span><span class="go">›</span></div>`).join("")}` : ""}
    <div class="sec">How it works</div><ol class="how"><li>Pick a theme and who's playing.</li><li>List the places you can hide a card. Hideout writes a chain of puzzles where each answer leads to the next spot.</li><li>Print the cards and hide each one where the host sheet says.</li><li>Hand the players the first card, start the timer on a phone, and let them crack the vault.</li></ol>`);
}
function setup() {
  const sp = draft.spots;
  view(() => `<button class="back" onclick="home()">‹ Back</button><h1>New escape room</h1>
    <div class="sec">Theme</div><div class="themes">${Object.entries(Gen.THEMES).map(([k, t]) => `<button class="theme ${draft.theme === k ? "on" : ""}" onclick="draft.theme='${k}';saveDraft();setup()"><span>${t.icon}</span>${t.name}</button>`).join("")}</div>
    <div class="sec">Players</div><div class="seg">${Object.entries(Gen.LEVELS).map(([k, l]) => `<button class="${draft.level === k ? "on" : ""}" onclick="draft.level='${k}';saveDraft();setup()">${l.label}</button>`).join("")}</div>
    <div class="sec">Hiding spots, ${sp.filter((s) => s.trim()).length} of 3 to 10</div>
    <p class="small">Pick places the players can reach. Each spot hides one card. The order doesn't matter, Hideout shuffles it.</p>
    ${sp.map((s, i) => `<div class="spot"><span>${i + 1}</span><input value="${esc(s)}" placeholder="e.g. ${SUGGEST[i % SUGGEST.length]}" oninput="draft.spots[${i}]=this.value;saveDraft()" maxlength="40">${sp.length > 3 ? `<button class="x" onclick="draft.spots.splice(${i},1);saveDraft();setup()">✕</button>` : ""}</div>`).join("")}
    ${sp.length < 10 ? `<button class="ghost" onclick="draft.spots.push('');saveDraft();setup()">＋ Add a spot</button>` : ""}
    <div class="sec">Ideas</div><div class="chips">${SUGGEST.filter((x) => !sp.includes(x)).slice(0, 10).map((x) => `<span class="chip" onclick="addSpot('${x}')">＋ ${x}</span>`).join("")}</div>
    <div id="err" class="err"></div>
    <button class="big" onclick="build()">Create my escape room</button>`);
}
function addSpot(x) { const i = draft.spots.findIndex((s) => !s.trim()); if (i >= 0) draft.spots[i] = x; else if (draft.spots.length < 10) draft.spots.push(x); saveDraft(); setup(); }
function build() {
  const spots = draft.spots.map((s) => s.trim()).filter(Boolean);
  const dup = spots.find((s, i) => spots.findIndex((t) => t.toLowerCase() === s.toLowerCase()) !== i);
  if (spots.length < 3) return (document.getElementById("err").textContent = "Add at least 3 hiding spots.");
  if (dup) return (document.getElementById("err").textContent = `“${dup}” is listed twice.`);
  if (spots.some((s) => !/[a-z]/i.test(s))) return (document.getElementById("err").textContent = "Each spot needs some letters in it.");
  const shuffled = [...spots].sort(() => Math.random() - 0.5);
  const g = Gen.generate({ spots: shuffled, theme: draft.theme, level: draft.level, seed: (Math.random() * 2 ** 31) | 0 });
  games.unshift(g); saveGames(); open_(g.id);
}
function open_(id) {
  cur = games.find((g) => g.id === id); const th = Gen.THEMES[cur.theme];
  view(() => `<button class="back" onclick="home()">‹ Back</button><h1>${th.icon} ${th.name}</h1>
    <p class="small">${cur.names.length} spots · ${Gen.LEVELS[cur.level].label} · ${cur.mins} minutes</p>
    <div class="card intro">${esc(cur.intro)}</div>
    <div class="steps"><div><b>1</b>Print the cards and the host sheet.</div><div><b>2</b>Hide each card where the host sheet says. Keep card 0.</div><div><b>3</b>Give the players card 0 and press Start.</div></div>
    <button class="big" onclick="window.print()">🖨 Print cards</button>
    <button class="big alt" onclick="startPlay()">▶︎ Start the game</button>
    <details class="card"><summary><b>Host sheet</b> (don't let the players see!)</summary>${hostSheet(cur)}</details>
    <button class="ghost" onclick="deleteGame()">Delete this room</button>`);
  document.getElementById("print").innerHTML = printable(cur);
}
function deleteGame() { const b = document.querySelector(".ghost:last-child"); if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to delete"; return; } games = games.filter((g) => g.id !== cur.id); saveGames(); home(); }
function hostSheet(g) {
  return `<table class="host"><tr><th>Card</th><th>Hide it</th><th>Puzzle</th></tr>${g.cards.map((c) => `<tr><td>${c.n}</td><td>${c.n === 0 ? "Hand to players" : esc(c.hideAt)}</td><td>${c.puzzle ? `${c.puzzle.title} → ${esc(c.puzzle.answer)}` : "Final card"}${c.pieces.map((p) => ` · ${p.mark} = ${p.value}`).join("")}</td></tr>`).join("")}</table>
    <p><b>Vault code: ${g.code}</b></p>`;
}
function cardHTML(g, c) {
  const th = Gen.THEMES[g.theme], last = c.n === g.cards.length - 1;
  let body = "";
  if (c.n === 0) body += `<p>${esc(g.intro)}</p>`;
  if (c.puzzle) body += `<h3>${c.puzzle.title}</h3>${c.puzzle.body}<p class="small">Solve it to find where the next ${th.card.toLowerCase()} is hidden.</p>`;
  if (c.pieces.length) body += `<div class="pieces">${c.pieces.map((p) => `<div><span class="mark">${p.mark}</span> = ${p.expr}</div>`).join("")}</div>`;
  if (last) body += `<div class="final"><b>The vault</b><p>Enter the four numbers in this order on the phone:</p><p class="big-code">${g.marks.join("  ")}</p></div>`;
  if (c.n === 0 && g.key) body += `<div class="decoder"><b>Symbol decoder</b> (keep this!)<div>${Object.entries(g.key).map(([l, s]) => `<span>${s}<i>${l}</i></span>`).join("")}</div></div>`;
  return `<div class="pcard"><div class="phead"><span>${th.icon} ${th.card} #${c.n}</span><span>${th.name}</span></div>${body}</div>`;
}
function printable(g) { return `<div class="sheet-page"><h2>Host sheet: ${Gen.THEMES[g.theme].name}</h2>${hostSheet(g)}<p>Cut out the cards. Hide cards 1 to ${g.cards.length - 1} where the table says. Give card 0 to the players when you start the timer.</p></div>${g.cards.map((c) => cardHTML(g, c)).join("")}`; }

// ---------- Play ----------
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function startPlay() { play = { start: Date.now(), penalty: 0, hints: {}, entry: "", tries: 0, done: false }; S.set("play." + cur.id, play); playView(); tick(); }
function elapsed() { return (Date.now() - play.start) / 1000 + play.penalty; }
function tick() { if (!play || play.done) return; const left = cur.mins * 60 - elapsed(); const t = document.getElementById("clock"); if (!t) return; t.textContent = left >= 0 ? fmt(left) : "+" + fmt(-left); t.classList.toggle("late", left < 0); t.classList.toggle("warn", left >= 0 && left < 120); setTimeout(tick, 250); }
function playView() {
  const th = Gen.THEMES[cur.theme];
  view(() => `<div class="play"><div class="clock" id="clock">${fmt(cur.mins * 60)}</div><div class="small">${th.icon} ${th.name}${play.penalty ? ` · +${Math.round(play.penalty / 60)} min of hints` : ""}</div>
    <div class="vault"><div class="disp">${[0, 1, 2, 3].map((i) => `<span>${play.entry[i] ?? cur.marks[i]}</span>`).join("")}</div>
    <div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "✓"].map((k) => `<button onclick="key('${k}')">${k}</button>`).join("")}</div><div id="vmsg" class="small"></div></div>
    <div class="sec">Stuck? Get a hint</div><p class="small">Each hint adds time: 1 minute, then 2, then 5 for the answer.</p>
    <div class="hints">${cur.cards.filter((c) => c.puzzle).map((c) => { const used = play.hints[c.n] || 0; return `<div class="hint"><b>${th.card} #${c.n}</b>${c.puzzle.hints.slice(0, used).map((h) => `<p>${esc(h)}</p>`).join("")}${used < 3 ? `<button class="gray" onclick="hint(${c.n})">${["Hint (+1 min)", "Bigger hint (+2 min)", "Show the answer (+5 min)"][used]}</button>` : ""}</div>`; }).join("")}</div>
    <button class="ghost" onclick="if(confirm('Give up and end the game?')){play=null;open_(cur.id)}">End game</button></div>`);
}
function hint(n) { const used = play.hints[n] || 0; play.penalty += [60, 120, 300][used]; play.hints[n] = used + 1; S.set("play." + cur.id, play); playView(); tick(); }
function key(k) {
  if (play.done) return;
  if (k === "⌫") play.entry = play.entry.slice(0, -1);
  else if (k === "✓") return check();
  else if (play.entry.length < 4) play.entry += k;
  document.querySelectorAll(".disp span").forEach((s, i) => (s.textContent = play.entry[i] ?? cur.marks[i]));
  if (play.entry.length === 4) setTimeout(check, 200);
}
function check() {
  if (play.entry.length < 4) return;
  if (play.entry === cur.code) return win();
  play.tries++; const m = document.getElementById("vmsg"); m.textContent = "✖ Wrong code. Check every piece you found."; document.querySelector(".vault").classList.add("shake");
  setTimeout(() => { document.querySelector(".vault")?.classList.remove("shake"); play.entry = ""; document.querySelectorAll(".disp span").forEach((s, i) => (s.textContent = cur.marks[i])); }, 600);
}
function win() {
  play.done = true; const t = elapsed(); if (!cur.best || t < cur.best) { cur.best = t; saveGames(); }
  const th = Gen.THEMES[cur.theme], inTime = t <= cur.mins * 60;
  view(() => `<div class="win"><div class="logo">${inTime ? "🏆" : "🔓"}</div><h1>${inTime ? "You escaped!" : "Unlocked, just late!"}</h1><p>${esc(cur.win)}</p>
    <div class="clock">${fmt(t)}</div><p class="small">${play.penalty ? `Includes ${Math.round(play.penalty / 60)} minutes of hints. ` : "No hints used! "}${play.tries ? `${play.tries} wrong code${play.tries > 1 ? "s" : ""}.` : ""}</p>
    <button class="big" onclick="setup()">Build another room</button><button class="ghost" onclick="home()">Home</button></div>`);
  confetti();
}
function confetti() { for (let i = 0; i < 80; i++) { const c = document.createElement("i"); c.className = "conf"; c.style.left = Math.random() * 100 + "vw"; c.style.background = `hsl(${Math.random() * 360},90%,60%)`; c.style.animationDelay = Math.random() * 0.8 + "s"; document.body.appendChild(c); setTimeout(() => c.remove(), 3500); } }
home();
