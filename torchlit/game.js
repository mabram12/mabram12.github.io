// Torchlit: a pocket card-dungeon roguelike. Vanilla JS, no assets.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const SAVE = 'torchlit.run', REC = 'torchlit.records';

// ---------- RNG (seedable, state is saved with the run) ----------
let rs = 1;
function rnd() { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = arr => arr[Math.floor(rnd() * arr.length)];
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h | 0; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const dayNum = () => Math.floor(new Date(today() + 'T00:00:00Z').getTime() / 864e5);

// ---------- Data ----------
const HEROES = {
  knight: { ic: '🛡️', name: 'Knight', hp: 12, arCap: 6, ar: 2, wp: 0, charge: 10, unlock: 0,
    desc: 'Tough, starts with armor. Ability Bulwark: refill armor to the cap.', ab: 'Bulwark' },
  rogue: { ic: '🗡️', name: 'Rogue', hp: 10, arCap: 3, ar: 0, wp: 3, charge: 8, unlock: 3,
    desc: 'Traps pay out gold instead of hurting. Ability Pickpocket: turn any card into gold.', ab: 'Pickpocket' },
  mage: { ic: '🔮', name: 'Mage', hp: 9, arCap: 4, ar: 0, wp: 0, charge: 6, unlock: 6,
    desc: 'Fragile, fast charging. Ability Firebolt: blast any monster on the board.', ab: 'Firebolt' },
};
const MONS = [['Rat', '🐀'], ['Bat', '🦇'], ['Slime', '🟢'], ['Goblin', '👺'], ['Skeleton', '💀'], ['Wolf', '🐺'], ['Orc', '👹'], ['Wraith', '👻'], ['Ogre', '🧌'], ['Golem', '🗿'], ['Drake', '🐉'], ['Lich', '☠️']];
const BOSSES = [['Broodmother', '🕷️'], ['Ember Wyrm', '🐲'], ['Night Lord', '🧛'], ['Scorpion Queen', '🦂'], ['Hollow King', '🤴']];
const RELICS = {
  fang: { ic: '🦷', name: 'Vampire Fang', d: 'Heal 1 on every kill.' },
  coin: { ic: '🍀', name: 'Lucky Coin', d: '+1 gold from every gold card.' },
  spikes: { ic: '🌵', name: 'Spiked Mail', d: 'Take 1 less damage when fighting bare-handed.' },
  phoenix: { ic: '🪶', name: 'Phoenix Feather', d: 'Once, rise from death at half health.' },
  ember: { ic: '🔥', name: 'Ember Charm', d: 'Your ability charges twice as fast.' },
  hilt: { ic: '🔨', name: 'Sturdy Hilt', d: 'Weapons lose 1 less durability per kill.' },
  bounty: { ic: '🗺️', name: 'Bounty Map', d: '+1 gold per kill.' },
  lantern: { ic: '🏮', name: 'Lantern', d: 'Stairs appear 3 steps sooner.' },
};

// ---------- State ----------
let S = null, shopFns = [], uid = 1, targeting = false, seen = new Set();
let R = loadRecords();
function loadRecords() { try { return Object.assign({ best: 0, bestFloor: 0, runs: 0, daily: {} }, JSON.parse(localStorage.getItem(REC) || '{}')); } catch { return { best: 0, bestFloor: 0, runs: 0, daily: {} }; } }
function saveRecords() { localStorage.setItem(REC, JSON.stringify(R)); }
function saveRun() { if (S && !S.over) localStorage.setItem(SAVE, JSON.stringify({ S, rs, uid })); else localStorage.removeItem(SAVE); }
const has = r => S.relics.includes(r);

// ---------- Cards ----------
function monster(f) {
  const v = ri(1 + Math.floor(f / 3), 3 + f);
  const [n, ic] = MONS[Math.min(MONS.length - 1, Math.floor((v - 1) / 1.4))];
  return { t: 'monster', v, n, ic };
}
function loot(f, kinds) {
  const k = pick(kinds);
  if (k === 'potion') return { t: 'potion', v: ri(2, 4 + Math.floor(f / 3)), n: 'Potion', ic: '🧪' };
  if (k === 'weapon') { const v = ri(2, 4 + Math.floor(f / 2)); return { t: 'weapon', v, n: v >= 7 ? 'Greatsword' : v >= 5 ? 'Axe' : 'Dagger', ic: v >= 7 ? '⚔️' : v >= 5 ? '🪓' : '🗡️' }; }
  if (k === 'armor') return { t: 'armor', v: ri(1, 2 + Math.floor(f / 3)), n: 'Armor', ic: '🛡️' };
  return { t: 'gold', v: ri(1, 3 + Math.floor(f / 2)), n: 'Gold', ic: '🪙' };
}
function newCard() {
  const f = S.floor;
  let c;
  if (S.steps >= S.need && !S.bossAlive && !S.board.some(x => x && x.t === 'stairs')) c = { t: 'stairs', n: 'Stairs down', ic: '🚪' };
  else {
    const r = rnd() * 100;
    if (r < 40) c = monster(f);
    else if (r < 52) c = loot(f, ['potion']);
    else if (r < 63) c = loot(f, ['weapon']);
    else if (r < 70) c = loot(f, ['armor']);
    else if (r < 84) c = loot(f, ['gold']);
    else if (r < 91) c = { t: 'trap', v: ri(1, 2 + Math.floor(f / 2)), n: 'Spike trap', ic: '🪤' };
    else if (r < 96) c = { t: 'chest', n: 'Chest', ic: '🎁' };
    else c = { t: 'bomb', v: ri(3, 4 + Math.floor(f / 2)), n: 'Bomb', ic: '💣' };
  }
  c.id = uid++;
  return c;
}

// ---------- Run lifecycle ----------
function startRun(cls, daily) {
  rs = daily ? hashStr('torchlit-' + today()) : (Math.random() * 2 ** 31) | 0;
  const H = HEROES[cls];
  S = { cls, daily: daily ? today() : null, hp: H.hp, max: H.hp, wp: H.wp, ar: H.ar, arCap: H.arCap, gold: 0, charge: 0,
    floor: 0, steps: 0, need: 0, board: [], hero: 4, relics: [], kills: 0, bossAlive: false, over: false, revived: false, log: '' };
  R.runs++; saveRecords();
  enterFloor(1);
  showOv(null);
}
function enterFloor(f) {
  S.floor = f; S.steps = 0;
  S.need = Math.max(5, 9 + Math.floor(f / 2) - (has('lantern') ? 3 : 0));
  S.bossAlive = f % 5 === 0;
  S.board = [];
  for (let i = 0; i < 9; i++) S.board.push(i === 4 ? { t: 'hero', id: uid++ } : null);
  for (let i = 0; i < 9; i++) if (i !== 4) S.board[i] = newCard();
  S.hero = 4;
  if (S.bossAlive) {
    const [n, ic] = BOSSES[(f / 5 - 1) % BOSSES.length];
    const slot = pick([0, 2, 6, 8]);
    S.board[slot] = { t: 'boss', v: 10 + f * 2, n, ic, hit: 2 + Math.floor(f / 5), id: uid++ };
    S.log = `${n} guards floor ${f}. It hits back when struck.`;
  } else S.log = f === 1 ? 'Tap a glowing card next to you.' : `Floor ${f}.`;
  saveRun(); render();
}

const rc = i => [Math.floor(i / 3), i % 3];
const adj = (a, b) => { const [r1, c1] = rc(a), [r2, c2] = rc(b); return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1; };
const neighbours = i => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(j => adj(i, j));

let floats = [];
const fx = (i, text, color) => floats.push({ i, text, color });
let shake = -1;

function damage(x, src) {
  if (S.wp <= 0 && src === 'monster' && has('spikes')) x = Math.max(0, x - 1);
  const a = Math.min(S.ar, x); S.ar -= a; x -= a;
  S.hp -= x;
  if (x > 0 || a > 0) { fx(S.hero, `-${x + a}`, '#ff6b6b'); shake = S.hero; }
  if (S.hp <= 0) {
    if (has('phoenix') && !S.revived) { S.revived = true; S.hp = Math.ceil(S.max / 2); S.log = 'The Phoenix Feather burns. You rise again!'; fx(S.hero, '🪶', '#ffd36b'); return; }
    S.hp = 0; S.over = true;
  }
}
function onKill(i, v) {
  S.kills++;
  let g = 1 + Math.floor(v / 4) + (has('bounty') ? 1 : 0);
  S.gold += g; fx(i, `+${g}🪙`, '#ffe27a');
  if (has('fang')) S.hp = Math.min(S.max, S.hp + 1);
}

// Returns true if the hero steps onto the card.
function resolve(i) {
  const c = S.board[i], f = S.floor;
  switch (c.t) {
    case 'monster': case 'boss': {
      if (S.wp > 0) {
        if (S.wp >= c.v) {
          S.wp -= Math.max(0, c.v - (has('hilt') ? 1 : 0)); S.log = `Slew the ${c.n}.`;
          if (c.t === 'boss') { S.bossAlive = false; S.log = `${c.n} is defeated! Find the stairs.`; S.gold += 5 + f; fx(i, `+${5 + f}🪙`, '#ffe27a'); }
          onKill(i, c.v); return true;
        }
        c.v -= S.wp; fx(i, `-${S.wp}`, '#ffd36b'); S.log = `Your weapon shatters on the ${c.n}.`; S.wp = 0; shake = i;
        if (c.t === 'boss') { damage(c.hit, 'boss'); S.log += ` It strikes back for ${c.hit}.`; }
        return false;
      }
      if (c.t === 'boss') { // bare-handed against a boss: you trade blows
        const dealt = 2; c.v -= dealt; fx(i, `-${dealt}`, '#ffd36b'); damage(c.hit + 1, 'boss');
        S.log = `You punch the ${c.n}. It hits back hard.`;
        if (c.v <= 0) { S.bossAlive = false; onKill(i, 10); S.log = `${c.n} is defeated!`; return true; }
        return false;
      }
      damage(c.v, 'monster'); if (S.over) return false;
      S.log = `Wrestled the ${c.n} bare-handed.`; onKill(i, c.v); return true;
    }
    case 'potion': { const h = Math.min(c.v, S.max - S.hp); S.hp += h; fx(i, `+${h}❤️`, '#7dff9b'); S.log = `Drank a potion (+${h}).`; return true; }
    case 'weapon': S.wp = c.v; fx(i, `🗡️${c.v}`, '#ffd36b'); S.log = `Picked up a ${c.n} (${c.v}).`; return true;
    case 'armor': { const a = Math.min(c.v, S.arCap - S.ar); S.ar += a; fx(i, `+${a}🛡️`, '#9fd0ff'); S.log = a ? `Armor +${a}.` : 'Armor is already at its cap.'; return true; }
    case 'gold': { const g = c.v + (has('coin') ? 1 : 0) + (S.cls === 'rogue' ? 1 : 0); S.gold += g; fx(i, `+${g}🪙`, '#ffe27a'); S.log = `+${g} gold.`; return true; }
    case 'trap':
      if (S.cls === 'rogue') { S.gold += c.v; fx(i, `+${c.v}🪙`, '#ffe27a'); S.log = 'Disarmed the trap and kept the parts.'; return true; }
      damage(c.v, 'trap'); S.log = `A spike trap bites for ${c.v}.`; return !S.over;
    case 'bomb': {
      let hit = 0;
      for (const j of neighbours(i)) {
        const m = S.board[j];
        if (m.t === 'monster' || m.t === 'boss') {
          m.v -= c.v; fx(j, `-${c.v}`, '#ffb35a'); hit++;
          if (m.v <= 0) {
            if (m.t === 'boss') S.bossAlive = false;
            onKill(j, c.v); S.board[j] = { t: 'gold', v: 1 + Math.floor(c.v / 2), n: 'Gold', ic: '🪙', id: uid++ };
          }
        }
      }
      S.log = hit ? `Boom! The bomb hit ${hit} monster${hit > 1 ? 's' : ''}.` : 'The bomb fizzles harmlessly.'; return true;
    }
    case 'chest':
      if (rnd() < 0.22) { const m = { t: 'monster', v: 3 + f, n: 'Mimic', ic: '👄', id: uid++ }; S.board[i] = m; S.log = 'It was a mimic!'; shake = i; return false; }
      { const l = loot(f + 2, ['potion', 'weapon', 'armor', 'gold']); l.v += 1; l.id = uid++; S.board[i] = l; S.log = `The chest holds: ${l.n}.`; return false; }
    case 'stairs': return 'stairs';
  }
  return false;
}

function step(t) {
  if (!S || S.over) return;
  if (targeting) { useAbilityOn(t); return; }
  if (!adj(S.hero, t)) return;
  const r = resolve(t);
  if (r === 'stairs') { S.steps++; openShop(); return; }
  if (r) {
    const h = S.hero, [hr, hc] = rc(h), [tr, tc] = rc(t), dr = tr - hr, dc = tc - hc;
    const heroCard = S.board[h];
    S.board[t] = heroCard; S.hero = t;
    let cr = hr, cc = hc;
    while (true) {
      const pr = cr - dr, pc = cc - dc;
      if (pr < 0 || pr > 2 || pc < 0 || pc > 2) break;
      S.board[cr * 3 + cc] = S.board[pr * 3 + pc]; cr = pr; cc = pc;
    }
    S.steps++;
    S.charge += has('ember') ? 2 : 1;
    S.board[cr * 3 + cc] = null;
    S.board[cr * 3 + cc] = newCard();
  }
  after();
}
function after() {
  if (S.over) return gameOver();
  saveRun(); render();
}

// ---------- Abilities ----------
function chargeNeed() { return HEROES[S.cls].charge; }
function abilityReady() { return S.charge >= chargeNeed(); }
function abilityTap() {
  if (!S || !abilityReady()) return;
  if (S.cls === 'knight') {
    const a = S.arCap - S.ar; S.ar = S.arCap; S.charge = 0; fx(S.hero, `+${a}🛡️`, '#9fd0ff'); S.log = 'Bulwark! Armor restored.'; return after();
  }
  targeting = !targeting;
  S.log = targeting ? (S.cls === 'mage' ? 'Tap any monster to Firebolt it.' : 'Tap any card to Pickpocket it into gold.') : '';
  render();
}
function useAbilityOn(i) {
  const c = S.board[i];
  if (S.cls === 'mage') {
    if (c.t !== 'monster' && c.t !== 'boss') { S.log = 'Firebolt needs a monster.'; return render(); }
    const d = 5 + Math.floor(S.floor / 2); c.v -= d; fx(i, `-${d}🔥`, '#ff9b3d'); shake = i;
    if (c.v <= 0) {
      if (c.t === 'boss') S.bossAlive = false;
      onKill(i, d); S.board[i] = newCard(); S.log = `Firebolt incinerates the ${c.n}.`;
    } else S.log = `Firebolt scorches the ${c.n}.`;
  } else {
    if (c.t === 'hero' || c.t === 'stairs' || c.t === 'boss') { S.log = 'Can\'t pickpocket that.'; return render(); }
    const v = Math.max(2, c.v || 3);
    S.board[i] = { t: 'gold', v, n: 'Gold', ic: '🪙', id: uid++ }; S.log = `Swapped the ${c.n} for ${v} gold.`;
  }
  S.charge = 0; targeting = false; after();
}

// ---------- Shop ----------
function openShop() {
  const f = S.floor;
  const pool = [
    { ic: '🍖', n: 'Hearty meal', d: 'Heal to full.', p: 3 + f, ok: () => S.hp < S.max, buy: () => { S.hp = S.max; } },
    { ic: '❤️', n: 'Heartstone', d: '+2 max health.', p: 6 + f, buy: () => { S.max += 2; S.hp += 2; } },
    { ic: '🪨', n: 'Whetstone', d: '+3 to your weapon.', p: 4 + f, buy: () => { S.wp += 3; } },
    { ic: '🧥', n: 'Patch armor', d: 'Armor to cap.', p: 4 + f, ok: () => S.ar < S.arCap, buy: () => { S.ar = S.arCap; } },
    { ic: '🧱', n: 'Pauldrons', d: '+2 armor cap.', p: 8 + f, buy: () => { S.arCap += 2; } },
  ];
  const relicKeys = Object.keys(RELICS).filter(k => !has(k));
  const offers = [];
  const shuffled = pool.sort(() => rnd() - 0.5);
  offers.push(...shuffled.slice(0, 3));
  for (let n = 0; n < 2 && relicKeys.length; n++) {
    const k = relicKeys.splice(Math.floor(rnd() * relicKeys.length), 1)[0], r = RELICS[k];
    offers.push({ ic: r.ic, n: r.name, d: r.d, p: 10 + f * 2, relic: true, buy: () => { S.relics.push(k); if (k === 'lantern') S.need -= 3; } });
  }
  S.shop = offers.map(() => ({ bought: false }));
  shopFns = offers;
  S.inShop = true;
  saveRun();
  renderShop();
  showOv('shop');
}
function renderShop() {
  $('shopTitle').textContent = `Floor ${S.floor} cleared`;
  $('shopSub').textContent = `You have 🪙 ${S.gold}. ❤️ ${S.hp}/${S.max}, 🗡️ ${S.wp}, 🛡️ ${S.ar}/${S.arCap}.`;
  const box = $('offers'); box.innerHTML = '';
  shopFns.forEach((o, k) => {
    const st = S.shop[k];
    const el = document.createElement('div');
    const cant = st.bought || S.gold < o.p || (o.ok && !o.ok());
    el.className = 'offer' + (st.bought ? ' bought' : cant ? ' cant' : '');
    el.innerHTML = `<span class="ic">${o.ic}</span><span class="t"><b>${o.n}${o.relic ? ' (relic)' : ''}</b><small>${o.d}</small></span><span class="p">${st.bought ? '✓' : '🪙' + o.p}</span>`;
    el.onclick = () => { if (cant) return; S.gold -= o.p; o.buy(); st.bought = true; saveRun(); renderShop(); render(); };
    box.appendChild(el);
  });
}
function leaveShop() { S.inShop = false; S.shop = null; shopFns = []; showOv(null); enterFloor(S.floor + 1); }

// ---------- Game over / records ----------
function score() { return S.floor * 100 + S.kills * 5 + S.gold; }
function gameOver() {
  render();
  const sc = score(), newBest = sc > R.best, prevFloor = R.bestFloor;
  R.best = Math.max(R.best, sc); R.bestFloor = Math.max(R.bestFloor, S.floor);
  if (S.daily && !R.daily[S.daily]) R.daily[S.daily] = { floor: S.floor, score: sc, cls: S.cls };
  saveRecords(); localStorage.removeItem(SAVE);
  setTimeout(() => {
    $('overT').textContent = 'FALLEN';
    const unl = Object.entries(HEROES).filter(([, h]) => h.unlock && prevFloor < h.unlock && S.floor >= h.unlock).map(([, h]) => h.name);
    $('overS').innerHTML = `${HEROES[S.cls].ic} ${HEROES[S.cls].name} fell on floor ${S.floor}.<br>${S.kills} kills, ${S.gold} gold. Score <b>${sc}</b>${newBest ? ' (new best!)' : ''}` +
      (S.daily ? `<br>Daily Crypt ${S.daily}` : '') + (unl.length ? `<br>New hero unlocked: ${unl.join(', ')}!` : '');
    showOv('over');
  }, 700);
}
function shareText() {
  return `Torchlit${S && S.daily ? ' Daily ' + S.daily : ''}: ${HEROES[S.cls].ic} floor ${S.floor}, ${S.kills} kills, score ${score()}\nhttps://mabram12.github.io/torchlit/`;
}

// ---------- Render ----------
function render() {
  if (!S) return;
  $('sHp').innerHTML = `<small>HEALTH</small>❤️ ${S.hp}/${S.max}`;
  $('sWp').innerHTML = `<small>WEAPON</small>🗡️ ${S.wp}`;
  $('sAr').innerHTML = `<small>ARMOR</small>🛡️ ${S.ar}/${S.arCap}`;
  $('sGd').innerHTML = `<small>GOLD</small>🪙 ${S.gold}`;
  $('floorline').textContent = `${S.daily ? 'Daily Crypt · ' : ''}Floor ${S.floor}${S.floor % 5 === 0 ? ' · Boss floor' : ''}`;
  $('prog').firstChild.style.width = (S.bossAlive ? 0 : Math.min(100, S.steps / S.need * 100)) + '%';
  $('relics').textContent = S.relics.map(k => RELICS[k].ic).join(' ');
  $('log').textContent = S.log || '';
  const H = HEROES[S.cls], ab = $('ability');
  ab.textContent = targeting ? 'Cancel' : `${H.ab} ${Math.min(S.charge, H.charge)}/${H.charge}`;
  ab.className = abilityReady() ? 'ready' : '';
  ab.disabled = !abilityReady();
  const b = $('board'); b.innerHTML = '';
  const near = neighbours(S.hero);
  S.board.forEach((c, i) => {
    const el = document.createElement('div');
    let cls = 'card ' + c.t;
    if (!S.over && !targeting && near.includes(i)) cls += ' adj';
    if (targeting && (S.cls === 'mage' ? (c.t === 'monster' || c.t === 'boss') : !['hero', 'stairs', 'boss'].includes(c.t))) cls += ' target';
    if (!seen.has(c.id)) { cls += ' pop'; seen.add(c.id); }
    if (shake === i) cls += ' hit';
    el.className = cls;
    if (c.t === 'hero') {
      el.innerHTML = `<span class="ic">${S.over ? '🪦' : H.ic}</span><span class="nm">${H.name}</span><span class="v">${S.hp}</span>${S.wp ? `<span class="v2" style="color:#ffd36b">🗡️${S.wp}</span>` : ''}`;
    } else {
      el.innerHTML = `<span class="ic">${c.ic}</span><span class="nm">${c.n}</span>${c.v != null ? `<span class="v">${c.v}</span>` : ''}`;
    }
    el.onclick = () => step(i);
    b.appendChild(el);
  });
  for (const f of floats) {
    const host = b.children[f.i]; if (!host) continue;
    const s = document.createElement('span'); s.className = 'float'; s.textContent = f.text; s.style.color = f.color; host.appendChild(s);
  }
  floats = []; shake = -1;
}

// ---------- Overlays / title ----------
let chosen = localStorage.getItem('torchlit.hero') || 'knight';
function showOv(id) { for (const o of document.querySelectorAll('.ov')) o.classList.toggle('show', o.id === id); }
function unlocked(k) { return R.bestFloor >= HEROES[k].unlock; }
function title() {
  const hs = $('heroes'); hs.innerHTML = '';
  if (!unlocked(chosen)) chosen = 'knight';
  for (const [k, h] of Object.entries(HEROES)) {
    const el = document.createElement('div');
    const u = unlocked(k);
    el.className = 'hpick' + (k === chosen ? ' sel' : '') + (u ? '' : ' locked');
    el.innerHTML = `<div class="ic">${u ? h.ic : '🔒'}</div><b>${h.name}</b><small>${u ? `❤️${h.hp} 🛡️${h.ar}/${h.arCap}` : `Reach floor ${h.unlock}`}</small>`;
    el.onclick = () => { if (!u) return; chosen = k; localStorage.setItem('torchlit.hero', k); title(); };
    hs.appendChild(el);
  }
  $('heroDesc').textContent = HEROES[chosen].desc;
  const d = R.daily[today()], dh = dailyHero();
  $('dailyRun').textContent = d ? `Daily Crypt done: floor ${d.floor}, score ${d.score}` : `Daily Crypt · ${HEROES[dh].ic} ${HEROES[dh].name}`;
  $('dailyRun').disabled = !!d;
  $('contRun').style.display = localStorage.getItem(SAVE) ? '' : 'none';
  $('records').textContent = R.runs ? `Best score ${R.best} · deepest floor ${R.bestFloor} · ${R.runs} runs` : '';
  showOv('title');
}
function dailyHero() { return ['knight', 'rogue', 'mage'][dayNum() % 3]; }
function cont() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE)); S = d.S; rs = d.rs; uid = d.uid; seen = new Set(S.board.map(c => c.id));
    if (S.inShop) { // shop functions are not serialisable: reopen a fresh shop for this floor
      openShop(); return;
    }
    showOv(null); render();
  } catch { localStorage.removeItem(SAVE); title(); }
}

