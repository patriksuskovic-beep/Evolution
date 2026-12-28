// Progression, levels, economy, upgrades and cosmetics for RAWR & ORDER.
// Everything here is plain data + save helpers so main.js stays focused on play.

export const AREAS = [
  {
    id: 'volcano',
    name: 'Volcano Drive-Thru',
    short: 'Volcano',
    theme: 'volcano',
    tagline: 'Where it all began — lava-grilled burgers and a sunset every shift.',
    perk: 'Classic menu · standard coins',
    coinMult: 1,
    levels: [
      { name: 'Soft Launch', coop: 8, solo: 6, maxActive: 2, spawn: [3.2, 4.3], patience: -2, counts: [0.62, 0.38, 0] },
      { name: 'Lunch Rush', coop: 12, solo: 9, maxActive: 3, spawn: [2.5, 3.5], patience: -5, counts: [0.25, 0.5, 0.25] },
      { name: 'Grand Opening', coop: 16, solo: 12, maxActive: 4, spawn: [2.0, 3.0], patience: -8, counts: [0, 0.45, 0.55] },
      { name: 'Rush Hour Grill', coop: 19, solo: 14, maxActive: 4, spawn: [1.9, 2.8], patience: -9, counts: [0.15, 0.4, 0.45] },
      { name: 'Molten Mayhem', coop: 22, solo: 16, maxActive: 4, spawn: [1.7, 2.6], patience: -10, counts: [0.08, 0.4, 0.52] },
    ],
  },
  {
    id: 'jungle',
    name: 'Jungle Junction',
    short: 'Jungle',
    theme: 'jungle',
    tagline: 'A misty canopy drive-thru with a waterfall view and wild orders.',
    perk: '+15% coins from jungle tips',
    coinMult: 1.15,
    levels: [
      { name: 'Canopy Coffee Run', coop: 14, solo: 10, maxActive: 3, spawn: [2.6, 3.6], patience: -5, counts: [0.45, 0.35, 0.2] },
      { name: 'Waterfall Whirl', coop: 18, solo: 13, maxActive: 4, spawn: [2.1, 3.0], patience: -8, counts: [0.2, 0.45, 0.35] },
      { name: 'Jungle Jam', coop: 22, solo: 16, maxActive: 4, spawn: [1.8, 2.7], patience: -10, counts: [0.12, 0.43, 0.45] },
      { name: 'Monsoon Munchies', coop: 25, solo: 19, maxActive: 4, spawn: [1.6, 2.4], patience: -11, counts: [0.1, 0.38, 0.52] },
      { name: 'Canopy Chaos', coop: 28, solo: 21, maxActive: 4, spawn: [1.5, 2.3], patience: -12, counts: [0.06, 0.36, 0.58] },
    ],
  },
  {
    id: 'cove',
    name: 'Crystal Cove',
    short: 'Cove',
    theme: 'cove',
    tagline: 'A twilight boardwalk with glowing crystals and the biggest tippers around.',
    perk: '+30% coins from cove tips',
    coinMult: 1.3,
    levels: [
      { name: 'Boardwalk Opening', coop: 20, solo: 15, maxActive: 4, spawn: [1.9, 2.8], patience: -9, counts: [0.25, 0.35, 0.4] },
      { name: 'Moonlight Munchies', coop: 24, solo: 18, maxActive: 4, spawn: [1.7, 2.5], patience: -11, counts: [0.15, 0.35, 0.5] },
      { name: 'Crystal Grand Finale', coop: 28, solo: 21, maxActive: 4, spawn: [1.5, 2.3], patience: -13, counts: [0.08, 0.37, 0.55] },
      { name: 'Starlight Supper', coop: 31, solo: 23, maxActive: 4, spawn: [1.4, 2.2], patience: -13, counts: [0.06, 0.34, 0.6] },
      { name: 'Crystal Kingdom', coop: 34, solo: 25, maxActive: 4, spawn: [1.3, 2.1], patience: -14, counts: [0.04, 0.31, 0.65] },
    ],
  },
];

