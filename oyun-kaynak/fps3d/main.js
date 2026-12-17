/* Büyük Yemin · 3D cephe (Savaşa gir) — Three.js sahne, animasyonlu askerler, prosedürel araçlar.
   Ana oyundaki v58fps.js arayüzü, mermi/şarjör ve aşama mantığını yönetir; bu modül sahneyi,
   düşman yapay zekâsını, isabet testini ve efektleri yönetir. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const V3 = THREE.Vector3;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- procedural effect textures ---------- */
function radialTex(stops, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function smokeTex() {
  const s = 128, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
  for (let i = 0; i < 30; i++) { const r = rnd(10, 34), px = rnd(30, 98), py = rnd(30, 98); const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); }
  const t = new THREE.CanvasTexture(c); return t;
}

/* ---------- arena presets (environment) ---------- */
const DAY = { fog: 0xc29a78, fogN: 22, fogF: 130, hemiS: 0xffe0bf, hemiG: 0x4b3a2a, hemiI: 1.15, sun: 0xffc48a, sunI: 2.7, sunPos: [-30, 22, -40], ground: 'tx_dirt', gRep: 26, pano: 'fps_kara1', exp: 1.05 };
const NIGHT = { fog: 0x161d2b, fogN: 10, fogF: 70, hemiS: 0x7088c0, hemiG: 0x121620, hemiI: .55, sun: 0x9fb4ff, sunI: .85, sunPos: [20, 40, -30], ground: 'tx_grass', gRep: 30, pano: 'fps_gece', exp: 1.35, night: 1 };
const ENV = {
  sehir: { ...DAY },
  kontrol: { ...DAY, pano: 'fps_kara2', fog: 0xa9a6a0, sun: 0xfff0dc, sunI: 2.3 },
  yerleske: { ...DAY, pano: 'fps_kara3', fog: 0x9e8f80 },
  hvt: { ...NIGHT, ground: 'tx_dirt' },
  orman: { ...NIGHT },
  karakol: { ...NIGHT },
  kopru: { ...NIGHT },
  radar: { ...NIGHT, ground: 'tx_concrete', gRep: 40 },
  dag: { ...DAY, pano: 'fps_dag', ground: 'tx_rock', gRep: 30, fog: 0xb9c2c9, hemiS: 0xe8f0ff, sun: 0xfff2dc, sunI: 2.5, sunPos: [30, 35, -40] },
  konvoy: { ...DAY, pano: 'fps_dag', ground: 'tx_rock', gRep: 30, fog: 0xb9c2c9, hemiS: 0xe8f0ff, sun: 0xfff2dc, sunI: 2.5, sunPos: [30, 35, -40] },
  tunel: { fog: 0x0c0a08, fogN: 4, fogF: 42, hemiS: 0x7a6a58, hemiG: 0x0d0b09, hemiI: .3, sun: 0x000000, sunI: 0, sunPos: [0, 30, 0], ground: 'tx_rock', gRep: 40, pano: null, exp: 1.4, night: 1, under: 1 },
  sahil: { fog: 0xb4c0c8, fogN: 20, fogF: 140, hemiS: 0xdfe9f2, hemiG: 0x5a5448, hemiI: 1.25, sun: 0xfff1dc, sunI: 2.2, sunPos: [25, 30, -40], ground: 'tx_sand', gRep: 30, pano: 'fps_deniz1', exp: 1.05 },
  liman: { fog: 0x9da3a6, fogN: 18, fogF: 120, hemiS: 0xd5dde6, hemiG: 0x4a4a48, hemiI: 1.15, sun: 0xffe6c8, sunI: 2.1, sunPos: [-25, 28, -40], ground: 'tx_concrete', gRep: 34, pano: 'fps_deniz2', exp: 1.05 },
  gemi: { fog: 0x6b6f78, fogN: 25, fogF: 160, hemiS: 0xc8d0e0, hemiG: 0x2a2c30, hemiI: 1.0, sun: 0xffc090, sunI: 1.9, sunPos: [-40, 18, -50], ground: null, gRep: 1, pano: 'fps_acikdeniz', exp: 1.1 },
  hava_us: { fog: 0xd8bf95, fogN: 60, fogF: 260, hemiS: 0xfff0d8, hemiG: 0x8a6c48, hemiI: 1.3, sun: 0xffe2b0, sunI: 2.8, sunPos: [-40, 60, -20], ground: 'tx_sand', gRep: 40, pano: null, exp: 1.05, air: 1 },
  hava_cephe: { fog: 0x8f8a82, fogN: 50, fogF: 220, hemiS: 0xd8d4cc, hemiG: 0x3a3228, hemiI: 1.15, sun: 0xfff0dc, sunI: 2.0, sunPos: [-40, 60, -20], ground: 'tx_mud', gRep: 40, pano: null, exp: 1.05, air: 1 },
  havaalani: { fog: 0xd8bf95, fogN: 40, fogF: 220, hemiS: 0xfff0d8, hemiG: 0x8a6c48, hemiI: 1.3, sun: 0xffe2b0, sunI: 2.8, sunPos: [-40, 60, -20], ground: 'tx_sand', gRep: 40, pano: 'fps_hava3', exp: 1.05 },
  cephe: { fog: 0x8a8782, fogN: 18, fogF: 120, hemiS: 0xd0ccc4, hemiG: 0x3a3228, hemiI: 1.1, sun: 0xf2e6d4, sunI: 1.7, sunPos: [-30, 30, -40], ground: 'tx_mud', gRep: 30, pano: 'fps_cephe', exp: 1.08 }
};

