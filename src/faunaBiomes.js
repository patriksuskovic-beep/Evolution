import * as THREE from 'three';
import {
  VoxelSet,
  MAT,
  part,
  sideEye,
  frontEye,
  makeSpike,
  TAU,
  randPhase,
  addStatic,
  swayTail,
} from './faunaKit.js';

// ===========================================================================
// KELP CANOPY · CORAL LABYRINTH · OPEN BLUE · EMBER VENT FIELDS
// ===========================================================================

// ---------------------------------------------------------------------------
// Dart Minnow — quick silver schooler of the kelp canopy
// ---------------------------------------------------------------------------
export function buildMinnow() {
  const unit = 0.155;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 1.0, 1.15, 2.55, (x, y, z) => {
    if (y >= 1) return '#3f7fb5';
    if (y <= -1) return '#eefbff';
    if (y === 0 && Math.abs(z) < 2) return z % 2 === 0 ? '#ffe08a' : '#ffd166';
    return z > 0 ? '#a9daf0' : '#c6e8f7';
  });
  sideEye(v, 0.82, 0.42, 1.55, 1, { s: 0.56, brow: '#1f4a6b' });
  sideEye(v, -0.82, 0.42, 1.55, -1, { s: 0.56, brow: '#1f4a6b' });
  v.box(0, 1.18, -0.25, 0.36, 0.68, 1.15, '#356f9f');
  v.box(0, 0.25, 2.45, 0.55, 0.32, 0.4, '#d7f4ff');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.35, 0.6, 0.86, 0.8, '#4f8fc0');
  tv.box(0, 0.72, -1.05, 0.34, 1.25, 0.8, '#7fbfe4');
  tv.box(0, -0.72, -1.05, 0.34, 1.25, 0.8, '#7fbfe4');
  const tail = part(bob, unit, [0, 0, -2.2], tv);

  const finL = part(bob, unit, [0.9, -0.3, 0.8], (() => {
    const f = new VoxelSet();
    f.box(0.45, -0.25, -0.2, 0.9, 0.28, 0.75, '#ffd166');
    return f;
  })());
  const finR = part(bob, unit, [-0.9, -0.3, 0.8], (() => {
    const f = new VoxelSet();
    f.box(-0.45, -0.25, -0.2, 0.9, 0.28, 0.75, '#ffd166');
    return f;
  })());
  g.box(0, 0.2, -1.4, 0.3, 0.24, 0.5, '#bff6ff');
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.5,
    height: 0.5,
    length: 1.1,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      bob.position.y = Math.sin(t * 3.6 + ph) * 0.05;
      bob.rotation.z = Math.sin(t * 2.7 + ph) * 0.1;
      swayTail(tail, t, speed + 0.3, 0.5);
      const flap = Math.sin(t * (6 + speed * 4) + ph) * 0.32;
      finL.rotation.z = flap;
      finR.rotation.z = -flap;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Kelp Grazer — gentle moss-backed browser
// ---------------------------------------------------------------------------
export function buildGrazer() {
  const unit = 0.3;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 3.0, 2.0, 4.3, (x, y, z) => {
    if (y <= -1) return '#d9e6b4';
    if (y >= 1) {
      if ((x * 2 + z * 3 + 70) % 5 === 0) return '#8fce6c';
      if ((x + z + 70) % 3 === 0) return '#3f8f6a';
      return '#57a979';
    }
    return z > 1 ? '#6bb78c' : '#4f9d7c';
  });
  // mossy back clumps
  const mossSpots = [
    [-1.2, 2.0, 0.6, 0.7, 0.5, 1.3, '#7cc267'],
    [1.0, 2.1, -1.4, 0.8, 0.5, 1.4, '#93d474'],
    [0.2, 2.15, 1.2, 0.6, 0.45, 1.0, '#6bb85f'],
    [-0.4, 1.95, -2.4, 0.7, 0.45, 1.0, '#86ca6a'],
  ];
  for (const s of mossSpots) v.box(...s);
  // head + snout
  v.ellipsoid(0, -0.2, 4.0, 2.0, 1.65, 1.75, (x, y) => (y <= -1 ? '#d9e6b4' : y >= 1 ? '#4f9d7c' : '#62b18a'));
  v.ellipsoid(0, -0.55, 5.25, 1.45, 1.1, 1.05, (x, y) => (y <= -1 ? '#e6efc7' : '#5fae86'));
  sideEye(v, 1.55, 0.35, 4.75, 1, { s: 0.66, brow: '#2e6b52' });
  sideEye(v, -1.55, 0.35, 4.75, -1, { s: 0.66, brow: '#2e6b52' });
  // little tusks and nostrils
  v.box(0.62, -0.9, 6.05, 0.26, 0.5, 0.3, '#f5f0d8');
  v.box(-0.62, -0.9, 6.05, 0.26, 0.5, 0.3, '#f5f0d8');
  v.box(0.35, -0.35, 6.2, 0.3, 0.22, 0.2, '#2f6b53');
  v.box(-0.35, -0.35, 6.2, 0.3, 0.22, 0.2, '#2f6b53');
  // kelp strands caught on its back
  v.box(0.9, 2.6, 0.8, 0.3, 1.1, 0.3, '#7bc96f');
  v.box(0.55, 2.95, 0.95, 0.34, 0.5, 0.45, '#b4e284');

  function flipper(side, front) {
    const f = new VoxelSet();
    f.box(side * 0.8, -0.15, -0.1, 1.5, 0.5, 1.5, '#4f9d7c');
    f.box(side * 1.9, -0.28, -0.45, 1.25, 0.42, 1.15, '#3f8a70');
    f.box(side * 2.7, -0.34, -0.75, 0.7, 0.34, 0.8, '#2f7563');
    return part(bob, unit, [side * (front ? 2.55 : 2.3), -0.7, front ? 2.3 : -2.6], f);
  }
  const flL = flipper(1, true);
  const flR = flipper(-1, true);
  const blL = flipper(1, false);
  const blR = flipper(-1, false);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 1.25, 0.5, 1.2, '#3f8a70');
  tv.box(0, 0, -1.1, 2.1, 0.42, 1.0, '#57a979');
  tv.box(0, 0, -1.75, 2.6, 0.36, 0.75, '#7cc267');
  const tail = part(bob, unit, [0, 0, -4.0], tv);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.55,
    height: 1.5,
    length: 3.9,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.3;
      const row = Math.sin(t * (1.6 + speed * 2.2) + ph);
      bob.position.y = Math.sin(t * 1.3 + ph) * 0.12;
      bob.rotation.z = Math.sin(t * 0.9 + ph) * 0.05;
      bob.rotation.x = Math.sin(t * 0.7 + ph * 1.4) * 0.03;
      flL.rotation.z = row * 0.24;
      flR.rotation.z = -row * 0.24;
      blL.rotation.z = -row * 0.2;
      blR.rotation.z = row * 0.2;
      blL.rotation.x = row * 0.16;
      blR.rotation.x = row * 0.16;
      tail.rotation.x = Math.sin(t * 1.9 + ph) * 0.22;
      tail.rotation.y = row * 0.15;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Kelp Mantis — jade ambusher with hammer claws
