// Game simulation for CLUCK & DASH — an endless-until-you-escape sunset farm chase.

import { clamp, hash } from './art/util.js';
import { OBSTACLE_TYPES } from './art/items.js';

export const GOAL_METERS = 1500;
export const REF_PER_M = 20;

const BASE_SPEED = 350;
const MAX_EXTRA_SPEED = 270;
const GRAVITY = 2600;
const JUMP_V = 985;
const AIR_JUMP_V = 880;
const JUMP_BUFFER = 0.14;
const COYOTE = 0.09;

const MAX_LIVES = 3;
const MAX_CHARGES = 3;
const RECHARGE = 4.1;
const DASH_TIME = 0.55;
const DASH_GAP_BOOST = 0.16;
const GAP_START = 0.74;

const OBSTACLE_BAG = ['hay', 'fence', 'crate', 'churn', 'barrel', 'fence', 'hay', 'barrel'];
const OBSTACLE_DEBRIS = {
  hay: ['#f6c15b', '#e7a03c', '#c77c2d', '#ffe6a1'],
  fence: ['#f8d6a2', '#e8b477', '#d94b38', '#fff1d4'],
  crate: ['#efb679', '#cc8850', '#d9432f', '#fff3df'],
  churn: ['#eef3f8', '#b3bfce', '#d9432f', '#8d9aab'],
  barrel: ['#d18a54', '#8f4a2e', '#d7dee7', '#d9432f'],
};

const MILESTONES = {
  250: 'WARMING UP!',
  500: 'ONE-THIRD THERE!',
  750: 'HALFWAY HERO!',
  1000: 'HOME STRETCH!',
  1250: 'ALMOST FREE!',
};

