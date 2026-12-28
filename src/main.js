// RAWR & ORDER — a cartoon 2D co-op dino drive-thru game
import '@fontsource-variable/outfit';
import '@fontsource/silkscreen';
import './style.css';
import * as Art from './art.js';
import { AudioEngine } from './audio.js';

const {
  W, H, TAU, SLOT_X, STATION_INFO, CUSTOMER_SPECIES, clamp, lerp, easeOutBack, easeOutCubic,
  rr, fillStroke, fsRR, outlinedText, drawHeart, drawItem, INK,
} = Art;

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const ITEM_KEYS = ['burger', 'fries', 'soda'];
const MENU = {
  burger: { name: 'Raptor Burger', short: 'BURGER', price: 8, cook: 5.0, window: 9.5 },
  fries: { name: 'Lava Fries', short: 'FRIES', price: 6, cook: 3.8, window: 9.0 },
  soda: { name: 'Triassic Fizz', short: 'FIZZ', price: 5, cook: 2.1, window: 9.5 },
};
const SHIFTS = [
  { name: 'Soft Launch', coop: 8, solo: 6, maxActive: 2, spawn: [3.2, 4.3], patience: -2, counts: [0.62, 0.38, 0] },
  { name: 'Lunch Rush', coop: 12, solo: 9, maxActive: 3, spawn: [2.5, 3.5], patience: -5, counts: [0.25, 0.5, 0.25] },
  { name: 'Grand Opening', coop: 16, solo: 12, maxActive: 4, spawn: [2.0, 3.0], patience: -8, counts: [0, 0.45, 0.55] },
];
const WALK_BOUNDS = { x1: 64, x2: 1216, y1: 342, y2: 594 };
const PLAYER_SPEED = 258;
const P1_ACTIONS = ['KeyE', 'Space', 'KeyF'];
const P2_ACTIONS = ['Enter', 'NumpadEnter', 'ShiftRight', 'Slash'];
const MOVE_KEYS = {
  p1: { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'] },
  p2: { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'] },
};
const rand = (a, b) => a + Math.random() * (b - a);
const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------------------
// DOM
// ---------------------------------------------------------------------------
const canvas = $('game-canvas');
const ctx = canvas.getContext('2d');
const app = $('app');
const dom = {
  hud: $('hud'), title: $('title-screen'), start: $('start-button'), pauseModal: $('pause-modal'), resultModal: $('result-modal'),
  shift: $('hud-shift'), shiftName: $('hud-shift-name'), served: $('hud-served'), progressFill: $('hud-progress-fill'),
  combo: $('combo-chip'), comboVal: $('hud-combo'), hearts: $('hud-hearts'), coins: $('hud-coins'), coinsChip: document.querySelector('.coins-chip'),
  sound: $('sound-button'), pause: $('pause-button'), toasts: $('toasts'),
  resume: $('resume-button'), restart: $('restart-button'), quit: $('quit-button'),
  resultKicker: $('result-kicker'), resultTitle: $('result-title'), resultCopy: $('result-copy'), resultStats: $('result-stats'),
  resultStars: $('result-stars'), resultPrimary: $('result-primary'), resultSecondary: $('result-secondary'),
  resultCard: document.querySelector('.result-card'),
  touch: $('touch-controls'), joystick: $('joystick'), knob: $('joystick-knob'), touchAction: $('touch-action'), mobileHelp: $('mobile-help'),
  modeCards: [...document.querySelectorAll('.mode-card')],
};

const audio = new AudioEngine();

// ---------------------------------------------------------------------------
// Game state
// ---------------------------------------------------------------------------
function makeStations() {
  return {
    grill: { key: 'grill', kind: 'grill', item: 'burger', ...STATION_INFO.burger, ...MENU.burger, state: 'idle', t: 0, readyT: 0, emit: 0 },
    fryer: { key: 'fryer', kind: 'fryer', item: 'fries', ...STATION_INFO.fries, ...MENU.fries, state: 'idle', t: 0, readyT: 0, emit: 0 },
    soda: { key: 'soda', kind: 'soda', item: 'soda', ...STATION_INFO.soda, ...MENU.soda, state: 'idle', t: 0, readyT: 0, emit: 0 },
  };
}

const game = {
  state: 'title', mode: 'coop', time: 0, titleT: 0,
  shiftIdx: 0, served: 0, target: 8, hearts: 3, coins: 0, combo: 0, bestCombo: 0,
  totalServed: 0, totalCoins: 0, missed: 0, freshCount: 0, shiftBestCombo: 0,
  customers: [], floats: [], particles: [], stations: makeStations(),
  spawnTimer: 2, nextId: 1, banner: null, pendingEnd: null, tutorialT: 0,
  shake: 0, flash: 0, checkpoint: null, result: null, hudDirty: true, prevHearts: 3,
};

function makePlayer(id) {
  return {
    id, active: id === 0 || game.mode === 'coop',
    kind: id === 0 ? 'rex' : 'trike', name: id === 0 ? 'REXY' : 'SPIKE',
    keyLabel: id === 0 ? 'E' : 'ENTER', accent: id === 0 ? '#7ed957' : '#ffa25c',
    x: id === 0 ? 500 : 790, y: 500, vx: 0, vy: 0, face: 1, walk: 0, moving: false,
    items: [], actionCd: 0, squash: 0,
  };
}
const players = [makePlayer(0), makePlayer(1)];

function resetPlayers() {
  const p1 = makePlayer(0);
  const p2 = makePlayer(1);
  if (game.mode === 'solo') { p1.x = 576; }
  if (isTouch) p1.keyLabel = 'ACT';
  if (isTouch) p1.keyLabel = 'ACT';
  Object.assign(players[0], p1);
  Object.assign(players[1], p2);
}

const titleStations = makeStations();
titleStations.grill.state = 'ready';
titleStations.grill.readyT = 2.2;
titleStations.fryer.state = 'cooking';
titleStations.soda.state = 'ready';
titleStations.soda.readyT = 5;

// ---------------------------------------------------------------------------
// View / canvas scaling
// ---------------------------------------------------------------------------
const view = { w: 0, h: 0, dpr: 1, frame: { x: 0, y: 0, w: 1280, h: 720, scale: 1 }, compactHud: false };
let isTouch = false;

function detectTouch() {
  isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0;
}

function resize() {
  const w = Math.max(320, app.clientWidth);
  const h = Math.max(320, app.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  view.w = w; view.h = h; view.dpr = dpr;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const scale = Math.min(w / W, h / H);
  const fw = W * scale;
  const fh = H * scale;
  view.frame = { x: (w - fw) / 2, y: (h - fh) / 2, w: fw, h: fh, scale };
  const f = view.frame;
  // In a tall / narrow viewport there is plenty of room above the game band:
  // float the HUD there so it never covers the order bubbles.
  const compact = f.w < 660 && f.y > 66;
  view.compactHud = compact;
  dom.hud.classList.toggle('compact', compact);
  dom.hud.style.left = `${compact ? f.x + 6 : f.x}px`;
  dom.hud.style.top = `${compact ? f.y - 44 : f.y}px`;
  dom.hud.style.width = `${compact ? f.w - 12 : f.w}px`;
  dom.hud.style.height = `${compact ? f.h + 44 : f.h}px`;
  dom.mobileHelp.style.left = `${f.x}px`;
  dom.mobileHelp.style.top = `${f.y + f.h + 50}px`;
  dom.mobileHelp.style.width = `${f.w}px`;
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
const HEART_HTML = (full, pop = false) => `<span class="heart ${full ? 'full' : 'empty'}${pop ? ' pop' : ''}"></span>`;

function syncHUD() {
  game.hudDirty = false;
  dom.shift.textContent = `${game.shiftIdx + 1}/3`;
  dom.shiftName.textContent = SHIFTS[game.shiftIdx].name;
  dom.served.textContent = `${Math.min(game.served, game.target)}/${game.target}`;
  dom.progressFill.style.width = `${clamp((game.served / game.target) * 100, 0, 100)}%`;
  if (game.hearts !== game.prevHearts) {
    const lost = game.hearts < game.prevHearts;
    dom.hearts.innerHTML = [0, 1, 2].map((i) => HEART_HTML(i < game.hearts, lost && i === game.hearts)).join('');
    game.prevHearts = game.hearts;
  } else if (!dom.hearts.children.length) {
    dom.hearts.innerHTML = [0, 1, 2].map((i) => HEART_HTML(i < game.hearts)).join('');
  }
  const prevCoins = dom.coins.dataset.value ? Number(dom.coins.dataset.value) : game.coins;
  dom.coins.dataset.value = String(game.coins);
  dom.coins.textContent = String(game.coins);
  if (game.coins > prevCoins) {
    dom.coinsChip.classList.remove('bump');
    void dom.coinsChip.offsetWidth;
    dom.coinsChip.classList.add('bump');
  }
  if (game.combo >= 2) {
    dom.combo.classList.remove('hidden');
    const prev = dom.combo.dataset.value ? Number(dom.combo.dataset.value) : 0;
    dom.comboVal.textContent = `x${game.combo}`;
    dom.combo.dataset.value = String(game.combo);
    if (game.combo !== prev) {
      dom.combo.classList.remove('pop');
      void dom.combo.offsetWidth;
      dom.combo.classList.add('pop');
    }
  } else {
    dom.combo.classList.add('hidden');
    dom.combo.dataset.value = '0';
  }
  dom.sound.classList.toggle('muted', audio.muted);
  dom.sound.setAttribute('aria-pressed', String(!audio.muted));
}

const toastState = { last: '', time: 0 };
function addToast(text, type = '') {
  const now = performance.now();
  if (text === toastState.last && now - toastState.time < 2500) return;
  toastState.last = text; toastState.time = now;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = text;
  dom.toasts.appendChild(el);
  while (dom.toasts.children.length > 3) dom.toasts.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 350); }, 2600);
}

function updateSoundUI() {
  dom.sound.classList.toggle('muted', audio.muted);
  dom.sound.setAttribute('aria-pressed', String(!audio.muted));
}

function toggleMute() {
  audio.init();
  audio.setMuted(!audio.muted);
  updateSoundUI();
  if (!audio.muted) audio.sfx('click');
}

// ---------------------------------------------------------------------------
// Flow: title, run, shift, pause, results
// ---------------------------------------------------------------------------
function setMode(mode) {
  if (game.state !== 'title') return;
  game.mode = mode;
  dom.modeCards.forEach((card) => {
    const active = card.dataset.mode === mode;
    card.classList.toggle('active', active);
    card.setAttribute('aria-checked', String(active));
  });
}

function goTitle() {
  game.state = 'title';
  game.titleT = 0;
  game.pendingEnd = null;
  game.result = null;
  game.customers = []; game.floats = []; game.particles = [];
  dom.hud.classList.add('hidden');
  dom.pauseModal.classList.add('hidden');
  dom.resultModal.classList.add('hidden');
  dom.title.classList.remove('hidden');
  dom.toasts.innerHTML = '';
  keys.clear(); resetTouch();
  updateTouchVisibility();
  audio.musicEnabled = true;
}

function startRun(mode) {
  setMode(mode);
  if (game.mode !== mode) game.mode = mode;
  resetPlayers();
  game.coins = 0; game.totalCoins = 0; game.totalServed = 0; game.bestCombo = 0; game.missed = 0; game.freshCount = 0;
  dom.coins.dataset.value = '0';
  beginShift(0);
  dom.title.classList.add('hidden');
  dom.pauseModal.classList.add('hidden');
  dom.resultModal.classList.add('hidden');
  dom.hud.classList.remove('hidden');
  game.state = 'playing';
  keys.clear(); resetTouch(); updateTouchVisibility();
  audio.init();
  audio.startMusic();
  audio.musicEnabled = true;
  audio.sfx('start');
  syncHUD();
}

function beginShift(idx) {
  const sh = SHIFTS[idx];
  game.shiftIdx = idx;
  game.served = 0;
  game.hearts = 3;
  game.prevHearts = -1;
  game.combo = 0;
  game.shiftBestCombo = 0;
  game.target = game.mode === 'solo' ? sh.solo : sh.coop;
  game.shiftTime = 0;
  game.customers = []; game.floats = []; game.particles = [];
  game.stations = makeStations();
  game.spawnTimer = 1.8;
  game.pendingEnd = null;
  game.tutorialT = idx === 0 ? 7.5 : 0;
  game.shake = 0; game.flash = 0;
  game.banner = { text: `SHIFT ${idx + 1}`, sub: sh.name.toUpperCase(), t: 0, dur: 2.4 };
  game.checkpoint = {
    coins: game.coins, totalCoins: game.totalCoins, totalServed: game.totalServed,
    bestCombo: game.bestCombo, missed: game.missed, freshCount: game.freshCount,
  };
  resetPlayers();
  // first guest is already waiting at the counter
  spawnCustomer(1, true);
  game.spawnTimer = 1.6;
  game.hudDirty = true;
}

function retryShift() {
  const cp = game.checkpoint;
  if (cp) {
    game.coins = cp.coins; game.totalCoins = cp.totalCoins; game.totalServed = cp.totalServed;
    game.bestCombo = cp.bestCombo; game.missed = cp.missed; game.freshCount = cp.freshCount;
  }
  beginShift(game.shiftIdx);
  game.state = 'playing';
  keys.clear(); resetTouch(); updateTouchVisibility();
  dom.resultModal.classList.add('hidden');
  audio.musicEnabled = true;
  syncHUD();
}

function pauseGame() {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  keys.clear(); resetTouch(); updateTouchVisibility();
  dom.pauseModal.classList.remove('hidden');
  audio.musicEnabled = false;
  audio.sfx('click');
}

function resumeGame() {
  if (game.state !== 'paused') return;
  game.state = 'playing';
  dom.pauseModal.classList.add('hidden');
  keys.clear(); resetTouch(); updateTouchVisibility();
  audio.musicEnabled = true;
  audio.sfx('click');
}

function restartShiftFromPause() {
  dom.pauseModal.classList.add('hidden');
  retryShift();
  audio.sfx('start');
}

function finishShift() {
  if (game.shiftIdx >= SHIFTS.length - 1) {
    showResult({ kind: 'victory', stars: clamp(game.hearts, 1, 3) });
  } else {
    showResult({ kind: 'shift', stars: clamp(game.hearts, 1, 3), nextShift: game.shiftIdx + 1 });
  }
}

function finishFail() {
  showResult({ kind: 'fail', stars: 0 });
}

function showResult(result) {
  game.state = 'result';
  game.result = result;
  keys.clear(); resetTouch(); updateTouchVisibility();
  const cp = game.checkpoint;
  const sh = SHIFTS[game.shiftIdx];
  const shiftCoins = game.coins - cp.coins;
  const missedShift = game.missed - cp.missed;
  const freshShift = game.freshCount - cp.freshCount;
  dom.resultCard.classList.remove('fail', 'victory');
  let kicker, title, copy, stats, primary, secondary, sfx;
  const starsRow = (n) => [0, 1, 2].map((i) => `<span class="star ${i < n ? 'lit' : ''}">★</span>`).join('');
  dom.resultStars.innerHTML = starsRow(result.stars).replace(/class="star"/g, 'class="star"');
  if (result.kind === 'shift') {
    kicker = `SHIFT ${game.shiftIdx + 1} COMPLETE`;
    title = 'ORDER UP!';
    copy = `${sh.name} is in the books! The dinos are fed and the grill is still humming. Ready for the next rush?`;
    stats = [
      ['ORDERS', `${game.served}/${game.target}`, 'good'],
      ['SHIFT COINS', `+$${shiftCoins}`, ''],
      ['HEARTS LEFT', `${game.hearts}/3`, ''],
    ];
    primary = 'Next Shift'; secondary = 'Back to Title'; sfx = 'complete';
  } else if (result.kind === 'victory') {
    kicker = 'GRAND OPENING SMASHED';
    title = 'DINO-MITE!';
    copy = 'You turned a tiny drive-thru into the hottest spot in the Cretaceous. The volcano grill is legendary — the herd is fed!';
    stats = [
      ['TOTAL ORDERS', String(game.totalServed), 'good'],
      ['TOTAL COINS', `$${game.totalCoins}`, ''],
      ['BEST COMBO', `x${game.bestCombo}`, ''],
    ];
    primary = 'Play Again'; secondary = 'Back to Title'; sfx = 'win';
    dom.resultCard.classList.add('victory');
  } else {
    kicker = `SHIFT ${game.shiftIdx + 1} FLOPPED`;
    title = 'EXTINCT!';
    copy = `${sh.name} got the best of your crew. Shake it off, wipe the grill and open the doors again!`;
    stats = [
      ['ORDERS', `${game.served}/${game.target}`, 'bad'],
      ['SHIFT COINS', `+$${shiftCoins}`, ''],
      ['WALKOUTS', `x${missedShift}`, 'bad'],
    ];
    primary = 'Retry Shift'; secondary = 'Back to Title'; sfx = 'fail';
    dom.resultCard.classList.add('fail');
  }
  dom.resultKicker.textContent = kicker;
  dom.resultTitle.textContent = title;
  dom.resultCopy.textContent = copy + (freshShift > 0 && result.kind === 'shift' ? ` Fresh bonuses grabbed: ${freshShift}.` : '');
  dom.resultStats.innerHTML = stats.map(([label, val, cls]) => `<div class="result-stat"><small>${label}</small><b class="${cls}">${val}</b></div>`).join('');
  dom.resultPrimary.innerHTML = `${primary} <span class="btn-arrow">→</span>`;
  dom.resultSecondary.textContent = secondary;
  dom.resultModal.classList.remove('hidden');
  audio.musicEnabled = result.kind !== 'fail';
  audio.sfx(sfx);
}

// ---------------------------------------------------------------------------
// Customers & orders
// ---------------------------------------------------------------------------
function pickType() {
  const r = Math.random();
  if (r < 0.38) return 'burger';
  if (r < 0.72) return 'fries';
  return 'soda';
}

function makeOrder() {
  const sh = SHIFTS[game.shiftIdx];
  const [c1, c2] = sh.counts;
  const r = Math.random();
  const n = r < c1 ? 1 : r < c1 + c2 ? 2 : 3;
  const order = [];
  if (n === 1) {
    order.push(pickType());
  } else {
    const a = pickType();
    let b = pickType();
    let guard = 0;
    while (b === a && guard++ < 8) b = pickType();
    if (Math.random() < 0.2) b = a;
    order.push(a, b);
    if (n === 3) {
      let c = pickType();
      guard = 0;
      while (order.filter((x) => x === c).length >= 2 && guard++ < 12) c = pickType();
      if (order.filter((x) => x === c).length >= 2) c = ITEM_KEYS.find((k) => order.filter((x) => x === k).length < 2) || c;
      order.push(c);
    }
  }
  order.sort((x, y) => ITEM_KEYS.indexOf(x) - ITEM_KEYS.indexOf(y));
  return order;
}

function pickFreeSlot() {
  const free = [0, 1, 2, 3].filter((i) => !game.customers.some((c) => c.slot === i));
  if (!free.length) return -1;
  return free[Math.floor(Math.random() * free.length)];
}

function spawnCustomer(slot, instant = false) {
  const sh = SHIFTS[game.shiftIdx];
  const usedSpecies = new Set(game.customers.filter((c) => c.state === 'waiting' || c.state === 'entering').map((c) => c.species.id));
  let speciesPool = CUSTOMER_SPECIES.filter((sp) => !usedSpecies.has(sp.id));
  if (!speciesPool.length) speciesPool = CUSTOMER_SPECIES;
  const species = speciesPool[Math.floor(Math.random() * speciesPool.length)];
  const usedNames = new Set(game.customers.map((c) => c.name));
  let namePool = species.names.filter((n) => !usedNames.has(n));
  if (!namePool.length) namePool = species.names;
  const order = makeOrder();
  const maxPatience = Math.max(22, 30 + 8 * order.length + rand(0, 6) + sh.patience);
  const side = slot < 2 ? -1 : 1;
  const from = side < 0 ? -110 : W + 110;
  const c = {
    id: game.nextId++, slot, x: SLOT_X[slot], drawX: instant ? SLOT_X[slot] : from, enterFrom: from,
    species, name: namePool[Math.floor(Math.random() * namePool.length)],
    order, done: order.map(() => false), patience: maxPatience, maxPatience,
    state: instant ? 'waiting' : 'entering', stateT: instant ? 0.5 : 0, seed: Math.random() * 10,
    pop: instant ? 0.9 : 0, flash: 0, leaveDir: side, leaveFrom: SLOT_X[slot], mood: null,
  };
  game.customers.push(c);
  return c;
}

function addCoins(n) {
  game.coins += n;
  game.totalCoins += n;
  game.hudDirty = true;
}

function completeCustomer(c) {
  const frac = clamp(c.patience / c.maxPatience, 0, 1);
  const tip = 6 + Math.round(10 * frac) + Math.min(12, game.combo * 2);
  addCoins(tip);
  game.combo++;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.shiftBestCombo = Math.max(game.shiftBestCombo, game.combo);
  game.served++;
  game.totalServed++;
  c.state = 'happy'; c.stateT = 0; c.mood = 'happy'; c.pop = 0;
  addFloat(c.drawX, 142, `ORDER UP! +$${tip}`, '#ffe27a', 27, 1.3);
  if (frac > 0.58) addFloat(c.drawX, 176, 'BIG TIP!', '#b9f39b', 19, 1.1);
  burst(c.drawX, 165, {
    count: 20, colors: ['#ffd166', '#ff6b4a', '#6ed36e', '#5ec8e5', '#fff6e3', '#ff8ec4'],
    shape: 'confetti', speed: 230, life: 1.0, gravity: 420, up: 0.5,
  });
  burst(c.drawX, 152, { count: 4, colors: ['#ff5b48', '#ff8ec4'], shape: 'heart', speed: 80, life: 0.9, gravity: 30, up: 0.8 });
  audio.sfx('complete');
  game.tutorialT = Math.min(game.tutorialT, 0.7);
  if (game.served >= game.target) {
    game.pendingEnd = { kind: 'shift', t: 1.65 };
  }
  game.hudDirty = true;
}

function walkout(c) {
  c.state = 'angry'; c.stateT = 0; c.mood = 'angry'; c.pop = 0;
  game.hearts = Math.max(0, game.hearts - 1);
  game.combo = 0;
  game.missed++;
  addFloat(c.drawX, 142, 'TOO SLOW!', '#ff8b73', 28, 1.25);
  burst(c.drawX, 160, { count: 7, colors: ['#ff6b52', '#7a2b2b', '#ffb0a0', '#d9c2a3'], shape: 'puff', speed: 90, life: 0.75, gravity: -45, up: 0.6 });
  audio.sfx('lost');
  game.shake = 10;
  game.flash = 0.6;
  addToast(`${c.name} got tired of waiting and stormed off!`, 'bad');
  game.hudDirty = true;
  if (game.hearts <= 0) {
    game.pendingEnd = { kind: 'fail', t: 1.45 };
  }
}

// ---------------------------------------------------------------------------
// Player interactions
// ---------------------------------------------------------------------------
function getPlayerContext(p) {
  if (p.y <= 392) {
    let best = null;
    let bd = Infinity;
    for (const c of game.customers) {
      if (c.state !== 'waiting') continue;
      const d = Math.abs(c.x - p.x);
      if (d < 130 && d < bd) { best = c; bd = d; }
    }
    return best ? { type: 'customer', customer: best } : null;
  }
  if (p.y >= 482) {
    let best = null;
    let bd = Infinity;
    for (const st of Object.values(game.stations)) {
      const d = Math.abs(st.x - p.x);
      if (d < 140 && d < bd) { best = st; bd = d; }
    }
    return best ? { type: 'station', station: best } : null;
  }
  return null;
}

function getPromptInfo(p) {
  const cx = getPlayerContext(p);
  if (!cx) return null;
  if (cx.type === 'customer') {
    const c = cx.customer;
    if (!p.items.length) return null;
    const match = p.items.some((it) => c.order.some((o, i) => !c.done[i] && o === it));
    return match
      ? { label: `SERVE ${c.name.toUpperCase()}`, color: p.id === 0 ? '#8ee27a' : '#ffb45c', serve: true }
      : { label: 'WRONG ITEM!', color: '#ff9d8a', serve: true };
  }
  const st = cx.station;
  if (st.state === 'idle') return { label: `COOK ${MENU[st.item].short}`, color: p.id === 0 ? '#8ee27a' : '#ffb45c' };
  if (st.state === 'cooking') return { label: 'COOKING…', color: '#d8c4a8' };
  if (st.state === 'ready') return p.items.length >= 2
    ? { label: 'HANDS FULL!', color: '#ff9d8a' }
    : { label: 'PICK UP', color: p.id === 0 ? '#8ee27a' : '#ffb45c' };
  return { label: 'SCRAP IT', color: '#ff9d8a' };
}

function tryAction(p) {
  if (game.state !== 'playing' || game.pendingEnd || !p.active || p.actionCd > 0) return;
  p.actionCd = 0.2;
  p.squash = 1;
  const cx = getPlayerContext(p);
  if (!cx) return;
  if (cx.type === 'station') handleStation(p, cx.station);
  else handleServe(p, cx.customer);
}

function handleStation(p, st) {
  if (st.state === 'burnt') {
    st.state = 'idle'; st.t = 0; st.readyT = 0;
    audio.sfx('scrap');
    addFloat(st.x, st.statusY ?? 560, 'SCRAPED!', '#f2e2c8', 20, 0.8);
    burst(st.x, st.topY ?? 600, { count: 5, colors: ['#5c4a43', '#8b7568'], shape: 'puff', speed: 55, life: 0.6, gravity: -60, up: 0.5 });
    return;
  }
  if (st.state === 'ready') {
    if (p.items.length >= 2) {
      audio.sfx('wrong');
      addFloat(p.x, p.y - 175, 'HANDS FULL!', '#ffb0a0', 20, 0.75);
      addToast('Hands full! Serve an order to free up your tray.', 'bad');
      return;
    }
    const fresh = st.readyT < 1.15;
    p.items.push(st.item);
    st.state = 'idle'; st.t = 0; st.readyT = 0;
    audio.sfx('pickup');
    addFloat(st.x, 552, `+ ${MENU[st.item].short}`, '#fff2d6', 22, 0.85);
    burst(st.x, 585, { count: 5, colors: ['#ffe27a', '#fff6e3', '#ffb84a'], shape: 'star', speed: 85, life: 0.5, gravity: 120 });
    if (fresh) {
      addCoins(2);
      game.freshCount++;
      audio.sfx('fresh');
      addFloat(st.x, 596, 'FRESH! +$2', '#b9f39b', 21, 1.05);
      game.tutorialT = Math.min(game.tutorialT, 0.5);
    }
    return;
  }
  if (st.state === 'idle') {
    st.state = 'cooking'; st.t = 0; st.readyT = 0; st.emit = 0;
    audio.sfx('cook');
    burst(st.x, 606, { count: 4, colors: ['#ffe9b0', '#ffd166'], shape: 'puff', speed: 55, life: 0.45, gravity: -70, up: 0.5 });
    game.tutorialT = Math.min(game.tutorialT, 5);
    return;
  }
  // already cooking
  audio.sfx('click');
}

function handleServe(p, c) {
  const idx = c.order.findIndex((it, i) => !c.done[i] && p.items.includes(it));
  if (idx === -1) {
    if (!p.items.length) {
      addFloat(p.x, p.y - 172, 'NEED FOOD!', '#ffd166', 20, 0.8);
      return;
    }
    // wrong item
    audio.sfx('wrong');
    c.patience = Math.max(2, c.patience - 1.5);
    c.pop = 0.9;
    game.combo = 0;
    game.hudDirty = true;
    addFloat(c.drawX, 146, 'NOPE!', '#ff9a85', 26, 0.9);
    addToast(`${c.name} didn't order ${MENU[p.items[0]].short.toLowerCase()}! Check the order bubble.`, 'bad');
    burst(c.drawX, 150, { count: 4, colors: ['#ff7a63', '#ffb0a0'], shape: 'puff', speed: 70, life: 0.5, gravity: 0 });
    game.shake = 4;
    return;
  }
  const kind = c.order[idx];
  p.items.splice(p.items.indexOf(kind), 1);
  c.done[idx] = true;
  c.flash = 0.3;
  c.pop = 0.8;
  const price = MENU[kind].price;
  addCoins(price);
  addFloat(c.drawX, 146, `+$${price}`, '#ffe27a', 27, 0.95);
  burst(c.drawX, 170, { count: 6, colors: ['#ffe27a', '#fff6e3', '#ffb84a'], shape: 'star', speed: 120, life: 0.55, gravity: 140 });
  audio.sfx('serve');
  if (c.done.every(Boolean)) completeCustomer(c);
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
const keys = new Set();

function handleKeyDown(e) {
  const c = e.code;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(c)) e.preventDefault();
  if (e.repeat) return;
  if (c === 'Escape' || c === 'KeyP') {
    if (game.state === 'playing') pauseGame();
    else if (game.state === 'paused') resumeGame();
    return;
  }
  if (c === 'KeyM') { toggleMute(); return; }
  if (game.state !== 'playing') return;
  keys.add(c);
  if (P1_ACTIONS.includes(c)) tryAction(players[0]);
  if (game.mode === 'coop' && P2_ACTIONS.includes(c)) tryAction(players[1]);
}

window.addEventListener('keydown', handleKeyDown);
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); resetTouch(); });

