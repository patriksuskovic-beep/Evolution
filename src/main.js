// ---------------------------------------------------------------------------
// TIDEBORN — Voxel Evolution
// Main game loop: player, fauna AI, combat, evolution lab, HUD and progression.
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import '@fontsource-variable/outfit';
import '@fontsource/silkscreen';
import './style.css';

import { World, floorAt } from './world.js';
import { buildPlayerModel } from './playerModel.js';
import { buildFaunaModel } from './faunaModels.js';
import { AudioEngine } from './audio.js';
import { clamp, damp, dampAngle } from './models.js';
import {
  Ecosystem,
  PREDATOR_PREY,
  PREY_PREDATORS,
  ECO_RESOURCE_KEYS,
} from './ecosystem.js';
import {
  START_POS,
  WORLD_RADIUS,
  BOSS_POS,
  SPAWN_ANGLE,
  SECTOR_OFFSET,
  SECTOR_HALF,
  ZONE_MAP,
  ZONES,
  getZoneAt,
  wrapAngle,
  DNA,
  BRANCHES,
  SKILLS,
  SKILL_MAP,
  SPECIES,
  ECOSYSTEM,
  RESOURCES,
  playerPhase,
} from './data.js';

// ===========================================================================
// Constants & helpers
// ===========================================================================

const TAU = Math.PI * 2;
const $ = (id) => document.getElementById(id);
const fmtMult = (n) => {
  const fixed = n.toFixed(2);
  return fixed.endsWith('0') ? n.toFixed(1) : fixed;
};
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const ZONE_Y = {
  shallows: [-25, -4],
  kelp: [-25, -4],
  coral: [-25, -4],
  open: [-29.5, -4],
  reef: [-58, -34],
  twilight: [-88, -62],
  abyss: [-114, -95],
  ember: [-118.5, -108.2],
};

const ZONE_ICONS = {
  shallows: 'sun',
  kelp: 'kelp',
  coral: 'coral',
  open: 'current',
  reef: 'wave',
  twilight: 'moon',
  abyss: 'crown',
  ember: 'flame',
};

const SPECIES_COLORS = {
  krill: '#9ffcff',
  fry: '#ffd166',
  needle: '#ff5f6d',
  crab: '#ff8a66',
  puffer: '#ffd166',
  jelly: '#ff8be8',
  turtle: '#8be08a',
  barracuda: '#9ff0ff',
  eel: '#ffe45c',
  angler: '#7df9ff',
  shark: '#8fd8ff',
  squid: '#e08cff',
  orca: '#dfe9ff',
  leviathan: '#ff9d5c',
  minnow: '#c6f2ff',
  grazer: '#8fd76b',
  mantis: '#4fbf7f',
  parrot: '#ff9d6b',
  moray: '#4fd18a',
  sardine: '#e3f6ff',
  manta: '#7fb2ee',
  shrimp: '#ffb7a2',
  embercrab: '#ff7a3c',
  cinder: '#ff8a4c',
  lantern: '#8fd7ff',
  gulper: '#d7d2f2',
};

// ---------------------------------------------------------------------------
// SVG icon set (all inline, stroke = currentColor)
// ---------------------------------------------------------------------------

const ICON_PATHS = {
  jaw: '<path d="M4 9c2.5-2 5-2 8 0s5.5 2 8 0"/><path d="M4 9c0 4.5 2.2 7.5 5.2 8.6l.9-3 1.9 2.7 1.9-2.7.9 3C17.8 16.5 20 13.5 20 9"/>',
  fangs: '<path d="M4 5h16"/><path d="M6 5l1.5 9L10 9l2 9 2-9 2.5 5L18 5"/>',
  claw: '<path d="M12 3C7 3 4 7 4 11c0 3 2 5 4.5 5.5L9 11l3-2"/><path d="M12 3c5 0 8 4 8 8 0 3-2 5-4.5 5.5L15 11l-3-2"/><path d="M9 11c1.5 1 4.5 1 6 0"/>',
  bolt: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
  fin: '<path d="M4 19c6-1 11-6 13-14 3 6 2 13-3 16-3 1.5-7 1-10-2z"/><path d="M7 17c3-2 5-5 7-9"/>',
  torpedo: '<path d="M3 12h11"/><path d="M10 6l8 6-8 6z"/><path d="M5 8l3 4-3 4"/>',
  tentacle: '<path d="M7 3c0 4-2 5-2 8s3 4 3 7 2 3 2 3"/><path d="M12 3c0 4 2 5 2 8s-3 4-3 7"/><path d="M17 3c0 4 2 5 2 8s-3 4-3 7"/>',
  lure: '<path d="M12 8V6c0-2.5 3-3 4.5-1"/><circle cx="12" cy="14" r="5"/><path d="M10 14h4M12 12v4"/>',
  scale: '<path d="M12 3 4 8l8 5 8-5z"/><path d="M4 13l8 5 8-5"/><path d="M12 8v10"/>',
  shell: '<path d="M4 18a8 8 0 0 1 16 0z"/><path d="M12 10v8M8 11l1 7M16 11l-1 7"/>',
  spine: '<path d="M12 21V9"/><path d="M12 9 8 5M12 9l4-4M7 14l-3-2M17 14l3-2"/>',
  core: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  titan: '<path d="M12 3l4 4H8z"/><path d="M5 21v-9M12 21V9M19 21v-9"/><path d="M5 14l-2-2M19 14l2-2"/>',
  crown: '<path d="M3 18h18l1-10-5 4-5-8-5 8-5-4z"/><path d="M4 21h16"/>',
  dna: '<path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M8 7h8M8 17h8"/>',
  soundOn: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12"/>',
  soundOff: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  rise: '<path d="M12 20V5M6 11l6-6 6 6"/>',
  dive: '<path d="M12 4v15M6 13l6 6 6-6"/>',
  dash: '<path d="M4 12h12"/><path d="M11 6l6 6-6 6"/><path d="M20 5v14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  wave: '<path d="M2 9c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/><path d="M2 15c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/>',
  kelp: '<path d="M12 21c-2-4 1-7 1-11 0-3-2-5-2-7"/><path d="M12 21c2-4 4-6 4-10 0-2-1-4-1-6"/><path d="M12 21c-3-3-6-4-7-7"/><path d="M8 19c-2-1-3-3-3-5"/>',
  coral: '<path d="M12 21v-8"/><path d="M12 13c0-3 2-5 2-8"/><path d="M12 15c0-3-2-4-3-7"/><path d="M14 9c2 0 3-1 4-3"/><path d="M9 10c-2 0-3-1-4-3"/><path d="M5 21h14"/>',
  current: '<path d="M3 8c3-3 5 3 8 0s5 3 8 0"/><path d="M3 13c3-3 5 3 8 0s5 3 8 0"/><path d="M6 18h11M14 15l3 3-3 3"/>',
  flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 0-6 1-9z"/>',
  school: '<path d="M2 8c2-2 5-2 7 0s5 2 7 0"/><path d="M16 8l4-2v4z"/><path d="M2 15c2-2 5-2 7 0s5 2 7 0"/><path d="M16 15l4-2v4z"/>',
  moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
  skull: '<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 4 6v3h8v-3c2.5-1 4-3 4-6a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M10 20v-2M14 20v-2"/>',
  warning: '<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

function icon(name, size = 18) {
  const key = ICON_PATHS[name] ? name : 'eye';
  const paths = name === 'bite' ? ICON_PATHS.jaw : ICON_PATHS[key];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

// ---------------------------------------------------------------------------
// Game + player state
// ---------------------------------------------------------------------------

const game = {
  state: 'title', // title | playing | paused | lab | dead | victory
  organs: [],
  ep: 2,
  dna: new Set(),
  kills: 0,
  elapsed: 0,
  totalEpEarned: 0,
  deepest: 0,
  bossKilled: false,
  selectedSkill: 'jaws',
};

const player = {
  pos: new THREE.Vector3(START_POS.x, START_POS.y, START_POS.z),
  vel: new THREE.Vector3(),
  yaw: Math.atan2(-START_POS.x, -START_POS.z),
  hp: 60,
  alive: true,
  model: null,
  radius: 1,
  stats: null,
  biteCd: 0,
  biteCdMax: 0.52,
  dashCd: 0,
  dashCdMax: 2.4,
  dashT: 0,
  dashDir: new THREE.Vector3(0, 0, 1),
  invuln: 0,
  biteLunge: 0,
  speedNorm: 0,
};

const cam = { yaw: player.yaw + Math.PI, pitch: 0.2, dist: 12.5, targetDist: 12.5, shake: 0 };

function deriveStats(organs) {
  const has = (id) => organs.includes(id);
  let maxHp = 60;
  let flatBite = 10;
  let biteBonus = 0;
  let speedMult = 1;
  let dr = 0;
  let epMult = 1;
  let reach = 2.0;
  let bleed = 0;
  let stun = 0;
  let shock = 0;
  let slow = 0;
  let crit = 0;
  let thorns = 0;
  let regen = 0;
  let killHeal = 0;
  let dashMult = 1;

  if (has('jaws')) { flatBite += 7; reach += 0.45; }
  if (has('fangs')) { flatBite += 10; bleed = 5; }
  if (has('claws')) { flatBite += 8; dr += 0.05; stun = 0.6; }
  if (has('voltaic')) { flatBite += 6; shock = 0.5; }
  if (has('fins')) speedMult += 0.14;
  if (has('torpedo')) { speedMult += 0.24; dashMult *= 0.65; }
  if (has('tentacles')) { reach += 0.6; slow = 0.4; epMult += 0.15; }
  if (has('lure')) { epMult += 0.3; crit += 0.1; }
  if (has('scales')) { maxHp += 30; dr += 0.08; }
  if (has('carapace')) { dr += 0.3; maxHp += 15; }
  if (has('spines')) { maxHp += 20; thorns = 12; }
  if (has('regen')) { maxHp += 15; killHeal = 10; regen = 1.2; }
  if (has('titan')) { maxHp += 70; biteBonus += 0.3; speedMult += 0.15; }
  if (has('apex')) { maxHp += 80; biteBonus += 0.4; speedMult += 0.2; dr += 0.15; }

  dr = Math.min(0.8, dr);
  return {
    maxHp: Math.round(maxHp),
    bite: Math.round(flatBite * (1 + biteBonus)),
    speedMult,
    dr,
    epMult,
    reach,
    bleed,
    stun,
    shock,
    slow,
    crit,
    thorns,
    regen,
    killHeal,
    dashCdMax: 2.4 * dashMult,
  };
}

function recomputeStats(healDelta = false) {
  const oldMax = player.stats ? player.stats.maxHp : 60;
  player.stats = deriveStats(game.organs);
  player.dashCdMax = player.stats.dashCdMax;
  player.biteCdMax = 0.52;
  if (healDelta) {
    const delta = Math.max(0, player.stats.maxHp - oldMax);
    player.hp = Math.min(player.stats.maxHp, player.hp + delta);
  }
  player.hp = Math.min(player.hp, player.stats.maxHp);
}

// ---------------------------------------------------------------------------
// DOM shortcuts (queried once)
// ---------------------------------------------------------------------------

const canvas = $('game-canvas');
const hud = $('hud');
const titleScreen = $('title-screen');
const labOverlay = $('lab-overlay');
const ecoOverlay = $('eco-overlay');
const pauseOverlay = $('pause-overlay');
const endOverlay = $('end-overlay');
const damageFlash = $('damage-flash');
const floatLayer = $('float-layer');
const toastsEl = $('toasts');
const reticle = $('target-reticle');
const waypoint = $('waypoint');
const bossBar = $('boss-bar');
const zoneBanner = $('zone-banner');
const radarCanvas = $('radar');

const el = {
  zoneName: $('zone-name'),
  zoneSigil: $('zone-sigil'),
  depthValue: $('depth-value'),
  depthMarker: $('depth-marker'),
  missionCount: $('mission-count'),
  missionText: $('mission-text'),
  epValue: $('ep-value'),
  epChip: document.querySelector('.ep-chip'),
  labButton: $('lab-button'),
  labButtonIcon: $('lab-button-icon'),
  labBadge: $('lab-badge'),
  soundButton: $('sound-button'),
  pauseButton: $('pause-button'),
  bossFill: $('boss-fill'),
  bossStatus: $('boss-status'),
  zoneBannerTitle: $('zone-banner-title'),
  zoneBannerKicker: $('zone-banner-kicker'),
  zoneBannerSub: $('zone-banner-sub'),
  targetName: $('target-name'),
  targetTier: $('target-tier'),
  targetSub: $('target-sub'),
  targetHpFill: $('target-hp-fill'),
  wpTitle: $('wp-title'),
  wpDist: $('wp-dist'),
  phaseLabel: $('phase-label'),
  organCount: $('organ-count'),
  hpFill: $('hp-fill'),
  hpText: $('hp-text'),
  hpBar: document.querySelector('.hp-bar'),
  statDmg: $('stat-dmg'),
  statSpd: $('stat-spd'),
  statArm: $('stat-arm'),
  statEp: $('stat-ep'),
  actionBite: $('action-bite'),
  actionDash: $('action-dash'),
  cdBite: $('cd-bite'),
  cdDash: $('cd-dash'),
  radarZone: $('radar-zone'),
  labEp: $('lab-ep'),
  labTree: $('lab-tree'),
  labPreview: $('lab-preview'),
  previewName: $('preview-name'),
  nodeDetail: $('node-detail'),
  labStats: $('lab-stats'),
  dnaCodex: $('dna-codex'),
  endShell: $('end-shell'),
  titleSoundNote: $('title-sound-note'),
  ecoStrip: $('eco-strip'),
  ecoHealthFill: $('eco-health-fill'),
  ecoHealthStatus: $('eco-health-status'),
  ecoSpeciesCount: $('eco-species-count'),
  ecoEventShort: $('eco-event-short'),
  ecoButton: $('eco-button'),
  ecoButtonIcon: $('eco-button-icon'),
  ecoEventChip: $('eco-event-chip'),
  ecoGlobalPct: $('eco-global-pct'),
  ecoGlobalRing: $('eco-global-ring'),
  ecoResources: $('eco-resources'),
  ecoEventCard: $('eco-event-card'),
  ecoHistory: $('eco-history'),
  ecoZoneTabs: $('eco-zone-tabs'),
  ecoZoneDetail: $('eco-zone-detail'),
  ecoSpeciesList: $('eco-species-list'),
};

function setText(node, text) {
  if (node && node.textContent !== text) node.textContent = text;
}

// ---------------------------------------------------------------------------
// Lab preview scene (secondary renderer kept inside the Evolution Lab)
// ---------------------------------------------------------------------------

let labRenderer = null;
let labScene = null;
let labCam = null;
let labModel = null;
let labPreviewKey = '';
let labPreviewTime = 0;

function disposeGroup(group) {
  group.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material && !obj.material.userData?.shared) {
      // Shared voxel materials live in voxel.js and are flagged on first use.
      if (!obj.material.userData) obj.material.userData = {};
    }
  });
}

