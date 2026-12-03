// Coalliancex "Motion" hero film: a reach stacker lifts a Coalliancex container off a
// stack, backs out, turns, lowers it onto a waiting truck, and the truck drives away.
// Everything is a pure function of time t, so tools/hero-film/render can seek any
// frame deterministically (window.__seek). Rendered to the hero background video.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const Q = new URLSearchParams(location.search);
const W = innerWidth;
const H = innerHeight;
const PORTRAIT = H > W;
const DURATION = 14; // seconds rendered; the video loops over the last 13.2 s with a 0.8 s crossfade
const LOOP = 13.2;

const C = {
  skyTop: "#1d52ec",
  skyLow: "#9db9ff",
  haze: "#8fb0fb",
  ground: "#1d47cf",
  lane: "#183fbd",
  line: "#d6e2ff",
  ink: "#0b1d51",
  orange: "#ff7a1a",
  white: "#e9eef6",
  steel: "#2a3242",
  dark: "#161b26",
  tyre: "#111318",
  hub: "#a6afbd",
  glass: "#24396b",
  cab: "#f3f5f8",
};

/* ── renderer ─────────────────────────────────────────────── */
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = gradient(C.skyTop, C.skyLow);
scene.fog = new THREE.Fog(C.haze, 55, 170);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(PORTRAIT ? 38 : 22, W / H, 0.5, 400);

// Post: ambient occlusion for contact shadows, on a multisampled target so edges stay clean.
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }));
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, W, H);
gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 16 });
gtao.blendIntensity = 0.85;
composer.addPass(gtao);
composer.addPass(new OutputPass());

scene.add(new THREE.HemisphereLight("#eef3ff", "#1d4fe0", Number(Q.get("hemi") ?? 1.05)));
const sun = new THREE.DirectionalLight("#fff6ea", 3.0);
sun.position.set(-40, 34, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.camera.left = -40;
sun.shadow.camera.right = 40;
sun.shadow.camera.top = 30;
sun.shadow.camera.bottom = -30;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 140;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
sun.shadow.camera.updateProjectionMatrix();
scene.add(sun);
const fill = new THREE.DirectionalLight("#a9c1ff", 0.7);
fill.position.set(30, 18, 12);
scene.add(fill);

/* ── helpers ──────────────────────────────────────────────── */
function gradient(top, bottom) {
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 512;
  const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, top);
  gr.addColorStop(1, bottom);
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const mat = (color, roughness = 0.55, metalness = 0.15, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
function box(parent, size, pos, material, rot, radius = 0) {
  const r = radius || Math.min(0.07, Math.min(...size) * 0.18);
  const m = new THREE.Mesh(new RoundedBoxGeometry(...size, 3, r), material);
  m.position.set(...pos);
  if (rot) m.rotation.set(...rot);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const easeOut = (v) => 1 - Math.pow(1 - v, 3);
const easeIn = (v) => v * v * v;
/** Value moving from a to b between times t0 and t1. */
const tween = (t, t0, t1, a, b, fn = ease) => a + (b - a) * fn(clamp01((t - t0) / (t1 - t0)));
function shade(hex, amt) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl);
  c.setHSL(hsl.h, hsl.s, Math.min(1, Math.max(0, hsl.l + amt)));
  return "#" + c.getHexString();
}
const loadImage = (src) =>
  new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });

/* ── container textures ──────────────────────────────────── */
const plate = await loadImage("./plate.png");
const aniso = renderer.capabilities.getMaxAnisotropy();
function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}
function ribs(g, w, h, base, step, top, bottom) {
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += step) {
    g.fillStyle = shade(base, 0.06);
    g.fillRect(x, top, step * 0.42, h - top - bottom);
    g.fillStyle = shade(base, -0.06);
    g.fillRect(x + step * 0.42, top, step * 0.16, h - top - bottom);
  }
  g.fillStyle = shade(base, -0.14);
  g.fillRect(0, 0, w, top);
  g.fillRect(0, h - bottom, w, bottom);
}
function castings(g, w, h, s) {
  g.fillStyle = "#e7a52e";
  for (const [x, y] of [
    [0, 0],
    [w - s, 0],
    [0, h - s],
    [w - s, h - s],
  ])
    g.fillRect(x, y, s, s * 0.9);
}
function sideTexture(base, logo) {
  return canvasTex(2048, 512, (g, w, h) => {
    ribs(g, w, h, base, 34, 30, 30);
    g.fillStyle = shade(base, -0.1);
    g.fillRect(0, 0, 40, h);
    g.fillRect(w - 40, 0, 40, h);
    castings(g, w, h, 44);
    if (logo) {
      const lw = 1080;
      const lh = (lw * plate.height) / plate.width;
      g.globalAlpha = 0.96;
      g.drawImage(plate, (w - lw) / 2, (h - lh) / 2, lw, lh);
      g.globalAlpha = 1;
    }
  });
}
function endTexture(base) {
  return canvasTex(512, 512, (g, w, h) => {
    ribs(g, w, h, base, 64, 26, 30);
    g.fillStyle = shade(base, -0.18);
    g.fillRect(w / 2 - 2, 26, 4, h - 56);
    g.fillStyle = shade(base, 0.22);
    for (const x of [96, 168, 344, 416]) g.fillRect(x, 40, 7, h - 80);
    castings(g, w, h, 40);
  });
}
const topTexture = (base) => canvasTex(1024, 256, (g, w, h) => ribs(g, w, h, shade(base, -0.04), 48, 8, 8));