const touch = { id: null, vx: 0, vy: 0, active: false };
function resetTouch() {
  touch.active = false; touch.id = null; touch.vx = 0; touch.vy = 0;
  if (dom.knob) dom.knob.style.transform = 'translate(0px, 0px)';
}
function updateTouchVisibility() {
  const show = isTouch && game.state === 'playing';
  dom.touch.classList.toggle('hidden', !show);
  dom.mobileHelp.classList.toggle('hidden', !(show && view.compactHud));
}
function updateTouchFromEvent(e) {
  const rect = dom.joystick.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const max = rect.width * 0.31;
  const len = Math.hypot(dx, dy);
  if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
  touch.vx = dx / max;
  touch.vy = dy / max;
  dom.knob.style.transform = `translate(${dx}px, ${dy}px)`;
}
function setupTouch() {
  dom.joystick.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (game.state !== 'playing') return;
    touch.active = true; touch.id = e.pointerId;
    try { dom.joystick.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    updateTouchFromEvent(e);
  });
  dom.joystick.addEventListener('pointermove', (e) => {
    if (!touch.active || touch.id !== e.pointerId) return;
    updateTouchFromEvent(e);
  });
  const end = (e) => {
    if (!touch.active || (e.pointerId != null && touch.id !== e.pointerId)) return;
    resetTouch();
  };
  dom.joystick.addEventListener('pointerup', end);
  dom.joystick.addEventListener('pointercancel', end);
  dom.joystick.addEventListener('lostpointercapture', end);
  dom.touchAction.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (game.state !== 'playing') return;
    dom.touchAction.classList.add('pressed');
    tryAction(players[0]);
    setTimeout(() => dom.touchAction.classList.remove('pressed'), 110);
  });
}

