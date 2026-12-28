// CLUCK & DASH — entry point: canvas rendering, DOM HUD, input and audio glue.

import '@fontsource/lilita-one/latin-400.css';
import '@fontsource-variable/baloo-2';
import './style.css';

import { drawBackdrop, drawForeground } from './art/environment.js';
import { drawChicken, drawChef } from './art/characters.js';
import { drawObstacle, drawCorn, drawGoldenEgg, drawFeather } from './art/items.js';
import { OUTLINE, clamp, hash, roundedRect } from './art/util.js';
import { Engine, GOAL_METERS, MAX_CHARGES, MAX_LIVES, RECHARGE } from './engine.js';
import { GameAudio } from './audio.js';

// ---------------------------------------------------------------------------
// Storage helpers
// ---------------------------------------------------------------------------

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(`cluckdash.${key}`);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`cluckdash.${key}`, JSON.stringify(value));
    } catch {
      /* private mode / storage blocked */
    }
  },
};

const $ = (id) => document.getElementById(id);
const el = {
  app: $('app'),
  canvas: $('game-canvas'),
  hud: $('hud'),
  title: $('title-screen'),
  titleLogoBtn: $('title-logo-button'),
  titleSoundBtn: $('title-sound-button'),
  startBtn: $('start-button'),
  howBtn: $('how-button'),
  bestScore: $('best-score'),
  how: $('how-overlay'),
  howClose: $('how-close'),
  howPlay: $('how-play'),
  pause: $('pause-overlay'),
  pauseBtn: $('pause-button'),
  resumeBtn: $('resume-button'),
  restartBtn: $('restart-button'),
  quitBtn: $('quit-button'),
  end: $('end-overlay'),
  endShell: $('end-shell'),
  score: $('score-value'),
  chase: $('chase'),
  chaseFill: $('chase-fill'),
  chaseStatus: $('chase-status'),
  freedomLabel: $('freedom-label'),
  freedomFill: $('freedom-fill'),
  freedomText: $('freedom-text'),
  lives: $('lives'),
  dashPips: $('dash-pips'),
  shieldChip: $('shield-chip'),
  dashCard: document.querySelector('.dash-card'),
  announce: $('announce'),
  touchJump: $('touch-jump'),
  touchDash: $('touch-dash'),
  hudSoundBtn: document.querySelector('#hud .sound-button'),
};
const ctx = el.canvas.getContext('2d', { alpha: false });
const soundButtons = [...document.querySelectorAll('.sound-button')];

