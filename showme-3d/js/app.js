// Screens, forms, progress and sharing.
(() => {
  const $ = i => document.getElementById(i), HUB = 'https://mabram12.github.io/showme-3d/', AI = SM.AI, inClaude = !!window.claude?.use;
  const h = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const k in props) k in e && k !== 'list' ? e[k] = props[k] : e.setAttribute(k, props[k]); e.append(...kids.filter(k => k != null && k !== '')); return e; };
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('showme.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('showme.' + k, JSON.stringify(v)); } catch { toast('This device is out of space, so that was not saved.'); } } };
  let viewer, cur = null, step = -1, path = [], easy = !!store.get('easy', false), ctl = null, tts = null, dict = null, files = { b: [], t: [], x: [], k: [] }, wake = null, demoTimer = 0, toastT = 0, spoken = false;
  const saved = () => store.get('guides', []), done = () => store.get('progress', {});
  const toast = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 3800); };
  const LIB = SM.LIBRARY.map(g => ({ id: g.id, g: SM.clean(g), lib: true }));

  function screen(id) { for (const s of ['start', 'busy', 'pick', 'guide']) $(s).hidden = s !== id; hush(); clearTimeout(demoTimer); if (id !== 'guide') { wake?.release?.().catch(() => {}); wake = null; } }
  const go = hash => { if (location.hash.slice(1) === hash) route(); else location.hash = hash; };
  async function route() {
    const k = location.hash.slice(1), m = k.match(/^([gs])\.(.+)$/);
    if (m) { try { const g = await SM.unpack(m[2]); if (m[1] === 's') setEasy(true, true); const r = keep(g, { shared: true }); history.replaceState(null, '', '#g-' + r.id); open(r); } catch { home(); fail(Error('That link is not complete. Ask for it to be sent again.')); } return; }
    const r = k.startsWith('g-') && (LIB.find(x => x.id === k.slice(2)) || saved().find(x => x.id === k.slice(2)));
    if (r) try { return open({ ...r, g: SM.clean(r.g) }); } catch {} home();
  }
  function keep(g, o = {}) {
    const all = saved(), id = o.id || (g.id || g.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'guide').slice(0, 30) + '-' + Math.random().toString(36).slice(2, 6), r = { id, g, at: Date.now(), ...o }; r.id = id;
    if (o.shared) { const same = all.find(x => JSON.stringify(x.g) === JSON.stringify(g)); if (same) return same; }
    store.set('guides', [r, ...all.filter(x => x.id !== id)].slice(0, 40)); return r;
  }

  // --- home ---------------------------------------------------------------------------
  function home() {
    screen('start'); $('err').hidden = true; lists(); viewer.onEnd = viewer.onTime = null; viewer.load(LIB[0].g).mount($('demo')); let i = 0; viewer.framed = false; viewer.showLabels = false;
    const next = () => { viewer.show(i, { play: true }); demoTimer = setTimeout(() => { i = (i + 1) % 4; next(); }, i === 3 ? 7500 : 5600); }; next();
  }
  function lists() {
    const p = done(); $('mine').hidden = !saved().length;
    $('minelist').replaceChildren(...saved().map(r => { const n = p[r.id], tot = r.g.steps.length; return h('li', {}, h('button', { type: 'button', onclick: () => go('g-' + r.id) }, r.g.title, h('small', {}, r.live ? 'Troubleshooting' : n?.end ? 'Finished' : n?.i > -1 ? `Step ${n.i + 1} of ${tot}` : `${tot} steps`)), h('button', { type: 'button', 'aria-label': 'Delete ' + r.g.title, onclick: e => { const b = e.currentTarget; if (b.dataset.sure) { store.set('guides', saved().filter(x => x.id !== r.id)); lists(); } else { b.dataset.sure = 1; b.textContent = 'Delete?'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Remove'; }, 3000); } } }, 'Remove')); }));
    $('lib').replaceChildren(...LIB.map(r => h('li', {}, h('button', { type: 'button', onclick: () => go('g-' + r.id) }, h('img', { src: `img/${r.id}.jpg`, alt: '', loading: 'lazy', width: 480, height: 360 }), h('span', {}, r.g.title)))));
  }
  function tab(k) { for (const t of ['build', 'task', 'fix']) { $('t-' + t).setAttribute('aria-selected', t === k); $('t-' + t).tabIndex = t === k ? 0 : -1; $('f-' + t).hidden = t !== k; } $('err').hidden = true; }
  const TABS = ['build', 'task', 'fix']; TABS.forEach((t, i) => { $('t-' + t).onclick = () => tab(t); $('t-' + t).onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = TABS[(i + d + 3) % 3]; tab(n); $('t-' + n).focus(); } }; });
  const fail = e => { if (e.stopped) return; $('err').textContent = e.message; $('err').hidden = false; $('err').scrollIntoView({ block: 'nearest' }); };
  function drawFiles(k) { $(k + '-files').replaceChildren(...files[k].map((f, i) => h('button', { type: 'button', title: 'Remove', onclick: () => { files[k].splice(i, 1); drawFiles(k); } }, '✕ ' + (f.name || 'Photo')))); if (k === 'b') $('b-go').textContent = files.b.length ? 'Make the guide' : 'Find my product'; }
  for (const k in files) { const add = L => { for (const f of L) if (/^image\/|pdf$/i.test(f.type) || /\.(pdf|jpe?g|png|webp|heic)$/i.test(f.name)) files[k].push(f); else toast(`“${f.name}” is not a picture or a PDF.`); files[k] = files[k].slice(0, 20); drawFiles(k); }, i = $(k + '-up'), d = i.closest('.drop'); i.onchange = () => { add(i.files); i.value = ''; }; d.ondragover = e => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over'); d.ondrop = e => { e.preventDefault(); d.classList.remove('over'); add(e.dataTransfer.files); }; }

  // --- finding the model from a photo ---------------------------------------------------------
  const FIELD = { b: 'product', x: 'device' };
  const snap = (k, more) => { const L = [...more].filter(f => /^image\//i.test(f.type) || /\.(jpe?g|png|webp|heic)$/i.test(f.name)); if (L.length < more.length) toast('Only pictures work here.'); return L; };
  const identify = (k, shots) => { shots = shots.slice(-4); const typed = $(FIELD[k]).value.trim(); $('err').hidden = true; return attempt(async () => { const r = await run('Looking at your photo', o => AI.identify(shots, { ...o, typed, fix: k === 'x' }), { quick: true }); if (r) pick(r.matches, typed || r.thing, { k, shots, ...r }); }); };
  const camera = (id, k, had = []) => { const i = $(id); i.onclick = e => { if (!AI.ready) { e.preventDefault(); needAI(); } }; i.onchange = () => { const L = snap(k, i.files); i.value = ''; if (L.length) identify(k, [...had, ...L]); }; };
  for (const k in FIELD) for (const s of ['cam', 'pic']) camera(`${k}-${s}`, k);

  // --- making a guide --------------------------------------------------------------------
  const needAI = () => { if (AI.ready) return true; if (inClaude) fail(Error('Claude is not available on this page right now, so only the ready-made guides will open.')); else settings(); return false; };
  async function sheet(g) { const v = new SM.Viewer({ off: true }); try { const c = v.sheet(g), boxes = v.boxes; return { blob: await new Promise(r => c.toBlob(r, 'image/jpeg', .85)), boxes }; } finally { v.dispose(); } }
  const PHASE = { think: ['Working it out', 'This usually takes a minute or two.'], write: ['Building your guide', 'Writing the steps.'], check: ['Checking the 3D pictures', 'Making sure every part is in the right place.'] };
  async function run(title, job, { quick } = {}) {
    if (!needAI()) return null; screen('busy'); ctl = new AbortController(); const skip = new AbortController(), my = ctl; ctl.signal.addEventListener('abort', () => skip.abort());
    $('b-title').textContent = title; $('b-note').textContent = 'Getting ready.'; $('b-steps').replaceChildren(); $('b-open').hidden = true; $('b-open').onclick = () => skip.abort();
    try {
      return await job({ signal: my.signal, check: quick ? null : { sheet, signal: skip.signal }, note: n => $('b-note').textContent = n + '.', status: (s, n) => { if (s === 'note') { $('b-note').textContent = n + '.'; return; } if (s !== 'write' || $('b-note').textContent !== PHASE.write[1]) { $('b-title').textContent = quick ? title : PHASE[s][0]; $('b-note').textContent = PHASE[s][1]; } $('b-open').hidden = s !== 'check'; }, onText: t => { const L = [...(t.split(/"steps"\s*:/)[1] || '').matchAll(/\{\s*"title"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,\s*"text"/g)].map(m => { try { return JSON.parse(`"${m[1]}"`); } catch { return ''; } }); const o = $('b-steps'); for (let i = o.children.length; i < L.length; i++) o.append(h('li', {}, `${i + 1}. ${L[i]}`)); } });
    } finally { if (ctl === my) ctl = null; }
  }
  $('b-stop').onclick = () => ctl?.abort();
  const attempt = async f => { try { return await f(); } catch (e) { screen('start'); home(); fail(e); return null; } };
  const finish = (g, o) => { if (!g) return; const r = keep(g, o); go('g-' + r.id); };

  $('f-build').onsubmit = e => { e.preventDefault(); const q = $('product').value.trim(); $('err').hidden = true;
    if (files.b.length) return attempt(async () => { const g = await run('Reading your instructions', o => AI.photos(q, { ...o, files: files.b })); if (g) { files.b = []; drawFiles('b'); finish(g); } });
    if (!q) return fail(Error('Type the name of the product, or add a photo of the instructions.'));
    attempt(async () => { const L = await run('Looking for it', o => AI.find(q, o), { quick: true }); if (!L) return; pick(L, q); }); };
  let thumbs = [];
  function pick(L, q, ph) {
    screen('pick'); const fix = ph?.k === 'x', build = m => attempt(async () => finish(await run('Working it out', o => AI.product(m, '', { ...o, files: ph?.shots }))));
    thumbs.forEach(u => URL.revokeObjectURL(u)); thumbs = (ph?.shots || []).map(f => URL.createObjectURL(f)); $('p-seen').hidden = !ph; $('p-back').textContent = ph ? 'Type it instead' : 'Search again'; $('p-back').dataset.k = ph?.k || 'b';
    $('p-title').textContent = !ph ? 'Is it one of these?' : !L.length ? 'That photo was not enough' : L[0].sure === 'exact' ? 'Found it. Is this right?' : 'Is it one of these?';
    // Fixing needs one more thing, what is wrong, so the exact name goes into the form and the photo goes with it.
    const useFix = name => { home(); tab('fix'); $('device').value = name; files.x = [...ph.shots]; drawFiles('x'); toast('Now say what it is doing, or just press Start.'); $('problem').focus(); };
    if (ph) {
      const more = (id, t, cap) => h('label', { htmlFor: id, className: cap ? 'cam' : '' }, t, h('input', { type: 'file', id, accept: 'image/*', ...(cap ? { capture: 'environment' } : { multiple: true }) })), SURE = { exact: 'Exact match', likely: 'Very likely', maybe: 'Possible' };
      $('p-seen').replaceChildren(h('div', { className: 'shots' }, ...thumbs.map(u => h('img', { src: u, alt: 'Your photo' }))));
      $('matches').replaceChildren(...L.map(m => h('li', {}, h('span', { className: 'sure' }, SURE[m.sure]), h('b', {}, m.name), h('span', {}, m.detail), m.why ? h('span', { className: 'why' }, m.why) : '', h('div', { className: 'acts' }, h('button', { type: 'button', className: 'go', onclick: () => fix ? useFix(m.name) : build(m) }, fix ? 'Fix this one' : 'Build this guide'), m.url ? h('a', { href: m.url, target: '_blank', rel: 'noopener' }, 'Product page') : '', m.manual ? h('a', { href: m.manual, target: '_blank', rel: 'noopener' }, fix ? 'Manual' : 'Instructions') : ''))),
        h('li', {}, h('b', {}, L.length ? 'Not quite right?' : 'Try one more photo'), h('span', {}, ph.next || 'A clear, close photo of the label or model number works best.'), h('div', { className: 'snap acts' }, more('p-cam', 'Take another photo', 1), more('p-pic', 'Choose a photo')), fix && L[0]?.sure !== 'exact' ? h('div', { className: 'acts' }, h('button', { type: 'button', onclick: () => useFix(q || '') }, 'Carry on without the exact model')) : ''));
      for (const s of ['p-cam', 'p-pic']) camera(s, ph.k, ph.shots); return;
    }
    const ex = (u, t) => u ? h('a', { href: u, target: '_blank', rel: 'noopener' }, t) : '';
    $('matches').replaceChildren(...(L.length ? L : [{ name: q, detail: 'No exact match was found. The guide will be based on how this kind of thing usually goes together.' }]).map(m => h('li', {}, h('b', {}, m.name), h('span', {}, m.detail || ''), h('div', { className: 'acts' }, h('button', { type: 'button', className: 'go', onclick: () => build(m) }, 'Build this guide'), ex(m.url, 'Product page'), ex(m.manual, 'Instructions')))), h('li', {}, h('b', {}, 'Got the booklet?'), h('span', {}, 'A photo or PDF of the instructions gives a more exact guide than searching.'), h('div', { className: 'acts' }, h('button', { type: 'button', onclick: () => { home(); $('b-up').click(); } }, 'Add the instructions'))));
  }
  $('p-back').onclick = () => { const k = $('p-back').dataset.k || 'b'; home(); tab(k === 'x' ? 'fix' : 'build'); $(FIELD[k]).focus(); };
  $('f-task').onsubmit = e => { e.preventDefault(); const q = $('job').value.trim(); if (!q && !files.t.length) return fail(Error('Say what needs doing, in your own words.')); const who = document.querySelector('[name=who]:checked').value;
    attempt(async () => { const g = await run('Working it out', o => AI.task(q || 'See the attached picture.', who, { ...o, files: files.t })); if (g) { files.t = []; drawFiles('t'); if (who === 'older') setEasy(true); finish(g); } }); };
  $('f-fix').onsubmit = e => { e.preventDefault(); const d = $('device').value.trim(), p = $('problem').value.trim(); if (!d && !p && !files.x.length) return fail(Error('Put what is not working, even if it is just “printer” or “phone”.')); const F = files.x;
    if ($('how-send').checked) return attempt(async () => { const g = await run('Working it out', o => AI.fixTree(d, p, { ...o, files: F })); if (g) { files.x = []; drawFiles('x'); finish(g); } });
    attempt(async () => { const s = { device: d, problem: p, log: [], parts: [] }, g = await run('Working out what to ask', o => AI.fixTurn(s, { ...o, files: F })); if (g) { files.x = []; drawFiles('x'); finish(g, { live: s }); } }); };

  // --- following a guide -----------------------------------------------------------------
  function open(r) {
    cur = r; const p = done()[r.id] || {}; path = []; screen('guide'); viewer.showLabels = true; viewer.load(r.g).mount($('stage')); viewer.framed = false; viewer.onTime = t => $('scrub').value = t; viewer.onEnd = null;
    const tot = r.g.steps.length; $('bar').replaceChildren(...r.g.steps.map((s, i) => h('button', { type: 'button', title: `${i + 1}. ${s.title}`, 'aria-label': `Step ${i + 1}: ${s.title}`, onclick: () => show(i) }, h('i'))));
    show(r.live ? 0 : p.i > -1 && p.i < tot && !p.end && r.g.kind !== 'fix' ? p.i : -1); if (!inClaude) navigator.wakeLock?.request('screen').then(w => wake = w).catch(() => {});
  }
  const ticks = () => done()[cur.id]?.t || {}, mark = o => { const d = done(); d[cur.id] = { ...d[cur.id], ...o }; store.set('progress', d); };
  const BASIS = { manual: 'Made from the instructions', photos: 'Made from your photos', web: 'Made from what Claude found online. Check it against your own instructions.', general: 'Made from general knowledge. Check it against your own instructions.' };
  const todo = (L, key) => h('ul', { className: 'todo' }, ...L.map((t, k) => { const id = key + '-' + k; return h('li', {}, h('label', {}, h('input', { type: 'checkbox', id: 'c' + id, checked: !!ticks()[id], onchange: e => { const t = { ...ticks() }; if (e.target.checked) t[id] = 1; else delete t[id]; mark({ t }); bar(); } }), h('span', {}, t))); }));
  const box = (c, t, b) => t ? h('p', { className: c }, b ? h('b', {}, b + ' ') : '', t) : null;
  function bar() { const t = ticks(); cur.g.steps.forEach((s, i) => { const b = $('bar').children[i], n = s.checks.length || 1; b.firstChild.style.setProperty('--p', 100 * s.checks.filter((_, k) => t[i + '-' + k]).length / n + '%'); if (i === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
  function show(i, { back } = {}) {
    const g = cur.g, fix = g.kind === 'fix', end = i >= g.steps.length; if (fix && !back && step >= 0 && i !== step && i >= 0 && !end) path.push(step); step = i; hush();
    const s = g.steps[i], body = $('g-body'), tot = g.steps.length; $('g-ask').hidden = true; $('g-ask').replaceChildren(); $('bar').style.visibility = fix ? 'hidden' : ''; $('num').textContent = s && !fix ? i + 1 : '';
    if (i < 0) {
      viewer.finished(); $('scrub').value = 1; $('g-kick').textContent = [g.minutes && `About ${g.minutes} minutes`, g.people > 1 && `${g.people} people`, !fix && `${tot} steps`].filter(Boolean).join(' · '); $('g-title').textContent = g.title; $('g-text').textContent = g.summary;
      const count = g.parts.filter(p => !p.scenery && !p.tool && g.kind === 'assembly').map(p => (p.copies > 1 ? p.copies + ' × ' : '') + p.name), merged = [...new Set(count)];
      body.replaceChildren(...[...g.warnings.map(w => box('warn', w)), g.tools.length ? h('h2', {}, 'Get these ready') : null, g.tools.length ? todo(g.tools, 'tools') : null, merged.length ? h('h2', {}, 'Check you have every part') : null, merged.length ? todo(merged, 'parts') : null, ...g.assumptions.map(a => box('tip', a, 'Worth knowing.')), cur.lib ? null : box('hint more', cur.shared ? 'Someone sent you this guide.' : BASIS[g.basis]), g.sources.length ? h('div', { className: 'src more' }, h('h2', {}, 'Sources'), ...g.sources.map(x => h('a', { href: x.url, target: '_blank', rel: 'noopener' }, x.title))) : null].filter(Boolean));
    } else if (end) {
      viewer.finished(); mark({ end: 1, i: tot - 1 }); $('g-kick').textContent = 'Finished'; $('g-title').textContent = fix ? 'Glad it’s working' : g.kind === 'task' ? 'All done' : 'You built it'; const left = g.steps.flatMap((s, k) => fix ? [] : s.checks.filter((_, c) => !ticks()[k + '-' + c]).map(c => [k, c]));
      $('g-text').textContent = left.length ? 'These were not ticked. Have a quick look before you put your tools away.' : fix ? 'You can come back to this guide any time.' : 'Every check is ticked.'; body.replaceChildren(...(left.length ? [h('ul', { className: 'list' }, ...left.slice(0, 12).map(([k, c]) => h('li', {}, h('button', { type: 'button', onclick: () => show(k) }, c, h('small', {}, `Step ${k + 1}`)))))] : []));
    } else {
      viewer.show(i, { play: true, cut: fix && !!s.fresh }); mark({ i, end: 0 }); $('g-kick').textContent = fix ? (cur.live ? 'Finding the problem' : g.title) : g.title; $('g-title').textContent = s.title; $('g-text').textContent = easy && s.say ? s.say : s.text;
      body.replaceChildren(...[box('warn', s.warn), s.tools.length ? box('hint more', s.tools.join(', '), 'You need:') : null, s.checks.length && !s.ask ? h('h2', {}, 'Tick these off') : null, s.checks.length && !s.ask ? todo(s.checks, i) : null, box('tip', s.tip, 'Tip.'), cur.live?.log.length ? h('details', { className: 'tip' }, h('summary', {}, 'What we have checked so far'), ...cur.live.log.map(l => h('p', { className: 'hint' }, l.q + ' ', h('b', {}, l.a)))) : null].filter(Boolean)); if (s.ask) ask(s);
    }
    bar(); $('count').textContent = fix ? '' : s ? `Step ${i + 1} of ${tot}` : ''; $('prev').disabled = i < 0 && true; $('prev').hidden = !!cur.live && i === 0; $('next').hidden = !!(s?.ask); $('next').textContent = i < 0 ? 'Start' : end || s.end ? 'Close' : fix ? 'Next' : i === tot - 1 ? 'Finish' : 'Next step';
    $('stuck').hidden = !AI.ready || end; $('share').hidden = !!cur.live; $('panel').scrollTop = 0; if (spoken) $('panel').focus({ preventScroll: true }); if (easy && spoken) say(); spoken = true;
  }
  const next = () => { const s = cur.g.steps[step]; if (step >= cur.g.steps.length || s?.end) return go(''); show(step + 1); };
  const prev = () => { if (step < 0) return; if (cur.g.kind === 'fix') return show(path.length ? path.pop() : -1, { back: true }); show(Math.min(step, cur.g.steps.length) - 1); };
  $('next').onclick = next; $('prev').onclick = prev; $('replay').onclick = () => viewer.replay(); $('reset').onclick = () => viewer.frame(); $('scrub').oninput = e => viewer.seek(+e.target.value);
  addEventListener('keydown', e => { if ($('guide').hidden || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; if (e.key === 'ArrowRight' && !$('next').hidden) next(); if (e.key === 'ArrowLeft') prev(); });

  // A question: each answer either jumps to a step in the guide or goes back to Claude for the next move.
  function ask(s) {
    const a = $('g-ask'), live = cur.live; a.hidden = false; let photo = []; const pick = o => { if (o.go === 'done') return show(cur.g.steps.length); if (o.go === 'stop') return show(cur.g.steps.length - 1); if (typeof o.go === 'number') return show(o.go - 1); if (live) return turn(s, o.t, photo); stuckOpen(o.t); };
    const opts = [...s.ask.options, ...(live && AI.ready ? [{ t: 'I’m not sure' }] : [])]; a.append(h('h2', {}, s.ask.q), h('div', { className: 'opts' }, ...opts.map(o => h('button', { type: 'button', onclick: () => pick(o) }, o.t))));
    if (!live || !AI.ready) { if (live) a.append(h('p', { className: 'hint' }, 'Claude is not connected, so this cannot carry on yet. Open Settings to connect it.')); return; }
    const inp = h('input', { id: 'a-in', placeholder: s.ask.type || 'Or say it in your own words', autocomplete: 'off', 'aria-label': s.ask.type || 'Your own answer' }), up = h('input', { type: 'file', id: 'a-up', accept: 'image/*', multiple: true }), lab = h('span', {}, s.ask.photo ? 'A photo would really help here' : 'Optional');
    up.onchange = () => { photo = [...up.files]; lab.textContent = `${photo.length} added`; };
    a.append(h('form', { onsubmit: e => { e.preventDefault(); const t = inp.value.trim(); if (t || photo.length) turn(s, t || 'See my photo.', photo); } }, h('div', { className: 'row' }, inp, h('button', { className: 'go' }, 'Send')), AI.canSee ? h('label', { className: 'drop' }, h('b', {}, 'Add a photo'), lab, up) : ''));
  }
  async function turn(s, answer, photo) {
    const r = cur, live = { ...r.live, parts: r.g.parts, log: [...r.live.log, { title: s.title, q: s.ask.q, a: answer }].slice(-14) };
    try { const g = await run('Thinking about your answer', o => AI.fixTurn(live, { ...o, files: photo }), { quick: true }); if (!g) return; const n = keep(g, { id: r.id, live }); const d = done(); delete d[r.id]; store.set('progress', d); open(n); }
    catch (e) { open(r); show(r.g.steps.indexOf(s)); if (!e.stopped) toast(e.message); }
  }

  // --- help, sharing, settings ---------------------------------------------------------------
  function stuckOpen(t = '') { $('k-a').hidden = true; $('k-q').value = t; files.k = []; drawFiles('k'); if (!AI.ready) return inClaude ? toast('Claude is not available on this page right now.') : settings(); $('d-stuck').showModal(); }
  $('stuck').onclick = () => stuckOpen();
  $('k-form').onsubmit = async e => { e.preventDefault(); const q = $('k-q').value.trim(), r = cur, i = Math.max(0, Math.min(step, r.g.steps.length - 1)); if (!q && !files.k.length) return; const a = $('k-a'); a.hidden = false; a.textContent = 'Thinking…'; $('k-go').disabled = true; const c = new AbortController(); $('d-stuck').onclose = () => c.abort();
    try { viewer.draw(); const pic = AI.canSee ? [await new Promise(ok => viewer.canvas.toBlob(ok, 'image/png')), ...files.k] : [], x = await AI.stuck(r.g, i, q || 'See my photo.', pic, { signal: c.signal }); a.textContent = x.answer; if (easy) say(x.answer); if (x.guide && cur === r) { const n = keep(x.guide, r.lib ? {} : { id: r.id, live: r.live, shared: false }); if (r.lib) { const d = done(); d[n.id] = { ...d[r.id], i }; store.set('progress', d); history.replaceState(null, '', '#g-' + n.id); } const at = step; open(n); show(at); a.textContent += '\n\nThe guide has been updated to match.'; } }
    catch (e) { if (!e.stopped) a.textContent = e.message; } finally { $('k-go').disabled = false; } };
  const link = async () => { $('s-link').value = `${HUB}#${$('s-easy').checked ? 's' : 'g'}.${await SM.pack(cur.g)}`; };
  $('share').onclick = async () => { await link(); $('d-share').showModal(); }; $('s-easy').onchange = link;
  $('s-copy').onclick = async () => { const u = $('s-link').value; if (!inClaude && navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: cur.g.title, url: u }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(u); toast('Link copied. Paste it into a message.'); } catch { $('s-link').select(); toast('Press and hold the link to copy it.'); } };
  function settings() { $('e-key').hidden = inClaude; $('e-in-claude').hidden = !inClaude; $('e-del').hidden = !AI.hasKey; $('e-in').value = ''; $('e-in').placeholder = AI.hasKey ? 'A key is saved on this device' : 'sk-ant-…'; $('d-set').showModal(); }
  $('settings').onclick = settings; $('e-form').onsubmit = async e => { e.preventDefault(); const k = $('e-in').value.trim(); if (!/^sk-ant-/.test(k)) return toast('A Claude key starts with sk-ant-'); await AI.setKey(k); $('d-set').close(); ready(); toast('Claude is connected.'); }; $('e-del').onclick = async () => { await AI.setKey(''); $('d-set').close(); ready(); toast('Key removed from this device.'); };
  for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close();
  $('home').onclick = () => { ctl?.abort(); go(''); };
  function setEasy(on, quiet) { easy = on; store.set('easy', on); document.documentElement.classList.toggle('easy', on); $('easy').setAttribute('aria-pressed', on); if (!quiet && !$('guide').hidden && cur) { const s = cur.g.steps[step]; if (s) $('g-text').textContent = on && s.say ? s.say : s.text; bar(); if (on) say(); else hush(); } }
  $('easy').onclick = () => setEasy(!easy);

  // --- voice ------------------------------------------------------------------------------
  const synth = window.speechSynthesis;
  function hush() { try { tts?.stop(); } catch {} try { synth?.cancel(); } catch {} }
  function say(t) { hush(); if (!t) { const s = cur?.g.steps[step]; t = s ? [s.title + '.', s.say || s.text, s.warn && 'Careful. ' + s.warn, s.ask?.q].filter(Boolean).join(' ') : $('g-title').textContent + '. ' + $('g-text').textContent; } t = t.slice(0, 1900); if (tts) return tts.speak(t, { rate: .9 }).catch(() => {}); if (!synth || inClaude) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .9; synth.speak(u); }
  $('read').onclick = () => say();
  function mics() {
    const SR = !inClaude && (window.SpeechRecognition || window.webkitSpeechRecognition); if (!dict && !SR) return; let on = null, base = '', rec = null; const stop = () => { on?.classList.remove('on'); on = null; }, put = t => { if (on) $(on.dataset.for).value = (base + ' ' + t).trim(); };
    if (dict) { dict.onPartial(({ text }) => put(text)); dict.onFinal(({ text }) => { put(text); if (on) base = $(on.dataset.for).value; }); dict.onState(({ state }) => { if (state === 'idle') stop(); }); }
    for (const b of document.querySelectorAll('.mic')) { b.hidden = false; b.onclick = () => { if (on) { dict ? dict.stop() : rec.stop(); return; } on = b; base = $(b.dataset.for).value; b.classList.add('on'); if (dict) return dict.start().catch(() => stop()); rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = true; rec.onresult = e => put([...e.results].map(r => r[0].transcript).join(' ')); rec.onend = rec.onerror = stop; try { rec.start(); } catch { stop(); } }; }
  }
  function ready() { for (const k in FIELD) $(k + '-snap').hidden = $(k + '-snap-hint').hidden = AI.ready && !AI.canSee; $('noai').hidden = AI.ready; $('noai').textContent = inClaude ? 'Claude is not available here right now. The ready-made guides below still work.' : 'New guides are made by Claude, which needs connecting once in Settings. The ready-made guides below work straight away.'; $('stuck').hidden = !AI.ready || step >= (cur?.g.steps.length ?? 1e9); }

  setEasy(easy, true); tab('build');
  try { viewer = new SM.Viewer(); } catch { $('start').replaceChildren(h('p', { className: 'panel' }, 'This browser cannot show 3D pictures. Try an up-to-date Safari, Chrome or Edge.')); return; }
  addEventListener('hashchange', route); route(); window.__app = { get viewer() { return viewer; }, show, get cur() { return cur; } };
  AI.init().then(async () => { ready(); if (inClaude) { tts = await claude.use('tts').catch(() => null); dict = await claude.use('dictation').catch(() => null); if (!tts) $('read').hidden = true; } else if (!synth) $('read').hidden = true; mics(); });
})();