// ---------------------------------------------------------------------------
// Update: players, spawner, stations, customers, effects
// ---------------------------------------------------------------------------
function readMove(p) {
  const set = p.id === 0 ? MOVE_KEYS.p1 : MOVE_KEYS.p2;
  let dx = 0; let dy = 0;
  if (set.left.some((k) => keys.has(k))) dx -= 1;
  if (set.right.some((k) => keys.has(k))) dx += 1;
  if (set.up.some((k) => keys.has(k))) dy -= 1;
  if (set.down.some((k) => keys.has(k))) dy += 1;
  if (p.id === 0 && touch.active) { dx += touch.vx; dy += touch.vy; }
  const len = Math.hypot(dx, dy);
  if (len > 1) { dx /= len; dy /= len; }
  return { dx, dy };
}

function updatePlayers(dt) {
  const canControl = !game.pendingEnd;
  for (const p of players) {
    if (!p.active) continue;
    const { dx, dy } = canControl ? readMove(p) : { dx: 0, dy: 0 };
    const tx = dx * PLAYER_SPEED;
    const ty = dy * PLAYER_SPEED;
    const k = 1 - Math.exp(-15 * dt);
    p.vx += (tx - p.vx) * k;
    p.vy += (ty - p.vy) * k;
    if (Math.hypot(p.vx, p.vy) < 4) { p.vx = 0; p.vy = 0; }
    p.x = clamp(p.x + p.vx * dt, WALK_BOUNDS.x1, WALK_BOUNDS.x2);
    p.y = clamp(p.y + p.vy * dt, WALK_BOUNDS.y1, WALK_BOUNDS.y2);
    p.moving = Math.hypot(p.vx, p.vy) > 28;
    if (p.moving) p.walk += dt * 10.5 * clamp(Math.hypot(p.vx, p.vy) / PLAYER_SPEED, 0.35, 1);
    if (dx > 0.18) p.face = 1;
    else if (dx < -0.18) p.face = -1;
    p.actionCd = Math.max(0, p.actionCd - dt);
    p.squash += (0 - p.squash) * (1 - Math.exp(-12 * dt));
  }
}

