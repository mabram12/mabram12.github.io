// The guide format: tidies whatever comes in (library, Claude, a shared link) into something the viewer can always play,
// and works out where every part is at any moment of any step. No drawing here, so it can be tested in Node.
globalThis.SM = globalThis.SM || {};
(() => {
  const T = THREE, V = a => new T.Vector3(...a), RAD = Math.PI / 180;
  const str = (v, n = 400) => typeof v === 'string' || typeof v === 'number' ? String(v).replace(/\s+/g, ' ').trim().slice(0, n) : '';
  const num = (v, d = 0, lo = -2000, hi = 2000) => Number.isFinite(+v) && v !== null && v !== '' && !Array.isArray(v) ? Math.min(hi, Math.max(lo, +v)) : d;
  const vec = (v, d) => Array.isArray(v) && v.length >= 3 && !Array.isArray(v[0]) ? [num(v[0]), num(v[1]), num(v[2])] : d;
  const list = (v, n = 30) => (Array.isArray(v) ? v : v ? [v] : []).slice(0, n);
  const strs = (v, n = 12, len = 240) => list(v, n).map(x => str(x, len)).filter(Boolean);
  const link = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : ''; } catch { return ''; } };
  const VIEWS = { front: [0, .28, 1], back: [0, .3, -1], left: [-1, .3, .12], right: [1, .3, .12], top: [0, 1, .18], below: [.45, -.62, 1], 'front-right': [.72, .55, 1], 'front-left': [-.72, .55, 1], 'back-right': [.72, .55, -1], 'back-left': [-.72, .55, -1] };
  const GEST = ['tap', 'press', 'hold', 'turn', 'pull', 'push', 'look', 'swipe'];
  SM.VIEWS = VIEWS; SM.link = link;

  function screen(s) { if (!s || typeof s !== 'object') return null; const o = { title: str(s.title, 40), style: str(s.style, 12), text: str(s.text, 160), items: strs(s.items, 12, 32) }; if (s.off) o.off = true; if (s.bg) o.bg = str(s.bg, 16); if (Number.isInteger(s.tap) && s.tap >= 0 && s.tap < o.items.length) o.tap = s.tap; return o; }
  function shape(p, bit) {
    const o = { shape: SM.SHAPES.includes(p.shape) && !(bit && p.shape === 'custom') ? p.shape : 'box', size: (vec(p.size, null) || [num(p.size, 10), num(p.size, 10), num(p.size, 10)]).map(v => Math.min(600, Math.max(.05, Math.abs(v)))) };
    for (const k of ['color', 'material', 'style']) if (p[k]) o[k] = str(p[k], 16);
    if (p.shape === 'cable') { o.path = list(p.path, 14).map(q => vec(q, null)).filter(Boolean); o.thick = num(p.thick, .35, .05, 8); }
    if (p.shape === 'remote' && p.buttons) o.buttons = strs(p.buttons, 8, 10);
    if (p.round !== undefined) o.round = num(p.round, .2, 0, 20);
    return o;
  }

  // Returns the clean guide, or throws with a plain reason.
  SM.clean = g => {
    if (!g || typeof g !== 'object') throw Error('That is not a guide.');
    const out = { v: 1, id: str(g.id, 40).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, ''), title: str(g.title, 80) || 'Untitled guide', summary: str(g.summary, 300), kind: ['task', 'fix'].includes(g.kind) ? g.kind : 'assembly', minutes: Math.round(num(g.minutes, 0, 0, 2000)), people: Math.round(num(g.people, 1, 1, 6)), basis: ['manual', 'photos', 'web', 'general'].includes(g.basis) ? g.basis : 'general', tools: strs(g.tools, 14, 80), warnings: strs(g.warnings, 6, 300), assumptions: strs(g.assumptions, 6, 240), sources: list(g.sources, 8).map(s => ({ title: str(s?.title, 120) || 'Source', url: link(s?.url) })).filter(s => s.url), floor: g.floor !== false, parts: [], steps: [] };
    const base = {}, inst = {};
    for (const p of list(g.parts, 70)) {
      const id = str(p?.id, 40).replace(/[^\w-]/g, ''); if (!id || base[id]) continue;
      const o = { id, name: str(p.name, 50) || id, ...shape(p) };
      if (p.shape === 'custom') { o.bits = list(p.bits, 24).filter(b => b && typeof b === 'object').map(b => ({ ...shape(b, 1), at: vec(b.at, [0, 0, 0]), rot: vec(b.rot, [0, 0, 0]) })); if (!o.bits.length) o.shape = 'box'; }
      const n = Math.round(num(p.copies, 1, 1, 24)); if (n > 1) o.copies = n;
      if (p.at) { o.at = Array.isArray(p.at[0]) ? p.at.slice(0, n).map(a => vec(a, [0, 0, 0])) : vec(p.at, [0, 0, 0]); }
      if (p.rot) o.rot = Array.isArray(p.rot[0]) ? p.rot.slice(0, n).map(a => vec(a, [0, 0, 0])) : vec(p.rot, [0, 0, 0]);
      if (p.screen) o.screen = screen(p.screen); if (p.on) o.on = true; if (p.ghost) o.ghost = true; if (p.hidden) o.hidden = true; if (p.tool) o.tool = true; if (p.scenery) o.scenery = true;
      base[id] = o; inst[id] = n > 1 ? Array.from({ length: n }, (_, i) => id + '.' + (i + 1)) : [id]; out.parts.push(o);
    }
    const known = r => { r = str(r, 48); return base[r] || Object.values(inst).some(a => a.includes(r)) ? r : null; };
    const refs = v => list(v, 40).map(known).filter(Boolean);
    const pts = (v, d) => Array.isArray(v) && Array.isArray(v[0]) ? v.slice(0, 40).map(a => vec(a, [0, 0, 0])) : vec(v, d);
    for (const s of list(g.steps, 40)) {
      if (!s || typeof s !== 'object') continue;
      const o = { title: str(s.title, 90) || 'Next', text: str(s.text, 600), say: str(s.say, 320), checks: strs(s.checks, 6, 200), warn: str(s.warn, 300), tip: str(s.tip, 300), tools: strs(s.tools, 6, 60), do: [], point: [] };
      for (const a of list(s.do, 30)) {
        const act = str(a?.do, 10), parts = refs(a?.parts ?? a?.part); if (!parts.length) continue;
        const b = { do: act, parts }; if (a.with) b.with = true;
        if (act === 'place') { b.to = pts(a.to, null); if (!b.to) continue; if (a.rot) b.rot = pts(a.rot, [0, 0, 0]); if (a.slide) b.slide = pts(a.slide, null); if (a.spin) b.spin = num(a.spin, 0, -12, 12); }
        else if (act === 'remove') { b.slide = pts(a.slide, [0, 20, 0]); if (a.spin) b.spin = num(a.spin, 0, -12, 12); }
        else if (act === 'turn') { b.axis = ['x', 'y', 'z'].includes(a.axis) ? a.axis : 'y'; b.deg = num(a.deg, 0, -3600, 3600); if (a.about === 'self') b.about = 'self'; else if (vec(a.about, null)) b.about = vec(a.about); if (vec(a.move, null)) b.move = vec(a.move); }
        else if (act === 'screen') b.screen = screen(a.screen); else if (!['show', 'hide', 'ghost', 'solid', 'on', 'off'].includes(act)) continue;
        o.do.push(b);
      }
      for (const p of list(s.point, 4)) { const part = known(p?.part); if (!part || !GEST.includes(p.do)) continue; const q = { part, do: p.do }; if (vec(p.at, null)) q.at = vec(p.at); if (p.button) q.button = str(p.button, 12).toLowerCase(); if (p.dir) q.dir = str(p.dir, 14).toLowerCase(); if (['x', 'y', 'z'].includes(p.axis)) q.axis = p.axis; if (p.note) q.note = str(p.note, 50); o.point.push(q); }
      const f = refs(s.focus); if (f.length) o.focus = f; if (VIEWS[s.view]) o.view = s.view; const z = num(s.zoom, 1, .4, 2.5); if (z !== 1) o.zoom = z;
      // A question at the end of a step. Each answer jumps to a step, finishes, or (with no "go") goes back to Claude.
      if (s.ask && str(s.ask.q)) { const L = list(s.ask.options, 6).map(x => typeof x === 'object' && x ? { t: str(x.t, 70), go: x.go === 'done' || x.go === 'stop' ? x.go : Number.isInteger(x.go) && x.go > 0 && x.go <= 40 ? x.go : undefined } : { t: str(x, 70) }).filter(x => x.t).map(x => x.go === undefined ? { t: x.t } : x); o.ask = { q: str(s.ask.q, 200), options: L }; if (s.ask.photo) o.ask.photo = true; if (s.ask.type) o.ask.type = str(s.ask.type, 60); }
      if (s.fresh) o.fresh = true; if (s.end) o.end = s.end === 'stop' ? 'stop' : 'done';
      if (!o.checks.length && !o.ask) o.checks = [o.title];
      out.steps.push(o);
    }
    if (!out.parts.length) throw Error('The guide came back with no parts to draw.');
    if (!out.steps.length) throw Error('The guide came back with no steps.');
    for (const st of out.steps) for (const x of st.ask?.options || []) if (x.go > out.steps.length) delete x.go;
    return out;
  };

  // --- playing it -------------------------------------------------------------
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const euler = r => new T.Quaternion().setFromEuler(new T.Euler(r[0] * RAD, r[1] * RAD, r[2] * RAD));
  const copy = s => { const o = {}; for (const k in s) { const a = s[k]; o[k] = { ...a, p: a.p.clone(), q: a.q.clone() }; } return o; };

  SM.Timeline = class {
    constructor(guide) {
      this.g = guide; this.inst = []; this.of = {};
      const s = {};
      for (const p of guide.parts) {
        const n = p.copies || 1; this.of[p.id] = [];
        for (let i = 0; i < n; i++) {
          const id = n > 1 ? p.id + '.' + (i + 1) : p.id, at = p.at && (Array.isArray(p.at[0]) ? p.at[i] : p.at), rot = p.rot && (Array.isArray(p.rot[0]) ? p.rot[i] : p.rot);
          this.inst.push({ id, part: p }); this.of[p.id].push(id); if (n > 1) this.of[id] = [id];
          s[id] = { p: V(at || [0, 0, 0]), q: euler(rot || [0, 0, 0]), v: !!at && !p.hidden, o: 1, ghost: !!p.ghost, on: !!p.on, screen: p.screen || null };
        }
      }
      const b = Object.values(s).filter(a => a.v).map(a => a.p), all = guide.steps.flatMap(x => x.do.filter(a => a.to).flatMap(a => Array.isArray(a.to[0]) ? a.to.map(V) : [V(a.to)])).concat(b);
      this.span = all.length ? new T.Box3().setFromPoints(all).getSize(new T.Vector3()).length() : 40;
      this.acts = guide.steps.map(st => { // give every action its slice of the step
        let t = 0, start = 0; const L = [];
        for (const a of st.do) { const ids = a.parts.flatMap(p => this.of[p] || []); const n = ids.length, w = a.do === 'place' || a.do === 'remove' ? (a.spin ? 1.3 : 1) * (1 + .45 * (n - 1)) : a.do === 'turn' ? 1.2 : a.do === 'screen' ? .6 : .12; if (a.with) { L.push({ a, ids, s: start, w }); t = Math.max(t, start + w); } else { start = t; L.push({ a, ids, s: t, w }); t += w; } }
        return { L, total: t };
      });
      this.first = s; this.before = [s]; guide.steps.forEach((_, i) => { if (guide.steps[i].fresh) this.before[i] = s; this.before.push(this.at(i, 1)); });
    }
    seconds(i) { return Math.min(14, .5 + this.acts[i].total * 1.15); }
    moved(i) { return [...new Set(this.acts[i].L.filter(x => ['place', 'remove', 'turn'].includes(x.a.do)).flatMap(x => x.ids))]; }
    at(i, t) {
      const s = copy(this.before[i]), { L, total } = this.acts[i], now = t * (total || 1);
      for (const { a, ids, s: st, w } of L) {
        const u = t >= 1 ? 1 : (now - st) / w; if (u <= 0 && a.do !== 'remove') { continue; }
        if (a.do === 'turn') {
          const k = ease(u), ax = V([+(a.axis === 'x'), +(a.axis === 'y'), +(a.axis === 'z')]), q = new T.Quaternion().setFromAxisAngle(ax, a.deg * RAD * k), mv = V(a.move || [0, 0, 0]).multiplyScalar(k);
          let c = null; if (a.about !== 'self') c = a.about ? V(a.about) : ids.reduce((m, id) => m.add(s[id].p), V([0, 0, 0])).divideScalar(ids.length);
          for (const id of ids) { const m = s[id]; if (c) m.p.sub(c).applyQuaternion(q).add(c); m.p.add(mv); m.q.premultiply(q); }
          continue;
        }
        ids.forEach((id, n) => {
          const m = s[id], N = ids.length, len = 1 / (1 + .45 * (N - 1)), k0 = Math.min(1, Math.max(0, (u - n * .45 * len) / len)), k = ease(k0), many = v => Array.isArray(v?.[0]) ? v[n % v.length] : v;
          if (a.do === 'place') {
            if (k0 <= 0 && t < 1) return;
            const to = V(many(a.to)), rot = a.rot ? euler(many(a.rot)) : m.q.clone(), sl = many(a.slide), from = sl ? to.clone().add(V(sl)) : m.v ? m.p.clone() : to.clone().add(V([0, Math.max(6, this.span * .35), 0]));
            if (!m.v || sl) { m.q.copy(rot); m.o = m.v ? 1 : Math.min(1, k0 * 6); } else m.q.slerp(rot, k);
            const ax = from.clone().sub(to); m.p.copy(from.lerp(to, k)); m.v = true;
            if (a.spin && ax.length() > .01) m.q.premultiply(new T.Quaternion().setFromAxisAngle(ax.normalize(), (1 - k) * a.spin * Math.PI * 2));
          } else if (a.do === 'remove') {
            if (k0 <= 0) return; const sl = V(many(a.slide)); m.p.addScaledVector(sl, k); if (a.spin && sl.length() > .01) m.q.premultiply(new T.Quaternion().setFromAxisAngle(sl.clone().normalize(), k * a.spin * Math.PI * 2)); m.o = Math.min(1, (1 - k0) * 5); if (k0 >= 1) { m.v = false; m.o = 1; }
          } else if (a.do === 'show') m.v = true; else if (a.do === 'hide') m.v = false; else if (a.do === 'ghost') m.ghost = true; else if (a.do === 'solid') m.ghost = false; else if (a.do === 'on') m.on = true; else if (a.do === 'off') m.on = false; else if (a.do === 'screen') m.screen = a.screen;
        });
      }
      return s;
    }
    focus(i) { // what this step is about
      const st = this.g.steps[i]; if (st.focus) return st.focus.flatMap(p => this.of[p] || []);
      const a = [...this.acts[i].L.flatMap(x => x.ids), ...st.point.flatMap(p => this.of[p.part] || [])];
      return [...new Set(a)];
    }
  };

  // World box of a part, from its own box and its place in the state.
  SM.worldBox = (box, st) => { const b = new T.Box3(); for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) b.expandByPoint(new T.Vector3(x, y, z).applyQuaternion(st.q).add(st.p)); return b; };

  // Looks for things that cannot be right, to send back to Claude for one correction.
  SM.lint = (g, boxes) => {
    const tl = new SM.Timeline(g), out = [], half = p => { const [x, y, z] = p.size.map(v => v / 2); return new T.Box3(V([-x, -y, -z]), V([x, y, z])); };
    const seen = new Set(), say = m => { if (!seen.has(m) && out.length < 14) { seen.add(m); out.push(m); } };
    g.steps.forEach((st, i) => {
      const s = tl.at(i, 1), L = tl.inst.filter(n => s[n.id].v).map(n => ({ n, b: SM.worldBox(boxes?.[n.part.id] || half(n.part), s[n.id]) }));
      if (!L.length) say(`Step ${i + 1} shows an empty scene.`);
      if (!st.do.length && !st.point.length) say(`Step ${i + 1} has no movement and nothing pointed at.`);
      if (g.floor) for (const { n, b } of L) if (!n.part.scenery && b.min.y < -1.5) say(`Step ${i + 1}: ${n.id} goes ${(-b.min.y).toFixed(1)} cm below the floor.`);
      for (const { n, b } of L) { if (n.part.scenery || n.part.tool || !tl.moved(i).includes(n.id)) continue; const e = b.clone().expandByScalar(1); if (b.min.y > 2 && !L.some(o => o.n !== n && e.intersectsBox(o.b))) say(`Step ${i + 1}: ${n.id} ends up floating, touching nothing (centre ${s[n.id].p.toArray().map(v => +v.toFixed(1))}).`); }
      for (let a = 0; a < L.length; a++) for (let c = a + 1; c < L.length; c++) if (L[a].n.part.shape === L[c].n.part.shape && s[L[a].n.id].p.distanceTo(s[L[c].n.id].p) < .05) say(`Step ${i + 1}: ${L[a].n.id} and ${L[c].n.id} are in exactly the same place.`);
    });
    const used = new Set(g.steps.flatMap(s => [...s.do.flatMap(a => a.parts), ...s.point.map(p => p.part)]).map(x => x.split('.')[0]));
    for (const p of g.parts) if (!p.at && !used.has(p.id)) say(`Part ${p.id} is never used.`);
    return out;
  };

  // A patch from Claude: replaced parts by id, replaced steps by number, optional other fields.
  SM.patch = (g, p) => {
    if (!p || typeof p !== 'object') return g; const o = JSON.parse(JSON.stringify(g));
    for (const x of list(p.parts, 70)) { const i = o.parts.findIndex(q => q.id === x?.id); if (i >= 0) o.parts[i] = { ...o.parts[i], ...x }; else o.parts.push(x); }
    for (const x of list(p.steps, 40)) { const i = Math.round(num(x?.n, 0)) - 1; if (x?.step && i >= 0 && i <= o.steps.length) o.steps[i] = x.step; }
    for (const k of ['title', 'summary', 'tools', 'warnings', 'assumptions']) if (p[k]) o[k] = p[k];
    return SM.clean(o);
  };

  // --- share links ---------------------------------------------------------------
  const pump = async (bytes, S) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(S)).arrayBuffer());
  SM.pack = async g => { const b = await pump(new TextEncoder().encode(JSON.stringify(g)), new CompressionStream('deflate-raw')); let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  SM.unpack = async s => { const b = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); return SM.clean(JSON.parse(new TextDecoder().decode(await pump(b, new DecompressionStream('deflate-raw'))))); };
})();