const formatScore = (n) => {
  const raw = String(Math.max(0, Math.floor(n))).padStart(6, '0');
  return raw.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---------------------------------------------------------------------------
// Persistent prefs + audio
// ---------------------------------------------------------------------------

let best = Number(store.get('best', 0)) || 0;
let muted = Boolean(store.get('muted', false));
if (best < 0) best = 0;
const audio = new GameAudio(muted);

function syncSoundButtons() {
  document.body.classList.toggle('muted', muted);
  soundButtons.forEach((b) => {
    b.setAttribute('aria-pressed', String(!muted));
    b.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    b.title = muted ? 'Sound off' : 'Sound on';
  });
}

function toggleSound() {
  muted = !muted;
  audio.unlock();
  audio.setMuted(muted);
  store.set('muted', muted);
  syncSoundButtons();
  if (!muted) audio.sfx('click');
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

let view = computeView();
let dpr = 1;

function computeView() {
  const w = Math.max(320, el.app.clientWidth || window.innerWidth);
  const h = Math.max(360, el.app.clientHeight || window.innerHeight);
  const compact = h < 560 || w / h > 2.05;
  const u = clamp(Math.min(w / 820, h / 760), 0.6, 1.18);
  const horizonY = h * (compact ? 0.6 : 0.68);
  const gameFootY = h * (compact ? 0.81 : 0.805);
  const titleFootY = h * (compact ? 0.85 : 0.855);
  const playerX = w * (w < 700 ? 0.43 : 0.42);
  return { w, h, u, horizonY, gameFootY, titleFootY, playerX, compact };
}

// ---------------------------------------------------------------------------
// Engine hooks
// ---------------------------------------------------------------------------

const engine = new Engine({
  onSfx: (name) => audio.sfx(name),
  onHud: () => {},
  onAnnounce: (title, sub) => showAnnounce(title, sub),
  onState: (next, prev) => handleState(next, prev),
  onBest: (value) => {
    best = value;
    store.set('best', best);
    updateBestDisplay();
  },
  onEnd: (result) => showEnd(result),
});

function resizeCanvas() {
  view = computeView();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  el.canvas.width = Math.round(view.w * dpr);
  el.canvas.height = Math.round(view.h * dpr);
  engine.setViewport(view);
}

resizeCanvas();

// ---------------------------------------------------------------------------
// HUD building + updates
// ---------------------------------------------------------------------------

const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.6s-7.6-4.5-7.6-10A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.6 2.8c0 5.5-7.6 10-7.6 10z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const BOLT_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 2 4.8 13.2h5.7L9.1 22l8.8-11.7h-5.8z" fill="currentColor"/></svg>';

const lifeEls = [];
for (let i = 0; i < MAX_LIVES; i++) {
  const s = document.createElement('span');
  s.className = 'life';
  s.innerHTML = HEART_SVG;
  el.lives.appendChild(s);
  lifeEls.push(s);
}
const pipEls = [];
for (let i = 0; i < MAX_CHARGES; i++) {
  const s = document.createElement('span');
  s.className = 'pip';
  s.innerHTML = `<i class="pip-ring"></i><b class="pip-icon">${BOLT_SVG}</b>`;
  el.dashPips.appendChild(s);
  pipEls.push(s);
}

const hudCache = {
  score: -1,
  dist: -1,
  gap: -1,
  zone: '',
  status: '',
  lives: -1,
  pips: '',
  shield: null,
  goal: null,
};

function syncHud(force = false) {
  const state = engine.state;
  if (state === 'title') return;
  const u = view.u;

  const score = engine.getScore();
  if (force || score !== hudCache.score) {
    hudCache.score = score;
    el.score.textContent = formatScore(score);
  }

  const dist = Math.floor(engine.distanceM);
  if (force || dist !== hudCache.dist) {
    hudCache.dist = dist;
    el.freedomText.textContent = engine.goalReached ? `${dist} m` : `${dist} / ${GOAL_METERS} m`;
    el.freedomLabel.textContent = engine.goalReached ? 'FREEDOM LAP' : 'ROAD TO FREEDOM';
  }

  if (force || engine.goalReached !== hudCache.goal) {
    hudCache.goal = engine.goalReached;
    el.chase.classList.toggle('freedom', engine.goalReached);
    el.freedomFill.style.width = engine.goalReached ? '100%' : '';
  }
  if (!engine.goalReached) {
    const fp = clamp(engine.distanceM / GOAL_METERS, 0, 1) * 100;
    el.freedomFill.style.width = `${fp.toFixed(1)}%`;
  }

  const gapPct = clamp(engine.gap, 0, 1) * 100;
  if (force || Math.abs(gapPct - hudCache.gap) > 0.08) {
    hudCache.gap = gapPct;
    el.chaseFill.style.width = `${gapPct.toFixed(1)}%`;
  }

  let zone = 'safe';
  let status = 'SAFE';
  if (engine.gap <= 0.22) {
    zone = 'danger';
    status = "HE'S RIGHT THERE!";
  } else if (engine.gap <= 0.42) {
    zone = 'warn';
    status = 'CLOSING IN';
  } else if (engine.gap <= 0.58) {
    zone = 'watch';
    status = 'STAY SHARP';
  }
  if (zone !== hudCache.zone || status !== hudCache.status || force) {
    hudCache.zone = zone;
    hudCache.status = status;
    el.chaseStatus.textContent = status;
    el.chase.classList.toggle('warn', zone === 'warn' || zone === 'watch');
    el.chase.classList.toggle('danger', zone === 'danger');
  }

  if (force || engine.lives !== hudCache.lives) {
    hudCache.lives = engine.lives;
    lifeEls.forEach((life, i) => life.classList.toggle('off', i >= engine.lives));
    el.lives.setAttribute('aria-label', `${engine.lives} of ${MAX_LIVES} lives left`);
  }

  const rechargePct = engine.charges < MAX_CHARGES ? clamp(engine.recharge / RECHARGE, 0, 1) : 0;
  const pipKey = `${engine.charges}:${Math.round(rechargePct * 24)}:${engine.dashTimer > 0 ? 1 : 0}`;
  if (force || pipKey !== hudCache.pips) {
    hudCache.pips = pipKey;
    pipEls.forEach((pip, i) => {
      const ready = i < engine.charges;
      const charging = i === engine.charges && engine.charges < MAX_CHARGES;
      pip.classList.toggle('ready', ready);
      pip.classList.toggle('charging', charging);
      pip.style.setProperty('--fill', charging ? `${(rechargePct * 360).toFixed(0)}deg` : '0deg');
    });
    el.dashCard.classList.toggle('empty', engine.charges === 0);
    el.dashCard.classList.toggle('boosting', engine.dashTimer > 0);
    el.touchDash.classList.toggle('empty', engine.charges === 0);
  }

  const shield = Boolean(engine.shield);
  if (force || shield !== hudCache.shield) {
    hudCache.shield = shield;
    el.shieldChip.classList.toggle('hidden', !shield);
  }
  void u;
}

function updateBestDisplay() {
  el.bestScore.textContent = formatScore(Math.max(best, engine.best || 0));
}

let announceTimer = 0;
function showAnnounce(title, sub = '') {
  if (!title) return;
  el.announce.innerHTML = `<strong>${escapeHtml(title)}</strong>${sub ? `<span>${escapeHtml(sub)}</span>` : ''}`;
  el.announce.classList.remove('show');
  // restart the entrance animation
  void el.announce.offsetWidth;
  el.announce.classList.add('show');
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => el.announce.classList.remove('show'), 2000);
}

// ---------------------------------------------------------------------------
// Overlays / state UI
// ---------------------------------------------------------------------------

const show = (node) => node.classList.remove('hidden');
const hide = (node) => node.classList.add('hidden');
const isShown = (node) => !node.classList.contains('hidden');

function blurFocus() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

function handleState(next, prev) {
  if (next === 'title') {
    hide(el.how);
    hide(el.pause);
    hide(el.end);
    hide(el.hud);
    show(el.title);
    document.body.classList.add('is-title');
    audio.setMode('title');
    updateBestDisplay();
    return;
  }

  hide(el.title);
  document.body.classList.remove('is-title');
  show(el.hud);

  if (next === 'playing') {
    hide(el.how);
    hide(el.pause);
    hide(el.end);
    audio.setMode('playing');
  } else if (next === 'paused') {
    hide(el.how);
    show(el.pause);
    audio.setMode('paused');
  } else if (next === 'caught' || next === 'win') {
    hide(el.pause);
    hide(el.end);
    audio.setMode('ended');
  } else if (next === 'dead' || next === 'victory') {
    hide(el.pause);
    audio.setMode('ended');
  }
  if (prev === 'title') hide(el.how);
  hudCache.score = -1;
  hudCache.dist = -1;
  hudCache.gap = -1;
  hudCache.zone = '';
  hudCache.status = '';
  hudCache.lives = -1;
  hudCache.pips = '';
  hudCache.shield = null;
  hudCache.goal = null;
  syncHud(true);
}

function launchRun() {
  audio.unlock();
  audio.startMusic();
  audio.sfx('click');
  hide(el.how);
  hide(el.end);
  audio.setMode('playing');
  engine.startRun();
  blurFocus();
}

function restartRun() {
  audio.unlock();
  audio.startMusic();
  audio.sfx('click');
  hide(el.pause);
  hide(el.end);
  audio.setMode('playing');
  engine.restart();
  blurFocus();
}

function resumeRun() {
  audio.unlock();
  audio.sfx('click');
  engine.resume();
  blurFocus();
}

function openHow() {
  audio.unlock();
  audio.sfx('how');
  show(el.how);
  blurFocus();
}

function closeHow() {
  hide(el.how);
  audio.sfx('click');
}

function showEnd(result) {
  const won = result.won;
  const newBest = result.newBest;
  const playIcon = '<span class="play-badge small" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5.5v13l11-6.5z" fill="currentColor"/></svg></span>';
  const retryIcon = '<span class="q-badge small" aria-hidden="true">↻</span>';

  el.endShell.innerHTML = `
    <button class="modal-x" id="end-x" type="button" aria-label="Back to title">×</button>
    <div class="eyebrow">${won ? 'FREEDOM ACHIEVED' : 'ORDER UP!'}</div>
    <h2 id="end-title">${won ? 'FREE AT LAST!' : 'CAUGHT!'}</h2>
    <p class="modal-lead">${
      won
        ? 'The Colonel is tasting dust. 1,500 metres of pure poultry power!'
        : 'The Colonel finally caught up. Looks like dinner is back on the menu.'
    }</p>
    ${newBest ? '<div class="new-best">★ NEW BEST SCORE ★</div>' : `<div class="best-note">BEST · ${formatScore(result.best)}</div>`}
    <div class="result-score" aria-label="Final score">${formatScore(result.score)}</div>
    <div class="result-stats">
      <div><span>DISTANCE</span><b>${Math.floor(result.distanceM)} m</b></div>
      <div><span>CORN</span><b>${result.corn}</b></div>
      <div><span>BEST</span><b>${formatScore(result.best)}</b></div>
    </div>
    <div class="modal-actions stack">
      ${
        won
          ? `<button id="end-continue" class="btn btn-primary btn-compact" type="button">${playIcon}<span class="btn-label">Keep Running</span></button>
             <button id="end-retry" class="btn btn-secondary btn-compact" type="button">${retryIcon}<span class="btn-label">Run Again</span></button>`
          : `<button id="end-retry" class="btn btn-primary btn-compact" type="button">${playIcon}<span class="btn-label">Run Again</span></button>
             <button id="end-home" class="btn btn-secondary btn-compact" type="button"><span class="q-badge small" aria-hidden="true">⌂</span><span class="btn-label">Back to Title</span></button>`
      }
    </div>
    <p class="end-hint">${
      won
        ? 'Endless Victory Lap: the farm keeps going, and the Colonel only gets grumpier.'
        : 'Tip: dash through obstacles and grab golden eggs to keep the Colonel far behind.'
    }</p>
  `;
  show(el.end);
  console.log(`[cluckdash] run ended: ${won ? 'freedom' : 'caught'} score=${result.score} distance=${Math.floor(result.distanceM)}m best=${result.best}`);

  $('end-x')?.addEventListener('click', () => {
    audio.sfx('click');
    engine.toTitle();
  });
  $('end-home')?.addEventListener('click', () => {
    audio.sfx('click');
    engine.toTitle();
  });
  $('end-retry')?.addEventListener('click', () => restartRun());
  $('end-continue')?.addEventListener('click', () => {
    audio.unlock();
    audio.sfx('click');
    hide(el.end);
    audio.setMode('playing');
    engine.continueEndless();
    blurFocus();
  });
  blurFocus();
}

// ---------------------------------------------------------------------------
// DOM event wiring
// ---------------------------------------------------------------------------

el.startBtn.addEventListener('click', launchRun);
el.howBtn.addEventListener('click', openHow);
el.titleLogoBtn.addEventListener('click', openHow);
el.howClose.addEventListener('click', closeHow);
el.howPlay.addEventListener('click', launchRun);
el.how.addEventListener('pointerdown', (e) => {
  if (e.target === el.how) closeHow();
});
soundButtons.forEach((b) => b.addEventListener('click', toggleSound));

el.pauseBtn.addEventListener('click', () => {
  if (engine.state === 'playing') {
    audio.sfx('click');
    engine.pause();
  }
});
el.resumeBtn.addEventListener('click', resumeRun);
el.restartBtn.addEventListener('click', restartRun);
el.quitBtn.addEventListener('click', () => {
  audio.sfx('click');
  engine.toTitle();
});

const bindHold = (node, fn) => {
  node.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    node.classList.add('pressed');
    fn();
    try {
      node.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  });
  const release = () => node.classList.remove('pressed');
  node.addEventListener('pointerup', release);
  node.addEventListener('pointercancel', release);
  node.addEventListener('lostpointercapture', release);
};
bindHold(el.touchJump, () => engine.pressJump());
bindHold(el.touchDash, () => engine.pressDash());
el.touchJump.addEventListener('contextmenu', (e) => e.preventDefault());
el.touchDash.addEventListener('contextmenu', (e) => e.preventDefault());