function ensureLabRenderer() {
  if (labRenderer) return;
  labRenderer = new THREE.WebGLRenderer({ canvas: el.labPreview, alpha: true, antialias: true });
  labRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  labRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  labRenderer.toneMappingExposure = 1.08;
  labRenderer.outputColorSpace = THREE.SRGBColorSpace;
  labScene = new THREE.Scene();
  labCam = new THREE.PerspectiveCamera(32, 2, 0.1, 60);
  labCam.position.set(3.7, 1.35, 5.6);
  labCam.lookAt(0, 0.1, -0.15);
  labScene.add(new THREE.HemisphereLight('#e4fcff', '#163a4a', 2.1));
  const key = new THREE.DirectionalLight('#ffffff', 2.3);
  key.position.set(3, 6, 5);
  labScene.add(key);
  const rim = new THREE.DirectionalLight('#6fe9ff', 1.5);
  rim.position.set(-5, 2, -4);
  labScene.add(rim);
  const fill = new THREE.PointLight('#ffc857', 6, 14, 2);
  fill.position.set(1.5, 0.5, 3);
  labScene.add(fill);
}

function syncLabPreview() {
  ensureLabRenderer();
  const sizeKey = game.organs.join(',');
  if (labModel && sizeKey === labPreviewKey) return;
  labPreviewKey = sizeKey;
  if (labModel) {
    labScene.remove(labModel.group);
    disposeGroup(labModel.group);
  }
  labModel = buildPlayerModel(game.organs);
  labModel.group.rotation.y = 0.35;
  labModel.group.position.y = -0.05;
  labScene.add(labModel.group);
}

function resizeLabPreview() {
  ensureLabRenderer();
  const w = el.labPreview.clientWidth || 340;
  const h = el.labPreview.clientHeight || 160;
  labRenderer.setSize(w, h, false);
  labCam.aspect = w / h;
  labCam.updateProjectionMatrix();
}

function updateLabPreview(dt) {
  if (!labRenderer || !labModel) return;
  labPreviewTime += dt;
  labModel.group.rotation.y = 0.35 + Math.sin(labPreviewTime * 0.55) * 0.55;
  labModel.animate(labPreviewTime, dt, { speed: 0.4 });
  labRenderer.render(labScene, labCam);
}

// ===========================================================================
// World + fauna
// ===========================================================================

const world = new World(canvas);
const audio = new AudioEngine();
const eco = new Ecosystem();
eco.onEvent = handleEcoEvent;
let ecoSelectedZone = 'shallows';

const entities = [];
const respawns = {};
let entitySeq = 1;
const effects = [];

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _toP = new THREE.Vector3();
const _dirP = new THREE.Vector3();
const _camTarget = new THREE.Vector3();
const _camFwd = new THREE.Vector3();
const _camRight = new THREE.Vector3();

const PARTICLE_GEO = new THREE.BoxGeometry(0.24, 0.24, 0.24);
const RING_GEO = new THREE.RingGeometry(0.82, 1, 36);

const rand = (a, b) => a + Math.random() * (b - a);

function sectorSpawnPos(zoneId, rMin = 36.5, rMax = 58.5, spread = 0.85) {
  const base = SPAWN_ANGLE + (SECTOR_OFFSET[zoneId] || 0);
  const a = base + (Math.random() * 2 - 1) * SECTOR_HALF * spread;
  const r = rMin + Math.random() * (rMax - rMin);
  return { x: Math.cos(a) * r, z: Math.sin(a) * r };
}

function pickSpawn(type, index, fixedPos) {
  const def = SPECIES[type];
  if (fixedPos) return fixedPos.clone();
  if (def.habitat === 'boss') return new THREE.Vector3(BOSS_POS.x, BOSS_POS.y, BOSS_POS.z);

  // Prey gets a few friendly starters right near the player's spawn point.
  if (def.zone === 'shallows' && def.habitat === 'shelfWater' && def.role === 'prey' && index >= 0 && index < 4) {
    for (let tries = 0; tries < 30; tries++) {
      const a = Math.random() * TAU;
      const d = 6 + Math.random() * 11;
      const x = START_POS.x + Math.cos(a) * d;
      const z = START_POS.z + Math.sin(a) * d;
      const r = Math.hypot(x, z);
      if (r < 37 || r > 59) continue;
      const y = clamp(-13 + rand(-5, 5), ZONE_Y.shallows[0], ZONE_Y.shallows[1]);
      return new THREE.Vector3(x, Math.max(y, floorAt(x, z) + 2.5), z);
    }
  }

  if (def.habitat === 'shelfFloor') {
    for (let tries = 0; tries < 40; tries++) {
      const { x, z } = sectorSpawnPos(def.zone, 37, 58.5, 0.82);
      if (def.zone === 'shallows' && Math.hypot(x - START_POS.x, z - START_POS.z) < 12) continue;
      return new THREE.Vector3(x, floorAt(x, z) + def.radius * 0.5 + 0.65, z);
    }
  }

  if (def.habitat === 'shelfWater') {
    for (let tries = 0; tries < 40; tries++) {
      const { x, z } = sectorSpawnPos(def.zone, 36.5, 58.5, 0.85);
      if (def.zone === 'shallows' && def.role !== 'prey' && Math.hypot(x - START_POS.x, z - START_POS.z) < 22) continue;
      const yr = ZONE_Y[def.zone] || [-23, -4];
      const y = yr[0] + Math.random() * (yr[1] - yr[0]);
      return new THREE.Vector3(x, Math.max(y, floorAt(x, z) + def.radius + 1.2), z);
    }
  }

  if (def.habitat === 'openWater') {
    for (let tries = 0; tries < 30; tries++) {
      const a = Math.random() * TAU;
      const r = 3.5 + Math.random() * 19;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = rand(-29, -4.5);
      return new THREE.Vector3(x, y, z);
    }
  }

  if (def.habitat === 'emberWater') {
    for (let tries = 0; tries < 30; tries++) {
      const a = Math.random() * TAU;
      const r = 3 + Math.random() * 20;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const floor = floorAt(x, z);
      const y = Math.max(rand(-119, -108.6), floor + def.radius * 0.6 + 1.0);
      return new THREE.Vector3(x, Math.min(y, -108.3), z);
    }
  }

  if (def.habitat === 'emberFloor') {
    for (let tries = 0; tries < 30; tries++) {
      const a = Math.random() * TAU;
      const r = 3.5 + Math.random() * 19;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      return new THREE.Vector3(x, floorAt(x, z) + def.radius * 0.5 + 0.65, z);
    }
  }

  // pitWater species live in the deep water column of their home zone.
  const yr = ZONE_Y[def.zone] || [-30, -8];
  const a = Math.random() * TAU;
  const r = 4 + Math.random() * 18;
  const x = Math.cos(a) * r;
  const z = Math.sin(a) * r;
  const y = yr[0] + Math.random() * (yr[1] - yr[0]);
  return new THREE.Vector3(x, y, z);
}

function pickWander(e) {
  const def = e.def;
  const a = Math.random() * TAU;
  let tx;
  let tz;
  if (def.habitat === 'pitWater' || def.habitat === 'boss') {
    const rad = 4 + Math.random() * 8;
    tx = e.home.x + Math.cos(a) * rad;
    tz = e.home.z + Math.sin(a) * rad;
    const r = Math.hypot(tx, tz);
    if (r > 23) { tx *= 23 / r; tz *= 23 / r; }
  } else if (def.habitat === 'openWater' || def.habitat === 'emberWater' || def.habitat === 'emberFloor') {
    const rad = 3.5 + Math.random() * 19;
    tx = Math.cos(a) * rad;
    tz = Math.sin(a) * rad;
  } else {
    const base = SPAWN_ANGLE + (SECTOR_OFFSET[def.zone] || 0);
    const ang = base + (Math.random() * 2 - 1) * SECTOR_HALF * 0.78;
    const rad = 37 + Math.random() * 19;
    tx = Math.cos(ang) * rad;
    tz = Math.sin(ang) * rad;
  }
  const yr = ZONE_Y[def.zone] || [-24, -5];
  let ty;
  if (def.habitat === 'shelfFloor' || def.habitat === 'emberFloor') {
    ty = floorAt(tx, tz) + def.radius * 0.5 + 0.65;
  } else {
    const floor = floorAt(tx, tz);
    const minY = Math.max(yr[0], floor + def.radius * 0.6 + 0.9);
    ty = clamp(e.home.y + (Math.random() * 2 - 1) * 2.5, Math.min(minY, yr[1]), yr[1]);
  }
  e.wanderTarget.set(tx, ty, tz);
  e.wanderT = 3 + Math.random() * 4;
}

function spawnEntity(type, index = -1, fixedPos = null) {
  const def = SPECIES[type];
  if (!def) return null;
  if (type === 'leviathan' && game.bossKilled) return null;
  const model = buildFaunaModel(type);
  const pos = pickSpawn(type, index, fixedPos);
  const e = {
    id: entitySeq++,
    type,
    def,
    model,
    group: model.group,
    pos,
    home: pos.clone(),
    vel: new THREE.Vector3(),
    yaw: Math.random() * TAU,
    hp: def.hp,
    maxHp: def.hp,
    alive: true,
    windup: 0,
    attackCd: 0,
    huntCd: def.role === 'predator' ? rand(2, 7) : 0,
    stunT: 0,
    slowT: 0,
    bleedT: 0,
    bleedDps: 0,
    bleedTick: 0,
    auraCd: 0,
    wanderTarget: new THREE.Vector3(),
    wanderT: 0,
    bobSeed: Math.random() * 10,
    animSpeed: 0.2,
    // boss-only
    engaged: false,
    engagedPrev: false,
    chargeCd: 5.5,
    chargeT: 0,
    chargeHit: false,
    chargeDir: new THREE.Vector3(0, 0, 1),
    enraged: false,
  };
  model.group.position.copy(pos);
  model.group.rotation.order = 'YXZ';
  model.group.rotation.y = e.yaw;
  world.scene.add(model.group);
  entities.push(e);
  pickWander(e);
  return e;
}

function spawnAll() {
  for (const def of Object.values(SPECIES)) {
    const count = def.boss ? 1 : eco.targetCount(def.id);
    for (let i = 0; i < count; i++) {
      if (def.id === 'leviathan') {
        spawnEntity(def.id, 0, new THREE.Vector3(BOSS_POS.x, BOSS_POS.y, BOSS_POS.z));
      } else {
        spawnEntity(def.id, i);
      }
    }
  }
}

function clampEntity(e) {
  const def = e.def;
  if (def.habitat === 'boss') {
    clampBoss(e);
    return;
  }
  const r = Math.hypot(e.pos.x, e.pos.z);

  if (def.habitat === 'shelfWater' || def.habitat === 'shelfFloor') {
    // Keep shelf creatures inside their own 120° biome sector.
    const base = SPAWN_ANGLE + (SECTOR_OFFSET[def.zone] || 0);
    let ang = Math.atan2(e.pos.z, e.pos.x);
    let d = wrapAngle(ang - base);
    const lim = SECTOR_HALF - 0.035;
    if (d > lim) ang = base + lim;
    else if (d < -lim) ang = base - lim;
    const rr = clamp(r, 35.5, WORLD_RADIUS - 4);
    e.pos.x = Math.cos(ang) * rr;
    e.pos.z = Math.sin(ang) * rr;
    const yr = ZONE_Y[def.zone] || [-25, -3];
    const floor = floorAt(e.pos.x, e.pos.z);
    if (def.habitat === 'shelfFloor') {
      e.pos.y = floor + def.radius * 0.5 + 0.65;
      e.vel.y = 0;
    } else {
      const minY = Math.min(floor + def.radius * 0.6 + 1.0, yr[1]);
      e.pos.y = clamp(e.pos.y, minY, yr[1]);
    }
    return;
  }

  if (def.habitat === 'openWater') {
    // Open Blue water column above the trench.
    if (r > 23.5) {
      const s = 23.5 / Math.max(0.001, r);
      e.pos.x *= s; e.pos.z *= s;
    }
    e.pos.y = clamp(e.pos.y, -29.5, -4);
    return;
  }

  if (def.habitat === 'emberWater' || def.habitat === 'emberFloor') {
    // Ember Vent Fields at the bottom of the trench.
    if (r > 23.5) {
      const s = 23.5 / Math.max(0.001, r);
      e.pos.x *= s; e.pos.z *= s;
    }
    const yr = ZONE_Y.ember;
    const floor = floorAt(e.pos.x, e.pos.z);
    if (def.habitat === 'emberFloor') {
      e.pos.y = floor + def.radius * 0.5 + 0.65;
      e.vel.y = 0;
    } else {
      const minY = Math.min(Math.max(yr[0], floor + def.radius * 0.6 + 1.0), yr[1]);
      e.pos.y = clamp(e.pos.y, minY, yr[1]);
    }
    return;
  }

  // pitWater — stay inside the open shaft
  if (r > 24) {
    const s = 24 / Math.max(0.001, r);
    e.pos.x *= s; e.pos.z *= s;
  }
  const yr = ZONE_Y[def.zone] || [-90, -34];
  e.pos.y = clamp(e.pos.y, yr[0], yr[1]);
}

function clampBoss(e) {
  const r = Math.hypot(e.pos.x, e.pos.z);
  if (r > 23.5) {
    const s = 23.5 / r;
    e.pos.x *= s; e.pos.z *= s;
  }
  e.pos.y = clamp(e.pos.y, -114, -95);
  e.pos.y = Math.max(e.pos.y, floorAt(e.pos.x, e.pos.z) + e.def.radius * 0.6 + 1.0);
}

function steerVec(e, dx, dy, dz, speed, dt, face = true) {
  const k = 1 - Math.exp(-3.0 * dt);
  e.vel.x += (dx * speed - e.vel.x) * k;
  e.vel.y += (dy * speed - e.vel.y) * k;
  e.vel.z += (dz * speed - e.vel.z) * k;
  e.pos.addScaledVector(e.vel, dt);
  clampEntity(e);
  if (face) {
    const hs = Math.hypot(e.vel.x, e.vel.z);
    if (hs > 0.3) e.yaw = dampAngle(e.yaw, Math.atan2(e.vel.x, e.vel.z), 6.5, dt);
  }
}

function wander(e, dt, speedScale = 0.32, face = true) {
  e.wanderT -= dt;
  const wt = e.wanderTarget;
  const wx = wt.x - e.pos.x;
  const wy = wt.y - e.pos.y;
  const wz = wt.z - e.pos.z;
  const wd = Math.hypot(wx, wy, wz);
  if (e.wanderT <= 0 || wd < 1.2) {
    pickWander(e);
    return;
  }
  steerVec(e, wx / wd, wy / wd, wz / wd, e.def.speed * speedScale, dt, face);
}

