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
// ABYSSAL THRONE
// ===========================================================================

export function buildOrca() {
  const unit = 0.33;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;

  v.ellipsoid(0, 0, 0, 2.35, 2.35, 5.8, (x, y, z) => {
    if (y <= -1) return '#f4fbff';
    if (y >= 1) return z <= -2 ? '#526a80' : z > 3.5 ? '#182f4d' : '#0e1d33';
    return z > 3.5 ? '#152b48' : '#0e1d33';
  });
  // white flank eye patches
  for (const side of [-1, 1]) {
    v.box(side * 1.93, 0.95, 2.25, 0.48, 0.86, 1.8, '#f4fbff');
    v.box(side * 1.55, 1.45, 2.55, 0.46, 0.42, 1.35, '#f4fbff');
    v.box(side * 2.2, -0.55, 2.0, 0.42, 0.42, 1.3, '#7d9db5');
    v.box(side * 2.42, -1.4, 1.5, 0.34, 0.7, 2.2, '#d1e4ef');
  }
  sideEye(v, 1.95, 0.1, 3.05, 1, { s: 0.6, white: '#f4fbff' });
  sideEye(v, -1.95, 0.1, 3.05, -1, { s: 0.6, white: '#f4fbff' });
  // saddle patch
  v.box(0, 2.25, -2.15, 1.35, 0.45, 1.7, '#8fa6b8');
  // mouth line + chin
  v.box(0, -1.2, 4.6, 2.2, 0.38, 1.6, '#07111f');
  v.box(0, -1.7, 4.2, 2.6, 0.55, 2.0, '#f4fbff');
  for (const x of [-0.7, -0.25, 0.25, 0.7]) v.box(x, -1.35, 5.28, 0.26, 0.36, 0.26, '#fffdf2');

  // tall dorsal fin
  v.box(0, 3.1, -0.3, 0.8, 1.35, 2.8, '#0e1d33');
  v.box(0, 4.15, -0.65, 0.68, 1.3, 1.85, '#162b48');
  v.box(0, 5.05, -1.05, 0.56, 1.0, 0.95, '#0e1d33');
  v.box(0, 2.05, -3.7, 0.5, 0.75, 1.05, '#12233d');

  function fin(side) {
    const f = new VoxelSet();
    f.box(side * 1.2, -0.5, -0.4, 2.4, 0.52, 2.25, '#12233d');
    f.box(side * 2.7, -0.82, -1.1, 1.75, 0.44, 1.65, '#1a3150');
    f.box(side * 3.5, -1.03, -1.55, 0.9, 0.38, 0.95, '#dcecf5');
    return part(bob, unit, [side * 2.1, -1.0, 1.6], f);
  }
  const finL = fin(1);
  const finR = fin(-1);

  const tv = new VoxelSet();
  tv.box(0, 0, -0.5, 1.45, 1.35, 1.3, '#0e1d33');
  tv.box(1.35, 0, -1.45, 2.7, 0.5, 2.0, '#0e1d33');
  tv.box(-1.35, 0, -1.45, 2.7, 0.5, 2.0, '#12233d');
  tv.box(2.85, 0, -1.95, 1.25, 0.4, 1.4, '#1a3150');
  tv.box(-2.85, 0, -1.95, 1.25, 0.4, 1.4, '#1a3150');
  tv.box(0, -0.02, -1.9, 1.9, 0.46, 2.1, '#e8f5fb');
  const tail = part(bob, unit, [0, 0, -5.45], tv);

  // lower jaw
  const jv = new VoxelSet();
  jv.box(0, -0.2, 0.75, 2.9, 0.55, 1.9, '#1b3452');
  jv.box(0, -0.42, 0.6, 2.2, 0.35, 1.5, '#f4fbff');
  jv.box(0, 0.08, 0.85, 2.3, 0.25, 1.4, '#ff9eb0');
  for (const x of [-0.7, -0.25, 0.25, 0.7]) jv.box(x, 0.36, 1.45, 0.26, 0.46, 0.28, '#fffdf2');
  const jaw = part(bob, unit, [0, -1.45, 3.2], jv);
  addStatic(bob, v, g, unit);

  return {
    group: root,
    unit,
    radius: 2.2,
    height: 2.2,
    length: 5.2,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.5;
      attackT = Math.max(0, attackT - dt * 3.0);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      bob.position.y = Math.sin(t * 1.9 + ph) * 0.07;
      bob.rotation.z = Math.sin(t * 1.5 + ph) * 0.035;
      bob.position.z = atk * 0.55;
      tail.rotation.y = Math.sin(t * (3.8 + speed * 4.2) + ph) * (0.34 + speed * 0.2 + atk * 0.22);
      tail.rotation.z = Math.sin(t * 1.9 + ph) * 0.08;
      finL.rotation.z = Math.sin(t * 2.7 + ph) * 0.18 - atk * 0.25;
      finR.rotation.z = -Math.sin(t * 2.7 + ph) * 0.18 + atk * 0.25;
      jaw.rotation.x = 0.05 + Math.sin(t * 1.3) * 0.025 + atk * 0.66;
    },
    playAttack() { attackT = 1; },
    playHurt() {},
  };
}

