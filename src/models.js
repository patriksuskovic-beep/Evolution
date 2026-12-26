import * as THREE from 'three';
import { VoxelSet, buildVoxelGeometry, MAT } from './voxel.js';

export { MAT, VoxelSet };

export const clamp = THREE.MathUtils.clamp;
export const lerp = THREE.MathUtils.lerp;

export function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function angleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function dampAngle(current, target, lambda, dt) {
  return current + angleDelta(current, target) * (1 - Math.exp(-lambda * dt));
}

export function items(voxels) {
  if (!voxels) return [];
  return voxels instanceof VoxelSet ? voxels.items : voxels;
}

export function voxMesh(voxels, unit, material) {
  const list = items(voxels);
  const mesh = new THREE.Mesh(buildVoxelGeometry(list, unit), material || MAT.regular);
  mesh.frustumCulled = true;
  return mesh;
}

/**
 * Create a pivot group at `pivot` (voxel units) with regular + glowing voxel
 * meshes whose coordinates are local to that pivot. Adds it to `parent`.
 */
export function part(parent, unit, pivot, voxels, glowVoxels = null, opts = {}) {
  const holder = new THREE.Group();
  holder.position.set(pivot[0] * unit, pivot[1] * unit, pivot[2] * unit);
  const reg = items(voxels);
  const gl = items(glowVoxels);
  if (reg.length) holder.add(voxMesh(reg, unit, opts.regularMaterial || MAT.regular));
  if (gl.length) holder.add(voxMesh(gl, unit, opts.glowMaterial || MAT.glow));
  parent.add(holder);
  return holder;
}

/** A side-mounted eye pointing outwards along +X (side=1) or -X (side=-1). */
export function sideEye(v, x, y, z, side = 1, opts = {}) {
  const s = opts.s ?? 0.65;
  const white = opts.white ?? '#f7fff8';
  const black = opts.black ?? '#07111c';
  v.box(x, y, z, 0.5, s, s * 1.1, white);
  v.box(x + side * 0.3, y, z + s * 0.14, 0.32, s * 0.56, s * 0.62, black);
  // a small brow voxel gives every creature a bit of attitude
  if (opts.brow) v.box(x, y + s * 0.55, z - s * 0.1, 0.62, s * 0.24, s * 1.15, opts.brow);
}

/** A forward-facing eye (for crabs, puffers and other round faces). */
export function frontEye(v, x, y, z, opts = {}) {
  const s = opts.s ?? 0.65;
  v.box(x, y, z, s, s, 0.45, opts.white ?? '#f7fff8');
  v.box(x, y - s * 0.04, z + 0.28, s * 0.55, s * 0.58, 0.3, opts.black ?? '#07111c');
}

export function pointLight(parent, color, intensity, distance, pos, unit = 1) {
  const light = new THREE.PointLight(color, intensity, distance, 2);
  light.position.set(pos[0] * unit, pos[1] * unit, pos[2] * unit);
  parent.add(light);
  return light;
}

export function makeSpike(set, x, y, z, dx, dy, dz, color, tipColor, tipGlow, size = 0.8) {
  // a chunky stepped voxel spike along a cardinal-ish direction
  const n = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / n;
  const uy = dy / n;
  const uz = dz / n;
  set.box(x, y, z, Math.abs(dx) > 0.5 ? size : size * 0.85, Math.abs(dy) > 0.5 ? size : size * 0.85, Math.abs(dz) > 0.5 ? size : size * 0.85, color);
  const tx = x + ux * size * 0.75;
  const ty = y + uy * size * 0.75;
  const tz = z + uz * size * 0.75;
  const s2 = size * 0.62;
  (tipGlow || set).box(tx, ty, tz, Math.abs(dx) > 0.5 ? s2 : s2 * 0.8, Math.abs(dy) > 0.5 ? s2 : s2 * 0.8, Math.abs(dz) > 0.5 ? s2 : s2 * 0.8, tipColor);
}