$('newRun').onclick = () => { localStorage.removeItem(SAVE); startRun(chosen, false); };
$('dailyRun').onclick = () => { localStorage.removeItem(SAVE); startRun(dailyHero(), true); };
$('contRun').onclick = cont;
$('helpBtn').onclick = () => showOv('help');
$('helpDone').onclick = () => (S && !S.over ? showOv(null) : title());
$('shopDone').onclick = leaveShop;
$('overAgain').onclick = () => startRun(chosen, false);
$('overMenu').onclick = title;
$('overShare').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(shareText()); $('overShare').textContent = 'Copied!'; setTimeout(() => $('overShare').textContent = 'Copy result', 1200); };
$('menuBtn').onclick = () => { targeting = false; saveRun(); title(); };
$('ability').onclick = abilityTap;

// Swipe + keyboard
let sx = 0, sy = 0;
$('board').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('board').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 30 || targeting) return;
  e.preventDefault(); move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? [0, 1] : [0, -1]) : (dy > 0 ? [1, 0] : [-1, 0]));
});
function move([dr, dc]) {
  if (!S || S.over || document.querySelector('.ov.show')) return;
  const [r, c] = rc(S.hero), nr = r + dr, nc = c + dc;
  if (nr < 0 || nr > 2 || nc < 0 || nc > 2) return;
  step(nr * 3 + nc);
}
addEventListener('keydown', e => {
  const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], w: [-1, 0], s: [1, 0], a: [0, -1], d: [0, 1] }[e.key];
  if (m) { e.preventDefault(); move(m); }
  if (e.key === ' ' || e.key === 'e') abilityTap();
});

title();
})();
