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

/* ---------- world presets ---------- */
const PRESET = {
  kara: { fog: 0xc29a78, fogN: 22, fogF: 130, hemiS: 0xffe0bf, hemiG: 0x4b3a2a, hemiI: 1.15, sun: 0xffc48a, sunI: 2.7, sunPos: [-30, 22, -40], ground: 'tx_dirt', gRep: 26, tint: 0x8f977a, pano: 'fps_kara1' },
  deniz: { fog: 0xb4c0c8, fogN: 20, fogF: 140, hemiS: 0xdfe9f2, hemiG: 0x5a5448, hemiI: 1.25, sun: 0xfff1dc, sunI: 2.2, sunPos: [25, 30, -40], ground: 'tx_sand', gRep: 30, tint: 0x8f977a, pano: 'fps_deniz1' },
  hava: { fog: 0xd8bf95, fogN: 60, fogF: 260, hemiS: 0xfff0d8, hemiG: 0x8a6c48, hemiI: 1.3, sun: 0xffe2b0, sunI: 2.8, sunPos: [-40, 60, -20], ground: 'tx_sand', gRep: 40, tint: 0x8f977a, pano: 'fps_hava1' }
};

export function create(opts) {
  const { canvas, base, model, kind, tier, onReady, onError } = opts;
  const P = PRESET[kind] || PRESET.kara;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { onError && onError(e); return null; }
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  renderer.setPixelRatio(DPR > 1.5 ? 1.5 : DPR);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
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

  /* lights */
  scene.add(new THREE.HemisphereLight(P.hemiS, P.hemiG, P.hemiI));
  const sun = new THREE.DirectionalLight(P.sun, P.sunI);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0005;
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 });
  scene.add(sun); scene.add(sun.target);

  /* backdrop: the Gemini panorama's sky/skyline on a far cylinder */
  const panoT = tex(P.pano); panoT.wrapS = THREE.ClampToEdgeWrapping; panoT.repeat.set(1, .6); panoT.offset.set(0, .4);
  const backdrop = new THREE.Mesh(
    new THREE.CylinderGeometry(320, 320, 220, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8),
    new THREE.MeshBasicMaterial({ map: panoT, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  backdrop.position.y = 70; backdrop.renderOrder = -1; if (kind !== 'hava') scene.add(backdrop);

  /* ground */
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat(P.ground, P.gRep * 4));
  gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; scene.add(gnd);

  const world = new THREE.Group(); scene.add(world);
  const covers = []; // {x,z,w,h} enemy cover spots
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
    const mats = side > 0 ? [front, plain, plain, plain, plain, plain] : [plain, front, plain, plain, plain, plain];
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; world.add(b); return b;
  };
  const hedgehog = (x, z) => { const m = new THREE.MeshStandardMaterial({ color: 0x6b645a, roughness: .8, metalness: .2 }); const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const bm = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.9, .18), m); bm.rotation.set(i === 0 ? .9 : 0, 0, i === 1 ? .9 : (i === 2 ? -.9 : 0)); if (i === 2) bm.rotation.x = -.9; bm.castShadow = true; g.add(bm); } g.position.set(x, .7, z); g.rotation.y = rnd(0, 3); world.add(g); };
  const bunker = (x, z, w = 6) => { const b = box(w, 2.2, 4, concM, x, 1.1, z); box(w * .6, .35, .3, new THREE.MeshStandardMaterial({ color: 0x111111 }), x, 1.55, z + 2.02); return b; };
  const metalM = mat('tx_metal', 1);
  const hangar = (x, z, r = 9, len = 22) => { const m = metalM.clone(); m.map = metalM.map.clone(); m.map.needsUpdate = true; m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set(6, 3); const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, false, 0, Math.PI), m); g.rotation.z = Math.PI / 2; g.rotation.y = Math.PI / 2; g.position.set(x, 0, z); g.castShadow = g.receiveShadow = true; world.add(g); };

  /* ---------- layouts per branch ---------- */
  const stages = [];
  if (kind === 'kara') {
    for (let z = 10; z > -150; z -= 16) { building(-11, z - 8, 8, rnd(7, 11), 15, 1); building(11, z - 8, 8, rnd(7, 11), 15, -1); }
    const segs = [0, -38, -76];
    segs.forEach((pz, si) => {
      sandbagWall(0, pz - 1.3, 3.2);
      const spots = [];
      for (let i = 0; i < 6; i++) { const x = rnd(-4.5, 4.5), z = pz - rnd(7, 15); const side = Math.random() < .5 ? -1 : 1; if (Math.random() < .5) { box(rnd(1.4, 2.0), 1.0, .9, concM, x + side * 1.0, .5, z + .9, rnd(-.2, .2)); } else { sandbagWall(x + side * 1.0, z + .9, rnd(1.6, 2.2), rnd(-.2, .2), .95); } rubble(x + rnd(-2, 2), z + rnd(-2, 2), .8); spots.push({ x, z }); }
      stages.push({ pz, spots, vSpots: [{ x: -3.5, z: pz - 19 }, { x: 3.5, z: pz - 21 }] });
    });
    // burnt car hulks
    for (let i = 0; i < 4; i++) { const z = -rnd(10, 120); const g = box(1.9, 1.2, 4.2, new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: .9 }), rnd(-5, 5), .7, z, rnd(-.4, .4)); }
  } else if (kind === 'deniz') {
    const water = new THREE.Mesh(new THREE.PlaneGeometry(600, 300), new THREE.MeshStandardMaterial({ map: tex('tx_water', 30), roughness: .25, metalness: .1, transparent: true, opacity: .96 }));
    water.rotation.x = -Math.PI / 2; water.position.set(0, .05, 160); world.add(water); world.userData.water = water;
    const segs = [0, -36, -72];
    segs.forEach((pz, si) => {
      if (si === 0) { for (let i = 0; i < 9; i++) hedgehog(rnd(-14, 14), pz - rnd(4, 26)); box(4, 1.0, .4, mat('tx_metal', 1, { color: 0x9aa0a0, metalness: .2, roughness: .8 }), 0, .5, pz - 1.3); }
      else sandbagWall(0, pz - 1.3, 3.2);
      const spots = [];
      for (let i = 0; i < 6; i++) { const x = rnd(-6, 6), z = pz - rnd(7, 15); if (si === 0 && i < 3) { bunker(x, z - 1.5, 5); spots.push({ x, z: z + 1.2 }); continue; } sandbagWall(x + (Math.random() < .5 ? -1 : 1), z + .9, rnd(1.8, 2.4), rnd(-.2, .2), .95); spots.push({ x, z }); }
      if (si === 2) { box(16, 9, 10, concM, 0, 4.5, pz - 42); }
      stages.push({ pz, spots, vSpots: [{ x: -6, z: pz - 21 }, { x: 6, z: pz - 21 }] });
    });
    // dunes
    for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(rnd(6, 12), 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('tx_sand', 3)); d.scale.y = rnd(.25, .45); d.position.set(rnd(-60, 60), 0, -rnd(30, 140)); if (Math.abs(d.position.x) < 14 && d.position.z > -100) d.position.x += 26 * Math.sign(d.position.x || 1); d.receiveShadow = true; world.add(d); }
  } else {
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(26, 400), mat('tx_runway', 1)); rw.material.map.wrapS = rw.material.map.wrapT = THREE.RepeatWrapping; rw.material.map.repeat.set(1, 12); rw.rotation.x = -Math.PI / 2; rw.position.set(0, .03, -100); rw.receiveShadow = true; world.add(rw);
    for (let i = 0; i < 6; i++) hangar(-34 - (i % 2) * 2, -40 - i * 30, 9, 20);
    for (let i = 0; i < 4; i++) hangar(34, -55 - i * 34, 8, 18);
    const tower = box(6, 16, 6, concM, 22, 8, -150);
    const segs = [0, -60, -120];
    segs.forEach((pz, si) => {
      const spots = [];
      for (let i = 0; i < 7; i++) { const x = rnd(-16, 16), z = pz - rnd(14, 34); sandbagWall(x, z + .9, rnd(2, 3)); spots.push({ x, z }); }
      stages.push({ pz, spots, vSpots: [{ x: -14, z: pz - 40 }, { x: 14, z: pz - 45 }] });
    });
  }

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
    if (t === 'tank' || t === 'truck') {
      const m = t === 'tank' ? makeTank() : makeTruck(); const vs = st.vSpots[Math.floor(Math.random() * st.vSpots.length)];
      m.position.set(vs.x + (Math.random() < .5 ? -18 : 18), 0, vs.z - 6); m.rotation.y = Math.PI; world.add(m); o.m = m; o.target = new V3(vs.x, 0, vs.z); o.veh = 1;
    } else if (t === 'heli') {
      const m = makeHeli(); m.position.set(rnd(-30, 30), kind === 'hava' ? 32 : 18, st.pz - 70); world.add(m); o.m = m; o.veh = 1; o.fly = 1;
    } else {
      const m = SkeletonUtils.clone(soldierGLTF.scene); m.traverse(c => { if (c.isMesh) { c.castShadow = true; c.material = c.material.clone(); c.material.color = new THREE.Color(P.tint); } });
      const hand = m.getObjectByName('mixamorigRightHand'); if (hand) { const gun = t === 'rpg' ? makeRPG() : makeRifle(); gun.position.set(0, .12, .12); gun.rotation.set(-Math.PI / 2 + .2, 0, 0); hand.add(gun); o.gun = gun; }
      const sp = spotFor(e); o.spot = sp;
      const sx = sp.x + rnd(-6, 6), sz = sp.z - rnd(8, 14); m.position.set(sx, 0, sz); if (kind === 'hava') m.scale.setScalar(1.6); world.add(m); o.m = m;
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

  /* ---------- per-frame AI ---------- */
  function update(g, dt) {
    const cp = camPos(); g.t3 = (g.t3 || 0) + dt;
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
        const ang = o.ph * .25; const tx = Math.sin(ang) * 26 + cp.x, tz = playerZ - 46 + Math.cos(ang * 1.3) * 10; const ty = (kind === 'hava' ? 18 : 14) + Math.sin(o.ph * .7) * 3;
        o.m.position.x += (tx - o.m.position.x) * dt * .5; o.m.position.z += (tz - o.m.position.z) * dt * .5; o.m.position.y += (ty - o.m.position.y) * dt * .8;
        faceTo(o.m, cp, 1.5, dt); o.m.rotation.z = Math.sin(o.ph * .5) * .12; o.m.userData.rot.rotation.y += dt * 30; if (o.state === 'enter' && o.k > 2.5) { o.state = 'aim'; o.k = 0; }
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
    if (world.userData.water) { const t = world.userData.water.material.map; t.offset.y += dt * .01; t.offset.x = Math.sin(g.t3 * .3) * .02; }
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
  const yawR = kind === 'hava' ? 1.0 : .75;
  function render(g, dt) {
    // player transform: crouch behind cover → stand when exposed
    const st = stages[stage] || stages[0];
    if (g.phase === 'move' && stages[stage + 1]) { const k = Math.min(1, g.trans / 1.1); playerZ = st.pz + (stages[stage + 1].pz - st.pz) * (k * k * (3 - 2 * k)); }
    else playerZ += (st.pz - playerZ) * Math.min(1, dt * 3);
    const yaw = -(g.cam - .5) * 2 * yawR, pitch = -(g.aimY || 0) * 1.0 - (kind === 'hava' ? .36 : 0);
    if (kind === 'hava') { const ang = (g.t3 || 0) * .05; cam.position.set(Math.sin(ang) * 5, 14 + Math.sin((g.t3 || 0) * .8) * .5, playerZ + 6 + Math.cos(ang) * 3); }
    else { const y = 1.0 + (g.expose || 0) * .62; const walk = g.phase === 'move' ? Math.sin((g.t3 || 0) * 9) * .05 : 0; cam.position.set(Math.sin((g.t3 || 0) * .7) * .02, y + walk, playerZ + .2); }
    const sh = g.shake || 0; cam.rotation.set(pitch + (Math.random() - .5) * .02 * sh - (g.kick || 0) * 1.2, yaw + (Math.random() - .5) * .02 * sh, 0, 'YXZ');
    cam.fov += ((g.ads ? 30 : 52) - cam.fov) * Math.min(1, dt * 10); cam.updateProjectionMatrix();
    sun.position.set(cam.position.x + P.sunPos[0], P.sunPos[1], cam.position.z + P.sunPos[2]); sun.target.position.set(cam.position.x, 0, cam.position.z - 20);
    backdrop.position.set(cam.position.x, 70, cam.position.z);
    renderer.render(scene, cam);
  }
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

  return { resize, render, update, spawn, raycast, blast, impact, blood, explosion, setStage, project, textAt, remove, dispose, cam, playerTracer, hitFlash: e => hitFlash(e && e._o) };
}
window.FPS3D = { create };