el.canvas.addEventListener('pointerdown', (e) => {
  if (engine.state !== 'playing') return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();
  engine.pressJump();
});

window.addEventListener('keydown', (e) => {
  const code = e.code;
  const key = e.key;
  const targetTag = document.activeElement?.tagName;

  if (isShown(el.how)) {
    if (key === 'Escape') {
      e.preventDefault();
      closeHow();
    }
    return;
  }

  if (engine.state === 'playing') {
    if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW' || code === 'KeyK') {
      e.preventDefault();
      if (!e.repeat) engine.pressJump();
    } else if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'ArrowDown' || code === 'KeyS' || code === 'KeyJ') {
      e.preventDefault();
      if (!e.repeat) engine.pressDash();
    } else if (code === 'KeyP' || key === 'Escape') {
      e.preventDefault();
      if (!e.repeat) engine.pause();
    }
  } else if (engine.state === 'paused') {
    if (code === 'KeyP' || key === 'Escape' || code === 'Enter') {
      e.preventDefault();
      if (!e.repeat) resumeRun();
    }
  } else if (engine.state === 'title') {
    if (key === 'Enter' || code === 'Space') {
      if (targetTag !== 'BUTTON') {
        e.preventDefault();
        if (!e.repeat) launchRun();
      }
    } else if (code === 'KeyH') {
      openHow();
    }
  } else if (engine.state === 'dead' || engine.state === 'victory') {
    if (key === 'Escape') {
      e.preventDefault();
      engine.toTitle();
    } else if (key === 'Enter' && targetTag !== 'BUTTON') {
      e.preventDefault();
      if (!e.repeat) restartRun();
    }
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && engine.state === 'playing') engine.pause();
});
window.addEventListener('blur', () => {
  if (engine.state === 'playing') engine.pause();
});
window.addEventListener('resize', resizeCanvas);
window.addEventListener('orientationchange', () => window.setTimeout(resizeCanvas, 60));
if (window.visualViewport) window.visualViewport.addEventListener('resize', resizeCanvas);

