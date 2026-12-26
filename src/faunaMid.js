import * as THREE from 'three';
import {
  VoxelSet,
  MAT,
  part,
  sideEye,
  frontEye,
  pointLight,
  makeSpike,
  voxMesh,
  items,
  TAU,
  randPhase,
  addStatic,
  swayTail,
} from './faunaKit.js';

// ===========================================================================
// REEF DROP + TWILIGHT RIFT
// ===========================================================================

export function buildJelly() {
  const unit = 0.25;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const bell = new VoxelSet();
  bell.ellipsoid(0, 0.35, 0, 2.7, 2.0, 2.7, (x, y, z) => {
    if (y >= 2) return '#ffe0fd';
    if ((x + z + y + 40) % 5 === 0) return '#8bfbff';
    if (y <= -1) return '#9a5cff';
    return x > 0 ? '#ff7be5' : '#c86bff';
  }, (x, y) => y >= -1);
  addStatic(bob, null, bell, unit, { glowMaterial: MAT.glowSoft });

  // glowing nucleus
  const core = new VoxelSet();
  core.ellipsoid(0, 0.25, 0, 0.9, 0.8, 0.9, '#fff3a6');
  addStatic(bob, null, core, unit);

  // tentacles
  const tentacles = [];
  const xs = [-2.1, -1.05, 0, 1.05, 2.1];
  xs.forEach((x, i) => {
    const tv = new VoxelSet();
    const tg = new VoxelSet();
    const len = i === 2 ? 6 : i % 2 === 0 ? 5 : 4;
    for (let k = 0; k < len; k++) {
      const c = k < 2 ? '#ff7be5' : k < len - 1 ? '#c06bff' : '#7df9ff';
      const box = [x * 0.06 * k, -0.55 - k * 0.72, 0.12 * Math.sin(k * 1.3 + i), 0.42, 0.72, 0.42, c];
      if (k >= len - 1) tg.box(...box);
      else tv.box(...box);
    }
    tentacles.push({ i, node: part(bob, unit, [x, -0.55, 0], tv, tg), x });
  });
  // short fringe around the rim
  const fr = new VoxelSet();
  for (const [x, z] of [[-2.5, 0.9], [2.5, 0.9], [-2.5, -0.9], [2.5, -0.9], [-1.6, 2.0], [1.6, 2.0]]) {
    fr.box(x, -1.15, z, 0.38, 1.1, 0.38, '#b46cff');
  }
  addStatic(bob, fr, null, unit);
  const light = pointLight(bob, '#ff7be5', 11, 12, [0, 0.2, 0]);

  return {
    group: root,
    unit,
    radius: 1.15,
    height: 1.35,
    length: 1.6,
    animate(t, dt, ctx = {}) {
      const pulse = Math.sin(t * 2.2 + ph);
      bob.position.y = Math.sin(t * 1.45 + ph) * 0.2;
      bob.scale.set(1 + pulse * 0.035, 1 + pulse * 0.09, 1 + pulse * 0.035);
      bob.rotation.z = Math.sin(t * 0.9 + ph) * 0.06;
      tentacles.forEach(({ i, node, x }) => {
        node.rotation.x = Math.sin(t * 2.6 + i * 0.9 + ph) * 0.2;
        node.rotation.z = Math.sin(t * 1.9 + i * 1.1 + ph) * 0.12 + x * 0.02;
      });
      light.intensity = 9 + pulse * 4;
    },
    playAttack() {},
    playHurt() {},
  };
}

