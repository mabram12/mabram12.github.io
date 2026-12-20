// Grand-staff sheet music in SVG: clefs, key and time signatures, spelled accidentals, beams, ties,
// rests, finger numbers, chord names, a moving playhead and tap-to-seek.
import { GLYPHS } from './glyphs.js';
import { pcName, keySig } from './music.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
export const FINGER_COLORS = { 1: '#ff6b6b', 2: '#4da3ff', 3: '#3fd19a', 4: '#ffb347', 5: '#b39dff' };
const EPS = 1e-6;
const LETTERS = 'CDEFGAB';
const NAT = [0, 2, 4, 5, 7, 9, 11];
const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10];
const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6], FLAT_ORDER = [6, 2, 5, 1, 4, 0, 3]; // letter indexes F C G D A E B / B E A D G C F
const SIG_DN_SHARP = [38, 35, 39, 36, 33, 37, 34], SIG_DN_FLAT = [34, 37, 33, 36, 32, 35, 31]; // treble staff positions

// Spells every midi note for a key: scale notes get their own letter, others use sharps or flats.
export function speller(tonic, mode) {
  const sig = keySig(tonic, mode);
  const tl = LETTERS.indexOf(pcName(tonic, sig < 0)[0]);
  const steps = mode === 'minor' ? MINOR : MAJOR;
  const byPc = {};
  steps.forEach((st, i) => {
    const pc = (tonic + st) % 12, li = (tl + i) % 7;
    let alt = pc - NAT[li];
    if (alt > 6) alt -= 12; if (alt < -6) alt += 12;
    byPc[pc] = { li, alt };
  });
  const sigAlt = new Array(7).fill(0);
  if (sig > 0) SHARP_ORDER.slice(0, sig).forEach((li) => (sigAlt[li] = 1));
  if (sig < 0) FLAT_ORDER.slice(0, -sig).forEach((li) => (sigAlt[li] = -1));
  return {
    sig, sigAlt,
    spell(midi) {
      const pc = ((midi % 12) + 12) % 12;
      let s = byPc[pc];
      if (!s) {
        const nat = NAT.indexOf(pc);
        if (nat >= 0) s = { li: nat, alt: 0 };
        else if (sig >= 0) s = { li: NAT.indexOf(pc - 1), alt: 1 };
        else s = { li: NAT.indexOf((pc + 1) % 12), alt: -1 };
      }
      const oct = Math.floor((midi - s.alt) / 12) - 1;
      return { li: s.li, alt: s.alt, dn: oct * 7 + s.li };
    },
  };
}

const UNITS = [4, 3, 2, 1.5, 1, 0.75, 0.5, 0.25];
const kindOf = (d) => (d >= 4 - EPS ? 'w' : d >= 2 - EPS ? 'h' : d >= 1 - EPS ? 'q' : d >= 0.5 - EPS ? 'e' : 's');
const dotted = (d) => [3, 1.5, 0.75].some((x) => Math.abs(x - d) < EPS);
// Split a duration into notatable pieces that never cross a beat boundary awkwardly (greedy).
function pieces(t, d, barEnd) {
  const out = [];
  let rem = Math.min(d, barEnd - t);
  while (rem > 0.25 - EPS) {
    const u = UNITS.find((x) => x <= rem + EPS && (x < 1 || Math.abs(((t % 1) + 1) % 1) < EPS || x <= 0.5));
    if (!u) break;
    out.push({ t, d: u });
    t += u; rem -= u;
  }
  if (!out.length) out.push({ t, d: 0.25 });
  return out;
}