function fleeFromPlayer(e, speed, dt, dirP) {
  const wob = Math.sin(worldTime * 1.7 + e.bobSeed);
  let fx = -dirP.x + wob * 0.45;
  let fy = -dirP.y * 0.45 + Math.sin(worldTime * 2.1 + e.bobSeed) * 0.2;
  let fz = -dirP.z + Math.cos(worldTime * 1.3 + e.bobSeed) * 0.45;
  const len = Math.hypot(fx, fy, fz) || 1;
  fx /= len; fy /= len; fz /= len;
  steerVec(e, fx, fy, fz, speed, dt);
}

function fleeFromThreat(e, threat, speed, dt) {
  let fx = e.pos.x - threat.pos.x;
  let fy = (e.pos.y - threat.pos.y) * 0.5;
  let fz = e.pos.z - threat.pos.z;
  const len = Math.hypot(fx, fy, fz) || 1;
  const wob = Math.sin(worldTime * 1.9 + e.bobSeed) * 0.35;
  fx = fx / len + wob;
  fy = fy / len + Math.sin(worldTime * 2.3 + e.bobSeed) * 0.2;
  fz = fz / len + Math.cos(worldTime * 1.4 + e.bobSeed) * 0.35;
  const l2 = Math.hypot(fx, fy, fz) || 1;
  steerVec(e, fx / l2, fy / l2, fz / l2, speed, dt);
}