function updateSpawner(dt) {
  if (game.pendingEnd) return;
  game.spawnTimer -= dt;
  if (game.spawnTimer > 0) return;
  const active = game.customers.filter((c) => c.state === 'entering' || c.state === 'waiting').length;
  if (active < SHIFTS[game.shiftIdx].maxActive) {
    const slot = pickFreeSlot();
    if (slot >= 0) {
      const c = spawnCustomer(slot, false);
      const [a, b] = SHIFTS[game.shiftIdx].spawn;
      game.spawnTimer = rand(a, b);
      if (game.customers.length === 2 && game.served === 0) {
        addToast(`New customer: ${c.name} wants ${c.order.map((it) => MENU[it].name).join(' + ')}`, '');
      }
    } else {
      game.spawnTimer = 0.55;
    }
  } else {
    game.spawnTimer = 0.3;
  }
}

function addParticle(x, y, opts = {}) {
  const {
    vx = 0, vy = 0, gravity = 0, life = 0.7, size = 6, color = '#ffe27a', shape = 'star', vr = 0, rot = 0, fade = true, drag = 0,
  } = opts;
  game.particles.push({ x, y, vx, vy, gravity, life: 0, dur: life, size, color, shape, vr, rot, fade, drag });
}

function burst(x, y, opts = {}) {
  const { count = 10, colors = ['#ffd166'], shape = 'star', speed = 160, life = 0.8, gravity = 260, up = 0, spread = TAU } = opts;
  for (let i = 0; i < count; i++) {
    const angle = up > 0 ? -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.6 : Math.random() * spread;
    const sp = speed * (0.35 + Math.random() * 0.85);
    game.particles.push({
      x: x + rand(-8, 8), y: y + rand(-6, 6),
      vx: Math.cos(angle) * sp, vy: Math.sin(angle) * sp - (up > 0 ? 0 : Math.random() * 40),
      gravity, life: 0, dur: life * (0.7 + Math.random() * 0.6),
      size: shape === 'confetti' ? rand(6, 11) : shape === 'puff' ? rand(6, 11) : shape === 'heart' ? rand(7, 10) : rand(6, 11),
      color: colors[Math.floor(Math.random() * colors.length)], shape,
      rot: Math.random() * TAU, vr: rand(-7, 7), fade: true, drag: 0.8,
    });
  }
}