const KINDS = {
  brand: { base: C.ink, logo: true },
  orange: { base: "#f26d1d", logo: false },
  white: { base: "#e4e9f1", logo: false },
  steel: { base: "#3c4658", logo: false },
};
const kindMats = {};
for (const [k, v] of Object.entries(KINDS)) {
  const side = mat("#ffffff", 0.6, 0.25, { map: sideTexture(v.base, v.logo) });
  const end = mat("#ffffff", 0.6, 0.25, { map: endTexture(v.base) });
  const top = mat("#ffffff", 0.7, 0.2, { map: topTexture(v.base) });
  kindMats[k] = [end, end, top, top, side, side];
}
const CL = 12.19;
const CH = 2.59;
const CW = 2.44;
const containerGeo = new THREE.BoxGeometry(CL, CH, CW);
function container(kind) {
  const m = new THREE.Mesh(containerGeo, kindMats[kind]);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

/* ── yard ─────────────────────────────────────────────────── */
const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), mat(C.ground, 0.95, 0, { envMapIntensity: 0.35 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const LANE_Z = 6.4;
const lane = new THREE.Mesh(new THREE.PlaneGeometry(600, 5.2), mat(C.lane, 0.9, 0, { envMapIntensity: 0.35 }));
lane.rotation.x = -Math.PI / 2;
lane.position.set(0, 0.004, LANE_Z);
lane.receiveShadow = true;
scene.add(lane);
const lineMat = new THREE.MeshBasicMaterial({ color: C.line, transparent: true, opacity: 0.55 });
for (const z of [LANE_Z - 2.6, LANE_Z + 2.6]) {
  const l = new THREE.Mesh(new THREE.PlaneGeometry(600, 0.14), lineMat);
  l.rotation.x = -Math.PI / 2;
  l.position.set(0, 0.008, z);
  scene.add(l);
}
for (let x = -150; x < 150; x += 7) {
  const d = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.14), lineMat);
  d.rotation.x = -Math.PI / 2;
  d.position.set(x, 0.008, LANE_Z);
  scene.add(d);
}

// The stack the stacker works from: containers stand across its path, door ends to the camera.
const STACK_X = 12;
const across = Math.PI / 2;
function placed(kind, x, y, z, rotY) {
  const m = container(kind);
  m.position.set(x, y, z);
  m.rotation.y = rotY;
  return m;
}
placed("orange", STACK_X, CH / 2, 0, across);
placed("brand", STACK_X + 2.6, CH / 2, 0, across);
placed("white", STACK_X + 2.6, CH * 1.5, 0, across);
placed("steel", STACK_X + 5.2, CH / 2, 0, across);
// A far row for depth, softened by the fog.
[
  ["white", "orange", "steel"],
  ["brand", "white", null],
  ["orange", "brand", "white"],
  ["steel", "white", null],
  ["brand", "orange", "white"],
  ["white", "steel", null],
  ["orange", "white", "brand"],
].forEach((tiers, i) =>
  tiers.forEach((k, j) => k && placed(k, -46 + i * 13, CH * (j + 0.5), -24, 0)),
);