const CONFETTI_COLORS = ['#ffd15a', '#ff8a4c', '#ff5a6e', '#8ce9dc', '#fff4d6', '#f78fb3', '#9be36d'];

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export class Engine {
  constructor(hooks = {}) {
    this.hooks = hooks;
    this.view = {
      w: 1280,
      h: 800,
      u: 1,
      horizonY: 544,
      gameFootY: 650,
      titleFootY: 684,
      playerX: 538,
      compact: false,
    };
    this.state = 'title';
    this.animTime = 0;
    this.best = 0;
    this.titleDustT = 0.12;
    this.resetRunState();
  }

  // -------------------------------------------------------------------------
  // Setup helpers
  // -------------------------------------------------------------------------

  setViewport(view) {
    this.view = view;
  }

  spawnAheadRef() {
    const { w, playerX, u } = this.view;
    return Math.max(320, (w - playerX) / u + 130);
  }

  behindRef() {
    return this.view.playerX / this.view.u + 190;
  }

  getTitlePoses() {
    const { w, h, u, titleFootY, compact } = this.view;
    const scale = u * (compact ? 0.52 : 0.86);
    return {
      chefX: w * (compact ? 0.085 : 0.12),
      chickenX: w * (compact ? 0.27 : 0.32),
      footY: titleFootY,
      scale,
      compact,
    };
  }

  resetRunState() {
    const ahead = this.spawnAheadRef();
    this.travel = 0;
    this.speedRef = BASE_SPEED;
    this.distanceM = 0;
    this.bonusScore = 0;
    this.cornCount = 0;

    this.gap = GAP_START;
    this.lives = MAX_LIVES;
    this.charges = MAX_CHARGES;
    this.recharge = 0;
    this.shield = false;

    this.jumpY = 0;
    this.vy = 0;
    this.grounded = true;
    this.jumps = 0;
    this.jumpBuffer = 0;
    this.coyote = 0;

    this.dashTimer = 0;
    this.dashFxT = 0;
    this.invuln = 1.1;
    this.stumble = 0;
    this.runPhase = 0;

    this.goalReached = false;
    this.winTime = 0;
    this.caughtTime = 0;
    this.shake = 0;
    this.flash = 0;

    this.nextObstacleAt = ahead + 560;
    this.nextEggAt = Math.max(2500, ahead + 1400);
    this.nextFeatherAt = Math.max(5600, ahead + 3000);
    this.nextMilestone = 250;
    this.nextEndlessMilestone = 2000;
    this.obstacleCount = 0;
    this.lastObstacleType = '';
    this.confettiTimer = 0;
    this.newBest = false;

    this.entities = [];
    this.particles = [];
    this.popups = [];
  }

  getScore() {
    return Math.floor(this.distanceM * 10) + Math.floor(this.bonusScore);
  }

  getPhase() {
    if (this.state === 'title') return 0;
    if (this.state === 'win' || this.state === 'victory') return 1;
    if (this.goalReached) return 1;
    return clamp((this.distanceM - 450) / 1050, 0, 1) * 0.92;
  }

  setState(next) {
    if (this.state === next) return;
    const prev = this.state;
    this.state = next;
    this.hooks.onState?.(next, prev);
  }

  recordBest() {
    const score = this.getScore();
    if (score > this.best) this.best = score;
    this.hooks.onBest?.(this.best);
  }

  // -------------------------------------------------------------------------
  // Public controls
  // -------------------------------------------------------------------------

  startRun() {
    this.resetRunState();
    this.setState('playing');
  }

  restart() {
    this.resetRunState();
    this.setState('playing');
  }

  toTitle() {
    this.recordBest();
    this.entities = [];
    this.particles = [];
    this.popups = [];
    this.titleDustT = 0.12;
    this.setState('title');
  }

  pause() {
    if (this.state !== 'playing') return;
    this.setState('paused');
  }

  resume() {
    if (this.state !== 'paused') return;
    this.setState('playing');
  }

  pressJump() {
    if (this.state !== 'playing') return;
    this.jumpBuffer = JUMP_BUFFER;
    this.tryJump();
  }

  tryJump() {
    if (this.state !== 'playing') return false;
    const { playerX, gameFootY, u } = this.view;

    if (this.grounded || this.coyote > 0) {
      this.grounded = false;
      this.coyote = 0;
      this.jumpY = Math.max(0.01, this.jumpY);
      this.vy = JUMP_V;
      this.jumps = 1;
      this.jumpBuffer = 0;
      this.stumble = Math.min(this.stumble, 0.14);
      const gy = gameFootY - this.jumpY * u;
      this.burstDust(playerX - 8 * u, gy, 6, -1);
      this.hooks.onSfx?.('jump');
      return true;
    }

    if (this.jumps < 2) {
      this.jumps = 2;
      this.vy = AIR_JUMP_V;
      this.jumpBuffer = 0;
      const gy = gameFootY - this.jumpY * u;
      this.spawnRing(playerX, gy, '#ffe7a3');
      this.spawnFeathers(playerX, gy, 4, ['#fff6dc', '#ffd15a', '#ffedc4']);
      this.hooks.onSfx?.('doubleJump');
      return true;
    }
    return false;
  }

  pressDash() {
    if (this.state !== 'playing') return;
    if (this.charges <= 0) {
      this.hooks.onSfx?.('click');
      this.addPopup('NO DASH!', this.view.playerX, this.view.gameFootY - 170 * this.view.u, '#ffb7a8', 22, { life: 0.55 });
      return;
    }
    this.charges--;
    this.dashTimer = DASH_TIME;
    this.dashFxT = 0;
    this.gap = Math.min(1, this.gap + DASH_GAP_BOOST);
    this.stumble = 0;
    this.invuln = Math.max(this.invuln, DASH_TIME + 0.08);
    this.shake = Math.max(this.shake, 0.25);
    const { playerX, gameFootY, u } = this.view;
    const feet = gameFootY - this.jumpY * u;
    this.spawnRing(playerX - 12 * u, feet - 55 * u, '#ffe7a3');
    this.spawnFeathers(playerX - 22 * u, feet - 70 * u, 5, ['#fff6dc', '#ffe6a4']);
    this.burstDust(playerX - 30 * u, feet, 7, -1);
    this.hooks.onSfx?.('dash');
  }

  continueEndless() {
    if (this.state !== 'victory') return;
    this.goalReached = true;
    this.gap = Math.max(this.gap, 0.68);
    this.lives = Math.max(this.lives, 2);
    this.charges = MAX_CHARGES;
    this.recharge = 0;
    this.shield = true;
    this.invuln = 1.9;
    this.dashTimer = 0;
    this.stumble = 0;
    this.jumpY = 0;
    this.vy = 0;
    this.grounded = true;
    this.jumps = 0;
    this.winTime = 0;
    this.caughtTime = 0;
    this.entities = [];
    this.nextObstacleAt = this.travel + this.spawnAheadRef() + 460;
    this.nextEggAt = this.travel + 2600;
    this.nextFeatherAt = this.travel + 5200;
    this.nextEndlessMilestone = Math.ceil((this.distanceM + 1) / 500) * 500;
    this.setState('playing');
    this.hooks.onAnnounce?.('ENDLESS VICTORY LAP!', 'He is still eating dust.');
  }

  // -------------------------------------------------------------------------
  // Frame update
  // -------------------------------------------------------------------------

  update(dt) {
    if (this.state === 'paused') return;
    this.animTime += dt;

    if (this.state === 'title') {
      this.updateTitle(dt);
      return;
    }

    if (this.state === 'playing') {
      const wasDashing = this.dashTimer > 0;
      this.updatePlaying(dt);
      if (this.state === 'playing' || this.state === 'caught') {
        const speedPx =
          this.state === 'caught' ? 0 : (this.speedRef * (this.dashTimer > 0 ? 1.17 : 1) * (this.stumble > 0 ? 0.8 : 1)) * this.view.u;
        this.updateParticles(dt, speedPx);
        this.updatePopups(dt, speedPx);
      }
      void wasDashing;
      return;
    }

    if (this.state === 'caught' || this.state === 'win') {
      this.updateTransition(dt);
      this.updateParticles(dt, 0);
      this.updatePopups(dt, 0);
      return;
    }

    // dead / victory — let confetti and popups finish animating behind the modal
    if (this.state === 'victory') {
      this.emitEndlessConfetti(dt);
    }
    this.updateParticles(dt, 0);
    this.updatePopups(dt, 0);
  }

  updateTitle(dt) {
    this.titleDustT -= dt;
    if (this.titleDustT <= 0) {
      this.titleDustT = 0.17;
      const poses = this.getTitlePoses();
      const s = poses.scale;
      const fy = poses.footY;
      this.addParticle({
        x: poses.chefX - 30 * s + rand(-6, 8) * s,
        y: fy - 3 * s,
        vx: rand(-55, -22) * s,
        vy: rand(-36, -12) * s,
        gravity: -10,
        life: rand(0.4, 0.65),
        size: rand(5, 9) * s,
        color: '#f5d5a3',
        shape: 'dust',
        scroll: 0,
        alpha: 0.7,
      });
      this.addParticle({
        x: poses.chickenX - 8 * s + rand(-5, 6) * s,
        y: fy - 3 * s,
        vx: rand(-45, -16) * s,
        vy: rand(-30, -10) * s,
        gravity: -10,
        life: rand(0.35, 0.55),
        size: rand(4, 7) * s,
        color: '#f7dcb0',
        shape: 'dust',
        scroll: 0,
        alpha: 0.62,
      });
    }
    this.updateParticles(dt, 0);
    this.updatePopups(dt, 0);
  }

  updatePlaying(dt) {
    const v = this.view;
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 3.1);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 4.6);
    if (this.invuln > 0) this.invuln = Math.max(0, this.invuln - dt);
    if (this.stumble > 0) this.stumble = Math.max(0, this.stumble - dt);
    if (this.jumpBuffer > 0) this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.coyote > 0) this.coyote = Math.max(0, this.coyote - dt);

    // Dash recharges
    if (this.charges < MAX_CHARGES) {
      this.recharge += dt;
      if (this.recharge >= RECHARGE) {
        this.recharge -= RECHARGE;
        this.charges++;
        if (this.charges >= MAX_CHARGES) this.recharge = 0;
        this.hooks.onSfx?.('charge');
        this.addPopup(
          '+1 DASH',
          v.playerX + 8 * v.u,
          v.gameFootY - (this.jumpY + 190) * v.u,
          '#95efe2',
          22,
          { life: 0.8 },
        );
      }
    }

    // Vertical motion
    if (!this.grounded) {
      this.vy -= GRAVITY * dt;
      this.jumpY += this.vy * dt;
      if (this.jumpY <= 0) {
        this.jumpY = 0;
        this.vy = 0;
        this.grounded = true;
        this.jumps = 0;
        this.coyote = COYOTE;
        this.burstDust(v.playerX - 6 * v.u, v.gameFootY, 5, -1);
        if (this.jumpBuffer > 0) this.tryJump();
      }
    }

    // Dash timer + trailing sparkle
    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - dt);
      this.dashFxT -= dt;
      if (this.dashFxT <= 0) {
        this.dashFxT = 0.045;
        const fy = v.gameFootY - this.jumpY * v.u;
        this.addParticle({
          x: v.playerX - rand(18, 50) * v.u,
          y: fy - rand(20, 110) * v.u,
          vx: rand(-110, -40) * v.u,
          vy: rand(-25, 25) * v.u,
          gravity: 0,
          life: rand(0.2, 0.36),
          size: rand(3, 6) * v.u,
          color: pick(['#ffe7a3', '#fff6dc', '#ffd15a']),
          shape: 'streak',
          rot: rand(-0.12, 0.12),
          scroll: 0.85,
          alpha: 0.8,
        });
      }
    }

    // Speed and distance
    this.speedRef = BASE_SPEED + Math.min(MAX_EXTRA_SPEED, this.distanceM * 0.18);
    const speedMult = (this.dashTimer > 0 ? 1.17 : 1) * (this.stumble > 0 ? 0.8 : 1);
    const stepRef = this.speedRef * speedMult * dt;
    this.travel += stepRef;
    this.distanceM = this.travel / REF_PER_M;
    this.runPhase += dt * (this.speedRef / 33 + (this.dashTimer > 0 ? 7 : 0));

    // The Colonel steadily closes in
    let pressure = 0.0052 + 0.0072 * Math.min(1, this.distanceM / GOAL_METERS);
    if (this.goalReached) pressure += 0.0032;
    this.gap = Math.max(0, this.gap - pressure * dt);

    // Spawn & collide
    this.updateSpawning();
    this.updateEntities();

    if (this.state !== 'playing') return;

    // Milestones, victory, and the catch condition
    if (!this.goalReached) {
      while (this.distanceM >= this.nextMilestone && this.nextMilestone < GOAL_METERS) {
        this.hooks.onAnnounce?.(MILESTONES[this.nextMilestone] || 'KEEP RUNNING!', `${this.nextMilestone} m down`);
        this.hooks.onSfx?.('milestone');
        this.nextMilestone += 250;
      }
      if (this.distanceM >= GOAL_METERS) {
        this.triggerWin();
        return;
      }
    } else if (this.distanceM >= this.nextEndlessMilestone) {
      this.nextEndlessMilestone += 500;
      this.hooks.onAnnounce?.('ENDLESS LEGEND!', `${Math.floor(this.nextEndlessMilestone - 500)} m and counting`);
      this.hooks.onSfx?.('milestone');
    }

    if (this.lives <= 0 || this.gap <= 0.002) this.triggerCaught();
  }

  updateSpawning() {
    const limit = this.travel + this.spawnAheadRef();

    // Obstacles + corn arcs
    let guard = 0;
    while (this.nextObstacleAt < limit && guard++ < 12) {
      this.spawnObstacle(this.nextObstacleAt);
    }

    // Golden eggs
    guard = 0;
    while (this.nextEggAt < limit && guard++ < 6) {
      let ex = this.nextEggAt;
      for (const e of this.entities) {
        if (e.kind === 'obstacle' && Math.abs(e.x - ex) < 150) ex = e.x + 165;
      }
      this.entities.push({ kind: 'egg', x: ex, y: 158, phase: rand(0, 6), removed: false });
      this.nextEggAt = Math.max(this.nextEggAt, ex) + rand(7600, 9200);
    }

    // Feather shields
    guard = 0;
    while (this.nextFeatherAt < limit && guard++ < 6) {
      let fx = this.nextFeatherAt;
      for (const e of this.entities) {
        if (e.kind === 'obstacle' && Math.abs(e.x - fx) < 160) fx = e.x + 175;
        if (e.kind === 'egg' && Math.abs(e.x - fx) < 140) fx = e.x + 150;
      }
      this.entities.push({ kind: 'feather', x: fx, y: 150, phase: rand(0, 6), removed: false });
      this.nextFeatherAt = Math.max(this.nextFeatherAt, fx) + rand(9000, 11200);
    }
  }

  spawnObstacle(x) {
    let type;
    if (this.obstacleCount === 0) {
      type = 'hay';
    } else {
      let idx = Math.floor(Math.random() * OBSTACLE_BAG.length);
      type = OBSTACLE_BAG[idx];
      if (type === this.lastObstacleType) type = OBSTACLE_BAG[(idx + 1 + Math.floor(Math.random() * 3)) % OBSTACLE_BAG.length];
    }
    this.obstacleCount++;
    this.lastObstacleType = type;
    const cfg = OBSTACLE_TYPES[type];
    this.entities.push({
      kind: 'obstacle',
      type,
      x,
      w: cfg.w,
      h: cfg.h,
      half: cfg.half,
      seed: Math.random(),
      removed: false,
    });

    // Arc of corn over three quarters of obstacles
    if (Math.random() < 0.76) {
      const hs = [cfg.h + 42, cfg.h + 82, cfg.h + 112, cfg.h + 86, cfg.h + 42];
      const xs = [-(cfg.half + 62), -(cfg.half + 12), 0, cfg.half + 12, cfg.half + 62];
      for (let i = 0; i < 5; i++) {
        this.entities.push({ kind: 'corn', x: x + xs[i], y: hs[i], phase: i * 0.7, removed: false });
      }
    }

    // Next obstacle spacing gets tighter as speed rises
    const gapRef = Math.max(455, 610 - this.distanceM * 0.1) + Math.random() * 150;
    const nextX = x + gapRef;

    // Bonus corn row in the gap
    if (Math.random() < 0.56) {
      const mid = x + gapRef * 0.5;
      const n = Math.random() < 0.45 ? 4 : 3;
      const base = rand(112, 172);
      for (let i = 0; i < n; i++) {
        this.entities.push({
          kind: 'corn',
          x: mid + (i - (n - 1) / 2) * 52,
          y: base + Math.sin(((i + 0.5) / n) * Math.PI) * 28,
          phase: i * 0.9 + 1.3,
          removed: false,
        });
      }
    }

    this.nextObstacleAt = nextX;
  }

  updateEntities() {
    const { u } = this.view;
    const magnet = this.dashTimer > 0;
    const playerH = this.jumpY + 74;
    const behind = this.travel - this.behindRef();

    for (const e of this.entities) {
      if (e.removed) continue;

      if (e.kind === 'obstacle') {
        const dx = Math.abs(e.x - this.travel);
        if (dx < e.half * 0.86 + 25 && this.jumpY < e.h - 14) {
          this.handleObstacleHit(e);
          if (this.state !== 'playing') return;
        }
        if (e.x < behind) e.removed = true;
        continue;
      }

      const dx = Math.abs(e.x - this.travel);
      if (e.kind === 'corn') {
        const rx = magnet ? 96 : 66;
        const ry = magnet ? 112 : 80;
        if (dx < rx && Math.abs(e.y - playerH) < ry) this.collectCorn(e);
      } else if (e.kind === 'egg') {
        if (dx < (magnet ? 96 : 74) && Math.abs(e.y - playerH) < (magnet ? 118 : 100)) this.collectEgg(e);
      } else if (e.kind === 'feather') {
        if (dx < (magnet ? 96 : 74) && Math.abs(e.y - playerH) < (magnet ? 118 : 100)) this.collectFeather(e);
      }
      if (e.x < behind) e.removed = true;
    }
    if (this.entities.length > 80) this.entities = this.entities.filter((e) => !e.removed);
    void u;
  }

  entityScreenX(e) {
    return this.view.playerX + (e.x - this.travel) * this.view.u;
  }

  entityScreenY(e) {
    return this.view.gameFootY - e.y * this.view.u;
  }

  // -------------------------------------------------------------------------
  // Collectibles & damage
  // -------------------------------------------------------------------------

  collectCorn(e) {
    e.removed = true;
    const sx = this.entityScreenX(e);
    const sy = this.entityScreenY(e);
    this.cornCount++;
    this.bonusScore += 50;
    this.gap = Math.min(1, this.gap + 0.0025);
    if (this.charges < MAX_CHARGES) this.recharge = Math.min(RECHARGE, this.recharge + 0.22);
    this.addPopup('+50', sx, sy - 10 * this.view.u, '#ffe276', 24);
    this.burstSparks(sx, sy, 4, '#ffe276');
    this.hooks.onSfx?.('corn');
  }

  collectEgg(e) {
    e.removed = true;
    const sx = this.entityScreenX(e);
    const sy = this.entityScreenY(e);
    this.bonusScore += 500;
    this.gap = Math.min(1, this.gap + 0.27);
    this.shake = Math.max(this.shake, 0.3);
    this.addPopup('+500', sx, sy - 16 * this.view.u, '#ffe276', 31);
    this.addPopup('EGG BOOST!', sx, sy - 52 * this.view.u, '#fff4cf', 23, { life: 1.05 });
    this.spawnRing(sx, sy, '#ffe276');
    this.burstSparks(sx, sy, 10, '#ffe276');
    this.spawnFeathers(sx, sy, 3, ['#ffe276', '#fff4cf']);
    this.hooks.onSfx?.('egg');
  }

  collectFeather(e) {
    e.removed = true;
    const sx = this.entityScreenX(e);
    const sy = this.entityScreenY(e);
    this.shield = true;
    this.bonusScore += 100;
    this.addPopup('+100', sx, sy - 12 * this.view.u, '#95efe2', 24);
    this.addPopup('FEATHER SHIELD!', sx, sy - 48 * this.view.u, '#d9fff7', 23, { life: 1.05 });
    this.spawnRing(sx, sy, '#95efe2');
    this.burstSparks(sx, sy, 8, '#95efe2');
    this.hooks.onSfx?.('feather');
  }

  handleObstacleHit(e) {
    if (e.removed) return;
    if (this.dashTimer > 0) {
      this.smashObstacle(e, true);
      return;
    }
    if (this.invuln > 0) {
      e.removed = true;
      this.burstDebris(this.entityScreenX(e), this.view.gameFootY, e, 5);
      return;
    }
    if (this.shield) {
      this.shield = false;
      this.invuln = 1.25;
      this.gap = Math.max(0, this.gap - 0.025);
      this.shake = Math.max(this.shake, 0.55);
      const sx = this.entityScreenX(e);
      this.smashObstacle(e, false);
      this.spawnFeathers(sx, this.view.gameFootY - 80 * this.view.u, 7, ['#95efe2', '#d9fff7', '#fff4cf']);
      this.spawnRing(this.view.playerX, this.view.gameFootY - 75 * this.view.u, '#95efe2');
      this.addPopup('SHIELD SAVE!', this.view.playerX, this.view.gameFootY - 185 * this.view.u, '#d9fff7', 26, { life: 0.95 });
      this.hooks.onSfx?.('shield');
      return;
    }
    this.takeHit(e);
  }

  smashObstacle(e, byDash) {
    if (e.removed) return;
    e.removed = true;
    const sx = this.entityScreenX(e);
    this.burstDebris(sx, this.view.gameFootY, e, 12);
    this.shake = Math.max(this.shake, byDash ? 0.45 : 0.25);
    this.hooks.onSfx?.('smash');
    if (byDash) {
      this.bonusScore += 25;
      this.gap = Math.min(1, this.gap + 0.02);
      this.addPopup('+25 SMASH!', sx, this.view.gameFootY - (e.h + 34) * this.view.u, '#ffd15a', 24, { life: 0.8 });
      this.burstSparks(sx, this.view.gameFootY - e.h * 0.6 * this.view.u, 5, '#ffe276');
    }
  }

  takeHit(e) {
    e.removed = true;
    const sx = this.entityScreenX(e);
    this.lives--;
    this.invuln = 1.55;
    this.stumble = 0.86;
    this.dashTimer = 0;
    this.gap = Math.max(0, this.gap - 0.25);
    this.shake = 1;
    this.flash = 1;
    this.burstDebris(sx, this.view.gameFootY, e, 10);
    this.spawnFeathers(this.view.playerX - 20 * this.view.u, this.view.gameFootY - 70 * this.view.u, 6, ['#fff6dc', '#ffd15a', '#f3b35b']);
    this.addPopup('OUCH!', this.view.playerX, this.view.gameFootY - 185 * this.view.u, '#ff9a82', 32, { life: 1 });
    this.hooks.onSfx?.('hurt');
    if (this.lives <= 0 || this.gap <= 0.002) this.triggerCaught();
  }

  // -------------------------------------------------------------------------
  // Run endings
  // -------------------------------------------------------------------------

  triggerCaught() {
    if (this.state !== 'playing') return;
    this.gap = 0;
    this.lives = Math.max(0, this.lives);
    this.caughtTime = 0;
    this.dashTimer = 0;
    this.stumble = 0;
    this.jumpY = 0;
    this.vy = 0;
    this.grounded = true;
    this.shake = 0.8;
    this.flash = 0.7;
    this.hooks.onSfx?.('caught');
    this.setState('caught');
  }

  triggerWin() {
    if (this.state !== 'playing') return;
    this.goalReached = true;
    this.winTime = 0;
    this.dashTimer = 0;
    this.stumble = 0;
    this.jumpY = 0;
    this.vy = 0;
    this.grounded = true;
    this.invuln = 3;
    this.gap = Math.min(1, this.gap + 0.2);
    this.bonusScore += 1000;
    this.confettiTimer = 0;
    const v = this.view;
    this.addPopup('+1,000 FREEDOM BONUS!', v.playerX, v.gameFootY - 205 * v.u, '#ffe276', 30, { life: 1.45, rise: 36 });
    this.burstSparks(v.playerX, v.gameFootY - 110 * v.u, 14, '#ffe276');
    this.spawnRing(v.playerX, v.gameFootY - 75 * v.u, '#ffe276');
    this.hooks.onSfx?.('win');
    this.setState('win');
  }

  updateTransition(dt) {
    if (this.shake > 0) this.shake = Math.max(0, this.shake - dt * 3);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 4);

    if (this.state === 'caught') {
      this.caughtTime += dt;
      if (this.caughtTime >= 0.9) this.finishRun(false);
    } else if (this.state === 'win') {
      this.winTime += dt;
      this.confettiTimer -= dt;
      while (this.confettiTimer <= 0) {
        this.confettiTimer += 0.055;
        this.spawnConfettiBurst(rand(0, this.view.w), -18, 1);
      }
      if (this.winTime >= 1.18) this.finishRun(true);
    }
  }

  finishRun(won) {
    const score = this.getScore();
    this.newBest = score > this.best;
    if (score > this.best) this.best = score;
    this.hooks.onBest?.(this.best);
    const next = won ? 'victory' : 'dead';
    this.setState(next);
    this.hooks.onEnd?.({
      won,
      score,
      distanceM: this.distanceM,
      corn: this.cornCount,
      best: this.best,
      newBest: this.newBest,
      goalReached: this.goalReached,
    });
  }

  emitEndlessConfetti(dt) {
    this.confettiTimer -= dt;
    let guard = 0;
    while (this.confettiTimer <= 0 && guard++ < 4) {
      this.confettiTimer += 0.12;
      this.spawnConfettiBurst(rand(0, this.view.w), -18, 1);
    }
  }

  // -------------------------------------------------------------------------
  // Particles, popups and bursts
  // -------------------------------------------------------------------------

  addParticle(p) {
    const maxLife = p.life;
    this.particles.push({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      gravity: 0,
      size: 6,
      color: '#ffffff',
      shape: 'dust',
      rot: 0,
      vr: 0,
      scroll: 0.6,
      alpha: 1,
      sway: 0,
      age: 0,
      ...p,
      maxLife,
    });
    if (this.particles.length > 420) this.particles.splice(0, this.particles.length - 420);
  }

  addPopup(text, x, y, color = '#ffe276', size = 24, opts = {}) {
    const u = this.view.u;
    const life = opts.life ?? 0.95;
    this.popups.push({
      text,
      x,
      y,
      color,
      size: Math.max(18, size * u),
      life,
      maxLife: life,
      vy: -(opts.rise ?? 58) * u,
      scroll: opts.scroll ?? 0.55,
    });
    if (this.popups.length > 24) this.popups.shift();
  }

  burstDust(x, y, count = 5, dir = -1) {
    const u = this.view.u;
    for (let i = 0; i < count; i++) {
      this.addParticle({
        x: x + rand(-14, 14) * u,
        y: y - rand(0, 8) * u,
        vx: dir * rand(16, 70) * u + rand(-14, 14) * u,
        vy: rand(-58, -16) * u,
        gravity: -18,
        life: rand(0.34, 0.6),
        size: rand(5, 11) * u,
        color: pick(['#f6d8a8', '#f0c994', '#ffe4b9']),
        shape: 'dust',
        scroll: 0.7,
        alpha: 0.72,
      });
    }
  }

  burstSparks(x, y, count, color) {
    const u = this.view.u;
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(60, 190) * u;
      this.addParticle({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 25 * u,
        gravity: 190,
        life: rand(0.28, 0.5),
        size: rand(6, 12) * u,
        color,
        shape: 'spark',
        rot: rand(0, 3),
        vr: rand(-6, 6),
        scroll: 0.5,
        alpha: 1,
      });
    }
  }

  spawnFeathers(x, y, count, colors) {
    const u = this.view.u;
    for (let i = 0; i < count; i++) {
      this.addParticle({
        x: x + rand(-18, 18) * u,
        y: y + rand(-22, 16) * u,
        vx: rand(-95, 60) * u,
        vy: rand(-140, -20) * u,
        gravity: 330,
        life: rand(0.55, 1.05),
        size: rand(10, 17) * u,
        color: pick(colors),
        shape: 'feather',
        rot: rand(0, Math.PI * 2),
        vr: rand(-5, 5),
        scroll: 0.55,
        alpha: 0.95,
        sway: rand(30, 70) * u,
      });
    }
  }

  burstDebris(x, y, obstacle, count = 10) {
    const u = this.view.u;
    const colors = OBSTACLE_DEBRIS[obstacle.type] || ['#f6c15b', '#e7a03c'];
    for (let i = 0; i < count; i++) {
      this.addParticle({
        x: x + rand(-obstacle.half, obstacle.half) * 0.8 * u,
        y: y - rand(6, obstacle.h * 0.85) * u,
        vx: rand(-190, 150) * u,
        vy: rand(-330, -90) * u,
        gravity: 920,
        life: rand(0.5, 0.92),
        size: rand(7, 15) * u,
        color: pick(colors),
        shape: 'rect',
        rot: rand(0, Math.PI * 2),
        vr: rand(-9, 9),
        scroll: 0.72,
        alpha: 1,
      });
    }
    this.burstDust(x, y, 5, 0);
  }

  spawnRing(x, y, color) {
    const u = this.view.u;
    this.addParticle({
      x,
      y,
      life: 0.36,
      size: 16 * u,
      color,
      shape: 'ring',
      scroll: 0.5,
      alpha: 0.9,
      grow: 240 * u,
    });
  }

  spawnConfettiBurst(x, y, count = 1) {
    const u = this.view.u;
    const w = this.view.w;
    for (let i = 0; i < count; i++) {
      this.addParticle({
        x: clamp(x + rand(-w * 0.08, w * 0.08), 0, w),
        y,
        vx: rand(-70, 70) * u,
        vy: rand(40, 150) * u,
        gravity: 230,
        life: rand(2.2, 3.4),
        size: rand(8, 15) * u,
        color: pick(CONFETTI_COLORS),
        shape: 'confetti',
        rot: rand(0, Math.PI * 2),
        vr: rand(-8, 8),
        scroll: 0.04,
        alpha: 1,
        sway: rand(40, 110) * u,
      });
    }
  }

  updateParticles(dt, speedPx) {
    const list = this.particles;
    let write = 0;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      p.age += dt;
      if (p.shape === 'ring') {
        p.size += (p.grow || 200) * dt;
      } else {
        const swayX = p.sway ? Math.cos(p.age * 5 + p.rot) * p.sway * dt * 2.2 : 0;
        p.x += (p.vx - speedPx * p.scroll) * dt + swayX;
        p.y += p.vy * dt;
        p.vy += p.gravity * dt;
        p.rot += p.vr * dt;
        if (p.shape === 'confetti') p.x += Math.sin(p.age * 4 + p.size) * 16 * dt;
      }
      if (p.x < -160 || p.x > this.view.w + 160 || p.y > this.view.h + 160) continue;
      list[write++] = p;
    }
    list.length = write;
  }

  updatePopups(dt, speedPx) {
    const list = this.popups;
    let write = 0;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      p.y += p.vy * dt;
      p.x -= speedPx * p.scroll * dt;
      p.vy *= 1 - 1.4 * dt;
      list[write++] = p;
    }
    list.length = write;
  }

  // -------------------------------------------------------------------------
  // Debug / test snapshot
  // -------------------------------------------------------------------------

  getSnapshot() {
    return {
      state: this.state,
      score: this.getScore(),
      distanceM: this.distanceM,
      gap: this.gap,
      lives: this.lives,
      charges: this.charges,
      recharge: this.recharge,
      shield: this.shield,
      jumpY: this.jumpY,
      grounded: this.grounded,
      dashTimer: this.dashTimer,
      stumble: this.stumble,
      goalReached: this.goalReached,
      entities: this.entities.length,
      best: this.best,
      view: this.view,
    };
  }
}

export { MAX_LIVES, MAX_CHARGES, RECHARGE, GAP_START, hash };