function addFloat(x, y, text, color = '#fff6e3', size = 24, dur = 1.05) {
  game.floats.push({ x: clamp(x, 80, W - 80), y, text, color, size, life: 0, dur });
}

function updateStations(dt) {
  for (const st of Object.values(game.stations)) {
    if (st.state === 'cooking') {
      st.t += dt;
      if (st.t >= st.cook) {
        st.state = 'ready'; st.t = st.cook; st.readyT = 0;
        audio.sfx('ready');
        addFloat(st.x, 540, 'READY!', '#ffe27a', 22, 0.8);
        burst(st.x, 585, { count: 6, colors: ['#ffe27a', '#fff6e3'], shape: 'star', speed: 95, life: 0.55, gravity: 90 });
      }
    } else if (st.state === 'ready') {
      st.readyT += dt;
      if (st.readyT >= st.window) {
        st.state = 'burnt';
        audio.sfx('burn');
        addFloat(st.x, 538, 'BURNT!', '#ff8b73', 24, 1.0);
        burst(st.x, 590, { count: 7, colors: ['#4a3a36', '#6a554c', '#33231f'], shape: 'puff', speed: 70, life: 0.9, gravity: -55, up: 0.6 });
        game.shake = Math.max(game.shake, 4);
      }
    }
    if (st.state === 'cooking' || st.state === 'burnt') {
      st.emit -= dt;
      if (st.emit <= 0) {
        st.emit = st.state === 'cooking' ? 0.13 : 0.24;
        if (st.state === 'cooking') {
          addParticle(st.x + rand(-26, 26), 598 + rand(-8, 8), {
            vx: rand(-10, 10), vy: rand(-34, -18), gravity: -12, life: rand(0.4, 0.7), size: rand(3, 5.5),
            color: '#fff2cf', shape: 'puff', drag: 0.4,
          });
        } else {
          addParticle(st.x + rand(-18, 18), 592 + rand(-6, 6), {
            vx: rand(-14, 14), vy: rand(-42, -22), gravity: -10, life: rand(0.7, 1.1), size: rand(7, 12),
            color: Math.random() < 0.5 ? '#5a4740' : '#7a665d', shape: 'puff', drag: 0.3,
          });
        }
      }
    }
  }
}

