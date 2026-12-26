import * as THREE from 'three';
import { VoxelSet, part, sideEye, pointLight, MAT } from './models.js';

/**
 * Builds the player's modular voxel fish. Every node in the Evolution Lab
 * grafts visible voxel anatomy onto this same body.
 */
export function buildPlayerModel(organs = []) {
  const has = (id) => organs.includes(id);
  const unit = 0.25;
  const size = (has('titan') ? 1.18 : 1) * (has('apex') ? 1.16 : 1);

  const root = new THREE.Group();
  const bob = new THREE.Group();
  root.add(bob);

  const v = new VoxelSet();
  const g = new VoxelSet();

  // Helpers approximating the body surface at a given z.
  const bodyX = (z, y = 0) => 2.05 * Math.sqrt(Math.max(0.06, 1 - (y / 1.9) ** 2 - (z / 4.0) ** 2));
  const bodyTop = (z) => 1.9 * Math.sqrt(Math.max(0.04, 1 - (z / 4.0) ** 2));

  // ---- Core body ----------------------------------------------------------
  v.ellipsoid(0, 0, 0, 2.05, 1.9, 4.0, (x, y, z) => {
    if (y <= -1) return y === -2 ? '#ffd48f' : '#ffe8b0';
    if (y >= 1) return z > 2 ? '#118896' : '#0d7a8a';
    return z < -2 ? '#15a6a3' : '#19c4b5';
  });
  // bright lateral racing stripe
  for (const side of [-1, 1]) {
    v.box(side * 1.95, -0.15, -0.4, 0.42, 0.5, 2.7, '#6ff3df');
    // chubby cheeks
    v.box(side * 1.35, -0.45, 3.05, 0.5, 0.75, 0.75, '#22cbbc');
  }
  v.box(0, 0.0, 4.2, 1.15, 0.9, 0.55, '#0f8493');
  v.box(0, 0.2, 4.42, 0.55, 0.35, 0.25, '#ffd166');

  // Eyes
  sideEye(v, 1.58, 0.8, 2.2, 1, { s: 0.86, brow: '#0a5d6b' });
  sideEye(v, -1.58, 0.8, 2.2, -1, { s: 0.86, brow: '#0a5d6b' });

  // Base dorsal fin
  v.box(0, 2.15, 0.1, 0.5, 1.3, 1.6, '#ff9f43');
  v.box(0, 2.98, -0.28, 0.5, 0.95, 1.05, '#ffb454');
  v.box(0, 3.62, -0.62, 0.48, 0.6, 0.6, '#ffd166');
  v.box(0, -2.18, -1.9, 0.45, 0.75, 1.0, '#ff9f43');

  if (has('fins')) {
    // bigger dorsal sail with cyan rays
    v.box(0, 2.3, 0.25, 0.55, 1.5, 2.3, '#ff9f43');
    v.box(0, 3.25, -0.2, 0.52, 1.1, 1.5, '#ffb454');
    v.box(0, 4.05, -0.65, 0.5, 0.85, 0.9, '#ffd166');
    v.box(0.32, 2.75, -0.15, 0.2, 0.95, 1.2, '#59e6dc');
    v.box(-0.32, 2.75, -0.15, 0.2, 0.95, 1.2, '#59e6dc');
  }
  if (has('torpedo')) {
    v.box(0, 2.05, -2.2, 0.5, 0.95, 1.4, '#0c6b78');
    v.box(0, 2.65, -2.65, 0.48, 0.9, 0.85, '#59e6dc');
    v.box(0, 1.95, 3.35, 0.5, 0.7, 0.9, '#0c6b78');
  }

  // ---- Static grafted organs ---------------------------------------------
  if (has('scales')) {
    const zs = [-2.45, -1.35, -0.25, 0.85];
    zs.forEach((z, i) => {
      for (const side of [-1, 1]) {
        v.box(side * (bodyX(z, 0.3) - 0.05), 0.25, z, 0.55, 0.95, 0.92, i % 2 ? '#8fc2d2' : '#c4e8ef');
        v.box(side * (bodyX(z, 0.3) - 0.06), 0.66, z + 0.05, 0.5, 0.26, 0.62, '#e9fbff');
      }
    });
    for (const z of [-1.7, -0.6, 0.5, 1.5]) {
      v.box(0, bodyTop(z) + 0.12, z, 1.1, 0.3, 0.7, '#a8d8e4');
    }
  }

  if (has('carapace')) {
    // Reef Carapace: a big stepped turtle shell with a golden rim.
    v.box(0, 2.05, -0.65, 4.3, 0.75, 4.9, '#3b8a62');
    v.box(0, 2.55, -0.85, 3.35, 0.62, 3.75, '#4fa574');
    v.box(0, 2.98, -1.05, 2.15, 0.5, 2.55, '#6cc18d');
    v.box(1.1, 2.8, -0.5, 0.75, 0.2, 1.0, '#2f7354');
    v.box(-1.1, 2.8, -0.5, 0.75, 0.2, 1.0, '#2f7354');
    v.box(0, 2.8, 0.55, 0.8, 0.22, 0.9, '#2f7354');
    for (const side of [-1, 1]) {
      v.box(side * 2.3, 1.85, -0.65, 0.5, 0.8, 5.05, '#d9b56b');
      v.box(side * 2.3, 1.35, -0.4, 0.38, 0.35, 3.8, '#ffe0a0');
      v.box(side * 1.85, 2.42, -0.65, 0.42, 0.5, 4.3, '#2e6f50');
    }
    v.box(0, 1.72, 1.95, 4.3, 0.62, 0.5, '#d9b56b');
    v.box(0, 1.72, -3.1, 4.0, 0.58, 0.48, '#d9b56b');
  }

  if (has('spines')) {
    for (const z of [-2.55, -1.85, 1.35, 2.2]) {
      v.box(0, bodyTop(z) + 0.55, z, 0.58, 1.0, 0.58, '#a6e86a');
      g.box(0, bodyTop(z) + 1.28, z, 0.36, 0.58, 0.36, '#f4ff9a');
    }
    for (const z of [-2.15, -1.0, 0.35, 1.5]) {
      for (const side of [-1, 1]) {
        const bx = bodyX(z, 0.1);
        v.box(side * (bx + 0.18), 0.2, z, 0.75, 0.55, 0.55, '#8fd44c');
        g.box(side * (bx + 0.72), 0.2, z, 0.5, 0.42, 0.42, '#efff9c');
      }
    }
  }

  if (has('regen')) {
    for (const z of [-1.85, -0.65, 0.55, 1.6]) {
      for (const side of [-1, 1]) {
        const bx = bodyX(z, -0.95);
        v.box(side * (bx + 0.02), -0.95, z, 0.38, 0.7, 0.72, '#2b9d85');
        g.box(side * (bx + 0.18), -0.95, z, 0.3, 0.45, 0.46, '#8bffde');
      }
    }
    g.box(0, bodyTop(-2.3) + 0.25, -2.3, 0.55, 0.42, 0.6, '#8bffde');
  }

  if (has('voltaic')) {
    const zs = [-2.4, -1.3, -0.2, 0.9];
    zs.forEach((z, i) => {
      for (const side of [-1, 1]) {
        const bx = bodyX(z, 0.6);
        v.box(side * (bx + 0.02), 0.55, z, 0.42, 0.72, 0.76, '#0b5666');
        g.box(side * (bx + 0.2), 0.55, z, 0.36, 0.48, 0.5, i % 2 ? '#ffe45c' : '#7df9ff');
      }
      v.box(0, bodyTop(z) + 0.18, z, 0.5, 0.42, 0.64, '#0b5666');
      g.box(0, bodyTop(z) + 0.42, z, 0.36, 0.34, 0.44, i % 2 ? '#7df9ff' : '#ffe45c');
    });
  }

  if (has('titan')) {
    for (const side of [-1, 1]) {
      v.box(side * 1.55, 2.15, 2.55, 0.55, 0.95, 1.05, '#e2a93d');
      v.box(side * 1.62, 2.88, 2.28, 0.48, 0.88, 0.72, '#ffd166');
      g.box(side * 1.66, 3.45, 2.1, 0.4, 0.4, 0.48, '#fff0a8');
      // golden flank guards
      v.box(side * (bodyX(1.7, 0.2) + 0.08), -0.1, 1.55, 0.42, 0.95, 0.9, '#e2a93d');
      v.box(side * (bodyX(1.7, 0.2) + 0.15), 0.45, 1.55, 0.42, 0.32, 0.6, '#ffe089');
    }
  }

  if (has('apex')) {
    // The crown is deliberately oversized — you earned it.
    v.box(0, 2.5, 1.8, 2.15, 0.45, 1.25, '#ffd166');
    v.box(0, 2.36, 2.34, 2.2, 0.28, 0.25, '#fff0a8');
    for (const cx of [-0.82, 0, 0.82]) {
      v.box(cx, 3.02, 1.8, 0.46, 0.8, 0.85, '#ffdf80');
      g.box(cx, 3.52, 1.8, 0.34, 0.32, 0.34, '#fff7c9');
    }
    // molten gold markings down the flanks
    for (const z of [-2.45, -1.35, -0.25, 0.85]) {
      for (const side of [-1, 1]) {
        g.box(side * (bodyX(z, 0.15) + 0.16), 0.15, z, 0.28, 0.4, 0.62, '#ffd166');
      }
    }
  }

  // ---- Tail ---------------------------------------------------------------
  const tv = new VoxelSet();
  const tg = new VoxelSet();
  tv.box(0, 0, -0.45, 1.0, 1.45, 1.25, '#128f96');
  const finTail = has('fins');
  tv.box(0, 0, -1.3, 0.55, finTail ? 2.7 : 2.2, 1.0, '#ff9f43');
  tv.box(0, -0.15, -2.05, 0.55, finTail ? 3.9 : 3.1, 1.0, '#ffb04e');
  tv.box(0, -0.4, -2.8, 0.5, finTail ? 3.7 : 2.8, 0.85, '#ffc45e');
  tv.box(0, -0.75, -3.45, 0.46, finTail ? 2.0 : 1.4, 0.72, '#ffd77a');
  if (finTail) {
    tg.box(0.32, 0, -2.25, 0.24, 2.9, 1.4, '#59e6dc');
    tg.box(-0.32, 0, -2.25, 0.24, 2.9, 1.4, '#59e6dc');
  }
  if (has('torpedo')) {
    tv.box(0, 2.7, -2.55, 0.46, 1.05, 1.6, '#59e6dc');
    tv.box(0, -2.95, -2.55, 0.46, 1.05, 1.6, '#59e6dc');
    tg.box(0, 0.4, -3.85, 0.34, 0.8, 1.2, '#b8fff4');
  }
  if (has('apex')) {
    tg.box(0, 0, -2.9, 0.3, 1.5, 1.6, '#fff1b8');
  }
  const tail = part(bob, unit, [0, 0, -3.7], tv, tg);

  // ---- Pectoral fins ------------------------------------------------------
  function buildFin(side) {
    const fv = new VoxelSet();
    const fg = new VoxelSet();
    if (!has('fins')) {
      fv.box(side * 0.55, -0.35, -0.2, 1.1, 0.42, 1.2, '#ff9f43');
      fv.box(side * 1.15, -0.75, -0.55, 0.9, 0.36, 0.95, '#ffbe55');
    } else {
      fv.box(side * 0.8, -0.15, -0.15, 1.4, 0.42, 1.6, '#ff9f43');
      fv.box(side * 1.6, -0.42, -0.55, 1.5, 0.38, 1.5, '#ffb454');
      fv.box(side * 2.35, -0.7, -1.05, 1.25, 0.34, 1.25, '#59e6dc');
      if (has('torpedo')) {
        fv.box(side * 3.05, -0.9, -1.55, 0.95, 0.3, 0.95, '#e9fffb');
      }
    }
    return part(bob, unit, [side * 1.82, -0.5, 1.2], fv, fg);
  }
  const finL = buildFin(1);
  const finR = buildFin(-1);

  // ---- Lower jaw ----------------------------------------------------------
  let jaw = null;
  if (has('jaws')) {
    const jv = new VoxelSet();
    const longTeeth = has('fangs');
    // upper jaw + upper teeth sit on the skull
    v.box(0, 0.62, 4.55, 2.4, 0.85, 1.5, '#0e8290');
    v.box(0, 1.12, 4.2, 1.35, 0.55, 1.1, '#0c6f7e');
    v.box(0, 1.38, 4.58, 1.0, 0.22, 0.7, '#6ff3df');
    for (const side of [-1, 1]) {
      v.box(side * 1.06, 0.12, 4.5, 0.36, 0.5, 1.75, '#0a6271');
      for (const z of [4.25, 4.9]) {
        v.box(side * 0.78, 0.1, z, 0.3, longTeeth ? 0.72 : 0.42, 0.32, '#fffdf0');
      }
    }
    for (const x of [-0.38, 0, 0.38]) {
      v.box(x, 0.1, 5.18, 0.3, longTeeth ? 0.8 : 0.45, 0.32, '#fffdf0');
    }
    // lower jaw
    jv.box(0, -0.2, 0.9, 2.2, 0.75, 2.3, '#0e8290');
    jv.box(0, -0.56, 0.75, 1.7, 0.32, 1.9, '#ffe8b0');
    for (const side of [-1, 1]) {
      jv.box(side * 0.95, 0.18, 1.0, 0.36, 0.36, 2.1, '#0a6271');
      for (const z of [0.95, 1.6]) {
        jv.box(side * 0.68, 0.36, z, 0.3, longTeeth ? 0.78 : 0.46, 0.32, '#fffdf0');
      }
    }
    for (const x of [-0.36, 0.36]) {
      jv.box(x, 0.36, 1.92, 0.3, longTeeth ? 0.86 : 0.5, 0.32, '#fffdf0');
    }
    jaw = part(bob, unit, [0, -0.78, 3.15], jv);
  }

  // ---- Crushing claws -----------------------------------------------------
  const claws = [];
  if (has('claws')) {
    for (const side of [-1, 1]) {
      const cv = new VoxelSet();
      const cg = new VoxelSet();
      cv.box(side * 0.45, 0.0, 0.35, 1.1, 0.85, 1.4, '#ff7a59');
      cv.box(side * 0.98, 0.15, 1.25, 1.45, 1.25, 1.3, '#e64f3d');
      cv.box(side * 0.55, 0.95, 1.95, 0.6, 0.55, 1.45, '#ff8a66');
      cv.box(side * 1.36, -0.5, 2.0, 0.6, 0.55, 1.5, '#c93b31');
      cv.box(side * 0.5, 0.95, 2.82, 0.5, 0.45, 0.68, '#ffe0b2');
      cv.box(side * 1.32, -0.48, 2.86, 0.5, 0.45, 0.68, '#ffe0b2');
      cg.box(side * 0.98, 0.55, 1.25, 0.3, 0.3, 0.8, '#ffb26b');
      claws.push({ side, node: part(bob, unit, [side * 2.05, -0.6, 2.55], cv, cg) });
    }
  }

  // ---- Grasping tentacles -------------------------------------------------
  const tentacles = [];
  if (has('tentacles')) {
    const defs = [
      { side: 1, pivot: [1.3, -1.35, 2.0] },
      { side: -1, pivot: [-1.3, -1.35, 2.0] },
      { side: 1, pivot: [1.5, -1.65, 0.6] },
      { side: -1, pivot: [-1.5, -1.65, 0.6] },
    ];
    defs.forEach((def, index) => {
      const tv2 = new VoxelSet();
      const tg2 = new VoxelSet();
      for (let i = 0; i < 5; i++) {
        const tx = def.side * (0.14 * i + 0.07 * i * i);
        const ty = -0.05 - 0.13 * i * i;
        const tz = -0.5 - i * 0.76;
        const color = i % 2 ? '#c084fc' : '#a855f7';
        if (i >= 3) {
          tg2.box(tx, ty, tz, 0.42, 0.42, 0.7, i === 4 ? '#7df9ff' : '#e9d5ff');
        } else {
          tv2.box(tx, ty, tz, 0.46, 0.46, 0.72, color);
        }
      }
      tentacles.push({ side: def.side, index, node: part(bob, unit, def.pivot, tv2, tg2) });
    });
  }

  // ---- Abyssal lure -------------------------------------------------------
  let lure = null;
  if (has('lure')) {
    const lv = new VoxelSet();
    const lg = new VoxelSet();
    lv.box(0, 0.45, 0.25, 0.36, 0.95, 0.36, '#0c6b78');
    lv.box(0, 1.2, 0.65, 0.34, 0.8, 0.34, '#128594');
    lv.box(0, 1.82, 1.15, 0.32, 0.55, 0.52, '#1eb5a8');
    lg.box(0, 2.15, 1.75, 0.92, 0.92, 0.92, '#ffe86b');
    lg.box(0, 2.15, 2.25, 0.48, 0.48, 0.48, '#ffffff');
    lure = part(bob, unit, [0, 2.0, 2.3], lv, lg);
    pointLight(lure, '#ffe86b', 10, 12, [0, 2.15, 2.1]);
  }

  // ---- Aura for the Apex --------------------------------------------------
  let aura = null;
  if (has('apex')) {
    const ringGeo = new THREE.RingGeometry(2.6, 3.0, 40, 1);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#ffd166',
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    aura = new THREE.Mesh(ringGeo, ringMat);
    aura.position.y = -2.2 * unit;
    aura.scale.set(1, 1, 1.25);
    bob.add(aura);
    // second tilted halo
    const halo = new THREE.Mesh(ringGeo.clone(), ringMat.clone());
    halo.material.opacity = 0.28;
    halo.material.color.set('#7df9ff');
    halo.position.y = 0.2 * unit;
    halo.rotation.x = Math.PI / 2;
    halo.scale.set(0.72, 0.72, 1.5);
    halo.name = 'halo';
    bob.add(halo);
  }

  root.scale.setScalar(size);

  // ---- Animation ----------------------------------------------------------
  let biteT = 0;
  let hurtT = 0;

  function animate(t, dt, ctx = {}) {
    const speed = Math.min(1.6, ctx.speed ?? 0.3);
    if (biteT > 0) biteT = Math.max(0, biteT - dt * 4.2);
    if (hurtT > 0) hurtT = Math.max(0, hurtT - dt * 4.5);
    const bt = Math.sin(Math.min(1, biteT) * Math.PI);
    const hurt = hurtT;

    bob.position.y = Math.sin(t * 2.25) * 0.075 + Math.sin(t * 4.6) * 0.022 * speed;
    bob.position.x = hurt > 0 ? Math.sin(t * 68) * 0.07 * hurt : 0;
    bob.rotation.z = Math.sin(t * 1.65) * 0.04;
    bob.rotation.x = Math.sin(t * 1.3) * 0.018;

    const freq = 5.0 + speed * 6.0;
    tail.rotation.y = Math.sin(t * freq) * (0.26 + speed * 0.3) + Math.sin(t * freq * 0.5) * 0.07;
    tail.rotation.x = Math.sin(t * 2.4) * 0.025;

    const flap = Math.sin(t * (3.4 + speed * 3.6)) * (0.28 + speed * 0.12);
    finL.rotation.z = flap - bt * 0.45;
    finR.rotation.z = -flap + bt * 0.45;
    finL.rotation.y = -0.15 - speed * 0.12;
    finR.rotation.y = 0.15 + speed * 0.12;

    if (jaw) {
      jaw.rotation.x = 0.05 + Math.sin(t * 1.7) * 0.025 + bt * 0.72;
    }
    claws.forEach(({ side, node }) => {
      node.rotation.y = side * (0.12 - bt * 0.42) + Math.sin(t * 2.6 + side) * 0.05;
      node.rotation.x = -0.1 + Math.sin(t * 3.1 + side * 0.6) * 0.06 - bt * 0.22;
    });
    tentacles.forEach(({ side, index, node }) => {
      node.rotation.y = Math.sin(t * 3.1 + index * 1.35) * 0.2 + side * (0.05 + bt * 0.28);
      node.rotation.x = Math.cos(t * 2.5 + index * 0.9) * 0.16 - 0.05 + bt * 0.25;
    });
    if (lure) {
      lure.rotation.z = Math.sin(t * 2.0) * 0.13;
      lure.rotation.x = Math.sin(t * 1.6 + 0.5) * 0.09;
    }
    if (aura) {
      aura.rotation.y = t * 0.8;
      aura.material.opacity = 0.42 + Math.sin(t * 3) * 0.12;
      const halo = aura.parent?.getObjectByName('halo');
      if (halo) halo.rotation.z = -t * 0.5;
    }
  }

  function playBite() { biteT = 1; }
  function playHurt() { hurtT = 1; }

  return {
    group: root,
    bob,
    unit,
    size,
    radius: 1.0 * size,
    height: 2.45 * size,
    animate,
    playBite,
    playHurt,
  };
}
