import * as THREE from 'three';

// Shared materials. Every voxel model is baked into one vertex-coloured mesh
// per animated part, so dozens of creatures stay cheap to draw.
export const MAT = {
  regular: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  glowSoft: new THREE.MeshBasicMaterial({
    vertexColors: true,
    toneMapped: false,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
  }),
};

const FACES = [
  { n: [1, 0, 0], v: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]], shade: 0.9 },
  { n: [-1, 0, 0], v: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]], shade: 0.84 },
  { n: [0, 1, 0], v: [[-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1]], shade: 1.08 },
  { n: [0, -1, 0], v: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], shade: 0.8 },
  { n: [0, 0, 1], v: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], shade: 0.98 },
  { n: [0, 0, -1], v: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]], shade: 0.88 },
];

/** A tiny declarative voxel collector. */
export class VoxelSet {
  constructor() {
    this.items = [];
  }

  /** Add a box centred at (x,y,z) measured in voxel units. */
  box(x, y, z, w, h, d, color) {
    this.items.push({ x, y, z, w, h, d, color });
    return this;
  }

  cube(x, y, z, color) {
    return this.box(x, y, z, 1, 1, 1, color);
  }

  /**
   * Voxelised ellipsoid. Integer centres around (cx,cy,cz); colourFn(ox,oy,oz)
   * returns a hex colour. Optional filter(ox,oy,oz) trims voxels.
   */
  ellipsoid(cx, cy, cz, rx, ry, rz, colorFn, filter = null) {
    const nx = Math.ceil(rx);
    const ny = Math.ceil(ry);
    const nz = Math.ceil(rz);
    for (let ox = -nx; ox <= nx; ox++) {
      for (let oy = -ny; oy <= ny; oy++) {
        for (let oz = -nz; oz <= nz; oz++) {
          const q = (ox * ox) / (rx * rx) + (oy * oy) / (ry * ry) + (oz * oz) / (rz * rz);
          if (q > 1.001) continue;
          if (filter && !filter(ox, oy, oz)) continue;
          const color = typeof colorFn === 'function' ? colorFn(ox, oy, oz) : colorFn;
          if (!color) continue;
          this.items.push({ x: cx + ox, y: cy + oy, z: cz + oz, w: 1, h: 1, d: 1, color });
        }
      }
    }
    return this;
  }

  /** Add a flat 2D pixel sprite in a plane, handy for fins and tail fans. */
  flatZY(x, rows, colorAt, z0 = 0, y0 = 0) {
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] === ' ') continue;
        const color = typeof colorAt === 'function' ? colorAt(row[c], r, c) : colorAt;
        if (!color) continue;
        this.items.push({ x, y: y0 - r, z: z0 - c, w: 0.5, h: 1, d: 1, color });
      }
    }
    return this;
  }
}

/** Bake voxels into a single vertex-coloured, non-indexed BufferGeometry. */
export function buildVoxelGeometry(voxels, unit = 1) {
  const count = voxels.length;
  const positions = new Float32Array(count * 36 * 3);
  const normals = new Float32Array(count * 36 * 3);
  const colors = new Float32Array(count * 36 * 3);
  const tmp = new THREE.Color();
  let p = 0;

  for (let i = 0; i < count; i++) {
    const voxel = voxels[i];
    const hw = voxel.w * 0.5 * unit;
    const hh = voxel.h * 0.5 * unit;
    const hd = voxel.d * 0.5 * unit;
    const cx = voxel.x * unit;
    const cy = voxel.y * unit;
    const cz = voxel.z * unit;
    tmp.set(voxel.color);
    // Stable per-voxel brightness jitter makes the voxel grid readable.
    const hash = Math.sin(voxel.x * 12.9898 + voxel.y * 78.233 + voxel.z * 37.719 + voxel.w * 4.1) * 43758.5453;
    const jitter = 0.93 + (hash - Math.floor(hash)) * 0.14;

    for (let f = 0; f < FACES.length; f++) {
      const face = FACES[f];
      const shade = face.shade * jitter;
      const r = Math.min(1.25, tmp.r * shade);
      const g = Math.min(1.25, tmp.g * shade);
      const b = Math.min(1.25, tmp.b * shade);
      const verts = face.v;
      // Two triangles: 0,1,2 and 0,2,3
      const order = [0, 1, 2, 0, 2, 3];
      for (let k = 0; k < 6; k++) {
        const v = verts[order[k]];
        positions[p] = cx + v[0] * hw;
        positions[p + 1] = cy + v[1] * hh;
        positions[p + 2] = cz + v[2] * hd;
        normals[p] = face.n[0];
        normals[p + 1] = face.n[1];
        normals[p + 2] = face.n[2];
        colors[p] = r;
        colors[p + 1] = g;
        colors[p + 2] = b;
        p += 3;
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeBoundingSphere();
  return geo;
}

export function flat(list) {
  if (!list) return [];
  return list instanceof VoxelSet ? list.items : list;
}
