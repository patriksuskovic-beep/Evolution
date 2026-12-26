// ---------------------------------------------------------------------------
// TIDEBORN — living ecosystem simulation
// Tracks producer pools, species populations, a food web, biome health and
// dynamic events. Creature AI in main.js reads PREDATOR_PREY / PREY_PREDATORS
// and reports kills back here so what you see in the water matches the model.
// ---------------------------------------------------------------------------
import { SPECIES, ECOSYSTEM, RESOURCES, ECO_EVENTS, ZONES } from './data.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rand = (a, b) => a + Math.random() * (b - a);

/** predator id -> prey species ids it actively hunts in the water. */
export const PREDATOR_PREY = {};
/** prey id -> predator ids that hunt it. */
export const PREY_PREDATORS = {};

for (const [pred, cfg] of Object.entries(ECOSYSTEM)) {
  for (const [target, weight] of Object.entries(cfg.diet)) {
    if (!SPECIES[target] || weight <= 0) continue;
    (PREDATOR_PREY[pred] || (PREDATOR_PREY[pred] = [])).push(target);
    (PREY_PREDATORS[target] || (PREY_PREDATORS[target] = [])).push(pred);
  }
}

export const ECO_ZONES = ZONES;
export const ECO_RESOURCE_KEYS = Object.keys(RESOURCES);

const STATUS_TABLE = [
  { min: 1.12, key: 'thriving', label: 'THRIVING' },
  { min: 0.85, key: 'balanced', label: 'BALANCED' },
  { min: 0.55, key: 'strained', label: 'STRAINED' },
  { min: 0, key: 'scarce', label: 'SCARCE' },
];

export function statusOfStock(stock) {
  return STATUS_TABLE.find((s) => stock >= s.min) || STATUS_TABLE[STATUS_TABLE.length - 1];
}

export function healthStatus(pct) {
  if (pct >= 88) return { key: 'thriving', label: 'THRIVING' };
  if (pct >= 68) return { key: 'balanced', label: 'BALANCED' };
  if (pct >= 50) return { key: 'strained', label: 'STRAINED' };
  return { key: 'fragile', label: 'FRAGILE' };
}

export class Ecosystem {
  constructor() {
    this.onEvent = null;
    this.reset();
  }

  reset() {
    this.time = 0;
    this.resources = {};
    this.stocks = {};
    this._slow = {};
    this.trend = {};
    this.health = {};
    this.zoneSpeciesCount = {};
    this.globalHealth = 100;
    this.event = null;
    this.eventT = 20 + Math.random() * 10;
    this.lastEventId = null;
    this.playerKills = {};
    this.predationKills = {};
    this.totalPlayerKills = 0;
    this.totalPredation = 0;
    this.bossAlive = true;
    this._healthT = 0;
    this.history = [];

    for (const key of ECO_RESOURCE_KEYS) this.resources[key] = 1;
    for (const id of Object.keys(SPECIES)) {
      this.stocks[id] = 1;
      this._slow[id] = 1;
      this.trend[id] = 0;
    }
    this.recalcHealth();
  }

  update(dt, currentZoneId = null) {
    if (dt <= 0) return;
    this.time += dt;
    const ev = this.event;
    const def = ev?.def || null;
    const growthMult = def?.growth || 1;

    // ---- Producer pools (plankton, kelp, algae, vent bacteria) ------------
    // Grazing pressure comes from every living species that eats the resource.
    const grazing = { plankton: 0, kelp: 0, algae: 0, vent: 0, snow: 0 };
    for (const [sid, cfg] of Object.entries(ECOSYSTEM)) {
      const stock = this.stocks[sid] ?? 1;
      for (const [item, weight] of Object.entries(cfg.diet)) {
        if (grazing[item] !== undefined) grazing[item] += weight * stock;
      }
    }
    for (const key of ECO_RESOURCE_KEYS) {
      const eventBonus = def?.resources?.[key] || 0;
      const target = clamp(1.26 - 0.15 * grazing[key] + eventBonus * 0.55, 0.42, 1.52);
      this.resources[key] += (target - this.resources[key]) * Math.min(1, 0.055 * dt);
      this.resources[key] = clamp(this.resources[key], 0.3, 1.6);
    }

    // ---- Predation pressure on each species --------------------------------
    const pressure = {};
    for (const sid of Object.keys(SPECIES)) pressure[sid] = 0;
    for (const [pred, cfg] of Object.entries(ECOSYSTEM)) {
      const pStock = this.stocks[pred] ?? 1;
      for (const [target, weight] of Object.entries(cfg.diet)) {
        if (ECOSYSTEM[target]) pressure[target] += weight * pStock;
      }
    }

    // ---- Species populations ----------------------------------------------
    for (const [sid, cfg] of Object.entries(ECOSYSTEM)) {
      const species = SPECIES[sid];
      if (!species) continue;
      if (species.boss) {
        this.stocks[sid] = this.bossAlive === false ? 0.2 : 1;
        this.trend[sid] = 0;
        continue;
      }
      let food = 0;
      let totalW = 0;
      for (const [item, weight] of Object.entries(cfg.diet)) {
        const val = RESOURCES[item] ? this.resources[item] : this.stocks[item] ?? 1;
        food += val * weight;
        totalW += weight;
      }
      food = totalW > 0 ? food / totalW : 1;

      let target = 0.68 + 0.5 * food - 0.13 * (pressure[sid] || 0);
      if (def?.predatorBoost && species.role === 'predator') target += def.predatorBoost;
      target = clamp(target, 0.3, 1.45);

      const inZone = !def?.zones || def.zones.includes(species.zone);
      const rate = cfg.growth * (inZone ? growthMult : 1);
      const old = this.stocks[sid];
      const next = clamp(old + (target - old) * Math.min(1, rate * dt), 0.12, 1.45);
      this.stocks[sid] = next;

      // Slow EMA gives a readable rising / falling trend without noise.
      const slow = this._slow[sid] ?? old;
      const nextSlow = slow + (next - slow) * Math.min(1, dt * 0.08);
      this._slow[sid] = nextSlow;
      const diff = next - nextSlow;
      this.trend[sid] = diff > 0.008 ? 1 : diff < -0.008 ? -1 : 0;
    }

    // ---- Dynamic events ----------------------------------------------------
    if (this.event) {
      this.event.t -= dt;
      if (this.event.t <= 0) {
        this.history.push({
          id: this.event.def.id,
          name: this.event.def.name,
          endedAt: Math.round(this.time),
        });
        if (this.history.length > 8) this.history.shift();
        this.event = null;
        this.eventT = rand(42, 68);
      }
    } else {
      this.eventT -= dt;
      if (this.eventT <= 0) this.triggerRandomEvent(currentZoneId);
    }

    // ---- Periodic biome health readout -------------------------------------
    this._healthT -= dt;
    if (this._healthT <= 0) {
      this._healthT = 0.4;
      this.recalcHealth();
    }
  }