/* ── reach stacker ────────────────────────────────────────── */
const orange = mat(C.orange, 0.42, 0.25);
const orangeDeep = mat(shade(C.orange, -0.08), 0.45, 0.25);
const steel = mat(C.steel, 0.5, 0.45);
const dark = mat(C.dark, 0.6, 0.3);
const chrome = mat("#cfd6e2", 0.18, 0.95);
const glass = mat(C.glass, 0.08, 0.6, { envMapIntensity: 1.4 });
const tyreMat = mat(C.tyre, 0.85, 0.05);
const hubMat = mat(C.hub, 0.35, 0.7);

function wheel(parent, r, w, pos) {
  const g = new THREE.Group();
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 40), tyreMat);
  tyre.rotation.x = Math.PI / 2;
  tyre.castShadow = true;
  g.add(tyre);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.52, r * 0.52, w + 0.02, 24), hubMat);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.16, r * 0.16, w + 0.06, 12), dark);
  nut.rotation.x = Math.PI / 2;
  g.add(nut);
  // A lug mark so the roll reads.
  const lug = new THREE.Mesh(new THREE.BoxGeometry(r * 0.7, r * 0.08, w + 0.04), dark);
  lug.position.y = r * 0.25;
  g.add(lug);
  g.position.set(...pos);
  parent.add(g);
  return g;
}

const stacker = new THREE.Group();
scene.add(stacker);
box(stacker, [8.6, 0.4, 3.3], [-0.2, 1.0, 0], steel);
box(stacker, [8.2, 0.95, 3.0], [-0.2, 1.65, 0], orange);
box(stacker, [1.0, 1.05, 4.3], [2.75, 1.12, 0], steel); // drive axle housing
box(stacker, [1.9, 2.25, 3.4], [-3.75, 1.78, 0], orange); // counterweight
box(stacker, [0.2, 1.9, 3.2], [-4.75, 1.78, 0], steel);
box(stacker, [2.8, 1.0, 2.2], [-1.6, 2.6, -0.55], orangeDeep); // engine cover
box(stacker, [0.12, 1.3, 0.12], [-2.4, 3.5, -1.2], dark); // exhaust
box(stacker, [0.5, 0.32, 3.6], [3.45, 0.78, 0], dark); // bumper
for (const z of [-1.4, 1.4]) box(stacker, [0.08, 0.22, 0.4], [3.72, 0.95, z], mat("#fff3c4", 0.2, 0, { emissive: "#fff3c4", emissiveIntensity: 0.6 })); // lamps
// Cab, beside the boom on the camera side.
const cab = new THREE.Group();
cab.position.set(0.9, 2.28, 1.05);
stacker.add(cab);
box(cab, [2.0, 0.22, 1.6], [0, 0, 0], steel);
box(cab, [2.0, 0.22, 1.6], [0, 2.05, 0], orange);
for (const [x, z] of [
  [-0.95, -0.75],
  [0.95, -0.75],
  [-0.95, 0.75],
  [0.95, 0.75],
])
  box(cab, [0.1, 2.0, 0.1], [x, 1.03, z], orange);
box(cab, [1.86, 1.84, 1.46], [0, 1.03, 0], glass);
box(cab, [0.6, 0.5, 0.5], [-0.3, 0.45, 0], dark); // seat silhouette
// Ladder and rails.
for (let i = 0; i < 4; i++) box(stacker, [0.5, 0.05, 0.1], [-0.6, 0.8 + i * 0.32, 1.78], steel);
box(stacker, [2.2, 0.06, 0.06], [-1.6, 3.6, 1.15], steel);

const FRONT_R = 1.08;
const REAR_R = 0.86;
const wheels = [];
for (const z of [-2.05, -1.4, 1.4, 2.05]) wheels.push({ w: wheel(stacker, FRONT_R, 0.6, [2.75, FRONT_R, z]), r: FRONT_R, side: Math.sign(z) });
for (const z of [-1.55, 1.55]) wheels.push({ w: wheel(stacker, REAR_R, 0.62, [-3.3, REAR_R, z]), r: REAR_R, side: Math.sign(z) });

