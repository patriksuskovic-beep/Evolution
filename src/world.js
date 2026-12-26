import * as THREE from 'three';
import { VoxelSet, MAT, voxMesh } from './models.js';
import { ZONES, WORLD_RADIUS, BOSS_POS } from './data.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const TAU = Math.PI * 2;

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothstep(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

/** The physical height of the highest voxel block at a world position. */
export function floorAt(x, z) {
  const cx = Math.round(x / 3) * 3;
  const cz = Math.round(z / 3) * 3;
  const r = Math.hypot(cx, cz);
  const shelf = -27 + Math.sin(cx * 0.13) * 1.2 + Math.cos(cz * 0.17) * 1.1 + Math.sin((cx + cz) * 0.07) * 0.8;
  const pit = -122 + Math.sin(cx * 0.21 + 1.3) * 1.6 + Math.cos(cz * 0.19) * 1.5;
  if (r <= 25.5) return Math.round(pit);
  if (r >= 35) return Math.round(shelf);
  const t = (r - 25.5) / 9.5;
  return Math.round(pit + (shelf - pit) * smoothstep(t));
}

// ---------------------------------------------------------------------------
// Terrain / prop builders
// ---------------------------------------------------------------------------

function buildTerrain() {
  const set = new VoxelSet();
  for (let ix = -21; ix <= 21; ix++) {
    for (let iz = -21; iz <= 21; iz++) {
      const cx = ix * 3;
      const cz = iz * 3;
      if (Math.hypot(cx, cz) > WORLD_RADIUS) continue;
      const h = floorAt(cx, cz);
      const n = Math.sin(cx * 1.7 + cz * 0.9) + Math.cos(cz * 1.3 - cx * 0.6);
      let top;
      let sub;
      if (h > -40) {
        // sunlit shelf: sand, seagrass patches and limestone
        if (n > 0.95) {
          top = n > 1.55 ? '#7f8f95' : '#5f9c72';
          sub = '#6d6f78';
        } else {
          top = n > 0 ? '#d9b97a' : n > -0.8 ? '#c8a66a' : '#e3c88e';
          sub = '#a1875f';
        }
      } else if (h > -108) {
        // rift wall rock fading to indigo
        const t = Math.max(0, Math.min(1, (-h - 40) / 68));
        const a = new THREE.Color('#536a7c');
        const b = new THREE.Color('#242b58');
        a.lerp(b, t);
        top = `#${a.getHexString()}`;
        const c = a.clone().multiplyScalar(0.72);
        sub = `#${c.getHexString()}`;
      } else {
        // abyssal basalt
        top = n > 0.4 ? '#2b3a66' : n > -0.6 ? '#1c2748' : '#131b35';
        sub = '#0d1329';
      }
      // top block + three supporting blocks
      set.box(cx, h - 0.9, cz, 2.95, 1.8, 2.95, top);
      set.box(cx, h - 2.7, cz, 2.95, 1.8, 2.95, sub);
      set.box(cx, h - 4.5, cz, 2.95, 1.8, 2.95, sub);
      set.box(cx, h - 6.3, cz, 2.95, 1.8, 2.95, sub);
    }
  }
  return voxMesh(set, 1, MAT.regular);
}

const CORAL_PALETTES = [
  { main: '#ff6f91', dark: '#d94f7c', tip: '#ffd1dd', base: '#6d5f7d' },
  { main: '#ff8c42', dark: '#d96a2c', tip: '#ffe3a2', base: '#6f6076' },
  { main: '#9d6bff', dark: '#7744d6', tip: '#e5d4ff', base: '#5e5f82' },
  { main: '#2ec4b6', dark: '#179c9c', tip: '#d4fff9', base: '#5d6d7c' },
  { main: '#f25f5c', dark: '#c23f4c', tip: '#ffd6c4', base: '#6d5d76' },
];

function buildCoral(rng, palette, tall = false) {
  const v = new VoxelSet();
  const g = new VoxelSet();
  v.box(0, 0.25, 0, 2.4, 1.1, 2.4, palette.base);
  v.box(0.6, 0.75, 0.4, 1.4, 0.6, 1.4, '#7b6b86');
  const branches = 3 + Math.floor(rng() * 3);
  const heightBase = tall ? 7 : 5;
  for (let b = 0; b < branches; b++) {
    const angle = (b / branches) * TAU + rng() * 0.7;
    const height = heightBase + Math.floor(rng() * 5);
    const bend = 1.4 + rng() * 2.5;
    let x = Math.cos(angle) * 0.55;
    let z = Math.sin(angle) * 0.55;
    let y = 0.9;
    for (let i = 0; i < height; i++) {
      const t = i / Math.max(1, height - 1);
      const color = i === height - 1 ? palette.tip : i % 3 === 0 ? palette.dark : palette.main;
      const size = 0.82 - t * 0.14;
      v.box(x, y, z, size, 0.84, size, color);
      // side twig
      if (i === Math.floor(height * 0.55) && rng() > 0.25) {
        const a2 = angle + (rng() > 0.5 ? 1 : -1) * (0.8 + rng() * 0.5);
        let tx = x;
        let tz = z;
        let ty = y;
        const twigLen = 2 + Math.floor(rng() * 3);
        for (let k = 0; k < twigLen; k++) {
          tx += Math.cos(a2) * 0.7;
          tz += Math.sin(a2) * 0.7;
          ty += 0.7;
          v.box(tx, ty, tz, 0.66, 0.68, 0.66, k === twigLen - 1 ? palette.tip : palette.main);
        }
      }
      y += 0.82;
      x += Math.cos(angle) * bend * t * 0.55;
      z += Math.sin(angle) * bend * t * 0.55;
    }
    if (palette.main === '#9d6bff' || palette.main === '#2ec4b6') {
      g.box(x, y - 0.35, z, 0.5, 0.5, 0.5, palette.tip);
    }
  }
  const group = new THREE.Group();
  group.add(voxMesh(v, 0.55, MAT.regular));
  if (g.items.length) group.add(voxMesh(g, 0.55, MAT.glow));
  return group;
}

function buildBrainCoral(rng, colorA, colorB) {
  const v = new VoxelSet();
  v.box(0, 0.3, 0, 4.4, 0.8, 4.4, '#676a7e');
  v.ellipsoid(0, 0.9, 0, 2.8, 2.0, 2.8, (x, y, z) => {
    const ridge = Math.sin(x * 1.7 + z * 1.1) + Math.cos(z * 1.9 - x * 0.7);
    return ridge > 0.5 ? colorA : colorB;
  }, (x, y) => y >= -1);
  return voxMesh(v, 0.52, MAT.regular);
}

function buildTubeCoral(rng, palette) {
  const v = new VoxelSet();
  const g = new VoxelSet();
  v.box(0, 0.25, 0, 2.8, 1.0, 2.8, palette.base);
  const n = 4 + Math.floor(rng() * 3);
  for (let i = 0; i < n; i++) {
    const a = rng() * TAU;
    const r = 0.3 + rng() * 1.1;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const h = 4 + Math.floor(rng() * 5);
    for (let k = 0; k < h; k++) {
      const w = 0.9 - k * 0.04;
      v.box(x, 1.0 + k * 0.82, z, w, 0.86, w, k === h - 1 ? palette.tip : k % 2 ? palette.main : palette.dark);
    }
    if (i % 2 === 0) g.box(x, 1.1 + h * 0.82, z, 0.45, 0.3, 0.45, palette.tip);
  }
  const group = new THREE.Group();
  group.add(voxMesh(v, 0.5, MAT.regular));
  if (g.items.length) group.add(voxMesh(g, 0.5, MAT.glow));
  return group;
}

function buildBoulder(rng) {
  const v = new VoxelSet();
  const rx = 1.6 + rng() * 1.8;
  const h = 1 + rng() * 1.8;
  v.ellipsoid(0, 0.2, 0, rx, h, rx * (0.8 + rng() * 0.3), (x, y, z) => {
    const m = (x * 3 + z * 5 + y * 7 + 60) % 4;
    return m === 0 ? '#6e8394' : y >= 1 ? '#8299a5' : '#566b7b';
  }, (x, y) => y >= -1);
  return voxMesh(v, 0.62, MAT.regular);
}

function buildArch() {
  const v = new VoxelSet();
  const g = new VoxelSet();
  const stone = ['#59657f', '#6d7a95', '#4a5570'];
  for (const side of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      const x = side * (4.6 - Math.sin((k / 8) * Math.PI) * 1.0);
      v.box(x, 0.55 + k * 1.0, 0, 1.35, 1.02, 1.35, stone[(k + (side > 0 ? 1 : 0)) % 3]);
      if (k % 3 === 0) v.box(x + side * 0.3, 0.55 + k * 1.0, 0.4, 1.7, 0.55, 1.0, '#7b8aa3');
    }
    // coral growing on the pillars
    v.box(side * 4.3, 1.9, 1.0, 0.5, 1.6, 0.5, '#ff7ea1');
    v.box(side * 4.1, 2.8, 1.2, 0.45, 1.0, 0.45, '#ffc2d4');
    v.box(side * 3.8, 6.7, -0.7, 0.55, 1.4, 0.55, '#2ec4b6');
    g.box(side * 3.8, 7.5, -0.7, 0.4, 0.4, 0.4, '#c9fff8');
  }
  for (let x = -3.7; x <= 3.7; x += 1.05) {
    const lift = Math.abs(x) < 2 ? 0.2 : 0;
    v.box(x, 8.85 + lift, 0, 1.05, 1.0, 1.25, stone[Math.round(Math.abs(x) * 2) % 3]);
  }
  // hanging vines
  for (const x of [-2.4, -0.9, 1.2, 2.8]) {
    const len = 2 + Math.floor(Math.abs(x) * 1.2);
    for (let k = 0; k < len; k++) {
      v.box(x + Math.sin(k * 1.3) * 0.25, 7.9 - k * 0.85, 0.25, 0.36, 0.72, 0.36, k % 2 ? '#4aa87a' : '#7bc47f');
    }
  }
  const group = new THREE.Group();
  group.add(voxMesh(v, 0.8, MAT.regular));
  group.add(voxMesh(g, 0.8, MAT.glow));
  return group;
}

