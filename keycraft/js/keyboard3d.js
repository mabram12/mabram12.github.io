// 3D piano tutor: 88 keys that go down in time, two hands whose five fingers move to the keys they
// play (numbered and colour-coded), and falling note bars that land on the keys when it's time.
import * as THREE from '../vendor/three.js';
import { keyX, isBlack } from './music.js';
import { FINGER_COLORS } from './notation.js';

const LO = 21, HI = 108;
const X0 = keyX(60); // middle C at x = 0
const kx = (m) => keyX(m) - X0;
const WHITE_TOP = 0.0, BLACK_TOP = 0.42, PRESS = 0.16;
const WHITE_LEN = 6, BLACK_LEN = 3.7;
const BACK = -WHITE_LEN / 2; // back edge of the keys (z), notes fall onto it
const PER_BEAT = 2.4; // runway length per beat
const tipZ = (black) => (black ? BACK + BLACK_LEN - 0.7 : 1.4);
const tipY = (black, down) => (black ? BLACK_TOP : WHITE_TOP) + 0.3 + (down ? -PRESS + 0.02 : 0.9);
const HAND_TINT = { R: 0xf0c3a0, L: 0xd9b394 };

function labelTexture(text, color = '#fff', bg = null, size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.beginPath(); g.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = color;
  g.font = `bold ${size * 0.6}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, size / 2, size / 2 + size * 0.04);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const UP = new THREE.Vector3(0, 1, 0);
function capsuleBetween(mesh, a, b) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
  mesh.scale.set(1, Math.max(0.01, len), 1);
}

export function createKeyboard(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14161c);
  scene.fog = new THREE.Fog(0x14161c, 40, 95);
  const camera = new THREE.PerspectiveCamera(36, 2, 0.1, 400);
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x202030, 1.15));
  const sun = new THREE.DirectionalLight(0xffffff, 1.5);
  sun.position.set(-8, 30, 20);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x88aaff, 0.45);
  rim.position.set(20, 10, -25);
  scene.add(rim);

  // ---- the instrument ----
  const xMin = kx(LO) - 0.5, xMax = kx(HI) + 0.5;
  const caseMat = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.35, metalness: 0.2 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin + 3, 1.2, WHITE_LEN + 2.4), caseMat);
  base.position.set((xMin + xMax) / 2, -1.0, 0.2);
  scene.add(base);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin + 3, 1.0, 0.6), caseMat);
  backPanel.position.set((xMin + xMax) / 2, -0.04, BACK - 0.3);
  scene.add(backPanel);
  const felt = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin, 0.12, 0.25), new THREE.MeshStandardMaterial({ color: 0x8c1f2b, roughness: 0.9 }));
  felt.position.set((xMin + xMax) / 2, 0.42, BACK - 0.02);
  scene.add(felt);
  for (const side of [xMin - 0.75, xMax + 0.75]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, WHITE_LEN + 0.6), caseMat);
    cheek.position.set(side, 0.0, 0.3);
    scene.add(cheek);
  }
  // middle C marker
  const mc = new THREE.Mesh(new THREE.CircleGeometry(0.14, 20), new THREE.MeshBasicMaterial({ color: 0x9aa3b2 }));
  mc.rotation.x = -Math.PI / 2;
  mc.position.set(kx(60), WHITE_TOP + 0.002, 2.4);
  scene.add(mc);

  const keys = {};
  const whiteGeo = new THREE.BoxGeometry(0.94, 0.7, WHITE_LEN);
  whiteGeo.translate(0, -0.35, 0);
  const blackGeo = new THREE.BoxGeometry(0.56, 0.6, BLACK_LEN);
  blackGeo.translate(0, -0.3, 0);
  for (let m = LO; m <= HI; m++) {
    const black = isBlack(m);
    const mat = new THREE.MeshStandardMaterial({ color: black ? 0x16171b : 0xf4f1ea, roughness: black ? 0.35 : 0.45, emissive: 0x000000 });
    const mesh = new THREE.Mesh(black ? blackGeo : whiteGeo, mat);
    mesh.position.set(kx(m), black ? BLACK_TOP : WHITE_TOP, black ? BACK + BLACK_LEN / 2 : 0);
    scene.add(mesh);
    keys[m] = { mesh, mat, black, base: mesh.position.y, depth: 0, color: new THREE.Color(black ? 0x16171b : 0xf4f1ea), lit: null };
  }
  // octave labels on the front of the C keys
  for (let m = 24; m <= 108; m += 12) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture('C' + (m / 12 - 1), m === 60 ? '#ffd166' : '#6b7383'), transparent: true, depthWrite: false }));
    sp.scale.set(0.9, 0.9, 1);
    sp.position.set(kx(m), -0.2, WHITE_LEN / 2 + 0.7);
    scene.add(sp);
  }

  // ---- falling notes runway ----
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(xMax - xMin, 60), new THREE.MeshStandardMaterial({ color: 0x1a1d25, roughness: 1 }));
  lane.rotation.x = -Math.PI / 2;
  lane.position.set((xMin + xMax) / 2, 0.47, BACK - 0.6 - 30);
  scene.add(lane);
  const nowLine = new THREE.Mesh(new THREE.BoxGeometry(xMax - xMin, 0.05, 0.12), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
  nowLine.position.set((xMin + xMax) / 2, 0.5, BACK - 0.55);
  scene.add(nowLine);
  // faint C lines on the runway
  for (let m = 24; m <= 108; m += 12) {
    const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 60), new THREE.MeshBasicMaterial({ color: 0x2a2f3b }));
    ln.rotation.x = -Math.PI / 2;
    ln.position.set(kx(m) - 0.5, 0.475, BACK - 0.6 - 30);
    scene.add(ln);
  }
  const RUN0 = BACK - 0.6; // z where a bar's front edge sits when its note starts
  const clip = new THREE.Plane(new THREE.Vector3(0, 0, -1), RUN0); // keep z <= RUN0
  const roll = new THREE.Group();
  scene.add(roll);
  const barGeo = new THREE.BoxGeometry(1, 0.22, 1);
  barGeo.translate(0, 0.11, -0.5);
  const barMats = {};
  for (const h of ['R', 'L']) for (let f = 1; f <= 5; f++) {
    const c = new THREE.Color(FINGER_COLORS[f]);
    if (h === 'L') c.multiplyScalar(0.72);
    barMats[h + f] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, emissive: c, emissiveIntensity: 0.25, clippingPlanes: [clip], transparent: true, opacity: 1 });
  }
  let bars = [];

  // ---- hands ----
  const tipGeo = new THREE.SphereGeometry(0.27, 20, 14);
  const segGeo = new THREE.CapsuleGeometry(0.25, 1, 6, 12);
  const hands = {};
  for (const h of ['R', 'L']) {
    const skin = new THREE.MeshStandardMaterial({ color: HAND_TINT[h], roughness: 0.6, transparent: true, opacity: 0.62 });
    const fingers = [null];
    for (let f = 1; f <= 5; f++) {
      const color = new THREE.Color(FINGER_COLORS[f]);
      const tipMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, emissive: color, emissiveIntensity: 0.2, transparent: true, opacity: 1 });
      const tip = new THREE.Mesh(tipGeo, tipMat);
      const d1 = new THREE.Mesh(segGeo, skin), d2 = new THREE.Mesh(segGeo, skin);
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(String(f), '#0b0d12', FINGER_COLORS[f]), transparent: true, depthTest: false }));
      label.scale.set(0.62, 0.62, 1);
      label.renderOrder = 10;
      scene.add(tip, d1, d2, label);
      const start = new THREE.Vector3(h === 'R' ? 4 + f : -4 - f, 1.5, 1.4);
      fingers.push({ tip, d1, d2, label, tipMat, pos: start.clone(), target: start.clone(), down: false });
    }
    const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), skin);
    palm.scale.set(2.0, 0.6, 1.4);
    scene.add(palm);
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(h, '#0b0d12', h === 'R' ? '#ffd166' : '#7ad7ff'), transparent: true, depthTest: false }));
    tag.scale.set(0.6, 0.6, 1);
    tag.renderOrder = 11;
    scene.add(tag);
    hands[h] = { fingers, palm, skin, tag, active: true, visible: true };
  }

  // ---- camera ----
  let view = 'player';
  let follow = true;
  let camX = 0, wantX = 0, rangeX = 0, span = 30;
  const state = { controls: null };
  function placeCamera() {
    if (state.controls) state.controls.dispose();
    const c = new THREE.OrbitControls(camera, renderer.domElement);
    Object.assign(c, { enableDamping: true, dampingFactor: 0.1, maxDistance: 120, minDistance: 4 });
    c.addEventListener('start', () => { follow = false; });
    state.controls = c;
    aim(true);
  }
  function viewOffset() {
    const aspect = camera.aspect || 2;
    const fitW = view === 'close' ? 12 : span + 4;
    const portrait = aspect < 1.2;
    const vfov = (camera.fov * Math.PI) / 180;
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    const dist = Math.max(view === 'close' ? 9 : 16, fitW / 2 / Math.tan(hfov / 2));
    if (view === 'top') return { pos: new THREE.Vector3(0, dist * 1.0, dist * 0.32 + 3), look: new THREE.Vector3(0, 0, -3.5) };
    if (view === 'close') return { pos: new THREE.Vector3(0, dist * 0.78, dist * 0.55 + 4), look: new THREE.Vector3(0, 0, -0.8) };
    return { pos: new THREE.Vector3(0, dist * 0.6, dist * 0.82), look: new THREE.Vector3(0, 0, portrait ? -2 : -5) };
  }
  function aim(snap) {
    const o = viewOffset();
    const c = state.controls;
    camera.up.set(0, 1, 0);
    camera.position.set(camX + o.pos.x, o.pos.y, o.pos.z);
    c.target.set(camX + o.look.x, o.look.y, o.look.z);
    c.update();
    if (snap) follow = true;
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px';
    renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h;
    camera.fov = w / h < 1.2 ? 50 : 36;
    camera.updateProjectionMatrix();
    if (state.controls && follow) aim(false);
  }
  new ResizeObserver(resize).observe(container);
  resize();
  placeCamera();

  let arr = null;
  let notesByStart = [];
  let lastGroup = -1;
  let lastTime = performance.now();
  let userKeys = new Set();
  let showRoll = true;

  function groupIndexAt(beat) {
    if (!arr) return -1;
    let lo = 0, hi = arr.groups.length - 1, ans = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (arr.groups[mid].t <= beat + 1e-6) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
    return ans;
  }

  function setTargets(gi, strike) {
    const g = arr && arr.groups[Math.max(0, gi)];
    for (const h of ['R', 'L']) {
      const H = hands[h];
      const pose = g && g.pose[h];
      H.hasPose = !!pose;
      for (let f = 1; f <= 5; f++) {
        const F = H.fingers[f];
        if (!pose) { F.target.set(h === 'R' ? 30 + f : -30 - f, 2.5, 3); F.down = false; continue; }
        const black = !!pose.black[f];
        const down = gi >= 0 && !!pose.down[f];
        F.target.set(pose.x[f] - X0, tipY(black, down), tipZ(black) + (f === 1 ? 0.5 : f === 5 ? 0.35 : 0));
        F.down = down;
        if (strike && pose.play.includes(f)) F.pos.y = Math.max(F.pos.y, F.target.y + 0.55);
      }
    }
  }

  function buildRoll() {
    for (const b of bars) roll.remove(b);
    bars = [];
    if (!arr) return;
    for (const n of arr.notes) {
      const black = isBlack(n.midi);
      const m = new THREE.Mesh(barGeo, barMats[n.hand + (n.finger || 1)]);
      const len = Math.max(0.25, n.d * PER_BEAT - 0.12);
      m.scale.set(black ? 0.5 : 0.82, black ? 1.25 : 1, len);
      m.position.set(kx(n.midi), 0.48, RUN0 - n.t * PER_BEAT);
      m.userData = n;
      roll.add(m);
      bars.push(m);
    }
  }

  function litKeys(beat) {
    const out = new Map();
    if (!arr) return out;
    // notes sorted by start: walk back a few beats
    let lo = 0, hi = notesByStart.length - 1, idx = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (notesByStart[mid].t <= beat + 1e-6) { idx = mid; lo = mid + 1; } else hi = mid - 1; }
    for (let i = idx; i >= 0 && notesByStart[i].t > beat - 8; i--) {
      const n = notesByStart[i];
      if (beat < n.t + n.d - 0.04 && (hands[n.hand].active)) out.set(n.midi, n);
    }
    return out;
  }

  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();
  const api = {
    setArrangement(a) {
      arr = a;
      lastGroup = -1;
      notesByStart = a.notes.slice().sort((x, y) => x.t - y.t);
      const lo = a.stats.range[0], hi = a.stats.range[1];
      span = Math.max(16, kx(hi) - kx(lo) + 3);
      rangeX = wantX = camX = (kx(lo) + kx(hi)) / 2;
      buildRoll();
      setTargets(0, false);
      for (const h of ['R', 'L']) for (let f = 1; f <= 5; f++) hands[h].fingers[f].pos.copy(hands[h].fingers[f].target);
      follow = true;
      aim(true);
    },
    setView(v) { view = v; follow = true; aim(true); },
    get view() { return view; },
    setHands(active) {
      for (const h of ['R', 'L']) {
        hands[h].active = !!active[h];
        for (let f = 1; f <= 5; f++) {
          barMats[h + f].opacity = active[h] ? 1 : 0.22;
          hands[h].fingers[f].tipMat.opacity = active[h] ? 1 : 0.3;
        }
        hands[h].skin.opacity = active[h] ? 0.62 : 0.2;
      }
    },
    setRoll(on) { showRoll = on; roll.visible = on; lane.visible = on; nowLine.visible = on; },
    setUserKeys(set) { userKeys = set; },
    update(beat, playing) {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (arr) {
        const gi = groupIndexAt(beat + (playing ? 0.03 : 0));
        if (gi !== lastGroup) {
          setTargets(gi, playing && gi === lastGroup + 1);
          lastGroup = gi;
        }
        roll.position.z = beat * PER_BEAT;
        if (showRoll) for (const b of bars) {
          const n = b.userData;
          b.visible = n.t + n.d > beat - 0.05 && n.t < beat + 26;
        }
        // camera follows the hands in close-up, the song's range otherwise
        if (view === 'close') {
          // close-up follows the hand you're practising (the right hand unless you picked the left)
          const h = !hands.R.active && hands.L.active ? 'L' : hands.R.hasPose ? 'R' : 'L';
          if (hands[h].hasPose) { let sx = 0; for (let f = 1; f <= 5; f++) sx += hands[h].fingers[f].target.x; wantX = sx / 5; }
        } else wantX = rangeX;
        if (follow) {
          camX += (wantX - camX) * Math.min(1, dt * 1.6);
          const o = viewOffset();
          const a = Math.min(1, dt * 3);
          tmpA.set(camX + o.pos.x, o.pos.y, o.pos.z);
          camera.position.lerp(tmpA, a);
          tmpA.set(camX + o.look.x, o.look.y, o.look.z);
          state.controls.target.lerp(tmpA, a);
        }
      }
      // keys
      const lit = litKeys(beat);
      for (let m = LO; m <= HI; m++) {
        const K = keys[m];
        const n = lit.get(m);
        const user = userKeys.has(m);
        const want = n || user ? 1 : 0;
        K.depth += (want - K.depth) * Math.min(1, dt * 30);
        K.mesh.position.y = K.base - K.depth * PRESS;
        K.mesh.rotation.x = K.depth * 0.025;
        const tag = n ? n.hand + n.finger : user ? 'user' : null;
        if (tag !== K.lit) {
          K.lit = tag;
          if (n) { const c = new THREE.Color(FINGER_COLORS[n.finger || 1]); if (n.hand === 'L') c.multiplyScalar(0.8); K.mat.color.copy(K.color).lerp(c, K.black ? 0.75 : 0.55); K.mat.emissive.copy(c).multiplyScalar(0.25); }
          else if (user) { K.mat.color.set(0xfff1a8); K.mat.emissive.set(0x332a00); }
          else { K.mat.color.copy(K.color); K.mat.emissive.set(0x000000); }
        }
      }
      // fingers, knuckles and palms
      const k = Math.min(1, dt * 18);
      for (const h of ['R', 'L']) {
        const H = hands[h];
        const sgn = h === 'R' ? 1 : -1;
        let sx = 0;
        for (let f = 1; f <= 5; f++) { H.fingers[f].pos.lerp(H.fingers[f].target, k); sx += H.fingers[f].pos.x; }
        const cx = sx / 5;
        const visible = H.hasPose !== false;
        H.palm.visible = H.tag.visible = visible;
        for (let f = 1; f <= 5; f++) {
          const F = H.fingers[f];
          F.tip.visible = F.d1.visible = F.d2.visible = F.label.visible = visible;
          F.tip.position.copy(F.pos);
          F.label.position.set(F.pos.x, F.pos.y + 0.62, F.pos.z);
          // knuckle sits behind the fingertip, pulled toward the hand's centre
          const spread = f === 1 ? 0.55 : 0.8;
          tmpA.set(cx + (F.pos.x - cx) * spread + (f === 1 ? sgn * -0.2 : 0), f === 1 ? 1.15 : 1.55, f === 1 ? 4.0 : 3.7);
          // middle joint lifted above the line between tip and knuckle
          tmpB.lerpVectors(F.pos, tmpA, 0.5);
          tmpB.y += F.down ? 0.55 : 0.35;
          capsuleBetween(F.d1, F.pos, tmpB);
          capsuleBetween(F.d2, tmpB, tmpA);
          F.d1.scale.x = F.d1.scale.z = F.d2.scale.x = F.d2.scale.z = f === 1 ? 1.12 : 1;
          F.tipMat.emissiveIntensity = F.down ? 0.6 : 0.12;
          F.tip.scale.setScalar(F.down ? 1 : 0.85);
        }
        tmpC.set(cx - sgn * 0.3, 1.2, 5.2);
        H.palm.position.lerp(tmpC, Math.min(1, k * 1.5));
        H.tag.position.set(H.palm.position.x, 2.3, 4.6);
      }
      state.controls.update();
      renderer.render(scene, camera);
    },
    resize,
  };
  return api;
}