// ---------------------------------------------------------------------------
export function buildMantis() {
  const unit = 0.22;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  let attackT = 0;
  const v = new VoxelSet();
  const g = new VoxelSet();

  // segmented body
  v.ellipsoid(0, 0, -0.2, 1.15, 1.35, 3.3, (x, y, z) => {
    const seg = Math.floor((z + 4) / 0.95);
    if (y >= 1) return seg % 2 === 0 ? '#2c8a66' : '#37a376';
    if (y <= -1) return '#d7e9a8';
    if (seg % 2 === 0) return '#4fbf7f';
    return '#3aa66a';
  });
  // orange racing stripe + tail spots
  for (let z = -2.7; z <= 1.6; z += 0.9) v.box(0, 1.28, z, 0.42, 0.26, 0.55, '#ffb347');
  // head / carapace shield
  v.box(0, 0.35, 2.95, 1.9, 1.25, 1.1, '#2f946c');
  v.box(0, 0.95, 2.85, 1.35, 0.45, 0.8, '#63d08f');
  // stalk eyes
  for (const side of [-1, 1]) {
    v.box(side * 0.62, 1.75, 2.9, 0.28, 1.05, 0.28, '#3aa66a');
    v.box(side * 0.62, 2.4, 2.95, 0.55, 0.55, 0.55, '#f4fff2');
    v.box(side * 0.62 + side * 0.14, 2.4, 3.22, 0.3, 0.34, 0.22, '#07111c');
  }
  // antennae
  v.box(0.5, 1.35, 3.7, 0.16, 0.16, 1.3, '#ffb347');
  v.box(-0.5, 1.45, 3.6, 0.16, 0.16, 1.2, '#ffb347');
  // walking legs
  for (let i = 0; i < 3; i++) {
    for (const side of [-1, 1]) {
      const z = 0.9 - i * 1.15;
      v.box(side * 1.35, -1.15, z, 0.85, 0.3, 0.32, '#2c7f62');
      v.box(side * 1.85, -1.65, z + 0.1, 0.28, 0.85, 0.28, '#3a9470');
    }
  }

  // raptorial claws
  function claw(side) {
    const c = new VoxelSet();
    const cg = new VoxelSet();
    c.box(side * 0.55, 0.1, 0.45, 0.85, 0.85, 1.1, '#37a376');
    c.box(side * 0.7, 0.15, 1.25, 1.0, 1.0, 1.0, '#4fbf7f');
    c.box(side * 0.78, 1.0, 1.55, 1.15, 0.62, 1.15, '#ffd166');
    c.box(side * 0.78, -0.55, 1.55, 1.05, 0.5, 1.05, '#ffb347');
    cg.box(side * 0.78, 1.35, 1.65, 0.5, 0.28, 0.6, '#fff6c2');
    cg.box(side * 0.78, -0.84, 1.65, 0.42, 0.24, 0.55, '#ffe08a');
    return part(bob, unit, [side * 1.05, -0.1, 1.9], c, cg);
  }
  const clawL = claw(1);
  const clawR = claw(-1);

  // tail fan
  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 1.2, 1.0, 0.9, '#2f946c');
  tv.box(0, 0.7, -0.95, 0.6, 0.85, 0.9, '#ffb347');
  tv.box(0, -0.7, -0.95, 0.6, 0.85, 0.9, '#ffb347');
  tv.box(0, 0, -1.1, 0.7, 0.6, 0.8, '#63d08f');
  const tail = part(bob, unit, [0, 0, -3.2], tv);
  g.box(0, 0.2, 0.2, 0.5, 0.45, 0.6, '#b9ffb0');
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.0,
    height: 1.2,
    length: 3.1,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      attackT = Math.max(0, attackT - dt * 4.2);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 3.2 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 2.3 + ph) * 0.05;
      const idle = Math.sin(t * 2.6 + ph) * 0.16;
      clawL.rotation.x = -0.35 - idle - atk * 0.9;
      clawR.rotation.x = -0.35 + idle - atk * 0.9;
      clawL.rotation.z = 0.12 - atk * 0.3;
      clawR.rotation.z = -0.12 + atk * 0.3;
      bob.position.z = atk * 0.3;
      tail.rotation.x = Math.sin(t * (2.4 + speed * 2) + ph) * 0.3 - atk * 0.4;
      tail.rotation.y = Math.sin(t * 1.7 + ph) * 0.2;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Coral Parrot — jewel-bright reef grazer