// Boom: pivots at the rear, telescopes, and carries a level head and the spreader.
const PIVOT = new THREE.Vector3(-3.6, 3.45, 0);
box(stacker, [1.1, 1.3, 1.5], [PIVOT.x, PIVOT.y - 0.7, 0], steel); // pivot bracket
const boom = new THREE.Group();
boom.position.copy(PIVOT);
stacker.add(boom);
box(boom, [9.2, 1.2, 1.15], [4.3, 0, 0], orange);
box(boom, [9.2, 0.14, 1.19], [4.3, 0.62, 0], orangeDeep);
const inner = box(boom, [6.6, 0.92, 0.92], [0, 0, 0], orangeDeep);
const head = new THREE.Group();
boom.add(head);
box(head, [0.95, 0.95, 0.95], [0, -0.4, 0], steel);
box(head, [0.35, 0.7, 0.35], [0, -1.0, 0], dark);
const spreader = new THREE.Group();
spreader.position.set(0, -1.3, 0);
spreader.rotation.y = Math.PI / 2; // across the machine
head.add(spreader);
box(spreader, [12.0, 0.36, 0.5], [0, -0.18, 0], steel);
box(spreader, [2.2, 0.3, 0.8], [0, -0.05, 0], dark);
for (const x of [-5.85, 5.85]) {
  box(spreader, [0.5, 0.45, 2.5], [x, -0.22, 0], orange);
  box(spreader, [0.3, 0.12, 2.3], [x, -0.48, 0], dark);
}
const HEAD_TO_CONTAINER = 1.3 + 0.45 + CH / 2; // boom tip to container centre

// Lift cylinders, re-aimed every frame.
const cylGeo = new THREE.CylinderGeometry(0.16, 0.16, 1, 16);
const rodGeo = new THREE.CylinderGeometry(0.1, 0.1, 1, 12);
const cylinders = [-0.62, 0.62].map((z) => {
  const barrel = new THREE.Mesh(cylGeo, steel);
  const rod = new THREE.Mesh(rodGeo, chrome);
  barrel.castShadow = rod.castShadow = true;
  stacker.add(barrel, rod);
  return { z, barrel, rod };
});
const up = new THREE.Vector3(0, 1, 0);
function aim(mesh, a, b) {
  const d = new THREE.Vector3().subVectors(b, a);
  mesh.position.copy(a).addScaledVector(d, 0.5);
  mesh.scale.set(1, d.length(), 1);
  mesh.quaternion.setFromUnitVectors(up, d.normalize());
}

/* ── truck ────────────────────────────────────────────────── */
const truck = new THREE.Group();
scene.add(truck);
const cabMat = mat(C.cab, 0.3, 0.15);
const truckWheels = [];
box(truck, [12.6, 0.22, 2.5], [0, 1.34, 0], dark); // trailer deck
for (const z of [-0.6, 0.6]) box(truck, [12.6, 0.42, 0.24], [0, 1.03, z], steel);
for (const x of [-3.5, -4.85, -6.2 + 0.2])
  for (const z of [-0.95, 0.95]) truckWheels.push(wheel(truck, 0.5, 0.62, [x, 0.5, z]));
box(truck, [0.3, 0.9, 2.0], [3.6, 0.6, 0], steel); // landing gear
box(truck, [0.3, 0.3, 2.5], [-6.3, 0.95, 0], mat("#c43a2b", 0.5, 0.1)); // rear lights bar
// Tractor.
box(truck, [5.6, 0.45, 1.2], [7.6, 0.9, 0], dark);
box(truck, [2.4, 2.85, 2.5], [9.15, 2.62, 0], cabMat);
box(truck, [2.36, 0.5, 2.52], [9.15, 4.25, 0], cabMat); // roof fairing
box(truck, [0.08, 1.05, 2.2], [10.37, 3.1, 0], glass); // windscreen
for (const z of [-1.26, 1.26]) box(truck, [1.0, 0.9, 0.04], [9.6, 3.1, z], glass); // side windows
box(truck, [0.12, 0.85, 1.6], [10.38, 1.75, 0], dark); // grille
box(truck, [0.2, 0.18, 2.5], [9.15, 3.85, 0], mat(C.orange, 0.4, 0.2)); // brand stripe
box(truck, [1.1, 0.55, 0.7], [7.3, 1.05, 1.0], chrome); // fuel tank
truckWheels.push(wheel(truck, 0.55, 0.5, [9.3, 0.55, -1.1]), wheel(truck, 0.55, 0.5, [9.3, 0.55, 1.1]));
for (const x of [6.3, 5.0]) for (const z of [-1.05, 1.05]) truckWheels.push(wheel(truck, 0.55, 0.62, [x, 0.55, z]));
const DECK_TOP = 1.45;

/* ── the container being moved ────────────────────────────── */
const cargo = container("brand");

