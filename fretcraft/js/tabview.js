// SVG tablature with chord names, finger numbers, picking letters and a moving playhead.
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};
export const FINGER_COLORS = { 1: '#4da3ff', 2: '#3fd19a', 3: '#ffb347', 4: '#ff6fa8' };

export function renderTab(container, arr, { showFingers = true, onSeek } = {}) {
  container.innerHTML = '';
  const B = arr.beatsPerBar;
  const bars = arr.length / B;
  const width = Math.max(300, container.clientWidth - 8);
  const leftPad = 22;
  const minBar = B * 2 * (width < 520 ? 16 : 25) + 24;
  const perRow = Math.max(1, Math.floor((width - leftPad) / minBar));
  const barW = (width - leftPad - 4) / perRow;
  const LS = 15, top = 38, H = top + LS * 5 + (showFingers ? 34 : 16);
  const rows = [];
  const groupEls = arr.groups.map(() => []);
  const groupIndex = new Map(arr.groups.map((g, i) => [g.t.toFixed(3), i]));
  const xOf = (t, row) => {
    const bar = Math.min(Math.floor(t / B + 1e-6), row.b1 - 1);
    return leftPad + (bar - row.b0) * barW + 14 + ((t - bar * B) / B) * (barW - 24);
  };
  for (let b0 = 0; b0 < bars; b0 += perRow) {
    const row = { b0, b1: Math.min(bars, b0 + perRow) };
    const wrap = document.createElement('div');
    wrap.className = 'tabrow';
    const svg = el('svg', { width, height: H, viewBox: `0 0 ${width} ${H}` }, wrap);
    const rowW = leftPad + (row.b1 - row.b0) * barW;
    ['e', 'B', 'G', 'D', 'A', 'E'].forEach((nm, i) => {
      el('line', { x1: leftPad, x2: rowW, y1: top + i * LS, y2: top + i * LS, class: 'str' }, svg);
      const tx = el('text', { x: 6, y: top + i * LS + 4, class: 'slabel' }, svg);
      tx.textContent = nm;
    });
    for (let b = row.b0; b <= row.b1; b++) {
      const x = leftPad + (b - row.b0) * barW;
      el('line', { x1: x, x2: x, y1: top, y2: top + 5 * LS, class: b === bars ? 'bar end' : 'bar' }, svg);
      if (b < row.b1) { const n = el('text', { x: x + 3, y: top - 26, class: 'barno' }, svg); n.textContent = b + 1; }
      if (b < row.b1) for (let q = 1; q < B; q++) {
        const bx = leftPad + (b - row.b0) * barW + 14 + (q / B) * (barW - 24);
        el('line', { x1: bx, x2: bx, y1: top + 5 * LS + 3, y2: top + 5 * LS + 6, class: 'tick' }, svg);
      }
    }
    for (const c of arr.chords) {
      if (c.t < row.b0 * B - 1e-6 || c.t >= row.b1 * B - 1e-6) continue;
      const t = el('text', { x: xOf(c.t, row) - 4, y: top - 13, class: 'chordname' }, svg);
      t.textContent = c.name;
    }
    for (const n of arr.notes) {
      if (n.t < row.b0 * B - 1e-6 || n.t >= row.b1 * B - 1e-6) continue;
      const x = xOf(n.t, row), y = top + (n.s - 1) * LS;
      const g = el('g', { class: 'note ' + n.role }, svg);
      const txt = String(n.f);
      const w = txt.length * 7 + 4;
      el('rect', { x: x - w / 2, y: y - 7, width: w, height: 14, rx: 3, class: 'nbg' }, g);
      const t = el('text', { x, y: y + 4.5, 'text-anchor': 'middle', class: 'fret' }, g);
      t.textContent = txt;
      if (showFingers && n.finger && n.f > 0) {
        const fn = el('text', { x: x + w / 2 + 1, y: y - 2, class: 'fingerno', fill: FINGER_COLORS[n.finger] }, g);
        fn.textContent = n.finger;
      }
      const gi = groupIndex.get(n.t.toFixed(3));
      if (gi !== undefined) groupEls[gi].push(g);
    }
    if (showFingers) {
      for (const g of arr.groups) {
        if (g.t < row.b0 * B - 1e-6 || g.t >= row.b1 * B - 1e-6) continue;
        const letters = g.notes.slice().sort((a, b) => b.s - a.s).map((n) => n.pluck).join('');
        const t = el('text', { x: xOf(g.t, row), y: top + 5 * LS + 22, 'text-anchor': 'middle', class: 'pima' }, svg);
        t.textContent = letters;
      }
    }
    const head = document.createElement('div');
    head.className = 'playhead';
    head.style.top = top - 10 + 'px';
    head.style.height = LS * 5 + 20 + 'px';
    wrap.appendChild(head);
    wrap.addEventListener('click', (ev) => {
      const r = svg.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const bar = row.b0 + Math.floor((x - leftPad) / barW);
      if (bar < row.b0 || bar >= row.b1) return;
      const within = (x - leftPad - (bar - row.b0) * barW - 14) / (barW - 24);
      const beat = bar * B + Math.max(0, Math.min(B - 0.01, within * B));
      let best = bar * B, bd = Infinity;
      for (const g of arr.groups) { const d = Math.abs(g.t - beat); if (d < bd) { bd = d; best = g.t; } }
      onSeek && onSeek(best);
    });
    container.appendChild(wrap);
    row.wrap = wrap; row.head = head;
    rows.push(row);
  }
  let curRow = -1, curGroup = -1;
  return {
    setTime(beat, follow) {
      const bar = Math.floor(beat / B + 1e-6);
      const ri = Math.min(rows.length - 1, Math.max(0, Math.floor(bar / perRow)));
      if (ri !== curRow) {
        if (rows[curRow]) rows[curRow].head.style.display = 'none';
        rows[ri].head.style.display = 'block';
        curRow = ri;
        if (follow) {
          const w = rows[ri].wrap;
          const cTop = container.scrollTop, cH = container.clientHeight;
          if (w.offsetTop < cTop || w.offsetTop + w.offsetHeight > cTop + cH) container.scrollTo({ top: Math.max(0, w.offsetTop - 8), behavior: 'smooth' });
        }
      }
      rows[ri].head.style.left = xOf(Math.min(beat, arr.length - 0.001), rows[ri]) + 'px';
      let gi = -1;
      for (let i = 0; i < arr.groups.length && arr.groups[i].t <= beat + 1e-6; i++) gi = i;
      if (gi !== curGroup) {
        if (groupEls[curGroup]) groupEls[curGroup].forEach((e) => e.classList.remove('hit'));
        if (groupEls[gi]) groupEls[gi].forEach((e) => e.classList.add('hit'));
        curGroup = gi;
      }
    },
  };
}