// ---------------------------------------------------------------------------
export function buildParrot() {
  const unit = 0.2;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 1.55, 1.8, 2.75, (x, y, z) => {
    if (y <= -1) return '#ffe1b8';
    if (y >= 1) return (x + z + 40) % 3 === 0 ? '#5fe0cf' : '#22b7ad';
    if ((x + z + 40) % 4 === 0) return '#ffcf66';
    if (x > 0) return '#ff8f5c';
    return '#ff6f91';
  });
  // back scales
  for (let z = -1.8; z <= 1.2; z += 1.0) {
    v.box(0, 1.85, z, 0.75, 0.35, 0.7, z % 2 ? '#5fe0cf' : '#9cf2e6');
  }
  // head + beak
  v.ellipsoid(0, 0.25, 2.85, 1.3, 1.25, 1.25, (x, y) => (y >= 1 ? '#22b7ad' : y <= -1 ? '#ffd9a8' : '#ffb65c'));
  v.box(0, 0.1, 4.05, 1.15, 0.9, 0.65, '#f2fbff');
  v.box(0, -0.35, 3.95, 0.95, 0.42, 0.7, '#bfe8f2');
  sideEye(v, 1.15, 0.55, 3.3, 1, { s: 0.64, brow: '#146b70' });
  sideEye(v, -1.15, 0.55, 3.3, -1, { s: 0.64, brow: '#146b70' });
  // tiny cheek spots
  g.box(1.25, 0.25, 3.05, 0.24, 0.24, 0.3, '#fff3a8');
  g.box(-1.25, 0.25, 3.05, 0.24, 0.24, 0.3, '#fff3a8');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.35, 0.95, 1.0, 0.85, '#ff8f5c');
  tv.box(0, 0.85, -1.15, 0.62, 1.35, 0.9, '#ffcf66');
  tv.box(0, -0.85, -1.15, 0.62, 1.35, 0.9, '#ffcf66');
  tv.box(0, 0, -1.2, 0.7, 0.8, 0.8, '#ff6f91');
  const tail = part(bob, unit, [0, 0, -2.55], tv);

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 0.65, -0.25, -0.25, 1.15, 0.32, 1.25, '#22b7ad');
    f.box(side * 1.35, -0.5, -0.75, 0.9, 0.28, 0.95, '#5fe0cf');
    return part(bob, unit, [side * 1.2, -0.35, 1.25], f);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.75,
    height: 0.9,
    length: 1.6,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      bob.position.y = Math.sin(t * 3 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 2.2 + ph) * 0.05;
      swayTail(tail, t, speed, 0.4);
      const flap = Math.sin(t * (4.4 + speed * 3.4) + ph) * 0.34;
      finL.rotation.z = flap;
      finR.rotation.z = -flap;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Coral Moray — ribbon of muscle weaving through the labyrinth
// ---------------------------------------------------------------------------
export function buildMoray() {
  const unit = 0.23;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  let attackT = 0;

  // head
  const hv = new VoxelSet();
  const hg = new VoxelSet();
  hv.ellipsoid(0, 0.1, 0.15, 1.15, 1.0, 1.65, (x, y, z) => {
    if (y <= -1) return '#e9f2b5';
    if (y >= 1) return '#2f8f5b';
    return z > 0.4 ? '#3aa66a' : '#34995f';
  });
  hv.box(0, 0.25, 1.7, 0.95, 0.75, 0.7, '#2f8f5b');
  sideEye(hv, 0.95, 0.55, 0.95, 1, { s: 0.6, white: '#fff7b8', black: '#0b1a12', brow: '#1d5e3d' });
  sideEye(hv, -0.95, 0.55, 0.95, -1, { s: 0.6, white: '#fff7b8', black: '#0b1a12', brow: '#1d5e3d' });
  // dorsal crest
  for (let z = -0.9; z <= 0.5; z += 0.7) hv.box(0, 1.1, z, 0.3, 0.55, 0.42, '#ffd166');
  hg.box(0.35, 0.85, -0.4, 0.3, 0.26, 0.4, '#d4ffb0');
  hg.box(-0.35, 0.85, -0.7, 0.3, 0.26, 0.4, '#d4ffb0');
  const head = part(bob, unit, [0, 0, 2.3], hv, hg);

  // hinged jaw
  const jv = new VoxelSet();
  jv.box(0, -0.2, 0.55, 0.86, 0.36, 1.35, '#e9f2b5');
  for (const x of [-0.32, 0, 0.32]) jv.box(x, 0.08, 1.0, 0.2, 0.44, 0.2, '#fffde8');
  for (const x of [-0.32, 0.32]) jv.box(x, 0.06, 0.35, 0.2, 0.38, 0.2, '#fffde8');
  const jaw = part(head, unit, [0, -0.55, 0.35], jv);

  // segmented body chain, each segment pivots on the previous one
  const segments = [];
  let parent = bob;
  let prevPivotZ = 1.05;
  const colors = ['#2f8f5b', '#3aa66a', '#2a8354', '#41ad6e'];
  for (let i = 0; i < 7; i++) {
    const sv = new VoxelSet();
    const sg = new VoxelSet();
    const r = 1.02 - i * 0.065;
    sv.ellipsoid(0, 0, 0, r, r * 0.9, 1.0, (x, y, z) => {
      if (y <= -1) return '#e9f2b5';
      if (y >= 1 && z > -0.5) return '#ffd166';
      if ((i + Math.round(z * 2) + 10) % 3 === 0) return '#4fbf7f';
      return colors[i % colors.length];
    });
    if (i % 2 === 0) sg.box(0, r * 0.9, 0, 0.34, 0.3, 0.55, i % 4 === 0 ? '#c6ffb0' : '#8ff0c0');
    const seg = part(parent, unit, [0, 0, -prevPivotZ], sv, sg);
    segments.push(seg);
    parent = seg;
    prevPivotZ = 1.05 - i * 0.035;
  }
  // tail tip
  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.5, 0.5, 0.85, '#2f8f5b');
  tv.box(0, 0.42, -0.85, 0.36, 0.95, 0.75, '#ffd166');
  tv.box(0, -0.42, -0.85, 0.36, 0.95, 0.75, '#ffd166');
  part(parent, unit, [0, 0, -1.0], tv);

  return {
    group: root,
    unit,
    radius: 1.15,
    height: 1.1,
    length: 4.2,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      attackT = Math.max(0, attackT - dt * 3.6);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.4 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 1.8 + ph) * 0.05;
      for (let i = 0; i < segments.length; i++) {
        segments[i].rotation.y = Math.sin(t * (3.1 + speed * 2.2) - i * 0.72 + ph) * (0.24 + atk * 0.1);
      }
      head.rotation.y = Math.sin(t * (3.1 + speed * 2.2) + 0.5 + ph) * 0.16;
      head.position.z = (2.3 + atk * 0.4) * unit;
      jaw.rotation.x = 0.06 + atk * 0.68;
      jaw.position.y = (-0.55 + atk * 0.08) * unit;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Drift Manta — wide-winged filter feeder of the Open Blue
