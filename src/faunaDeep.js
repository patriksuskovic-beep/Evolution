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
// TWILIGHT RIFT HUNTERS
// ===========================================================================

export function buildShark() {
  const unit = 0.31;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 2.2, 2.25, 5.2, (x, y, z) => {
    if (y <= -1) return '#eef6fa';
    if (y >= 1) return z > 2.5 ? '#2f6888' : '#275775';
    if (y === 0 && Math.abs(z) <= 4) return (z + 20) % 2 === 0 ? '#3f86a6' : '#4d94b2';
    return '#397c9c';
  });
  // dorsal fin
  v.box(0, 2.95, 0.0, 0.78, 1.25, 2.8, '#2b5e7e');
  v.box(0, 3.85, -0.45, 0.68, 1.15, 1.9, '#336d90');
  v.box(0, 4.65, -0.85, 0.56, 0.95, 1.0, '#3b7d9f');
  // small second dorsal + anal fin
  v.box(0, 1.85, -3.0, 0.5, 0.8, 1.0, '#2f6484');
  v.box(0, -1.9, -2.8, 0.5, 0.8, 1.0, '#336d90');
  // eyes + brows
  sideEye(v, 1.72, 0.65, 3.45, 1, { s: 0.72, white: '#dcecf2', brow: '#17374d' });
  sideEye(v, -1.72, 0.65, 3.45, -1, { s: 0.72, white: '#dcecf2', brow: '#17374d' });
  // gills
  for (const side of [-1, 1]) {
    for (const z of [1.15, 1.65, 2.15]) {
      v.box(side * 2.08, -0.4, z, 0.38, 0.9, 0.18, '#1c3e57');
    }
  }
  // mouth + teeth
  v.box(0, -1.3, 3.95, 2.9, 0.6, 1.75, '#ff8fa3');
  v.box(0, -1.02, 4.45, 2.5, 0.36, 0.9, '#1c3e57');
  for (const x of [-0.95, -0.48, 0, 0.48, 0.95]) {
    v.box(x, -1.15, 4.68, 0.3, 0.58, 0.3, '#fffdf2');
    v.box(x * 0.86, -1.6, 4.62, 0.28, 0.46, 0.3, '#fffdf2');
  }
  // battle scars
  v.box(0.8, 1.55, -0.6, 0.3, 0.28, 0.8, '#8fc3d8');
  v.box(-0.55, 1.85, -1.6, 0.28, 0.25, 0.6, '#8fc3d8');

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 1.1, -0.4, -0.5, 2.2, 0.46, 2.0, '#356f8f');
    f.box(side * 2.45, -0.7, -1.25, 1.5, 0.38, 1.5, '#3f82a4');
    f.box(side * 3.15, -0.9, -1.75, 0.75, 0.32, 0.85, '#1c3e57');
    return part(bob, unit, [side * 2.0, -0.8, 1.7], f);
  }
  const finL = fin(1);
  const finR = fin(-1);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.45, 1.25, 1.5, 1.2, '#2b5e7e');
  tv.box(0, 1.05, -1.35, 0.62, 2.25, 1.15, '#2f6889');
  tv.box(0, 2.25, -1.95, 0.56, 1.8, 0.9, '#3a7a9c');
  tv.box(0, -1.1, -1.5, 0.62, 2.4, 1.15, '#2c6182');
  tv.box(0, -2.25, -2.0, 0.56, 1.55, 0.9, '#3a7a9c');
  const tail = part(bob, unit, [0, 0, -4.75], tv);

  // hinged lower jaw for snapping
  const jv = new VoxelSet();
  jv.box(0, -0.2, 0.75, 2.7, 0.55, 1.8, '#3a7c9b');
  jv.box(0, 0.05, 0.95, 2.2, 0.3, 1.4, '#ff9eb0');
  for (const x of [-0.95, -0.48, 0, 0.48, 0.95]) jv.box(x, 0.38, 1.55, 0.28, 0.5, 0.3, '#fffdf2');
  const jaw = part(bob, unit, [0, -1.55, 3.2], jv);
  addStatic(bob, v, null, unit);

  return {
    group: root,
    unit,
    radius: 1.7,
    height: 2.0,
    length: 4.2,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      attackT = Math.max(0, attackT - dt * 3.2);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.1 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 1.7 + ph) * 0.035;
      bob.position.z = atk * 0.45;
      tail.rotation.y = Math.sin(t * (4.5 + speed * 5) + ph) * (0.36 + speed * 0.24 + atk * 0.2);
      tail.rotation.x = Math.sin(t * 2.2 + ph) * 0.03;
      finL.rotation.z = Math.sin(t * 3 + ph) * 0.2 - atk * 0.3;
      finR.rotation.z = -Math.sin(t * 3 + ph) * 0.2 + atk * 0.3;
      jaw.rotation.x = 0.04 + Math.sin(t * 1.4) * 0.025 + atk * 0.68;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildSquid() {
  const unit = 0.28;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  // mantle
  v.ellipsoid(0, 0, -2.0, 1.9, 1.8, 3.2, (x, y, z) => {
    if (y <= -1) return '#efc4ff';
    if (y >= 1) return (x + z + 30) % 3 === 0 ? '#ff8be8' : '#8b3fe0';
    return (x + z + 30) % 4 === 0 ? '#d98cff' : '#b44cff';
  });
  // head
  v.ellipsoid(0, 0, 1.25, 1.65, 1.55, 1.55, (x, y, z) => {
    if (y <= -1) return '#ffd1f7';
    if (y >= 1) return '#a23bd8';
    return '#d46bff';
  });
  // tail fins
  for (const side of [-1, 1]) {
    v.box(side * 1.65, 0, -5.1, 2.4, 0.52, 1.5, '#ff7be5');
    v.box(side * 2.85, 0, -5.55, 0.8, 0.44, 0.85, '#ffb0f0');
  }
  v.box(0, 0, -5.75, 1.1, 0.5, 1.35, '#ff7be5');
  sideEye(v, 1.62, 0.4, 1.9, 1, { s: 1.0, brow: '#5a1a9f' });
  sideEye(v, -1.62, 0.4, 1.9, -1, { s: 1.0, brow: '#5a1a9f' });
  // mantle glow spots
  for (const z of [-4.2, -2.9, -1.6, -0.3, 1.0]) {
    const bx = 1.9 * Math.sqrt(Math.max(0.04, 1 - ((z + 2) / 3.2) ** 2));
    for (const side of [-1, 1]) g.box(side * (bx + 0.02), 0.85, z, 0.36, 0.4, 0.62, '#7df9ff');
  }
  // mantle crest
  v.box(0, 1.9, -2.1, 0.5, 0.62, 2.4, '#7a2bd6');
  addStatic(bob, v, g, unit);
  const light = pointLight(bob, '#b86bff', 13, 13, [0, 0.3, 0.8]);

  // tentacles reaching forward
  const tentacles = [];
  const xs = [-1.45, -0.75, 0, 0.75, 1.45];
  xs.forEach((x, i) => {
    const tv = new VoxelSet();
    const tg = new VoxelSet();
    const outer = x / 1.45;
    for (let k = 0; k < 5; k++) {
      const tx = outer * (0.1 * k + 0.06 * k * k);
      const ty = -0.18 * k * k - Math.abs(outer) * 0.12 * k + (i === 2 ? 0.15 : 0);
      const tz = 0.5 + k * 0.86;
      const c = k < 2 ? '#e05cff' : k < 4 ? '#ff8be8' : '#7df9ff';
      if (k >= 3) tg.box(tx, ty, tz, 0.44, 0.44, 0.74, k === 4 ? '#b8fdff' : c);
      else tv.box(tx, ty, tz, 0.48, 0.48, 0.76, c);
    }
    tentacles.push({ i, node: part(bob, unit, [x, i === 2 ? 0.1 : 0.3, 2.75], tv, tg), outer });
  });

  return {
    group: root,
    unit,
    radius: 1.5,
    height: 1.25,
    length: 3.8,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      attackT = Math.max(0, attackT - dt * 3.2);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.2 + ph) * 0.08;
      bob.rotation.z = Math.sin(t * 1.8 + ph) * 0.06;
      bob.rotation.x = Math.sin(t * 1.6 + ph) * 0.04 + atk * 0.12;
      bob.position.z = atk * 0.35;
      tentacles.forEach(({ i, node, outer }) => {
        node.rotation.x = -0.04 + Math.sin(t * 2.8 + i * 0.9 + ph) * 0.16 - atk * 0.42;
        node.rotation.y = Math.sin(t * 2.2 + i * 1.2 + ph) * 0.18 + outer * (0.12 + atk * 0.22);
      });
      light.intensity = 11 + Math.sin(t * 2.7 + ph) * 3;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}