// ---------------------------------------------------------------------------
// Canvas scene rendering
// ---------------------------------------------------------------------------

function drawShadow(x, y, rx, ry, alpha = 0.26) {
  ctx.save();
  ctx.fillStyle = `rgba(45, 20, 45, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTitleScene(env) {
  const poses = engine.getTitlePoses();
  const s = poses.scale;
  const fy = poses.footY;
  const phase = env.time * 8.6;

  drawShadow(poses.chefX, fy + 3 * s, 62 * s, 12 * s, 0.24);
  drawShadow(poses.chickenX, fy + 3 * s, 60 * s, 11 * s, 0.24);

  drawChef(ctx, poses.chefX, fy, s, { state: 'run', phase: phase + 0.7, time: env.time });
  drawChicken(ctx, poses.chickenX, fy, s, { state: 'run', phase, time: env.time });
}

function drawGameScene(env) {
  const { w, playerX, gameFootY, u } = view;
  const state = engine.state;
  const caughtLike = state === 'caught' || state === 'dead';
  const wonLike = state === 'win' || state === 'victory';
  const playing = state === 'playing';

  // -- positions ----------------------------------------------------------
  const minGapPx = 58 * u;
  const farGapPx = Math.max(24 * u, playerX - minGapPx - 12 * u);
  let chefX = playerX - (minGapPx + clamp(engine.gap, 0, 1) * farGapPx);
  if (caughtLike) {
    const lunge = state === 'caught' ? Math.min(1, engine.caughtTime / 0.28) : 1;
    chefX = playerX - (58 - 9 * lunge) * u;
  }
  const chefState = caughtLike ? 'lunge' : wonLike ? 'tired' : 'run';
  const chefPhase = engine.runPhase + 0.9;

  const hop = wonLike ? Math.abs(Math.sin((state === 'win' ? engine.winTime : env.time) * 7.2)) * 30 * u : 0;
  const playerY = gameFootY - engine.jumpY * u;

  let playerState = 'run';
  if (caughtLike) playerState = 'caught';
  else if (wonLike) playerState = 'cheer';
  else if (engine.dashTimer > 0) playerState = 'dash';
  else if (!engine.grounded) playerState = engine.vy > 0 ? 'jump' : 'fall';

  let playerAlpha = 1;
  if (playing && engine.lives < MAX_LIVES && engine.invuln > 0 && engine.dashTimer <= 0 && engine.stumble <= 0) {
    playerAlpha = 0.55 + 0.45 * Math.abs(Math.sin(env.time * 28));
  }

  // -- shadows ------------------------------------------------------------
  drawShadow(chefX, gameFootY + 3 * u, 62 * u, 11 * u, 0.24);
  const jumpRatio = clamp(engine.jumpY / 190, 0, 1);
  drawShadow(playerX, gameFootY + 3 * u, (58 - 20 * jumpRatio) * u, (10 - 3 * jumpRatio) * u, 0.25 - 0.1 * jumpRatio);

  // -- collectibles -------------------------------------------------------
  for (const e of engine.entities) {
    if (e.removed) continue;
    if (e.kind !== 'corn' && e.kind !== 'egg' && e.kind !== 'feather') continue;
    const sx = playerX + (e.x - engine.travel) * u;
    if (sx < -110 * u || sx > w + 110 * u) continue;
    const sy = gameFootY - e.y * u;
    if (e.kind === 'corn') drawCorn(ctx, sx, sy, 1.05 * u, env.time, e.phase);
    else if (e.kind === 'egg') drawGoldenEgg(ctx, sx, sy, 0.95 * u, env.time);
    else drawFeather(ctx, sx, sy, 0.88 * u, env.time);
  }

  // -- chef (behind while chasing) ---------------------------------------
  if (!caughtLike) {
    drawChef(ctx, chefX, gameFootY, u, { state: chefState, phase: chefPhase, time: env.time });
  }

  // -- obstacles ----------------------------------------------------------
  for (const e of engine.entities) {
    if (e.removed || e.kind !== 'obstacle') continue;
    const sx = playerX + (e.x - engine.travel) * u;
    if (sx < -130 * u || sx > w + 130 * u) continue;
    drawObstacle(ctx, e.type, sx, gameFootY, u, { time: env.time });
  }

  // -- dash afterimages + Cluck ------------------------------------------
  if (playing && engine.dashTimer > 0) {
    for (let i = 2; i >= 1; i--) {
      ctx.save();
      ctx.globalAlpha = 0.13 * (3 - i);
      drawChicken(ctx, playerX - i * 23 * u, playerY, u, {
        state: 'dash',
        phase: engine.runPhase,
        time: env.time,
        shield: false,
      });
      ctx.restore();
    }
  }

  drawChicken(ctx, playerX, playerY, u, {
    state: playerState,
    phase: engine.runPhase,
    time: env.time,
    hop: wonLike ? hop : 0,
    shield: engine.shield,
    alpha: playerAlpha,
  });

  // the Colonel lunges in front when he catches Cluck
  if (caughtLike) {
    drawChef(ctx, chefX, gameFootY, u, { state: 'lunge', phase: chefPhase, time: env.time });
  }

  // -- speed lines while dashing -----------------------------------------
  if (playing && engine.dashTimer > 0) drawSpeedLines(env);

  // -- vignette warning when the Colonel is close ------------------------
  if (playing && engine.gap < 0.24) {
    const intensity = (1 - engine.gap / 0.24) * (0.55 + 0.45 * Math.sin(env.time * 10));
    const grad = ctx.createRadialGradient(w / 2, env.h * 0.55, Math.min(w, env.h) * 0.28, w / 2, env.h * 0.55, Math.max(w, env.h) * 0.68);
    grad.addColorStop(0, 'rgba(255, 60, 45, 0)');
    grad.addColorStop(1, `rgba(255, 48, 38, ${0.3 * intensity})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, env.h);
  }
}