// ---------------------------------------------------------------------------
export function buildManta() {
  const unit = 0.3;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 3.1, 0.85, 3.7, (x, y, z) => {
    if (y <= -1) return '#eef7ff';
    if (Math.abs(x) === 1 && z > -1) return '#bfe9ff';
    if ((x * 2 + z + 60) % 5 === 0) return '#3f82c4';
    return '#2a5f9e';
  });
  // white shoulder chevrons
  for (const side of [-1, 1]) {
    v.box(side * 1.55, 0.75, 1.1, 0.35, 0.28, 1.5, '#d9f2ff');
    v.box(side * 1.8, 0.55, 0.1, 0.3, 0.26, 1.1, '#bfe9ff');
  }
  sideEye(v, 2.2, 0.1, 2.6, 1, { s: 0.55, white: '#eefcff', black: '#0a1c33' });
  sideEye(v, -2.2, 0.1, 2.6, -1, { s: 0.55, white: '#eefcff', black: '#0a1c33' });
  // cephalic horns
  v.box(0.85, -0.2, 3.95, 0.55, 0.5, 1.25, '#2a5f9e');
  v.box(-0.85, -0.2, 3.95, 0.55, 0.5, 1.25, '#2a5f9e');
  v.box(0.85, -0.45, 4.45, 0.4, 0.32, 0.45, '#bfe9ff');
  v.box(-0.85, -0.45, 4.45, 0.4, 0.32, 0.45, '#bfe9ff');
  // mouth line
  v.box(0, -0.55, 3.35, 1.55, 0.28, 0.55, '#163c6b');

  function wing(side) {
    const w = new VoxelSet();
    const wg = new VoxelSet();
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const x = side * (0.75 + i * 0.92);
      const halfZ = 2.75 - i * 0.34;
      const zOff = -0.2 - i * 0.28;
      const col = i % 2 === 0 ? '#2a5f9e' : '#3573b5';
      w.box(x, 0, zOff, 1.05, 0.42 - i * 0.03, halfZ * 2, col);
      if (i === steps - 1) {
        wg.box(x + side * 0.25, 0.1, zOff - 0.2, 0.4, 0.28, 0.75, '#7df5e2');
      }
    }
    // white underside patches near the leading edge
    w.box(side * 2.2, -0.25, 1.15, 1.2, 0.26, 1.4, '#d9f2ff');
    w.box(side * 4.0, -0.25, 0.35, 1.1, 0.24, 1.0, '#bfe9ff');
    return part(bob, unit, [side * 2.25, 0.05, 0.35], w, wg);
  }
  const wingL = wing(1);
  const wingR = wing(-1);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.55, 0.45, 1.0, '#234f87');
  tv.box(0, 0, -1.15, 0.34, 0.32, 1.1, '#2a5f9e');
  tv.box(0, 0, -2.0, 0.2, 0.22, 1.0, '#7df5e2');
  const tail = part(bob, unit, [0, 0, -3.35], tv);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 2.2,
    height: 0.8,
    length: 3.8,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.3;
      bob.position.y = Math.sin(t * 1.15 + ph) * 0.16;
      bob.rotation.z = Math.sin(t * 0.85 + ph) * 0.07;
      bob.rotation.x = Math.sin(t * 0.6 + ph) * 0.05;
      const flap = Math.sin(t * (1.7 + speed * 1.4) + ph);
      wingL.rotation.z = 0.12 + flap * 0.3;
      wingR.rotation.z = -0.12 - flap * 0.3;
      wingL.rotation.x = flap * 0.06;
      wingR.rotation.x = flap * 0.06;
      tail.rotation.x = Math.sin(t * 1.3 + ph) * 0.22;
      tail.rotation.y = Math.sin(t * 1.6 + ph) * 0.12;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Silver Sardine — tiny bait-ball fish
