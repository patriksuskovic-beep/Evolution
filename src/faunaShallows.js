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
// SHALLOWS
// ===========================================================================

export function buildKrill() {
  const unit = 0.17;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 1.25, 0.95, 2.1, (x, y) => (y >= 1 ? '#ff8f7a' : y <= -1 ? '#ffd0a0' : '#ffb36b'));
  v.box(0, 0.9, 0.1, 1.6, 0.35, 1.6, '#ff7f6e');
  sideEye(v, 0.95, 0.35, 1.05, 1, { s: 0.42, white: '#fff7ea' });
  sideEye(v, -0.95, 0.35, 1.05, -1, { s: 0.42, white: '#fff7ea' });
  v.box(0.45, 1.2, 1.25, 0.16, 1.0, 0.16, '#ffd2a6');
  v.box(0.8, 1.05, 1.15, 0.14, 0.8, 0.14, '#ffd2a6');
  v.box(0, 0.45, -2.3, 0.5, 0.5, 0.75, '#ff8f7a');
  v.box(0, -0.4, -2.3, 0.5, 0.5, 0.75, '#ffb36b');
  g.box(0, 0.15, 0.0, 0.55, 0.34, 1.3, '#9ffcff');
  g.box(0, 0.25, -1.65, 0.36, 0.3, 0.55, '#9ffcff');
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.5,
    height: 0.45,
    length: 0.8,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      bob.position.y = Math.sin(t * 3.1 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 4.2 + ph) * 0.16;
      bob.rotation.y = Math.sin(t * (3.5 + speed * 3) + ph) * 0.2;
    },
    playAttack() {},
    playHurt() {},
  };
}

export function buildFry() {
  const unit = 0.18;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();

  v.ellipsoid(0, 0, 0, 1.4, 1.45, 2.7, (x, y, z) => {
    if (y <= -1) return '#fff1cc';
    if (y >= 1) return '#f7a93b';
    if (y === 0 && Math.abs(z) <= 2) return '#5ce6dc';
    return '#ffd166';
  });
  sideEye(v, 1.12, 0.3, 1.25, 1, { s: 0.66, brow: '#9b5a17' });
  sideEye(v, -1.12, 0.3, 1.25, -1, { s: 0.66, brow: '#9b5a17' });
  v.box(0, 0.1, 2.85, 0.75, 0.65, 0.45, '#f4a636');
  // dorsal fin
  v.box(0, 1.85, -0.15, 0.45, 0.85, 1.3, '#ff8b4a');
  v.box(0, 2.4, -0.45, 0.42, 0.55, 0.7, '#ffd166');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.8, 1.0, 0.9, '#f4a636');
  tv.box(0, 0, -1.05, 0.5, 2.1, 0.8, '#ff8b4a');
  tv.box(0, 0, -1.75, 0.48, 2.8, 0.7, '#ffb24d');
  tv.box(0, 0, -2.35, 0.44, 1.5, 0.6, '#ffd166');
  const tail = part(bob, unit, [0, 0, -2.45], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.55, -0.3, -0.1, 0.9, 0.34, 0.9, '#ff8b4a');
    f.box(side * 1.1, -0.62, -0.4, 0.8, 0.3, 0.75, '#ffd166');
    return part(bob, unit, [side * 1.2, -0.25, 1.0], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.62,
    height: 0.7,
    length: 1.25,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      bob.position.y = Math.sin(t * 2.8 + ph) * 0.07;
      bob.rotation.z = Math.sin(t * 2.1 + ph) * 0.05;
      swayTail(tail, t, speed, 0.45);
      const flap = Math.sin(t * (4 + speed * 3) + ph) * 0.35;
      finL.rotation.z = flap;
      finR.rotation.z = -flap;
    },
    playAttack() {},
    playHurt() {},
  };
}

