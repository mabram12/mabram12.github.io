// Rungs: word ladder. Change one letter at a time from START to TARGET.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const store = { get: (k, d) => { try { const v = localStorage.getItem('rungs.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem('rungs.' + k, JSON.stringify(v)); } catch {} } };
const W = window.RUNGS_WORDS;
const VALID = new Set(W.valid.split(' ')), FAIR = W.fair.split(' '), FAIRSET = new Set(FAIR), COMMON = W.common.split(' ');
const ABC = 'abcdefghijklmnopqrstuvwxyz';
function neighbours(w, set) { const out = []; for (let i = 0; i < 4; i++) for (const ch of ABC) { if (ch === w[i]) continue; const n = w.slice(0, i) + ch + w.slice(i + 1); if (set.has(n)) out.push(n); } return out; }
function bfs(from, set) { const dist = new Map([[from, 0]]), prev = new Map(), q = [from]; while (q.length) { const w = q.shift(); for (const n of neighbours(w, set)) if (!dist.has(n)) { dist.set(n, dist.get(w) + 1); prev.set(n, w); q.push(n); } } return { dist, prev }; }
function path(from, to) { // shortest path preferring fair words
  for (const set of [FAIRSET, VALID]) { const s = new Set(set); s.add(from); s.add(to); const { prev, dist } = bfs(from, s); if (dist.has(to)) { const p = [to]; while (p[0] !== from) p.unshift(prev.get(p[0])); return p; } }
  return null;
}
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h | 0; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dayNo = () => Math.round((new Date(today() + 'T00:00:00') - new Date(2026, 11, 17)) / 864e5) + 1;
function makePuzzle(seed, minD, maxD) {
  const R = mulberry(seed);
  for (let tries = 0; tries < 200; tries++) {
    const start = COMMON[Math.floor(R() * COMMON.length)];
    if (!FAIRSET.has(start)) continue;
    const { dist } = bfs(start, FAIRSET);
    const cands = COMMON.filter(w => { const d = dist.get(w); return d >= minD && d <= maxD; });
    if (!cands.length) continue;
    const target = cands[Math.floor(R() * cands.length)];
    return { start, target, par: dist.get(target) };
  }
  return { start: 'cold', target: 'warm', par: 4 };
}

// ---------- state ----------
let G = null, sel = -1;
const rec = { daily: store.get('daily', {}), level: store.get('level', 1), solved: store.get('solved', 0), stars: store.get('stars', 0), streak: store.get('streak', { n: 0, last: null }) };
const saveRec = () => { for (const k in rec) store.set(k, rec[k]); };
function start(mode) {
  const P = mode === 'daily' ? makePuzzle(hashStr('rungs-' + today()), 3, 5) : makePuzzle(hashStr('rungs-endless-' + rec.level), Math.min(6, 3 + Math.floor((rec.level - 1) / 6)), Math.min(8, 4 + Math.floor((rec.level - 1) / 5)));
  G = { mode, ...P, steps: [P.start], hints: 0, done: false };
  if (mode === 'daily') { const s = store.get('dailyState', null); if (s && s.date === today()) Object.assign(G, s.G); }
  sel = -1; show(null); render(); msg(G.mode === 'daily' ? `Par ${G.par}. Tap a letter to change it.` : `Level ${rec.level} · par ${G.par}`);
}
const cur = () => G.steps[G.steps.length - 1];
const persist = () => { if (G.mode === 'daily') store.set('dailyState', { date: today(), G: { steps: G.steps, hints: G.hints, done: G.done } }); };
function tryWord(w) {
  if (G.done) return;
  if (G.steps.includes(w)) return fail(`You've already used ${w.toUpperCase()}`);
  if (!VALID.has(w) && w !== G.target) return fail(`${w.toUpperCase()} isn't in the word list`);
  G.steps.push(w); sel = -1; navigator.vibrate && navigator.vibrate(8);
  if (w === G.target) win(); else { const d = path(w, G.target); msg(d ? `${d.length - 1} step${d.length === 2 ? '' : 's'} to go at best` : 'Hmm, no way to the target from here. Go back a rung.'); }
  persist(); render();
}
function fail(t) { msg(t); const c = $('cur'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); navigator.vibrate && navigator.vibrate(25); }
function key(ch) {
  if (!G || G.done) return;
  if (sel < 0) { // no tile selected: auto-pick the only tile that makes a word with this letter
    const w = cur(), opts = [0, 1, 2, 3].filter(i => w[i] !== ch && (VALID.has(w.slice(0, i) + ch + w.slice(i + 1)) || w.slice(0, i) + ch + w.slice(i + 1) === G.target));
    if (opts.length === 1) { const i = opts[0]; return tryWord(w.slice(0, i) + ch + w.slice(i + 1)); }
    return msg(opts.length ? 'Tap the letter you want to change first' : `No word with ${ch.toUpperCase()} in one change`);
  }
  const w = cur(); if (w[sel] === ch) { sel = -1; return render(); }
  tryWord(w.slice(0, sel) + ch + w.slice(sel + 1));
}
function undo() { if (!G || G.done || G.steps.length < 2) return; G.steps.pop(); sel = -1; persist(); render(); msg(''); }
function restart() { if (!G || G.done || G.steps.length < 2) return; G.steps = [G.start]; sel = -1; persist(); render(); msg(''); }
function hint() {
  if (!G || G.done) return;
  const p = path(cur(), G.target);
  if (!p) return msg('No path from here. Go back a rung.');
  G.hints++; const nx = p[1]; const i = [0, 1, 2, 3].find(k => nx[k] !== cur()[k]);
  sel = i; render(); msg(`Try changing ${cur()[i].toUpperCase()} to ${nx[i].toUpperCase()}`); persist();
}
function starsFor() { const n = G.steps.length - 1, over = n - G.par; return Math.max(1, 3 - Math.max(0, over) - (G.hints ? 1 : 0)); }
function win() {
  G.done = true; const st = starsFor(), n = G.steps.length - 1;
  if (G.mode === 'daily') {
    if (!rec.daily[today()]) {
      rec.daily[today()] = { n, par: G.par, stars: st, hints: G.hints };
      const y = new Date(); y.setDate(y.getDate() - 1); const yk = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
      rec.streak = { n: rec.streak.last === yk ? rec.streak.n + 1 : 1, last: today() };
    }
  } else { rec.level++; rec.solved++; rec.stars += st; }
  saveRec();
  setTimeout(() => {
    $('wStars').textContent = '⭐'.repeat(st) + '☆'.repeat(3 - st);
    $('wT').textContent = n <= G.par ? (n < G.par ? 'Under par! 🤯' : 'On par!') : 'Solved!';
    const best = path(G.start, G.target);
    $('wS').innerHTML = `${n} step${n === 1 ? '' : 's'} (par ${G.par})${G.hints ? ` · ${G.hints} hint${G.hints > 1 ? 's' : ''}` : ''}<br>${G.steps.map(w => w.toUpperCase()).join(' → ')}` +
      (n > G.par && best ? `<br><br>A par route: ${best.map(w => w.toUpperCase()).join(' → ')}` : '') + (G.mode === 'daily' ? `<br><br>🔥 Daily streak: ${rec.streak.n}` : '');
    $('wNext').textContent = G.mode === 'daily' ? 'Play Endless' : `Level ${rec.level}`;
    $('wShare').style.display = G.mode === 'daily' ? '' : 'none';
    show('win');
  }, 500);
  persist();
}
function shareText() { const d = rec.daily[today()]; return `Rungs #${dayNo()} 🪜 ${d.n} steps (par ${d.par}) ${'⭐'.repeat(d.stars)}${d.hints ? ' 💡' + d.hints : ''}\n${G.start.toUpperCase()} → ${G.target.toUpperCase()}\nhttps://mabram12.github.io/rungs/`; }