export function create(opts) {
  const { canvas, base, model, kind, tier, onReady, onError } = opts;
  const arena = ENV[opts.arena] ? opts.arena : (kind === 'hava' ? 'hava_us' : kind === 'deniz' ? 'sahil' : 'sehir');
  const P = ENV[arena]; const AIR = !!P.air; const NIGHTM = !!P.night;
  P.tint = NIGHTM ? 0x8f8c84 : 0x9c8a70;
  const LOW = !!opts.low;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !LOW, powerPreference: 'high-performance' });
  } catch (e) { onError && onError(e); return null; }
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  renderer.setPixelRatio(LOW ? Math.min(1, DPR) : (DPR > 1.5 ? 1.5 : DPR));
  renderer.shadowMap.enabled = !P.under && !LOW; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = P.exp || 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(P.fog, P.fogN, P.fogF);
  scene.background = new THREE.Color(P.fog);
  const cam = new THREE.PerspectiveCamera(52, 2, 0.08, 600);
  scene.add(cam);

  const tl = new THREE.TextureLoader();
  const T = {};
  const tex = (n, rep, srgb = true) => {
    const k = n + '|' + (rep || 1);
    if (T[k]) return T[k];
    const t = tl.load(base + n + '.webp'); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); }
    T[k] = t; return t;
  };
  const mat = (n, rep, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: tex(n, rep), roughness: 0.95, metalness: 0 }, extra));
  const texR = (n, rx, ry) => { const t = tex(n).clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  const matR = (n, rx, ry, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: texR(n, rx, ry), roughness: .95, metalness: 0 }, extra));

  /* lights */
  scene.add(new THREE.HemisphereLight(P.hemiS, P.hemiG, P.hemiI));
  const sun = new THREE.DirectionalLight(P.sun, P.sunI);
  sun.castShadow = !P.under && !LOW; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 });
  scene.add(sun); scene.add(sun.target);
  let flL = null, flI = 0;
  if (NIGHTM) { const fl = flL = new THREE.SpotLight(0xfff1d6, P.under ? 26 : 40, P.under ? 34 : 46, .42, .55, 1.2); fl.position.set(.25, -.15, 0); cam.add(fl); fl.target.position.set(0, -.3, -10); cam.add(fl.target); flI = fl.intensity; }

  /* backdrop: the Gemini panorama's sky/skyline on a far cylinder */
  const backdrop = new THREE.Mesh(new THREE.CylinderGeometry(320, 320, 220, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false }));
  if (P.pano) { const panoT = tex(P.pano); panoT.wrapS = THREE.ClampToEdgeWrapping; panoT.repeat.set(1, .6); panoT.offset.set(0, .4); backdrop.material.map = panoT; if (NIGHTM) backdrop.material.color = new THREE.Color(0x8a96b0); backdrop.position.y = 70; backdrop.renderOrder = -1; scene.add(backdrop); }

  /* ground */
  if (P.ground) { const gnd = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat(P.ground, P.gRep * 4)); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; scene.add(gnd); }

  const world = new THREE.Group(); scene.add(world);
  const box = (w, h, d, m, x, y, z, ry = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.rotation.y = ry; b.castShadow = b.receiveShadow = true; world.add(b); return b; };
  const sandM = mat('tx_sandbag', 1); sandM.map.wrapS = sandM.map.wrapT = THREE.RepeatWrapping;
  const sandbagWall = (x, z, len, ry = 0, h = 1.0) => {
    const m = sandM.clone(); m.map = sandM.map.clone(); m.map.needsUpdate = true; m.map.repeat.set(len / 1.6, h / 0.8);
    const g = new THREE.BoxGeometry(len, h, 0.7); const b = new THREE.Mesh(g, m); b.position.set(x, h / 2, z); b.rotation.y = ry; b.castShadow = b.receiveShadow = true; world.add(b); return b;
  };
  const concM = mat('tx_concrete', 1);
  const rubble = (x, z, s = 1) => { for (let i = 0; i < 5; i++) { const b = box(rnd(.3, 1) * s, rnd(.2, .6) * s, rnd(.3, 1) * s, concM, x + rnd(-1.2, 1.2) * s, .15 * s, z + rnd(-1, 1) * s, rnd(0, 3)); b.rotation.x = rnd(-.3, .3); } };
  const wallMs = [mat('tx_wall'), mat('tx_wall2')];
  const building = (x, z, w, h, d, side) => {
    const ms = wallMs[Math.floor(Math.random() * 2)];
    const front = ms.clone(); front.map = ms.map.clone(); front.map.needsUpdate = true; front.map.wrapS = THREE.RepeatWrapping; front.map.repeat.set(Math.max(1, Math.round(d / h)), 1);
    const plain = new THREE.MeshStandardMaterial({ color: 0x8f8170, roughness: 1 });
    const mats = side > 0 ? [front, plain, plain, plain, plain, plain] : side < 0 ? [plain, front, plain, plain, plain, plain] : [plain, plain, plain, plain, front, plain];
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; world.add(b); return b;
  };
  const hedgehog = (x, z) => { const m = new THREE.MeshStandardMaterial({ color: 0x6b645a, roughness: .8, metalness: .2 }); const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const bm = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.9, .18), m); bm.rotation.set(i === 0 ? .9 : 0, 0, i === 1 ? .9 : (i === 2 ? -.9 : 0)); if (i === 2) bm.rotation.x = -.9; bm.castShadow = true; g.add(bm); } g.position.set(x, .7, z); g.rotation.y = rnd(0, 3); world.add(g); };
  const bunker = (x, z, w = 6) => { const b = box(w, 2.2, 4, concM, x, 1.1, z); box(w * .6, .35, .3, new THREE.MeshStandardMaterial({ color: 0x111111 }), x, 1.55, z + 2.02); return b; };
  const metalM = mat('tx_metal', 1);
  const hangar = (x, z, r = 9, len = 22) => { const m = metalM.clone(); m.map = metalM.map.clone(); m.map.needsUpdate = true; m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set(6, 3); const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, false, 0, Math.PI), m); g.rotation.z = Math.PI / 2; g.rotation.y = Math.PI / 2; g.position.set(x, 0, z); g.castShadow = g.receiveShadow = true; world.add(g); };
  const rockM = mat('tx_rock', 1, { flatShading: true });
  const rock = (x, z, s = 1) => { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockM); r.position.set(x, s * .45, z); r.scale.set(rnd(.9, 1.5), rnd(.6, 1), rnd(.9, 1.3)); r.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); r.castShadow = r.receiveShadow = true; world.add(r); return r; };
  const hill = (x, z, r, h, n = 'tx_rock') => { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(n, 4, { flatShading: n === 'tx_rock' })); d.scale.y = h / r; d.position.set(x, 0, z); d.receiveShadow = true; d.castShadow = true; world.add(d); };
  const treeTex = tex('tree_pine'), bushTex = tex('tree_bush');
  const tree = (x, z, h = rnd(7, 12)) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: treeTex, color: NIGHTM ? 0x4a5670 : 0xd8d8d0, fog: true })); s.scale.set(h * .5, h, 1); s.position.set(x, h / 2 - .1, z); world.add(s); };
  const bush = (x, z, h = rnd(1, 1.8)) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bushTex, color: NIGHTM ? 0x4a5670 : 0xd0d0c8, fog: true })); s.scale.set(h * 1.4, h, 1); s.position.set(x, h / 2 - .05, z); world.add(s); };
  const plankM = mat('tx_plank', 1);
  const wreckM = matR('tx_metal', 2, 1, { color: 0xe0b896 }), wreckM2 = matR('tx_metal', 1, 1, { color: 0xb09080 }), tyreM = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 1 }), glassM = new THREE.MeshStandardMaterial({ color: 0x1c2228, roughness: .4, metalness: .3 });
  const wreck = (x, y, z, ry) => { const g = new THREE.Group(); const add = (m) => { m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    add(new THREE.Mesh(new THREE.BoxGeometry(1.9, .62, 4.2), wreckM)).position.y = .55;
    const cab = add(new THREE.Mesh(new THREE.BoxGeometry(1.7, .55, 2.1), wreckM2)); cab.position.set(0, 1.12, -.2); cab.rotation.z = rnd(-.06, .06);
    [-1, 1].forEach(sx => { const w = add(new THREE.Mesh(new THREE.BoxGeometry(.02, .38, 1.7), glassM)); w.position.set(sx * .86, 1.14, -.2); });
    [[-.9, 1.35], [.9, 1.35], [-.9, -1.35], [.9, -1.35]].forEach(([wx, wz]) => { const t = add(new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .28, 12), tyreM)); t.rotation.z = Math.PI / 2; t.position.set(wx, .3, wz); });
    g.position.set(x, 0, z); g.rotation.y = ry; g.rotation.z = rnd(-.04, .04); world.add(g); return g; };
  const crate = (x, z, s = 1.1) => box(s, s, s, plankM, x, s / 2, z, rnd(-.3, .3));
  const water = (w, d, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: texR('tx_water', w / 20, d / 20), roughness: .3, metalness: .1, color: NIGHTM ? 0x56607a : 0xffffff })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); world.add(m); (world.userData.waters = world.userData.waters || []).push(m); return m; };
  const wire = (x, z, len) => { const m = new THREE.MeshStandardMaterial({ color: 0x3a3632, metalness: .6, roughness: .5 }); for (let i = 0; i < len; i += .9) { const c = new THREE.Mesh(new THREE.TorusGeometry(.35, .015, 4, 10), m); c.position.set(x - len / 2 + i, .35, z); c.rotation.y = Math.PI / 2 + rnd(-.3, .3); world.add(c); } };
  const lamp = (x, y, z, col = 0xffb060, I = 10, d = 16) => { const l = new THREE.Object3D(); if (!LOW) { const pl = new THREE.PointLight(col, I, d, 1.6); l.add(pl); } l.position.set(x, y, z); world.add(l); const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: col })); b.position.copy(l.position); world.add(b); };
  const containerM = ['#b4cdf0', '#f0906a', '#b0cc8c', '#f2d27a'].map(c => matR('tx_container', 2, 1, { color: c, emissive: c, emissiveIntensity: .06 }));
  const container = (x, z, ry = 0, y = 0) => box(2.5, 2.6, 6.1, containerM[Math.floor(Math.random() * 4)], x, y + 1.3, z, ry);
  const smokeCol = (x, z) => { world.userData.smokes = world.userData.smokes || []; world.userData.smokes.push({ x, z, t: Math.random() }); };

  /* ---------- arena layouts: three stages each, player cover at pz-1.3 ---------- */
  const stages = [];
  const coverAt = (pz, type = 'sand') => type === 'sand' ? sandbagWall(0, pz - 1.3, 3.2) : type === 'conc' ? box(3.4, 1.0, .6, concM, 0, .5, pz - 1.3) : type === 'plank' ? box(3.6, 1.0, .25, plankM, 0, .5, pz - 1.3) : type === 'rock' ? (() => { const r = box(3.0, 1.0, 1.0, rockM, 0, .5, pz - 1.4); return r; })() : type === 'crate' ? (box(1.2, 1.0, 1.0, plankM, -.7, .5, pz - 1.3), box(1.2, 1.0, 1.0, plankM, .7, .5, pz - 1.3)) : type === 'metal' ? box(4, 1.0, .4, matR('tx_metal', 2, 1, { color: 0xb8bcbc }), 0, .5, pz - 1.3) : null;
  const spotCover = (x, z, kindC) => { const side = Math.random() < .5 ? -1 : 1; const cx = x + side * 1.0;
    if (kindC === 'rock') rock(cx, z + .9, rnd(.7, .95)); else if (kindC === 'crate') { crate(cx, z + .9); if (Math.random() < .5) crate(cx + side * .9, z + .9, .9); } else if (kindC === 'conc') box(rnd(1.4, 2.0), 1.0, .9, concM, cx, .5, z + .9, rnd(-.2, .2)); else if (kindC === 'cont') container(cx + side * 1.6, z - 2.2, 0); else if (kindC === 'log') { const l = new THREE.Mesh(new THREE.CylinderGeometry(.3, .32, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 1 })); l.rotation.z = Math.PI / 2; l.position.set(cx, .3, z + .9); l.castShadow = true; world.add(l); box(.5, .5, .5, rockM, cx + .8, .25, z + .9); } else sandbagWall(cx, z + .9, rnd(1.6, 2.2), rnd(-.2, .2), .95); };
  const lane = (segs, n, xr, d0, d1, coverKinds, vS, extra) => segs.forEach((pz, si) => { const spots = []; for (let i = 0; i < n; i++) { const x = rnd(-xr, xr), z = pz - rnd(d0, d1); spotCover(x, z, coverKinds[Math.floor(Math.random() * coverKinds.length)]); spots.push({ x, z }); } stages.push({ pz, spots, vSpots: vS(pz) }); extra && extra(pz, si); });
  const A = arena;
  if (A === 'sehir' || A === 'kontrol' || A === 'yerleske' || A === 'hvt') {
    for (let z = 10; z > -150; z -= 16) { building(-11, z - 8, 8, rnd(7, 11), 15, 1); building(11, z - 8, 8, rnd(7, 11), 15, -1); }
    for (let i = 0; i < 4; i++) wreck(rnd(-5, 5), 0, -rnd(10, 120), rnd(-.4, .4));
    lane([0, -38, -76], 6, 4.5, 7, 15, A === 'kontrol' ? ['conc', 'conc', 'sand'] : ['conc', 'sand', 'crate'], pz => [{ x: -3.5, z: pz - 19 }, { x: 3.5, z: pz - 21 }], (pz, si) => { coverAt(pz, A === 'kontrol' ? 'conc' : 'sand'); for (let i = 0; i < 3; i++) rubble(rnd(-5, 5), pz - rnd(4, 20), .8);
      if (A === 'kontrol' && si === 0) { box(2.2, 2.6, 2.2, concM, -6, 1.3, pz - 6); for (let k = 0; k < 4; k++) box(1.8, .9, .6, concM, -3 + k * 2.2, .45, pz - 9 - (k % 2) * 2); }
      if (A === 'hvt' || A === 'yerleske') { lamp(rnd(-6, 6), 4.5, pz - rnd(10, 25), A === 'hvt' ? 0xffb060 : 0xffe0b0, A === 'hvt' ? 12 : 0, 18); } });
    if (A === 'yerleske') { box(30, 4, .8, concM, 0, 2, -104); box(5, 3.4, .9, metalM, 0, 1.7, -103.9); building(0, -122, 26, 14, 18, 0); }
  } else if (A === 'orman' || A === 'karakol' || A === 'radar' || A === 'kopru') {
    for (let i = 0; i < 90; i++) { const x = (Math.random() < .5 ? -1 : 1) * rnd(A === 'radar' ? 14 : 7, 45), z = -rnd(-10, 150); tree(x, z); if (Math.random() < .4) bush(x + rnd(-2, 2), z + rnd(-2, 2)); }
    for (let i = 0; i < 18; i++) bush(rnd(-6, 6), -rnd(6, 140));
    if (A === 'kopru') {
      water(90, 46, 0, -1.4, -37); // river
      const deckM = matR('tx_concrete', 2, 12); box(8, .8, 52, deckM, 0, -.4, -37); [-4, 4].forEach(x => box(.3, 1.0, 52, concM, x, .5, -37));
      for (let z = -15; z > -60; z -= 12) box(1.6, 4, 1.6, concM, -3, -2.4, z), box(1.6, 4, 1.6, concM, 3, -2.4, z);
      lane([0, -30, -64], 6, 3.2, 7, 15, ['sand', 'conc', 'crate'], pz => [{ x: -1.8, z: pz - 18 }, { x: 1.8, z: pz - 20 }], (pz, si) => { coverAt(pz, si === 1 ? 'conc' : 'sand'); });
      wreck(1.5, 0, -24, .3);
    } else if (A === 'karakol') {
      // our outpost: sandbag ring around the player, watchtower behind; enemies come out of the forest
      [[0, -1.3, 0], [-3.4, 0, Math.PI / 2], [3.4, 0, Math.PI / 2]].forEach(([x, z, r]) => sandbagWall(x, z, 3.4, r));
      box(3, .3, 3, plankM, -5, 5.2, 4); [[-6.3, 2.7], [-3.7, 2.7], [-6.3, 5.3], [-3.7, 5.3]].forEach(([x, z]) => box(.2, 5.2, .2, plankM, x, 2.6, z)); lamp(-5, 6, 4, 0xfff0c0, 14, 22);
      lane([0, -22, -44], 7, 7, 10, 22, ['log', 'rock', 'sand'], pz => [{ x: -5, z: pz - 22 }, { x: 5, z: pz - 22 }], (pz, si) => { if (si) coverAt(pz, 'sand'); });
    } else if (A === 'radar') {
      for (let z = -8; z > -150; z -= 4) { box(.08, 2.4, .08, metalM, -12, 1.2, z); box(.08, 2.4, .08, metalM, 12, 1.2, z); }
      lane([0, -34, -68], 6, 6, 7, 16, ['crate', 'conc', 'sand'], pz => [{ x: -5, z: pz - 20 }, { x: 5, z: pz - 22 }], (pz, si) => { coverAt(pz, si ? 'conc' : 'sand'); box(8, 4, 6, concM, rnd(-9, -7), 2, pz - 26); lamp(rnd(-6, 6), 4, pz - 14, 0xffd090, 10, 18); });
      const dish = new THREE.Group(); dish.position.set(0, 0, -112); world.add(dish); box(1.2, 12, 1.2, metalM, 0, 6, -112); const cap = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 3), new THREE.MeshStandardMaterial({ color: 0xc8c8c0, metalness: .5, roughness: .4, side: THREE.DoubleSide })); cap.rotation.x = -Math.PI / 2.4; cap.position.y = 12.5; dish.add(cap); world.userData.dish = dish; lamp(0, 13, -110, 0xff3020, 8, 20);
    } else {
      lane([0, -32, -64], 6, 5.5, 7, 16, ['log', 'rock', 'sand'], pz => [{ x: -4, z: pz - 20 }, { x: 4, z: pz - 22 }], (pz, si) => { coverAt(pz, si === 1 ? 'rock' : 'sand'); });
    }
  } else if (A === 'dag' || A === 'konvoy') {
    for (let z = 20; z > -170; z -= 22) { hill(-rnd(20, 28), z, rnd(14, 20), rnd(8, 16)); hill(rnd(20, 28), z - 10, rnd(14, 20), rnd(8, 16)); }
    for (let i = 0; i < 50; i++) tree((Math.random() < .5 ? -1 : 1) * rnd(10, 40), -rnd(-10, 160), rnd(6, 10));
    for (let i = 0; i < 30; i++) rock((Math.random() < .5 ? -1 : 1) * rnd(5, 12), -rnd(0, 150), rnd(.6, 1.8));
    if (A === 'konvoy') { const rd = new THREE.Mesh(new THREE.PlaneGeometry(7, 400), matR('tx_dirt', 1, 50)); rd.rotation.x = -Math.PI / 2; rd.position.set(0, .02, -100); rd.receiveShadow = true; world.add(rd); }
    lane([0, -34, -68], 6, 5, 7, 16, A === 'konvoy' ? ['rock', 'sand', 'crate'] : ['rock', 'rock', 'log'], pz => [{ x: -3.5, z: pz - 20 }, { x: 3.5, z: pz - 22 }], (pz, si) => { if (A === 'konvoy') { const t = new THREE.Group(); world.add(t); box(2.3, 2.4, 6, mat('tx_camo', 1, { color: 0x6a6450 }), 0, 1.4, pz - 2.6); coverAt(pz, 'metal'); smokeCol(1.2, pz - 3); } else coverAt(pz, 'rock'); });
  } else if (A === 'tunel') {
    const wallM = matR('tx_rock', 8, 2);
    box(.8, 4, 200, wallM, -3.2, 2, -90); box(.8, 4, 200, wallM, 3.2, 2, -90); box(7.2, .6, 200, matR('tx_rock', 3, 40), 0, 3.6, -90);
    for (let z = -6; z > -150; z -= 9) { lamp(rnd(-2, 2), 3.1, z, 0xffa850, 9, 13); box(.15, 3.3, .15, plankM, -2.6, 1.65, z + 2); box(.15, 3.3, .15, plankM, 2.6, 1.65, z + 2); box(5.4, .2, .25, plankM, 0, 3.3, z + 2); }
    lane([0, -30, -60], 5, 1.6, 7, 15, ['crate', 'rock', 'crate'], pz => [{ x: 0, z: pz - 18 }, { x: 0, z: pz - 20 }], (pz, si) => { coverAt(pz, 'crate'); });
  } else if (A === 'sahil') {
    water(600, 300, 0, .05, 160);
    lane([0, -36, -72], 6, 6, 7, 15, ['sand', 'sand', 'conc'], pz => [{ x: -6, z: pz - 21 }, { x: 6, z: pz - 21 }], (pz, si) => {
      if (si === 0) { for (let i = 0; i < 9; i++) hedgehog(rnd(-14, 14), pz - rnd(4, 26)); coverAt(pz, 'metal'); for (let i = 0; i < 3; i++) bunker(rnd(-6, 6), pz - rnd(14, 18), 5); } else coverAt(pz, 'sand');
      if (si === 2) box(16, 9, 10, concM, 0, 4.5, pz - 42); });
    for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(rnd(6, 12), 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('tx_sand', 3)); d.scale.y = rnd(.25, .45); d.position.set(rnd(-60, 60), 0, -rnd(30, 140)); if (Math.abs(d.position.x) < 14 && d.position.z > -100) d.position.x += 26 * Math.sign(d.position.x || 1); d.receiveShadow = true; world.add(d); }
  } else if (A === 'liman') {
    water(200, 400, -110, .03, -60); water(200, 400, 110, .03, -60);
    for (let z = 0; z > -150; z -= 14) { container(-12, z - 6, 0); if (Math.random() < .7) container(-12, z - 6, 0, 2.6); container(12, z - 9, 0); if (Math.random() < .6) container(12, z - 9, 0, 2.6); }
    [[-16, -40], [16, -90]].forEach(([x, z]) => { box(1, 26, 1, matR('tx_metal', 1, 4, { color: 0xc89a3a }), x, 13, z); box(1, 1, 24, matR('tx_metal', 4, 1, { color: 0xc89a3a }), x + (x < 0 ? 6 : -6), 26, z); });
    lane([0, -36, -72], 6, 6, 7, 15, ['cont', 'crate', 'conc'], pz => [{ x: -4, z: pz - 20 }, { x: 4, z: pz - 22 }], (pz, si) => { coverAt(pz, si === 1 ? 'crate' : 'conc'); if (si === 2) box(24, 10, 14, matR('tx_metal', 6, 3, { color: 0x9aa0a8 }), 0, 5, pz - 34); });
  } else if (A === 'gemi') {
    water(1200, 1200, 0, -3.2, -100);
    const deckM = matR('tx_deck', 3, 14); box(18, .6, 120, deckM, 0, -.3, -55); [-9.2, 9.2].forEach(x => { box(.4, 3.2, 120, matR('tx_hull', 10, 1), x, -1.6, -55); box(.08, 1.0, 120, metalM, x * .98, .5, -55); });
    box(14, 9, 10, matR('tx_metal', 4, 3, { color: 0xe6e6e0 }), 0, 4.5, -118); for (let i = 0; i < 5; i++) box(1.6, .7, .1, new THREE.MeshStandardMaterial({ color: 0x182030, roughness: .2, metalness: .6 }), -5 + i * 2.5, 7, -112.9);
    lane([0, -32, -64], 6, 5.5, 7, 15, ['crate', 'crate', 'conc'], pz => [{ x: -14, z: pz - 22 }, { x: 14, z: pz - 22 }], (pz, si) => { coverAt(pz, si === 0 ? 'metal' : 'crate'); });
  } else if (A === 'cephe') {
    for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(rnd(1.2, 3), 14), new THREE.MeshStandardMaterial({ color: 0x2c241c, roughness: 1 })); c.rotation.x = -Math.PI / 2; c.position.set(rnd(-30, 30), .02, -rnd(4, 140)); world.add(c); }
    for (let i = 0; i < 6; i++) smokeCol(rnd(-60, 60), -rnd(60, 160));
    lane([0, -30, -60], 6, 7, 9, 17, ['sand', 'plank', 'sand'].map(k => k === 'plank' ? 'crate' : k), pz => [{ x: -6, z: pz - 22 }, { x: 6, z: pz - 22 }], (pz, si) => { coverAt(pz, 'plank'); box(30, 1.0, .25, plankM, 0, .5, pz - 1.35); box(30, 1.0, .25, plankM, 0, .5, pz - 17); wire(0, pz - 7, 24); });
  } else { // air arenas and ground-level airbase
    const ground = A === 'hava_cephe';
    if (!ground) { const rw = new THREE.Mesh(new THREE.PlaneGeometry(26, 400), matR('tx_runway', 1, 12)); rw.rotation.x = -Math.PI / 2; rw.position.set(0, .03, -100); rw.receiveShadow = true; world.add(rw); for (let i = 0; i < 6; i++) hangar(-34 - (i % 2) * 2, -40 - i * 30, 9, 20); for (let i = 0; i < 4; i++) hangar(34, -55 - i * 34, 8, 18); box(6, 16, 6, concM, 22, 8, -150); }
    else { for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(rnd(1.5, 4), 14), new THREE.MeshStandardMaterial({ color: 0x2c241c })); c.rotation.x = -Math.PI / 2; c.position.set(rnd(-40, 40), .02, -rnd(0, 180)); world.add(c); } for (let i = 0; i < 12; i++) building(rnd(-40, 40), -rnd(10, 170), rnd(6, 10), rnd(4, 7), rnd(6, 10), 0); for (let z = -10; z > -180; z -= 40) box(60, .6, 1.2, plankM, 0, .3, z); for (let i = 0; i < 6; i++) smokeCol(rnd(-50, 50), -rnd(40, 170)); }
    const segs = AIR ? [0, -60, -120] : [0, -40, -80];
    segs.forEach((pz, si) => { if (!AIR) coverAt(pz, 'sand'); const spots = []; for (let i = 0; i < 7; i++) { const x = AIR ? rnd(-16, 16) : rnd(-7, 7), z = pz - (AIR ? rnd(14, 34) : rnd(8, 18)); sandbagWall(x + (Math.random() < .5 ? -1 : 1), z + .9, rnd(1.8, 2.6), 0, .95); spots.push({ x, z }); } stages.push({ pz, spots, vSpots: AIR ? [{ x: -14, z: pz - 40 }, { x: 14, z: pz - 45 }] : [{ x: -6, z: pz - 22 }, { x: 6, z: pz - 22 }] }); });
  }
  const smokeT = smokeTex();

  /* ---------- soldier model ---------- */
  let soldierGLTF = null; const mixers = [];
  const gunMat = new THREE.MeshStandardMaterial({ color: 0x1d1d1d, roughness: .5, metalness: .6 });
  const makeRifle = () => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.BoxGeometry(.05, .09, .5), gunMat); g.add(r); const b = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .35, 6), gunMat); b.rotation.x = Math.PI / 2; b.position.z = .42; g.add(b); const m = new THREE.Mesh(new THREE.BoxGeometry(.04, .14, .06), gunMat); m.position.set(0, -.1, .08); g.add(m); const s = new THREE.Mesh(new THREE.BoxGeometry(.045, .07, .2), gunMat); s.position.z = -.33; g.add(s); return g; };
  const makeRPG = () => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0x3d4630, roughness: .8 })); t.rotation.x = Math.PI / 2; g.add(t); const w = new THREE.Mesh(new THREE.ConeGeometry(.09, .25, 10), gunMat); w.rotation.x = Math.PI / 2; w.position.z = .6; g.add(w); return g; };

  /* ---------- vehicles (procedural, camo textured) ---------- */
  const camo = mat('tx_camo', 1, { roughness: .7, metalness: .25 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1f1d1a, roughness: .9 });
  const makeTank = () => {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.0, 6.6), camo); hull.position.y = 1.05; g.add(hull);
    const glacis = new THREE.Mesh(new THREE.BoxGeometry(3.4, .6, 1.2), camo); glacis.position.set(0, 1.2, 3.5); glacis.rotation.x = -.5; g.add(glacis);
    [-1.55, 1.55].forEach(x => { const tr = new THREE.Mesh(new THREE.BoxGeometry(.75, .95, 6.9), dark); tr.position.set(x, .5, 0); g.add(tr); for (let i = 0; i < 6; i++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .78, 14), dark); w.rotation.z = Math.PI / 2; w.position.set(x, .42, -2.6 + i * 1.05); g.add(w); } });
    const tur = new THREE.Group(); tur.position.set(0, 1.85, -.3); g.add(tur);
    const tb = new THREE.Mesh(new THREE.BoxGeometry(2.4, .8, 3.0), camo); tur.add(tb);
    const tf = new THREE.Mesh(new THREE.BoxGeometry(2.2, .7, .9), camo); tf.position.set(0, 0, 1.7); tf.rotation.x = .25; tur.add(tf);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(.09, .12, 4.4, 10), dark); bar.rotation.x = Math.PI / 2; bar.position.set(0, .05, 3.9); tur.add(bar);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.userData = { tur, muzzle: new V3(0, .05, 6.1), hb: [3.6, 2.6, 7] }; return g;
  };
  const makeTruck = () => {
    const g = new THREE.Group(); const body = mat('tx_camo', 1, { color: 0xd8c7a0, roughness: .8 });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 1.3, 1.8), body); cab.position.set(0, 1.45, 1.3); g.add(cab);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(2, .8, 1.4), body); hood.position.set(0, 1.1, 2.7); g.add(hood);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(2, .7, 2.4), body); bed.position.set(0, 1.05, -.8); g.add(bed);
    [[-.95, 2.6], [.95, 2.6], [-.95, -1], [.95, -1]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .32, 14), dark); w.rotation.z = Math.PI / 2; w.position.set(x, .42, z); g.add(w); });
    const mg = new THREE.Group(); mg.position.set(0, 1.9, -.6); g.add(mg); const mb = new THREE.Mesh(new THREE.BoxGeometry(.2, .25, .9), gunMat); mg.add(mb); const mbar = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.1, 8), gunMat); mbar.rotation.x = Math.PI / 2; mbar.position.z = .9; mg.add(mbar);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
    g.userData = { tur: mg, muzzle: new V3(0, 0, 1.5), hb: [2.2, 2.4, 5] }; return g;
  };
  const makeBoat = () => {
    const g = new THREE.Group(); const hm = new THREE.MeshStandardMaterial({ color: 0x5c574c, roughness: .6, metalness: .3, map: tex('tx_camo', 1) });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 7), hm); hull.position.y = .3; g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.35, 2.4, 4), hm); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, .55); bow.position.set(0, .3, 4.6); g.add(bow);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 2), hm); cab.position.set(0, 1.4, -.8); g.add(cab);
    const mg = new THREE.Group(); mg.position.set(0, 1.2, 2); g.add(mg); const mb = new THREE.Mesh(new THREE.BoxGeometry(.2, .25, .9), gunMat); mg.add(mb); const bar = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.1, 8), gunMat); bar.rotation.x = Math.PI / 2; bar.position.z = .9; mg.add(bar);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.userData = { tur: mg, muzzle: new V3(0, 0, 1.5), hb: [2.8, 2.4, 8], boat: 1 }; return g;
  };
  const makeHeli = () => {
    const g = new THREE.Group(); const hm = new THREE.MeshStandardMaterial({ color: 0x3a3d33, roughness: .6, metalness: .3, map: tex('tx_camo', 1) });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(.85, 3.2, 6, 14), hm); body.rotation.x = Math.PI / 2; g.add(body);
    const can = new THREE.Mesh(new THREE.SphereGeometry(.7, 14, 10), new THREE.MeshStandardMaterial({ color: 0x223040, roughness: .1, metalness: .6 })); can.position.set(0, .35, 1.6); can.scale.set(.9, .8, 1.3); g.add(can);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(.18, .32, 4.4, 10), hm); tail.rotation.x = Math.PI / 2; tail.position.set(0, .2, -4); g.add(tail);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.2, .8), hm); fin.position.set(0, .7, -6.1); g.add(fin);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.2, .1, .6), hm); wing.position.set(0, -.2, .2); g.add(wing);
    [-1.5, 1.5].forEach(x => { const pod = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 1.1, 8), gunMat); pod.rotation.x = Math.PI / 2; pod.position.set(x, -.35, .3); g.add(pod); });
    const rot = new THREE.Group(); rot.position.y = 1.1; g.add(rot); for (let i = 0; i < 4; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(.25, .04, 6.5), dark); bl.rotation.y = i * Math.PI / 4 * 2 / 2 + i * Math.PI / 4; rot.add(bl); }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(6.4, 32), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: .12, depthWrite: false })); disc.rotation.x = -Math.PI / 2; rot.add(disc);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.userData = { rot, muzzle: new V3(0, -.35, 1), hb: [4.2, 2.4, 8], fly: 1 }; return g;
  };

  /* ---------- effects ---------- */
  const fxGroup = new THREE.Group(); scene.add(fxGroup);
  const flashT = radialTex([[0, 'rgba(255,250,220,1)'], [.25, 'rgba(255,190,80,.9)'], [1, 'rgba(255,120,20,0)']]);
  const fireT = radialTex([[0, 'rgba(255,255,230,1)'], [.3, 'rgba(255,170,50,.95)'], [.7, 'rgba(200,60,10,.5)'], [1, 'rgba(80,20,0,0)']]);
  const smT = smokeTex();
  const sparkT = radialTex([[0, 'rgba(255,255,255,1)'], [.4, 'rgba(255,220,150,.8)'], [1, 'rgba(255,180,80,0)']], 32);
  const fx = [];
  const sprite = (t, pos, s, life, o = {}) => { const m = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, color: o.color || 0xffffff, opacity: o.op ?? 1, fog: !o.add }); const sp = new THREE.Sprite(m); sp.position.copy(pos); sp.scale.set(s, s, s); fxGroup.add(sp); fx.push({ sp, life, T: life, grow: o.grow || 0, vel: o.vel || null, fade: o.fade ?? 1, s0: s }); return sp; };
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true); beamGeo.rotateX(Math.PI / 2); beamGeo.translate(0, 0, .5);
  const beam = (a, b, col, w, life) => { const m = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.position.copy(a); m.lookAt(b); m.scale.set(w, w, a.distanceTo(b)); fxGroup.add(m); fx.push({ beam: m, life, T: life }); };
  const tracer = (a, b, col = 0xffe2a0, life = .07) => { const g = new THREE.BufferGeometry().setFromPoints([a.clone(), b.clone()]); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); fxGroup.add(l); fx.push({ line: l, life, T: life }); };
  const explosion = (p, s = 3) => { sprite(fireT, p.clone().add(new V3(0, s * .3, 0)), s * 1.4, .55, { add: 1, grow: s * 3 }); for (let i = 0; i < 9; i++) sprite(smT, p.clone().add(new V3(rnd(-1, 1) * s * .4, rnd(.2, 1) * s * .5, rnd(-1, 1) * s * .4)), s * rnd(.8, 1.4), rnd(2.2, 3.4), { color: 0x2c2824, op: .85, grow: s * .8, vel: new V3(rnd(-.4, .4), rnd(.8, 1.6), rnd(-.4, .4)) }); for (let i = 0; i < 10; i++) sprite(sparkT, p.clone().add(new V3(0, .5, 0)), .35, rnd(.4, .8), { add: 1, vel: new V3(rnd(-6, 6), rnd(3, 9), rnd(-6, 6)) }); };
  const impact = (p, veh) => { sprite(sparkT, p, veh ? .5 : .3, .15, { add: 1 }); sprite(smT, p, veh ? .6 : .45, .6, { color: veh ? 0x777777 : 0xa08a6a, op: .7, grow: .8 }); };
  const blood = p => { sprite(sparkT, p, .35, .22, { color: 0x8a1010, op: .9 }); };

  /* ---------- enemies ---------- */
  const enemies = []; // engine-side objects keyed to game entity e
  let stage = 0, playerZ = 0, camY = 1.0;
  const camBase = new V3(0, 1.0, 0);
  const tmp = new V3(), tmp2 = new V3();
  function spotFor(e) {
    const st = stages[stage]; const used = new Set(enemies.filter(o => !o.dead && o.spot).map(o => o.spot));
    const free = st.spots.filter(s => !used.has(s)); return free.length ? free[Math.floor(Math.random() * free.length)] : st.spots[Math.floor(Math.random() * st.spots.length)];
  }
  function spawn(e) {
    const st = stages[stage]; const t = e.t; const o = { e, t, dead: false, k: 0, state: 'enter', aim: 0, ph: Math.random() * 6 };
    if (t === 'boat') {
      const m = makeBoat(); const side = Math.random() < .5 ? -1 : 1; m.position.set(side * 26, -3.0, st.pz - rnd(14, 26)); m.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; world.add(m); o.m = m; o.veh = 1; o.boat = 1; o.side = side; o.target = new V3(side * 14, -3.0, st.pz - rnd(14, 22));
    } else if (t === 'tank' || t === 'truck') {
      const m = t === 'tank' ? makeTank() : makeTruck(); const vs = st.vSpots[Math.floor(Math.random() * st.vSpots.length)];
      m.position.set(vs.x + (Math.random() < .5 ? -18 : 18), 0, vs.z - 6); m.rotation.y = Math.PI; world.add(m); o.m = m; o.target = new V3(vs.x, 0, vs.z); o.veh = 1;
    } else if (t === 'heli') {
      const m = makeHeli(); m.position.set(rnd(-30, 30), AIR ? 32 : 18, st.pz - 70); world.add(m); o.m = m; o.veh = 1; o.fly = 1;
    } else {
      const m = SkeletonUtils.clone(soldierGLTF.scene); m.traverse(c => { if (c.isMesh) { c.castShadow = true; c.material = c.material.clone(); c.material.color = new THREE.Color(P.tint); } });
      const hand = m.getObjectByName('mixamorigRightHand'); if (hand) { const gun = t === 'rpg' ? makeRPG() : makeRifle(); gun.position.set(0, .12, .12); gun.rotation.set(-Math.PI / 2 + .2, 0, 0); hand.add(gun); o.gun = gun; }
      const sp = spotFor(e); o.spot = sp;
      const sx = sp.x + rnd(-6, 6), sz = sp.z - rnd(8, 14); m.position.set(sx, 0, sz); if (AIR) m.scale.setScalar(1.6); world.add(m); o.m = m;
      const mx = new THREE.AnimationMixer(m); const A = {}; soldierGLTF.animations.forEach(c => A[c.name] = mx.clipAction(c)); o.mx = mx; o.A = A; mixers.push(mx);
      o.play = n => { if (o.cur === n) return; const a = A[n]; if (!a) return; a.reset().fadeIn(.2).play(); if (o.cur && A[o.cur]) A[o.cur].fadeOut(.2); o.cur = n; };
      o.play('Run'); o.target = new V3(sp.x, 0, sp.z); o.crouchH = t === 'kneel' ? .55 : 0;
    }
    enemies.push(o); e._o = o; return o;
  }
  const camPos = () => cam.getWorldPosition(tmp2);
  function faceTo(obj, p, rate, dt, off = 0) { const dx = p.x - obj.position.x, dz = p.z - obj.position.z; const ta = Math.atan2(dx, dz) + off; let d = ta - obj.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); obj.rotation.y += d * Math.min(1, rate * dt); }
  function hitBoxes(o) {
    const p = o.m.position;
    if (o.veh) { const [w, h, d] = o.m.userData.hb; const c = new V3(p.x, p.y + h / 2 + (o.fly ? -h / 2 : 0), p.z); return [{ min: new V3(c.x - w / 2, c.y - h / 2, c.z - d / 2), max: new V3(c.x + w / 2, c.y + h / 2, c.z + d / 2), head: false }]; }
    const sc = o.m.scale.x; const dn = (o.duckY || 0); const top = (1.75 - (o.crouchH || 0) * .45) * sc - dn;
    const r = .3 * sc, hr = .15 * sc; return [{ min: new V3(p.x - r, 0, p.z - r), max: new V3(p.x + r, Math.max(.1, top - .25 * sc), p.z + r), head: false }, { min: new V3(p.x - hr, top - .28 * sc, p.z - hr), max: new V3(p.x + hr, top, p.z + hr), head: true }];
  }
  const ray = new THREE.Ray();
  function raycast(sx, sy) {
    const nd = new THREE.Vector2(sx, sy); const rc = new THREE.Raycaster(); rc.setFromCamera(nd, cam); ray.copy(rc.ray);
    let best = null, bd = 1e9;
    for (const o of enemies) { if (o.dead || o.e.hp <= 0) continue; for (const hb of hitBoxes(o)) { const b = new THREE.Box3(hb.min, hb.max); const pt = ray.intersectBox(b, new V3()); if (pt) { const d = pt.distanceTo(ray.origin); if (d < bd - (hb.head ? .05 : 0)) { bd = d; best = { e: o.e, head: hb.head, point: pt, veh: !!o.veh }; } } } }
    // world occlusion: cover boxes in front of the target block the shot
    const hits = rc.intersectObjects(world.children, true).filter(h => !h.object.isSkinnedMesh && !isEnemyPart(h.object));
    if (hits.length && (!best || hits[0].distance < bd - .2)) { return { e: null, point: hits[0].point, wall: true }; }
    if (best) return best;
    const gp = ray.intersectPlane(new THREE.Plane(new V3(0, 1, 0), 0), new V3()); return { e: null, point: gp || ray.at(60, new V3()) };
  }
  function isEnemyPart(obj) { let p = obj; while (p) { if (enemies.some(o => o.m === p)) return true; p = p.parent; } return false; }
  function blast(point, radius) { const out = []; for (const o of enemies) { if (o.dead || o.e.hp <= 0) continue; const d = o.m.position.distanceTo(point) - (o.veh ? 2.5 : 0); if (d < radius) out.push({ e: o.e, f: d < radius * .4 ? 1 : .6 }); } explosion(point, 2.6); return out; }


  /* ---------- bayraklar (oyuncunun ülkesi): siper hattına dikili, dalgalanan ---------- */
  const flags = []; let flagMat = null;
  (function () {
    if (!opts.flagSvg) return;
    const cv = document.createElement('canvas'); cv.width = 300; cv.height = 200; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const im = new Image(); im.onload = () => { const c = cv.getContext('2d'); c.drawImage(im, 0, 0, 300, 200); tex.needsUpdate = true; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(opts.flagSvg);
    const fm = flagMat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .85, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: NIGHTM ? .2 : .1 });
    const pm = new THREE.MeshStandardMaterial({ color: 0xb8b8b0, metalness: .6, roughness: .4 });
    const add = (x, y, z, s = 1, flip = 1) => {
      const g = new THREE.Group(); const H = 3.1 * s;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.035 * s, .045 * s, H, 8), pm); pole.position.y = H / 2; pole.castShadow = true; g.add(pole);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(.07 * s, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd8b04a, metalness: .8, roughness: .3 })); knob.position.y = H + .04 * s; g.add(knob);
      const W = 1.35 * s, Hf = .9 * s; const geo = new THREE.PlaneGeometry(W, Hf, 18, 6); geo.translate(W / 2, 0, 0);
      const fl = new THREE.Mesh(geo, fm); fl.position.set(0, H - Hf / 2 - .05 * s, 0); fl.scale.x = flip; fl.castShadow = true; g.add(fl);
      g.position.set(x, y, z); scene.add(g); flags.push({ fl, base: geo.attributes.position.array.slice(), W, ph: Math.random() * 6 });
    };
    if (AIR) return;
    const y0 = arena === 'gemi' ? 0 : 0;
    stages.forEach((st, i) => { add(2.4, y0, st.pz - 6.2, .85, -1); add(-3.1, y0, st.pz - 7.0, .9, 1); });
  })();
  function waveFlags(t) { for (const f of flags) { const a = f.fl.geometry.attributes.position; const b = f.base; for (let i = 0; i < a.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; const k = x / f.W; a.array[i * 3 + 2] = Math.sin(x * 4.2 - t * 6 + f.ph) * .12 * k + Math.sin(y * 3 + t * 4) * .03 * k; a.array[i * 3 + 1] = y - k * k * .06; } a.needsUpdate = true; f.fl.geometry.computeVertexNormals(); } }

  /* ---------- dost tim: yanında savaşan askerler ---------- */
  const ALP = [[-2.5, -3.0], [2.6, -3.3], [-5.0, -3.8], [5.1, -4.0], [-7.4, -4.4], [7.4, -4.6]];
  const ALLY_N = AIR ? 0 : Math.max(0, Math.min(6, opts.allies ?? 4));
  const AB = opts.allyBoost || {}; const AB_HIT = AB.hit || 1, AB_HP = AB.hp || 1, AB_HEAD = AB.head || 1;
  const allyGroup = new THREE.Group(); scene.add(allyGroup);
  const allies = []; let alliesInit = false;
  if (ALLY_N) stages.forEach(st => { for (let i = 0; i < ALLY_N; i++) { const [x, dz] = ALP[i]; sandbagWall(x, st.pz + dz - .85, 1.5, 0, .95); } });
  function initAllies() {
    alliesInit = true; if (!ALLY_N || !soldierGLTF) return;
    const tint = NIGHTM ? 0x76886a : 0x7a9a5c;
    for (let i = 0; i < ALLY_N; i++) {
      const m = SkeletonUtils.clone(soldierGLTF.scene); m.traverse(c => { if (c.isMesh) { c.castShadow = true; c.material = c.material.clone(); c.material.color = new THREE.Color(tint); } });
      const rpg = i === 1; const hand = m.getObjectByName('mixamorigRightHand'); let gun = null;
      if (hand) { gun = rpg ? makeRPG() : makeRifle(); gun.position.set(0, .12, .12); gun.rotation.set(-Math.PI / 2 + .2, 0, 0); hand.add(gun); }
      if (flagMat) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(.26, .17), flagMat); pl.position.set(0, 1.36, .19); m.add(pl); const pl2 = new THREE.Mesh(new THREE.PlaneGeometry(.12, .08), flagMat); pl2.position.set(.21, 1.42, .02); pl2.rotation.y = Math.PI / 2; m.add(pl2); }
      const [x, dz] = ALP[i]; m.position.set(x, 0, stages[0].pz + dz); m.rotation.y = 0; allyGroup.add(m);
      const mx = new THREE.AnimationMixer(m); const A = {}; soldierGLTF.animations.forEach(c => A[c.name] = mx.clipAction(c));
      const a = { i, m, mx, A, gun, rpg, hp: 60 * AB_HP, dead: false, k: 0, duck: 1, cool: .6 + i * .45, burst: 0, bt: 0, tgt: null, pos: new V3(x, 0, stages[0].pz + dz), run: false, ph: Math.random() * 6 };
      a.play = n => { if (a.cur === n) return; const ac = A[n]; if (!ac) return; ac.reset().fadeIn(.2).play(); if (a.cur && A[a.cur]) A[a.cur].fadeOut(.2); a.cur = n; };
      a.play('Idle'); allies.push(a);
    }
  }
  const allyMuzzle = a => a.gun ? a.gun.localToWorld(new V3(0, 0, a.rpg ? .7 : .6)) : a.m.position.clone().add(new V3(0, 1.4, 0));
  function allyPickTarget(a) {
    let best = null, bd = 1e9;
    for (const o of enemies) { if (o.dead || o.e.hp <= 0 || o.state === 'enter' && !o.veh) continue; if (o.fly && !a.rpg) continue; const d = o.m.position.distanceTo(a.m.position) + (a.rpg ? (o.veh ? -40 : 25) : (o.veh ? 30 : 0)) + (o.e.st === 'duck' ? 6 : 0); if (d < bd) { bd = d; best = o; } }
    return best;
  }
  function allyShot(g, a) {
    const o = a.tgt; if (!o || o.dead || o.e.hp <= 0) return;
    const mz = allyMuzzle(a); sprite(flashT, mz, a.rpg ? 1.6 : .9, .08, { add: 1 });
    const tp = o.m.position.clone(); tp.y += o.veh ? 1.4 : (1.25 - (o.crouchH || 0) * .45) * o.m.scale.x - (o.duckY || 0);
    if (a.rpg && o.veh) {
      beam(mz, tp, 0xffc070, .06, .28); setTimeout(() => { if (o.dead) return; explosion(tp, 2.6); opts.onAllyHit && opts.onAllyHit(o.e, 150, false); opts.onBoom && opts.onBoom(); }, 260); return;
    }
    const ducked = o.e.st === 'duck'; const hit = Math.random() < Math.min(.95, (o.veh ? .9 : ducked ? .12 : .36) * AB_HIT);
    const end = hit ? tp.clone().add(new V3(rnd(-.15, .15), rnd(-.2, .2), 0)) : tp.clone().add(new V3(rnd(-1.4, 1.4), rnd(-.8, .9), rnd(-1, 1)));
    beam(mz, end, 0x9fe08a, .02, .07);
    if (hit) { const head = !o.veh && Math.random() < .12 * AB_HEAD; const dm = o.veh ? 8 : (head ? 90 : 34); impact(end, !!o.veh); opts.onAllyHit && opts.onAllyHit(o.e, dm, head); } else impact(end, false);
  }
  function updateAllies(g, dt) {
    if (!alliesInit) initAllies(); if (!allies.length) return;
    const moving = g.phase === 'move'; const si = moving && stages[stage + 1] ? stage + 1 : stage;
    for (const a of allies) {
      a.k += dt; a.ph += dt;
      if (a.dead) { const k = Math.min(1, a.k / .55); a.m.rotation.x = k * 1.45; a.m.position.y = -k * .15; continue; }
      const [x, dz] = ALP[a.i]; a.pos.set(x, 0, stages[si].pz + dz);
      const d = a.pos.clone().sub(a.m.position); d.y = 0; const L = d.length();
      if (L > .3) { a.run = true; a.play('Run'); faceTo(a.m, a.pos, 8, dt, Math.PI); a.m.position.addScaledVector(d.normalize(), Math.min(L, dt * 7.5)); a.duck += (0 - a.duck) * Math.min(1, dt * 8); a.burst = 0; }
      else {
        if (a.run) { a.run = false; a.play('Idle'); a.cool = .8 + Math.random(); }
        if (!a.tgt || a.tgt.dead || a.tgt.e.hp <= 0 || Math.random() < dt * .3) a.tgt = allyPickTarget(a);
        const look = a.tgt ? a.tgt.m.position : new V3(a.m.position.x, 0, a.m.position.z - 20); faceTo(a.m, look, 5, dt, Math.PI);
        if (g.phase !== 'fight' || !a.tgt) { a.burst = 0; a.duck += ((g.phase === 'fight' ? 1 : .4) - a.duck) * Math.min(1, dt * 5); }
        else if (a.burst > 0) { a.duck += (0 - a.duck) * Math.min(1, dt * 9); a.bt -= dt; if (a.bt <= 0 && a.duck < .25) { allyShot(g, a); a.burst--; a.bt = a.rpg && a.tgt.veh ? 9 : .11; if (a.burst <= 0) a.cool = (a.rpg && a.tgt && a.tgt.veh ? 5.5 : 1.3) + Math.random() * 1.4; } }
        else { a.duck += (1 - a.duck) * Math.min(1, dt * 6); a.cool -= dt; if (a.cool <= 0) { a.burst = a.rpg && a.tgt.veh ? 1 : 3 + Math.floor(Math.random() * 2); a.bt = .35; } }
      }
      a.m.position.y = -a.duck * .62; a.mx.update(dt);
    }
  }
  function allyHurt(g, a, dm) { if (a.dead) return; a.hp -= dm; a.m.traverse(c => { if (c.isMesh && c.material.emissive) { c.material.emissive.setRGB(.6, .1, .05); clearTimeout(c.userData.hf); c.userData.hf = setTimeout(() => c.material.emissive.setRGB(0, 0, 0), 90); } }); if (a.hp <= 0) { a.dead = true; a.k = 0; a.mx.stopAllAction(); opts.onAllyDown && opts.onAllyDown(); } }
  function allyMarks() { return allies.map(a => { const p = a.m.position.clone(); p.y = a.dead ? .4 : 2.05 - a.duck * .62; p.project(cam); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2, front: p.z < 1, hp: Math.max(0, a.hp) / 60, dead: a.dead }; }); }
  const alliesAlive = () => allies.filter(a => !a.dead).length;
  /* ---------- per-frame AI ---------- */
  function update(g, dt) {
    const cp = camPos(); g.t3 = (g.t3 || 0) + dt; waveFlags(g.t3); updateAllies(g, dt);
    for (const o of enemies) {
      const e = o.e; o.k += dt; o.ph += dt;
      if (e.hp <= 0 && !o.dead) { o.dead = true; o.k = 0; if (o.veh) { explosion(o.m.position.clone().add(new V3(0, 1.5, 0)), o.fly ? 4 : 3.5); o.m.traverse(c => { if (c.isMesh) { c.material = c.material.clone(); c.material.color = new THREE.Color(0x2a2622); if (c.material.map) c.material.map = null; } }); if (o.fly) o.fall = 1; } else { o.mx && o.mx.stopAllAction(); o.fallDir = Math.random() < .5 ? 1 : -1; } }
      if (o.dead) {
        if (!o.veh) { const k = Math.min(1, o.k / .55); o.m.rotation.x = -k * 1.45 * (o.fallDir > 0 ? 1 : 1); o.m.position.y = -k * .15; }
        else if (o.fall) { o.m.position.y = Math.max(0, o.m.position.y - dt * 12); o.m.rotation.z += dt * 2; if (o.m.position.y <= 0 && !o.boomed) { o.boomed = 1; explosion(o.m.position.clone(), 5); } }
        if (o.k > (o.veh ? 6 : 3) && !o.removed) { o.removed = true; world.remove(o.m); }
        continue;
      }
      if (o.fly) {
        const ang = o.ph * .25; const tx = Math.sin(ang) * 26 + cp.x, tz = playerZ - 46 + Math.cos(ang * 1.3) * 10; const ty = (AIR ? 18 : 14) + Math.sin(o.ph * .7) * 3;
        o.m.position.x += (tx - o.m.position.x) * dt * .5; o.m.position.z += (tz - o.m.position.z) * dt * .5; o.m.position.y += (ty - o.m.position.y) * dt * .8;
        faceTo(o.m, cp, 1.5, dt); o.m.rotation.z = Math.sin(o.ph * .5) * .12; o.m.userData.rot.rotation.y += dt * 30; if (o.state === 'enter' && o.k > 2.5) { o.state = 'aim'; o.k = 0; }
      } else if (o.boat) {
        const tz = playerZ - 18 + Math.sin(o.ph * .3) * 8; o.target.set(o.side * (13 + Math.sin(o.ph * .5) * 2), -3.0, tz); const d = o.target.clone().sub(o.m.position); d.y = 0; const L = d.length(); if (L > .3) { faceTo(o.m, o.target, 1.2, dt); o.m.position.addScaledVector(d.normalize(), Math.min(L, dt * 4)); }
        o.m.position.y = -3.0 + Math.sin(o.ph * 1.6) * .15; o.m.rotation.z = Math.sin(o.ph * 1.3) * .05; const tur = o.m.userData.tur; const lp = o.m.worldToLocal(cp.clone()); tur.rotation.y = Math.atan2(lp.x, lp.z);
        if (o.state === 'enter' && o.k > 3) { o.state = 'aim'; o.k = 0; }
      } else if (o.veh) {
        const d = o.target.clone().sub(o.m.position); d.y = 0; const L = d.length(); if (L > .5) { faceTo(o.m, o.target, 1, dt); o.m.position.addScaledVector(d.normalize(), Math.min(L, dt * (o.t === 'tank' ? 2.4 : 5))); } else if (o.state === 'enter') { o.state = 'aim'; o.k = 0; }
        const tur = o.m.userData.tur; if (tur) { const lp = o.m.worldToLocal(cp.clone()); const ta = Math.atan2(lp.x, lp.z); tur.rotation.y += (ta - tur.rotation.y) * Math.min(1, dt * 1.5); }
        if (o.state === 'enter' && (L <= .5 || o.k > 10)) { o.state = 'aim'; o.k = 0; }
      } else {
        // soldier
        if (o.state === 'enter') { const d = o.target.clone().sub(o.m.position); d.y = 0; const L = d.length(); if (L > .25) { faceTo(o.m, o.target, 6, dt, Math.PI); o.m.position.addScaledVector(d.normalize(), Math.min(L, dt * 4.2)); } else { o.state = 'aim'; o.k = 0; o.play('Idle'); } }
        else { faceTo(o.m, cp, 5, dt, Math.PI); }
        // duck behind cover / pop up
        const wantDuck = e.st === 'duck'; o.duckY = (o.duckY || 0) + ((wantDuck ? 1.05 : (o.crouchH || 0)) - (o.duckY || 0)) * Math.min(1, dt * 7); o.m.position.y = -o.duckY;
        o.mx.update(dt);
      }
      // sync game entity state machine (aim timer lives in the game, firing happens here)
      if (o.state === 'enter') { e.st = 'rise'; e.k = 0; e.aim = 0; }
      else if (e.st === 'rise') e.st = 'aim';
      if (e.st === 'aim') {
        e.aim += dt; o.aimK = e.aim / e.aimT;
        if (e.aim >= e.aimT) {
          e.aim = 0; e.aimT = e.d.aim[0] + Math.random() * (e.d.aim[1] - e.d.aim[0]);
          fireAt(g, o);
          if (!o.veh && Math.random() < .35) { e.st = 'duck'; e.k = 0; }
        }
      }
      if (e.st === 'duck') { e.k += dt; if (e.k > 1.1 + Math.random() * .8) { e.st = 'aim'; e.k = 0; } }
    }
    // fx
    for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.life -= dt; const k = Math.max(0, f.life / f.T); if (f.sp) { if (f.grow) { const s = f.sp.scale.x + f.grow * dt; f.sp.scale.set(s, s, s); } if (f.vel) { f.sp.position.addScaledVector(f.vel, dt); f.vel.y -= f.sp.material.blending === THREE.AdditiveBlending ? 9 * dt : 0; } f.sp.material.opacity = (f.sp.material.userData.o0 ?? (f.sp.material.userData.o0 = f.sp.material.opacity)) * (f.fade ? k : 1); } if (f.line) f.line.material.opacity = k; if (f.beam) f.beam.material.opacity = k; if (f.life <= 0) { if (f.sp) { fxGroup.remove(f.sp); f.sp.material.dispose(); } if (f.line) { fxGroup.remove(f.line); f.line.geometry.dispose(); } if (f.beam) { fxGroup.remove(f.beam); f.beam.material.dispose(); } fx.splice(i, 1); } }
    (world.userData.waters || []).forEach(w => { const t = w.material.map; t.offset.y += dt * .01; t.offset.x = Math.sin(g.t3 * .3) * .02; });
    if (world.userData.dish) world.userData.dish.rotation.y += dt * .6;
    (world.userData.smokes || []).forEach(sm => { sm.t -= dt; if (sm.t <= 0) { sm.t = rnd(.25, .5); sprite(smT, new V3(sm.x + rnd(-1, 1), 1, sm.z + rnd(-1, 1)), rnd(3, 5), rnd(6, 9), { color: 0x2e2a26, op: .55, grow: 1.6, vel: new V3(rnd(-.3, .6), rnd(2, 3), 0) }); } });
  }
  function muzzleWorld(o) {
    if (o.veh) { const mz = o.m.userData.muzzle.clone(); const ref = o.m.userData.tur || o.m; return ref.localToWorld(mz); }
    if (o.gun) { return o.gun.localToWorld(new V3(0, 0, o.t === 'rpg' ? .7 : .6)); }
    return o.m.position.clone().add(new V3(0, 1.4, 0));
  }
  function shooterAngle(o) { const v = o.m.position.clone().sub(cam.position); const f = new V3(0, 0, -1).applyQuaternion(cam.quaternion); f.y = 0; v.y = 0; const a = Math.atan2(v.x, -v.z) - Math.atan2(f.x, -f.z); return Math.atan2(Math.sin(a), Math.cos(a)); }
  function hitFlash(o) { if (!o || o.veh) return; o.m.traverse(c => { if (c.isMesh && c.material.emissive) { c.material.emissive.setRGB(.9, .15, .1); clearTimeout(c.userData.hf); c.userData.hf = setTimeout(() => c.material.emissive.setRGB(0, 0, 0), 90); } }); }
  function playerTracer(to) { const a = cam.localToWorld(new V3(.22, -.2, -.5)); beam(a, to, 0xffe9a8, .012, .06); }
  function fireAt(g, o) {
    const live = allies.filter(a => !a.dead && !a.run);
    if (live.length && Math.random() < .58) { const a = live[Math.floor(Math.random() * live.length)]; const e = o.e; const n = e.d.burst || 1; const big = e.d.dmg >= 15; const tp = a.m.position.clone(); tp.y += 1.2 - a.duck * .62;
      for (let i = 0; i < n; i++) setTimeout(() => { if (o.dead) return; const m2 = muzzleWorld(o); sprite(flashT, m2, o.veh ? 2.2 : 1.1, .1, { add: 1 }); const end = tp.clone().add(new V3(rnd(-.8, .8), rnd(-.5, .6), rnd(-.5, .5))); beam(m2, end, big ? 0xff7a40 : 0xff5a30, big ? .07 : .035, big ? .3 : .16); if (big) explosion(end, 1.4); else impact(end, false); }, i * 90);
      let dm = 0; for (let i = 0; i < n; i++) if (Math.random() < (a.duck > .6 ? .18 : .5)) dm += e.d.dmg * (n > 1 ? .5 : 1) * (big ? 2.2 : 1.6); if (dm > 0) allyHurt(g, a, dm); return; }
    const e = o.e; const mz = muzzleWorld(o); const cp = camPos();
    const n = e.d.burst || 1; const big = e.d.dmg >= 15;
    for (let i = 0; i < n; i++) setTimeout(() => { if (o.dead) return; const m2 = muzzleWorld(o); sprite(flashT, m2, o.veh ? 2.2 : 1.1, .1, { add: 1 }); const miss = new V3(rnd(-1, 1), rnd(-.6, .4), 0).multiplyScalar(g.expose > .45 ? .35 : 1.4); const end = cp.clone().add(miss); end.z += 1.5; beam(m2, end, big ? 0xff7a40 : 0xff5a30, big ? .07 : .035, big ? .3 : .16); }, i * 90);
    if (g.expose > .45) {
      const acc = o.veh ? .85 : .62 - .04 * stage + .03 * tier; let dm = 0; for (let i = 0; i < n; i++) if (Math.random() < acc) dm += e.d.dmg * (n > 1 ? .5 : 1);
      if (dm > 0) { g.hp -= dm; g.hurt = 1; g.lastHit = g.t; g.shake = Math.max(g.shake || 0, big ? 1 : .5); opts.onHurt && opts.onHurt(dm, shooterAngle(o)); }
    } else if (big) { const p = camPos().clone(); p.z -= 1.4; p.y = .6; explosion(p, 1.6); g.shake = Math.max(g.shake || 0, .7); opts.onBoom && opts.onBoom(); }
  }

  /* ---------- camera & render ---------- */
  let W = 2, H = 1;
  function resize(w, h) { W = w; H = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  const yawR = AIR ? 1.0 : .75;
  function render(g, dt) {
    if (flL) flL.intensity = flI * (.07 + .93 * Math.min(1, Math.max(0, g.expose || 0)));
    // player transform: crouch behind cover → stand when exposed
    const st = stages[stage] || stages[0];
    if (g.phase === 'move' && stages[stage + 1]) { const k = Math.min(1, g.trans / 1.1); playerZ = st.pz + (stages[stage + 1].pz - st.pz) * (k * k * (3 - 2 * k)); }
    else playerZ += (st.pz - playerZ) * Math.min(1, dt * 3);
    const yaw = -(g.cam - .5) * 2 * yawR, pitch = -(g.aimY || 0) * 1.0 - (AIR ? .36 : 0);
    if (AIR) { const ang = (g.t3 || 0) * .05; cam.position.set(Math.sin(ang) * 5, 14 + Math.sin((g.t3 || 0) * .8) * .5, playerZ + 6 + Math.cos(ang) * 3); }
    else { const y = 1.13 + (g.expose || 0) * .5; const walk = g.phase === 'move' ? Math.sin((g.t3 || 0) * 9) * .05 : 0; cam.position.set(Math.sin((g.t3 || 0) * .7) * .02, y + walk, playerZ + .2); }
    const sh = g.shake || 0; const roll = arena === 'gemi' ? Math.sin((g.t3 || 0) * .6) * .025 : 0; if (arena === 'gemi') cam.position.y += Math.sin((g.t3 || 0) * .45) * .08; cam.rotation.set(pitch + (Math.random() - .5) * .02 * sh - (g.kick || 0) * 1.2, yaw + (Math.random() - .5) * .02 * sh, roll, 'YXZ');
    cam.fov += ((g.ads ? 30 : 52) - cam.fov) * Math.min(1, dt * 10); cam.updateProjectionMatrix();
    sun.position.set(cam.position.x + P.sunPos[0], P.sunPos[1], cam.position.z + P.sunPos[2]); sun.target.position.set(cam.position.x, 0, cam.position.z - 20);
    backdrop.position.set(cam.position.x, 70, cam.position.z);
    const nowR = performance.now();
    if (!LOW && lastR) { const fd = nowR - lastR; slowAcc += fd; slowN++; if (slowAcc > 5000) { if (slowAcc / slowN > 50 && window.lowfx68) window.lowfx68(true); slowAcc = 0; slowN = 0; } }
    if (LOW && lastR && nowR - lastR < 30) return;
    lastR = nowR;
    renderer.render(scene, cam);
  }
  let lastR = 0, slowAcc = 0, slowN = 0;
  function setStage(i) { stage = i; }
  function project(e) { const o = e._o; if (!o || !o.m) return null; const p = o.m.position.clone(); p.y = o.veh ? p.y + 2.8 : (1.95 - (o.crouchH || 0) * .45) * o.m.scale.x - (o.duckY || 0); p.project(cam); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2, front: p.z < 1 }; }
  function textAt(e) { return project(e); }
  function remove(e) { const o = e._o; if (o && !o.removed) { o.removed = true; world.remove(o.m); } }
  function dispose() { renderer.dispose(); }

  /* ---------- load assets ---------- */
  const loader = new GLTFLoader();
  // embedded buffers are turned into blob: URLs (some hosts forbid fetching data: URIs)
  fetch(model).then(r => r.json()).then(j => {
    (j.buffers || []).forEach(b => { if (b.uri && b.uri.startsWith('data:')) { const bin = atob(b.uri.slice(b.uri.indexOf(',') + 1)); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); b.uri = URL.createObjectURL(new Blob([u8], { type: 'application/octet-stream' })); } });
    loader.parse(JSON.stringify(j), '', gl => { soldierGLTF = gl; onReady && onReady(); }, err => { onError && onError(err); });
  }).catch(err => { onError && onError(err); });

  return { allyDebug: () => allies.map(a => [a.duck.toFixed(2), a.cool.toFixed(1), a.burst, !!a.tgt, a.run, a.hp]), allyMarks, alliesAlive, allyCount: ALLY_N, arena, resize, render, update, spawn, raycast, blast, impact, blood, explosion, setStage, project, textAt, remove, dispose, cam, playerTracer, hitFlash: e => hitFlash(e && e._o) };
}
window.FPS3D = { create };
