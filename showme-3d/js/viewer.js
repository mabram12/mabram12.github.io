// Draws a guide: moves parts through each step, points at things, frames the camera and labels what matters.
globalThis.SM = globalThis.SM || {};
(() => {
  const T = THREE, V = (...a) => new T.Vector3(...a), quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DIR = { up: [0, 1, 0], down: [0, -1, 0], left: [-1, 0, 0], right: [1, 0, 0], out: [0, 0, 1], in: [0, 0, -1] };

  function handTexture() { // pointing hand, fingertip at the top centre
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#fff'; g.strokeStyle = '#10202c'; g.lineWidth = 11;
    const p = new Path2D('M104 34a19 19 0 0 1 38 0v78l8-2a18 18 0 0 1 22 12 18 18 0 0 1 24 8 18 18 0 0 1 24 18v42c0 34-22 56-54 56h-26c-22 0-36-10-48-28l-42-60c-8-14 10-32 28-20l26 20z');
    g.translate(5, 0); g.fill(p); g.stroke(p); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  }

  SM.Viewer = class {
    constructor({ off = false } = {}) {
      this.off = off; this.el = document.createElement('div'); this.el.className = 'view3d';
      this.canvas = document.createElement('canvas'); this.canvas.setAttribute('aria-label', '3D model. Drag to turn it, pinch or scroll to zoom.'); this.labels = document.createElement('div'); this.labels.className = 'labels'; this.el.append(this.canvas, this.labels);
      const r = this.r = new T.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
      r.setPixelRatio(off ? 1 : Math.min(devicePixelRatio || 1, 2)); r.shadowMap.enabled = true; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
      const s = this.scene = new T.Scene(), pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; s.environmentIntensity = .62; pm.dispose();
      this.sun = new T.DirectionalLight('#fff6e6', 2.1); this.sun.castShadow = true; this.sun.shadow.mapSize.set(1024, 1024); this.sun.shadow.normalBias = .3; s.add(this.sun, this.sun.target);
      this.floor = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShadowMaterial({ opacity: .24, color: '#062338' })); this.floor.rotation.x = -Math.PI / 2; this.floor.receiveShadow = true; s.add(this.floor);
      this.disc = new T.Mesh(new T.CircleGeometry(1, 80), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .2, depthWrite: false })); this.disc.rotation.x = -Math.PI / 2; s.add(this.disc);
      this.cam = new T.PerspectiveCamera(30, 1, .5, 6000); this.root = new T.Group(); this.hints = new T.Group(); s.add(this.root, this.hints);
      this.ctl = new T.OrbitControls(this.cam, this.canvas); this.ctl.enableDamping = true; this.ctl.addEventListener('start', () => { this.fly = null; this.auto = false; });
      this.step = 0; this.t = 1; this.playing = false; this.showLabels = true; this.clock = 0; this.last = 0;
      if (!off) { this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.el); if (!window.__still) r.setAnimationLoop(ms => this.tick(ms)); }
    }
    mount(host) { host.prepend(this.el); this.resize(); }
    resize(w = this.el.clientWidth, h = this.el.clientHeight) { if (!w || !h) return; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (this.tl && !this.touched) this.frame(true); }
    load(guide) {
      this.clear(); this.g = guide; this.tl = new SM.Timeline(guide); this.nodes = {}; this.boxes = {};
      for (const { id, part } of this.tl.inst) { const n = SM.build(part); n.part = part; this.nodes[id] = n; this.boxes[part.id] = n.box; this.root.add(n.obj); }
      this.step = 0; return this;
    }
    clear() { this.root.traverse(o => { o.geometry?.dispose(); if (o.material) { if (o.material.map && o.material.map.wrapS !== T.RepeatWrapping) o.material.map.dispose(); o.material.dispose(); } }); this.root.clear(); this.hints.clear(); this.labels.replaceChildren(); this.tags = []; }
    show(i, { play = true, auto = false, cut = false, over = false } = {}) {
      this.isOver = over;
      this.step = i; this.auto = auto && !quiet; this.playing = play && !quiet; this.t = this.playing ? 0 : 1; this.last = 0; this.hold = 0;
      this.makeHints(); this.makeLabels(); this.apply(); this.frame(cut || !this.framed); this.framed = true; this.onTime?.(this.t);
    }
    // step -1 = the finished thing, for the "before you start" page
    finished(auto = true) { this.show(this.g.steps.length - 1, { play: false, auto, cut: true, over: true }); }
    seek(t) { this.playing = false; this.t = t; this.apply(); }
    replay() { this.t = 0; this.last = 0; this.playing = true; }
    apply() {
      const s = this.state = this.tl.at(this.step, this.t), focus = new Set(this.isOver ? [] : this.tl.focus(this.step)); let low = Infinity;
      for (const id in this.nodes) {
        const n = this.nodes[id], a = s[id]; n.obj.visible = a.v; if (!a.v) continue;
        n.obj.position.copy(a.p); n.obj.quaternion.copy(a.q);
        const dim = focus.size && !focus.has(id) && !n.screen && !n.part.scenery, op = a.o * (a.ghost ? .22 : 1);
        for (const m of n.mats) { const o = m.opacity * op * (m.edge && dim ? .55 : 1), tr = m.glass || op < 1; if (m.m.transparent !== tr) { m.m.transparent = tr; m.m.needsUpdate = true; } m.m.opacity = o; m.m.depthWrite = op > .5 && !m.edge; if (m.color) { m.m.color.copy(m.color); if (dim) m.m.color.lerp(new T.Color('#cfdfe8'), .34); } }
        for (const l of n.lamps) { const c = l.userData.lamp === 'green' ? '#2ee06f' : '#ffdf7a'; l.material.emissive.set(a.on ? c : '#000'); l.material.emissiveIntensity = a.on ? 1.3 : 0; if (a.on) l.material.color.set(c); }
        if (n.screen && n.shown !== a.screen) { n.shown = a.screen; n.tap = n.screen.userData.screen(a.screen); if (n.tap) n.tap = V(...n.tap).add(V(0, n.screen.position.y, 0)).applyMatrix4(rel(n.screen, n.obj)); }
        low = Math.min(low, SM.worldBox(n.box, a).min.y);
      }
      if (Number.isFinite(low)) { const y = this.g.floor ? Math.min(0, low) - .02 : low - .02; this.floor.position.y = y; this.disc.position.y = y - .02; }
      this.floor.visible = this.disc.visible = this.g.floor;
    }
    // Camera: fit what the step is about, with enough around it to see where you are.
    frame(cut) {
      const st = this.g.steps[this.step], end = this.tl.at(this.step, 1), all = new T.Box3(), f = new T.Box3(), ids = this.isOver ? [] : this.tl.focus(this.step), moved = new Set(this.tl.moved(this.step));
      for (const id in this.nodes) { if (end[id].v && !(this.nodes[id].part.scenery && !ids.includes(id))) all.union(SM.worldBox(this.nodes[id].box, end[id])); }
      const first = this.tl.acts[this.step].L; 
      for (const id of ids) { const n = this.nodes[id]; if (end[id].v) f.union(SM.worldBox(n.box, end[id])); else if (this.tl.before[this.step][id].v) f.union(SM.worldBox(n.box, this.tl.before[this.step][id])); if (moved.has(id) && end[id].v) for (const x of first) if (x.ids.includes(id)) { const m = this.tl.at(this.step, Math.min(.999, (x.s + x.w * (.3 + .5 * x.ids.indexOf(id) / x.ids.length)) / this.tl.acts[this.step].total)); if (m[id].v) f.union(SM.worldBox(n.box, m[id])); } }
      if (all.isEmpty()) all.copy(f); if (f.isEmpty()) f.copy(all); if (f.isEmpty()) return;
      const S = new T.Sphere(), A = new T.Sphere(); f.getBoundingSphere(S); all.getBoundingSphere(A);
      const zoom = st.zoom || 1, least = A.radius * (st.focus ? .16 : .3);
      const d = V(...SM.VIEWS[st.view || 'front-right']).normalize(), v = this.cam.fov * Math.PI / 360, fit = Math.min(Math.tan(v), Math.tan(v) * this.cam.aspect), tv = Math.tan(v) * .8, th = Math.tan(v) * this.cam.aspect * .84;
      const right = V(0, 1, 0).cross(d).normalize(), up = d.clone().cross(right); let dist = least / fit; // tight fit: every corner of the box inside the picture
      for (const x of [f.min.x, f.max.x]) for (const y of [f.min.y, f.max.y]) for (const z of [f.min.z, f.max.z]) { const c = V(x, y, z).sub(S.center), q = c.dot(d); dist = Math.max(dist, q + Math.abs(c.dot(right)) / th, q + Math.abs(c.dot(up)) / tv); }
      dist /= zoom;
      const to = { p: d.multiplyScalar(dist).add(S.center), c: S.center.clone() }; this.reach = A.radius;
      this.cam.near = Math.max(.1, dist / 80); this.cam.far = dist * 14 + A.radius * 8; this.cam.updateProjectionMatrix();
      const R = Math.max(A.radius, S.radius); this.floor.scale.setScalar(R * 12); this.disc.scale.setScalar(R * 1.35); this.floor.position.x = this.disc.position.x = A.center.x; this.floor.position.z = this.disc.position.z = A.center.z;
      this.sun.position.copy(A.center).add(V(-.55, 1.5, .85).multiplyScalar(R * 2.4)); this.sun.target.position.copy(A.center); const c = this.sun.shadow.camera; c.left = c.bottom = -R * 1.7; c.right = c.top = R * 1.7; c.near = R * .1; c.far = R * 7; c.updateProjectionMatrix(); this.sun.shadow.normalBias = R * .004;
      if (cut || quiet || this.off) { this.cam.position.copy(to.p); this.ctl.target.copy(to.c); this.fly = null; this.ctl.update(); } else this.fly = { ...to, k: 0, p0: this.cam.position.clone(), c0: this.ctl.target.clone() };
      this.touched = false;
    }
    makeHints() {
      this.hints.clear(); this.marks = []; if (this.isOver) return; const red = new T.MeshBasicMaterial({ color: '#d2231a', depthTest: false, transparent: true }), gold = new T.MeshBasicMaterial({ color: '#ffcc1f', depthTest: false, transparent: true });
      for (const p of this.g.steps[this.step].point) {
        const g = new T.Group(); g.renderOrder = 20; let kind = p.do;
        if (['tap', 'press', 'hold', 'look', 'swipe'].includes(kind)) { this.handTex = this.handTex || handTexture(); const ring = new T.Mesh(new T.RingGeometry(.74, 1, 48), gold.clone()), rim = new T.Mesh(new T.RingGeometry(.66, 1.08, 48), new T.MeshBasicMaterial({ color: '#10202c', depthTest: false, transparent: true })); ring.renderOrder = 20; rim.renderOrder = 19; ring.add(rim); g.add(ring); if (kind !== 'look') { const h = new T.Sprite(new T.SpriteMaterial({ map: this.handTex, depthTest: false })); h.center.set(.5, .93); h.scale.setScalar(4.2); h.renderOrder = 21; g.add(h); } }
        else if (kind === 'turn') { const cw = !/anti|counter/.test(p.dir || ''), a = new T.Mesh(new T.TorusGeometry(1, .09, 10, 48, 4.4), red), c = new T.Mesh(new T.ConeGeometry(.27, .72, 20), red); if (cw) { c.position.set(1, -.3, 0); c.rotation.z = Math.PI; } else { c.position.set(Math.cos(4.4) - Math.sin(4.4) * .3, Math.sin(4.4) + Math.cos(4.4) * .3, 0); c.rotation.z = 4.4; } a.renderOrder = c.renderOrder = 20; const i = new T.Group(); i.add(a, c); i.userData.cw = cw; g.add(i); g.quaternion.setFromUnitVectors(V(0, 0, 1), V(...{ x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[p.axis || 'z'])); }
        else { const sh = new T.Mesh(new T.CylinderGeometry(.13, .13, 1.3, 14), red), c = new T.Mesh(new T.ConeGeometry(.36, .7, 22), red); sh.position.y = -1.3; c.position.y = -.35; sh.renderOrder = c.renderOrder = 20; const i = new T.Group(); i.add(sh, c); g.add(i); const d = DIR[p.dir] || (kind === 'pull' ? DIR.out : DIR.in); g.quaternion.setFromUnitVectors(V(0, 1, 0), V(...d)); g.userData.d = V(...d); }
        this.hints.add(g); this.marks.push({ p, g, kind });
      }
    }
    placeHints() {
      for (const { p, g, kind } of this.marks || []) {
        const id = (this.tl.of[p.part] || [])[0], n = this.nodes[id], a = this.state?.[id]; g.visible = !!a?.v && this.t > .92; if (!g.visible) continue;
        const spot = p.button && n.spots?.[p.button], touch = ['tap', 'press', 'hold', 'swipe'].includes(kind), o = p.at ? V(...p.at) : spot ? V(...spot) : touch && n.tap ? n.tap.clone() : touch ? V(0, 0, n.box.max.z) : V(0, 0, 0);
        const size = n.box.getSize(V(0, 0, 0)), pos = o.applyQuaternion(a.q).add(a.p), dist = this.cam.position.distanceTo(pos), px = dist * Math.tan(this.cam.fov * Math.PI / 360) * 2 / this.h0(), w = this.clock * 2.4;
        g.position.copy(pos);
        if (kind === 'turn') { const r = Math.min(70 * px, Math.max(26 * px, Math.max(size.x, size.y, size.z) * .42)); g.scale.setScalar(r); const i = g.children[0]; i.rotation.z = (i.userData.cw ? -1 : 1) * this.clock * 1.6; }
        else if (g.userData.d) { const r = 24 * px; g.scale.setScalar(r); const half = Math.abs(g.userData.d.dot(V(size.x, size.y, size.z))) / 2, away = kind === 'pull' ? half + r * 2.4 : -(p.at ? 0 : half) ; g.position.addScaledVector(g.userData.d, away + Math.sin(w) * r * .3); }
        else { g.quaternion.copy(this.cam.quaternion); const k = .5 + .5 * Math.sin(w), r = 15 * px; g.scale.setScalar(r); g.children[0].scale.setScalar(1 + k * .55);  const h = g.children[1]; if (h) { h.position.set(kind === 'swipe' ? Math.sin(w) * 2 : 0, kind === 'hold' ? 0 : -k * .5, .1); } }
      }
    }
    h0() { return this.h_ || this.canvas.clientHeight || 480; }
    makeLabels() {
      this.labels.replaceChildren(); this.tags = []; if (this.isOver || this.off || !this.showLabels) return; const seen = {};
      for (const id of this.tl.focus(this.step)) { const p = this.nodes[id].part; if (p.scenery) continue; if (seen[p.id]) { seen[p.id].n++; continue; } seen[p.id] = { id, n: 1, p }; }
      for (const s of Object.values(seen).slice(0, 7)) { const d = document.createElement('div'); d.className = 'lbl'; d.textContent = s.p.name + (s.n > 1 ? ` × ${s.n}` : ''); this.labels.append(d); this.tags.push({ id: s.id, d }); }
      for (const p of this.g.steps[this.step].point) if (p.note) { const d = document.createElement('div'); d.className = 'lbl note'; d.textContent = p.note; this.labels.append(d); this.tags.push({ id: (this.tl.of[p.part] || [])[0], d, at: p.at, low: true, button: p.button }); }
    }
    placeLabels() {
      const used = [];
      for (const { id, d, at, low, button } of this.tags || []) {
        const a = this.state[id], n = this.nodes[id]; if (!a?.v || a.o < .5 || !this.showLabels) { d.style.display = 'none'; continue; }
        const b = SM.worldBox(n.box, a), sp = button && n.spots?.[button], q = (at || sp ? V(...(at || sp)).applyQuaternion(a.q).add(a.p) : V((b.min.x + b.max.x) / 2, low ? b.min.y : b.max.y, (b.min.z + b.max.z) / 2)).project(this.cam);
        d.style.display = ''; const w = d.offsetWidth, h = d.offsetHeight; let x = (q.x * .5 + .5) * this.w - w / 2, y = (.5 - q.y * .5) * this.h + (low ? 34 : -h - 8);
        x = Math.min(this.w - w - 8, Math.max(8, x)); y = Math.min(this.h - h - 62, Math.max(12, y)); for (let i = 0; i < 6; i++) { const c = used.find(u => x < u[0] + u[2] + 4 && x + w + 4 > u[0] && y < u[1] + u[3] + 3 && y + h + 3 > u[1]); if (!c) break; y = c[1] + c[3] + 4; }
        used.push([x, y, w, h]); d.style.transform = `translate(${x}px,${y}px)`;
      }
    }
    tick(ms) {
      if (!this.tl || !this.el.isConnected || !this.w) return; const dt = this.last ? Math.min(.1, (ms - this.last) / 1000) : 0; this.last = ms; this.clock += dt;
      if (this.playing) { this.t = Math.min(1, this.t + dt / this.tl.seconds(this.step)); this.apply(); this.onTime?.(this.t); if (this.t >= 1) { this.playing = false; this.onEnd?.(); } }
      if (this.fly) { const f = this.fly; f.k = Math.min(1, f.k + dt / .9); const e = 1 - Math.pow(1 - f.k, 3); this.cam.position.lerpVectors(f.p0, f.p, e); this.ctl.target.lerpVectors(f.c0, f.c, e); if (f.k >= 1) this.fly = null; }
      this.ctl.autoRotate = !!this.auto; this.ctl.autoRotateSpeed = 1.1; this.ctl.update(); this.draw();
    }
    draw() { this.placeHints(); this.r.render(this.scene, this.cam); if (!this.off) this.placeLabels(); }
    // One picture of every step, numbered, for Claude to check its own work.
    sheet(guide, max = 12) {
      this.load(guide); const n = Math.min(max, guide.steps.length), W = 460, H = 345, cols = n > 4 ? 3 : 2, c = document.createElement('canvas'); c.width = W * cols; c.height = H * Math.ceil(n / cols); const g = c.getContext('2d'); g.fillStyle = '#a9dbf5'; g.fillRect(0, 0, c.width, c.height); this.h_ = H; this.resize(W, H);
      for (let i = 0; i < n; i++) { this.show(i, { play: false, cut: true }); this.draw(); const x = i % cols * W, y = Math.floor(i / cols) * H; g.drawImage(this.canvas, x, y, W, H); g.fillStyle = '#10202c'; g.font = '700 40px sans-serif'; g.fillText(i + 1, x + 14, y + 44); g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(x, y, W, H); }
      return c;
    }
    dispose() { this.clear(); this.r.dispose(); this.r.forceContextLoss?.(); }
  };
  function rel(child, root) { const m = new T.Matrix4(); for (let o = child.parent; o && o !== root; o = o.parent) { o.updateMatrix(); m.premultiply(o.matrix); } return m; }
})();
