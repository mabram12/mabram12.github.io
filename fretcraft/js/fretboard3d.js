// 3D fretboard tutorial: animated fretting-hand fingers, vibrating strings and picking-hand cues.
import * as THREE from '../vendor/three.js';
import { FINGER_COLORS } from './tabview.js';

const SCALE = 64; // nut to saddle
export const fretX = (f) => SCALE * (1 - Math.pow(2, -f / 12));
const spacing = (x) => 0.72 + x * 0.0045;
const halfWidth = (x) => 2.25 + x * 0.025;
const strZ = (s, x) => (s - 3.5) * spacing(x);
const strY = (x) => 0.25 + x * 0.004;
const STR_R = [0, 0.035, 0.045, 0.055, 0.07, 0.085, 0.1];

function labelTexture(text, color = '#fff', bg = null, size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.beginPath(); g.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = color;
  g.font = `bold ${size * 0.62}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, size / 2, size / 2 + size * 0.04);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function capsuleBetween(mesh, a, b) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.scale.set(1, Math.max(0.01, len), 1);
}

export function createFretboard(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x14161c);
  scene.fog = new THREE.Fog(0x14161c, 60, 120);
  const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 300);
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x202030, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(10, 30, 18);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x88aaff, 0.5);
  rim.position.set(-20, 10, -20);
  scene.add(rim);

  const guitar = new THREE.Group();
  scene.add(guitar);
  const NF = 20;
  const boardLen = fretX(NF) + 0.6;

  // body (upper/lower bouts) with soundhole
  const body = new THREE.Shape();
  body.absellipse(46, 0, 9, 13.5, Math.PI / 2, Math.PI * 1.5, false);
  body.absellipse(72, 0, 13, 18, Math.PI * 1.5, Math.PI * 2.5, false);
  body.lineTo(46, 13.5);
  const hole = new THREE.Path();
  hole.absarc(50.5, 0, 4.2, 0, Math.PI * 2, true);
  body.holes.push(hole);
  const bodyGeo = new THREE.ExtrudeGeometry(body, { depth: 1.2, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 2, curveSegments: 48 });
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0xc89a5a, roughness: 0.55 }));
  bodyMesh.position.y = -0.55;
  guitar.add(bodyMesh);
  const rosette = new THREE.Mesh(new THREE.RingGeometry(4.3, 5.0, 64), new THREE.MeshStandardMaterial({ color: 0x3b2614, roughness: 0.6 }));
  rosette.rotation.x = -Math.PI / 2;
  rosette.position.set(50.5, -0.53, 0);
  guitar.add(rosette);
  const holeIn = new THREE.Mesh(new THREE.CircleGeometry(4.2, 48), new THREE.MeshBasicMaterial({ color: 0x07070a }));
  holeIn.rotation.x = -Math.PI / 2;
  holeIn.position.set(50.5, -1.9, 0);
  guitar.add(holeIn);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 9), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.5 }));
  bridge.position.set(SCALE + 0.6, -0.3, 0);
  guitar.add(bridge);
  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.5, 6.4), new THREE.MeshStandardMaterial({ color: 0xf2ead8 }));
  saddle.position.set(SCALE, strY(SCALE) - 0.25, 0);
  guitar.add(saddle);

  // neck + fretboard (a tapered slab)
  const shape = new THREE.Shape();
  shape.moveTo(-0.3, -halfWidth(0));
  shape.lineTo(boardLen, -halfWidth(boardLen));
  shape.lineTo(boardLen, halfWidth(boardLen));
  shape.lineTo(-0.3, halfWidth(0));
  shape.closePath();
  const boardGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.45, bevelEnabled: false });
  boardGeo.rotateX(Math.PI / 2);
  const board = new THREE.Mesh(boardGeo, new THREE.MeshStandardMaterial({ color: 0x2b1b12, roughness: 0.7 }));
  guitar.add(board);
  const neckGeo = new THREE.ExtrudeGeometry(shape, { depth: 1.5, bevelEnabled: true, bevelSize: 0.35, bevelThickness: 0.5, bevelSegments: 4 });
  neckGeo.rotateX(Math.PI / 2);
  const neck = new THREE.Mesh(neckGeo, new THREE.MeshStandardMaterial({ color: 0x9a6a3c, roughness: 0.6 }));
  neck.position.y = -1.0;
  neck.scale.z = 0.93;
  guitar.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(9, 0.6, 5.6), new THREE.MeshStandardMaterial({ color: 0x2b1b12, roughness: 0.6 }));
  head.position.set(-5, -0.2, 0);
  head.rotation.z = 0.12;
  guitar.add(head);

  const nut = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, halfWidth(0) * 2), new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: 0.4 }));
  nut.position.set(-0.17, 0.2, 0);
  guitar.add(nut);
  const fretMat = new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 0.9, roughness: 0.25 });
  for (let f = 1; f <= NF; f++) {
    const x = fretX(f);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, halfWidth(x) * 2), fretMat);
    fr.position.set(x, 0.07, 0);
    guitar.add(fr);
  }
  const inlayMat = new THREE.MeshStandardMaterial({ color: 0xeee6d6, roughness: 0.3 });
  const inlay = (f, z) => {
    const x = (fretX(f) + fretX(f - 1)) / 2;
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.02, 24), inlayMat);
    d.position.set(x, 0.005, z);
    guitar.add(d);
  };
  [3, 5, 7, 9, 15, 17, 19].forEach((f) => inlay(f, 0));
  inlay(12, -spacing(fretX(12)) * 1.2);
  inlay(12, spacing(fretX(12)) * 1.2);
  // fret numbers along the bass edge
  for (const f of [1, 3, 5, 7, 9, 12, 15]) {
    const x = (fretX(f) + fretX(f - 1)) / 2;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(String(f), '#9aa3b2'), transparent: true, depthWrite: false }));
    sp.scale.set(1.1, 1.1, 1);
    sp.position.set(x, 0.1, halfWidth(x) + 1.0);
    guitar.add(sp);
  }

  // strings with a vertex-shader vibration
  const strings = [];
  for (let s = 1; s <= 6; s++) {
    const a = new THREE.Vector3(-0.17, strY(0) + 0.05, strZ(s, 0));
    const b = new THREE.Vector3(SCALE, strY(SCALE), strZ(s, SCALE));
    const len = a.distanceTo(b);
    const geo = new THREE.CylinderGeometry(STR_R[s], STR_R[s], len, 8, 160, true);
    geo.rotateZ(-Math.PI / 2);
    geo.translate(len / 2, 0, 0);
    const mat = new THREE.MeshStandardMaterial({ color: s >= 4 ? 0xcf9f62 : 0xe4e9ef, metalness: 0.85, roughness: 0.3, emissive: 0x000000 });
    const uni = { uAmp: { value: 0 }, uPhase: { value: 0 }, uStart: { value: 0 }, uLen: { value: len } };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, uni);
      sh.vertexShader = 'uniform float uAmp; uniform float uPhase; uniform float uStart; uniform float uLen;\n' + sh.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float uu = position.x / uLen;
         float seg = clamp((uu - uStart) / max(0.0001, 1.0 - uStart), 0.0, 1.0);
         transformed.y += uAmp * sin(3.14159 * seg) * sin(uPhase + seg * 2.0);`);
    };
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(a);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3().subVectors(b, a).normalize());
    guitar.add(mesh);
    strings[s] = { mesh, mat, uni, len, amp: 0, glow: 0 };
  }

  // fretting hand: see-through skin (palm, thumb, 3-joint fingers) with a coloured fingertip pad,
  // number label and barre bar per finger. The skin draws a depth pre-pass first, so overlapping
  // parts read as one smooth, evenly transparent hand instead of stacked layers.
  const SKIN = 0xf0c4a2;
  const skinMat = new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.5, emissive: SKIN, emissiveIntensity: 0.22, transparent: true, opacity: 0.58, depthWrite: false, depthFunc: THREE.LessEqualDepth });
  const depthMat = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, depthWrite: true });
  const skinParts = [];
  function skinMesh(geo) {
    const m = new THREE.Mesh(geo, skinMat); m.renderOrder = 6;
    const d = new THREE.Mesh(geo, depthMat); d.renderOrder = 5;
    scene.add(d, m);
    const part = { m, d, set(fn) { fn(m); d.position.copy(m.position); d.quaternion.copy(m.quaternion); d.scale.copy(m.scale); } };
    skinParts.push(part);
    return part;
  }
  const UP = new THREE.Vector3(0, 1, 0);
  function segBetween(part, a, b) {
    part.set((m) => {
      const dir = new THREE.Vector3().subVectors(b, a); const len = Math.max(0.01, dir.length());
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(UP, dir.multiplyScalar(1 / len));
      m.scale.set(1, len, 1);
    });
  }
  const ballAt = (part, p) => part.set((m) => m.position.copy(p));
  const RAD = { 1: 0.36, 2: 0.37, 3: 0.35, 4: 0.3 };
  const fingers = {};
  for (let j = 1; j <= 4; j++) {
    const color = new THREE.Color(FINGER_COLORS[j]);
    const tipMat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, emissive: color, emissiveIntensity: 0.15 });
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 16), tipMat);
    tip.scale.set(1, 0.7, 1);
    const r = RAD[j], rr = [r, r * 0.9, r * 0.82, r * 0.74];
    const segs = [0, 1, 2].map((i) => skinMesh(new THREE.CylinderGeometry(rr[i + 1], rr[i], 1, 14, 1, true)));
    const joints = [0, 1, 2, 3].map((i) => skinMesh(new THREE.SphereGeometry(rr[i] * (i === 0 ? 1.1 : 1.0), 16, 12)));
    const bar = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 1, 6, 12), tipMat);
    bar.visible = false;
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(String(j), '#0b0d12', FINGER_COLORS[j]), transparent: true, depthTest: false }));
    label.scale.set(0.85, 0.85, 1);
    label.renderOrder = 10;
    scene.add(tip, bar, label);
    const start = new THREE.Vector3(fretX(j) - 0.5, 2, -1);
    fingers[j] = { tip, segs, joints, bar, label, tipMat, pos: start.clone(), target: start.clone(), barre: null, pressed: 0 };
  }
  // palm: a flattened ellipsoid hanging below the knuckles, plus wrist and a thumb behind the neck
  const palm = skinMesh(new THREE.SphereGeometry(1, 28, 20));
  const wrist = skinMesh(new THREE.CylinderGeometry(0.95, 0.85, 1, 20, 1, true));
  const thumbSegs = [skinMesh(new THREE.CylinderGeometry(0.3, 0.38, 1, 14, 1, true)), skinMesh(new THREE.CylinderGeometry(0.27, 0.3, 1, 14, 1, true))];
  const thumbJoints = [skinMesh(new THREE.SphereGeometry(0.38, 16, 12)), skinMesh(new THREE.SphereGeometry(0.3, 16, 12)), skinMesh(new THREE.SphereGeometry(0.27, 16, 12))];
  const palmPos = new THREE.Vector3(4, -1.6, -halfWidth(4) - 1.3);
  const handX = { v: 4 };
  const bez = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return new THREE.Vector3()
      .addScaledVector(p0, u * u * u).addScaledVector(p1, 3 * u * u * t).addScaledVector(p2, 3 * u * t * t).addScaledVector(p3, t * t * t);
  };
  function poseHand(k) {
    let mx = 0; for (let j = 1; j <= 4; j++) mx += fingers[j].pos.x; mx /= 4;
    handX.v += (mx - handX.v) * Math.min(1, k * 0.6);
    const hx = handX.v, hw = halfWidth(hx);
    const knuckles = {};
    // knuckles sit in an even row but lean towards their own fingertip, so stretches spread the hand
    let kmin = Infinity, kmax = -Infinity;
    for (let j = 1; j <= 4; j++) {
      const x = (hx + (j - 2.5) * 0.85) * 0.5 + fingers[j].pos.x * 0.5;
      knuckles[j] = new THREE.Vector3(x, -0.35 - Math.abs(j - 2.5) * 0.1, -hw - 1.05);
      kmin = Math.min(kmin, x); kmax = Math.max(kmax, x);
    }
    for (let j = 2; j <= 4; j++) knuckles[j].x = Math.max(knuckles[j].x, knuckles[j - 1].x + 0.62);
    kmax = Math.max(kmax, knuckles[4].x);
    // palm: knuckle row on its top edge, hanging down and away from the neck
    const down = new THREE.Vector3(0, -1, -0.6).normalize();
    const kc = new THREE.Vector3((kmin + kmax) / 2, -0.45, -hw - 1.05);
    const pc = kc.clone().addScaledVector(down, 1.25);
    const X = new THREE.Vector3(1, 0, 0), Y = down.clone().negate(), Z = new THREE.Vector3().crossVectors(X, Y);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
    palm.set((m) => { m.position.copy(pc); m.quaternion.copy(q); m.scale.set(Math.max(1.5, (kmax - kmin) / 2 + 0.45), 1.3, 0.8); });
    const wa = pc.clone().addScaledVector(down, 1.05), wb = pc.clone().addScaledVector(down, 3.2);
    segBetween(wrist, wa, wb);
    // thumb: from the base of the palm round the back of the neck, tip near the low-E edge
    const hxm = (kmin + kmax) / 2;
    const t0 = pc.clone().add(new THREE.Vector3(-1.1, 0.35, 0.75));
    const t1 = new THREE.Vector3(hxm - 1.25, -1.9, -hw * 0.6);
    const t2 = new THREE.Vector3(hxm - 1.05, -1.95, hw * 0.35);
    segBetween(thumbSegs[0], t0, t1); segBetween(thumbSegs[1], t1, t2);
    ballAt(thumbJoints[0], t0); ballAt(thumbJoints[1], t1); ballAt(thumbJoints[2], t2);
    // fingers: knuckle -> arch up over the treble edge -> fingertip coming down onto the string
    for (let j = 1; j <= 4; j++) {
      const F = fingers[j], K = knuckles[j], T = F.pos;
      const c1 = K.clone().add(new THREE.Vector3(0, 1.3, 0.35));
      const c2 = T.clone().add(new THREE.Vector3(0, 1.2, -0.5));
      const pts = [K, bez(K, c1, c2, T, 0.45), bez(K, c1, c2, T, 0.78), T.clone()];
      for (let i = 0; i < 3; i++) segBetween(F.segs[i], pts[i], pts[i + 1]);
      for (let i = 0; i < 4; i++) ballAt(F.joints[i], pts[i]);
      // fingertip pad faces down the last bone
      const dir = new THREE.Vector3().subVectors(pts[3], pts[2]).normalize();
      F.tip.quaternion.setFromUnitVectors(UP, dir.negate());
    }
  }

  // "up next" ghost rings
  const ghosts = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 8, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.visible = false;
    scene.add(m);
    ghosts.push(m);
  }
  // picking-hand letters above each string near the soundhole
  const pickSprites = {};
  const pickTex = {};
  for (const l of ['p', 'i', 'm', 'a']) pickTex[l] = labelTexture(l, '#0b0d12', { p: '#ffd166', i: '#7ad7ff', m: '#b39dff', a: '#ff9b85' }[l]);
  for (let s = 1; s <= 6; s++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pickTex.p, transparent: true, depthTest: false, opacity: 0 }));
    sp.scale.set(1.0, 1.0, 1);
    sp.position.set(53.5, strY(53.5) + 1.2, strZ(s, 53.5));
    sp.renderOrder = 11;
    scene.add(sp);
    pickSprites[s] = { sp, life: 0 };
  }

  // camera / controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.1;
  controls.maxDistance = 80;
  controls.minDistance = 5;
  let view = 'player';
  let follow = true;
  let camX = 12;
  const offsets = { player: new THREE.Vector3(0, 21, 9.5), facing: new THREE.Vector3(0, 27, 0.01), close: new THREE.Vector3(0, 11, 7.5) };
  function placeCamera() {
    const off = offsets[view];
    camera.up.set(0, 1, 0);
    if (view === 'facing') camera.up.set(0, 0, 1);
    if (state.controls) state.controls.dispose();
    const c2 = new THREE.OrbitControls(camera, renderer.domElement);
    Object.assign(c2, { enableDamping: true, dampingFactor: 0.1, maxDistance: 80, minDistance: 5 });
    c2.addEventListener('start', () => { follow = false; });
    state.controls = c2;
    camera.position.set(camX + off.x, off.y, off.z);
    c2.target.set(camX, 0, view === 'facing' ? 0 : 0.6);
    c2.update();
  }
  const state = { controls };
  controls.dispose();

  let arr = null;
  let lastGroup = -1;
  let lastTime = performance.now();
  let lastBeat = 0;

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px';
    renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h;
    camera.fov = w / h < 1.2 ? 52 : 38;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();
  placeCamera();

  function groupIndexAt(beat) {
    if (!arr) return -1;
    let lo = 0, hi = arr.groups.length - 1, ans = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (arr.groups[mid].t <= beat + 1e-6) { ans = mid; lo = mid + 1; } else hi = mid - 1; }
    return ans;
  }
  let capo = 0;
  const capoMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1, 6, 12), new THREE.MeshStandardMaterial({ color: 0x23252b, roughness: 0.4, metalness: 0.3 }));
  capoMesh.visible = false;
  scene.add(capoMesh);
  const pressPoint = (s, f0) => {
    const f = f0 > 0 ? f0 + capo : 0;
    const x = f > 0 ? fretX(f) - 0.32 * (fretX(f) - fretX(f - 1)) : capo ? fretX(capo) : 0;
    return new THREE.Vector3(x, strY(x) + 0.32, strZ(s, x));
  };

  function setTargets(gi) {
    const g = arr && arr.groups[gi];
    const base = g ? Math.max(1, g.base) : 1;
    for (let j = 1; j <= 4; j++) {
      const F = fingers[j];
      const entries = g ? g.hand.filter((h) => h.finger === j) : [];
      if (entries.length) {
        const f = entries[0].f;
        const ss = entries.filter((e) => e.f === f).map((e) => e.s);
        const smin = Math.min(...ss), smax = Math.max(...ss);
        F.target.copy(pressPoint(smin === smax ? smin : (smin + smax) / 2, f));
        if (smin !== smax) {
          const x = F.target.x;
          F.barre = { a: new THREE.Vector3(x, strY(x) + 0.3, strZ(smin, x) - 0.3), b: new THREE.Vector3(x, strY(x) + 0.3, strZ(smax, x) + 0.3) };
          F.target.y += 0.05;
        } else F.barre = null;
        F.pressed = 1;
        F.playing = entries.some((e) => e.play);
      } else {
        const f = Math.min(19, base + capo + j - 1);
        const x = fretX(f) - 0.4 * (fretX(f) - fretX(f - 1));
        F.target.set(x, strY(x) + 1.6, strZ(2.2, x));
        F.barre = null;
        F.pressed = 0;
        F.playing = false;
      }
    }
    const bx = fretX(Math.min(18, base + capo + 1.2));
    palmPos.set(bx, -2.0, -halfWidth(bx) - 1.6);
    // ghosts for the next group
    ghosts.forEach((m) => (m.visible = false));
    const nx = arr && arr.groups[gi + 1];
    if (nx && (!g || nx.t - g.t <= 2.01)) {
      let k = 0;
      for (const h of nx.hand) {
        if (!h.play || k >= ghosts.length) continue;
        const p = pressPoint(h.s, h.f);
        ghosts[k].position.set(p.x, strY(p.x) + 0.08, p.z);
        ghosts[k].material.color.set(FINGER_COLORS[h.finger]);
        ghosts[k].visible = true;
        k++;
      }
    }
  }

  function pluckGroup(g) {
    for (const n of g.notes) {
      const S = strings[n.s];
      S.amp = n.role === 'melody' ? 0.16 : 0.11;
      S.uni.uStart.value = n.f + capo > 0 ? fretX(n.f + capo) / SCALE : 0;
      S.glow = 1;
      const P = pickSprites[n.s];
      P.sp.material.map = pickTex[n.pluck] || pickTex.p;
      P.sp.material.needsUpdate = true;
      P.life = 1;
    }
  }

  const api = {
    setArrangement(a) {
      arr = a;
      lastGroup = -1;
      capo = a.capo || 0;
      if (capo) {
        const x = fretX(capo) - 0.35 * (fretX(capo) - fretX(capo - 1));
        const hw = halfWidth(x) + 0.4;
        capsuleBetween(capoMesh, new THREE.Vector3(x, strY(x) + 0.35, -hw), new THREE.Vector3(x, strY(x) + 0.35, hw));
        capoMesh.visible = true;
      } else capoMesh.visible = false;
      follow = true;
      setTargets(0);
      for (let j = 1; j <= 4; j++) fingers[j].pos.copy(fingers[j].target);
    },
    setView(v) { view = v; follow = true; placeCamera(); },
    get view() { return view; },
    update(beat, playing) {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (arr) {
        const gi = groupIndexAt(beat + (playing ? 0.04 : 0));
        if (gi !== lastGroup) {
          setTargets(Math.max(0, gi));
          if (playing && gi >= 0 && (gi === lastGroup + 1 || beat > lastBeat)) pluckGroup(arr.groups[gi]);
          lastGroup = gi;
        }
        lastBeat = beat;
        if (follow) {
          const g = arr.groups[Math.max(0, gi)];
          const want = Math.min(34, Math.max(11, fretX(Math.max(1, (g ? g.base : 1) + capo)) + (view === 'close' ? 4 : 9)));
          camX += (want - camX) * Math.min(1, dt * 1.5);
          const c = state.controls;
          const dx = camX - c.target.x;
          c.target.x += dx;
          camera.position.x += dx;
        }
      }
      const k = Math.min(1, dt * 16);
      for (let j = 1; j <= 4; j++) {
        const F = fingers[j];
        F.pos.lerp(F.target, k);
        F.tip.position.copy(F.pos);
        F.label.position.set(F.pos.x, F.pos.y + 0.85, F.pos.z);
        if (F.barre) {
          F.bar.visible = true;
          capsuleBetween(F.bar, F.barre.a, F.barre.b);
        } else F.bar.visible = false;
        F.tipMat.emissiveIntensity = F.pressed ? (F.playing ? 0.55 : 0.3) : 0.05;
        F.tip.scale.set(F.pressed ? 1 : 0.8, F.pressed ? 0.7 : 0.56, F.pressed ? 1 : 0.8);
      }
      poseHand(k);
      for (let s = 1; s <= 6; s++) {
        const S = strings[s];
        S.amp *= Math.exp(-dt * 2.4);
        S.glow *= Math.exp(-dt * 3);
        S.uni.uAmp.value = S.amp;
        S.uni.uPhase.value += dt * 2 * Math.PI * (19 + s * 1.3);
        S.mat.emissive.setRGB(S.glow * 0.55, S.glow * 0.42, S.glow * 0.1);
        const P = pickSprites[s];
        P.life = Math.max(0, P.life - dt * 2.2);
        P.sp.material.opacity = P.life;
        P.sp.position.y = strY(53.5) + 1.0 + (1 - P.life) * 0.8;
      }
      state.controls.update();
      renderer.render(scene, camera);
    },
    resize,
  };
  return api;
}