export const UPGRADES = [
  {
    id: 'speed', name: 'Turbo Sneakers', badge: 'SPD', color: '#6ed36e',
    blurb: 'Lace up and fly around the kitchen.',
    costs: [40, 85, 150],
    levels: ['+8% move speed', '+16% move speed', '+24% move speed'],
  },
  {
    id: 'cook', name: 'Hotter Grill', badge: 'COOK', color: '#ff9d4a',
    blurb: 'Food cooks up faster at every station.',
    costs: [45, 90, 150],
    levels: ['Cook 10% faster', 'Cook 19% faster', 'Cook 27% faster'],
  },
  {
    id: 'warm', name: 'Warm Lamp', badge: 'WARM', color: '#ffd166',
    blurb: 'Ready food stays fresh longer before burning.',
    costs: [40, 85, 140],
    levels: ['Ready food stays warm 20% longer', 'Ready food stays warm 40% longer', 'Ready food stays warm 60% longer'],
  },
  {
    id: 'tray', name: 'Bigger Tray', badge: 'TRAY', color: '#5ec8e5',
    blurb: 'Carry more food in a single trip.',
    costs: [70, 160],
    levels: ['Carry 3 items', 'Carry 4 items'],
  },
  {
    id: 'hearts', name: 'Loyal Regulars', badge: 'HEART', color: '#ff6b6b',
    blurb: 'Your fans keep the reputation alive.',
    costs: [80, 180],
    levels: ['+1 heart (4 total)', '+2 hearts (5 total)'],
  },
  {
    id: 'tips', name: 'Tip Jar', badge: 'TIP', color: '#ffd23f',
    blurb: 'Happy customers dig a little deeper.',
    costs: [50, 100, 160],
    levels: ['+15% tips', '+30% tips', '+45% tips'],
  },
  {
    id: 'patience', name: 'Comfy Booths', badge: 'WAIT', color: '#b58cf2',
    blurb: 'Customers stick around longer before walking out.',
    costs: [45, 95, 150],
    levels: ['Customers wait 10% longer', 'Customers wait 20% longer', 'Customers wait 30% longer'],
  },
  {
    id: 'fresh', name: 'Fresh Bell', badge: 'FRESH', color: '#7ed957',
    blurb: 'A wider fresh-pickup window and a bigger fresh bonus.',
    costs: [50, 110],
    levels: ['Fresh window +0.35s · +$1 bonus', 'Fresh window +0.7s · +$2 bonus'],
  },
];

export const COSMETICS = [
  { id: 'chef', name: 'Classic Toque', desc: 'The original kitchen classic.', cost: 0 },
  { id: 'flower', name: 'Island Bloom', desc: 'A tropical hibiscus tucked behind the ear.', cost: 35 },
  { id: 'visor', name: 'Sunny Visor', desc: 'For dinos who do lunch al fresco.', cost: 50 },
  { id: 'shades', name: 'Cool Shades', desc: 'Too cool for the lunch rush.', cost: 70 },
  { id: 'beanie', name: 'Propeller Beanie', desc: 'Whirly, wonderful, mildly aerodynamic.', cost: 90 },
  { id: 'party', name: 'Party Cone', desc: 'Every order is a celebration.', cost: 110 },
  { id: 'cowboy', name: 'Ranger Hat', desc: 'Wrangle them orders, partner.', cost: 140 },
  { id: 'tophat', name: 'Fancy Topper', desc: 'Fine dining? In this economy?', cost: 190 },
  { id: 'halo', name: 'Golden Halo', desc: 'Certified angel in the kitchen.', cost: 260 },
  { id: 'crown', name: 'Cretaceous Crown', desc: 'Royalty of the drive-thru.', cost: 340 },
];

export const SAVE_KEY = 'rawr-order-save-v2';

export const levelKey = (areaIdx, levelIdx) => `${areaIdx}-${levelIdx}`;
export const levelCode = (areaIdx, levelIdx) => `${areaIdx + 1}-${levelIdx + 1}`;
export const cosmeticById = (id) => COSMETICS.find((c) => c.id === id) || COSMETICS[0];
export const upgradeById = (id) => UPGRADES.find((u) => u.id === id) || UPGRADES[0];

export function defaultSave() {
  const upgrades = {};
  for (const u of UPGRADES) upgrades[u.id] = 0;
  return {
    v: 2,
    coins: 0,
    totalEarned: 0,
    totalServed: 0,
    bestCombo: 0,
    upgrades,
    ownedCosmetics: ['chef'],
    equipped: { p1: 'chef', p2: 'chef' },
    cleared: {},
    selected: { area: 0, level: 0 },
    mode: null,
    muted: false,
  };
}

export function getStars(save, areaIdx, levelIdx) {
  return clampStars(save?.cleared?.[levelKey(areaIdx, levelIdx)]);
}

function clampStars(v) {
  const n = Number(v) || 0;
  return Math.max(0, Math.min(3, Math.floor(n)));
}

export function isAreaUnlocked(save, areaIdx) {
  if (areaIdx <= 0) return true;
  if (areaIdx >= AREAS.length) return false;
  const prev = areaIdx - 1;
  return getStars(save, prev, AREAS[prev].levels.length - 1) > 0;
}