export function buildLeviathan() {
  const unit = 0.38;
  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);
  const v = new VoxelSet();
  const g = new VoxelSet();
  const ph = randPhase();
  let attackT = 0;
  let hurtT = 0;

  const bodyX = (z, y = 0.1) => 3.3 * Math.sqrt(Math.max(0.05, 1 - (y / 3.0) ** 2 - ((z + 1) / 7.6) ** 2));
  const bodyTop = (z) => 3.0 * Math.sqrt(Math.max(0.04, 1 - ((z + 1) / 7.6) ** 2));

  // core body
  v.ellipsoid(0, 0, -1.0, 3.3, 3.0, 7.6, (x, y, z) => {
    if (y <= -2) return '#2a1838';
    if (y >= 2) return '#0f1738';
    if (z > 4) return '#1b2757';
    return (x + z + 40) % 3 === 0 ? '#2b3b78' : '#1c2a5c';
  });

  // molten magma cracks along both flanks
  const crackColors = ['#ff7a2f', '#ffd166'];
  [-6.0, -4.4, -2.8, -1.2, 0.4, 2.0, 3.6].forEach((z, i) => {
    for (const side of [-1, 1]) {
      const bx = bodyX(z, 0.1);
      g.box(side * (bx - 0.05), 0.1, z, 0.58, 0.52, 1.15, crackColors[i % 2]);
      g.box(side * (bx - 0.25), -0.75, z + 0.55, 0.45, 0.38, 0.62, '#ff9d3d');
    }
  });

  // armoured dorsal ridge + glowing spines
  [-5.4, -3.9, -2.4, -0.9, 0.6, 2.1].forEach((z, i) => {
    const ty = bodyTop(z);
    v.box(0, ty + 0.35, z, 1.25, 0.78, 1.25, '#0e1635');
    g.box(0, ty + 0.95, z, 0.5, 0.58, 0.82, i % 2 ? '#ffd166' : '#ff9d3d');
  });
  // huge dorsal blade
  const tyFin = bodyTop(-3.1);
  v.box(0, tyFin + 1.0, -3.3, 0.72, 1.55, 2.6, '#111a3f');
  v.box(0, tyFin + 1.9, -3.75, 0.62, 1.25, 1.55, '#1b2a5c');
  g.box(0, tyFin + 2.55, -4.0, 0.46, 0.5, 0.8, '#ff9d3d');

  // crown horns
  for (const side of [-1, 1]) {
    v.box(side * 1.9, 3.0, 3.6, 0.86, 1.4, 1.1, '#5d6ea8');
    v.box(side * 2.2, 4.0, 3.2, 0.76, 1.3, 0.88, '#8093cd');
    v.box(side * 2.5, 4.95, 2.8, 0.6, 0.86, 0.72, '#b2c1f0');
  }
  // four burning eyes
  for (const side of [-1, 1]) {
    const bx = bodyX(4.0, 1.0);
    g.box(side * (bx - 0.05), 1.05, 4.0, 0.5, 0.72, 0.92, '#ffb347');
    v.box(side * (bx + 0.18), 1.05, 4.22, 0.32, 0.44, 0.48, '#070b18');
    v.box(side * (bx - 0.08), 1.58, 3.92, 0.56, 0.3, 1.2, '#0b1230');
    const bx2 = bodyX(3.2, 0.35);
    g.box(side * (bx2 - 0.02), 0.35, 3.2, 0.44, 0.48, 0.64, '#ff7a2f');
    v.box(side * (bx2 + 0.16), 0.35, 3.38, 0.3, 0.32, 0.36, '#070b18');
  }
  // upper lip + fangs
  v.box(0, -1.25, 5.15, 4.9, 0.74, 2.0, '#11152f');
  v.box(0, -0.9, 5.75, 3.8, 0.45, 0.8, '#1b2757');
  for (const x of [-1.9, -1.15, -0.4, 0.4, 1.15, 1.9]) v.box(x, -1.68, 5.78, 0.42, 1.22, 0.44, '#fff1cf');
  // cheek plates
  for (const side of [-1, 1]) {
    v.box(side * 2.65, -0.8, 4.1, 0.55, 1.0, 1.9, '#0e1635');
    g.box(side * 2.95, -0.8, 4.25, 0.2, 0.5, 1.1, '#ff9d3d');
  }
  addStatic(bob, v, g, unit);

  // ---- Giant lower jaw ----------------------------------------------------
  const jv = new VoxelSet();
  const jg = new VoxelSet();
  jv.box(0, -0.45, 2.0, 5.4, 1.35, 4.6, '#171d45');
  jv.box(0, -0.75, 1.4, 3.6, 0.65, 2.8, '#3d2255');
  jv.box(0, 0.25, 1.7, 4.6, 0.38, 3.8, '#ff7a6b');
  for (const side of [-1, 1]) jv.box(side * 2.45, 0.2, 1.9, 0.6, 0.72, 3.6, '#0f1638');
  for (const x of [-2.0, -1.25, -0.45, 0.45, 1.25, 2.0]) jv.box(x, 0.82, 3.1, 0.45, 1.25, 0.5, '#fff1cf');
  jv.box(0, 0.86, 3.6, 0.56, 1.62, 0.56, '#fff1cf');
  for (const x of [-1.5, 0, 1.5]) {
    jv.box(x, -0.5, 4.15, 0.5, 0.5, 0.45, '#ffd166');
    jg.box(x, -0.5, 4.42, 0.3, 0.3, 0.26, '#ff9d3d');
  }
  const jaw = part(bob, unit, [0, -2.3, 3.0], jv, jg);

  // ---- Bone mandibles flanking the maw ------------------------------------
  const mandibles = [];
  for (const side of [-1, 1]) {
    const mv = new VoxelSet();
    const mg = new VoxelSet();
    mv.box(side * 0.4, 0, 0.55, 1.0, 1.0, 1.6, '#1a2552');
    mv.box(side * 0.55, 0.25, 1.65, 0.82, 0.82, 1.55, '#2a3b78');
    mv.box(side * 0.5, 0.2, 2.65, 0.58, 0.58, 1.15, '#c9b38e');
    mg.box(side * 0.5, 0.2, 3.3, 0.36, 0.38, 0.5, '#fff1cf');
    mandibles.push({ side, node: part(bob, unit, [side * 2.8, -1.1, 3.6], mv, mg) });
  }

  // ---- Abyssal lure -------------------------------------------------------
  const lv = new VoxelSet();
  const lg = new VoxelSet();
  lv.box(0, 0.7, 0.3, 0.46, 1.4, 0.46, '#1a2552');
  lv.box(0, 1.75, 0.85, 0.4, 1.0, 0.4, '#24356e');
  lv.box(0, 2.5, 1.5, 0.36, 0.75, 0.6, '#2e4488');
  lg.box(0, 2.78, 2.2, 1.42, 1.42, 1.42, '#ff9d3d');
  lg.box(0, 2.78, 2.92, 0.82, 0.82, 0.82, '#fff3b0');
  const lure = part(bob, unit, [0, 3.3, 4.4], lv, lg);
  const light = pointLight(lure, '#ff9d4d', 34, 28, [0, 2.78, 2.2]);

  // ---- Fins + tail --------------------------------------------------------
  function fin(side) {
    const fv = new VoxelSet();
    const fg = new VoxelSet();
    fv.box(side * 1.4, -0.5, -0.6, 2.6, 0.56, 2.6, '#1a2552');
    fv.box(side * 3.1, -0.85, -1.3, 1.9, 0.46, 1.9, '#24356e');
    fv.box(side * 4.2, -1.02, -1.7, 0.85, 0.38, 1.25, '#0e1635');
    fg.box(side * 3.3, -1.1, -1.0, 0.75, 0.22, 1.1, '#ff9d3d');
    return part(bob, unit, [side * 3.0, -1.1, 1.6], fv, fg);
  }
  const finL = fin(1);
  const finR = fin(-1);

  const tv = new VoxelSet();
  const tg = new VoxelSet();
  tv.box(0, 0, -0.6, 1.65, 1.75, 1.45, '#141c42');
  tv.box(0, 2.15, -1.8, 0.72, 2.85, 1.55, '#1a2552');
  tv.box(0, 3.45, -2.4, 0.6, 1.75, 1.05, '#24356e');
  tv.box(0, -2.05, -1.8, 0.72, 2.65, 1.55, '#1a2552');
  tv.box(0, -3.3, -2.3, 0.6, 1.55, 1.05, '#24356e');
  tg.box(0, 0, -2.35, 0.42, 2.3, 1.85, '#ff7a2f');
  tg.box(0, 0.8, -3.15, 0.3, 0.8, 0.8, '#ffd166');
  const tail = part(bob, unit, [0, 0, -7.45], tv, tg);

  return {
    group: root,
    unit,
    radius: 3.7,
    height: 2.7,
    length: 7.8,
    animate(t, dt, ctx = {}) {
      const speed = ctx.speed ?? 0.4;
      attackT = Math.max(0, attackT - dt * 1.9);
      if (hurtT > 0) hurtT = Math.max(0, hurtT - dt * 2.2);
      const atk = Math.sin(Math.min(1, attackT) * Math.PI);
      const hurt = hurtT;
      bob.position.y = Math.sin(t * 1.5 + ph) * 0.1;
      bob.position.x = hurt > 0 ? Math.sin(t * 58) * 0.12 * hurt : 0;
      bob.rotation.z = Math.sin(t * 1.2 + ph) * 0.035;
      bob.position.z = atk * 0.7;
      jaw.rotation.x = 0.07 + Math.sin(t * 1.1) * 0.03 + atk * 0.7;
      tail.rotation.y = Math.sin(t * (3.4 + speed * 4) + ph) * (0.32 + speed * 0.22 + atk * 0.22);
      tail.rotation.z = Math.sin(t * 1.7 + ph) * 0.07;
      finL.rotation.z = Math.sin(t * 2.3 + ph) * 0.18 - atk * 0.34;
      finR.rotation.z = -Math.sin(t * 2.3 + ph) * 0.18 + atk * 0.34;
      lure.rotation.z = Math.sin(t * 1.7 + ph) * 0.15;
      lure.rotation.x = Math.sin(t * 1.3 + ph) * 0.1;
      mandibles.forEach(({ side, node }) => {
        node.rotation.y = -side * (0.15 + atk * 0.5 + Math.sin(t * 2.4 + side) * 0.08);
        node.rotation.x = -0.08 - atk * 0.2;
      });
      light.intensity = 30 + Math.sin(t * 3 + ph) * 7 + atk * 20;
    },
    playAttack() { attackT = 1; },
    playHurt() { hurtT = 1; },
  };
}