function drawSpeedLines(env) {
  const { w, h, u, time } = env;
  const count = 14;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const sy = h * (0.14 + hash(i * 3.13 + 0.7) * 0.62);
    const len = (70 + hash(i * 5.71) * 140) * u;
    const speed = (1500 + hash(i * 9.3) * 900) * u;
    const span = w + len * 2;
    const x = w + len - ((time * speed + hash(i * 7.7) * span) % span);
    const a = 0.2 + hash(i * 4.4) * 0.25;
    ctx.strokeStyle = `rgba(255, 245, 220, ${a})`;
    ctx.lineWidth = (2.4 + hash(i * 2.2) * 2.8) * u;
    ctx.beginPath();
    ctx.moveTo(x, sy);
    ctx.lineTo(x + len, sy);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Particles, popups and foreground
// ---------------------------------------------------------------------------

function drawParticles(env) {
  const u = env.u;
  for (const p of engine.particles) {
    const fade = clamp(p.life / (p.maxLife * 0.38), 0, 1);
    const alpha = clamp(p.alpha * fade, 0, 1);
    if (alpha <= 0.005) continue;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);

    if (p.shape === 'dust') {
      const grow = 0.65 + 0.65 * (p.age / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * grow, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'feather') {
      ctx.rotate(p.rot);
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.bezierCurveTo(-s * 0.4, -s * 0.62, s * 0.45, -s * 0.52, s, 0);
      ctx.bezierCurveTo(s * 0.45, s * 0.52, -s * 0.4, s * 0.62, -s, 0);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = Math.max(1.6, 2.6 * u);
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.8, 0);
      ctx.lineTo(s * 0.78, 0);
      ctx.strokeStyle = 'rgba(53, 27, 63, 0.45)';
      ctx.lineWidth = Math.max(1.2, 1.6 * u);
      ctx.stroke();
    } else if (p.shape === 'spark') {
      ctx.rotate(p.rot);
      const s = p.size;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const rr = k % 2 === 0 ? s : s * 0.34;
        const a = (k * Math.PI) / 4;
        ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(53, 27, 63, 0.55)';
      ctx.lineWidth = Math.max(1.2, 1.8 * u);
      ctx.stroke();
    } else if (p.shape === 'rect') {
      ctx.rotate(p.rot);
      roundedRect(ctx, -p.size / 2, -p.size * 0.32, p.size, p.size * 0.64, p.size * 0.16);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = Math.max(1.5, 2.4 * u);
      ctx.stroke();
    } else if (p.shape === 'confetti') {
      ctx.rotate(p.rot);
      ctx.scale(1, Math.max(0.22, Math.abs(Math.cos(p.age * 7 + p.size))));
      roundedRect(ctx, -p.size / 2, -p.size * 0.3, p.size, p.size * 0.6, p.size * 0.16);
      ctx.fillStyle = p.color;
      ctx.fill();
    } else if (p.shape === 'streak') {
      ctx.rotate(p.rot);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.size;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(p.size * 5.5, 0);
      ctx.stroke();
    } else if (p.shape === 'ring') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.5, 6 * u * fade);
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawPopups() {
  for (const p of engine.popups) {
    const age = p.maxLife - p.life;
    const pop = 1 + 0.32 * (1 - clamp(age / 0.14, 0, 1));
    const alpha = clamp(p.life / (p.maxLife * 0.32), 0, 1);
    const size = p.size * pop;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `900 ${size}px "Lilita One", "Baloo 2 Variable", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = Math.max(4, size * 0.24);
    ctx.strokeText(p.text, p.x, p.y);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, p.y);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Render entry
// ---------------------------------------------------------------------------

function render() {
  const { w, h, u } = view;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;

  const isTitle = engine.state === 'title';
  const env = {
    w,
    h,
    u,
    horizonY: view.horizonY,
    time: engine.animTime,
    scroll: isTitle ? 0 : engine.travel,
    phase: isTitle ? 0 : engine.getPhase(),
    title: isTitle,
    compact: view.compact,
  };

  ctx.save();
  if (engine.shake > 0) {
    const amp = engine.shake * 9 * u;
    ctx.translate((Math.random() * 2 - 1) * amp, (Math.random() * 2 - 1) * amp * 0.65);
  }

  drawBackdrop(ctx, env);
  if (isTitle) drawTitleScene(env);
  else drawGameScene(env);
  drawParticles(env);
  drawPopups();
  drawForeground(ctx, env);

  if (engine.flash > 0) {
    ctx.fillStyle = `rgba(255, 72, 58, ${(engine.flash * 0.3).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;
  engine.update(dt);
  syncHud();
  render();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

document.body.classList.add('is-title');
syncSoundButtons();
updateBestDisplay();
engine.best = best;
el.hud.classList.add('hidden');
requestAnimationFrame(frame);

// Small debugging / automated-test surface (not linked from the UI).
window.__cluckDash = {
  engine,
  audio,
  launchRun,
  startRun: launchRun,
  restartRun,
  setBest(value) {
    best = Math.max(0, Number(value) || 0);
    engine.best = best;
    store.set('best', best);
    updateBestDisplay();
  },
  get snapshot() {
    return engine.getSnapshot();
  },
};