export function isLevelUnlocked(save, areaIdx, levelIdx) {
  if (areaIdx < 0 || areaIdx >= AREAS.length) return false;
  if (levelIdx < 0 || levelIdx >= AREAS[areaIdx].levels.length) return false;
  if (!isAreaUnlocked(save, areaIdx)) return false;
  if (levelIdx === 0) return true;
  return getStars(save, areaIdx, levelIdx - 1) > 0;
}

export function firstOpenLevel(save) {
  for (let a = 0; a < AREAS.length; a++) {
    for (let l = 0; l < AREAS[a].levels.length; l++) {
      if (isLevelUnlocked(save, a, l) && getStars(save, a, l) === 0) return { area: a, level: l };
    }
  }
  for (let a = AREAS.length - 1; a >= 0; a--) {
    for (let l = AREAS[a].levels.length - 1; l >= 0; l--) {
      if (isLevelUnlocked(save, a, l)) return { area: a, level: l };
    }
  }
  return { area: 0, level: 0 };
}

export function normalizeSave(raw) {
  const base = defaultSave();
  if (!raw || typeof raw !== 'object') return base;
  const out = base;
  out.coins = Math.max(0, Math.floor(Number(raw.coins) || 0));
  out.totalEarned = Math.max(out.coins, Math.floor(Number(raw.totalEarned) || 0));
  out.totalServed = Math.max(0, Math.floor(Number(raw.totalServed) || 0));
  out.bestCombo = Math.max(0, Math.floor(Number(raw.bestCombo) || 0));
  if (raw.upgrades && typeof raw.upgrades === 'object') {
    for (const u of UPGRADES) {
      const lvl = Math.floor(Number(raw.upgrades[u.id]) || 0);
      out.upgrades[u.id] = Math.max(0, Math.min(u.costs.length, lvl));
    }
  }
  const owned = Array.isArray(raw.ownedCosmetics) ? raw.ownedCosmetics.filter((id) => COSMETICS.some((c) => c.id === id)) : [];
  out.ownedCosmetics = [...new Set(['chef', ...owned])];
  for (const slot of ['p1', 'p2']) {
    const id = raw.equipped?.[slot];
    out.equipped[slot] = out.ownedCosmetics.includes(id) ? id : 'chef';
  }
  if (raw.cleared && typeof raw.cleared === 'object') {
    for (let a = 0; a < AREAS.length; a++) {
      for (let l = 0; l < AREAS[a].levels.length; l++) {
        const stars = clampStars(raw.cleared[levelKey(a, l)]);
        if (stars > 0) out.cleared[levelKey(a, l)] = stars;
      }
    }
  }
  const sel = raw.selected || {};
  let sa = Math.floor(Number(sel.area) || 0);
  let sl = Math.floor(Number(sel.level) || 0);
  if (!isLevelUnlocked(out, sa, sl)) {
    const pick = firstOpenLevel(out);
    sa = pick.area; sl = pick.level;
  }
  out.selected = { area: sa, level: sl };
  out.mode = raw.mode === 'solo' || raw.mode === 'coop' ? raw.mode : null;
  out.muted = Boolean(raw.muted);
  return out;
}

export function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    return normalizeSave(JSON.parse(raw));
  } catch {
    return defaultSave();
  }
}

export function writeSave(save) {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // storage unavailable (private mode / quota) — keep playing with in-memory save
  }
}

export function computeStats(save, areaIdx) {
  const lvl = (id) => save.upgrades[id] || 0;
  const area = AREAS[areaIdx] || AREAS[0];
  const cookTable = [1, 0.9, 0.81, 0.73];
  return {
    coinMult: area.coinMult || 1,
    speedMult: 1 + 0.08 * lvl('speed'),
    cookMult: cookTable[Math.min(lvl('cook'), cookTable.length - 1)],
    warmMult: 1 + 0.2 * lvl('warm'),
    capacity: 2 + lvl('tray'),
    maxHearts: 3 + lvl('hearts'),
    tipMult: 1 + 0.15 * lvl('tips'),
    patienceMult: 1 + 0.1 * lvl('patience'),
    freshWindow: 1.15 + 0.35 * lvl('fresh'),
    freshBonus: 2 + lvl('fresh'),
  };
}

export function upgradeCost(def, currentLevel) {
  if (currentLevel >= def.costs.length) return null;
  return def.costs[currentLevel];
}

export const DEFAULT_STATS = {
  coinMult: 1, speedMult: 1, cookMult: 1, warmMult: 1, capacity: 2, maxHearts: 3,
  tipMult: 1, patienceMult: 1, freshWindow: 1.15, freshBonus: 2,
};