function buildKelp(rng) {
  const root = new THREE.Group();
  const segments = [];
  const count = 8 + Math.floor(rng() * 4);
  const greens = ['#2c9a6b', '#3eb377', '#56c271', '#8fd76b'];
  let parent = root;
  for (let i = 0; i < count; i++) {
    const seg = new THREE.Group();
    seg.position.y = i === 0 ? 0.05 : 1.2;
    parent.add(seg);
    parent = seg;
    segments.push(seg);
    const v = new VoxelSet();
    v.box(0, 0.6, 0, 0.44, 1.35, 0.44, greens[i % greens.length]);
    const dir = i % 2 === 0 ? 1 : -1;
    v.box(dir * 0.65, 0.65, 0.0, 1.05, 0.24, 0.72, '#7bc96f');
    v.box(dir * 1.05, 0.95 + rng() * 0.2, 0.1, 0.5, 0.55, 0.55, '#a4de6a');
    if (i > 1) v.box(-dir * 0.55, 0.25, 0.1, 0.8, 0.2, 0.6, '#58b96f');
    seg.add(voxMesh(v, 1, MAT.regular));
  }
  const top = new VoxelSet();
  top.box(0, 0.85, 0, 0.5, 1.1, 0.5, '#9fe375');
  top.box(0.35, 1.25, 0, 0.45, 0.5, 0.45, '#c7ef8b');
  parent.add(voxMesh(top, 1, MAT.regular));
  return { group: root, segments, phase: rng() * TAU, amp: 0.045 + rng() * 0.03 };
}