function updateCustomers(dt, frozen) {
  const remove = [];
  for (const c of game.customers) {
    c.stateT += dt;
    c.pop = Math.max(0, c.pop - dt * 2.6);
    c.flash = Math.max(0, c.flash - dt);
    if (c.state === 'entering') {
      const k = clamp(c.stateT / 0.62, 0, 1);
      c.drawX = lerp(c.enterFrom, c.x, easeOutBack(k));
      if (k >= 1) {
        c.drawX = c.x; c.state = 'waiting'; c.stateT = 0; c.pop = 0.9;
        audio.sfx('click');
      }
    } else if (c.state === 'waiting') {
      c.drawX = c.x;
      if (!frozen && !game.pendingEnd) {
        c.patience -= dt;
        if (c.patience <= 0) {
          c.patience = 0;
          walkout(c);
        }
      }
    } else if (c.state === 'happy') {
      c.drawX = c.x;
      if (c.stateT > 1.05) { c.state = 'leaving'; c.stateT = 0; c.leaveFrom = c.x; }
    } else if (c.state === 'angry') {
      c.drawX = c.x;
      if (c.stateT > 0.95) { c.state = 'leaving'; c.stateT = 0; c.leaveFrom = c.x; }
    } else if (c.state === 'leaving') {
      const k = clamp(c.stateT / 0.7, 0, 1);
      c.drawX = c.leaveFrom + c.leaveDir * 400 * k * k;
      if (k >= 1) remove.push(c);
    }
  }
  if (remove.length) game.customers = game.customers.filter((c) => !remove.includes(c));
}

