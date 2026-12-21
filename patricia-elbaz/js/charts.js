/* Small SVG chart kit: scales, candles, lines, hover. No dependencies. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function txt(parent, x, y, s, cls, anchor) {
    var t = el('text', { x: x, y: y, class: cls || 'lbl', 'text-anchor': anchor || 'start' }, parent);
    t.textContent = s; return t;
  }
  function scale(d0, d1, r0, r1) {
    var f = function (v) { return r0 + (v - d0) / (d1 - d0) * (r1 - r0); };
    f.invert = function (p) { return d0 + (p - r0) / (r1 - r0) * (d1 - d0); };
    return f;
  }
  function sma(all, n) {
    var out = new Array(all.length), sum = 0;
    for (var i = 0; i < all.length; i++) {
      sum += all[i].c;
      if (i >= n) sum -= all[i - n].c;
      out[i] = i >= n - 1 ? sum / n : null;
    }
    return out;
  }
  function niceTicks(lo, hi, count) {
    var step = (hi - lo) / count, mag = Math.pow(10, Math.floor(Math.log10(step)));
    var norm = step / mag, nice = norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10;
    step = nice * mag;
    var out = [], v = Math.ceil(lo / step) * step;
    for (; v <= hi + 1e-12; v += step) out.push(+v.toFixed(6));
    return out;
  }
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); }

  /* Base candlestick frame. Returns helpers to draw layers on top. */
  function frame(svg, data, opt) {
    clear(svg);
    var W = Math.max(280, svg.parentNode.clientWidth - 32);
    var H = opt.height ? opt.height(W) : Math.round(Math.max(260, Math.min(W * 0.62, 520)));
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    var pad = { l: 8, r: opt.right != null ? opt.right : 58, t: 14, b: opt.axisX === false ? 8 : 26 };
    var lo = Infinity, hi = -Infinity;
    data.forEach(function (d) { lo = Math.min(lo, d.l); hi = Math.max(hi, d.h); });
    if (opt.extra) opt.extra.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); });
    var m = (hi - lo) * 0.06; lo -= m; hi += m;
    var x = scale(-0.5, data.length - 0.5, pad.l, W - pad.r);
    var y = scale(lo, hi, H - pad.b, pad.t);
    var bw = Math.max(1.5, (x(1) - x(0)) * 0.62);

    if (opt.axisY !== false) {
      var ax = el('g', { class: 'axis' }, svg);
      niceTicks(lo, hi, H < 340 ? 4 : 6).forEach(function (v) {
        el('line', { x1: pad.l, x2: W - pad.r, y1: y(v), y2: y(v) }, ax);
        txt(ax, W - pad.r + 8, y(v) + 4, v.toFixed(v < 10 ? 4 : 0), '', 'start');
      });
    }
    if (opt.axisX !== false) {
      var axx = el('g', { class: 'axis' }, svg);
      var every = W < 520 ? 60 : 30;
      for (var i = 0; i < data.length; i += every) txt(axx, x(i), H - 6, 'S' + (i + 1), '', 'middle');
    }
    var root = el('g', {}, svg);
    return { svg: svg, root: root, W: W, H: H, pad: pad, x: x, y: y, bw: bw, lo: lo, hi: hi };
  }

  function candles(f, data, parent) {
    var g = el('g', { class: 'candles' }, parent || f.root);
    data.forEach(function (d, i) {
      var up = d.c >= d.o, cls = up ? 'c-up' : 'c-down';
      var cx = f.x(i);
      el('line', { x1: cx, x2: cx, y1: f.y(d.h), y2: f.y(d.l), class: cls + ' c-wick' }, g);
      var y0 = f.y(Math.max(d.o, d.c)), y1 = f.y(Math.min(d.o, d.c));
      el('rect', { x: cx - f.bw / 2, y: y0, width: f.bw, height: Math.max(1, y1 - y0), rx: Math.min(2, f.bw / 4), class: cls + ' c-body' }, g);
    });
    return g;
  }

  function path(f, values, offset) {
    var d = '', started = false;
    values.forEach(function (v, i) {
      if (v == null) return;
      d += (started ? 'L' : 'M') + f.x(i + (offset || 0)).toFixed(1) + ',' + f.y(v).toFixed(1);
      started = true;
    });
    return d;
  }

  function line(f, values, attrs, parent) {
    var p = el('path', Object.assign({ d: path(f, values) }, attrs), parent || f.root);
    return p;
  }

  function drawable(p) {
    try { var len = p.getTotalLength(); p.style.setProperty('--len', Math.ceil(len)); p.classList.add('draw'); } catch (e) { }
    return p;
  }

  /* Hover layer: crosshair + tooltip. tipEl is an absolutely positioned div inside the chart frame. */
  function hover(f, data, tipEl, extra) {
    var g = el('g', { 'pointer-events': 'none' }, f.svg);
    var vl = el('line', { class: 'hover-line', y1: f.pad.t, y2: f.H - f.pad.b, opacity: 0 }, g);
    var hit = el('rect', { x: f.pad.l, y: 0, width: f.W - f.pad.l - f.pad.r, height: f.H, fill: 'transparent', style: 'cursor:crosshair' }, f.svg);
    function show(evt) {
      var rect = f.svg.getBoundingClientRect();
      var px = (evt.touches ? evt.touches[0].clientX : evt.clientX) - rect.left;
      var i = Math.round(f.x.invert(px * (f.W / rect.width)));
      i = Math.max(0, Math.min(data.length - 1, i));
      var d = data[i], cx = f.x(i);
      vl.setAttribute('x1', cx); vl.setAttribute('x2', cx); vl.setAttribute('opacity', 1);
      var rows = '<b>Session ' + (i + 1) + '</b>O ' + d.o.toFixed(4) + '  H ' + d.h.toFixed(4) + '<br>L ' + d.l.toFixed(4) + '  C ' + d.c.toFixed(4);
      if (extra) rows += extra(i);
      tipEl.innerHTML = rows; tipEl.hidden = false;
      var fr = tipEl.parentNode.getBoundingClientRect();
      var left = rect.left - fr.left + cx * (rect.width / f.W);
      var tw = tipEl.offsetWidth;
      left = left + 14 + tw > fr.width ? left - tw - 14 : left + 14;
      tipEl.style.left = Math.max(4, left) + 'px';
      tipEl.style.top = (rect.top - fr.top + 12) + 'px';
    }
    function hide() { vl.setAttribute('opacity', 0); tipEl.hidden = true; }
    hit.addEventListener('pointermove', show);
    hit.addEventListener('pointerdown', show);
    hit.addEventListener('pointerleave', hide);
  }

  window.PEChart = { el: el, txt: txt, scale: scale, sma: sma, frame: frame, candles: candles, line: line, path: path, drawable: drawable, hover: hover, clear: clear };
})();