function buildGlowSpire(rng, palette) {
  const group = new THREE.Group();
  const v = new VoxelSet();
  const g = new VoxelSet();
  v.box(0, 0.3, 0, 3.4, 1.1, 3.4, '#131a33');
  const stacks = 2 + Math.floor(rng() * 3);
  for (let s = 0; s < stacks; s++) {
    const a = rng() * TAU;
    const r = rng() * 1.2;
    let x = Math.cos(a) * r;
    let z = Math.sin(a) * r;
    const h = 3 + Math.floor(rng() * 4);
    for (let k = 0; k < h; k++) {
      v.box(x, 0.9 + k * 0.85, z, 1.0 - k * 0.08, 0.88, 1.0 - k * 0.08, k % 2 ? '#232e58' : '#1a2348');
      x += (rng() - 0.5) * 0.18;
      z += (rng() - 0.5) * 0.18;
    }
    g.box(x, 0.9 + h * 0.85, z, 0.62, 0.9, 0.62, palette[0]);
    g.box(x + 0.35, 0.9 + h * 0.85 + 0.25, z, 0.38, 0.45, 0.38, palette[1]);
  }
  group.add(voxMesh(v, 0.75, MAT.regular));
  group.add(voxMesh(g, 0.75, MAT.glow));
  return group;
}

