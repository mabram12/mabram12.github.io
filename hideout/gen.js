"use strict";
// Hideout puzzle generator: turns a list of hiding spots into a chain of printable puzzle cards and a vault code.
const Gen = (() => {
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const clean = (t) => t.toUpperCase().replace(/[^A-Z ]/g, "").replace(/\s+/g, " ").trim();
  const SYMBOLS = ["★", "✶", "◐", "△", "□", "♥", "♣", "♠", "☀", "☾", "✚", "✿", "⬟", "⬢", "✦", "☂", "⚑", "✈", "☘", "⚓", "♛", "☯", "⌘", "✪", "❖", "⚡"];

  const THEMES = {
    heist: { name: "The Heist", icon: "💰", intro: "A priceless diamond is locked in the vault. The guards change shift in {mins} minutes. Follow the trail of clues, crack the code and get out before they return.", win: "You cracked the vault and slipped away with the diamond!", card: "Intel" },
    haunted: { name: "Haunted House", icon: "👻", intro: "A restless ghost has sealed you inside. Its secrets are scattered around the house. Gather them and speak the 4-digit word of release within {mins} minutes, or stay forever.", win: "The ghost is at peace and the doors swing open!", card: "Ghost note" },
    space: { name: "Space Station", icon: "🚀", intro: "The station's oxygen will run out in {mins} minutes. The launch code for the escape pod was split up and hidden by the crew. Find every piece and launch!", win: "Pod launched. Everyone made it home!", card: "Crew log" },
    pirate: { name: "Pirate Treasure", icon: "🏴‍☠️", intro: "Captain Saltbeard buried his treasure and left a trail of riddles. You have {mins} minutes before the tide comes in. Find the chest and open its lock!", win: "Yo ho! The treasure is yours!", card: "Map scrap" },
  };
  const LEVELS = {
    kids: { label: "Kids 6 to 9", types: ["reverse", "scramble", "number"], minsPerSpot: 4 },
    tweens: { label: "Ages 10 to 13", types: ["number", "scramble", "mirror", "symbol", "grid"], minsPerSpot: 5 },
    adults: { label: "Teens and adults", types: ["caesar", "grid", "symbol", "number", "mirror"], minsPerSpot: 6 },
  };

  // Each maker returns { type, title, body (HTML), how (hint 1), first (hint 2) }.
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const makers = {
    reverse(t) { return { title: "Backwards!", body: `<p class="big-code">${esc(t.split(" ").map((w) => w.split("").reverse().join("")).join(" "))}</p>`, how: "Read each word from right to left." }; },
    scramble(t, r) {
      const words = t.split(" ").map((w) => { if (w.length < 3) return w; let s; let tries = 0; do { s = w.split("").sort(() => r() - 0.5).join(""); } while (s === w && tries++ < 10); return s; });
      return { title: "Jumbled", body: `<p class="big-code">${esc(words.join("  "))}</p><p class="small">Unscramble each word. First letters: ${t.split(" ").map((w) => w[0]).join(" ")}</p>`, how: "Each word's letters are mixed up. The first letters are given below the puzzle." };
    },
    number(t, r, lvl) {
      const off = lvl === "adults" ? 1 + Math.floor(r() * 3) : 0;
      const code = t.split(" ").map((w) => w.split("").map((c) => A.indexOf(c) + 1 + off).join("-")).join("  /  ");
      return { title: "Numbers", body: `<p class="code">${code}</p><p class="small">${off ? `Hint: A is not 1 here. A = ${1 + off}.` : "A = 1, B = 2, C = 3 …"}</p>`, how: off ? `Each number is a letter. A = ${1 + off}, B = ${2 + off}, and so on.` : "Each number is a letter: A = 1, B = 2, C = 3 … Slashes separate words." };
    },
    caesar(t, r) {
      const a = 2 + Math.floor(r() * 4), b = 2 + Math.floor(r() * 3), c = Math.floor(r() * 4), shift = ((a * b - c) % 25) + 1;
      const enc = t.split("").map((ch) => (ch === " " ? " " : A[(A.indexOf(ch) + shift) % 26])).join("");
      return { title: "Shifted", body: `<p class="big-code">${esc(enc)}</p><p class="small">Every letter has been moved forward through the alphabet. Move it back by ${a} × ${b} − ${c}.</p>`, how: `Work out ${a} × ${b} − ${c} = ${shift}. Move each letter back ${shift} places (wrap from A to Z).` };
    },
    mirror(t) { return { title: "Mirror, mirror", body: `<p class="big-code mirror">${esc(t)}</p>`, how: "Hold the card up to a mirror." }; },
    symbol(t, r, lvl, key) {
      return { title: "Strange symbols", body: `<p class="big-code sym">${t.split(" ").map((w) => w.split("").map((c) => key[c]).join("")).join("   ")}</p><p class="small">You'll need the decoder from your first card.</p>`, how: "Use the symbol decoder printed on the first card. Each symbol is one letter." };
    },
    grid(t, r) {
      const letters = A.split(""), g = []; // 5x5 grid without J (I/J share), random order
      const pool = letters.filter((c) => c !== "J").sort(() => r() - 0.5);
      for (let i = 0; i < 5; i++) g.push(pool.slice(i * 5, i * 5 + 5));
      const pos = {}; g.forEach((row, y) => row.forEach((c, x) => (pos[c] = `${"ABCDE"[y]}${x + 1}`))); pos.J = pos.I;
      const coords = t.split(" ").map((w) => w.split("").map((c) => pos[c]).join(" ")).join("  /  ");
      const table = `<table class="grid"><tr><th></th>${[1, 2, 3, 4, 5].map((n) => `<th>${n}</th>`).join("")}</tr>${g.map((row, y) => `<tr><th>${"ABCDE"[y]}</th>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
      return { title: "Coordinates", body: `${table}<p class="code">${coords}</p>`, how: "Each pair is a row letter and a column number in the grid. I and J share a square." };
    },
  };

  function generate({ spots, theme = "heist", level = "tweens", seed = Date.now() }) {
    const r = rng(seed), lvl = LEVELS[level], th = THEMES[theme];
    const names = spots.map((s) => s.trim()).filter(Boolean);
    const texts = names.map(clean);
    const key = {}; const sy = [...SYMBOLS].sort(() => r() - 0.5); A.split("").forEach((c, i) => (key[c] = sy[i]));
    const code = Array.from({ length: 4 }, () => Math.floor(r() * 10));
    const marks = ["◆", "▲", "●", "■"];
    // Digit pieces go on four different hidden cards, spread along the trail.
    const n = names.length, pieceCards = [];
    for (let k = 0; k < 4; k++) pieceCards.push(1 + Math.floor((k * n) / 4));
    let types = []; while (types.length < n) types.push(...[...lvl.types].sort(() => r() - 0.5));
    if (n >= 2 && !types.slice(0, n).includes("symbol") && lvl.types.includes("symbol")) types[1] = "symbol";
    const usesSymbols = types.slice(0, n).includes("symbol");
    const cards = [];
    for (let k = 0; k <= n; k++) {
      const card = { n: k, hideAt: k === 0 ? null : names[k - 1], pieces: [] };
      if (k < n) {
        const p = makers[types[k]](texts[k], r, level, key);
        card.puzzle = { ...p, type: types[k], answer: names[k], hints: [p.how, `It starts with “${names[k].split(" ").slice(0, Math.max(1, Math.ceil(names[k].split(" ").length / 2))).join(" ")}…”`, `The next card is hidden: ${names[k]}`] };
      }
      pieceCards.forEach((pc, d) => {
        if (pc !== k) return;
        const v = code[d], a = 1 + Math.floor(r() * 5), op = r() < 0.5;
        const expr = level === "kids" ? `${v}` : op ? `${v + a} − ${a}` : `${a} + ${v} − ${a}`;
        card.pieces.push({ mark: marks[d], expr, value: v });
      });
      cards.push(card);
    }
    const mins = Math.max(15, Math.round((n * lvl.minsPerSpot) / 5) * 5);
    return { id: String(seed), created: Date.now(), theme, level, names, cards, code: code.join(""), marks, key: usesSymbols ? key : null, mins,
      intro: th.intro.replace("{mins}", mins), win: th.win };
  }
  return { generate, THEMES, LEVELS, clean, makers, rng };
})();
if (typeof module !== "undefined") module.exports = Gen;