function updateEffects(dt) {
  for (const p of game.particles) {
    p.life += dt;
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.drag) { const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d; }
    p.rot += p.vr * dt;
  }
  game.particles = game.particles.filter((p) => p.life < p.dur);
  for (const f of game.floats) {
    f.life += dt;
    f.y -= dt * 42;
  }
  game.floats = game.floats.filter((f) => f.life < f.dur);
}

function update(dt) {
  game.time += dt;
  if (game.state === 'title') { game.titleT += dt; return; }
  if (game.state !== 'playing') return;
  game.shiftTime += dt;
  if (game.banner) {
    game.banner.t += dt;
    if (game.banner.t >= game.banner.dur) game.banner = null;
  }
  if (game.tutorialT > 0) game.tutorialT = Math.max(0, game.tutorialT - dt);
  game.shake = Math.max(0, game.shake - dt * 32);
  game.flash = Math.max(0, game.flash - dt * 1.7);
  updatePlayers(dt);
  if (!game.pendingEnd) {
    updateSpawner(dt);
    updateCustomers(dt, false);
    updateStations(dt);
  } else {
    updateCustomers(dt, true);
  }
  updateEffects(dt);
  if (game.pendingEnd) {
    game.pendingEnd.t -= dt;
    if (game.pendingEnd.t <= 0) {
      const kind = game.pendingEnd.kind;
      game.pendingEnd = null;
      if (kind === 'fail') finishFail();
      else finishShift();
    }
  }
  if (game.hudDirty) syncHUD();
}

// ---------------------------------------------------------------------------
// Drawing helpers
// ---------------------------------------------------------------------------
function drawEffects(c) {
  for (const p of game.particles) {
    const k = p.life / p.dur;
    const alpha = p.fade ? clamp(1 - k * k, 0, 1) : 1;
    c.save();
    c.globalAlpha = alpha;
    c.translate(p.x, p.y);
    c.rotate(p.rot);
    if (p.shape === 'star') {
      c.beginPath();
      const s = p.size * (0.7 + 0.3 * Math.sin(p.life * 20));
      c.moveTo(0, -s);
      c.quadraticCurveTo(0, 0, s, 0);
      c.quadraticCurveTo(0, 0, 0, s);
      c.quadraticCurveTo(0, 0, -s, 0);
      c.quadraticCurveTo(0, 0, 0, -s);
      c.closePath();
      c.fillStyle = p.color;
      c.fill();
    } else if (p.shape === 'confetti') {
      rr(c, -p.size / 2, -p.size / 3, p.size, p.size * 0.66, 2.5);
      c.fillStyle = p.color;
      c.fill();
      c.lineWidth = 2;
      c.strokeStyle = 'rgba(43,26,19,0.55)';
      c.stroke();
    } else if (p.shape === 'heart') {
      drawHeart(c, 0, 0, p.size * 0.52, p.color, 2.5);
    } else if (p.shape === 'coin') {
      c.beginPath(); c.arc(0, 0, p.size, 0, TAU); fillStroke(c, '#ffd23f', 2.5);
    } else {
      c.beginPath();
      c.arc(0, 0, p.size, 0, TAU);
      c.fillStyle = p.color;
      c.fill();
    }
    c.restore();
  }
  for (const f of game.floats) {
    const k = clamp(f.life / f.dur, 0, 1);
    const alpha = k < 0.7 ? 1 : clamp((1 - k) / 0.3, 0, 1);
    const pop = 1 + 0.32 * Math.max(0, 1 - f.life / 0.14);
    c.save();
    c.globalAlpha = alpha;
    c.translate(f.x, f.y);
    c.scale(pop, pop);
    outlinedText(c, f.text, 0, 0, { size: f.size, fill: f.color, stroke: INK, lw: 6 });
    c.restore();
  }
}

function drawCoachHint() {
  const alpha = clamp(game.tutorialT / 1.2, 0, 1);
  if (alpha <= 0.01) return;
  const txt = isTouch
    ? 'Joystick to move  ·  ACT to cook, grab & serve  —  match the order bubbles!'
    : game.mode === 'coop'
      ? 'P1: WASD + E / Space     ·     P2: Arrows + Enter     —     Cook at a station, carry 2 items, serve matching orders!'
      : 'WASD to move  ·  E / Space to cook & serve  —  Carry up to 2 items and match the order bubbles!';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = "800 16px 'Outfit Variable', 'Outfit', sans-serif";
  const tw = ctx.measureText(txt).width;
  const w = Math.min(1180, tw + 52);
  const x = 640 - w / 2;
  rr(ctx, x, 303, w, 34, 17);
  fillStroke(ctx, 'rgba(43, 26, 19, 0.86)', 3.5, '#ffe3a8');
  ctx.fillStyle = '#fff2d9';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, 640, 320, w - 36);
  ctx.restore();
}

function drawBanner() {
  const b = game.banner;
  if (!b) return;
  let a = 1;
  if (b.t < 0.25) a = b.t / 0.25;
  else if (b.t > b.dur - 0.45) a = clamp((b.dur - b.t) / 0.45, 0, 1);
  if (a > 0) Art.drawShiftBanner(ctx, b.text, b.sub, a, b.t);
}

const titleCustomers = [
  {
    drawX: 797, x: 797, state: 'waiting', stateT: 0, order: ['burger', 'soda'], done: [false, true],
    patience: 0.72, maxPatience: 1, species: CUSTOMER_SPECIES[1], seed: 1.2, pop: 0, flash: 0, mood: null, leaveDir: 1,
  },
  {
    drawX: 1110, x: 1110, state: 'waiting', stateT: 0, order: ['fries', 'burger', 'soda'], done: [true, false, false],
    patience: 0.44, maxPatience: 1, species: CUSTOMER_SPECIES[3], seed: 4.1, pop: 0, flash: 0, mood: null, leaveDir: 1,
  },
];