export function buildTurtle() {
  const unit = 0.27;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  // shell
  v.ellipsoid(0, 0.55, 0, 3.4, 1.5, 4.2, (x, y, z) => {
    if (y <= -1) return '#d9b56b';
    if ((x + 2 * z + 60) % 3 === 0) return '#2e744a';
    if ((x * z + 40) % 2 === 0) return '#3f8f5d';
    return '#63ad78';
  }, (x, y) => y >= -1);
  // belly
  v.ellipsoid(0, -0.72, 0, 2.95, 0.85, 3.75, (x, y, z) => (y <= -1 ? '#fff0c9' : '#f2d9a0'));
  // shell rim plates
  for (const side of [-1, 1]) {
    for (const z of [-2.6, -0.9, 0.8, 2.5]) {
      v.box(side * 3.05, 0.2, z, 0.6, 0.72, 1.3, '#d9b56b');
      v.box(side * 3.13, 0.2, z, 0.25, 0.36, 0.65, '#ffe4a6');
    }
  }
  // neck + head
  v.box(0, -0.25, 3.75, 1.8, 1.25, 1.25, '#4f9d6b');
  v.ellipsoid(0, -0.1, 4.95, 1.45, 1.3, 1.65, (x, y, z) => {
    if (y <= -1) return '#f2d9a0';
    if (y >= 1) return '#3f8a5c';
    return '#5aa877';
  });
  sideEye(v, 1.38, 0.3, 5.95, 1, { s: 0.66, brow: '#275a3e' });
  sideEye(v, -1.38, 0.3, 5.95, -1, { s: 0.66, brow: '#275a3e' });
  v.box(0, -0.72, 6.45, 0.85, 0.35, 0.4, '#2f6246');
  // barnacle details
  v.box(1.7, 1.95, 0.8, 0.55, 0.35, 0.55, '#d9b56b');
  v.box(-1.2, 2.0, -1.6, 0.5, 0.32, 0.5, '#d9b56b');

  function flipper(side, front) {
    const f = new VoxelSet();
    if (front) {
      f.box(side * 0.9, -0.05, -0.1, 2.0, 0.5, 1.75, '#3f9b84');
      f.box(side * 2.25, -0.15, -0.55, 1.8, 0.42, 1.55, '#54b89a');
      f.box(side * 3.3, -0.25, -0.95, 1.1, 0.34, 1.05, '#7fd9b6');
    } else {
      f.box(side * 0.7, -0.05, -0.25, 2.2, 0.45, 1.35, '#3f9b84');
      f.box(side * 1.9, -0.15, -0.85, 1.45, 0.36, 1.15, '#62c4a3');
      f.box(side * 2.65, -0.22, -1.25, 0.8, 0.3, 0.85, '#8ce2c1');
    }
    return part(bob, unit, [side * (front ? 2.9 : 2.45), -0.35, front ? 2.45 : -2.55], f);
  }
  const frontL = flipper(1, true);
  const frontR = flipper(-1, true);
  const rearL = flipper(1, false);
  const rearR = flipper(-1, false);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.4, 0.65, 0.55, 1.0, '#4f9d6b');
  const tail = part(bob, unit, [0, -0.2, -4.0], tv);

  // little jaw so bites read
  const jv = new VoxelSet();
  jv.box(0, -0.2, 0.55, 1.0, 0.36, 0.95, '#4f9d6b');
  jv.box(0, 0.02, 0.6, 0.65, 0.18, 0.8, '#f2d9a0');
  const jaw = part(bob, unit, [0, -1.05, 5.8], jv);
  addStatic(bob, v, null, unit);

  return {
    group: root,
    unit,
    radius: 1.7,
    height: 1.1,
    length: 3.5,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.3;
      attackT = Math.max(0, attackT - dt * 2.6);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      const row = Math.sin(t * (2.2 + speed * 2.2) + ph);
      bob.position.y = Math.sin(t * 1.8 + ph) * 0.08;
      bob.rotation.z = Math.sin(t * 1.2 + ph) * 0.04;
      frontL.rotation.z = row * 0.3;
      frontR.rotation.z = -row * 0.3;
      rearL.rotation.z = -row * 0.24;
      rearR.rotation.z = row * 0.24;
      frontL.rotation.y = -0.15 + row * 0.18;
      frontR.rotation.y = 0.15 - row * 0.18;
      tail.rotation.y = Math.sin(t * 2.6 + ph) * 0.25;
      jaw.rotation.x = 0.04 + atk * 0.55;
      bob.position.z = atk * 0.25;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildBarracuda() {
  const unit = 0.25;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 1.2, 1.35, 5.3, (x, y, z) => {
    if (y <= -1) return '#f3fbff';
    if (y >= 1) return z < 0 ? '#224965' : '#2d5c7d';
    if (y === 0 && Math.abs(z) <= 4) return '#ff5f6d';
    return (z + 20) % 3 === 0 ? '#7fbdd6' : '#a9d6e8';
  });
  v.box(0, 0.1, 5.8, 0.8, 0.7, 1.0, '#2d5c7d');
  v.box(0, 0.55, 4.95, 0.44, 0.3, 1.5, '#224965');
  sideEye(v, 1.0, 0.55, 3.55, 1, { s: 0.66, brow: '#16354c' });
  sideEye(v, -1.0, 0.55, 3.55, -1, { s: 0.66, brow: '#16354c' });
  // dorsal fins
  v.box(0, 2.15, 0.2, 0.5, 1.15, 1.65, '#2d5c7d');
  v.box(0, 2.95, -0.2, 0.45, 0.9, 0.95, '#3f7a9c');
  v.box(0, 1.7, -2.55, 0.45, 0.85, 0.95, '#3f7a9c');
  // gill line
  for (const side of [-1, 1]) {
    v.box(side * 1.02, -0.35, 2.2, 0.32, 0.75, 0.18, '#3e7a9c');
    v.box(side * 0.98, -0.35, 2.65, 0.32, 0.68, 0.18, '#3e7a9c');
  }
  // lower jaw
  const jv = new VoxelSet();
  jv.box(0, -0.25, 0.85, 1.55, 0.58, 2.1, '#7fbdd6');
  jv.box(0, -0.5, 0.75, 1.1, 0.28, 1.7, '#f3fbff');
  for (const x of [-0.42, 0, 0.42]) jv.box(x, 0.22, 1.55, 0.25, 0.62, 0.26, '#fff8e6');
  for (const x of [-0.42, 0.42]) jv.box(x, 0.2, 0.8, 0.25, 0.5, 0.26, '#fff8e6');
  const jaw = part(bob, unit, [0, -0.72, 3.65], jv);
  for (const x of [-0.38, 0, 0.38]) v.box(x, -0.72, 5.35, 0.25, 0.52, 0.24, '#fff8e6');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.45, 1.0, 1.3, 1.15, '#25506e');
  tv.box(0, 1.0, -1.25, 0.55, 1.85, 1.1, '#ff5f6d');
  tv.box(0, 2.1, -1.8, 0.5, 1.35, 0.8, '#ff8a6b');
  tv.box(0, -0.95, -1.3, 0.55, 2.0, 1.1, '#ff5f6d');
  tv.box(0, -2.05, -1.85, 0.5, 1.3, 0.8, '#ff8a6b');
  const tail = part(bob, unit, [0, 0, -4.8], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.6, -0.25, -0.3, 1.15, 0.34, 1.35, '#ff5f6d');
    f.box(side * 1.35, -0.5, -0.85, 0.85, 0.3, 1.0, '#ffb04e');
    return part(bob, unit, [side * 1.1, -0.35, 1.45], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, null, unit);

  return {
    group: root,
    unit,
    radius: 1.05,
    height: 1.15,
    length: 3.3,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.6;
      attackT = Math.max(0, attackT - dt * 3.8);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.9 + ph) * 0.05;
      bob.rotation.z = Math.sin(t * 2.1 + ph) * 0.035;
      bob.position.z = atk * 0.3;
      tail.rotation.y = Math.sin(t * (5.8 + speed * 6.5) + ph) * (0.42 + speed * 0.25 + atk * 0.2);
      finL.rotation.z = Math.sin(t * 4 + ph) * 0.25 - atk * 0.35;
      finR.rotation.z = -Math.sin(t * 4 + ph) * 0.25 + atk * 0.35;
      jaw.rotation.x = 0.05 + atk * 0.62;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildEel() {
  const unit = 0.23;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 1.55, 1.45, 2.0, (x, y, z) => {
    if (y <= -1) return '#e8f5a2';
    if (y >= 1) return '#1e5c44';
    if (y === 0) return '#b9e05a';
    return '#3f9a5c';
  });
  v.box(0, 0.75, 0.1, 0.6, 0.4, 2.8, '#143f30');
  sideEye(v, 1.32, 0.5, 0.65, 1, { s: 0.7, brow: '#123a2b' });
  sideEye(v, -1.32, 0.5, 0.65, -1, { s: 0.7, brow: '#123a2b' });
  g.box(0, 1.58, 0.1, 0.44, 0.36, 1.25, '#ffe45c');
  g.box(0, 1.22, 1.3, 0.34, 0.28, 0.55, '#ffe45c');
  // upper teeth
  for (const x of [-0.55, 0, 0.55]) v.box(x, -0.65, 1.9, 0.28, 0.55, 0.28, '#fffbe8');
  // lower jaw
  const jv = new VoxelSet();
  jv.box(0, -0.25, 0.9, 2.3, 0.65, 1.75, '#2a6b4c');
  jv.box(0, -0.02, 0.85, 1.7, 0.28, 1.35, '#ff8fa8');
  for (const x of [-0.65, 0, 0.65]) jv.box(x, 0.3, 1.45, 0.28, 0.5, 0.28, '#fffbe8');
  const jaw = part(bob, unit, [0, -0.82, 1.35], jv);
  // side fins
  for (const side of [-1, 1]) {
    v.box(side * 1.95, -0.35, 0.55, 0.9, 0.3, 1.1, '#d5ee6b');
    v.box(side * 2.45, -0.55, 0.1, 0.6, 0.26, 0.8, '#9fcf52');
  }
  addStatic(bob, v, g, unit);

  // body chain
  const segments = [];
  let prev = root;
  for (let i = 0; i < 5; i++) {
    const seg = new THREE.Group();
    seg.position.set(0, 0, -(i === 0 ? 1.8 : 2.05) * unit);
    prev.add(seg);
    prev = seg;
    segments.push(seg);
    const sv = new VoxelSet();
    const sg = new VoxelSet();
    const shrink = 1 - i * 0.09;
    const base = i % 2 === 0 ? '#2f7d54' : '#3f9a5c';
    sv.box(0, 0, -0.95, 2.0 * shrink, 1.5 * shrink, 2.05, base);
    sv.box(0, -0.55 * shrink, -0.95, 1.55 * shrink, 0.42, 2.0, '#d9ee8e');
    sv.box(0, 0.35 * shrink, -0.95, 1.6 * shrink, 0.45, 1.9, i % 2 === 0 ? '#256a48' : '#2f7d54');
    sg.box(0, 0.96 * shrink, -0.95, 0.4, 0.32, 0.95, '#ffe45c');
    if (i % 2 === 1) sg.box(0.85 * shrink, 0.2, -0.95, 0.28, 0.32, 0.55, '#ffe45c');
    addStatic(seg, sv, sg, unit);
  }
  // tail fin on the last segment
  const last = segments[segments.length - 1];
  const tv = new VoxelSet();
  tv.box(0, 0, -0.55, 1.0, 0.9, 1.0, '#2f7d54');
  tv.box(0, 0.4, -1.3, 0.5, 1.8, 0.9, '#ffd166');
  tv.box(0, -0.4, -1.5, 0.5, 2.2, 0.9, '#c6e85a');
  tv.box(0, 0, -2.1, 0.45, 1.2, 0.7, '#ffd166');
  part(last, unit, [0, 0, -1.9], tv);
  pointLight(bob, '#ffe45c', 7, 8, [0, 0.6, 0.5]);

  return {
    group: root,
    unit,
    radius: 1.0,
    height: 0.95,
    length: 3.5,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      attackT = Math.max(0, attackT - dt * 3.6);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      const freq = 4.6 + speed * 3.5;
      bob.position.y = Math.sin(t * 2.2 + ph) * 0.05;
      bob.rotation.z = Math.sin(t * 2.8 + ph) * 0.05;
      jaw.rotation.x = 0.05 + atk * 0.65;
      segments.forEach((seg, i) => {
        seg.rotation.y = Math.sin(t * freq - i * 0.72 + ph) * (0.15 + i * 0.035) * (0.75 + speed * 0.45);
      });
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildAngler() {
  const unit = 0.27;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, -0.4, 2.8, 2.4, 3.2, (x, y, z) => {
    if (y <= -1) return '#a78bfa';
    if (y >= 1) return (x + z + 30) % 4 === 0 ? '#3c1c70' : '#2c1852';
    return (x + 2 * z + 40) % 5 === 0 ? '#6d36b8' : '#5b2b9a';
  });
  sideEye(v, 1.82, 0.75, 1.65, 1, { s: 0.64, brow: '#1b0d36' });
  sideEye(v, -1.82, 0.75, 1.65, -1, { s: 0.64, brow: '#1b0d36' });
  // glow speckles on the flanks
  for (const side of [-1, 1]) {
    for (const [z, y] of [[-2.5, 0.5], [-1.4, 0.9], [-0.3, 0.4], [-2.0, -0.3]]) {
      const bx = 2.8 * Math.sqrt(Math.max(0.05, 1 - (y / 2.4) ** 2 - ((z + 0.4) / 3.2) ** 2));
      g.box(side * (bx + 0.02), y, z, 0.36, 0.36, 0.52, '#7df9ff');
    }
  }
  // upper lip + upper fangs
  v.box(0, -0.8, 2.35, 3.9, 0.7, 1.35, '#1b0d36');
  v.box(0, 0.1, 2.55, 3.1, 0.55, 0.9, '#3c1c70');
  for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) v.box(x, -1.35, 2.82, 0.38, 1.05, 0.42, '#fff1d6');

  // giant lower jaw
  const jv = new VoxelSet();
  jv.box(0, -0.35, 1.35, 4.6, 1.0, 2.7, '#35205f');
  jv.box(0, -0.65, 0.9, 2.9, 0.42, 1.75, '#8c6ad6');
  jv.box(0, 0.08, 1.15, 3.7, 0.34, 2.25, '#ff7c9f');
  for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) jv.box(x, 0.6, 2.25, 0.38, 1.15, 0.42, '#fff1d6');
  for (const side of [-1, 1]) jv.box(side * 2.25, 0.0, 1.6, 0.4, 0.7, 2.3, '#1b0d36');
  const jaw = part(bob, unit, [0, -1.7, 1.25], jv);

  // lure
  const lv = new VoxelSet();
  const lg = new VoxelSet();
  lv.box(0, 0.55, 0.2, 0.36, 1.15, 0.36, '#2b3b8c');
  lv.box(0, 1.4, 0.65, 0.34, 0.95, 0.34, '#3e59b5');
  lv.box(0, 2.05, 1.25, 0.32, 0.65, 0.55, '#5b7bdb');
  lg.box(0, 2.25, 2.05, 1.15, 1.15, 1.15, '#7df9ff');
  lg.box(0, 2.25, 2.72, 0.6, 0.6, 0.6, '#ffffff');
  const lure = part(bob, unit, [0, 2.05, 1.45], lv, lg);
  const light = pointLight(lure, '#7df9ff', 22, 16, [0, 2.25, 2.2]);

  // tail + fins
  const tv = new VoxelSet();
  tv.box(0, 0, -0.35, 1.05, 1.4, 1.05, '#35205f');
  tv.box(0, 0.4, -1.15, 0.55, 2.2, 1.0, '#5b2b9a');
  tv.box(0, 0, -1.85, 0.5, 2.8, 0.8, '#8c4fd6');
  tv.box(0, -0.4, -2.45, 0.46, 1.6, 0.65, '#c084fc');
  const tail = part(bob, unit, [0, 0, -3.25], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.85, -0.3, -0.5, 1.65, 0.42, 1.85, '#4c2490');
    f.box(side * 1.95, -0.55, -1.2, 1.25, 0.36, 1.25, '#7b3fc4');
    f.box(side * 2.65, -0.7, -1.65, 0.65, 0.3, 0.7, '#7df9ff');
    return part(bob, unit, [side * 2.45, -0.85, -0.6], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.3,
    height: 1.75,
    length: 2.5,
    animate(t, dt, ctx = {}) {
      attackT = Math.max(0, attackT - dt * 2.6);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 1.9 + ph) * 0.07;
      bob.rotation.z = Math.sin(t * 1.5 + ph) * 0.035;
      bob.position.z = atk * 0.35;
      jaw.rotation.x = 0.08 + Math.sin(t * 1.4) * 0.03 + atk * 0.66;
      tail.rotation.y = Math.sin(t * (4.4 + (ctx.speed ?? 0.4) * 4) + ph) * (0.34 + atk * 0.25);
      lure.rotation.z = Math.sin(t * 1.9 + ph) * 0.16;
      lure.rotation.x = Math.sin(t * 1.4 + ph) * 0.1;
      finL.rotation.z = Math.sin(t * 3 + ph) * 0.22 - atk * 0.25;
      finR.rotation.z = -Math.sin(t * 3 + ph) * 0.22 + atk * 0.25;
      light.intensity = 20 + Math.sin(t * 3 + ph) * 5;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}
