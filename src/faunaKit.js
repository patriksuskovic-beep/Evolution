import * as THREE from 'three';
import { VoxelSet, MAT, part, sideEye, frontEye, pointLight, makeSpike, voxMesh, items } from './models.js';

export { VoxelSet, MAT, part, sideEye, frontEye, pointLight, makeSpike, voxMesh, items };

export const TAU = Math.PI * 2;
export const randPhase = () => Math.random() * TAU;

export function addStatic(parent, v, g, unit, opts = {}) {
  if (v && items(v).length) parent.add(voxMesh(v, unit, opts.regularMaterial || MAT.regular));
  if (g && items(g).length) parent.add(voxMesh(g, unit, opts.glowMaterial || MAT.glow));
}

/** Shared tail-fin sway used by the riff-fish builders. */
export function swayTail(tail, t, speed, amp = 0.35) {
  tail.rotation.y = Math.sin(t * (4.8 + speed * 5.5)) * (amp * (0.65 + speed * 0.5));
}