export function buildNeedle() {
  const unit = 0.21;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 1.25, 1.3, 4.5, (x, y, z) => {
    if (y <= -1) return '#eef9ff';
    if (y >= 1) return '#1d4b88';
    if (y === 0 && Math.abs(z) <= 3) return '#ff5f6d';
    return z > 2 ? '#6fc3dc' : '#97d5e9';
  });
  v.box(0, 0.05, 4.9, 0.72, 0.62, 1.1, '#8fd0e4');
  v.box(0, 0.5, 4.4, 0.4, 0.3, 1.6, '#1d4b88');
  sideEye(v, 0.98, 0.5, 3.3, 1, { s: 0.7, brow: '#163a63' });
  sideEye(v, -0.98, 0.5, 3.3, -1, { s: 0.7, brow: '#163a63' });
  v.box(0, 1.7, 0.2, 0.45, 0.95, 1.7, '#ff5f6d');
  v.box(0, 2.25, -0.15, 0.42, 0.6, 1.0, '#ffb04e');
  v.box(0, 1.45, -2.6, 0.42, 0.7, 1.0, '#ff5f6d');

  // Lower jaw with a needle-toothed underbite
  const jv = new VoxelSet();
  jv.box(0, -0.25, 0.85, 1.75, 0.6, 2.0, '#2a6096');
  jv.box(0, -0.5, 0.7, 1.25, 0.3, 1.6, '#eaf8ff');
  for (const x of [-0.5, 0, 0.5]) jv.box(x, 0.25, 1.45, 0.25, 0.65, 0.26, '#fff8e6');
  for (const x of [-0.5, 0.5]) jv.box(x, 0.2, 0.75, 0.25, 0.5, 0.26, '#fff8e6');
  const jaw = part(bob, unit, [0, -0.7, 3.15], jv);
  for (const x of [-0.45, 0, 0.45]) v.box(x, -0.72, 4.75, 0.25, 0.5, 0.24, '#fff8e6');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.35, 0.95, 1.2, 1.0, '#2a6096');
  tv.box(0, 1.0, -1.15, 0.55, 2.0, 1.0, '#ff5f6d');
  tv.box(0, 2.15, -1.75, 0.48, 1.35, 0.8, '#ff8a5c');
  tv.box(0, -0.95, -1.2, 0.55, 2.1, 1.0, '#ff5f6d');
  tv.box(0, -2.05, -1.8, 0.48, 1.3, 0.8, '#ff8a5c');
  const tail = part(bob, unit, [0, 0, -4.2], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.6, -0.3, -0.25, 1.1, 0.36, 1.5, '#ff5f6d');
    f.box(side * 1.35, -0.6, -0.85, 0.9, 0.32, 1.1, '#ffb04e');
    return part(bob, unit, [side * 1.15, -0.25, 1.3], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.85,
    height: 1.0,
    length: 2.2,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      attackT = Math.max(0, attackT - dt * 3.4);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.6 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 1.9 + ph) * 0.04;
      tail.rotation.y = Math.sin(t * (5.5 + speed * 6) + ph) * (0.4 + speed * 0.25 + atk * 0.25);
      finL.rotation.z = Math.sin(t * 3.5 + ph) * 0.25 - atk * 0.3;
      finR.rotation.z = -Math.sin(t * 3.5 + ph) * 0.25 + atk * 0.3;
      jaw.rotation.x = 0.05 + atk * 0.6;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildCrab() {
  const unit = 0.25;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 3.2, 1.35, 2.7, (x, y, z) => {
    if (y <= -1) return '#ffe0ad';
    if (y >= 1) return (x + z + 20) % 3 === 0 ? '#e8492f' : '#ff8a5e';
    return (x * 2 + z + 30) % 5 === 0 ? '#ff7a54' : '#f25c3e';
  });
  // shell bumps
  for (const [x, z] of [[-1.5, -0.6], [0, 0.6], [1.5, -0.7]]) {
    v.box(x, 1.65, z, 0.6, 0.45, 0.6, '#c93b2c');
  }
  // Mouth plates
  v.box(0, -0.5, 2.72, 1.25, 0.45, 0.35, '#ffe0ad');
  // Eye stalks
  for (const side of [-1, 1]) {
    v.box(side * 1.2, 1.6, 1.5, 0.48, 0.95, 0.48, '#ff8a66');
    frontEye(v, side * 1.2, 2.3, 1.75, { s: 0.62 });
    v.box(side * 1.2, 2.68, 1.72, 0.7, 0.2, 0.3, '#9e2f2a');
  }
  // Legs
  for (const side of [-1, 1]) {
    for (const z of [-1.75, -0.1, 1.5]) {
      v.box(side * 3.45, -0.05, z, 1.3, 0.55, 0.62, '#c9472f');
      v.box(side * 4.1, -1.1, z, 0.64, 1.8, 0.56, '#ff815d');
      v.box(side * 4.4, -2.2, z + 0.15, 0.8, 0.5, 1.05, '#ffd9a6');
    }
  }

  function buildClaw(side) {
    const c = new VoxelSet();
    const cg = new VoxelSet();
    c.box(side * 0.65, -0.05, 0.5, 1.4, 1.0, 1.4, '#ff7a59');
    c.box(side * 1.0, 0.3, 1.5, 1.9, 1.5, 1.65, '#e64f3d');
    c.box(side * 0.6, 1.28, 2.35, 0.72, 0.68, 1.65, '#ff9a6e');
    c.box(side * 1.58, -0.5, 2.35, 0.72, 0.68, 1.75, '#c93b31');
    c.box(side * 0.52, 1.28, 3.32, 0.58, 0.52, 0.75, '#ffe3b8');
    c.box(side * 1.52, -0.5, 3.36, 0.58, 0.52, 0.75, '#ffe3b8');
    cg.box(side * 0.95, 0.65, 1.5, 0.3, 0.32, 0.75, '#ffb26b');
    return part(bob, unit, [side * 3.0, 0.15, 1.25], c, cg);
  }
  const clawL = buildClaw(1);
  const clawR = buildClaw(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.15,
    height: 1.0,
    length: 2.7,
    animate(t, dt, ctx = {}) {
      attackT = Math.max(0, attackT - dt * 2.8);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      const idle = Math.pow(Math.max(0, Math.sin(t * 1.3 + ph)), 8);
      const snap = Math.max(atk, idle * 0.7);
      bob.position.y = Math.sin(t * 2.2 + ph) * 0.035;
      bob.rotation.z = Math.sin(t * 1.4 + ph) * 0.025;
      clawL.rotation.y = -0.1 - snap * 0.35;
      clawR.rotation.y = 0.1 + snap * 0.35;
      clawL.rotation.x = -0.08 - snap * 0.28;
      clawR.rotation.x = -0.08 - snap * 0.28;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildPuffer() {
  const unit = 0.25;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;
  let hurtT = 0;

  v.ellipsoid(0, 0, 0, 2.7, 2.5, 2.7, (x, y, z) => {
    if (y <= -1) return '#fff2cc';
    if (y >= 1) {
      if ((Math.abs(x) === 1 && Math.abs(z) === 1) || (x === 2 && z === 0) || (x === 0 && z === 2)) return '#e8a12f';
      return '#ffd166';
    }
    return (x + z + 20) % 4 === 0 ? '#f2b142' : '#ffc957';
  });
  // puffer spikes (glowing tips)
  const up = [0, 1, 0];
  makeSpike(v, 0, 2.95, 0, ...up, '#ffe28a', '#f8ffb0', g, 0.95);
  for (const side of [-1, 1]) {
    makeSpike(v, side * 1.35, 2.55, 1.05, ...up, '#ffe28a', '#f8ffb0', g, 0.85);
    makeSpike(v, side * 1.35, 2.55, -1.05, ...up, '#ffe28a', '#f8ffb0', g, 0.85);
    makeSpike(v, side * 2.95, 0.55, 0, side, 0, 0, '#ffd166', '#f6ff9a', g, 0.85);
    makeSpike(v, side * 2.7, -0.65, 1.25, side, 0, 0, '#ffd166', '#f6ff9a', g, 0.8);
    makeSpike(v, side * 2.7, -0.65, -1.25, side, 0, 0, '#ffd166', '#f6ff9a', g, 0.8);
    makeSpike(v, side * 1.2, -2.35, -0.9, 0, -1, 0, '#ffe28a', '#f8ffb0', g, 0.75);
  }
  makeSpike(v, 0, -2.8, 0.4, 0, -1, 0, '#ffe28a', '#f8ffb0', g, 0.85);
  // face
  sideEye(v, 1.55, 0.95, 2.05, 1, { s: 0.86, brow: '#b06e1e' });
  sideEye(v, -1.55, 0.95, 2.05, -1, { s: 0.86, brow: '#b06e1e' });
  v.box(0, -0.5, 2.72, 0.8, 0.6, 0.5, '#ff8a5c');
  v.box(0, -0.82, 2.76, 1.2, 0.34, 0.42, '#fff0c2');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.85, 1.0, 0.85, '#f2a43a');
  tv.box(0, 0, -1.05, 0.5, 1.9, 0.8, '#ffb454');
  tv.box(0, 0, -1.7, 0.46, 2.5, 0.65, '#ffd166');
  const tail = part(bob, unit, [0, 0, -2.35], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.45, -0.15, -0.25, 0.9, 0.36, 0.95, '#ff9f43');
    f.box(side * 0.95, -0.4, -0.6, 0.7, 0.32, 0.75, '#ffd166');
    return part(bob, unit, [side * 2.25, -0.4, 0.35], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.15,
    height: 1.1,
    length: 1.7,
    animate(t, dt, ctx = {}) {
      attackT = Math.max(0, attackT - dt * 2.2);
      if (hurtT > 0) hurtT = Math.max(0, hurtT - dt * 1.5);
      const inflate = Math.sin(Math.min(1, attackT) * Math.PI) * 0.16 + hurtT * 0.1;
      bob.scale.setScalar(1 + inflate + Math.sin(t * 2.1 + ph) * 0.025);
      bob.position.y = Math.sin(t * 1.8 + ph) * 0.08;
      bob.rotation.z = Math.sin(t * 1.3 + ph) * 0.05;
      swayTail(tail, t, ctx.speed ?? 0.25, 0.3);
      const flap = Math.sin(t * 3.2 + ph) * 0.3;
      finL.rotation.z = flap;
      finR.rotation.z = -flap;
    },
    playAttack() { attackT = 1; hurtT = 1; },
    playHurt() { hurtT = 1; },
  };
}