// ---------- UI ----------
let msgT;
function msg(t) { $('msg').textContent = t; }
function render() {
  if (!G) return;
  $('title').innerHTML = (G.mode === 'daily' ? `Rungs #${dayNo()}` : `Endless · Level ${rec.level}`) + `<small>Par ${G.par} · ${G.steps.length - 1} step${G.steps.length === 2 ? '' : 's'}</small>`;
  $('goal').innerHTML = `<span class="mini">${G.start.toUpperCase()}</span> → <span class="mini tg">${G.target.toUpperCase()}</span>`;
  const lad = $('ladder');
  lad.innerHTML = G.steps.slice(0, -1).map((w, k) => { const nx = G.steps[k + 1]; return `<div class="rung">${[...w].map((c, i) => `<span class="${c === G.target[i] ? 'ok' : ''} ${nx[i] !== c ? 'ch' : ''}">${c}</span>`).join('')}</div>`; }).join('');
  lad.scrollTop = lad.scrollHeight;
  const w = cur();
  $('cur').innerHTML = [...w].map((c, i) => `<span data-i="${i}" class="${c === G.target[i] ? 'ok' : ''} ${sel === i ? 'sel' : ''}">${c}</span>`).join('');
  $('undoBtn').disabled = G.steps.length < 2 || G.done; $('restartBtn').disabled = G.steps.length < 2 || G.done;
}
$('cur').addEventListener('pointerdown', e => { const s = e.target.closest('span'); if (!s || !G || G.done) return; const i = +s.dataset.i; sel = sel === i ? -1 : i; render(); });
const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
$('kb').innerHTML = rows.map(r => `<div class="kr">${[...r].map(c => `<button data-k="${c}">${c}</button>`).join('')}</div>`).join('');
$('kb').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); key(b.dataset.k); } });
addEventListener('keydown', e => { if (!G || document.querySelector('.ov.show')) return; const k = e.key.toLowerCase();
  if (/^[a-z]$/.test(k)) key(k); else if (k === 'backspace') undo(); else if (k === 'arrowleft') { sel = sel <= 0 ? 3 : sel - 1; render(); } else if (k === 'arrowright') { sel = (sel + 1) % 4; render(); } });
function show(id) { for (const o of document.querySelectorAll('.ov')) o.classList.toggle('show', o.id === id); }
function home() {
  const d = rec.daily[today()];
  $('dailyBtn').textContent = d ? `Today's ladder ✓ ${'⭐'.repeat(d.stars)}` : "Today's ladder";
  $('endlessBtn').textContent = `Endless climb · Level ${rec.level}`;
  $('stats').textContent = (rec.streak.n ? `🔥 Daily streak ${rec.streak.n} · ` : '') + (rec.solved ? `${rec.solved} endless ladders · ⭐ ${rec.stars}` : '');
  show('home');
}
$('dailyBtn').onclick = () => start('daily');
$('endlessBtn').onclick = () => start('endless');
$('menuBtn').onclick = home; $('wHome').onclick = home;
$('wNext').onclick = () => start('endless');
$('undoBtn').onclick = undo; $('restartBtn').onclick = restart; $('hintBtn').onclick = hint;
$('wShare').onclick = async () => { const t = shareText(); try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); $('wShare').textContent = 'Copied!'; } } catch {} };
window.__rg = { get G() { return G; }, path, makePuzzle, hashStr, tryWord };
home();
})();
