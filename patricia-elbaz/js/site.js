(function () {
  var C = window.PEChart, D = window.PE_DATA, M = D.marks;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- header, progress, reveals ---------- */
  var top = $('.top'), bar = $('#progressBar');
  function onScrollChrome() {
    var h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    top.classList.toggle('solid', h.scrollTop > 40);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.classList.contains('stats')) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(function (n) { io.observe(n); });

  function countUp(root) {
    $$('[data-count]', root).forEach(function (b) {
      var end = +b.dataset.count, suf = b.dataset.suffix || '', start = end > 1000 ? end - 40 : 0, t0 = null;
      if (reduce) return;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(start + (end - start) * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- hero: candles that print in, drift on scroll ---------- */
  var heroSvg = $('#heroChart');
  function drawHero() {
    C.clear(heroSvg);
    var W = window.innerWidth, H = window.innerHeight;
    heroSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var data = D.all.slice(80);
    var lo = Infinity, hi = -Infinity;
    data.forEach(function (d) { lo = Math.min(lo, d.l); hi = Math.max(hi, d.h); });
    var x = C.scale(0, data.length, -20, W * 1.15), y = C.scale(lo, hi, H * 0.92, H * 0.12);
    var bw = Math.max(2, (x(1) - x(0)) * 0.6);
    var g = C.el('g', { id: 'heroG' }, heroSvg);
    var ma = C.sma(data, 20);
    data.forEach(function (d, i) {
      var cls = d.c >= d.o ? 'c-up' : 'c-down', cx = x(i);
      var cg = C.el('g', { style: reduce ? '' : 'opacity:0;transition:opacity .4s ' + (i * 8) + 'ms' }, g);
      C.el('line', { x1: cx, x2: cx, y1: y(d.h), y2: y(d.l), class: cls + ' c-wick' }, cg);
      var y0 = y(Math.max(d.o, d.c)), y1 = y(Math.min(d.o, d.c));
      C.el('rect', { x: cx - bw / 2, y: y0, width: bw, height: Math.max(1, y1 - y0), class: cls + ' c-body' }, cg);
    });
    var dpath = '';
    ma.forEach(function (v, i) { if (v != null) dpath += (dpath ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); });
    var p = C.el('path', { d: dpath, fill: 'none', stroke: '#d9b46a', 'stroke-width': 2, opacity: .8 }, g);
    if (!reduce) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      p.style.transition = 'stroke-dashoffset 3.2s ease .3s';
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        $$('#heroG > g').forEach(function (n) { n.style.opacity = 1; });
        p.style.strokeDashoffset = 0;
      }); });
    }
  }
  function heroParallax() {
    var g = $('#heroG'); if (!g || reduce) return;
    var s = Math.min(window.scrollY, window.innerHeight);
    g.setAttribute('transform', 'translate(' + (-s * 0.25) + ',' + (s * 0.15) + ')');
  }

  /* ---------- method: scrollytelling chart ---------- */
  var mSvg = $('#methodChart'), mTip = $('#methodTip'), badge = $('#stepBadge');
  var LAYERS_BY_STEP = [[], ['shapes'], ['ma'], ['ma', 'support', 'base'], ['support', 'dow'], ['dow', 'fib'], ['support', 'base', 'plan']];
  var curStep = 0, layers = {};
  var ma20 = C.sma(D.all, 20).slice(D.warm), ma200 = C.sma(D.all, 200).slice(D.warm);

  function drawMethod() {
    var v = D.view;
    var f = C.frame(mSvg, v, { extra: [M.plan.target + 0.003].concat(ma200.filter(Number)), height: function (W) { return Math.round(Math.max(280, Math.min(W * 0.66, Math.min(560, window.innerHeight * 0.62)))); } });
    var g;
    layers = {};
    function L(name) { g = C.el('g', { class: 'layer' }, f.root); layers[name] = g; return g; }

    // support zone first so it sits under candles
    L('support');
    var bx0 = f.x(M.base[0]), bx1 = f.x(M.base[1]);
    L('base');
    C.el('rect', { x: bx0, y: f.y(1.2790), width: bx1 - bx0, height: f.y(M.support - 0.0035) - f.y(1.2790), class: 'zone', rx: 8 }, g);
    C.txt(g, (bx0 + bx1) / 2, f.y(1.2790) - 8, 'Base-building', 'lbl', 'middle');
    g = layers.support;
    C.el('line', { x1: f.x(20), x2: f.x(v.length - 1), y1: f.y(M.support), y2: f.y(M.support), class: 'level' }, g);
    C.txt(g, f.x(20), f.y(M.support) + 16, 'Support', 'lbl-2');

    C.candles(f, v);

    L('shapes');
    [[M.spike, 'Spike low', 'l'], [M.doji, 'Doji', 'h']].forEach(function (s) {
      var d = v[s[0]], cx = f.x(s[0]), cy = s[2] === 'l' ? f.y(d.l) + 2 : f.y(d.h) - 2;
      C.el('circle', { cx: cx, cy: f.y((d.h + d.l) / 2), r: Math.max(14, (f.y(d.l) - f.y(d.h)) / 2 + 8), class: 'hl-ring' }, g);
      var ty = s[2] === 'l' ? f.y(d.l) + 34 : f.y(d.h) - 30;
      C.txt(g, cx, ty, s[1], 'lbl', 'middle');
    });

    L('ma');
    C.drawable(C.line(f, ma20, { class: 'ma-line', stroke: 'var(--ma1)' }, g));
    C.drawable(C.line(f, ma200, { class: 'ma-line', stroke: 'var(--ma2)' }, g));
    var last = v.length - 1;
    C.txt(g, f.W - f.pad.r + 8, f.y(ma20[last]) - 10, '20-day', 'lbl');
    C.txt(g, f.W - f.pad.r + 8, f.y(ma200[last]) + 16, '200-day', 'lbl');

    L('dow');
    var pts = M.swings.map(function (s) { var d = v[s[0]]; return [f.x(s[0]), f.y(s[1] === 'H' ? d.h : d.l), s]; });
    C.drawable(C.el('path', { d: 'M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L'), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 1.5 }, g));
    pts.forEach(function (p, k) {
      var isH = p[2][1] === 'H';
      var lab = k === 0 ? 'Low' : (isH ? (k === 1 ? 'High' : 'HH') : 'HL');
      C.el('circle', { cx: p[0], cy: p[1], r: 4.5, fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
      C.txt(g, p[0], isH ? p[1] - 12 : p[1] + 20, lab, 'lbl', 'middle');
    });

    L('fib');
    var lo = v[M.fibFrom].l, hi = v[M.fibTo].h;
    [0, 0.382, 0.5, 0.618, 1].forEach(function (r) {
      var lvl = hi - (hi - lo) * r;
      C.el('line', { x1: f.x(M.fibFrom), x2: f.x(v.length - 1), y1: f.y(lvl), y2: f.y(lvl), class: 'fib' }, g);
      C.txt(g, f.x(M.fibFrom) - 6, f.y(lvl) + 4, (r * 100).toFixed(r % 0.5 === 0 ? 0 : 1) + '%', 'lbl', 'end');
    });
    var pd = v[M.pull];
    C.el('circle', { cx: f.x(M.pull), cy: f.y(pd.l), r: 12, class: 'hl-ring' }, g);
    C.txt(g, f.x(M.pull), f.y(pd.l) + 46, 'Pullback holds', 'lbl', 'middle');

    L('plan');
    var P = M.plan, px0 = f.x(P.from), px1 = f.x(v.length - 1);
    [['plan-target', P.target, 'Target'], ['plan-entry', P.entry, 'Entry'], ['plan-stop', P.stop, 'Stop-loss']].forEach(function (q) {
      C.el('line', { x1: px0, x2: px1, y1: f.y(q[1]), y2: f.y(q[1]), class: q[0] }, g);
      C.txt(g, px0 - 6, f.y(q[1]) + 4, q[2], 'lbl', 'end');
    });
    C.el('rect', { x: px0, y: f.y(P.target), width: px1 - px0, height: f.y(P.entry) - f.y(P.target), fill: 'var(--up)', opacity: .1 }, g);
    C.el('rect', { x: px0, y: f.y(P.entry), width: px1 - px0, height: f.y(P.stop) - f.y(P.entry), fill: 'var(--down)', opacity: .12 }, g);

    C.hover(f, v, mTip, function (i) {
      return curStep >= 2 && ma20[i] ? '<br>20d ' + ma20[i].toFixed(4) + '  200d ' + ma200[i].toFixed(4) : '';
    });
    setStep(curStep, true);
  }

  function setStep(n, force) {
    if (n === curStep && !force) return;
    curStep = n;
    var on = LAYERS_BY_STEP[n] || [];
    Object.keys(layers).forEach(function (k) { layers[k].classList.toggle('on', on.indexOf(k) >= 0); });
    badge.textContent = (n + 1) + ' / ' + LAYERS_BY_STEP.length;
    $$('.step').forEach(function (s) { s.classList.toggle('active', +s.dataset.step === n); });
  }
  function pickStep() {
    var mid = window.innerHeight * (window.innerWidth <= 900 ? 0.88 : 0.66), best = 0;
    $$('.step').forEach(function (s) { if (s.querySelector('h3').getBoundingClientRect().top < mid) best = +s.dataset.step; });
    setStep(best);
  }

  /* ---------- playground ---------- */
  var pSvg = $('#playChart'), pTip = $('#playTip'), maIn = $('#maLen'), maOut = $('#maOut');
  var style = 'candle', curMA = [];
  function drawPlay() {
    var n = +maIn.value; maOut.textContent = n;
    var v = D.view;
    curMA = C.sma(D.all, n).slice(D.warm);
    var f = C.frame(pSvg, v, { height: function (W) { return Math.round(Math.max(240, Math.min(W * 0.42, 380))); } });
    if (style === 'candle') C.candles(f, v);
    else C.line(f, v.map(function (d) { return d.c; }), { fill: 'none', stroke: 'var(--ink-2)', 'stroke-width': 1.5 });
    C.line(f, curMA, { class: 'ma-line', stroke: 'var(--ma1)' });
    var last = v.length - 1;
    C.txt(f.root, f.W - f.pad.r + 8, f.y(curMA[last]) - 10, n + '-day', 'lbl');
    // crossings
    var crosses = 0, prev = null;
    var marks = C.el('g', {}, f.root);
    v.forEach(function (d, i) {
      var s = d.c >= curMA[i] ? 1 : -1;
      if (prev != null && s !== prev) {
        crosses++;
        C.el('circle', { cx: f.x(i), cy: f.y(curMA[i]), r: 4, fill: s > 0 ? 'var(--up)' : 'var(--down)', stroke: 'var(--surface)', 'stroke-width': 2 }, marks);
      }
      prev = s;
    });
    $('#crossCount').textContent = crosses;
    $('#lastSignal').textContent = v[last].c >= curMA[last] ? 'Above' : 'Below';
    C.hover(f, v, pTip, function (i) { return '<br>' + n + 'd avg ' + curMA[i].toFixed(4); });
    var rows = '';
    v.forEach(function (d, i) { rows += '<tr><td>' + (i + 1) + '</td><td>' + d.o.toFixed(4) + '</td><td>' + d.h.toFixed(4) + '</td><td>' + d.l.toFixed(4) + '</td><td>' + d.c.toFixed(4) + '</td><td>' + curMA[i].toFixed(4) + '</td></tr>'; });
    $('#playTable tbody').innerHTML = rows;
  }
  maIn.addEventListener('input', drawPlay);
  $$('[data-style]').forEach(function (b) {
    b.addEventListener('click', function () {
      style = b.dataset.style;
      $$('[data-style]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      drawPlay();
    });
  });

  /* ---------- Dow Theory phases ---------- */
  var dSvg = $('#dowChart'), dowPhase = -1, dowLockUntil = 0, dowParts = [];
  var PH = [[0, 32, 'Accumulation'], [32, 72, 'Public participation'], [72, 100, 'Distribution']];
  function dowCurve() {
    var out = [], seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; }
    for (var i = 0; i <= 100; i++) {
      var base;
      if (i < 32) base = 10 + i * 0.12 + Math.sin(i / 3) * 1.6;
      else if (i < 72) { var t = (i - 32) / 40; base = 13.8 + (t * t * (3 - 2 * t)) * 42; }
      else base = 56 + Math.sin((i - 72) / 4) * 3 - Math.pow((i - 72) / 28, 2) * 6;
      out.push(base + rnd() * 2.2);
    }
    return out;
  }
  var DOW = dowCurve();
  function drawDow() {
    C.clear(dSvg);
    var W = Math.max(280, dSvg.parentNode.clientWidth - 32), H = Math.round(Math.max(240, Math.min(W * 0.62, 420)));
    dSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); dSvg.setAttribute('width', W); dSvg.setAttribute('height', H);
    var x = C.scale(0, 100, 8, W - 8), y = C.scale(0, 70, H - 14, 34);
    dowParts = [];
    PH.forEach(function (p, k) {
      var g = C.el('g', { class: 'ph-zone', style: 'cursor:pointer' }, dSvg);
      C.el('rect', { x: x(p[0]) + 1, y: 0, width: x(p[1]) - x(p[0]) - 2, height: H, fill: '#ffffff', opacity: 0.04, rx: 10 }, g);
      C.txt(g, (x(p[0]) + x(p[1])) / 2, 20, W < 480 ? ['Accum.', 'Participation', 'Distrib.'][k] : p[2], 'lbl', 'middle');
      var seg = DOW.slice(p[0], p[1] + 1).map(function (v, i) { return x(p[0] + i).toFixed(1) + ',' + y(v).toFixed(1); });
      var area = C.el('path', { d: 'M' + x(p[0]) + ',' + y(0) + 'L' + seg.join('L') + 'L' + x(p[1]) + ',' + y(0) + 'Z', fill: 'var(--ma1)', opacity: 0.12 }, g);
      var ln = C.el('path', { d: 'M' + seg.join('L'), fill: 'none', stroke: 'var(--ma1)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
      g.addEventListener('pointerenter', function () { dowLockUntil = Date.now() + 2500; setPhase(k, true); });
      g.addEventListener('click', function () { dowLockUntil = Date.now() + 2500; setPhase(k, true); });
      dowParts.push(g);
    });
    setPhase(Math.max(0, dowPhase), true);
  }
  function setPhase(k, force) {
    if (k === dowPhase && !force) return;
    dowPhase = k;
    dowParts.forEach(function (g, i) { g.style.opacity = i === k ? 1 : 0.35; });
    $$('#phaseList li').forEach(function (li) { li.classList.toggle('on', +li.dataset.phase === k); });
  }
  $$('#phaseList li').forEach(function (li) {
    li.addEventListener('click', function () { dowLockUntil = Date.now() + 2500; setPhase(+li.dataset.phase, true); });
  });
  function dowScroll() {
    if (Date.now() < dowLockUntil) return;
    var r = $('#book').getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.2);
    if (p < 0 || p > 1.2) return;
    setPhase(p < 0.38 ? 0 : p < 0.62 ? 1 : 2);
  }

  /* ---------- timeline ---------- */
  var tl = $('#timeline'), tlFill = $('#tlFill'), tlItems = $$('.tl-item');
  function tlScroll() {
    var r = tl.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.max(0, Math.min(1, (vh * 0.7 - r.top) / r.height));
    tlFill.style.height = (p * 100) + '%';
    tlItems.forEach(function (it) { if (it.getBoundingClientRect().top < vh * 0.72) it.classList.add('in'); });
  }

  /* ---------- organisations ---------- */
  var ORGS = [
    ['Standard & Poor\'s MMS', 'Head of FX Technical Analysis', 'fin'],
    ['ESCP Business School', 'Lecturer and examiner', 'edu'],
    ['OMNES Education', 'Lecturer and examiner', 'edu'],
    ['King\'s College London', 'STA Diploma lecturer', 'edu'],
    ['Queen Mary University of London', 'STA Diploma lecturer', 'edu'],
    ['London School of Economics', 'Lecturer', 'edu'],
    ['Bloomberg', 'Technical analysis seminars', 'fin'],
    ['French Institute of Bankers', 'Technical analysis seminars', 'fin'],
    ['Futures & Options World', 'Seminars', 'fin'],
    ['Reuters', 'Consultancy', 'fin'],
    ['FT Knowledge', 'Consultancy', 'fin'],
    ['New York Institute of Finance', 'Consultancy', 'fin'],
    ['Society of Technical Analysts', 'Board member, speaker, lecturer', 'media'],
    ['Market Technician', 'STA journal contributor', 'media'],
    ['IG TV · Charting the Markets', 'Regular guest analyst', 'media']
  ];
  var orgList = $('#orgs');
  orgList.innerHTML = ORGS.map(function (o) { return '<li data-k="' + o[2] + '"><b>' + o[0].replace(/&/g, '&amp;') + '</b><span>' + o[1] + '</span></li>'; }).join('');
  $$('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var f = b.dataset.f;
      $$('li', orgList).forEach(function (li) { li.classList.toggle('out', f !== 'all' && li.dataset.k !== f); });
    });
  });

  /* ---------- services ---------- */
  var SERVICES = [
    ['Teaching', 'University lecturing & exams', 'Courses and modules in technical analysis for business schools and universities, including setting and marking exams.', ['Undergraduate and master\'s modules', 'Professional diploma courses such as the STA Diploma', 'Exam setting and examining']],
    ['Training', 'Corporate training', 'In-house programmes for banks, brokers and finance teams, from first candlestick to a full trading plan.', ['Half-day or multi-day seminars', 'Tailored to FX, equities or commodities desks', 'Delivered in English or French']],
    ['Events', 'Conference moderation', 'Keeps panels on time, on topic and lively, and asks the questions the audience actually wants answered.', ['Panels, fireside chats and Q&A', 'Briefs speakers in advance', 'Comfortable with specialist and general rooms']],
    ['Events', 'Keynotes & talks', 'Clear, visual talks on reading markets, Dow Theory and the psychology of the crowd.', ['Society and industry meetings', 'Investor evenings and webinars', 'School and university outreach']],
    ['Media', 'Market commentary', 'On-camera chart walk-throughs of the main markets, as on IG TV\'s Charting the Markets.', ['TV, video and podcast appearances', 'Webinars for brokers and platforms', 'Plain-language explanations for beginners']],
    ['Analysis', 'Independent technical analysis', 'Daily and weekly views on currencies, equities and commodities, with levels, scenarios and risk points.', ['Client notes by email', 'Bespoke chart studies', 'Second opinion on a trade idea']],
    ['Writing', 'Writing & editorial', 'Articles, course material and books: author of La Théorie de Dow and contributor to Market Technician.', ['Journal and magazine articles', 'Course handbooks and slides', 'French and English editions']]
  ];
  $('#services-grid').innerHTML = SERVICES.map(function (s, i) {
    return '<button type="button" class="svc reveal" aria-expanded="false" aria-controls="svc' + i + '"><span class="plus" aria-hidden="true">+</span><span class="tag">' + s[0] + '</span><h3>' + s[1] + '</h3><p>' + s[2] + '</p><div class="more" id="svc' + i + '"><div><ul>' + s[3].map(function (x) { return '<li>' + x.replace(/&/g, '&amp;') + '</li>'; }).join('') + '</ul></div></div></button>';
  }).join('');
  $$('.svc').forEach(function (b) {
    io.observe(b);
    b.addEventListener('click', function () { b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); });
  });

  /* ---------- session builder ---------- */
  var sel = { aud: 'students', fmt: 'talk', lang: 'en' };
  var TITLES = {
    talk: { en: 'What the crowd writes into a chart', fr: 'Ce que la foule écrit dans un graphique' },
    workshop: { en: 'From candlesticks to a trading plan', fr: 'Des chandeliers au plan de trading' },
    panel: { en: 'Where next for the markets? A moderated panel', fr: 'Où vont les marchés ? Table ronde animée' },
    course: { en: 'Technical analysis, from first principles', fr: 'L\'analyse technique, des bases à la pratique' }
  };
  var LEN = { talk: '45 minutes + Q&A', workshop: 'Half day, hands-on', panel: '60 minutes, 3 to 5 panellists', course: '8 to 12 sessions, with assessment' };
  var OUTLINE = {
    talk: ['Why price is the crowd\'s footprint', 'Three charts that changed my mind', 'Dow Theory in today\'s markets', 'Questions from the floor'],
    workshop: ['Reading candles: spike lows, doji and engulfing patterns', 'Moving averages: 20-day vs 200-day', 'Support, resistance and base-building', 'Build a plan: entry, target and stop-loss'],
    panel: ['Opening framing and speaker introductions', 'Each panellist\'s chart of the moment', 'Debate: where do the charts and the news disagree?', 'Audience questions, kept to time'],
    course: ['Charts, candles and timeframes', 'Trend, Dow Theory and market phases', 'Indicators and moving averages', 'Patterns, retracements and targets', 'Risk management and trading plans', 'Exam preparation and case studies']
  };
  var AUD = { students: 'For students: no prior experience needed, lots of worked examples.', pros: 'For finance professionals: live markets, desk-ready techniques.', public: 'For a general audience: no jargon, plenty of stories from the markets.' };
  function renderPlan() {
    var t = TITLES[sel.fmt][sel.lang];
    $('#plan').innerHTML = '<div class="fade"><div class="meta">' + LEN[sel.fmt].replace('&', '&amp;') + ' · ' + (sel.lang === 'fr' ? 'En français' : 'In English') + '</div><h4>' + t + '</h4><p style="color:var(--ink-2);margin:0">' + AUD[sel.aud] + '</p></div>' +
      '<ol class="fade">' + OUTLINE[sel.fmt].map(function (x) { return '<li>' + x.replace('&', '&amp;') + '</li>'; }).join('') + '</ol>';
  }
  [['#audSeg', 'aud'], ['#fmtSeg', 'fmt'], ['#langSeg', 'lang']].forEach(function (p) {
    $$(p[0] + ' button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$(p[0] + ' button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        sel[p[1]] = b.dataset.v; renderPlan();
      });
    });
  });
  renderPlan();

  /* ---------- quote: words light up with scroll ---------- */
  var qp = $('#bigQuote p');
  qp.innerHTML = qp.textContent.split(' ').map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
  var words = $$('.w', qp);
  function quoteScroll() {
    var r = qp.getBoundingClientRect(), vh = window.innerHeight;
    var p = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5)));
    var n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle('on', i < n); });
  }

  /* ---------- wiring ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      onScrollChrome(); heroParallax(); pickStep(); tlScroll(); dowScroll(); quoteScroll();
    });
  }
  function drawAll() { drawHero(); drawMethod(); drawPlay(); drawDow(); onScroll(); }
  var lastW = window.innerWidth, rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (window.innerWidth !== lastW) { lastW = window.innerWidth; drawAll(); } }, 150);
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawMethod(); drawPlay(); drawDow(); });
  drawAll();
})();