function findThreat(e) {
  const hunters = PREY_PREDATORS[e.type];
  if (!hunters || !hunters.length) return null;
  let best = null;
  let bestD = e.def.detect * 1.05;
  for (const o of entities) {
    if (!o.alive || o === e) continue;
    if (!hunters.includes(o.type)) continue;
    if (o.def.zone !== e.def.zone) continue;
    const d = o.pos.distanceTo(e.pos);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}

function findPreyTarget(e, range) {
  const list = PREDATOR_PREY[e.type];
  if (!list || !list.length) return null;
  let best = null;
  let bestD = range;
  for (const o of entities) {
    if (!o.alive || o === e || o.def.boss) continue;
    if (!list.includes(o.type)) continue;
    if (o.def.zone !== e.def.zone) continue;
    // Only genuinely vulnerable creatures are hunted in the water. Predators
    // and armoured defenders still pressure stocks in the ecosystem model,
    // but they do not silently wipe each other out between frames.
    if (o.def.role !== 'prey' && o.def.role !== 'drift') continue;
    const d = o.pos.distanceTo(e.pos);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}

function devourPrey(pred, prey) {
  if (!prey.alive) return;
  prey.alive = false;
  prey.hp = 0;
  world.scene.remove(prey.group);
  spawnBurst(prey.pos, SPECIES_COLORS[prey.type] || '#9ffcff', 7, 3.6);
  if (prey.def.respawn) {
    const [lo, hi] = prey.def.respawn;
    (respawns[prey.type] || (respawns[prey.type] = [])).push(rand(lo * 0.6, hi * 0.8));
  }
  eco.onPredation(pred.type, prey.type);
}

function hunterTick(e, dt, dist, dirP, apexOwner) {
  const def = e.def;
  const spd = def.speed * (e.slowT > 0 ? 0.6 : 1);

  if (apexOwner && dist < def.detect * 2.4) {
    e.windup = 0;
    fleeFromPlayer(e, def.speed * 1.4, dt, dirP);
    return;
  }

  if (e.windup > 0) {
    e.windup -= dt;
    steerVec(e, dirP.x, dirP.y * 0.4, dirP.z, def.speed * 0.32, dt, false);
    e.yaw = dampAngle(e.yaw, Math.atan2(dirP.x, dirP.z), 9, dt);
    if (e.windup <= 0) {
      e.windup = 0;
      if (e.alive && player.alive && dist <= def.range + player.radius + 1.6) {
        damagePlayer(def.damage, e);
      }
    }
    return;
  }

  const chasing = dist < def.detect && player.alive;
  if (chasing) {
    const stopDist = def.range * 0.82 + player.radius * 0.5;
    if (dist > stopDist) {
      steerVec(e, dirP.x, dirP.y * 0.6, dirP.z, spd, dt, false);
    } else {
      steerVec(e, 0, 0, 0, 0, dt, false);
    }
    e.yaw = dampAngle(e.yaw, Math.atan2(dirP.x, dirP.z), 7.5, dt);

    if (dist <= def.range + player.radius && e.attackCd <= 0) {
      e.windup = def.windup || 0.32;
      e.attackCd = def.attackCd || 1.5;
      if (e.model.playAttack) e.model.playAttack();
    }
    return;
  }

  // Living food web: predators stalk and devour their natural prey, then
  // digest for a while before hunting again so stocks stay in balance.
  const prey = e.huntCd <= 0 ? findPreyTarget(e, def.detect * 1.08) : null;
  if (prey) {
    const px = prey.pos.x - e.pos.x;
    const py = prey.pos.y - e.pos.y;
    const pz = prey.pos.z - e.pos.z;
    const pd = Math.hypot(px, py, pz) || 0.001;
    const nx = px / pd;
    const ny = py / pd;
    const nz = pz / pd;
    const huntReach = def.range * 0.62 + prey.def.radius + 0.55;
    if (pd > huntReach) {
      steerVec(e, nx, ny * 0.6, nz, spd * 1.18, dt, false);
    } else {
      steerVec(e, 0, 0, 0, 0, dt, false);
      if (e.attackCd <= 0) {
        e.attackCd = def.attackCd || 1.5;
        e.huntCd = def.huntCd || rand(8, 13);
        if (e.model.playAttack) e.model.playAttack();
        devourPrey(e, prey);
        spawnFloat(e.pos, 'caught prey', 'info');
      }
    }
    e.yaw = dampAngle(e.yaw, Math.atan2(nx, nz), 7.5, dt);
    return;
  }

  wander(e, dt, 0.3);
}

function updateBoss(e, dt, dist, dirP) {
  const def = e.def;
  const inAbyss = player.pos.y < -84;
  const shouldEngage = player.alive && (inAbyss || dist < 34);

  if (!shouldEngage) {
    e.engaged = false;
    e.engagedPrev = false;
    e.windup = 0;
    e.chargeT = 0;
    e.chargeCd = 5.5;
    e.enraged = false;
    e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.04 * dt);
    const hx = e.home.x - e.pos.x;
    const hy = e.home.y - e.pos.y;
    const hz = e.home.z - e.pos.z;
    const hd = Math.hypot(hx, hy, hz);
    if (hd > 2) steerVec(e, hx / hd, hy / hd, hz / hd, def.speed * 0.55, dt);
    else wander(e, dt, 0.28);
    clampBoss(e);
    return;
  }

  if (!e.engagedPrev) {
    e.engagedPrev = true;
    e.engaged = true;
    e.chargeCd = 5;
    audio.play('roar');
    cam.shake = Math.max(cam.shake, 0.55);
    toast('warn', 'warning', 'THE ABYSS STIRS', 'Dreadmaw Leviathan has noticed you. Devour it to claim the Apex Crown.', 4600);
  }
  e.engaged = true;

  if (!e.enraged && e.hp < e.maxHp * 0.4) {
    e.enraged = true;
    audio.play('roar');
    cam.shake = Math.max(cam.shake, 0.6);
    toast('warn', 'warning', 'LEVIATHAN ENRAGED', 'Its lure burns white-hot. Keep moving and strike between charges.', 4200);
  }

  const spd = def.speed * (e.enraged ? 1.22 : 1) * (e.slowT > 0 ? 0.75 : 1);
  e.chargeCd -= dt;

  // Charge state
  if (e.chargeT > 0) {
    e.chargeT -= dt;
    e.vel.copy(e.chargeDir).multiplyScalar(e.enraged ? 27 : 23);
    e.pos.addScaledVector(e.vel, dt);
    e.yaw = dampAngle(e.yaw, Math.atan2(e.chargeDir.x, e.chargeDir.z), 9, dt);
    if (!e.chargeHit && dist < def.radius + player.radius + 1.2) {
      e.chargeHit = true;
      const dealt = damagePlayer(16, e);
      if (dealt > 0) spawnFloat(player.pos, 'RAMMED', 'big');
    }
    clampBoss(e);
    if (e.chargeT <= 0) {
      e.chargeCd = e.enraged ? 6 : 8.5;
      e.windup = 0;
    }
    return;
  }

  // Bite windup
  if (e.windup > 0) {
    e.windup -= dt;
    steerVec(e, dirP.x, dirP.y * 0.4, dirP.z, def.speed * 0.35, dt, false);
    e.yaw = dampAngle(e.yaw, Math.atan2(dirP.x, dirP.z), 8, dt);
    if (e.windup <= 0) {
      e.windup = 0;
      if (player.alive && dist <= def.range + player.radius + 2.2) {
        damagePlayer(def.damage, e);
      }
    }
    clampBoss(e);
    return;
  }

  // Chase + bite
  const stopDist = def.range * 0.82 + player.radius * 0.5;
  if (dist > stopDist) steerVec(e, dirP.x, dirP.y * 0.5, dirP.z, spd, dt, false);
  else steerVec(e, 0, 0, 0, 0, dt, false);
  e.yaw = dampAngle(e.yaw, Math.atan2(dirP.x, dirP.z), 6.5, dt);
  clampBoss(e);

  if (dist <= def.range + player.radius && e.attackCd <= 0) {
    e.windup = def.windup;
    e.attackCd = def.attackCd;
    if (e.model.playAttack) e.model.playAttack();
  }

  if (e.chargeCd <= 0 && dist < 36 && dist > 6.5) {
    e.chargeCd = 999;
    e.chargeT = 1.35;
    e.chargeHit = false;
    e.chargeDir.copy(dirP);
    if (e.model.playAttack) e.model.playAttack();
    audio.play('roar');
    cam.shake = Math.max(cam.shake, 0.45);
    spawnFloat(e.pos, 'CHARGE — DODGE!', 'big');
  }
}

function updateEntities(dt) {
  const apexOwner = game.organs.includes('apex');
  for (const e of entities) {
    if (!e.alive) continue;
    const def = e.def;
    if (e.attackCd > 0) e.attackCd -= dt;
    if (e.huntCd > 0) e.huntCd -= dt;
    if (e.slowT > 0) e.slowT -= dt;

    // Bleed damage over time
    if (e.bleedT > 0) {
      e.bleedT -= dt;
      e.bleedTick += dt;
      damageEntity(e, e.bleedDps * dt, { armor: false, fx: false });
      if (e.bleedTick >= 0.6) {
        e.bleedTick = 0;
        spawnFloat(e.pos, `${Math.round(e.bleedDps * 0.6)} bleed`, 'dmg');
      }
      if (!e.alive) continue;
    }

    if (e.stunT > 0) {
      e.stunT -= dt;
      e.vel.multiplyScalar(Math.exp(-7 * dt));
      e.pos.addScaledVector(e.vel, dt);
      clampEntity(e);
      continue;
    }

    _toP.set(player.pos.x - e.pos.x, player.pos.y - e.pos.y, player.pos.z - e.pos.z);
    const dist = _toP.length();
    if (dist > 0.0001) _dirP.copy(_toP).multiplyScalar(1 / dist);
    else _dirP.set(0, 0, 1);

    if (def.habitat === 'boss') {
      updateBoss(e, dt, dist, _dirP);
      e.animSpeed = clamp(e.vel.length() / def.speed, 0, 1.6);
      continue;
    }

    if (def.role === 'prey') {
      const preySpeed = def.speed * (e.slowT > 0 ? 0.6 : 1);
      if (dist < def.detect && player.alive) {
        fleeFromPlayer(e, preySpeed * 1.7, dt, _dirP);
      } else {
        const threat = findThreat(e);
        if (threat) fleeFromThreat(e, threat, preySpeed * 1.45, dt);
        else wander(e, dt, 0.34);
      }
    } else if (def.role === 'drift') {
      wander(e, dt, 0.45, false);
      e.auraCd -= dt;
      if (e.auraCd <= 0 && player.alive && dist < def.range + player.radius) {
        e.auraCd = 1.15;
        damagePlayer(def.damage, e);
      }
    } else if (def.role === 'predator' || def.role === 'defensive') {
      hunterTick(e, dt, dist, _dirP, apexOwner);
    }
    e.animSpeed = clamp(e.vel.length() / def.speed, 0, 1.65);
  }
  // prune dead entries
  for (let i = entities.length - 1; i >= 0; i--) {
    if (!entities[i].alive) entities.splice(i, 1);
  }
}

let popSyncT = 0;

function updateRespawns(dt) {
  for (const type of Object.keys(respawns)) {
    const list = respawns[type];
    const def = SPECIES[type];
    if (!def) { list.length = 0; continue; }
    for (let i = list.length - 1; i >= 0; i--) {
      list[i] -= dt;
      if (list[i] <= 0) {
        list.splice(i, 1);
        const alive = entities.reduce((n, e) => n + (e.alive && e.type === type ? 1 : 0), 0);
        if (alive < eco.targetCount(type)) spawnEntity(type, -1);
      }
    }
  }

  // Keep every habitat stocked to match the living ecosystem's food-limited
  // population targets. Predation and events shift these counts over time.
  popSyncT -= dt;
  if (popSyncT <= 0) {
    popSyncT = 2.5;
    for (const def of Object.values(SPECIES)) {
      if (def.boss) continue;
      const target = eco.targetCount(def.id);
      const alive = entities.reduce((n, e) => n + (e.alive && e.type === def.id ? 1 : 0), 0);
      const pending = respawns[def.id] ? respawns[def.id].length : 0;
      if (alive + pending < target) {
        const [lo, hi] = def.respawn || [8, 14];
        (respawns[def.id] || (respawns[def.id] = [])).push(rand(lo * 0.5, hi * 0.75));
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Combat
// ---------------------------------------------------------------------------

function damageEntity(e, amount, opts = {}) {
  if (!e.alive) return 0;
  const def = e.def;
  let dmg = amount;
  if (opts.armor !== false && def.armor) dmg *= 1 - def.armor;
  dmg = Math.max(0.5, dmg);
  e.hp -= dmg;
  if (opts.fx !== false && e.model.playHurt) e.model.playHurt();
  if (e.hp <= 0) {
    e.hp = 0;
    killEntity(e);
  }
  return dmg;
}

function healPlayer(amount) {
  if (!player.alive) return;
  const before = player.hp;
  player.hp = Math.min(player.stats.maxHp, player.hp + amount);
  if (player.hp - before >= 1) spawnFloat(player.pos, `+${Math.round(player.hp - before)}`, 'heal');
}

function damagePlayer(amount, source = null) {
  if (game.state !== 'playing' || !player.alive) return 0;
  if (player.invuln > 0 || player.dashT > 0) {
    spawnFloat(player.pos, 'DODGE', 'dodge');
    return 0;
  }
  let dmg = amount * (1 - player.stats.dr);
  dmg = Math.max(1, Math.round(dmg));
  player.hp -= dmg;
  cam.shake = Math.max(cam.shake, 0.42 + Math.min(0.3, dmg / 60));
  if (player.model.playHurt) player.model.playHurt();
  audio.play('hurt');
  flashDamage();
  spawnFloat(player.pos, `-${dmg}`, 'hurt');

  if (source && source.alive && player.stats.thorns > 0) {
    const th = damageEntity(source, player.stats.thorns, { armor: false });
    if (th > 0) spawnFloat(source.pos, `${Math.round(th)} thorns`, 'info');
  }

  if (player.hp <= 0) {
    player.hp = 0;
    onPlayerDeath();
  }
  return dmg;
}

function hitEntity(e) {
  if (!e.alive) return;
  const stats = player.stats;
  const crit = Math.random() < stats.crit;
  const raw = stats.bite * (crit ? 1.7 : 1);
  const dealt = damageEntity(e, raw, { armor: true });
  spawnFloat(e.pos, crit ? `${Math.round(dealt)}!` : `${Math.round(dealt)}`, crit ? 'crit' : 'dmg');
  audio.play('hit');
  cam.shake = Math.max(cam.shake, crit ? 0.24 : 0.13);
  spawnBurst(e.pos, SPECIES_COLORS[e.type] || '#7df5e2', crit ? 10 : 6, 5.5);

  if (!e.alive) return; // already consumed by the killing blow

  if (stats.bleed > 0) {
    e.bleedT = 3;
    e.bleedDps = stats.bleed;
  }
  if (stats.stun > 0 && !e.def.boss) {
    e.stunT = Math.max(e.stunT, stats.stun);
    e.windup = 0;
  }
  if (stats.slow > 0) e.slowT = 2.6;

  if (stats.shock > 0) {
    const arcs = entities
      .filter((o) => o.alive && o !== e && o.pos.distanceTo(e.pos) <= 9)
      .sort((a, b) => a.pos.distanceTo(e.pos) - b.pos.distanceTo(e.pos))
      .slice(0, 2);
    for (const o of arcs) {
      const arcRaw = raw * stats.shock;
      const odealt = damageEntity(o, arcRaw, { armor: true });
      spawnBolt(e.pos, o.pos);
      spawnFloat(o.pos, `${Math.round(odealt)} arc`, 'dmg');
    }
  }
}

function killEntity(e) {
  if (!e.alive) return;
  e.alive = false;
  e.hp = 0;
  const def = e.def;
  const epGain = Math.max(1, Math.round(def.ep * player.stats.epMult));
  game.ep += epGain;
  game.totalEpEarned += epGain;
  game.kills++;
  eco.onPlayerKill(def.id);
  spawnFloat(e.pos, `+${epGain} EP`, 'ep');
  audio.play('eat');
  spawnBurst(e.pos, SPECIES_COLORS[e.type] || '#ffd166', def.boss ? 42 : 16, def.boss ? 11 : 7);

  let newDna = null;
  if (def.dna && !game.dna.has(def.dna)) {
    game.dna.add(def.dna);
    newDna = def.dna;
    audio.play('dna');
  }
  if (player.stats.killHeal > 0) healPlayer(player.stats.killHeal);

  world.scene.remove(e.group);

  if (def.boss) {
    onBossDefeated(e, epGain, newDna);
  } else {
    if (newDna) {
      toast('dna', 'dna', `DNA HARVESTED · ${DNA[newDna].name.toUpperCase()}`, dnaUnlockHint(newDna), 4200);
    } else {
      toast('eat', 'jaw', `${def.name.toUpperCase()} DEVOURED`, `+${epGain} EP`, 2600);
    }
    if (def.respawn) {
      const [lo, hi] = def.respawn;
      (respawns[e.type] || (respawns[e.type] = [])).push(rand(lo, hi));
    }
  }
  refreshProgressUI();
  pulseEpChip();
}

function onBossDefeated(e, epGain) {
  game.bossKilled = true;
  cam.shake = Math.max(cam.shake, 0.8);
  spawnFloat(e.pos, 'APEX SEQUENCE', 'big');
  toast('gold', 'crown', 'DREADMAW DEVOURED', `+${epGain} EP · Leviathan DNA archived. Splice the Apex Crown in the Evolution Lab (E).`, 6000);
  if (bossBar) bossBar.classList.add('hidden');
}

function dnaUnlockHint(code) {
  const names = SKILLS.filter((s) => s.dna === code && !game.organs.includes(s.id)).map((s) => s.name);
  return names.length ? `Unlocks ${names.join(' & ')} in the Evolution Lab.` : 'Sequence archived in your DNA codex.';
}

// ===========================================================================
// Player, camera & effects
// ===========================================================================

let worldTime = 0;
let currentZoneId = null;
let lastBossVisible = false;
let zoneBannerTimer = null;
let damageFlashTimer = null;

const keys = new Set();
const touch = { active: false, x: 0, y: 0, rise: false, dive: false };

function rebuildPlayerModel() {
  const old = player.model;
  const next = buildPlayerModel(game.organs);
  next.group.position.copy(player.pos);
  next.group.rotation.order = 'YXZ';
  next.group.rotation.y = player.yaw;
  if (old) {
    world.scene.remove(old.group);
    disposeGroup(old.group);
  }
  player.model = next;
  world.scene.add(next.group);
  player.radius = next.radius;
}

function readInput(out) {
  const fi =
    (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) -
    (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) -
    touch.y;
  const ri =
    (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
    (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) +
    touch.x;
  const vi = (keys.has('Space') || touch.rise ? 1 : 0) - (keys.has('KeyC') || touch.dive ? 1 : 0);
  let ix = clamp(ri, -1, 1);
  let iz = clamp(fi, -1, 1);
  const m = Math.hypot(ix, iz);
  if (m > 1) { ix /= m; iz /= m; }
  const cfx = -Math.sin(cam.yaw);
  const cfz = -Math.cos(cam.yaw);
  const crx = Math.cos(cam.yaw);
  const crz = -Math.sin(cam.yaw);
  out.set(cfx * iz + crx * ix, clamp(vi, -1, 1), cfz * iz + crz * ix);
  return out;
}

function updatePlayerMovement(dt) {
  const move = readInput(_v1);
  const speed = 11.5 * player.stats.speedMult;
  const horizontal = Math.hypot(move.x, move.z);
  const vertical = move.y;

  if (player.dashT > 0) {
    player.dashT -= dt;
    player.vel.copy(player.dashDir).multiplyScalar(speed * 2.7);
    player.pos.addScaledVector(player.vel, dt);
    const hs = Math.hypot(player.dashDir.x, player.dashDir.z);
    if (hs > 0.12) player.yaw = dampAngle(player.yaw, Math.atan2(player.dashDir.x, player.dashDir.z), 14, dt);
    player.speedNorm = 1.6;
  } else {
    const k = 1 - Math.exp(-4.8 * dt);
    player.vel.x += (move.x * speed - player.vel.x) * k;
    player.vel.y += (vertical * speed * 0.78 - player.vel.y) * (1 - Math.exp(-5.4 * dt));
    player.vel.z += (move.z * speed - player.vel.z) * k;
    player.pos.addScaledVector(player.vel, dt);
    if (horizontal > 0.05) {
      player.yaw = dampAngle(player.yaw, Math.atan2(move.x, move.z), 9, dt);
    }
    if (player.biteLunge > 0) {
      player.pos.x += Math.sin(player.yaw) * player.biteLunge * 9 * dt;
      player.pos.z += Math.cos(player.yaw) * player.biteLunge * 9 * dt;
    }
    player.speedNorm = clamp(player.vel.length() / speed, 0, 1.6);
  }
  player.biteLunge = Math.max(0, player.biteLunge - dt * 5.5);

  // World bounds: horizontal radius, ocean surface, and the sea floor.
  const r = Math.hypot(player.pos.x, player.pos.z);
  const maxR = WORLD_RADIUS - 2.5;
  if (r > maxR) {
    const s = maxR / r;
    player.pos.x *= s; player.pos.z *= s;
    player.vel.x *= 0.4; player.vel.z *= 0.4;
  }
  const size = player.model?.size || 1;
  const floorMin = floorAt(player.pos.x, player.pos.z) + 1.55 * size;
  if (player.pos.y > -1.25) { player.pos.y = -1.25; if (player.vel.y > 0) player.vel.y = 0; }
  if (player.pos.y < floorMin) { player.pos.y = floorMin; if (player.vel.y < 0) player.vel.y = 0; }

  const group = player.model.group;
  group.position.copy(player.pos);
  group.rotation.y = player.yaw;
  group.rotation.x = -clamp(Math.atan2(player.vel.y, Math.hypot(player.vel.x, player.vel.z) + 0.1), -0.6, 0.6) * 0.55;
  group.visible = true;
}

function triggerDash() {
  if (game.state !== 'playing' || !player.alive || player.dashCd > 0 || player.dashT > 0) return;
  const move = readInput(_v2).clone();
  const h = Math.hypot(move.x, move.z);
  if (h > 0.1) {
    move.y *= 0.7;
    move.normalize();
  } else {
    move.set(Math.sin(player.yaw), move.y * 0.7, Math.cos(player.yaw)).normalize();
  }
  player.dashDir.copy(move);
  player.dashT = 0.32;
  player.dashCd = player.stats.dashCdMax;
  player.invuln = Math.max(player.invuln, 0.35);
  audio.play('dash');
  spawnRing(player.pos, '#7df5e2', 1.4);
  flashAction('dash');
  cam.shake = Math.max(cam.shake, 0.14);
}

function handleBite() {
  if (game.state !== 'playing' || !player.alive) return;
  if (player.biteCd > 0) return;
  player.biteCd = player.biteCdMax;
  player.biteLunge = 1;
  if (player.model.playBite) player.model.playBite();
  audio.play('bite');
  flashAction('bite');

  const fwd = _v1.set(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  const reach = player.stats.reach + player.radius;
  let best = null;
  let bestScore = Infinity;
  for (const e of entities) {
    if (!e.alive) continue;
    _v2.subVectors(e.pos, player.pos);
    const dist = _v2.length();
    if (dist > reach + e.def.radius) continue;
    if (dist > 0.02) {
      const dot = _v2.dot(fwd) / dist;
      const close = dist < player.radius + e.def.radius + 0.7;
      if (dot < (close ? -0.15 : 0.22)) continue;
    }
    const score = dist - e.def.radius * 0.6;
    if (score < bestScore) { bestScore = score; best = e; }
  }
  if (best) hitEntity(best);
}

function updateCamera(dt) {
  const camera = world.camera;
  if (game.state === 'title') {
    const a = worldTime * 0.055 + 0.5;
    const tx = -43.5;
    const ty = -12.5;
    const tz = 15.5;
    const rad = 18.5;
    camera.position.set(tx + Math.cos(a) * rad, -8.1 + Math.sin(worldTime * 0.12) * 1.3, tz + Math.sin(a) * rad);
    camera.lookAt(tx - 1.2, ty + 1.2, tz - 1.5);
    return;
  }

  const size = player.model?.size || 1;
  const target = _camTarget.set(player.pos.x, player.pos.y + 0.85 * size, player.pos.z);
  cam.dist = damp(cam.dist, cam.targetDist * size, 7, dt);
  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  const ox = Math.sin(cam.yaw) * cp;
  const oy = sp;
  const oz = Math.cos(cam.yaw) * cp;

  let d = cam.dist;
  let px = target.x + ox * d;
  let py = target.y + oy * d;
  let pz = target.z + oz * d;
  for (let i = 0; i < 8; i++) {
    px = target.x + ox * d;
    py = target.y + oy * d;
    pz = target.z + oz * d;
    const floorY = floorAt(px, pz) + 1.25;
    if (py >= floorY && py <= 1.9) break;
    d *= 0.82;
    if (d < 3.2) {
      d = 3.2;
      px = target.x + ox * d; py = target.y + oy * d; pz = target.z + oz * d;
      py = clamp(py, floorAt(px, pz) + 1.25, 1.9);
      break;
    }
  }
  py = clamp(py, floorAt(px, pz) + 1.25, 1.9);
  if (cam.shake > 0.001) {
    const s = cam.shake * 0.5;
    px += (Math.random() - 0.5) * s;
    py += (Math.random() - 0.5) * s;
    pz += (Math.random() - 0.5) * s;
  }
  camera.position.set(px, py, pz);
  camera.lookAt(target);
}

function animateEntities(time, dt) {
  for (const e of entities) {
    if (!e.alive) continue;
    const g = e.group;
    g.rotation.y = e.yaw;
    const hs = Math.hypot(e.vel.x, e.vel.z);
    g.rotation.x = -clamp(Math.atan2(e.vel.y, hs + 0.2) * 0.55, -0.55, 0.55);
    if (e.model.animate) e.model.animate(time, dt, { speed: e.animSpeed });
  }
}

// ---------------------------------------------------------------------------
// Effects & floating combat text
// ---------------------------------------------------------------------------

function spawnBurst(pos, color, count = 10, speed = 6) {
  const base = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    const c = base.clone();
    c.offsetHSL((Math.random() - 0.5) * 0.08, 0, (Math.random() - 0.5) * 0.18);
    const mat = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 1, toneMapped: false });
    const mesh = new THREE.Mesh(PARTICLE_GEO, mat);
    mesh.position.copy(pos);
    mesh.position.x += (Math.random() - 0.5) * 0.6;
    mesh.position.y += (Math.random() - 0.5) * 0.6;
    mesh.position.z += (Math.random() - 0.5) * 0.6;
    const s = 0.5 + Math.random() * 0.9;
    mesh.scale.setScalar(s);
    world.scene.add(mesh);
    const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize();
    const life = 0.42 + Math.random() * 0.38;
    effects.push({
      type: 'particle',
      mesh,
      vel: dir.multiplyScalar(speed * (0.45 + Math.random() * 0.8)),
      life,
      maxLife: life,
      baseScale: s,
      spin: (Math.random() - 0.5) * 10,
    });
  }
}

function spawnBolt(from, to) {
  const pts = [];
  const segs = 6;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    _v1.lerpVectors(from, to, t);
    if (i > 0 && i < segs) {
      const j = 0.55;
      _v1.x += (Math.random() - 0.5) * j;
      _v1.y += (Math.random() - 0.5) * j;
      _v1.z += (Math.random() - 0.5) * j;
    }
    pts.push(_v1.x, _v1.y, _v1.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({ color: '#9ffcff', transparent: true, opacity: 1, toneMapped: false });
  const line = new THREE.Line(geo, mat);
  world.scene.add(line);
  effects.push({ type: 'bolt', line, life: 0.22, maxLife: 0.22 });
}

function spawnRing(pos, color = '#ffd166', scale = 1) {
  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(RING_GEO, mat);
  mesh.position.copy(pos);
  mesh.scale.setScalar(1.6 * scale);
  world.scene.add(mesh);
  effects.push({ type: 'ring', mesh, life: 0.45, maxLife: 0.45, baseScale: 1.6 * scale });
}

function updateEffects(dt) {
  for (let i = effects.length - 1; i >= 0; i--) {
    const f = effects[i];
    f.life -= dt;
    if (f.type === 'particle') {
      f.vel.multiplyScalar(Math.exp(-2.4 * dt));
      f.mesh.position.addScaledVector(f.vel, dt);
      f.mesh.rotation.x += f.spin * dt;
      f.mesh.rotation.y += f.spin * 0.7 * dt;
      const k = clamp(f.life / f.maxLife, 0, 1);
      f.mesh.material.opacity = Math.min(1, k * 1.6);
      f.mesh.scale.setScalar(f.baseScale * (0.4 + 0.6 * k));
    } else if (f.type === 'bolt') {
      f.line.material.opacity = clamp(f.life / f.maxLife, 0, 1);
    } else if (f.type === 'ring') {
      const t = 1 - clamp(f.life / f.maxLife, 0, 1);
      f.mesh.scale.setScalar(f.baseScale * (1 + t * 2.2));
      f.mesh.lookAt(world.camera.position);
      f.mesh.material.opacity = 0.85 * (1 - t);
    }
    if (f.life <= 0) {
      if (f.type === 'particle') {
        world.scene.remove(f.mesh);
        f.mesh.material.dispose();
      } else if (f.type === 'bolt') {
        world.scene.remove(f.line);
        f.line.geometry.dispose();
        f.line.material.dispose();
      } else if (f.type === 'ring') {
        world.scene.remove(f.mesh);
        f.mesh.material.dispose();
      }
      effects.splice(i, 1);
    }
  }
}

function clearEffects() {
  for (const f of effects) {
    const obj = f.mesh || f.line;
    if (obj) world.scene.remove(obj);
    if (f.type === 'bolt') { obj.geometry.dispose(); obj.material.dispose(); }
    if (f.type === 'particle' || f.type === 'ring') obj.material.dispose();
  }
  effects.length = 0;
}

function spawnFloat(worldPos, text, cls = '') {
  if (game.state === 'title' || !worldPos) return;
  const camera = world.camera;
  _v3.copy(worldPos).project(camera);
  if (_v3.z > 1 || _v3.z < -1) return;
  const x = (_v3.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-_v3.y * 0.5 + 0.5) * window.innerHeight;
  const div = document.createElement('div');
  div.className = `float-text ${cls}`;
  div.textContent = text;
  div.style.left = `${x + (Math.random() - 0.5) * 26}px`;
  div.style.top = `${y + (Math.random() - 0.5) * 16}px`;
  floatLayer.appendChild(div);
  window.setTimeout(() => div.remove(), 1000);
}

function flashDamage() {
  damageFlash.classList.add('show');
  window.clearTimeout(damageFlashTimer);
  damageFlashTimer = window.setTimeout(() => damageFlash.classList.remove('show'), 95);
}

function pulseEpChip() {
  if (!el.epChip) return;
  el.epChip.classList.remove('pulse');
  void el.epChip.offsetWidth;
  el.epChip.classList.add('pulse');
}

function flashAction(which) {
  const tile = which === 'dash' ? el.actionDash : el.actionBite;
  if (!tile) return;
  tile.classList.remove('flash');
  void tile.offsetWidth;
  tile.classList.add('flash');
}

function toast(type, iconName, title, text, duration = 3200) {
  if (!toastsEl) return;
  while (toastsEl.children.length >= 4) toastsEl.firstElementChild.remove();
  const node = document.createElement('div');
  node.className = `toast ${type || ''}`.trim();
  node.innerHTML = `<div class="toast-icon">${icon(iconName, 16)}</div><div class="toast-body"><strong>${title}</strong><span>${text}</span></div>`;
  toastsEl.appendChild(node);
  window.setTimeout(() => {
    node.classList.add('out');
    window.setTimeout(() => node.remove(), 320);
  }, duration);
}

function showZoneBanner(zone, kicker = 'ENTERING') {
  if (!zoneBanner) return;
  el.zoneBannerKicker.textContent = kicker;
  el.zoneBannerTitle.textContent = zone.name.toUpperCase();
  el.zoneBannerSub.textContent = zone.range;
  zoneBanner.classList.remove('hidden');
  zoneBanner.classList.remove('show');
  void zoneBanner.offsetWidth;
  zoneBanner.classList.add('show');
  window.clearTimeout(zoneBannerTimer);
  zoneBannerTimer = window.setTimeout(() => {
    zoneBanner.classList.add('hidden');
    zoneBanner.classList.remove('show');
  }, 3400);
}

// ===========================================================================
// HUD, reticle, waypoint & sonar
// ===========================================================================

let lastAnnouncedZone = 'shallows';

function canSplice(skill) {
  return (
    !game.organs.includes(skill.id) &&
    skill.requires.every((r) => game.organs.includes(r)) &&
    (!skill.organCount || game.organs.length >= skill.organCount) &&
    (!skill.dna || game.dna.has(skill.dna)) &&
    game.ep >= skill.cost
  );
}

function getMission() {
  const count = game.organs.length;
  const owned = (id) => game.organs.includes(id);
  const countLabel = `${count} / ${SKILLS.length} ORGANS`;
  if (owned('apex')) return { count: 'APEX PREDATOR', text: 'You are the apex predator. The ocean is yours — keep hunting for sport.' };

  const remaining = SKILLS.filter((s) => !owned(s.id));
  const ready = remaining.find(canSplice);
  if (count === 0) return { count: countLabel, text: 'Open the Evolution Lab (E) and splice your first organ. Your first 2 EP are ready.' };
  if (ready) return { count: countLabel, text: `Splice ${ready.name} in the Evolution Lab (E).` };

  // Hunt guidance: a gene sequence that is missing for a skill whose prerequisites are met.
  const dnaTarget = remaining
    .filter((s) => s.dna && !game.dna.has(s.dna) && s.requires.every(owned) && (!s.organCount || count >= s.organCount))
    .sort((a, b) => a.tier - b.tier || a.cost - b.cost)[0];
  if (dnaTarget) {
    return { count: countLabel, text: `Devour a ${DNA[dnaTarget.dna].name} to harvest ${DNA[dnaTarget.dna].short} DNA for ${dnaTarget.name}.` };
  }

  const candidates = remaining
    .filter((s) => s.requires.every(owned))
    .sort((a, b) => a.tier - b.tier || a.cost - b.cost);
  for (const s of candidates) {
    if (s.organCount && count < s.organCount) {
      return { count: countLabel, text: `Grow to ${s.organCount} organs to unlock ${s.name} (${count}/${s.organCount}).` };
    }
    if (s.dna && !game.dna.has(s.dna)) {
      return { count: countLabel, text: `Devour a ${DNA[s.dna].name} to harvest ${DNA[s.dna].short} DNA for ${s.name}.` };
    }
    if (game.ep < s.cost) {
      return { count: countLabel, text: `Earn ${s.cost - game.ep} more EP, then splice ${s.name} in the Evolution Lab (E).` };
    }
  }
  return { count: countLabel, text: 'Hunt deeper, harvest more DNA, and keep evolving.' };
}

function updateLabBadge() {
  if (!el.labBadge) return;
  const hasReady = SKILLS.some(canSplice);
  el.labBadge.classList.toggle('hidden', !hasReady);
}

function refreshProgressUI() {
  updateLabBadge();
  if (game.state === 'lab') renderLab();
}

// ---------------------------------------------------------------------------
// Ecosystem simulation UI
// ---------------------------------------------------------------------------

function handleEcoEvent(def) {
  if (!def) return;
  if (game.state !== 'playing') return;
  audio.play('zone');
  toast('event', def.icon || 'wave', def.name.toUpperCase(), def.desc, 5200);
  // Event spawn pulses add visible creatures to the affected habitats.
  for (const [type, bonus] of Object.entries(def.spawn || {})) {
    const sdef = SPECIES[type];
    if (!sdef || sdef.boss) continue;
    const aliveNow = entities.reduce((n, e) => n + (e.alive && e.type === type ? 1 : 0), 0);
    const cap = sdef.count + bonus + 4;
    const toSpawn = Math.min(bonus, Math.max(0, cap - aliveNow));
    for (let i = 0; i < toSpawn; i++) spawnEntity(type, -1);
  }
}

function aliveOfType(type) {
  return entities.reduce((n, e) => n + (e.alive && e.type === type ? 1 : 0), 0);
}

function speciesRoleLabel(role) {
  if (role === 'boss') return 'ABYSSAL BOSS';
  if (role === 'prey') return 'PREY';
  if (role === 'predator') return 'PREDATOR';
  if (role === 'defensive') return 'DEFENSIVE';
  if (role === 'drift') return 'DRIFTER';
  return String(role || 'CREATURE').toUpperCase();
}

function speciesDietText(id) {
  const cfg = ECOSYSTEM[id];
  if (!cfg) return '—';
  const parts = Object.keys(cfg.diet).map((k) => RESOURCES[k]?.short || SPECIES[k]?.name || k);
  return parts.length > 4 ? `${parts.slice(0, 4).join(' · ')} · …` : parts.join(' · ');
}

function updateEcoHUD() {
  const zoneId = currentZoneId || 'shallows';
  const sum = eco.summaryFor(zoneId);
  const zone = ZONE_MAP[zoneId] || ZONES[0];
  if (el.ecoHealthFill) {
    const w = `${sum.health.toFixed(0)}%`;
    if (el.ecoHealthFill.style.width !== w) el.ecoHealthFill.style.width = w;
    el.ecoHealthFill.style.setProperty('--hc', zone.color);
  }
  if (el.ecoHealthStatus) {
    setText(el.ecoHealthStatus, `${sum.status.label} · ${sum.health}%`);
    el.ecoHealthStatus.dataset.status = sum.status.key;
  }
  setText(el.ecoSpeciesCount, `${sum.species} SPECIES · ${sum.predators} HUNTERS`);
  const evText = eco.event
    ? `${eco.event.def.short} · ${Math.ceil(eco.event.t)}s`
    : 'Ecosystem stable';
  setText(el.ecoEventShort, evText);
  if (el.ecoStrip) el.ecoStrip.classList.toggle('has-event', !!eco.event);
}

function renderEcoPanel() {
  if (!ecoOverlay) return;
  const ev = eco.event;
  if (el.ecoEventChip) {
    el.ecoEventChip.className = `eco-event-chip${ev ? ' active' : ''}`;
    el.ecoEventChip.innerHTML = ev
      ? `<span class="pulse-dot"></span><span>${ev.def.name.toUpperCase()} · ${Math.ceil(ev.t)}s</span>`
      : '<span class="pulse-dot calm"></span><span>WATERS STABLE</span>';
  }
  if (el.ecoGlobalPct) setText(el.ecoGlobalPct, `${eco.globalHealth}%`);
  if (el.ecoGlobalRing) {
    const hc = eco.globalHealth >= 88 ? '#7df5e2' : eco.globalHealth >= 68 ? '#ffd166' : '#ff8564';
    el.ecoGlobalRing.style.setProperty('--pct', String(eco.globalHealth));
    el.ecoGlobalRing.style.setProperty('--hc', hc);
  }

  if (el.ecoResources) {
    el.ecoResources.innerHTML = ECO_RESOURCE_KEYS.map((key) => {
      const def = RESOURCES[key];
      const val = eco.resources[key] ?? 1;
      const pct = clamp(val / 1.6, 0, 1) * 100;
      return `<div class="eco-resource" style="--rc:${def.color}">
        <div class="eco-resource-head"><span>${def.name}</span><b>${Math.round(val * 100)}%</b></div>
        <div class="eco-resource-bar"><i style="width:${pct.toFixed(0)}%"></i></div>
      </div>`;
    }).join('');
  }

  if (el.ecoEventCard) {
    if (ev) {
      const pct = clamp(ev.t / ev.total, 0, 1) * 100;
      el.ecoEventCard.innerHTML = `<div class="eco-card-head"><span class="eyebrow">ACTIVE ECOLOGICAL EVENT</span><b>${Math.ceil(ev.t)}s</b></div>
        <div class="eco-event-title"><span class="eco-event-icon">${icon(ev.def.icon || 'wave', 16)}</span><strong>${ev.def.name}</strong></div>
        <p>${ev.def.desc}</p>
        <div class="eco-event-bar"><i style="width:${pct.toFixed(0)}%"></i></div>`;
    } else {
      const next = Math.max(0, Math.ceil(eco.eventT));
      el.ecoEventCard.innerHTML = `<div class="eco-card-head"><span class="eyebrow">ACTIVE ECOLOGICAL EVENT</span><b>CALM</b></div>
        <div class="eco-event-title"><span class="eco-event-icon">${icon('wave', 16)}</span><strong>Stable Currents</strong></div>
        <p>Producer stocks and predator-prey balances are drifting naturally. The next ecological shift arrives in roughly ${next}s.</p>
        <div class="eco-event-bar"><i style="width:100%"></i></div>`;
    }
  }

  if (el.ecoHistory) {
    const hist = [...eco.history].reverse().slice(0, 4);
    el.ecoHistory.innerHTML = hist.length
      ? hist.map((h) => `<div class="eco-history-row"><span>${h.name}</span><b>${fmtTime(h.endedAt)}</b></div>`).join('')
      : '<div class="eco-history-empty">No ecological shifts recorded yet.</div>';
  }

  if (!ZONE_MAP[ecoSelectedZone]) ecoSelectedZone = currentZoneId || 'shallows';

  if (el.ecoZoneTabs) {
    el.ecoZoneTabs.innerHTML = ZONES.map((zone) => {
      const sum = eco.summaryFor(zone.id);
      const selected = zone.id === ecoSelectedZone;
      return `<button class="eco-zone-tab${selected ? ' selected' : ''} status-${sum.status.key}" data-eco-zone="${zone.id}" style="--zc:${zone.color}" type="button" aria-pressed="${selected}">
        <span class="eco-tab-icon">${icon(zone.icon || 'wave', 15)}</span>
        <span class="eco-tab-copy"><b>${zone.short}</b><small>${zone.range} · ${sum.health}%</small></span>
        <i class="eco-tab-dot"></i>
      </button>`;
    }).join('');
  }

  const zone = ZONE_MAP[ecoSelectedZone] || ZONES[0];
  const sum = eco.summaryFor(zone.id);
  const species = eco.speciesInZone(zone.id);

  if (el.ecoZoneDetail) {
    el.ecoZoneDetail.innerHTML = `<div class="eco-zone-head">
        <div class="eco-zone-title">
          <span class="eco-zone-sigil" style="--zc:${zone.color}">${icon(zone.icon || 'wave', 20)}</span>
          <div><span class="eyebrow">${zone.range} · ${sum.species} SPECIES</span><h3>${zone.name}</h3></div>
        </div>
        <div class="eco-zone-status status-${sum.status.key}"><strong>${sum.health}%</strong><span>${sum.status.label}</span></div>
      </div>
      <p class="eco-zone-hint">${zone.hint}</p>
      <div class="eco-health-track large"><i style="width:${sum.health}%; --hc:${zone.color}"></i></div>
      <div class="eco-zone-meta">
        <span>PREY / DRIFTERS <b>${sum.prey}</b></span>
        <span>HUNTERS / BOSSES <b>${sum.predators}</b></span>
        <span>SPECIES RECORDED <b>${sum.species}</b></span>
      </div>`;
  }

  if (el.ecoSpeciesList) {
    el.ecoSpeciesList.innerHTML = species.length
      ? species.map((s) => {
        const cfg = ECOSYSTEM[s.id];
        const alive = aliveOfType(s.id);
        const target = eco.targetCount(s.id);
        let stock;
        let st;
        let pct;
        let trend = '•';
        if (s.boss) {
          const slain = game.bossKilled || eco.bossAlive === false;
          stock = slain ? 0 : 1;
          st = { key: slain ? 'scarce' : 'balanced', label: slain ? 'SLAIN' : 'APEX' };
          pct = slain ? 0 : 100;
        } else {
          stock = eco.stocks[s.id] ?? 1;
          st = eco.statusOf(s.id);
          pct = clamp(stock / 1.45, 0, 1) * 100;
          trend = eco.trend[s.id] > 0 ? '▲' : eco.trend[s.id] < 0 ? '▼' : '•';
        }
        return `<div class="eco-species-row role-${s.role}" style="--sc:${SPECIES_COLORS[s.id] || '#7df5e2'}">
          <div class="eco-species-id">
            <i class="eco-species-dot"></i>
            <div><b>${s.name}</b><small>${speciesRoleLabel(s.role)} · TIER ${s.tier}${cfg ? ` · HIT ${Math.round((cfg.hit || 0) * 100)}%` : ''}</small></div>
          </div>
          <div class="eco-species-pop">
            <div class="eco-pop-head"><span class="eco-status status-${st.key}">${st.label}</span><small>${alive}/${target} alive · ${trend}</small></div>
            <div class="eco-pop-bar"><i style="width:${pct.toFixed(0)}%"></i></div>
          </div>
          <div class="eco-species-diet"><small>FEEDS ON</small><span>${speciesDietText(s.id)}</span></div>
        </div>`;
      }).join('')
      : '<div class="eco-empty">No species recorded in this biome.</div>';
  }
}

function openEco() {
  if (game.state !== 'playing' || !player.alive) return;
  game.state = 'eco';
  keys.clear();
  resetTouch();
  audio.play('ui');
  ecoSelectedZone = getZoneAt(player.pos.x, player.pos.y, player.pos.z).id;
  ecoOverlay.classList.remove('hidden');
  renderEcoPanel();
}

function closeEco() {
  if (game.state !== 'eco') return;
  ecoOverlay.classList.add('hidden');
  game.state = 'playing';
  audio.play('ui');
  lastFrame = performance.now();
}

function depthToPct(depth) {
  if (depth <= 32) return (depth / 32) * 25;
  if (depth <= 60) return 25 + ((depth - 32) / 28) * 25;
  if (depth <= 90) return 50 + ((depth - 60) / 30) * 25;
  return 75 + clamp((depth - 90) / 18, 0, 1) * 25;
}

function updateHUD() {
  const stats = player.stats;
  const hpPct = clamp(player.hp / stats.maxHp, 0, 1);
  const hpWidth = `${(hpPct * 100).toFixed(1)}%`;
  if (el.hpFill.style.width !== hpWidth) el.hpFill.style.width = hpWidth;
  el.hpBar.classList.toggle('mid', hpPct <= 0.55 && hpPct > 0.25);
  el.hpBar.classList.toggle('low', hpPct <= 0.25);
  setText(el.hpText, `${Math.max(0, Math.ceil(player.hp))} / ${stats.maxHp}`);
  setText(el.epValue, String(game.ep));
  setText(el.organCount, `${game.organs.length} ${game.organs.length === 1 ? 'ORGAN' : 'ORGANS'}`);
  setText(el.phaseLabel, playerPhase(game.organs));
  setText(el.statDmg, String(stats.bite));
  setText(el.statSpd, `${Math.round(stats.speedMult * 100)}%`);
  setText(el.statArm, `${Math.round(stats.dr * 100)}%`);
  setText(el.statEp, `x${fmtMult(stats.epMult)}`);

  const depth = Math.max(0, -player.pos.y);
  setText(el.depthValue, String(Math.floor(depth)));
  const markerPct = depthToPct(depth);
  const left = `${clamp(markerPct, 1.5, 98.5).toFixed(1)}%`;
  if (el.depthMarker.style.left !== left) el.depthMarker.style.left = left;

  const zone = getZoneAt(player.pos.x, player.pos.y, player.pos.z);
  if (zone.id !== currentZoneId) {
    currentZoneId = zone.id;
    setText(el.zoneName, zone.name);
    el.zoneSigil.innerHTML = icon(ZONE_ICONS[zone.id] || zone.icon || 'wave', 20);
    el.zoneSigil.style.setProperty('--zone-color', zone.color);
  }
  updateEcoHUD();

  const mission = getMission();
  setText(el.missionCount, mission.count);
  setText(el.missionText, mission.text);

  // Cooldown bars
  const bitePct = player.biteCd > 0 ? clamp(player.biteCd / player.biteCdMax, 0, 1) * 100 : 0;
  const biteW = `${bitePct.toFixed(0)}%`;
  if (el.cdBite.style.width !== biteW) el.cdBite.style.width = biteW;
  el.actionBite.classList.toggle('cooling', player.biteCd > 0);
  const dashPct = player.dashCd > 0 ? clamp(player.dashCd / player.dashCdMax, 0, 1) * 100 : 0;
  const dashW = `${dashPct.toFixed(0)}%`;
  if (el.cdDash.style.width !== dashW) el.cdDash.style.width = dashW;
  el.actionDash.classList.toggle('cooling', player.dashCd > 0);

  // Boss bar
  const boss = entities.find((e) => e.alive && e.def.boss);
  const showBoss = !!boss && (boss.engaged || player.pos.y < -86);
  if (showBoss) {
    bossBar.classList.remove('hidden');
    const bw = `${(clamp(boss.hp / boss.maxHp, 0, 1) * 100).toFixed(1)}%`;
    if (el.bossFill.style.width !== bw) el.bossFill.style.width = bw;
    if (boss.enraged) el.bossStatus.textContent = 'ENRAGED — DODGE THE CHARGES';
  } else if (!lastBossVisible) {
    bossBar.classList.add('hidden');
  }
  if (!showBoss) bossBar.classList.add('hidden');
  lastBossVisible = showBoss;
}

function entityScreenRect(e) {
  const camera = world.camera;
  _v3.copy(e.pos).project(camera);
  const x = (_v3.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-_v3.y * 0.5 + 0.5) * window.innerHeight;
  _camRight.setFromMatrixColumn(camera.matrixWorld, 0);
  _v1.copy(e.pos).addScaledVector(_camRight, e.def.radius);
  _v1.project(camera);
  const xr = (_v1.x * 0.5 + 0.5) * window.innerWidth;
  _v1.copy(e.pos);
  _v1.y += e.def.radius * 1.15;
  _v1.project(camera);
  const yu = (-_v1.y * 0.5 + 0.5) * window.innerHeight;
  return {
    x,
    y,
    w: clamp(Math.abs(xr - x) * 2.05, 54, 460),
    h: clamp(Math.abs(yu - y) * 2.05, 48, 420),
  };
}

function updateReticle() {
  const camera = world.camera;
  camera.getWorldDirection(_camFwd);
  let best = null;
  let bestScore = Infinity;

  for (const e of entities) {
    if (!e.alive) continue;
    _v2.copy(e.pos).sub(camera.position);
    const along = _v2.dot(_camFwd);
    if (along <= 0.5) continue;
    _v3.copy(e.pos).project(camera);
    if (_v3.z > 1 || _v3.z < -1) continue;
    if (Math.abs(_v3.x) > 0.97 || Math.abs(_v3.y) > 0.94) continue;
    const centerDist = Math.hypot(_v3.x, _v3.y * 0.85);
    const playerDist = e.pos.distanceTo(player.pos);
    const proximity = clamp(1 - playerDist / 55, 0, 1);
    const sizeBonus = Math.min(0.45, e.def.radius * 0.055);
    const score = centerDist - sizeBonus - proximity * 0.22;
    if (score < bestScore) { bestScore = score; best = e; }
  }

  if (!best || bestScore > 0.72) {
    reticle.classList.add('hidden');
    return;
  }

  const rect = entityScreenRect(best);
  reticle.classList.remove('hidden');
  reticle.style.setProperty('--x', `${rect.x}px`);
  reticle.style.setProperty('--y', `${rect.y}px`);
  reticle.style.setProperty('--w', `${rect.w}px`);
  reticle.style.setProperty('--h', `${rect.h}px`);

  const def = best.def;
  const missingDna = def.dna && !game.dna.has(def.dna);
  const inRange = best.pos.distanceTo(player.pos) <= player.stats.reach + player.radius + def.radius + 0.35;
  reticle.classList.toggle('gold', !!def.boss || !!missingDna);
  reticle.classList.toggle('prey', !def.boss && !missingDna && (def.role === 'prey' || def.role === 'drift'));
  reticle.classList.toggle('danger', !def.boss && !missingDna && !(def.role === 'prey' || def.role === 'drift'));
  reticle.classList.toggle('in-range', inRange);

  setText(el.targetName, def.name);
  setText(el.targetTier, def.boss ? 'BOSS' : `TIER ${def.tier}`);
  setText(el.targetHpFill, '');
  el.targetHpFill.style.width = `${clamp(best.hp / best.maxHp, 0, 1) * 100}%`;

  let sub = '';
  let subClass = 'target-sub';
  if (inRange) {
    sub = 'IN RANGE · CLICK / F';
    subClass += ' inrange';
  } else if (missingDna) {
    sub = `NEW DNA · ${DNA[def.dna].name.toUpperCase()}`;
  } else if (def.dna) {
    sub = 'DNA ARCHIVED';
    subClass += ' known';
  } else {
    sub = def.role.toUpperCase();
    subClass += ' known';
  }
  el.targetSub.className = subClass;
  setText(el.targetSub, sub);
}

function getWaypointTarget() {
  const missing = new Set(
    SKILLS.filter((s) => !game.organs.includes(s.id) && s.dna && !game.dna.has(s.dna)).map((s) => s.dna),
  );
  let best = null;
  let bestD = Infinity;
  if (missing.size) {
    for (const e of entities) {
      if (!e.alive || !e.def.dna || !missing.has(e.def.dna)) continue;
      const d = e.pos.distanceTo(player.pos);
      if (d < bestD) { bestD = d; best = e; }
    }
  }
  if (best) return { pos: best.pos, title: `HUNT · ${best.def.name.toUpperCase()}`, dist: bestD };
  const boss = entities.find((e) => e.alive && e.def.boss);
  if (boss) return { pos: boss.pos, title: 'DREADMAW LEVIATHAN', dist: boss.pos.distanceTo(player.pos) };
  return null;
}

function updateWaypoint() {
  const target = getWaypointTarget();
  if (!target) { waypoint.classList.add('hidden'); return; }
  const camera = world.camera;
  camera.getWorldDirection(_camFwd);
  _v2.copy(target.pos).sub(camera.position);
  if (_v2.dot(_camFwd) <= 0.2) { waypoint.classList.add('hidden'); return; }
  _v3.copy(target.pos).project(camera);
  if (_v3.z > 1 || _v3.z < -1) { waypoint.classList.add('hidden'); return; }
  const x = (_v3.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-_v3.y * 0.5 + 0.5) * window.innerHeight;
  if (x < 30 || x > window.innerWidth - 30 || y < 30 || y > window.innerHeight - 30) {
    waypoint.classList.add('hidden');
    return;
  }
  waypoint.classList.remove('hidden');
  waypoint.style.left = `${x}px`;
  waypoint.style.top = `${y}px`;
  setText(el.wpTitle, target.title);
  setText(el.wpDist, `${Math.max(0, Math.round(target.dist))}m`);
}

function drawRadar(time) {
  const ctx = radarCanvas.getContext('2d');
  if (!ctx) return;
  const W = radarCanvas.width;
  const cx = W / 2;
  const cy = W / 2;
  const R = W / 2 - 3;
  const range = 38;
  const scale = (R - 7) / range;
  ctx.clearRect(0, 0, W, W);

  // dish backdrop
  const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, R);
  bg.addColorStop(0, 'rgba(12, 58, 70, 0.85)');
  bg.addColorStop(0.7, 'rgba(4, 26, 38, 0.82)');
  bg.addColorStop(1, 'rgba(2, 14, 22, 0.9)');
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.clip();

  // rings + crosshair
  ctx.strokeStyle = 'rgba(125, 245, 226, 0.16)';
  ctx.lineWidth = 1;
  for (const k of [0.33, 0.66, 1]) {
    ctx.beginPath();
    ctx.arc(cx, cy, (R - 7) * k, 0, TAU);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
  ctx.stroke();

  // sweep
  const sweep = (time * 0.7) % TAU;
  const grad = ctx.createConicGradient ? ctx.createConicGradient(sweep, cx, cy) : null;
  if (grad) {
    grad.addColorStop(0, 'rgba(125, 245, 226, 0.22)');
    grad.addColorStop(0.12, 'rgba(125, 245, 226, 0)');
    grad.addColorStop(1, 'rgba(125, 245, 226, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(160, 255, 242, 0.35)';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(sweep) * (R - 4), cy + Math.sin(sweep) * (R - 4));
  ctx.stroke();

  // bearings relative to the camera view
  const cfx = -Math.sin(cam.yaw);
  const cfz = -Math.cos(cam.yaw);
  const crx = Math.cos(cam.yaw);
  const crz = -Math.sin(cam.yaw);

  for (const e of entities) {
    if (!e.alive) continue;
    const rx = e.pos.x - player.pos.x;
    const rz = e.pos.z - player.pos.z;
    const rxCam = rx * crx + rz * crz;
    const rzCam = rx * cfx + rz * cfz;
    const dx = cx + rxCam * scale;
    const dy = cy - rzCam * scale;
    if (Math.hypot(rxCam, rzCam) > range) continue;
    const role = e.def.role;
    const missingDna = e.def.dna && !game.dna.has(e.def.dna);
    let color = '#ff7b66';
    let radius = 3;
    if (role === 'prey' || role === 'drift') { color = '#9df7c8'; radius = 2.6; }
    else if (role === 'defensive') { color = '#ffc857'; radius = 3; }
    else if (role === 'boss') { color = '#ff9d5c'; radius = 6.5; }
    else if (missingDna) { color = '#ffd166'; radius = 3.4; }
    const elev = e.pos.y - player.pos.y;
    ctx.globalAlpha = clamp(0.95 - Math.max(0, Math.abs(elev) - 10) * 0.025, 0.35, 0.95);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(dx, dy, radius, 0, TAU);
    ctx.fill();
    if (role === 'boss' || missingDna) {
      ctx.strokeStyle = role === 'boss' ? '#ffe0a8' : 'rgba(255, 220, 130, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(dx, dy, radius + 3, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // rim
  ctx.strokeStyle = 'rgba(125, 245, 226, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, TAU);
  ctx.stroke();

  // player arrow at centre (points where the player is facing relative to camera)
  const pfx = Math.sin(player.yaw);
  const pfz = Math.cos(player.yaw);
  const arx = pfx * crx + pfz * crz;
  const arz = pfx * cfx + pfz * cfz;
  const ang = Math.atan2(arx, arz);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ang);
  ctx.fillStyle = '#ffd166';
  ctx.strokeStyle = '#08202b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -7.5);
  ctx.lineTo(5.2, 5.5);
  ctx.lineTo(0, 2.8);
  ctx.lineTo(-5.2, 5.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  setText(el.radarZone, `RANGE ${range}m`);
}

// ===========================================================================
// Evolution Lab UI
// ===========================================================================

function nodeState(skill) {
  if (game.organs.includes(skill.id)) return 'owned';
  const reqsOk = skill.requires.every((r) => game.organs.includes(r));
  const countOk = !skill.organCount || game.organs.length >= skill.organCount;
  if (!reqsOk || !countOk) return 'locked';
  if (skill.dna && !game.dna.has(skill.dna)) return 'dna';
  if (game.ep < skill.cost) return 'ep';
  return 'ready';
}

function nodeSub(skill, state) {
  if (state === 'owned') return 'Spliced · active';
  if (state === 'ready') return 'Ready to splice';
  if (state === 'dna') return `Needs ${DNA[skill.dna].short} DNA`;
  if (state === 'ep') return `Needs ${skill.cost - game.ep} more EP`;
  const missingReq = skill.requires.filter((r) => !game.organs.includes(r));
  if (missingReq.length) return `Requires ${SKILL_MAP[missingReq[0]].name}`;
  if (skill.organCount && game.organs.length < skill.organCount) return `Requires ${skill.organCount} organs`;
  return 'Locked';
}

function renderLabTree() {
  const scroll = el.labTree.scrollTop;
  el.labTree.innerHTML = Object.values(BRANCHES)
    .map((branch) => {
      const skills = SKILLS.filter((s) => s.branch === branch.id).sort((a, b) => a.tier - b.tier);
      const ownedCount = skills.filter((s) => game.organs.includes(s.id)).length;
      const nodes = skills
        .map((skill) => {
          const state = nodeState(skill);
          const selected = game.selectedSkill === skill.id;
          const cost = state === 'owned' ? '✓' : `◆${skill.cost}`;
          return `<button class="skill-node is-${state}${selected ? ' selected' : ''}" data-skill="${skill.id}" type="button" aria-pressed="${selected}">
            <span class="node-icon">${icon(skill.icon, 17)}</span>
            <span class="node-copy"><b>${skill.name}</b><small>${nodeSub(skill, state)}</small></span>
            <span class="node-cost">${cost}</span>
          </button>`;
        })
        .join('');
      return `<div class="skill-branch" style="--bc:${branch.color}">
        <div class="branch-head">
          <span class="branch-icon">${icon(branch.icon, 16)}</span>
          <div class="branch-title"><b>${branch.name}</b><small>${branch.tag}</small></div>
          <span class="branch-count">${ownedCount}/${skills.length}</span>
        </div>
        <div class="branch-nodes">${nodes}</div>
      </div>`;
    })
    .join('');
  el.labTree.scrollTop = scroll;
}

function renderLabDetail() {
  const skill = SKILL_MAP[game.selectedSkill] || SKILLS[0];
  const branch = BRANCHES[skill.branch];
  const state = nodeState(skill);
  const owned = (id) => game.organs.includes(id);

  const chips = [];
  for (const r of skill.requires) {
    const ok = owned(r);
    chips.push(`<span class="req-chip ${ok ? 'is-ok' : 'is-bad'}">${ok ? '✓' : '•'} ${SKILL_MAP[r].name}</span>`);
  }
  if (skill.organCount) {
    const ok = game.organs.length >= skill.organCount;
    chips.push(`<span class="req-chip ${ok ? 'is-ok' : 'is-bad'}">${ok ? '✓' : '•'} ${skill.organCount} organs (${game.organs.length}/${skill.organCount})</span>`);
  }
  if (skill.dna) {
    const d = DNA[skill.dna];
    const ok = game.dna.has(skill.dna);
    chips.push(`<span class="req-chip dna ${ok ? 'is-ok' : 'is-bad'}" style="--dc:${d.color}">${icon(d.icon, 12)} ${d.name} DNA ${ok ? '✓' : '· not harvested'}</span>`);
  }
  if (!chips.length) chips.push('<span class="req-chip is-ok">✓ No prerequisites</span>');

  let btnLabel;
  let btnClass = '';
  if (state === 'owned') btnLabel = 'SPLICED · ACTIVE IN GENOME';
  else if (state === 'ready') { btnLabel = `SPLICE INTO GENOME — ◆ ${skill.cost} EP`; btnClass = ' ready'; }
  else if (state === 'dna') btnLabel = `HARVEST ${DNA[skill.dna].name.toUpperCase()} DNA FIRST`;
  else if (state === 'ep') btnLabel = `NEED ${skill.cost - game.ep} MORE EP`;
  else btnLabel = 'REQUIREMENTS NOT MET';

  el.nodeDetail.innerHTML = `
    <div class="detail-head" style="--bc:${branch.color}">
      <span class="detail-icon">${icon(skill.icon, 22)}</span>
      <div class="detail-title">
        <span class="eyebrow">${branch.name} · TIER ${skill.tier}</span>
        <h3>${skill.name}</h3>
      </div>
      <span class="detail-cost ${state === 'owned' ? 'is-owned' : ''}">${state === 'owned' ? 'ACTIVE' : `◆ ${skill.cost} EP`}</span>
    </div>
    <p class="detail-desc">${skill.desc}</p>
    <ul class="detail-perks">${skill.perks.map((p) => `<li>${icon('arrow', 11)}<span>${p}</span></li>`).join('')}</ul>
    <div class="detail-reqs">${chips.join('')}</div>
    <button id="splice-button" class="btn-splice${btnClass}" type="button" data-splice="${skill.id}" ${state === 'ready' ? '' : 'disabled'}>
      ${state === 'ready' ? icon('dna', 15) : ''}<span>${btnLabel}</span>
    </button>`;
}

function renderLabStats() {
  const s = player.stats;
  const rows = [
    ['Max Health', String(s.maxHp)],
    ['Bite Damage', String(s.bite)],
    ['Swim Speed', `${Math.round(s.speedMult * 100)}%`],
    ['Armor', `${Math.round(s.dr * 100)}%`],
    ['Bite Reach', `${s.reach.toFixed(2)}m`],
    ['EP Gain', `x${fmtMult(s.epMult)}`],
    ['Critical Bite', `${Math.round(s.crit * 100)}%`],
    ['Bleed', s.bleed ? `${s.bleed}/s` : '—'],
    ['Thorns', s.thorns ? String(s.thorns) : '—'],
    ['Regen', s.regen ? `${s.regen}/s` : s.killHeal ? `+${s.killHeal} / kill` : '—'],
  ];
  el.labStats.innerHTML = rows
    .map(([label, value]) => `<div class="stat-row"><span>${label}</span><b>${value}</b></div>`)
    .join('');
}

function renderLabCodex() {
  el.dnaCodex.innerHTML = Object.entries(DNA)
    .map(([code, d]) => {
      const got = game.dna.has(code);
      return `<div class="codex-item ${got ? 'is-owned' : 'is-locked'}" style="--dc:${d.color}" title="${got ? d.name : 'Sequence not yet harvested'}">
        <span class="codex-icon">${icon(d.icon, 13)}</span>
        <span class="codex-name">${got ? d.short : '???'}</span>
        <span class="codex-state">${got ? '✓' : '—'}</span>
      </div>`;
    })
    .join('');
}

function renderLab() {
  setText(el.labEp, String(game.ep));
  setText(el.previewName, `${playerPhase(game.organs)} · ${game.organs.length}/${SKILLS.length} ORGANS`);
  renderLabTree();
  renderLabDetail();
  renderLabStats();
  renderLabCodex();
  syncLabPreview();
  if (labOverlay && !labOverlay.classList.contains('hidden')) resizeLabPreview();
}

function openLab() {
  if (game.state !== 'playing' || !player.alive) return;
  game.state = 'lab';
  keys.clear();
  resetTouch();
  audio.play('ui');
  if (!SKILL_MAP[game.selectedSkill] || game.organs.includes(game.selectedSkill)) {
    const next = SKILLS.find(canSplice) || SKILLS.find((s) => !game.organs.includes(s.id));
    if (next) game.selectedSkill = next.id;
  }
  labOverlay.classList.remove('hidden');
  renderLab();
  requestAnimationFrame(() => { if (game.state === 'lab') resizeLabPreview(); });
}

function closeLab() {
  if (game.state !== 'lab') return;
  labOverlay.classList.add('hidden');
  game.state = 'playing';
  audio.play('ui');
}

function spliceSkill(id) {
  const skill = SKILL_MAP[id];
  if (!skill || !canSplice(skill)) {
    audio.play('error');
    return false;
  }
  game.ep -= skill.cost;
  game.organs.push(id);
  recomputeStats(true);
  rebuildPlayerModel();

  audio.play('unlock');
  cam.shake = Math.max(cam.shake, 0.25);
  const color = BRANCHES[skill.branch].color;
  spawnBurst(player.pos, color, 20, 6.5);
  spawnRing(player.pos, color, 1.8 * (player.model.size || 1));
  toast('gold', skill.icon, `${skill.name.toUpperCase()} SPLICED`, skill.perks.slice(0, 3).join(' · '), 3800);

  if (game.selectedSkill === id || game.organs.includes(game.selectedSkill)) {
    const next = SKILLS.find(canSplice);
    if (next) game.selectedSkill = next.id;
  }
  pulseEpChip();
  updateLabBadge();
  renderLab();

  if (id === 'apex') {
    closeLab();
    onApexSpliced();
  }
  return true;
}

// ===========================================================================
// Sound, pause, death/victory & restart
// ===========================================================================

function updateSoundUI() {
  if (el.soundButton) {
    el.soundButton.innerHTML = icon(audio.muted ? 'soundOff' : 'soundOn', 20);
    el.soundButton.setAttribute('aria-pressed', String(!audio.muted));
    el.soundButton.setAttribute('aria-label', audio.muted ? 'Enable sound' : 'Mute sound');
  }
  if (el.titleSoundNote) el.titleSoundNote.textContent = audio.muted ? 'Sound off' : 'Sound on';
}

function toggleSound() {
  audio.setMuted(!audio.muted);
  updateSoundUI();
  audio.play('ui');
}

function pauseGame() {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  keys.clear();
  resetTouch();
  pauseOverlay.classList.remove('hidden');
  audio.play('ui');
}

function resumeGame() {
  if (game.state !== 'paused') return;
  pauseOverlay.classList.add('hidden');
  game.state = 'playing';
  audio.play('ui');
  lastFrame = performance.now();
}

function showEnd(victory) {
  const dnaCount = game.dna.size;
  const statTiles = [
    ['clock', 'TIME AFLOAT', fmtTime(game.elapsed)],
    ['jaw', 'DEVOURED', String(game.kills)],
    ['dive', 'DEEPEST DIVE', `${Math.round(game.deepest)}m`],
    [victory ? 'crown' : 'dna', 'ORGANS SPLICED', `${game.organs.length} / ${SKILLS.length}`],
  ];
  el.endShell.className = `end-shell ${victory ? 'victory' : 'defeat'}`;
  el.endShell.innerHTML = `
    <div class="end-kicker">${victory ? 'THE OCEAN BENDS TO YOU' : 'THE TIDE CLAIMS ANOTHER'}</div>
    <div class="end-crest">${icon(victory ? 'crown' : 'skull', 46)}</div>
    <h2 class="end-title">${victory ? 'APEX <span>ACHIEVED</span>' : 'DEVOURED'}</h2>
    <p class="end-lead">${
      victory
        ? 'The Dreadmaw is gone, the Apex Crown is yours, and every creature in the ocean flees your shadow. You began as prey — now you are the tide itself.'
        : `You reached ${Math.round(game.deepest)}m and spliced ${game.organs.length} organ${game.organs.length === 1 ? '' : 's'}. Every apex predator starts as prey — learn the reef and rise again.`
    }</p>
    <div class="end-stats">
      ${statTiles.map(([ic, label, value]) => `<div class="end-stat"><span class="end-stat-icon">${icon(ic, 18)}</span><span class="eyebrow">${label}</span><strong>${value}</strong></div>`).join('')}
    </div>
    <div class="end-codex-line">DNA CODEX <b>${dnaCount} / ${Object.keys(DNA).length}</b> · EP EARNED <b>${game.totalEpEarned}</b> · PHASE <b>${playerPhase(game.organs)}</b></div>
    <div class="end-actions">
      ${victory ? '<button id="end-continue" class="btn-ghost" type="button">Keep Swimming</button>' : ''}
      <button id="end-restart" class="btn-primary" type="button"><span>${victory ? 'Evolve Again' : 'Hunt Again'}</span><span class="btn-arrow">→</span></button>
    </div>`;
  endOverlay.classList.remove('hidden');
  const continueBtn = $('end-continue');
  if (continueBtn) continueBtn.addEventListener('click', continueAfterVictory);
  const restartBtn = $('end-restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      endOverlay.classList.add('hidden');
      resetGame();
      game.state = 'playing';
      audio.play('ui');
      lastFrame = performance.now();
    });
  }
}

function onPlayerDeath() {
  if (!player.alive) return;
  player.alive = false;
  game.state = 'dead';
  keys.clear();
  resetTouch();
  audio.play('die');
  reticle.classList.add('hidden');
  waypoint.classList.add('hidden');
  bossBar.classList.add('hidden');
  showEnd(false);
}

function onApexSpliced() {
  game.state = 'victory';
  cam.shake = Math.max(cam.shake, 0.6);
  spawnRing(player.pos, '#ffd166', 3.2);
  spawnBurst(player.pos, '#ffd166', 44, 9);
  audio.play('victory');
  reticle.classList.add('hidden');
  waypoint.classList.add('hidden');
  bossBar.classList.add('hidden');
  showEnd(true);
}

function continueAfterVictory() {
  endOverlay.classList.add('hidden');
  game.state = 'playing';
  player.hp = player.stats.maxHp;
  audio.play('ui');
  lastFrame = performance.now();
  toast('gold', 'crown', 'APEX PREDATOR', 'The ocean is yours. Every living creature now flees your shadow — hunt for sport.', 4600);
}

// ===========================================================================
// Reset / start & input
// ===========================================================================

let lastFrame = performance.now();
const joy = { id: null };

function resetGame() {
  for (const e of entities) world.scene.remove(e.group);
  entities.length = 0;
  for (const k of Object.keys(respawns)) delete respawns[k];
  clearEffects();
  toastsEl.innerHTML = '';
  floatLayer.innerHTML = '';

  game.organs = [];
  game.ep = 2;
  game.dna = new Set();
  game.kills = 0;
  game.elapsed = 0;
  game.totalEpEarned = 0;
  game.deepest = 0;
  game.bossKilled = false;
  game.selectedSkill = 'jaws';
  eco.reset();
  eco.onEvent = handleEcoEvent;
  popSyncT = 0;

  player.pos.set(START_POS.x, START_POS.y, START_POS.z);
  player.vel.set(0, 0, 0);
  player.yaw = Math.atan2(-START_POS.x, -START_POS.z);
  player.alive = true;
  player.hp = 60;
  player.biteCd = 0;
  player.dashCd = 0;
  player.dashT = 0;
  player.invuln = 0;
  player.biteLunge = 0;
  player.speedNorm = 0;
  recomputeStats(false);
  player.hp = player.stats.maxHp;
  rebuildPlayerModel();
  player.model.group.visible = true;

  cam.yaw = player.yaw + Math.PI;
  cam.pitch = 0.2;
  cam.dist = 12.5;
  cam.targetDist = 12.5;
  cam.shake = 0;

  spawnAll();

  labOverlay.classList.add('hidden');
  ecoOverlay.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  endOverlay.classList.add('hidden');
  bossBar.classList.add('hidden');
  reticle.classList.add('hidden');
  waypoint.classList.add('hidden');
  lastBossVisible = false;
  labPreviewKey = '';

  currentZoneId = null;
  const startZone = getZoneAt(player.pos.x, player.pos.y, player.pos.z);
  lastAnnouncedZone = startZone.id;
  ecoSelectedZone = startZone.id;
  updateHUD();
  updateLabBadge();
  updateSoundUI();
  showZoneBanner(startZone, 'ENTERING');
}

function startGame() {
  if (game.state !== 'title') return;
  audio.init();
  audio.play('ui');
  resetGame();
  game.state = 'playing';
  titleScreen.classList.add('hidden');
  hud.classList.remove('hidden');
  lastFrame = performance.now();
  window.setTimeout(() => {
    if (game.state === 'playing' && game.elapsed < 4) {
      toast('', 'wave', 'SUNLIT SHALLOWS', 'You are prey here. Devour krill and reef fry, then open the Evolution Lab (E) to splice your first organ.', 5600);
    }
  }, 900);
}

function updatePlaying(dt) {
  game.elapsed += dt;
  if (player.biteCd > 0) player.biteCd = Math.max(0, player.biteCd - dt);
  if (player.dashCd > 0) player.dashCd = Math.max(0, player.dashCd - dt);
  if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
  cam.shake = Math.max(0, cam.shake - dt * 2.4);
  if (player.stats.regen > 0 && player.alive && player.hp < player.stats.maxHp) {
    player.hp = Math.min(player.stats.maxHp, player.hp + player.stats.regen * dt);
  }

  updatePlayerMovement(dt);
  const depth = Math.max(0, -player.pos.y);
  game.deepest = Math.max(game.deepest, depth);
  const zone = getZoneAt(player.pos.x, player.pos.y, player.pos.z);
  eco.update(dt, zone.id);
  updateEntities(dt);
  updateRespawns(dt);

  if (zone.id !== lastAnnouncedZone) {
    lastAnnouncedZone = zone.id;
    showZoneBanner(zone);
    audio.play('zone');
    if (zone.id !== 'shallows') {
      toast('gold', ZONE_ICONS[zone.id] || zone.icon || 'wave', zone.name.toUpperCase(), zone.hint, 4400);
    }
  }
}

function resetTouch() {
  touch.active = false;
  touch.x = 0;
  touch.y = 0;
  touch.rise = false;
  touch.dive = false;
  joy.id = null;
  const knob = $('joystick-knob');
  if (knob) knob.style.transform = 'translate(-50%, -50%)';
  document.querySelectorAll('.touch-btn.pressed').forEach((b) => b.classList.remove('pressed'));
}

function onResize() {
  const w = window.innerWidth || 1280;
  const h = window.innerHeight || 720;
  world.resize(w, h);
  if (game.state === 'lab') resizeLabPreview();
}

function onKeyDown(e) {
  const code = e.code;
  if (code === 'Escape') {
    if (game.state === 'lab') { e.preventDefault(); closeLab(); }
    else if (game.state === 'eco') { e.preventDefault(); closeEco(); }
    else if (game.state === 'paused') { e.preventDefault(); resumeGame(); }
    else if (game.state === 'playing') { e.preventDefault(); pauseGame(); }
    return;
  }
  if (code === 'KeyV' && !e.repeat) {
    if (game.state === 'playing') { e.preventDefault(); openEco(); }
    else if (game.state === 'eco') { e.preventDefault(); closeEco(); }
    return;
  }
  if (code === 'KeyP' && !e.repeat) {
    if (game.state === 'playing') { e.preventDefault(); pauseGame(); }
    else if (game.state === 'paused') { e.preventDefault(); resumeGame(); }
    return;
  }
  if (code === 'KeyE' && !e.repeat) {
    if (game.state === 'playing') { e.preventDefault(); openLab(); }
    return;
  }
  if (game.state === 'title' && (code === 'Enter' || code === 'Space') && !e.repeat) {
    e.preventDefault();
    startGame();
    return;
  }
  if (game.state !== 'playing') return;

  const handled = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyC', 'ShiftLeft', 'ShiftRight', 'KeyF'];
  if (!handled.includes(code)) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault();
  keys.add(code);
  if (e.repeat) return;
  if (code === 'KeyF') handleBite();
  else if (code === 'ShiftLeft' || code === 'ShiftRight') triggerDash();
}

function onKeyUp(e) {
  keys.delete(e.code);
}

function bindEvents() {
  $('start-button').addEventListener('click', startGame);
  el.labButton.addEventListener('click', () => {
    if (game.state === 'playing') openLab();
    else if (game.state === 'lab') closeLab();
  });
  if (el.ecoButton) el.ecoButton.addEventListener('click', () => {
    if (game.state === 'playing') openEco();
    else if (game.state === 'eco') closeEco();
  });
  if (el.ecoStrip) el.ecoStrip.addEventListener('click', () => {
    if (game.state === 'playing') openEco();
  });
  if (ecoOverlay) {
    ecoOverlay.addEventListener('click', (ev) => {
      if (ev.target.closest && ev.target.closest('#eco-close')) { closeEco(); return; }
      const tab = ev.target.closest ? ev.target.closest('.eco-zone-tab') : null;
      if (tab && tab.dataset.ecoZone) {
        ecoSelectedZone = tab.dataset.ecoZone;
        audio.play('ui');
        renderEcoPanel();
      }
    });
  }
  el.soundButton.addEventListener('click', toggleSound);
  el.pauseButton.addEventListener('click', () => {
    if (game.state === 'playing') pauseGame();
    else if (game.state === 'paused') resumeGame();
  });
  $('lab-close').addEventListener('click', closeLab);
  $('resume-button').addEventListener('click', resumeGame);
  $('restart-button').addEventListener('click', () => {
    pauseOverlay.classList.add('hidden');
    resetGame();
    game.state = 'playing';
    audio.play('ui');
    lastFrame = performance.now();
  });

  el.labTree.addEventListener('click', (ev) => {
    const btn = ev.target.closest ? ev.target.closest('.skill-node') : null;
    if (!btn) return;
    const id = btn.dataset.skill;
    if (!SKILL_MAP[id]) return;
    game.selectedSkill = id;
    audio.play('ui');
    renderLab();
  });
  el.nodeDetail.addEventListener('click', (ev) => {
    const btn = ev.target.closest ? ev.target.closest('#splice-button') : null;
    if (!btn || btn.disabled) return;
    spliceSkill(btn.dataset.splice || game.selectedSkill);
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    keys.clear();
    resetTouch();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing') pauseGame();
  });
  window.addEventListener('resize', onResize);

  // ---- Pointer orbit / click-to-bite on the canvas -----------------------
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => {
    if (game.state !== 'playing') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, button: e.button };
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 5) drag.moved = true;
    if (drag.moved) {
      cam.yaw -= dx * 0.0055;
      cam.pitch = clamp(cam.pitch + dy * 0.0045, -0.2, 1.12);
    }
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    try { canvas.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    const wasMoved = drag.moved;
    drag = null;
    if (!wasMoved && game.state === 'playing') handleBite();
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', (e) => {
    if (drag && e.pointerId === drag.id) drag = null;
  });
  canvas.addEventListener('wheel', (e) => {
    if (game.state !== 'playing') return;
    e.preventDefault();
    cam.targetDist = clamp(cam.targetDist + e.deltaY * 0.012, 7, 21);
  }, { passive: false });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- Touch controls -----------------------------------------------------
  const joystick = $('joystick');
  const knob = $('joystick-knob');
  if (joystick && knob) {
    const moveJoy = (e) => {
      const rect = joystick.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const max = rect.width * 0.3;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx *= max / len; dy *= max / len; }
      touch.x = clamp(dx / max, -1, 1);
      touch.y = clamp(dy / max, -1, 1);
      touch.active = true;
      knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    };
    joystick.addEventListener('pointerdown', (e) => {
      if (game.state !== 'playing') return;
      e.preventDefault();
      joy.id = e.pointerId;
      try { joystick.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      moveJoy(e);
    });
    joystick.addEventListener('pointermove', (e) => {
      if (joy.id !== e.pointerId) return;
      e.preventDefault();
      moveJoy(e);
    });
    const endJoy = (e) => {
      if (joy.id !== e.pointerId) return;
      joy.id = null;
      touch.active = false;
      touch.x = 0;
      touch.y = 0;
      knob.style.transform = 'translate(-50%, -50%)';
    };
    joystick.addEventListener('pointerup', endJoy);
    joystick.addEventListener('pointercancel', endJoy);
  }

  document.querySelectorAll('.touch-btn').forEach((btn) => {
    const action = btn.dataset.touch;
    const release = () => {
      btn.classList.remove('pressed');
      if (action === 'rise') touch.rise = false;
      if (action === 'dive') touch.dive = false;
    };
    btn.addEventListener('pointerdown', (e) => {
      if (game.state !== 'playing') return;
      e.preventDefault();
      btn.classList.add('pressed');
      try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      if (action === 'rise') touch.rise = true;
      else if (action === 'dive') touch.dive = true;
      else if (action === 'dash') triggerDash();
      else if (action === 'bite') handleBite();
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
  });
}

function initStaticUI() {
  if (el.labButtonIcon) el.labButtonIcon.innerHTML = icon('dna', 18);
  if (el.ecoButtonIcon) el.ecoButtonIcon.innerHTML = icon('school', 20);
  if (el.pauseButton) el.pauseButton.innerHTML = icon('pause', 20);
  const actionIcons = [
    ['action-icon-bite', 'jaw', 18],
    ['action-icon-dash', 'dash', 18],
    ['action-icon-rise', 'rise', 18],
    ['action-icon-dive', 'dive', 18],
  ];
  for (const [id, name, size] of actionIcons) {
    const node = $(id);
    if (node) node.innerHTML = icon(name, size);
  }
  updateSoundUI();
}

// ===========================================================================
// Main loop & boot
// ===========================================================================

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - lastFrame) / 1000;
  lastFrame = now;
  const dt = clamp(Number.isFinite(rawDt) && rawDt > 0 ? rawDt : 0.016, 0.0005, 0.05);
  const active = game.state === 'playing' || game.state === 'title';
  const step = active ? dt : 0;
  if (step > 0) worldTime += step;

  if (game.state === 'playing') updatePlaying(dt);

  updateCamera(step);
  if (game.state === 'playing' && player.model) {
    player.model.animate(worldTime, step, { speed: player.speedNorm });
  }
  animateEntities(worldTime, step);
  updateEffects(step);

  const envDepth = game.state === 'title' ? 12 : Math.max(0, -player.pos.y);
  const envZone = game.state === 'title' ? ZONE_MAP.shallows : getZoneAt(player.pos.x, player.pos.y, player.pos.z);
  world.updateAmbient(worldTime, step, world.camera, envDepth);
  world.updateEnvironment(envDepth, worldTime, world.camera, envZone);
  world.render();

  if (game.state === 'playing') {
    updateHUD();
    updateReticle();
    updateWaypoint();
    drawRadar(worldTime);
  } else {
    reticle.classList.add('hidden');
    waypoint.classList.add('hidden');
    if (game.state !== 'paused') bossBar.classList.add('hidden');
  }
  if (game.state === 'lab') updateLabPreview(dt);
}

function boot() {
  initStaticUI();
  bindEvents();
  onResize();

  recomputeStats(false);
  player.hp = player.stats.maxHp;
  rebuildPlayerModel();
  player.model.group.visible = false;
  player.radius = player.model.radius;

  spawnAll();
  currentZoneId = null;
  updateHUD();
  updateLabBadge();
  updateSoundUI();
  labPreviewKey = '';
  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

boot();

if (import.meta.env.DEV) {
  // Development-only inspection handle used for automated smoke tests.
  window.__tideborn = {
    game, player, cam, keys, world, entities, respawns, eco,
    spliceSkill, damageEntity, damagePlayer, hitEntity, killEntity, healPlayer,
    openLab, closeLab, openEco, closeEco, renderEcoPanel, spawnEntity, devourPrey,
    pauseGame, resumeGame, startGame, resetGame, showEnd,
    getState: () => {
      const zone = getZoneAt(player.pos.x, player.pos.y, player.pos.z);
      return {
        state: game.state, ep: game.ep, organs: [...game.organs], dna: [...game.dna],
        kills: game.kills, hp: player.hp, maxHp: player.stats.maxHp,
        pos: player.pos.toArray(), zone: zone.id,
        ecoHealth: eco.biomeHealth(zone.id), ecoEvent: eco.event?.def.id || null,
        deepest: game.deepest, bossKilled: game.bossKilled,
        entityCount: entities.length,
      };
    },
    teleport(x, y, z) { player.pos.set(x, y, z); player.vel.set(0, 0, 0); },
  };
}