// ---------------------------------------------------------------------------
export function buildSardine() {
  const unit = 0.14;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 0.9, 1.0, 2.6, (x, y, z) => {
    if (y >= 1) return '#2f6f9e';
    if (y <= -1) return '#f6fdff';
    if (y === 0 && Math.abs(z) < 2) return '#2f6f9e';
    return z % 2 === 0 ? '#c9e6f5' : '#e9f7ff';
  });
  sideEye(v, 0.74, 0.34, 1.65, 1, { s: 0.52, brow: '#1a456b' });
  sideEye(v, -0.74, 0.34, 1.65, -1, { s: 0.52, brow: '#1a456b' });
  v.box(0, 1.0, -0.25, 0.32, 0.6, 1.1, '#2a628d');
  g.box(0, 0.18, 0.9, 0.3, 0.24, 0.5, '#e6fbff');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.52, 0.72, 0.8, '#4f8fc0');
  tv.box(0, 0.62, -0.95, 0.3, 1.05, 0.75, '#8cc4e6');
  tv.box(0, -0.62, -0.95, 0.3, 1.05, 0.75, '#8cc4e6');
  const tail = part(bob, unit, [0, 0, -2.2], tv);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.45,
    height: 0.45,
    length: 1.05,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.6;
      bob.position.y = Math.sin(t * 4.1 + ph) * 0.045;
      bob.rotation.z = Math.sin(t * 3 + ph) * 0.1;
      swayTail(tail, t, speed + 0.35, 0.55);
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Vent Shrimp — pale swarmers grazing bacterial mats
// ---------------------------------------------------------------------------
export function buildShrimp() {
  const unit = 0.15;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  // curved segmented body arching up toward the tail
  const segs = [
    [0, 0.0, 1.15, 0.95, 0.9, 0.85, '#ffe6da'],
    [0, 0.02, 0.4, 1.05, 1.0, 0.92, '#ffb7a2'],
    [0, 0.08, -0.35, 1.02, 0.98, 0.92, '#ffe6da'],
    [0, 0.22, -1.05, 0.9, 0.9, 0.88, '#ff9a82'],
    [0, 0.44, -1.7, 0.76, 0.78, 0.82, '#ffe6da'],
    [0, 0.7, -2.25, 0.64, 0.64, 0.76, '#ff9a82'],
  ];
  for (const s of segs) v.box(...s.slice(0, 6), s[6]);
  // red banding
  v.box(0, 0.02, 0.02, 1.06, 1.02, 0.26, '#ff6b52');
  v.box(0, 0.16, -0.72, 0.94, 0.94, 0.24, '#ff6b52');
  // rostrum + eyes
  v.box(0, -0.1, 1.75, 0.5, 0.36, 0.7, '#ffd0bf');
  v.box(0.45, 0.35, 1.35, 0.46, 0.46, 0.46, '#fff7ee');
  v.box(-0.45, 0.35, 1.35, 0.46, 0.46, 0.46, '#fff7ee');
  v.box(0.45, 0.35, 1.6, 0.26, 0.28, 0.24, '#0a1420');
  v.box(-0.45, 0.35, 1.6, 0.26, 0.28, 0.24, '#0a1420');
  // long antennae
  v.box(0.4, 0.55, 2.65, 0.1, 0.1, 2.4, '#ffd0bf');
  v.box(-0.4, 0.6, 2.75, 0.1, 0.1, 2.5, '#ffd0bf');
  // swimmerets / legs
  for (let i = 0; i < 4; i++) {
    const z = 0.75 - i * 0.55;
    v.box(0.55, -0.7, z, 0.16, 0.75, 0.16, '#ff9a82');
    v.box(-0.55, -0.7, z, 0.16, 0.75, 0.16, '#ff9a82');
  }
  // glowing belly organs
  g.box(0, -0.45, 0.4, 0.42, 0.28, 0.8, '#ffb347');
  g.box(0, 0.22, -2.5, 0.4, 0.3, 0.55, '#ffd166');

  // tail fan
  const tv = new VoxelSet();
  tv.box(0, 0.15, -0.25, 0.55, 0.4, 0.6, '#ffd0bf');
  tv.box(0.55, 0.3, -0.8, 0.5, 0.28, 0.85, '#ffb7a2');
  tv.box(-0.55, 0.3, -0.8, 0.5, 0.28, 0.85, '#ffb7a2');
  tv.box(0, 0.5, -0.85, 0.55, 0.28, 0.8, '#ffe6da');
  const tail = part(bob, unit, [0, 0.7, -2.6], tv);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.45,
    height: 0.55,
    length: 1.0,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.3;
      bob.position.y = Math.sin(t * 3.4 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 2.1 + ph) * 0.12;
      bob.rotation.x = -0.12 + Math.sin(t * 1.7 + ph) * 0.08;
      tail.rotation.x = Math.sin(t * (5 + speed * 4) + ph) * 0.42;
      tail.rotation.z = Math.sin(t * 3.4 + ph) * 0.2;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Ember Crab — basalt-armoured vent defender
// ---------------------------------------------------------------------------
export function buildEmberCrab() {
  const unit = 0.26;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  let attackT = 0;
  const v = new VoxelSet();
  const g = new VoxelSet();

  // carapace
  v.ellipsoid(0, 0.35, 0, 3.0, 1.35, 2.45, (x, y, z) => {
    if (y <= -1) return '#1a1012';
    if ((x * 2 + z * 3 + 50) % 5 === 0) return '#ff7a3c';
    if ((x + z + 50) % 3 === 0) return '#3a2a2c';
    return y >= 1 ? '#2f2022' : '#241718';
  });
  // glowing fissures
  g.box(-1.4, 1.35, 0.4, 0.5, 0.3, 0.34, '#ffb347');
  g.box(1.1, 1.45, -0.5, 0.42, 0.3, 0.5, '#ff6b3a');
  g.box(0.2, 1.5, 0.7, 0.36, 0.26, 0.36, '#ffd166');
  g.box(-0.6, 1.42, -0.9, 0.34, 0.26, 0.34, '#ff7a3c');
  // spikes along the shell
  for (const [x, y, z, dx, dy, dz] of [
    [-2.0, 0.9, 0, -1, 0.4, 0],
    [2.0, 0.9, 0, 1, 0.4, 0],
    [-1.0, 1.4, -1.2, -0.3, 1, -0.6],
    [0.9, 1.45, -1.25, 0.3, 1, -0.6],
  ]) {
    makeSpike(v, x, y, z, dx, dy, dz, '#2a1c1e', '#ff8a4c', g, 0.62);
  }
  // face
  frontEye(v, 0.95, 0.45, 2.15, { s: 0.62, white: '#fff1c9', black: '#0c0a0a' });
  frontEye(v, -0.95, 0.45, 2.15, { s: 0.62, white: '#fff1c9', black: '#0c0a0a' });
  v.box(0, -0.35, 2.0, 1.05, 0.26, 0.45, '#140c0d');
  g.box(0.95, 0.85, 2.3, 0.3, 0.24, 0.3, '#ffb347');
  g.box(-0.95, 0.85, 2.3, 0.3, 0.24, 0.3, '#ffb347');

  // legs
  for (let i = 0; i < 3; i++) {
    for (const side of [-1, 1]) {
      const z = 0.95 - i * 0.95;
      v.box(side * 2.6, -0.1, z, 1.15, 0.46, 0.42, '#2a1c1e');
      v.box(side * 3.25, -0.75, z + 0.1, 0.38, 1.15, 0.38, '#1d1315');
      v.box(side * 3.25, -1.35, z + 0.1, 0.5, 0.3, 0.5, '#ff7a3c');
    }
  }

  function claw(side) {
    const c = new VoxelSet();
    const cg = new VoxelSet();
    c.box(side * 0.7, 0.0, 0.35, 1.0, 0.82, 1.1, '#2f2022');
    c.box(side * 0.95, 0.15, 1.15, 1.35, 1.15, 1.2, '#3a2628');
    c.box(side * 0.95, 0.85, 1.85, 1.25, 0.56, 1.25, '#241718');
    c.box(side * 0.95, -0.38, 1.8, 1.2, 0.46, 1.15, '#241718');
    cg.box(side * 0.95, 0.52, 2.35, 0.72, 0.28, 0.5, '#ffd166');
    cg.box(side * 0.95, -0.08, 2.3, 0.62, 0.24, 0.45, '#ff7a3c');
    cg.box(side * 0.95, 0.8, 1.25, 0.88, 0.24, 0.36, '#ff8a4c');
    return part(bob, unit, [side * 1.95, -0.05, 1.35], c, cg);
  }
  const clawL = claw(1);
  const clawR = claw(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.2,
    height: 1.15,
    length: 1.95,
    animate(t, dt, ctx = {}) {
      attackT = Math.max(0, attackT - dt * 3.4);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 1.6 + ph) * 0.05;
      bob.rotation.z = Math.sin(t * 1.3 + ph) * 0.03;
      const idle = Math.sin(t * 2 + ph) * 0.08;
      clawL.rotation.x = -0.15 - idle * 0.6 - atk * 0.5;
      clawR.rotation.x = -0.15 + idle * 0.6 - atk * 0.5;
      clawL.rotation.z = 0.1 + atk * 0.35;
      clawR.rotation.z = -0.1 - atk * 0.35;
      clawL.rotation.y = -0.25 - atk * 0.3;
      clawR.rotation.y = 0.25 + atk * 0.3;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Cinder Eel — charcoal serpent veined with living embers
// ---------------------------------------------------------------------------
export function buildCinder() {
  const unit = 0.24;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  let attackT = 0;
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 1.35, 1.4, 4.7, (x, y, z) => {
    if (y <= -1) return '#4a2a28';
    if ((z + 30) % 3 === 0) return '#1e1318';
    if (y >= 1) return '#34222a';
    return z > 2 ? '#3a2428' : '#2a1a20';
  });
  // ember veining along the flanks and spine
  for (let z = -3.6; z <= 3.2; z += 1.1) {
    v.box(0, 1.38, z, 0.5, 0.55, 0.7, z % 2 === 0 ? '#2a1a20' : '#24161b');
    g.box(0, 1.72, z, 0.34, 0.34, 0.46, z % 2 === 0 ? '#ff6b3a' : '#ffb347');
    g.box(1.25, 0.1, z - 0.3, 0.26, 0.34, 0.6, '#ff5a2a');
    g.box(-1.25, 0.1, z - 0.3, 0.26, 0.34, 0.6, '#ff7a3c');
  }
  // head
  v.box(0, 0.15, 4.85, 1.9, 1.35, 1.4, '#3a2428');
  v.box(0, 0.55, 5.55, 1.25, 0.5, 0.7, '#2a1a20');
  sideEye(v, 1.05, 0.55, 4.95, 1, { s: 0.66, white: '#ffe9b0', black: '#b3260a', brow: '#170c0e' });
  sideEye(v, -1.05, 0.55, 4.95, -1, { s: 0.66, white: '#ffe9b0', black: '#b3260a', brow: '#170c0e' });
  g.box(1.15, 0.95, 5.25, 0.26, 0.24, 0.3, '#ffd166');
  g.box(-1.15, 0.95, 5.25, 0.26, 0.24, 0.3, '#ffd166');
  // upper fangs
  for (const x of [-0.45, 0, 0.45]) v.box(x, -0.62, 5.55, 0.26, 0.56, 0.28, '#fff4d6');

  // hinged jaw
  const jv = new VoxelSet();
  jv.box(0, -0.2, 0.65, 1.5, 0.52, 1.75, '#4a2a28');
  jv.box(0, -0.45, 0.7, 0.95, 0.25, 1.4, '#ffcf9c');
  for (const x of [-0.42, 0.42]) jv.box(x, 0.14, 1.25, 0.24, 0.45, 0.26, '#fff4d6');
  const jaw = part(bob, unit, [0, -0.78, 4.55], jv);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.4, 0.95, 1.05, 1.15, '#2a1a20');
  tv.box(0, 1.05, -1.1, 0.5, 1.65, 1.0, '#ff6b3a');
  tv.box(0, -1.05, -1.1, 0.5, 1.65, 1.0, '#ff6b3a');
  tv.box(0, 0, -1.35, 0.55, 0.72, 0.85, '#ffb347');
  const tail = part(bob, unit, [0, 0, -4.65], tv);

  function fin(side) {
    const f = new VoxelSet();
    const fg = new VoxelSet();
    f.box(side * 0.6, -0.2, -0.35, 1.2, 0.36, 1.35, '#3a2428');
    f.box(side * 1.3, -0.45, -0.85, 0.9, 0.3, 1.0, '#ff6b3a');
    fg.box(side * 1.82, -0.5, -1.1, 0.3, 0.24, 0.45, '#ffd166');
    return part(bob, unit, [side * 1.2, -0.35, 2.15], f, fg);
  }
  const finL = fin(1);
  const finR = fin(-1);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 1.3,
    height: 1.45,
    length: 3.9,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      attackT = Math.max(0, attackT - dt * 3.4);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 2.7 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 2.0 + ph) * 0.04;
      bob.position.z = atk * 0.3;
      tail.rotation.y = Math.sin(t * (5.2 + speed * 5.5) + ph) * (0.4 + speed * 0.22 + atk * 0.15);
      finL.rotation.z = Math.sin(t * 3.8 + ph) * 0.24 - atk * 0.3;
      finR.rotation.z = -Math.sin(t * 3.8 + ph) * 0.24 + atk * 0.3;
      jaw.rotation.x = 0.06 + atk * 0.64;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Twilight Lanternfish — glowing bait of the twilight rift
// ---------------------------------------------------------------------------
export function buildLantern() {
  const unit = 0.155;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0, 0, 0.92, 1.05, 2.35, (x, y, z) => {
    if (y >= 1) return '#1f3e73';
    if (y <= -1) return '#6f9fd8';
    if (y === 0 && Math.abs(z) < 2) return '#2a5390';
    return z > 0 ? '#355f9e' : '#274a82';
  });
  // big dark deep-sea eyes
  sideEye(v, 0.78, 0.35, 1.5, 1, { s: 0.7, white: '#b9e9ff', black: '#04101f', brow: '#122a52' });
  sideEye(v, -0.78, 0.35, 1.5, -1, { s: 0.7, white: '#b9e9ff', black: '#04101f', brow: '#122a52' });
  // dorsal fin
  v.box(0, 1.05, -0.35, 0.3, 0.62, 1.05, '#315a97');
  // needle teeth glint
  v.box(0.3, -0.38, 2.05, 0.14, 0.22, 0.3, '#e6f7ff');
  v.box(-0.3, -0.38, 2.05, 0.14, 0.22, 0.3, '#e6f7ff');

  // photophore rows along the flank and belly
  for (let i = 0; i < 5; i++) {
    const z = 1.1 - i * 0.62;
    const wy = 0.55 - i * 0.05;
    const col = i % 2 === 0 ? '#8ff4ff' : '#c6fbff';
    g.box(0.98, -0.25 - i * 0.1, z, 0.22, 0.22, 0.3, col);
    g.box(-0.98, -0.25 - i * 0.1, z, 0.22, 0.22, 0.3, col);
    g.box(0, wy, z, 0.24, 0.2, 0.3, '#5fd2ff');
    g.box(0, -0.9 - i * 0.05, z, 0.26, 0.2, 0.3, '#9ff7ff');
  }
  g.box(0, 0.55, 2.2, 0.3, 0.24, 0.35, '#e6ffff');

  const tv = new VoxelSet();
  tv.box(0, 0, -0.3, 0.54, 0.78, 0.78, '#2a5390');
  tv.box(0, 0.7, -1.0, 0.28, 1.15, 0.78, '#6796d4');
  tv.box(0, -0.7, -1.0, 0.28, 1.15, 0.78, '#6796d4');
  const tail = part(bob, unit, [0, 0, -2.15], tv);
  const finL = part(bob, unit, [0.82, -0.42, 0.55], (() => {
    const f = new VoxelSet();
    f.box(0.4, -0.2, -0.15, 0.85, 0.24, 0.7, '#4f7fbe');
    return f;
  })());
  const finR = part(bob, unit, [-0.82, -0.42, 0.55], (() => {
    const f = new VoxelSet();
    f.box(-0.4, -0.2, -0.15, 0.85, 0.24, 0.7, '#4f7fbe');
    return f;
  })());
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 0.55,
    height: 0.55,
    length: 1.15,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      bob.position.y = Math.sin(t * 3.2 + ph) * 0.06;
      bob.rotation.z = Math.sin(t * 2.4 + ph) * 0.09;
      swayTail(tail, t, speed + 0.3, 0.5);
      const flap = Math.sin(t * (5.5 + speed * 4) + ph) * 0.3;
      finL.rotation.z = flap;
      finR.rotation.z = -flap;
    },
    playAttack() {},
    playHurt() {},
  };
}