/* ── timeline ─────────────────────────────────────────────── */
const R = 6.4; // reach: machine origin to container centre
const STACK_TOP_Y = CH * 1.5;
const MX0 = STACK_X - R; // working position at the stack
const MX1 = -0.6; // after backing out
function pose(t) {
  const mx = t < 11 ? tween(t, 2.2, 3.8, MX0, MX1) : tween(t, 11.8, 13.4, MX1, MX0);
  const psi = t < 8 ? tween(t, 3.8, 5.6, 0, Math.PI / 2) : tween(t, 10.2, 11.8, Math.PI / 2, 0);
  let cy;
  if (t < 7.6) cy = tween(t, 0.6, 2.2, STACK_TOP_Y, 7.0);
  else if (t < 9.3) cy = tween(t, 7.6, 9.3, 7.0, DECK_TOP + CH / 2);
  else if (t < 9.9) cy = tween(t, 9.3, 9.9, DECK_TOP + CH / 2, DECK_TOP + CH / 2 + 1.0, easeOut);
  else if (t < 11.8) cy = tween(t, 9.9, 10.4, DECK_TOP + CH / 2 + 1.0, 6.0);
  else cy = tween(t, 11.8, 13.4, 6.0, STACK_TOP_Y);
  const truckX = t < 9 ? tween(t, 4.6, 7.4, -44, MX1, easeOut) : tween(t, 9.9, 12.8, MX1, 50, easeIn);
  return { mx, psi, cy, truckX, attached: t < 9.3 };
}

let lastWheel = { m: 0, psi: 0, truck: 0 };
function update(t) {
  const p = pose(t);
  // Stacker pose.
  stacker.position.set(p.mx, 0, 0);
  stacker.rotation.y = -p.psi;
  // Boom IK: the tip sits HEAD_TO_CONTAINER above the container centre, R ahead of the machine origin.
  const dx = R - PIVOT.x;
  const dy = p.cy + HEAD_TO_CONTAINER - PIVOT.y;
  const theta = Math.atan2(dy, dx);
  const len = Math.hypot(dx, dy);
  boom.rotation.z = theta;
  inner.position.x = len - 3.3;
  head.position.set(len, 0, 0);
  head.rotation.z = -theta;
  for (const c of cylinders) {
    const a = new THREE.Vector3(0.2, 2.1, c.z);
    const b = new THREE.Vector3(PIVOT.x + 5.8 * Math.cos(theta), PIVOT.y + 5.8 * Math.sin(theta) - 0.55, c.z);
    const mid = a.clone().lerp(b, 0.55);
    aim(c.barrel, a, mid);
    aim(c.rod, mid, b);
  }
  // Wheels roll with the distance travelled; in the pivot turn the two sides counter-rotate.
  const ds = p.mx;
  const turn = p.psi * 2.4;
  for (const w of wheels) w.w.rotation.z = -(ds / w.r) - (w.side * turn) / w.r;
  // Truck.
  truck.position.set(p.truckX, 0, LANE_Z);
  for (const w of truckWheels) w.rotation.z = -(p.truckX / 0.53);
  // The moved container: on the spreader, then on the trailer.
  if (p.attached) {
    cargo.position.set(p.mx + R * Math.cos(p.psi), p.cy, R * Math.sin(p.psi));
    cargo.rotation.y = -p.psi + Math.PI / 2;
  } else {
    cargo.position.set(p.truckX, DECK_TOP + CH / 2, LANE_Z);
    cargo.rotation.y = 0;
  }
  // Camera: low and long, close to the reference's side view, with a slow sway on the loop's
  // own period so the loop point is seamless.
  const s = Math.sin((2 * Math.PI * t) / LOOP);
  if (PORTRAIT) {
    camera.position.set(Number(Q.get("cx") ?? 4) + s * 0.8, Number(Q.get("cy") ?? 7.5), 58);
    camera.lookAt(Number(Q.get("lx") ?? 2), Number(Q.get("ly") ?? 11.5), 2.6);
  } else {
    camera.position.set(Number(Q.get("cx") ?? 7) + s * 1.2, Number(Q.get("cy") ?? 5.6), Number(Q.get("cz") ?? 60));
    camera.lookAt(Number(Q.get("lx") ?? 0), Number(Q.get("ly") ?? 3.6), 2.6);
  }
  composer.render();
}

window.__meta = () => ({ duration: DURATION, loop: LOOP });
window.__seek = (t) => update(t);
window.__cover = () => update(1.0);
window.__errs = [];
addEventListener("error", (e) => window.__errs.push(String(e.message)));
update(Number(Q.get("t") ?? 0));
window.__ready = true;