function buildRibs() {
  const v = new VoxelSet();
  const g = new VoxelSet();
  const bone = ['#9aa9bd', '#c4d0dd', '#73829a'];
  for (let rib = 0; rib < 5; rib++) {
    const z = -5 + rib * 2.6;
    const reach = 5.4 - Math.abs(rib - 2) * 0.55;
    const height = 8.5 - Math.abs(rib - 2) * 0.7;
    const steps = 9;
    for (const side of [-1, 1]) {
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const x = side * reach * Math.cos(t * Math.PI * 0.5);
        const y = height * Math.sin(t * Math.PI * 0.5) + 0.3;
        v.box(x, y, z + side * t * 0.45, 1.0 - t * 0.25, 0.95 - t * 0.2, 1.0 - t * 0.2, bone[(k + rib) % 3]);
      }
    }
    // glowing barnacles on the ribs
    g.box(sideOf(rib) * (reach - 0.6), 4.6 + (rib % 2) * 1.6, z, 0.4, 0.45, 0.45, rib % 2 ? '#7df9ff' : '#ff9d5c');
  }
  // spine ridge along the sand
  for (let z = -7; z <= 7; z += 1.2) {
    v.box(0, 0.35, z, 1.2, 0.62, 0.92, bone[Math.abs(Math.round(z)) % 3]);
  }
  const group = new THREE.Group();
  group.add(voxMesh(v, 0.86, MAT.regular));
  group.add(voxMesh(g, 0.86, MAT.glow));
  return group;
}
function sideOf(n) { return n % 2 === 0 ? 1 : -1; }

// ---------------------------------------------------------------------------
// World
// ---------------------------------------------------------------------------

const ENV_ANCHORS = [
  { d: 0, zone: ZONES[0] },
  { d: 25, zone: ZONES[0] },
  { d: 37, zone: ZONES[1] },
  { d: 54, zone: ZONES[1] },
  { d: 66, zone: ZONES[2] },
  { d: 83, zone: ZONES[2] },
  { d: 95, zone: ZONES[3] },
  { d: 150, zone: ZONES[3] },
];

export class World {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor('#0a4a63', 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#15758f', 30, 128);
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.1, 260);
    this.camera.position.set(-44, -7, -9);

    this.envKeys = ENV_ANCHORS.map((a) => ({
      d: a.d,
      top: new THREE.Color(a.zone.top),
      horizon: new THREE.Color(a.zone.horizon),
      bottom: new THREE.Color(a.zone.bottom),
      fogNear: a.zone.fogNear,
      fogFar: a.zone.fogFar,
    }));
    this._c1 = new THREE.Color();
    this._c2 = new THREE.Color();
    this._c3 = new THREE.Color();

    this.kelp = [];
    this.rays = [];
    this.glowMeshes = [];
    this.time = 0;