// ---------------------------------------------------------------------------
// Pale Gulper — ghost-white abyssal filter feeder with a cavernous jaw
// ---------------------------------------------------------------------------
export function buildGulper() {
  const unit = 0.26;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const ph = randPhase();
  const v = new VoxelSet();
  const g = new VoxelSet();

  v.ellipsoid(0, 0.2, -0.4, 2.0, 1.75, 3.2, (x, y, z) => {
    if (y <= -1) return '#d7d2f2';
    if (y >= 1) return '#9c97cf';
    if ((x + z + 40) % 4 === 0) return '#b8b2e6';
    return '#e8e5ff';
  });
  // head dome and snout arch
  v.ellipsoid(0, 0.55, 2.6, 1.8, 1.4, 1.75, (x, y) => (y <= -1 ? '#f1eeff' : y >= 1 ? '#8f8ac6' : '#d7d2f2'));
  sideEye(v, 1.45, 0.9, 3.15, 1, { s: 0.72, white: '#d9f7ff', black: '#081226', brow: '#6e69a8' });
  sideEye(v, -1.45, 0.9, 3.15, -1, { s: 0.72, white: '#d9f7ff', black: '#081226', brow: '#6e69a8' });
  // glowing sensory pores on the snout
  g.box(0.55, 1.35, 3.5, 0.28, 0.22, 0.28, '#9fe8ff');
  g.box(-0.55, 1.35, 3.5, 0.28, 0.22, 0.28, '#9fe8ff');
  // upper needle teeth
  for (let i = 0; i < 5; i++) {
    const x = -1.0 + i * 0.5;
    v.box(x, -0.5, 3.55, 0.16, 0.42, 0.2, '#f6fbff');
  }
  // flank photophores
  for (let i = 0; i < 4; i++) {
    const z = 0.9 - i * 0.95;
    g.box(2.02, -0.15, z, 0.2, 0.24, 0.4, i % 2 ? '#8fd7ff' : '#c7b8ff');
    g.box(-2.02, -0.15, z, 0.2, 0.24, 0.4, i % 2 ? '#8fd7ff' : '#c7b8ff');
  }
  // gill slits
  for (let i = 0; i < 3; i++) {
    v.box(1.85, 0.05, 1.5 - i * 0.35, 0.2, 1.0, 0.14, '#7772ad');
    v.box(-1.85, 0.05, 1.5 - i * 0.35, 0.2, 1.0, 0.14, '#7772ad');
  }

  // hinged lower jaw
  const jawV = new VoxelSet();
  jawV.box(0, 0.1, 0.1, 2.7, 0.85, 2.1, '#d7d2f2');
  jawV.box(0, -0.35, 0.2, 2.2, 0.35, 3.0, '#f1eeff');
  for (let i = 0; i < 5; i++) {
    const x = -0.95 + i * 0.475;
    jawV.box(x, 0.62, 1.7, 0.15, 0.4, 0.2, '#e6f9ff');
  }
  jawV.box(0, -0.25, 1.9, 1.0, 0.3, 0.5, '#8f8ac6');
  const jaw = part(bob, unit, [0, -0.8, 1.9], jawV);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.35, 0.85, 1.0, 1.1, '#a9a4d9');
  tv.box(0, 1.0, -1.15, 0.4, 1.55, 0.95, '#d7d2f2');
  tv.box(0, -1.0, -1.15, 0.4, 1.55, 0.95, '#d7d2f2');
  tv.box(0, 0, -1.65, 0.35, 0.55, 0.9, '#9fe8ff');
  const tail = part(bob, unit, [0, 0.15, -3.35], tv);

  function pectoral(side) {
    const f = new VoxelSet();
    f.box(side * 0.8, -0.15, -0.25, 1.6, 0.32, 1.2, '#bdb8ea');
    f.box(side * 1.75, -0.35, -0.7, 1.05, 0.28, 0.95, '#9c97cf');
    return part(bob, unit, [side * 1.75, -0.55, 0.85], f);
  }
  const finL = pectoral(1);
  const finR = pectoral(-1);
  addStatic(bob, v, g, unit);

  let attackT = 0;
  return {
    group: root,
    unit,
    radius: 1.0,
    height: 1.5,
    length: 2.6,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.35;
      attackT = Math.max(0, attackT - dt * 3);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 1.9 + ph) * 0.12;
      bob.rotation.z = Math.sin(t * 1.5 + ph) * 0.06;
      swayTail(tail, t, speed + 0.2, 0.42);
      jaw.rotation.x = 0.08 + Math.sin(t * 1.2 + ph) * 0.06 + atk * 0.55;
      const flap = Math.sin(t * (2.4 + speed * 2.5) + ph);
      finL.rotation.z = flap * 0.32;
      finR.rotation.z = -flap * 0.32;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}