export function renderScore(container, arr, { showFingers = true, hands = { R: true, L: true }, onSeek } = {}) {
  container.innerHTML = '';
  const B = arr.beatsPerBar;
  const bars = arr.length / B;
  const sp = speller(arr.tonic, arr.mode);
  const LS = 8; // staff space in px
  const S = LS / 250; // glyph scale
  const width = Math.max(300, container.clientWidth - 4);
  const prefixW = (first) => 34 + Math.abs(sp.sig) * 8 + (first ? 22 : 0);
  const busiest = Math.max(1, ...Array.from({ length: bars }, (_, b) => new Set(arr.notes.filter((n) => n.t >= b * B - EPS && n.t < (b + 1) * B - EPS).map((n) => Math.round(n.t * 4))).size));
  const minBar = Math.max(width < 520 ? 130 : 170, busiest * (width < 520 ? 22 : 30) + 26);
  const perRow = Math.max(1, Math.min(4, Math.floor((width - prefixW(true)) / minBar)));
  const TOP = 80, GAP = 8 * LS, BOT = 58;
  const yT = TOP, yB = TOP + 4 * LS + GAP;
  const H = yB + 4 * LS + BOT;
  const yOf = (staff, dn) => (staff === 'R' ? yT + (38 - dn) * (LS / 2) : yB + (26 - dn) * (LS / 2));
  const glyph = (name, x, y, parent, cls) => {
    const g = GLYPHS[name];
    const p = el('path', { d: g[0], transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${S},${-S})` }, parent);
    if (cls) p.setAttribute('class', cls);
    return g[1] * S;
  };
  const headW = GLYPHS.headBlack[1] * S;
  const rows = [];
  const groupEls = arr.groups.map(() => []);
  const groupIndex = new Map(arr.groups.map((g, i) => [Math.round(g.t * 1000), i]));

  for (let b0 = 0, ri = 0; b0 < bars; b0 += perRow, ri++) {
    const row = { b0, b1: Math.min(bars, b0 + perRow) };
    const pre = prefixW(ri === 0);
    const barW = (width - pre - 6) / perRow;
    row.xOf = (t) => {
      const bar = Math.min(Math.floor(t / B + EPS), row.b1 - 1);
      return pre + (bar - row.b0) * barW + 14 + ((t - bar * B) / B) * (barW - 26);
    };
    row.barW = barW; row.pre = pre;
    const wrap = document.createElement('div');
    wrap.className = 'scorerow';
    const svg = el('svg', { width, height: H, viewBox: `0 0 ${width} ${H}` }, wrap);
    const rowEnd = pre + (row.b1 - row.b0) * barW;
    const staffG = { R: el('g', { class: 'staff' + (hands.R ? '' : ' dim') }, svg), L: el('g', { class: 'staff' + (hands.L ? '' : ' dim') }, svg) };
    for (const [staff, top] of [['R', yT], ['L', yB]]) {
      for (let i = 0; i < 5; i++) el('line', { x1: 6, x2: rowEnd, y1: top + i * LS, y2: top + i * LS, class: 'sl' }, staffG[staff]);
      glyph(staff === 'R' ? 'gClef' : 'fClef', 12, staff === 'R' ? top + 3 * LS : top + LS, staffG[staff], 'gl');
      const dns = sp.sig > 0 ? SIG_DN_SHARP : SIG_DN_FLAT;
      for (let i = 0; i < Math.abs(sp.sig); i++) glyph(sp.sig > 0 ? 'sharp' : 'flat', 40 + i * 8, yOf(staff, dns[i] - (staff === 'L' ? 14 : 0)), staffG[staff], 'gl');
      if (ri === 0) {
        const tx = 40 + Math.abs(sp.sig) * 8 + 4;
        glyph('t' + B, tx, top + LS, staffG[staff], 'gl');
        glyph('t4', tx, top + 3 * LS, staffG[staff], 'gl');
      }
    }
    // system line + brace
    el('line', { x1: 6, x2: 6, y1: yT, y2: yB + 4 * LS, class: 'bl' }, svg);
    const mid = (yT + yB + 4 * LS) / 2;
    el('path', { d: `M4,${yT} Q-3,${(yT + mid) / 2} 2,${mid} Q-3,${(mid + yB + 4 * LS) / 2} 4,${yB + 4 * LS}`, class: 'brace' }, svg);
    for (let b = row.b0; b <= row.b1; b++) {
      const x = pre + (b - row.b0) * barW;
      if (b > row.b0 || ri === 0) el('line', { x1: x, x2: x, y1: yT, y2: yB + 4 * LS, class: b === bars ? 'bl end' : 'bl' }, svg);
      if (b < row.b1) { const n = el('text', { x: x + 3, y: yT - 62, class: 'barno' }, svg); n.textContent = b + 1; }
    }
    for (const c of arr.chords) {
      if (c.t < row.b0 * B - EPS || c.t >= row.b1 * B - EPS) continue;
      const t = el('text', { x: row.xOf(c.t) - 4, y: yT - 48, class: 'chordname' }, svg);
      t.textContent = c.name;
    }

    // ---- notes, per staff ----
    for (const staff of ['R', 'L']) {
      const G = staffG[staff];
      const mine = arr.notes.filter((n) => n.hand === staff && n.t >= row.b0 * B - EPS && n.t < row.b1 * B - EPS);
      // chords (same start) -> events, split into notatable pieces
      const byT = new Map();
      for (const n of mine) { const k = Math.round(n.t * 1000); if (!byT.has(k)) byT.set(k, []); byT.get(k).push(n); }
      const events = [];
      for (const [, ns] of [...byT.entries()].sort((a, b) => a[0] - b[0])) {
        const t = ns[0].t;
        const barEnd = (Math.floor(t / B + EPS) + 1) * B;
        const d = Math.max(...ns.map((n) => n.d));
        const spelled = ns.map((n) => ({ n, ...sp.spell(n.midi) })).sort((a, b) => a.dn - b.dn);
        const parts = pieces(t, d, barEnd);
        parts.forEach((p, i) => events.push({ t: p.t, d: p.d, notes: spelled, first: i === 0, tieNext: i < parts.length - 1 }));
      }
      events.sort((a, b) => a.t - b.t);
      // rests: gaps per bar
      for (let b = row.b0; b < row.b1; b++) {
        const inBar = events.filter((e) => e.t >= b * B - EPS && e.t < (b + 1) * B - EPS);
        if (!inBar.length) { glyph('restWhole', (row.xOf(b * B) + row.xOf(b * B + B - 0.01)) / 2 - 6, (staff === 'R' ? yT : yB) + LS, G, 'gl rest'); continue; }
        let cur = b * B;
        const fill = (from, to) => {
          for (const p of pieces(from, to - from, to)) {
            const k = kindOf(p.d);
            const name = { w: 'restWhole', h: 'restHalf', q: 'restQuarter', e: 'rest8', s: 'rest16' }[k];
            const top = staff === 'R' ? yT : yB;
            glyph(name, row.xOf(p.t) - 3, k === 'w' ? top + LS : top + 2 * LS, G, 'gl rest');
            if (dotted(p.d)) glyph('dot', row.xOf(p.t) + 10, top + 1.5 * LS, G, 'gl rest');
          }
        };
        for (const e of inBar) {
          if (e.t > cur + 0.24) fill(cur, e.t);
          cur = Math.max(cur, e.t + e.d);
        }
        if ((b + 1) * B > cur + 0.24) fill(cur, (b + 1) * B);
      }
      // beams: runs of eighths/sixteenths inside one beat
      const beamable = (e) => e.d < 1 - EPS;
      const beams = [];
      for (let i = 0; i < events.length; i++) {
        const e = events[i];
        if (!beamable(e)) continue;
        const beat = Math.floor(e.t + EPS);
        const last = beams[beams.length - 1];
        const prev = events[i - 1];
        if (last && prev && last.includes(prev) && beamable(prev) && Math.floor(prev.t + EPS) === beat && Math.abs(prev.t + prev.d - e.t) < EPS) last.push(e);
        else beams.push([e]);
      }
      const beamOf = new Map();
      for (const bm of beams) if (bm.length > 1) for (const e of bm) beamOf.set(e, bm);
      const middle = staff === 'R' ? 34 : 22;
      const stemDir = (es) => {
        const all = es.flatMap((e) => e.notes.map((x) => x.dn));
        const avg = all.reduce((a, b) => a + b, 0) / all.length;
        return avg >= middle ? -1 : 1; // -1 = stem down
      };
      // accidentals state per bar
      let barNo = -1, state = {};
      for (const e of events) {
        const bar = Math.floor(e.t / B + EPS);
        if (bar !== barNo) { barNo = bar; state = {}; }
        const x = row.xOf(e.t);
        const bm = beamOf.get(e);
        const dir = bm ? stemDir(bm) : stemDir([e]);
        const k = kindOf(e.d);
        const g = el('g', { class: 'ev ' + (e.notes.some((x2) => x2.n.role === 'melody') ? 'mel' : 'acc') }, G);
        let prevDn = -99, shifted = false;
        const ys = [];
        for (const s of e.notes) {
          const y = yOf(staff, s.dn);
          ys.push(y);
          // ledger lines
          const ledgers = [];
          if (staff === 'R') { for (let d = 40; d <= s.dn; d += 2) ledgers.push(d); for (let d = 28; d >= s.dn; d -= 2) ledgers.push(d); } else { for (let d = 28; d <= s.dn; d += 2) ledgers.push(d); for (let d = 16; d >= s.dn; d -= 2) ledgers.push(d); }
          for (const d of ledgers) el('line', { x1: x - 3, x2: x + headW + 3, y1: yOf(staff, d), y2: yOf(staff, d), class: 'ledger' }, g);
          const second = s.dn - prevDn === 1 && !shifted;
          shifted = second;
          const hx = second ? (dir > 0 ? x + headW - 0.5 : x - headW + 0.5) : x;
          prevDn = s.dn;
          if (e.first) {
            const want = state[s.dn] !== undefined ? state[s.dn] : sp.sigAlt[s.li];
            if (want !== s.alt) {
              glyph(s.alt > 0 ? 'sharp' : s.alt < 0 ? 'flat' : 'natural', x - 11, y, g, 'gl');
              state[s.dn] = s.alt;
            }
          }
          const head = k === 'w' ? 'headWhole' : k === 'h' ? 'headHalf' : 'headBlack';
          glyph(head, hx, y, g, 'head f' + (s.n.finger || 0));
          if (dotted(e.d)) glyph('dot', hx + headW + 3, onLine(staff, s.dn) ? y - LS / 2 : y, g, 'gl');
          if (e.tieNext) {
            const x2 = row.xOf(e.t + e.d) + (e.t + e.d >= row.b1 * B - EPS ? 18 : 0);
            const ty = y + (dir > 0 ? 6 : -6);
            el('path', { d: `M${hx + headW},${ty} Q${(hx + headW + x2) / 2},${ty + (dir > 0 ? 7 : -7)} ${x2},${ty}`, class: 'tie' }, g);
          }
          const gi = groupIndex.get(Math.round(s.n.t * 1000));
          if (gi !== undefined && e.first) groupEls[gi].push(g);
        }
        // stem
        let stemEnd = null;
        if (k !== 'w') {
          const lo = Math.max(...ys), hi = Math.min(...ys);
          let sx, y1, y2;
          if (dir > 0) { sx = x + headW - 0.6; y1 = lo - 1; y2 = hi - 3.5 * LS; } else { sx = x + 0.6; y1 = hi + 1; y2 = lo + 3.5 * LS; }
          if (bm) {
            const all = bm.flatMap((b) => b.notes.map((n) => yOf(staff, n.dn)));
            y2 = dir > 0 ? Math.min(...all) - 3.5 * LS : Math.max(...all) + 3.5 * LS;
            e.stem = { x: sx, y: y2 };
          }
          el('line', { x1: sx, x2: sx, y1, y2, class: 'stem' }, g);
          stemEnd = y2;
          if (!bm && (k === 'e' || k === 's')) glyph((k === 'e' ? 'flag8' : 'flag16') + (dir > 0 ? 'Up' : 'Down'), sx - 0.6, y2, g, 'gl');
        }
        // finger numbers
        if (showFingers && e.first) {
          const order = staff === 'R' ? e.notes.slice().sort((a, b) => a.dn - b.dn) : e.notes.slice().sort((a, b) => b.dn - a.dn);
          order.forEach((s, i) => {
            if (!s.n.finger) return;
            const top = Math.min(...ys, stemEnd ?? Infinity), bot = Math.max(...ys, stemEnd ?? -Infinity);
            const y = staff === 'R' ? Math.min(yT - 8, top - 9) - i * 11 : Math.max(yB + 4 * LS + 16, bot + 15) + i * 11;
            const t = el('text', { x: x + headW / 2, y, 'text-anchor': 'middle', class: 'fingerno', fill: FINGER_COLORS[s.n.finger] }, g);
            t.textContent = s.n.finger;
          });
        }
      }
      // draw beams
      for (const bm of beams) {
        if (bm.length < 2) continue;
        const a = bm[0].stem, z = bm[bm.length - 1].stem;
        if (!a || !z) continue;
        const dir = stemDir(bm);
        const th = 3.6;
        const bg = el('g', { class: 'beam' }, G);
        el('path', { d: `M${a.x},${a.y} L${z.x + 0.6},${z.y} L${z.x + 0.6},${z.y + dir * th} L${a.x},${a.y + dir * th} Z` }, bg);
        // secondary beams for sixteenths
        for (let i = 0; i < bm.length; i++) {
          if (bm[i].d > 0.25 + EPS) continue;
          const y = bm[i].stem.y + dir * (th + 2.4);
          const nb = bm[i + 1] && bm[i + 1].d <= 0.25 + EPS ? bm[i + 1] : null;
          const pb = bm[i - 1] && bm[i - 1].d <= 0.25 + EPS ? bm[i - 1] : null;
          if (nb) el('path', { d: `M${bm[i].stem.x},${y} L${nb.stem.x + 0.6},${y} L${nb.stem.x + 0.6},${y + dir * th} L${bm[i].stem.x},${y + dir * th} Z` }, bg);
          else if (!pb) { const x0 = bm[i].stem.x, x1 = i > 0 ? x0 - 7 : x0 + 7; el('path', { d: `M${x0},${y} L${x1},${y} L${x1},${y + dir * th} L${x0},${y + dir * th} Z` }, bg); }
        }
      }
    }

    const head = document.createElement('div');
    head.className = 'playhead';
    head.style.top = yT - 14 + 'px';
    head.style.height = yB + 4 * LS - yT + 28 + 'px';
    wrap.appendChild(head);
    wrap.addEventListener('click', (ev) => {
      const r = svg.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const bar = row.b0 + Math.floor((x - pre) / barW);
      if (bar < row.b0 || bar >= row.b1) return;
      const within = (x - pre - (bar - row.b0) * barW - 14) / (barW - 26);
      const beat = bar * B + Math.max(0, Math.min(B - 0.01, within * B));
      let best = bar * B, bd = Infinity;
      for (const g of arr.groups) { const d = Math.abs(g.t - beat); if (d < bd) { bd = d; best = g.t; } }
      if (onSeek) onSeek(best);
    });
    container.appendChild(wrap);
    row.wrap = wrap; row.head = head;
    rows.push(row);
  }
  function onLine(staff, dn) { return staff === 'R' ? (dn - 30) % 2 === 0 : (dn - 18) % 2 === 0; }

  let curRow = -1, curGroup = -1;
  return {
    setTime(beat, follow) {
      const bar = Math.floor(beat / B + EPS);
      const ri = Math.min(rows.length - 1, Math.max(0, Math.floor(bar / perRow)));
      if (ri !== curRow) {
        if (rows[curRow]) rows[curRow].head.style.display = 'none';
        rows[ri].head.style.display = 'block';
        curRow = ri;
        if (follow) {
          const w = rows[ri].wrap;
          const cTop = container.scrollTop, cH = container.clientHeight;
          if (w.offsetTop < cTop || w.offsetTop + w.offsetHeight > cTop + cH) container.scrollTo({ top: Math.max(0, w.offsetTop - 4), behavior: 'smooth' });
        }
      }
      rows[ri].head.style.left = rows[ri].xOf(Math.min(beat, arr.length - 0.001)) + 'px';
      let lo = 0, hi = arr.groups.length - 1, gi = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (arr.groups[m].t <= beat + EPS) { gi = m; lo = m + 1; } else hi = m - 1; }
      if (gi !== curGroup) {
        if (groupEls[curGroup]) groupEls[curGroup].forEach((e) => e.classList.remove('hit'));
        if (groupEls[gi]) groupEls[gi].forEach((e) => e.classList.add('hit'));
        curGroup = gi;
      }
    },
  };
}