    this.buildSky();
    this.buildLights();
    this.buildTerrainAndProps();
    this.buildSurface();
    this.buildRays();
    this.buildParticles();
    this.updateEnvironment(10, 0, this.camera);
  }

  resize(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(width, height, false);
  }

  buildSky() {
    const geo = new THREE.SphereGeometry(190, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color('#42b9cb') },
        uHorizon: { value: new THREE.Color('#15758f') },
        uBottom: { value: new THREE.Color('#0a465e') },
        uSun: { value: new THREE.Color('#e8ffff') },
        uDay: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uBottom;
        uniform vec3 uSun;
        uniform float uDay;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 col;
          if (d.y >= 0.0) {
            col = mix(uHorizon, uTop, pow(clamp(d.y, 0.0, 1.0), 0.55));
          } else {
            col = mix(uHorizon, uBottom, pow(clamp(-d.y, 0.0, 1.0), 0.5));
          }
          float sun = pow(max(dot(d, normalize(vec3(0.18, 0.95, 0.28))), 0.0), 10.0);
          float glow = pow(max(dot(d, normalize(vec3(0.18, 0.95, 0.28))), 0.0), 2.5);
          col += uSun * (sun * 0.5 + glow * 0.1) * uDay;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.renderOrder = -20;
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);
  }

  buildLights() {
    this.hemi = new THREE.HemisphereLight('#c1f5ff', '#17425a', 1.75);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#e4fbff', 2.6);
    this.sun.position.set(22, 70, 18);
    this.scene.add(this.sun);
    this.ambient = new THREE.AmbientLight('#3c7fa6', 0.5);
    this.scene.add(this.ambient);
  }

  buildTerrainAndProps() {
    const rng = mulberry(20261226);
    this.terrain = buildTerrain();
    this.terrain.frustumCulled = false;
    this.scene.add(this.terrain);

    const heroSpots = [];
    const place = (x, z, obj, yOffset = 0) => {
      const y = floorAt(x, z) + yOffset;
      obj.position.set(x, y, z);
      this.scene.add(obj);
      heroSpots.push({ x, z });
    };

    // --- Curated hero reef just ahead of the starting position ------------
    const heroCorals = [
      [-46.5, 13.5, 0, false, 0.7],
      [-38.8, 12.0, 1, true, 2.2],
      [-51.8, 10.5, 2, false, 4.1],
      [-33.2, 13.5, 3, false, 1.0],
      [-42.0, 19.5, 1, false, 3.3],
      [-48.2, 20.5, 0, true, 5.2],
      [-37.0, 26.5, 2, true, 0.4],
      [-52.5, 27.0, 3, false, 2.7],
      [-45.5, 31.5, 0, true, 1.5],
      [-33.5, 34.0, 1, false, 4.6],
      [-56.0, 17.0, 4, false, 0.2],
      [-29.5, 22.0, 3, false, 2.9],
      [-47.0, -8.0, 2, false, 1.1],
      [-39.0, -11.0, 1, true, 3.8],
      [-53.5, -3.0, 3, false, 5.0],
    ];
    for (const [x, z, pal, tall, rot] of heroCorals) {
      const obj = buildCoral(rng, CORAL_PALETTES[pal], tall);
      obj.rotation.y = rot;
      place(x, z, obj);
    }
    const brains = [[-49.5, 16.5, '#8fd694', '#5aa979'], [-36.0, 17.5, '#ffb36b', '#f0784f'], [-43.8, 25.5, '#c7a6ff', '#8a63d9']];
    for (const [x, z, a, b] of brains) place(x, z, buildBrainCoral(rng, a, b));
    const tubes = [[-53.0, 20.5, 2], [-40.0, 29.5, 0], [-57.0, 9.0, 3], [-31.5, 27.5, 1]];
    for (const [x, z, pal] of tubes) {
      const o = buildTubeCoral(rng, CORAL_PALETTES[pal]);
      o.rotation.y = rng() * TAU;
      place(x, z, o);
    }
    const arch = buildArch();
    arch.rotation.y = 0.35;
    place(-49.5, 25.5, arch);

    // --- Kelp forest --------------------------------------------------------
    const heroKelp = [
      [-41.0, 15.5, 0.5], [-53.0, 13.5, 0.8], [-36.5, 20.5, 0.65], [-45.0, 23.5, 0.9],
      [-55.0, 23.0, 0.75], [-40.0, 33.0, 0.85], [-30.5, 30.0, 0.6], [-50.5, 34.0, 0.9],
      [-57.5, 14.0, 0.7], [-33.0, 8.0, 0.55], [-47.0, -5.0, 0.8], [-37.5, -8.0, 0.72],
      [-56.0, 1.0, 0.66], [-41.0, 37.0, 0.8],
    ];
    for (const [x, z, scale] of heroKelp) {
      const k = buildKelp(rng);
      k.group.scale.setScalar(scale);
      const y = floorAt(x, z, 0);
      k.group.position.set(x, y, z);
      this.scene.add(k.group);
      this.kelp.push(k);
      heroSpots.push({ x, z });
    }

    // --- Scattered shelf reef dressing --------------------------------------
    const near = (x, z, dist) => heroSpots.some((s) => Math.hypot(s.x - x, s.z - z) < dist);
    let placed = 0;
    let guard = 0;
    while (placed < 26 && guard++ < 400) {
      const a = rng() * TAU;
      const r = 37 + rng() * 25;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x + 44, z - 4) < 7 || near(x, z, 4.2)) continue;
      const kind = rng();
      let obj;
      let kelp = null;
      if (kind < 0.52) {
        obj = buildCoral(rng, CORAL_PALETTES[Math.floor(rng() * CORAL_PALETTES.length)], rng() > 0.7);
      } else if (kind < 0.75) {
        kelp = buildKelp(rng);
        kelp.group.scale.setScalar(0.55 + rng() * 0.4);
        obj = kelp.group;
      } else if (kind < 0.9) {
        obj = buildBoulder(rng);
      } else {
        obj = buildBrainCoral(rng, '#ffb36b', '#e6d08a');
      }
      obj.rotation.y = rng() * TAU;
      obj.position.set(x, floorAt(x, z), z);
      this.scene.add(obj);
      if (kelp) this.kelp.push(kelp);
      heroSpots.push({ x, z });
      placed++;
    }
    // A few boulders and coral on the trench lip for silhouette interest
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU + rng() * 0.3;
      const r = 31 + rng() * 4;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const obj = i % 3 === 0 ? buildCoral(rng, CORAL_PALETTES[i % 5], true) : i % 3 === 1 ? buildBoulder(rng) : buildTubeCoral(rng, CORAL_PALETTES[(i + 2) % 5]);
      obj.position.set(x, floorAt(x, z), z);
      obj.rotation.y = rng() * TAU;
      this.scene.add(obj);
    }

    // --- Abyssal throne dressing --------------------------------------------
    const crystalPalettes = [
      ['#7df9ff', '#e6ffff'],
      ['#ff8a5c', '#ffe0a2'],
      ['#c084fc', '#f2e4ff'],
      ['#62f5c8', '#e6fff5'],
    ];
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU + rng() * 0.4;
      const r = 6 + rng() * 19;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.hypot(x - BOSS_POS.x, z - BOSS_POS.z) < 5.5) continue;
      const obj = buildGlowSpire(rng, crystalPalettes[i % crystalPalettes.length]);
      obj.position.set(x, floorAt(x, z), z);
      obj.rotation.y = rng() * TAU;
      this.scene.add(obj);
    }
    const ribs = buildRibs();
    ribs.position.set(-1.5, floorAt(-1.5, 6.5), 6.5);
    ribs.rotation.y = 0.22;
    this.scene.add(ribs);

    // A couple of deep lights around the throne.
    const l1 = new THREE.PointLight('#7df9ff', 55, 34, 2);
    l1.position.set(-10, -108, -9);
    this.scene.add(l1);
    const l2 = new THREE.PointLight('#ff8a5c', 50, 32, 2);
    l2.position.set(9, -112, 8);
    this.scene.add(l2);
    this.deepLights = [l1, l2];
  }

  buildSurface() {
    const geo = new THREE.PlaneGeometry(240, 240, 1, 1);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      uniforms: {
        uTime: { value: 0 },
        uDeep: { value: new THREE.Color('#0a6a82') },
        uBright: { value: new THREE.Color('#c8fbff') },
        uOpacity: { value: 0.5 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uDeep;
        uniform vec3 uBright;
        uniform float uOpacity;
        varying vec2 vWorld;
        void main() {
          vec2 p = vWorld * 0.085;
          float t = uTime * 0.5;
          float w = sin(p.x * 1.6 + t) + sin(p.y * 2.0 - t * 1.2) + sin((p.x + p.y) * 1.2 + t * 0.7);
          float caustic = pow(max(0.0, sin(p.x * 3.2 + w) * sin(p.y * 2.8 - w * 0.8)), 2.0);
          float ripple = 0.5 + 0.5 * sin(p.x * 0.8 + p.y * 1.1 + uTime * 0.6);
          vec3 col = mix(uDeep, uBright, caustic * 0.75 + ripple * 0.15);
          gl_FragColor = vec4(col, (0.34 + caustic * 0.4 + ripple * 0.1) * uOpacity);
        }
      `,
    });
    this.surfaceMat = mat;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 2.6;
    mesh.renderOrder = -5;
    this.scene.add(mesh);
  }

  buildRays() {
    const rng = mulberry(77123);
    const rayMat = () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        fog: false,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0.7 },
          uPhase: { value: rng() * TAU },
          uColor: { value: new THREE.Color('#b8fbff') },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform float uOpacity;
          uniform float uPhase;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float x = abs(vUv.x - 0.5) * 2.0;
            float beam = pow(max(0.0, 1.0 - x), 2.4);
            float topFade = smoothstep(0.0, 0.12, vUv.y);
            float bottomFade = 1.0 - smoothstep(0.35, 1.0, vUv.y);
            float shimmer = 0.7 + 0.3 * sin(uTime * 0.9 + vUv.x * 8.0 + uPhase);
            gl_FragColor = vec4(uColor * (0.75 + 0.25 * vUv.y), beam * topFade * bottomFade * shimmer * uOpacity * 0.13);
          }
        `,
      });
    const spots = [
      [-44, 12, 6.5, 55, 0.2], [-36, 22, 5.0, 48, 1.0], [-51, 24, 7.5, 60, 2.1], [-40, 34, 5.5, 52, 0.5],
      [-55, 8, 4.5, 46, 1.7], [-31, 15, 5.0, 50, 2.6], [-47, -2, 5.5, 52, 0.9], [-39, -9, 4.5, 44, 1.4],
      [-58, 30, 6.5, 54, 0.1], [-28, 30, 5.0, 48, 2.3], [-53, 40, 5.0, 46, 1.1], [-36, 42, 6.0, 54, 0.7],
      [-46, 20, 3.6, 40, 2.9], [24, 26, 6.0, 50, 0.4], [34, -20, 5.5, 52, 1.9],
    ];
    for (const [x, z, width, height, phase] of spots) {
      const mat = rayMat();
      mat.uniforms.uPhase.value = phase;
      const geo = new THREE.PlaneGeometry(1, 1, 1, 1);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 2.8 - height / 2, z);
      mesh.scale.set(width, height, 1);
      mesh.rotation.y = (rng() - 0.5) * 1.3;
      mesh.renderOrder = 2;
      mesh.userData.baseYaw = mesh.rotation.y;
      mesh.userData.phase = phase;
      mesh.userData.baseOpacity = 0.75 + rng() * 0.35;
      this.scene.add(mesh);
      this.rays.push(mesh);
    }
  }

  buildParticles() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.8)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;

    const makeCloud = (count, half, size, opacity, speedMin, speedMax) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const data = [];
      const palette = [new THREE.Color('#c9fff8'), new THREE.Color('#8be9ff'), new THREE.Color('#fff4c7'), new THREE.Color('#b8c7ff')];
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() * 2 - 1) * half;
        positions[i * 3 + 1] = (Math.random() * 2 - 1) * half;
        positions[i * 3 + 2] = (Math.random() * 2 - 1) * half;
        const c = palette[Math.floor(Math.random() * palette.length)];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
        data.push({
          vx: (Math.random() - 0.5) * 0.35,
          vy: speedMin + Math.random() * (speedMax - speedMin),
          vz: (Math.random() - 0.5) * 0.35,
        });
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: tex,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        sizeAttenuation: true,
        fog: false,
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      this.scene.add(points);
      return { points, positions, data, half, count, geo };
    };

    this.dust = makeCloud(850, 25, 0.2, 0.75, 0.12, 0.5);
    this.bubbles = makeCloud(120, 22, 0.42, 0.5, 0.35, 0.9);
  }

  updateParticles(dt, camera) {
    const step = (cloud) => {
      const { positions, data, half, count, geo } = cloud;
      for (let i = 0; i < count; i++) {
        const d = data[i];
        let x = positions[i * 3] + d.vx * dt;
        let y = positions[i * 3 + 1] + d.vy * dt;
        let z = positions[i * 3 + 2] + d.vz * dt;
        if (y > half) y -= half * 2;
        if (x > half) x -= half * 2;
        if (x < -half) x += half * 2;
        if (z > half) z -= half * 2;
        if (z < -half) z += half * 2;
        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
      }
      geo.attributes.position.needsUpdate = true;
      cloud.points.position.copy(camera.position);
    };
    step(this.dust);
    step(this.bubbles);
  }

  updateAmbient(time, dt, camera, depth) {
    this.time = time;
    const day = smoothstep(1 - depth / 92);
    this.sky.position.copy(camera.position);
    this.sky.material.uniforms.uTime && (this.sky.material.uniforms.uTime.value = time);
    this.surfaceMat.uniforms.uTime.value = time;
    this.surfaceMat.uniforms.uOpacity.value = 0.15 + day * 0.5;

    for (const ray of this.rays) {
      ray.material.uniforms.uTime.value = time;
      ray.material.uniforms.uOpacity.value = ray.userData.baseOpacity * day;
      ray.rotation.y = ray.userData.baseYaw + Math.sin(time * 0.09 + ray.userData.phase) * 0.18;
      ray.visible = day > 0.015;
    }
    for (const k of this.kelp) {
      k.segments.forEach((seg, i) => {
        seg.rotation.z = Math.sin(time * 0.85 + k.phase + i * 0.36) * k.amp * (0.5 + i * 0.11);
        seg.rotation.x = Math.cos(time * 0.7 + k.phase * 1.3 + i * 0.3) * k.amp * 0.6;
      });
    }
    if (this.deepLights) {
      this.deepLights[0].intensity = 48 + Math.sin(time * 1.7) * 10;
      this.deepLights[1].intensity = 44 + Math.sin(time * 1.3 + 1.5) * 10;
    }
    this.updateParticles(dt, camera);
  }

  updateEnvironment(depth, time, camera) {
    const keys = this.envKeys;
    let a = keys[0];
    let b = keys[keys.length - 1];
    for (let i = 0; i < keys.length - 1; i++) {
      if (depth >= keys[i].d && depth <= keys[i + 1].d) {
        a = keys[i];
        b = keys[i + 1];
        break;
      }
    }
    if (depth <= keys[0].d) b = a;
    if (depth >= keys[keys.length - 1].d) a = b;
    const t = a === b ? 0 : Math.max(0, Math.min(1, (depth - a.d) / (b.d - a.d)));

    this._c1.copy(a.top).lerp(b.top, t);
    this._c2.copy(a.horizon).lerp(b.horizon, t);
    this._c3.copy(a.bottom).lerp(b.bottom, t);

    const u = this.sky.material.uniforms;
    u.uTop.value.copy(this._c1);
    u.uHorizon.value.copy(this._c2);
    u.uBottom.value.copy(this._c3);
    const day = smoothstep(1 - depth / 92);
    u.uDay.value = 0.15 + day * 0.85;

    this.scene.fog.color.copy(this._c2);
    this.scene.fog.near = a.fogNear + (b.fogNear - a.fogNear) * t;
    this.scene.fog.far = a.fogFar + (b.fogFar - a.fogFar) * t;
    this.renderer.setClearColor(this._c2, 1);

    const d = Math.max(0, Math.min(1, depth / 105));
    this.hemi.intensity = 1.85 - d * 1.15;
    this.hemi.color.setRGB(0.76 - d * 0.5, 0.96 - d * 0.44, 1.0 - d * 0.26);
    this.hemi.groundColor.setRGB(0.09 - d * 0.04, 0.26 - d * 0.14, 0.35 - d * 0.1);
    this.sun.intensity = 2.7 * (1 - smoothstep(d * 1.25)) + 0.18;
    this.ambient.intensity = 0.5 - d * 0.12;
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}