  recalcHealth() {
    let sum = 0;
    let n = 0;
    for (const zone of ZONES) {
      const ids = Object.values(SPECIES)
        .filter((s) => s.zone === zone.id && !s.boss)
        .map((s) => s.id);
      this.zoneSpeciesCount[zone.id] = ids.length;
      let avg = 1;
      if (ids.length) {
        avg = ids.reduce((acc, id) => acc + (this.stocks[id] ?? 1), 0) / ids.length;
      }
      const pct = Math.round(clamp(avg / 1.3, 0, 1) * 100);
      this.health[zone.id] = pct;
      sum += pct;
      n++;
    }
    this.globalHealth = n ? Math.round(sum / n) : 100;
  }

  biomeHealth(zoneId) {
    return this.health[zoneId] ?? 75;
  }

  biomeStatus(zoneId) {
    return healthStatus(this.biomeHealth(zoneId));
  }

  speciesInZone(zoneId) {
    return Object.values(SPECIES)
      .filter((s) => s.zone === zoneId)
      .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));
  }

  statusOf(id) {
    return statusOfStock(this.stocks[id] ?? 1);
  }

  targetCount(type) {
    const def = SPECIES[type];
    if (!def) return 0;
    if (def.boss) return this.bossAlive === false ? 0 : 1;
    const stock = this.stocks[type] ?? 1;
    return Math.max(1, Math.round(def.count * clamp(stock, 0.25, 1.35)));
  }

  onPlayerKill(type) {
    const cfg = ECOSYSTEM[type];
    if (!cfg) return;
    const def = SPECIES[type];
    this.playerKills[type] = (this.playerKills[type] || 0) + 1;
    this.totalPlayerKills++;
    if (def?.boss) {
      this.bossAlive = false;
      return;
    }
    this.stocks[type] = clamp(this.stocks[type] - cfg.hit, 0.12, 1.45);
  }

  onPredation(predType, preyType) {
    if (ECOSYSTEM[predType]) this.stocks[predType] = clamp(this.stocks[predType] + 0.006, 0.12, 1.45);
    if (ECOSYSTEM[preyType]) this.stocks[preyType] = clamp(this.stocks[preyType] - 0.009, 0.12, 1.45);
    this.predationKills[preyType] = (this.predationKills[preyType] || 0) + 1;
    this.totalPredation++;
  }

  triggerRandomEvent(currentZoneId = null) {
    const pool = ECO_EVENTS.filter((ev) => ev.id !== this.lastEventId);
    const weighted = [];
    for (const ev of pool) {
      const local = !ev.zones || ev.zones.includes(currentZoneId);
      const weight = local ? 3 : 1;
      for (let i = 0; i < weight; i++) weighted.push(ev);
    }
    const def = weighted[Math.floor(Math.random() * weighted.length)];
    if (!def) return null;
    return this.triggerEvent(def);
  }

  triggerEvent(def) {
    if (!def) return null;
    this.lastEventId = def.id;
    this.event = { def, t: def.duration, total: def.duration };
    for (const [key, value] of Object.entries(def.resources || {})) {
      this.resources[key] = clamp((this.resources[key] ?? 1) + value * 0.6, 0.3, 1.6);
    }
    if (def.predatorBoost) {
      for (const [sid, cfg] of Object.entries(ECOSYSTEM)) {
        const species = SPECIES[sid];
        if (!species || species.role !== 'predator') continue;
        this.stocks[sid] = clamp(this.stocks[sid] + def.predatorBoost * 0.7, 0.12, 1.45);
      }
    }
    for (const [type, bonus] of Object.entries(def.spawn || {})) {
      if (this.stocks[type] !== undefined) this.stocks[type] = clamp(this.stocks[type] + bonus * 0.045, 0.12, 1.45);
    }
    if (this.onEvent) this.onEvent(def);
    return def;
  }

  /** Short readout for the HUD card. */
  summaryFor(zoneId) {
    const status = this.biomeStatus(zoneId);
    const species = this.speciesInZone(zoneId);
    const prey = species.filter((s) => s.role === 'prey' || s.role === 'drift').length;
    const predators = species.filter((s) => s.role === 'predator' || s.role === 'boss').length;
    return {
      health: this.biomeHealth(zoneId),
      status,
      species: species.length,
      prey,
      predators,
    };
  }
}
