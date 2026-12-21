/* Illustrative price series. Deterministic (seeded) so every visitor sees the same chart.
   Not real market data. The first WARM sessions only feed the long moving averages. */
(function () {
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var r = rng(1989);
  function gauss() { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  var WARM = 200;
  // [global index, close]. Display index = global - WARM.
  var way = [
    [0, 1.3420], [70, 1.3560], [140, 1.3470], [200, 1.3350], [230, 1.2900], [238, 1.3010],
    [255, 1.2650], [265, 1.2760], [280, 1.2630], [292, 1.2765], [300, 1.2668],
    [312, 1.2905], [320, 1.2808], [335, 1.3140], [348, 1.2950], [379, 1.3310]
  ];
  var closes = [];
  for (var s = 0; s < way.length - 1; s++) {
    var a = way[s], b = way[s + 1], n = b[0] - a[0];
    var walk = [0];
    for (var k = 1; k <= n; k++) walk.push(walk[k - 1] + gauss() * 0.0024);
    for (k = 0; k < n; k++) {
      var t = k / n;
      var bridge = walk[k] - t * walk[n];
      var ease = t; // linear drift between pivots
      closes.push(a[1] + (b[1] - a[1]) * ease + bridge * Math.sin(Math.PI * t) * 1.2);
    }
  }
  closes.push(way[way.length - 1][1]);

  var all = [];
  for (var i = 0; i < closes.length; i++) {
    var c = closes[i];
    var o = i === 0 ? c : closes[i - 1] + gauss() * 0.0008;
    var top = Math.max(o, c), bot = Math.min(o, c);
    var h = top + Math.abs(gauss()) * 0.0018 + 0.0003;
    var l = bot - Math.abs(gauss()) * 0.0018 - 0.0003;
    all.push({ o: o, h: h, l: l, c: c });
  }

  // Hand-shaped candles the story points at (display indices).
  function set(d, o, h, l, c) { all[d + WARM] = { o: o, h: h, l: l, c: c }; }
  set(55, 1.2672, 1.2690, 1.2582, 1.2662);           // spike low: long lower wick under support
  set(80, 1.2652, 1.2668, 1.2621, 1.2640);           // retest of support
  set(100, 1.2690, 1.2702, 1.2655, 1.2676);          // higher low
  set(135, 1.3128, 1.3172, 1.3098, 1.3131);          // doji at the high
  set(148, 1.2978, 1.2990, 1.2938, 1.2972);          // pullback low near the 38.2% level
  all[56 + WARM].o = 1.2664; all[81 + WARM].o = 1.2642; all[101 + WARM].o = 1.2678;
  all[136 + WARM].o = 1.3130; all[149 + WARM].o = 1.2974;
  all.forEach(function (d) { d.h = Math.max(d.h, d.o, d.c); d.l = Math.min(d.l, d.o, d.c); });

  window.PE_DATA = {
    all: all,
    warm: WARM,
    view: all.slice(WARM),
    marks: {
      spike: 55, doji: 135,
      support: 1.2632,
      base: [48, 108],
      // alternating swing points for Dow Theory (display index, 'L' or 'H')
      swings: [[80, 'L'], [92, 'H'], [100, 'L'], [112, 'H'], [120, 'L'], [135, 'H'], [148, 'L']],
      fibFrom: 80, fibTo: 135, pull: 148,
      plan: { from: 150, entry: 1.3005, stop: 1.2885, target: 1.3300 }
    }
  };
})();