function drawTitleScene(t) {
  Art.drawBackdrop(ctx, t);
  Art.drawFloor(ctx);
  for (const c of titleCustomers) Art.drawCustomer(ctx, c, t);
  Art.drawCounter(ctx);
  for (const c of titleCustomers) Art.drawCustomerBubble(ctx, c, t);

  // staged cooking stations (grill is hidden behind the title panel, soda + fryer peek out)
  titleStations.fryer.t = (t * 0.9) % titleStations.fryer.cook;
  Art.drawStation(ctx, 'grill', titleStations.grill, t);
  Art.drawStation(ctx, 'fryer', titleStations.fryer, t);
  Art.drawStation(ctx, 'soda', titleStations.soda, t);

  // dancing mascot chefs
  Art.drawPlayerDino(ctx, {
    x: 752 + Math.sin(t * 1.4) * 5, y: 528, kind: 'rex', face: 1, walk: 0, moving: false,
    items: ['burger'], squash: 0, time: t * 1.1, id: 0, active: true,
  });
  Art.drawPlayerDino(ctx, {
    x: 902 + Math.sin(t * 1.4 + 1.7) * 5, y: 522, kind: 'trike', face: -1, walk: 0, moving: false,
    items: ['soda'], squash: 0, time: t * 1.1, id: 1, active: true,
  });

  // gentle golden sparkles
  for (let i = 0; i < 7; i++) {
    const px = 700 + ((i * 137 + t * 16) % 540);
    const py = 330 + Math.sin(t * 1.3 + i * 2) * 30 + (i % 3) * 55;
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 2.4 + i);
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.arc(px, py, 3 + (i % 2) * 1.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  // soft vignette on the scene
  const vg = ctx.createRadialGradient(W / 2, H / 2, 260, W / 2, H / 2, 760);
  vg.addColorStop(0, 'rgba(20, 10, 6, 0)');
  vg.addColorStop(1, 'rgba(20, 10, 6, 0.38)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

function drawGameScene(t) {
  Art.drawBackdrop(ctx, t);
  Art.drawFloor(ctx);

  const activePlayers = players.filter((p) => p.active).sort((a, b) => a.y - b.y);
  const prompts = new Map();
  if (game.state === 'playing' && !game.pendingEnd) {
    for (const p of activePlayers) {
      const info = getPromptInfo(p);
      if (info) prompts.set(p, info);
    }
  }
  if (game.tutorialT > 0 && game.state === 'playing' && !game.banner && !view.compactHud && prompts.size === 0) drawCoachHint();

  const sortedCustomers = [...game.customers].sort((a, b) => a.drawX - b.drawX);
  for (const c of sortedCustomers) Art.drawCustomer(ctx, c, t);
  Art.drawCounter(ctx);
  for (const c of sortedCustomers) Art.drawCustomerBubble(ctx, c, t);

  for (const p of activePlayers) {
    Art.drawPlayerDino(ctx, {
      x: p.x, y: p.y, kind: p.kind, face: p.face, walk: p.walk, moving: p.moving,
      items: p.items, squash: p.squash, time: t, id: p.id, active: true,
    });
  }
  for (const st of Object.values(game.stations)) Art.drawStation(ctx, st.kind, st, t);
  for (const st of Object.values(game.stations)) Art.drawStationStatus(ctx, st.kind, st, t);

  drawEffects(ctx);

  for (const [p, info] of prompts) {
    // Serving prompts sit beside the chef so they never hide the customer's face.
    const px = info.serve ? clamp(p.x + 70, 160, 1130) : p.x;
    const py = info.serve ? p.y - 108 : p.y - 170;
    Art.drawPrompt(ctx, px, py, p.keyLabel, info.label, info.color, t);
  }

  drawBanner();

  if (game.flash > 0) {
    ctx.fillStyle = `rgba(255, 70, 45, ${game.flash * 0.28})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function draw() {
  const dpr = view.dpr;
  const { w, h, frame: f } = view;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  // letterbox background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#3e2419');
  bg.addColorStop(0.5, '#24140e');
  bg.addColorStop(1, '#180d09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const shake = game.shake > 0 && game.state === 'playing' ? game.shake : 0;
  const sx = shake ? Math.sin(game.time * 83) * shake * 0.6 : 0;
  const sy = shake ? Math.cos(game.time * 71) * shake * 0.4 : 0;

  ctx.save();
  rr(ctx, f.x, f.y, f.w, f.h, Math.min(16, f.w * 0.02));
  ctx.clip();
  ctx.translate(f.x + sx, f.y + sy);
  ctx.scale(f.scale, f.scale);
  if (game.state === 'title') drawTitleScene(game.titleT + 4);
  else drawGameScene(game.time + 4);
  ctx.restore();

  // subtle frame outline
  rr(ctx, f.x + 0.5, f.y + 0.5, f.w - 1, f.h - 1, Math.min(16, f.w * 0.02));
  ctx.strokeStyle = 'rgba(255, 226, 177, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// Events & boot
// ---------------------------------------------------------------------------
dom.modeCards.forEach((card) => {
  card.addEventListener('click', () => {
    if (game.state !== 'title') return;
    audio.init();
    setMode(card.dataset.mode);
    audio.sfx('select');
  });
});

dom.start.addEventListener('click', () => {
  if (game.state !== 'title') return;
  dom.start.blur();
  audio.init();
  startRun(game.mode);
});

dom.pause.addEventListener('click', () => { if (game.state === 'playing') pauseGame(); });
dom.sound.addEventListener('click', toggleMute);
dom.resume.addEventListener('click', resumeGame);
dom.restart.addEventListener('click', restartShiftFromPause);
dom.quit.addEventListener('click', () => { dom.pauseModal.classList.add('hidden'); goTitle(); audio.sfx('click'); });

dom.resultPrimary.addEventListener('click', () => {
  const r = game.result;
  if (!r) return;
  dom.resultPrimary.blur();
  dom.resultModal.classList.add('hidden');
  if (r.kind === 'shift') {
    beginShift(r.nextShift);
    game.state = 'playing';
    keys.clear(); resetTouch(); updateTouchVisibility();
    audio.musicEnabled = true;
    audio.sfx('start');
    syncHUD();
  } else if (r.kind === 'victory') {
    startRun(game.mode);
  } else if (r.kind === 'fail') {
    retryShift();
    audio.sfx('start');
  }
});

dom.resultSecondary.addEventListener('click', () => {
  dom.resultSecondary.blur();
  dom.resultModal.classList.add('hidden');
  goTitle();
  audio.sfx('click');
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.state === 'playing') pauseGame();
});

window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

detectTouch();
if (isTouch) players[0].keyLabel = 'ACT';
setMode(isTouch ? 'solo' : 'coop');
resize();
updateTouchVisibility();
setupTouch();
updateSoundUI();
dom.hearts.innerHTML = [0, 1, 2].map(() => HEART_HTML(true)).join('');
requestAnimationFrame(frame);

// Small debug/testing surface (also handy for judging the simulation).
window.__rawr = {
  game, players, startRun, beginShift, tryAction, spawnCustomer, completeCustomer, walkout, finishShift, goTitle, syncHUD,
  setMode, pauseGame, resumeGame, retryShift,
};
