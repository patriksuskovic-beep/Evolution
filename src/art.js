// Hand-drawn (well, hand-coded) cartoon art for RAWR & ORDER. Everything is canvas 2D.
export const W = 1280;
export const H = 720;
export const TAU = Math.PI * 2;
export const INK = '#2b1a13';

export const SLOT_X = [170, 483, 797, 1110];
export const COUNTER_TOP = 202;
export const COUNTER_BOTTOM = 254;
export const FLOOR_TOP = 286;

export const STATION_INFO = {
  burger: { x: 226, label: 'GRILL', item: 'burger' },
  fries: { x: 576, label: 'FRYER', item: 'fries' },
  soda: { x: 982, label: 'SODA', item: 'soda' },
};

export const CUSTOMER_SPECIES = [
  { id: 'trex', body: '#4dbb72', dark: '#2f9557', belly: '#ffe6a8', accent: '#ff6b4a', names: ['Rexy Jr.', 'Chompy', 'Tiny', 'Rexanne'] },
  { id: 'trike', body: '#ff9f43', dark: '#e07c22', belly: '#ffe4ac', accent: '#22a699', names: ['Trixie', 'Hornsby', 'Tank', 'Cera'] },
  { id: 'stego', body: '#7a7ff2', dark: '#5a5fd0', belly: '#ffe3a4', accent: '#ffd166', names: ['Stewie', 'Plates', 'Spikelet', 'Plater'] },
  { id: 'bronto', body: '#f4c84f', dark: '#d9a52e', belly: '#fff0c2', accent: '#ff8a5c', names: ['Noodle', 'Longneck', 'Tallulah', 'Stretch'] },
  { id: 'ptera', body: '#ff7eb6', dark: '#dd5a96', belly: '#ffe1ee', accent: '#7c4dff', names: ['Flappy', 'Beaky', 'Skylo', 'Pterri'] },
];

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function fillStroke(ctx, fill, lw = 4, stroke = INK) {
  ctx.fillStyle = fill;
  ctx.fill();
  if (lw > 0) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

export function fsRR(ctx, x, y, w, h, r, fill, lw = 4, stroke = INK) {
  rr(ctx, x, y, w, h, r);
  fillStroke(ctx, fill, lw, stroke);
}

export function fsEllipse(ctx, x, y, rx, ry, fill, lw = 0, stroke = INK, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU);
  fillStroke(ctx, fill, lw, stroke);
}

export function outlinedText(ctx, text, x, y, {
  size = 24, fill = '#fff6e3', stroke = INK, lw = 6, align = 'center', weight = 900,
  baseline = 'middle', font = null,
} = {}) {
  ctx.save();
  ctx.font = `${weight} ${size}px ${font || "'Outfit Variable', 'Outfit', 'Arial Rounded MT Bold', sans-serif"}`;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  if (lw > 0) {
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function heartPath(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.82);
  ctx.bezierCurveTo(x - s * 1.15, y + s * 0.08, x - s * 0.92, y - s * 0.78, x - s * 0.34, y - s * 0.78);
  ctx.bezierCurveTo(x - s * 0.1, y - s * 0.78, x, y - s * 0.58, x, y - s * 0.44);
  ctx.bezierCurveTo(x, y - s * 0.58, x + s * 0.1, y - s * 0.78, x + s * 0.34, y - s * 0.78);
  ctx.bezierCurveTo(x + s * 0.92, y - s * 0.78, x + s * 1.15, y + s * 0.08, x, y + s * 0.82);
  ctx.closePath();
}

export function drawHeart(ctx, x, y, s, fill = '#ff5b48', lw = 3.5) {
  heartPath(ctx, x, y, s);
  fillStroke(ctx, fill, lw);
}

function starPath(ctx, x, y, points, outer, inner, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rot + (i * Math.PI) / points;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// ---------------------------------------------------------------------------
// Food icons (centered on 0,0; designed for a 48px box)
// ---------------------------------------------------------------------------
export function drawItem(ctx, kind, x, y, size = 44, opts = {}) {
  const s = size / 48;
  ctx.save();
  ctx.translate(x, y);
  if (opts.rot) ctx.rotate(opts.rot);
  ctx.scale(s * (opts.flip ? -1 : 1), s);
  if (opts.alpha != null) ctx.globalAlpha *= opts.alpha;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const lw = 3.6;

  if (kind === 'burger') {
    // lettuce frill
    ctx.beginPath();
    ctx.moveTo(-21, 0);
    ctx.quadraticCurveTo(-25, 6, -18, 8);
    ctx.quadraticCurveTo(-12, 13, -6, 8);
    ctx.quadraticCurveTo(0, 13, 6, 8);
    ctx.quadraticCurveTo(12, 13, 18, 8);
    ctx.quadraticCurveTo(25, 5, 21, 0);
    ctx.closePath();
    fillStroke(ctx, '#6cc551', lw);
    // patty
    fsRR(ctx, -21, -2, 42, 10, 5, '#7a4226', lw);
    // cheese
    ctx.beginPath();
    ctx.moveTo(-20, -3);
    ctx.lineTo(20, -3);
    ctx.lineTo(14, 3);
    ctx.lineTo(8, -1);
    ctx.lineTo(2, 5);
    ctx.lineTo(-5, -1);
    ctx.lineTo(-12, 4);
    ctx.closePath();
    fillStroke(ctx, '#ffd23f', lw);
    // top bun
    ctx.beginPath();
    ctx.moveTo(-21, -2);
    ctx.bezierCurveTo(-22, -22, 22, -22, 21, -2);
    ctx.closePath();
    fillStroke(ctx, '#f2a84b', lw);
    // sesame seeds
    ctx.fillStyle = '#fff2cc';
    for (const [sx, sy, a] of [[-10, -9, -0.5], [0, -13, 0], [10, -9, 0.5], [-3, -17, 0.2]]) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, 0, 2.6, 1.4, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    // bottom bun
    fsRR(ctx, -19, 10, 38, 11, 6, '#e8a145', lw);
  } else if (kind === 'fries') {
    // fries behind carton
    const sticks = [[-11, -19, -0.16], [-5, -23, -0.05], [2, -25, 0.02], [8, -22, 0.1], [13, -17, 0.2]];
    for (const [fx, fy, rot] of sticks) {
      ctx.save();
      ctx.translate(fx, fy + 12);
      ctx.rotate(rot);
      fsRR(ctx, -3.4, -11, 6.8, 24, 2.4, '#ffd447', 3);
      ctx.restore();
    }
    // carton
    ctx.beginPath();
    ctx.moveTo(-16, 0);
    ctx.lineTo(16, 0);
    ctx.lineTo(12, 21);
    ctx.lineTo(-12, 21);
    ctx.closePath();
    fillStroke(ctx, '#ef4b3f', lw);
    // stripe + mark
    ctx.beginPath();
    ctx.moveTo(-13.5, 8);
    ctx.lineTo(13.5, 8);
    ctx.lineTo(12.2, 13);
    ctx.lineTo(-12.2, 13);
    ctx.closePath();
    fillStroke(ctx, '#fff4dd', 0);
    // little golden arches-ish zigzag
    ctx.beginPath();
    ctx.moveTo(-6, 17);
    ctx.lineTo(-3, 11);
    ctx.lineTo(0, 16);
    ctx.lineTo(3, 11);
    ctx.lineTo(6, 17);
    ctx.strokeStyle = '#ffd447';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  } else if (kind === 'soda') {
    // straw
    ctx.save();
    ctx.translate(3, -10);
    ctx.rotate(0.3);
    fsRR(ctx, -2.6, -18, 5.2, 24, 2.2, '#ef4b3f', 3);
    ctx.beginPath();
    ctx.moveTo(-2.4, -12);
    ctx.lineTo(2.4, -9);
    ctx.moveTo(-2.4, -4);
    ctx.lineTo(2.4, -1);
    ctx.strokeStyle = '#fff4dd';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
    // cup
    ctx.beginPath();
    ctx.moveTo(-13, -9);
    ctx.lineTo(13, -9);
    ctx.lineTo(9.5, 21);
    ctx.lineTo(-9.5, 21);
    ctx.closePath();
    fillStroke(ctx, '#2bb3a6', lw);
    // cup decorative wave
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.quadraticCurveTo(-6, 5, 0, 0);
    ctx.quadraticCurveTo(6, -5, 12, 2);
    ctx.strokeStyle = '#fff4dd';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(-2, 10, 3.2, 0, TAU);
    ctx.arc(4, 12, 2.2, 0, TAU);
    ctx.fill();
    ctx.restore();
    // lid
    fsRR(ctx, -15, -14, 30, 7, 3.5, '#fff4dd', lw);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Backdrop: volcano sky, palms, counter, floor
// ---------------------------------------------------------------------------
function palm(ctx, x, baseY, scale, flip = 1, t = 0) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale * flip, scale);
  const sway = Math.sin(t * 1.3 + x * 0.01) * 0.035;
  ctx.rotate(sway);
  // trunk
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(8, -70, -4, -142);
  ctx.lineTo(8, -144);
  ctx.quadraticCurveTo(22, -70, 8, 0);
  ctx.closePath();
  fillStroke(ctx, '#a8663e', 4.5);
  ctx.strokeStyle = 'rgba(70,35,18,.35)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-7 + i * 1.2, -22 - i * 24);
    ctx.quadraticCurveTo(3, -28 - i * 24, 11 - i * 0.8, -18 - i * 24);
    ctx.stroke();
  }
  // fronds
  const fronds = [
    [-140, -150, -60, -40], [-150, -100, -70, -20], [-135, -60, -40, 0],
    [150, -150, 60, -40], [155, -100, 70, -20], [140, -60, 40, 0], [0, -188, 0, -80],
  ];
  for (const [tx, ty, cx, cy] of fronds) {
    ctx.beginPath();
    ctx.moveTo(0, -142);
    ctx.quadraticCurveTo(cx * 0.45, cy * 0.45 - 190 * 0.1, tx, ty);
    ctx.quadraticCurveTo(cx * 0.52, cy * 0.52 - 190 * 0.1 + 16, 0, -140);
    ctx.closePath();
    fillStroke(ctx, '#2f9e6d', 4.5);
    ctx.beginPath();
    ctx.moveTo(2, -146);
    ctx.quadraticCurveTo(cx * 0.5, cy * 0.5 - 10, tx * 0.92, ty + 2);
    ctx.strokeStyle = 'rgba(15,80,55,.45)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  // coconuts
  fsEllipse(ctx, -7, -135, 8, 8, '#7a4226', 3.5);
  fsEllipse(ctx, 6, -131, 7.5, 7.5, '#8d4d2d', 3.5);
  ctx.restore();
}

export function drawBackdrop(ctx, t, theme = 'volcano') {
  if (theme === 'jungle') return drawJungleBackdrop(ctx, t);
  if (theme === 'cove') return drawCoveBackdrop(ctx, t);
  return drawVolcanoBackdrop(ctx, t);
}

function drawVolcanoBackdrop(ctx, t) {
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 230);
  sky.addColorStop(0, '#ff9d6a');
  sky.addColorStop(0.45, '#ffbe72');
  sky.addColorStop(1, '#ffe2a6');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 230);

  // sun glow
  const sunGlow = ctx.createRadialGradient(690, 104, 10, 690, 104, 160);
  sunGlow.addColorStop(0, 'rgba(255,246,200,0.9)');
  sunGlow.addColorStop(0.45, 'rgba(255,225,150,0.35)');
  sunGlow.addColorStop(1, 'rgba(255,225,150,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(500, 0, 400, 250);
  fsEllipse(ctx, 690, 104, 46, 46, '#fff3c4', 0);
  ctx.globalAlpha = 0.45;
  fsEllipse(ctx, 690, 104, 60, 60, 'rgba(255,246,206,0.35)', 0);
  ctx.globalAlpha = 1;

  // clouds
  const cloud = (x, y, s, a = 0.6) => {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff1dc';
    for (const [dx, dy, r] of [[-34, 4, 20], [-8, -8, 27], [22, 0, 22], [46, 7, 15], [4, 10, 24]]) {
      ctx.beginPath();
      ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  };
  cloud(250 + Math.sin(t * 0.14) * 10, 86, 0.85, 0.62);
  cloud(1210 + Math.sin(t * 0.1 + 2) * 12, 74, 0.7, 0.5);
  cloud(430 + Math.sin(t * 0.12 + 1) * 8, 54, 0.55, 0.4);

  // volcano
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(890, 210);
  ctx.lineTo(1030, 76);
  ctx.lineTo(1068, 92);
  ctx.lineTo(1098, 76);
  ctx.lineTo(1290, 214);
  ctx.closePath();
  const vg = ctx.createLinearGradient(900, 80, 1240, 215);
  vg.addColorStop(0, '#b0525e');
  vg.addColorStop(0.6, '#8f4359');
  vg.addColorStop(1, '#c66c57');
  fillStroke(ctx, vg, 5);
  // lava
  ctx.beginPath();
  ctx.moveTo(1044, 88);
  ctx.quadraticCurveTo(1052, 112, 1030, 128);
  ctx.quadraticCurveTo(1046, 140, 1026, 160);
  ctx.lineTo(1042, 154);
  ctx.quadraticCurveTo(1062, 134, 1050, 122);
  ctx.quadraticCurveTo(1074, 106, 1070, 90);
  ctx.closePath();
  fillStroke(ctx, '#ffb03b', 3.5);
  ctx.beginPath();
  ctx.moveTo(1100, 88);
  ctx.quadraticCurveTo(1120, 110, 1150, 116);
  ctx.strokeStyle = '#ffb03b';
  ctx.lineWidth = 5;
  ctx.stroke();
  // smoke
  for (let i = 0; i < 3; i++) {
    const sy = 62 - i * 15 - ((t * 8 + i * 7) % 14);
    ctx.globalAlpha = 0.5 - i * 0.11;
    fsEllipse(ctx, 1054 + i * 10 + Math.sin(t * 0.8 + i) * 5, sy, 15 + i * 4, 12 + i * 3, '#f6dcc8', 0);
  }
  ctx.restore();

  // distant mountains
  ctx.beginPath();
  ctx.moveTo(0, 208);
  ctx.lineTo(110, 138);
  ctx.lineTo(200, 188);
  ctx.lineTo(310, 126);
  ctx.lineTo(430, 192);
  ctx.lineTo(520, 158);
  ctx.lineTo(610, 205);
  ctx.lineTo(0, 220);
  ctx.closePath();
  fillStroke(ctx, '#d6765a', 5);
  ctx.beginPath();
  ctx.moveTo(80, 208);
  ctx.lineTo(210, 164);
  ctx.lineTo(360, 208);
  ctx.closePath();
  fillStroke(ctx, '#c26258', 4);
  // snow caps
  ctx.beginPath();
  ctx.moveTo(310, 126);
  ctx.lineTo(338, 157);
  ctx.lineTo(320, 152);
  ctx.lineTo(306, 166);
  ctx.lineTo(286, 154);
  ctx.closePath();
  fillStroke(ctx, '#fff1df', 3.5);

  // palm trees on the edges
  palm(ctx, 66, 214, 0.82, 1, t);
  palm(ctx, 1218, 216, 0.78, -1, t + 2);

  // warm horizon haze
  const haze = ctx.createLinearGradient(0, 150, 0, 215);
  haze.addColorStop(0, 'rgba(255,220,160,0)');
  haze.addColorStop(1, 'rgba(255,224,170,0.55)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 140, W, 76);
}

function softCloud(ctx, x, y, s, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[-36, 6, 20], [-10, -8, 28], [22, 0, 23], [48, 8, 16], [4, 11, 25]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function canopyRow(ctx, baseY, color, step, amp, seed) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-step, 236);
  let i = 0;
  for (let x = -step; x <= W + step; x += step, i++) {
    const r = step * 0.64 + Math.sin(i * 1.9 + seed) * step * 0.12;
    const cy = baseY + Math.sin(i * 2.7 + seed) * amp;
    ctx.lineTo(x - r, cy);
    ctx.arc(x, cy, r, Math.PI, TAU, false);
  }
  ctx.lineTo(W + step, 236);
  ctx.closePath();
  ctx.fill();
}

function bigLeaf(ctx, x, y, len, width, angle, color, rib = '#0f3b2b') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.28, -width, len * 0.74, -width * 0.82, len, 0);
  ctx.bezierCurveTo(len * 0.74, width * 0.82, len * 0.28, width, 0, 0);
  ctx.closePath();
  fillStroke(ctx, color, 4.5, '#12352a');
  ctx.strokeStyle = rib;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(4, 0);
  ctx.lineTo(len - 6, 0);
  for (let i = 1; i <= 4; i++) {
    const px = (len * i) / 5;
    ctx.moveTo(px, 0);
    ctx.lineTo(px + len * 0.11, -width * 0.56);
    ctx.moveTo(px, 0);
    ctx.lineTo(px + len * 0.11, width * 0.56);
  }
  ctx.stroke();
  ctx.restore();
}

function hangingVine(ctx, x, len, t, seed = 0) {
  ctx.save();
  ctx.strokeStyle = '#1d6b4c';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  const sway = Math.sin(t * 0.9 + seed) * 12;
  ctx.beginPath();
  ctx.moveTo(x, -4);
  ctx.quadraticCurveTo(x + sway * 0.4, len * 0.5, x + sway, len);
  ctx.stroke();
  ctx.fillStyle = '#2f8f60';
  ctx.strokeStyle = '#123e2c';
  ctx.lineWidth = 2.5;
  for (let i = 1; i <= 4; i++) {
    const k = i / 5;
    const px = x + sway * k * k + (i % 2 ? 9 : -9);
    const py = len * k;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((i % 2 ? 1 : -1) * 0.7 + Math.sin(t + seed) * 0.08);
    ctx.beginPath();
    ctx.ellipse(8, 0, 13, 6.5, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawJungleBackdrop(ctx, t) {
  // bright canopy sky
  const sky = ctx.createLinearGradient(0, 0, 0, 230);
  sky.addColorStop(0, '#3db3a0');
  sky.addColorStop(0.45, '#8fe0bd');
  sky.addColorStop(1, '#eef9cb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 230);

  // sun + soft rays
  const sunX = 640;
  const sunY = 92;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 190);
  glow.addColorStop(0, 'rgba(255,252,214,0.95)');
  glow.addColorStop(0.4, 'rgba(255,246,190,0.4)');
  glow.addColorStop(1, 'rgba(255,246,190,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 200, 0, 400, 260);
  ctx.save();
  ctx.translate(sunX, sunY);
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#fff8d2';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(TAU / 8 + Math.sin(t * 0.2 + i) * 0.02);
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(210, -26);
    ctx.lineTo(210, 26);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  fsEllipse(ctx, sunX, sunY, 46, 46, '#fff6cf', 0);

  // clouds
  softCloud(ctx, 208 + Math.sin(t * 0.12) * 12, 76, 0.85, '#f2fff2', 0.55);
  softCloud(ctx, 1110 + Math.sin(t * 0.1 + 2) * 14, 62, 0.7, '#f2fff2', 0.45);
  softCloud(ctx, 430 + Math.sin(t * 0.14 + 1) * 8, 42, 0.5, '#f2fff2', 0.35);

  // birds gliding
  ctx.strokeStyle = 'rgba(28, 82, 66, 0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const bx = ((t * 26 + i * 230) % 1400) - 80;
    const by = 52 + i * 22 + Math.sin(t * 1.4 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(bx - 12, by);
    ctx.quadraticCurveTo(bx - 5, by - 8, bx, by);
    ctx.quadraticCurveTo(bx + 5, by - 8, bx + 12, by);
    ctx.stroke();
  }

  // layered jungle canopy
  canopyRow(ctx, 148, '#7acfa8', 92, 12, 1.2);
  canopyRow(ctx, 166, '#4bb08d', 76, 11, 3.4);
  canopyRow(ctx, 186, '#2f9378', 64, 9, 5.6);

  // waterfall cliff on the right
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(908, 232);
  ctx.lineTo(940, 148);
  ctx.lineTo(1000, 92);
  ctx.lineTo(1062, 66);
  ctx.lineTo(1124, 84);
  ctx.lineTo(1172, 62);
  ctx.lineTo(1240, 106);
  ctx.lineTo(1290, 130);
  ctx.lineTo(1290, 232);
  ctx.closePath();
  const cg = ctx.createLinearGradient(950, 70, 1240, 230);
  cg.addColorStop(0, '#5c8d74');
  cg.addColorStop(0.55, '#3d6e5c');
  cg.addColorStop(1, '#2b5147');
  fillStroke(ctx, cg, 5, '#1b3a31');
  // cliff ledges
  ctx.strokeStyle = 'rgba(20, 58, 46, 0.45)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1018, 112);
  ctx.quadraticCurveTo(1080, 130, 1146, 104);
  ctx.moveTo(1006, 158);
  ctx.quadraticCurveTo(1090, 176, 1186, 146);
  ctx.moveTo(990, 198);
  ctx.quadraticCurveTo(1110, 214, 1238, 182);
  ctx.stroke();
  // waterfall
  const fallX = 1048;
  const fallTop = 74;
  const fallBot = 220;
  const fallGrad = ctx.createLinearGradient(0, fallTop, 0, fallBot);
  fallGrad.addColorStop(0, '#d9fbff');
  fallGrad.addColorStop(0.55, '#8fe3ea');
  fallGrad.addColorStop(1, '#e8fdff');
  ctx.beginPath();
  ctx.moveTo(fallX, fallTop);
  ctx.quadraticCurveTo(fallX + 20, 110, fallX + 22, fallBot);
  ctx.lineTo(fallX - 26, fallBot);
  ctx.quadraticCurveTo(fallX - 22, 120, fallX, fallTop);
  ctx.closePath();
  fillStroke(ctx, fallGrad, 4.5, '#2f6b70');
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3.5;
  for (let i = 0; i < 4; i++) {
    const off = ((t * 90 + i * 37) % 130);
    const px = fallX - 12 + i * 8;
    ctx.beginPath();
    ctx.moveTo(px, fallTop + 10 + off * 0.55);
    ctx.lineTo(px + 2, Math.min(fallBot - 8, fallTop + 34 + off * 0.9));
    ctx.stroke();
  }
  // mist puffs at the base
  for (let i = 0; i < 5; i++) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.3);
    ctx.globalAlpha = 0.42 + pulse * 0.25;
    fsEllipse(ctx, fallX - 46 + i * 24 + Math.sin(t + i) * 6, 216 - (i % 2) * 6, 22 + pulse * 6, 12 + pulse * 3, '#f2fffb', 0);
  }
  ctx.restore();

  // warm sunlight sparkles through leaves
  ctx.save();
  for (let i = 0; i < 8; i++) {
    const fx = 360 + ((i * 173 + t * 14) % 500);
    const fy = 130 + Math.sin(t * 1.4 + i * 2.1) * 26 + (i % 3) * 12;
    const a = 0.35 + 0.35 * Math.sin(t * 2.2 + i);
    ctx.globalAlpha = Math.max(0.08, a);
    const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, 12);
    fg.addColorStop(0, 'rgba(255, 250, 180, 0.9)');
    fg.addColorStop(1, 'rgba(255, 250, 180, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fx, fy, 12, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // hanging vines from the top
  hangingVine(ctx, 184, 108, t, 0.4);
  hangingVine(ctx, 782, 90, t, 2.1);
  hangingVine(ctx, 1226, 116, t, 4.4);

  // framing jungle leaves in the corners
  bigLeaf(ctx, -18, 234, 168, 46, -0.52 + Math.sin(t * 1.1) * 0.018, '#2c9a63');
  bigLeaf(ctx, 14, 238, 142, 40, -1.12 + Math.sin(t * 1.1 + 1) * 0.02, '#3fb06c');
  bigLeaf(ctx, 1298, 234, 168, 46, Math.PI + 0.52 - Math.sin(t * 1.1) * 0.018, '#2c9a63');
  bigLeaf(ctx, 1266, 238, 142, 40, Math.PI + 1.12 - Math.sin(t * 1.1 + 1) * 0.02, '#3fb06c');
  // little leafy bush tops near the horizon edges
  palm(ctx, 56, 226, 0.82, 1, t);

  // light green horizon haze
  const haze = ctx.createLinearGradient(0, 148, 0, 218);
  haze.addColorStop(0, 'rgba(232, 252, 205, 0)');
  haze.addColorStop(1, 'rgba(232, 252, 205, 0.42)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 140, W, 80);
}

function crystal(ctx, x, y, w, h, color, tilt = 0, pulse = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.shadowColor = color;
  ctx.shadowBlur = 22 + pulse * 10;
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(w * 0.52, -h * 0.38);
  ctx.lineTo(w * 0.36, 0);
  ctx.lineTo(-w * 0.36, 0);
  ctx.lineTo(-w * 0.52, -h * 0.38);
  ctx.closePath();
  fillStroke(ctx, color, 4, '#241f4f');
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(w * 0.52, -h * 0.38);
  ctx.lineTo(0, -h * 0.24);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(-w * 0.52, -h * 0.38);
  ctx.lineTo(0, -h * 0.24);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fill();
  ctx.restore();
}

function palmSilhouette(ctx, x, baseY, scale, flip, color, t) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale * flip, scale);
  ctx.rotate(Math.sin(t * 1.1 + x * 0.01) * 0.03);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.quadraticCurveTo(10, -80, -2, -150);
  ctx.lineTo(7, -150);
  ctx.quadraticCurveTo(22, -80, 8, 0);
  ctx.closePath();
  ctx.fill();
  for (const [tx, ty, cx, cy] of [
    [-122, -162, -55, -40], [-132, -110, -70, -15], [-110, -66, -45, 6],
    [112, -166, 55, -45], [126, -116, 70, -20], [106, -70, 45, 6], [0, -196, 0, -80],
  ]) {
    ctx.beginPath();
    ctx.moveTo(0, -150);
    ctx.quadraticCurveTo(cx * 0.45, cy * 0.45 - 15, tx, ty);
    ctx.quadraticCurveTo(cx * 0.5, cy * 0.5 - 1, 0, -148);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function coveLighthouse(ctx, x, baseY, t) {
  ctx.save();
  ctx.translate(x, baseY);
  // rotating beam
  ctx.save();
  ctx.rotate(-0.28 + Math.sin(t * 0.55) * 0.55);
  const beam = ctx.createLinearGradient(0, 0, 380, 0);
  beam.addColorStop(0, 'rgba(255, 240, 170, 0.5)');
  beam.addColorStop(1, 'rgba(255, 240, 170, 0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.lineTo(390, -140);
  ctx.lineTo(390, -36);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // tower
  ctx.beginPath();
  ctx.moveTo(-17, 0);
  ctx.lineTo(-11, -84);
  ctx.lineTo(11, -84);
  ctx.lineTo(17, 0);
  ctx.closePath();
  fillStroke(ctx, '#fff4e9', 4.5, '#202655');
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#ef5b6f';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-22, -14 - i * 27);
    ctx.lineTo(22, -22 - i * 27);
    ctx.lineTo(22, -11 - i * 27);
    ctx.lineTo(-22, -3 - i * 27);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // gallery + lantern
  fsRR(ctx, -17, -90, 34, 8, 4, '#2b3266', 4);
  const glow = ctx.createRadialGradient(0, -105, 2, 0, -105, 46);
  glow.addColorStop(0, 'rgba(255, 244, 178, 0.95)');
  glow.addColorStop(1, 'rgba(255, 244, 178, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -105, 46, 0, TAU);
  ctx.fill();
  fsRR(ctx, -12, -116, 24, 25, 5, '#ffe9a2', 4);
  ctx.strokeStyle = '#2b3266';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -114);
  ctx.lineTo(0, -93);
  ctx.stroke();
  // cap
  ctx.beginPath();
  ctx.moveTo(-16, -116);
  ctx.lineTo(0, -136);
  ctx.lineTo(16, -116);
  ctx.closePath();
  fillStroke(ctx, '#ef5b6f', 4.5, '#202655');
  // door
  fsRR(ctx, -6, -20, 12, 20, 6, '#3b305e', 3.5);
  ctx.restore();
}

function drawCoveBackdrop(ctx, t) {
  // twilight sky
  const sky = ctx.createLinearGradient(0, 0, 0, 230);
  sky.addColorStop(0, '#252b6b');
  sky.addColorStop(0.38, '#5d4aa5');
  sky.addColorStop(0.7, '#d175b4');
  sky.addColorStop(1, '#ffc58f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 230);

  // stars
  ctx.save();
  for (let i = 0; i < 34; i++) {
    const sx = (i * 197 + 43) % W;
    const sy = 8 + ((i * 89) % 96);
    const tw = 0.35 + 0.55 * Math.abs(Math.sin(t * 1.3 + i * 1.7));
    ctx.globalAlpha = tw;
    ctx.fillStyle = i % 4 === 0 ? '#ffe9a8' : '#f4f0ff';
    const r = i % 5 === 0 ? 2.2 : 1.5;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, TAU);
    ctx.fill();
    if (i % 7 === 0) {
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx - 6, sy); ctx.lineTo(sx + 6, sy);
      ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6);
      ctx.stroke();
    }
  }
  ctx.restore();

  // glowing moon
  const mx = 642;
  const my = 78;
  const mg = ctx.createRadialGradient(mx, my, 12, mx, my, 190);
  mg.addColorStop(0, 'rgba(255, 245, 205, 0.72)');
  mg.addColorStop(0.45, 'rgba(255, 210, 190, 0.28)');
  mg.addColorStop(1, 'rgba(255, 210, 190, 0)');
  ctx.fillStyle = mg;
  ctx.fillRect(mx - 200, 0, 400, 270);
  fsEllipse(ctx, mx, my, 46, 46, '#fff2c8', 0);
  ctx.fillStyle = 'rgba(216, 178, 152, 0.55)';
  ctx.beginPath();
  ctx.arc(mx - 16, my - 12, 9, 0, TAU);
  ctx.arc(mx + 12, my + 8, 12, 0, TAU);
  ctx.arc(mx - 6, my + 22, 6, 0, TAU);
  ctx.arc(mx + 24, my - 18, 5, 0, TAU);
  ctx.fill();

  // dusk clouds
  softCloud(ctx, 216 + Math.sin(t * 0.11) * 12, 84, 0.9, '#f6b7cf', 0.35);
  softCloud(ctx, 1090 + Math.sin(t * 0.13 + 2) * 12, 70, 0.75, '#e9a9d6', 0.32);
  softCloud(ctx, 450 + Math.sin(t * 0.12 + 1) * 8, 48, 0.55, '#ffd1c4', 0.26);

  // sea
  const sea = ctx.createLinearGradient(0, 154, 0, 232);
  sea.addColorStop(0, '#2d6fa6');
  sea.addColorStop(0.45, '#3b9db6');
  sea.addColorStop(1, '#7fded2');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 154, W, 78);
  ctx.fillStyle = 'rgba(255, 230, 190, 0.5)';
  ctx.fillRect(0, 154, W, 3);
  // moon glitter path
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const gx = mx - 70 + ((i * 113) % 140);
    const gy = 160 + i * 5.4;
    const gw = 30 + Math.sin(t * 1.7 + i * 1.9) * 12;
    ctx.globalAlpha = 0.28 + 0.25 * Math.sin(t * 2 + i);
    ctx.fillStyle = '#fff3c8';
    rr(ctx, gx - gw / 2, gy, gw, 3.2, 1.6);
    ctx.fill();
  }
  // wave highlights
  ctx.strokeStyle = 'rgba(230, 252, 255, 0.38)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const wy = 172 + i * 9;
    const off = (t * (12 + i * 2)) % 180;
    for (let x = -180 + off; x < W; x += 200) {
      ctx.beginPath();
      ctx.moveTo(x, wy);
      ctx.quadraticCurveTo(x + 26, wy - 4, x + 52, wy);
      ctx.stroke();
    }
  }
  ctx.restore();

  // left island with lighthouse
  ctx.beginPath();
  ctx.moveTo(0, 220);
  ctx.lineTo(28, 196);
  ctx.lineTo(86, 188);
  ctx.lineTo(138, 196);
  ctx.lineTo(196, 214);
  ctx.lineTo(238, 232);
  ctx.lineTo(0, 232);
  ctx.closePath();
  fillStroke(ctx, '#2a2f63', 4.5, '#191d45');
  coveLighthouse(ctx, 116, 194, t);

  // right crystal cliffs
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(926, 232);
  ctx.lineTo(958, 172);
  ctx.lineTo(1002, 136);
  ctx.lineTo(1058, 142);
  ctx.lineTo(1104, 110);
  ctx.lineTo(1172, 126);
  ctx.lineTo(1218, 104);
  ctx.lineTo(1290, 142);
  ctx.lineTo(1290, 232);
  ctx.closePath();
  const rg = ctx.createLinearGradient(960, 110, 1240, 232);
  rg.addColorStop(0, '#4a4c92');
  rg.addColorStop(0.55, '#363a78');
  rg.addColorStop(1, '#272b5c');
  fillStroke(ctx, rg, 5, '#1b1e48');
  const pulse = Math.sin(t * 1.6);
  crystal(ctx, 982, 194, 34, 70, '#8df2ff', -0.24, pulse);
  crystal(ctx, 1022, 200, 26, 52, '#c39bff', 0.18, -pulse);
  crystal(ctx, 1076, 190, 34, 76, '#ff9bd1', -0.1, pulse);
  crystal(ctx, 1128, 196, 28, 58, '#8df2ff', 0.28, -pulse);
  crystal(ctx, 1186, 188, 42, 92, '#c39bff', -0.16, pulse);
  crystal(ctx, 1236, 200, 30, 64, '#8df2ff', 0.12, -pulse);
  crystal(ctx, 1268, 210, 22, 44, '#ff9bd1', -0.3, pulse);
  ctx.restore();

  // drifting crystal sparkles
  ctx.save();
  for (let i = 0; i < 9; i++) {
    const fx = 950 + ((i * 47 + t * 10) % 320);
    const fy = 110 + Math.sin(t * 1.5 + i * 1.8) * 24 + (i % 3) * 14;
    ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t * 2.4 + i);
    ctx.fillStyle = i % 2 ? '#c8fbff' : '#ffd7f0';
    const s = 3 + (i % 3) * 1.2;
    ctx.beginPath();
    ctx.moveTo(fx, fy - s);
    ctx.lineTo(fx + s * 0.7, fy);
    ctx.lineTo(fx, fy + s);
    ctx.lineTo(fx - s * 0.7, fy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // palm silhouettes
  palmSilhouette(ctx, 38, 226, 0.82, 1, '#1d2350', t);
  palmSilhouette(ctx, 1250, 228, 0.78, -1, '#1d2350', t + 2);

  // warm dusk haze
  const haze = ctx.createLinearGradient(0, 140, 0, 214);
  haze.addColorStop(0, 'rgba(255, 194, 158, 0)');
  haze.addColorStop(1, 'rgba(255, 205, 168, 0.36)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 134, W, 82);
}

const FLOOR_PALETTES = {
  volcano: {
    base: '#f8e8c9', alt: '#bfe3d0', edge: '#1a5753', edgeHi: 'rgba(255, 240, 210, 0.35)',
    mat: '#ef8e6c', matStroke: '#8a3c23', matLine: 'rgba(255, 244, 220, 0.7)', matText: '#fff4dc', star: '#ffe27a', motif: null,
  },
  jungle: {
    base: '#f5edcd', alt: '#a9d98f', edge: '#1e5b3d', edgeHi: 'rgba(240, 255, 220, 0.35)',
    mat: '#f2a23b', matStroke: '#6e3a10', matLine: 'rgba(255, 249, 232, 0.65)', matText: '#fff9e8', star: '#245c3d', motif: 'leaf',
  },
  cove: {
    base: '#fdebd0', alt: '#a9e3e0', edge: '#2a5b91', edgeHi: 'rgba(235, 250, 255, 0.4)',
    mat: '#8a76e8', matStroke: '#3d2a80', matLine: 'rgba(255, 244, 220, 0.65)', matText: '#fff6e3', star: '#ffd166', motif: 'shell',
  },
};

function floorMotif(ctx, kind, x, y, row, col) {
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'leaf') {
    const rot = ((row * 3 + col * 5) % 7) * 0.4;
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(31, 97, 62, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 8, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 70, 45, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(14, 0);
    ctx.stroke();
  } else if (kind === 'shell') {
    ctx.rotate(((row + col) % 5) * 0.5);
    ctx.strokeStyle = 'rgba(32, 107, 128, 0.24)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.quadraticCurveTo(i * 4, -2, i * 9, -10);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 7, 11, Math.PI, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawFloor(ctx, theme = 'volcano') {
  const pal = FLOOR_PALETTES[theme] || FLOOR_PALETTES.volcano;
  // diner checkerboard
  const y0 = FLOOR_TOP;
  const tile = 68;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, y0, W, H - y0);
  ctx.clip();
  ctx.fillStyle = pal.base;
  ctx.fillRect(0, y0, W, H - y0);
  ctx.fillStyle = pal.alt;
  for (let row = 0; row * tile < H - y0 + tile; row++) {
    for (let col = -1; col * tile < W + tile; col++) {
      if ((row + col) % 2 === 0) {
        const tx = col * tile;
        const ty = y0 + row * tile;
        ctx.fillRect(tx, ty, tile, tile);
        if (pal.motif && (row * 7 + col * 3) % 3 === 0) floorMotif(ctx, pal.motif, tx + tile / 2, ty + tile / 2, row, col);
      }
    }
  }
  ctx.strokeStyle = 'rgba(43, 26, 19, 0.07)';
  ctx.lineWidth = 2;
  for (let row = 0; row * tile < H - y0 + tile; row++) {
    ctx.beginPath();
    ctx.moveTo(0, y0 + row * tile);
    ctx.lineTo(W, y0 + row * tile);
    ctx.stroke();
  }
  for (let col = 0; col * tile < W + tile; col++) {
    ctx.beginPath();
    ctx.moveTo(col * tile, y0);
    ctx.lineTo(col * tile, H);
    ctx.stroke();
  }
  // floor edge shading
  const shade = ctx.createLinearGradient(0, y0, 0, y0 + 70);
  shade.addColorStop(0, 'rgba(60, 30, 15, 0.28)');
  shade.addColorStop(1, 'rgba(60, 30, 15, 0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, y0, W, 70);
  const vign = ctx.createRadialGradient(W / 2, 470, 160, W / 2, 500, 700);
  vign.addColorStop(0, 'rgba(40, 20, 10, 0)');
  vign.addColorStop(1, 'rgba(40, 20, 10, 0.28)');
  ctx.fillStyle = vign;
  ctx.fillRect(0, y0, W, H - y0);
  ctx.restore();

  // top border between counter and floor
  ctx.fillStyle = pal.edge;
  ctx.fillRect(0, FLOOR_TOP, W, 7);
  ctx.fillStyle = pal.edgeHi;
  ctx.fillRect(0, FLOOR_TOP, W, 2);

  // center mat
  ctx.save();
  const mx = 640;
  const my = 470;
  ctx.globalAlpha = 0.94;
  fsRR(ctx, mx - 196, my - 54, 392, 108, 26, pal.mat, 5);
  ctx.setLineDash([12, 9]);
  rr(ctx, mx - 178, my - 38, 356, 76, 18);
  ctx.strokeStyle = pal.matLine;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.translate(mx, my - 3);
  starPath(ctx, -152, 0, 5, 14, 6);
  fillStroke(ctx, pal.star, 3.5);
  starPath(ctx, 152, 0, 5, 14, 6);
  fillStroke(ctx, pal.star, 3.5);
  outlinedText(ctx, 'ORDER UP!', 0, 2, { size: 31, fill: pal.matText, stroke: pal.matStroke, lw: 6 });
  ctx.restore();
  ctx.restore();
}

const COUNTER_PALETTES = {
  volcano: { front: '#228f8d', stripe: 'rgba(15, 75, 73, 0.55)', sign: '#ffd166', signText: '#7a2c1d', star: '#ff6b4a', top0: '#fff0d2', top1: '#f4d39d', grain: 'rgba(160, 105, 55, 0.35)' },
  jungle: { front: '#2f7d4e', stripe: 'rgba(15, 70, 38, 0.5)', sign: '#ffe08a', signText: '#4f3512', star: '#e8503a', top0: '#fff3d8', top1: '#e8cf9a', grain: 'rgba(120, 85, 40, 0.32)' },
  cove: { front: '#4a55a8', stripe: 'rgba(25, 30, 95, 0.5)', sign: '#ffd166', signText: '#3d2a70', star: '#ff8ec4', top0: '#fff2e2', top1: '#f2d1b4', grain: 'rgba(150, 100, 85, 0.32)' },
};

export function drawCounter(ctx, theme = 'volcano') {
  const pal = COUNTER_PALETTES[theme] || COUNTER_PALETTES.volcano;
  // drop shadow on floor
  ctx.save();
  ctx.fillStyle = 'rgba(35, 18, 10, 0.22)';
  rr(ctx, 44, 286, 1192, 18, 9);
  ctx.fill();
  // front panel
  fsRR(ctx, 34, 244, 1212, 44, 12, pal.front, 5.5);
  // front inset highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(54, 254);
  ctx.lineTo(1226, 254);
  ctx.stroke();
  // panel stripes
  ctx.fillStyle = pal.stripe;
  for (const px of [86, 150, 1170, 1210]) {
    rr(ctx, px, 260, 5, 22, 2.5);
    ctx.fill();
  }
  // center sign
  fsRR(ctx, 468, 251, 344, 32, 11, pal.sign, 4);
  ctx.save();
  starPath(ctx, 492, 267, 5, 8, 3.6);
  fillStroke(ctx, pal.star, 2.5);
  starPath(ctx, 788, 267, 5, 8, 3.6);
  fillStroke(ctx, pal.star, 2.5);
  ctx.restore();
  outlinedText(ctx, 'RAWR & ORDER', 640, 267, { size: 19, fill: pal.signText, stroke: 'rgba(0,0,0,0)', lw: 0, weight: 900 });

  // counter top slab
  const tg = ctx.createLinearGradient(0, 196, 0, 252);
  tg.addColorStop(0, pal.top0);
  tg.addColorStop(1, pal.top1);
  fsRR(ctx, 24, 199, 1232, 52, 15, tg, 5.5);
  // wood grain / highlight
  ctx.strokeStyle = pal.grain;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [gx, gy, gw] of [[80, 220, 80], [330, 237, 110], [600, 218, 70], [880, 238, 100], [1130, 220, 70]]) {
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + gw * 0.5, gy - 4, gx + gw, gy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(54, 207);
  ctx.lineTo(1226, 207);
  ctx.stroke();
  // chrome strip
  fsRR(ctx, 34, 246, 1212, 8, 4, '#c8d6d8', 4);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Customers (drawn from the chest up behind the counter)
// ---------------------------------------------------------------------------
function customerEyes(ctx, lx, rx, y, mood, size = 8.2, look = 1) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (mood === 'happy') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.3;
    for (const x of [lx, rx]) {
      ctx.beginPath();
      ctx.moveTo(x - size * 0.85, y + 2);
      ctx.quadraticCurveTo(x, y - size * 1.05, x + size * 0.85, y + 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }
  for (const x of [lx, rx]) {
    const white = mood === 'impatient' ? '#fff2d8' : '#fffaf0';
    fsEllipse(ctx, x, y, size, size * 1.08, white, 3.4);
    if (mood === 'impatient') {
      ctx.fillStyle = '#e2b677';
      ctx.beginPath();
      ctx.ellipse(x, y - size * 0.45, size * 0.92, size * 0.75, 0, Math.PI, TAU);
      ctx.fill();
    }
    const px = x + (x < 0 ? look : -look) * size * 0.18;
    const py = y + size * (mood === 'impatient' ? 0.35 : 0.2);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(px, py, size * (mood === 'angry' ? 0.36 : 0.46), 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px - size * 0.16, py - size * 0.18, size * 0.15, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  if (mood === 'angry') {
    ctx.beginPath();
    ctx.moveTo(lx - size * 1.05, y - size * 1.25);
    ctx.lineTo(lx + size * 0.85, y - size * 0.6);
    ctx.moveTo(rx + size * 1.05, y - size * 1.25);
    ctx.lineTo(rx - size * 0.85, y - size * 0.6);
    ctx.stroke();
  } else if (mood === 'impatient') {
    ctx.beginPath();
    ctx.moveTo(lx - size * 0.8, y - size * 0.35);
    ctx.lineTo(lx + size * 0.8, y - size * 0.35);
    ctx.moveTo(rx - size * 0.8, y - size * 0.35);
    ctx.lineTo(rx + size * 0.8, y - size * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}

function customerMouth(ctx, x, y, w, mood, openColor = '#64292b', teeth = false) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (mood === 'happy') {
    ctx.beginPath();
    ctx.moveTo(x - w, y - 2);
    ctx.quadraticCurveTo(x, y + w * 1.5, x + w, y - 2);
    ctx.closePath();
    fillStroke(ctx, openColor, 3.8);
    ctx.fillStyle = '#ff8c82';
    ctx.beginPath();
    ctx.ellipse(x, y + w * 0.5, w * 0.45, w * 0.28, 0, 0, TAU);
    ctx.fill();
  } else if (mood === 'angry') {
    ctx.beginPath();
    ctx.moveTo(x - w * 0.8, y + 4);
    ctx.quadraticCurveTo(x, y - w * 0.7, x + w * 0.8, y + 4);
    ctx.closePath();
    fillStroke(ctx, openColor, 3.8);
    ctx.strokeStyle = '#fff6e3';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.4, y + 1);
    ctx.lineTo(x - w * 0.25, y + 4);
    ctx.lineTo(x - w * 0.1, y + 1);
    ctx.stroke();
  } else if (mood === 'impatient') {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x - w * 0.5, y - 5, x, y);
    ctx.quadraticCurveTo(x + w * 0.5, y + 5, x + w, y);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(x - w, y - 2);
    ctx.quadraticCurveTo(x, y + w * 0.85, x + w, y - 2);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();
    if (teeth) {
      ctx.fillStyle = '#fffaf0';
      for (const tx of [-w * 0.45, w * 0.45]) {
        ctx.beginPath();
        ctx.moveTo(x + tx - 2.6, y + 2);
        ctx.lineTo(x + tx, y + 8);
        ctx.lineTo(x + tx + 2.6, y + 2);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function customerBlush(ctx, lx, rx, y) {
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#ff7d70';
  ctx.beginPath();
  ctx.ellipse(lx, y, 6.5, 4, 0, 0, TAU);
  ctx.ellipse(rx, y, 6.5, 4, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function customerMoodFx(ctx, mood, t) {
  if (mood === 'impatient') {
    ctx.save();
    const dy = ((t * 22) % 10) * 0.5;
    ctx.beginPath();
    ctx.moveTo(35, -96 + dy);
    ctx.bezierCurveTo(42, -88 + dy, 43, -82 + dy, 35, -81 + dy);
    ctx.bezierCurveTo(27, -82 + dy, 28, -88 + dy, 35, -96 + dy);
    ctx.closePath();
    fillStroke(ctx, '#8fd6ff', 3);
    ctx.restore();
  } else if (mood === 'angry') {
    ctx.save();
    ctx.strokeStyle = '#e33b2e';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sx * 36, -104);
      ctx.lineTo(sx * 44, -110);
      ctx.moveTo(sx * 46, -100);
      ctx.lineTo(sx * 40, -94);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawTrexCustomer(ctx, sp, mood, t) {
  // body
  fsEllipse(ctx, 0, -22, 33, 33, sp.body, 4.6);
  fsEllipse(ctx, 0, -18, 21, 26, sp.belly, 0);
  // arm nubs
  fsEllipse(ctx, -36, -24, 9, 12, sp.body, 4.2, INK, -0.25);
  fsEllipse(ctx, 36, -24, 9, 12, sp.body, 4.2, INK, 0.25);
  // head
  ctx.beginPath();
  ctx.moveTo(-33, -76);
  ctx.bezierCurveTo(-36, -102, -10, -108, 2, -107);
  ctx.bezierCurveTo(28, -106, 37, -92, 36, -76);
  ctx.bezierCurveTo(36, -56, 22, -46, 0, -46);
  ctx.bezierCurveTo(-22, -46, -35, -58, -33, -76);
  ctx.closePath();
  fillStroke(ctx, sp.body, 4.6);
  // belly of jaw
  ctx.beginPath();
  ctx.moveTo(-22, -61);
  ctx.quadraticCurveTo(0, -45, 22, -61);
  ctx.quadraticCurveTo(0, -52, -22, -61);
  ctx.closePath();
  ctx.fillStyle = sp.belly;
  ctx.fill();
  // spots
  ctx.fillStyle = sp.dark;
  ctx.beginPath();
  ctx.arc(-22, -97, 4.5, 0, TAU);
  ctx.arc(-11, -102, 3, 0, TAU);
  ctx.fill();
  // nostrils
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-6, -63, 2.2, 0, TAU);
  ctx.arc(6, -63, 2.2, 0, TAU);
  ctx.fill();
  customerBlush(ctx, -24, 24, -66);
  customerEyes(ctx, -14, 14, -83, mood, 8.5);
  customerMouth(ctx, 0, -57, 13, mood, '#64292b', true);
}

function drawTrikeCustomer(ctx, sp, mood, t) {
  // frill
  ctx.beginPath();
  ctx.moveTo(-20, -58);
  ctx.bezierCurveTo(-50, -62, -52, -88, -36, -92);
  ctx.bezierCurveTo(-44, -112, -20, -122, -10, -106);
  ctx.bezierCurveTo(-2, -124, 22, -122, 22, -104);
  ctx.bezierCurveTo(44, -108, 52, -82, 36, -72);
  ctx.bezierCurveTo(46, -58, 24, -50, 12, -60);
  ctx.closePath();
  fillStroke(ctx, sp.accent, 4.6);
  ctx.beginPath();
  ctx.moveTo(-18, -63);
  ctx.bezierCurveTo(-38, -68, -38, -86, -27, -88);
  ctx.bezierCurveTo(-32, -101, -18, -108, -10, -97);
  ctx.bezierCurveTo(-4, -108, 14, -108, 16, -95);
  ctx.bezierCurveTo(31, -98, 36, -82, 25, -74);
  ctx.bezierCurveTo(31, -63, 20, -58, 12, -66);
  ctx.strokeStyle = 'rgba(255, 244, 220, 0.55)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  for (const [dx, dy] of [[-26, -80], [-12, -95], [4, -99], [20, -88], [0, -74]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, 3.6, 0, TAU);
    ctx.fill();
  }
  // body
  fsEllipse(ctx, 0, -20, 31, 30, sp.body, 4.6);
  fsEllipse(ctx, 0, -16, 20, 23, sp.belly, 0);
  fsEllipse(ctx, -36, -22, 9, 11, sp.body, 4.2, INK, -0.3);
  fsEllipse(ctx, 36, -22, 9, 11, sp.body, 4.2, INK, 0.3);
  // horns behind top of head
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sx * 13, -91);
    ctx.quadraticCurveTo(sx * 20, -103, sx * 27, -112);
    ctx.quadraticCurveTo(sx * 30, -100, sx * 26, -86);
    ctx.closePath();
    fillStroke(ctx, '#fff1d0', 4);
  }
  // head
  fsEllipse(ctx, 0, -72, 29, 25, sp.body, 4.6);
  // beak
  ctx.beginPath();
  ctx.moveTo(-12, -64);
  ctx.quadraticCurveTo(-9, -50, 0, -48);
  ctx.quadraticCurveTo(9, -50, 12, -64);
  ctx.closePath();
  fillStroke(ctx, '#ffe6b0', 4);
  // forehead horn
  ctx.beginPath();
  ctx.moveTo(-5, -92);
  ctx.lineTo(0, -110);
  ctx.lineTo(7, -91);
  ctx.closePath();
  fillStroke(ctx, '#fff1d0', 4);
  // freckles
  ctx.fillStyle = sp.dark;
  ctx.beginPath();
  ctx.arc(-19, -71, 3, 0, TAU);
  ctx.arc(19, -71, 3, 0, TAU);
  ctx.fill();
  customerBlush(ctx, -21, 21, -67);
  customerEyes(ctx, -13, 13, -79, mood, 8.2);
  customerMouth(ctx, 0, -56, 8, mood === 'happy' ? 'happy' : mood === 'angry' ? 'angry' : 'wait', '#64292b');
}

function plate(ctx, x, y, r, rot, color, lw = 4) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.78, -r * 0.4, r * 0.62, r * 0.25);
  ctx.quadraticCurveTo(r * 0.3, r * 0.6, 0, r);
  ctx.quadraticCurveTo(-r * 0.3, r * 0.6, -r * 0.62, r * 0.25);
  ctx.quadraticCurveTo(-r * 0.78, -r * 0.4, 0, -r);
  ctx.closePath();
  fillStroke(ctx, color, lw);
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.62);
  ctx.lineTo(0, r * 0.55);
  ctx.strokeStyle = 'rgba(43, 26, 19, 0.3)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();
}

function drawStegoCustomer(ctx, sp, mood, t) {
  // back plates
  const plates = [[-42, -45, 21, -0.55], [-36, -68, 23, -0.32], [-20, -86, 23, -0.12], [0, -95, 24, 0]];
  for (const [x, y, r, rot] of plates) plate(ctx, x, y, r, rot, sp.accent);
  for (const [x, y, r, rot] of plates.slice(1).reverse()) plate(ctx, -x, y, r, -rot, sp.accent);
  // body
  fsEllipse(ctx, 0, -22, 36, 31, sp.body, 4.6);
  fsEllipse(ctx, 0, -16, 23, 23, sp.belly, 0);
  // back spots
  ctx.fillStyle = sp.dark;
  ctx.beginPath();
  ctx.arc(-27, -36, 5, 0, TAU);
  ctx.arc(27, -36, 5, 0, TAU);
  ctx.arc(-33, -23, 3.6, 0, TAU);
  ctx.arc(33, -23, 3.6, 0, TAU);
  ctx.fill();
  fsEllipse(ctx, -40, -18, 8, 10, sp.body, 4, INK, -0.35);
  fsEllipse(ctx, 40, -18, 8, 10, sp.body, 4, INK, 0.35);
  // head
  fsEllipse(ctx, 0, -74, 24, 21, sp.body, 4.6);
  fsEllipse(ctx, 0, -64, 12, 9, sp.belly, 3.4);
  // nostrils
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-4, -65, 1.8, 0, TAU);
  ctx.arc(4, -65, 1.8, 0, TAU);
  ctx.fill();
  customerBlush(ctx, -19, 19, -68);
  customerEyes(ctx, -11, 11, -81, mood, 7.8);
  customerMouth(ctx, 0, -58, 9, mood === 'impatient' ? 'impatient' : mood, '#64292b');
}

function drawBrontoCustomer(ctx, sp, mood, t) {
  // body
  fsEllipse(ctx, 0, -18, 31, 28, sp.body, 4.6);
  fsEllipse(ctx, 0, -12, 19, 21, sp.belly, 0);
  // neck
  ctx.beginPath();
  ctx.moveTo(-17, -30);
  ctx.bezierCurveTo(-8, -46, -10, -68, 3, -90);
  ctx.lineTo(28, -84);
  ctx.bezierCurveTo(16, -64, 16, -46, 5, -20);
  ctx.closePath();
  fillStroke(ctx, sp.body, 4.6);
  // neck spots
  ctx.fillStyle = sp.accent;
  for (const [dx, dy, r] of [[-1, -40, 4.5], [1, -56, 4], [5, -71, 3.8]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, r, 0, TAU);
    ctx.fill();
  }
  fsEllipse(ctx, -32, -15, 8, 10, sp.body, 4, INK, -0.35);
  fsEllipse(ctx, 32, -15, 8, 10, sp.body, 4, INK, 0.35);
  // head
  fsEllipse(ctx, 17, -87, 26, 18, sp.body, 4.6, INK, 0.08);
  fsEllipse(ctx, 24, -79, 14, 10, sp.belly, 0);
  // leaf sprig
  ctx.save();
  ctx.translate(8, -101);
  ctx.rotate(-0.5);
  fsEllipse(ctx, -7, -5, 8, 4.2, '#6cc551', 3, INK, -0.5);
  fsEllipse(ctx, 6, -6, 8, 4.2, '#7ed957', 3, INK, 0.35);
  ctx.restore();
  customerBlush(ctx, 5, 33, -82);
  customerEyes(ctx, 9, 27, -91, mood, 7.6);
  customerMouth(ctx, 20, -78, 8, mood, '#64292b');
}

function drawPteraCustomer(ctx, sp, mood, t) {
  // folded wings
  for (const sx of [-1, 1]) {
    ctx.save();
    ctx.scale(sx, 1);
    ctx.beginPath();
    ctx.moveTo(16, -38);
    ctx.quadraticCurveTo(50, -62, 58, -46);
    ctx.quadraticCurveTo(50, -42, 48, -32);
    ctx.quadraticCurveTo(40, -32, 38, -22);
    ctx.quadraticCurveTo(28, -24, 22, -14);
    ctx.closePath();
    fillStroke(ctx, sp.accent, 4.4);
    ctx.beginPath();
    ctx.moveTo(24, -36);
    ctx.quadraticCurveTo(42, -46, 50, -44);
    ctx.strokeStyle = 'rgba(43, 26, 19, 0.32)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
  // body
  fsEllipse(ctx, 0, -22, 24, 26, sp.body, 4.6);
  fsEllipse(ctx, 0, -16, 14, 18, sp.belly, 0);
  // crest
  ctx.beginPath();
  ctx.moveTo(-10, -88);
  ctx.quadraticCurveTo(-24, -104, -40, -108);
  ctx.quadraticCurveTo(-30, -90, -16, -80);
  ctx.closePath();
  fillStroke(ctx, sp.body, 4.4);
  // head
  fsEllipse(ctx, 0, -72, 24, 22, sp.body, 4.6);
  // beak
  ctx.beginPath();
  ctx.moveTo(-14, -67);
  ctx.lineTo(14, -67);
  ctx.quadraticCurveTo(12, -52, 0, -44);
  ctx.quadraticCurveTo(-12, -52, -14, -67);
  ctx.closePath();
  fillStroke(ctx, '#ffd166', 4.2);
  ctx.beginPath();
  ctx.moveTo(-12, -61);
  ctx.lineTo(12, -61);
  ctx.strokeStyle = 'rgba(43, 26, 19, 0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // crest stripes
  ctx.strokeStyle = sp.dark;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-15, -87);
  ctx.lineTo(-27, -97);
  ctx.moveTo(-20, -83);
  ctx.lineTo(-32, -90);
  ctx.stroke();
  customerBlush(ctx, -18, 18, -66);
  customerEyes(ctx, -12, 12, -78, mood, 8);
  if (mood === 'impatient') customerMoodFx(ctx, 'impatient', t);
}

export function drawCustomer(ctx, c, t) {
  const sp = c.species;
  let mood = c.mood || (c.state === 'happy' ? 'happy' : c.state === 'angry' ? 'angry' : (c.patience / c.maxPatience < 0.28 ? 'impatient' : 'wait'));
  const bob = c.state === 'waiting' ? Math.sin(t * 2.4 + c.seed) * 2 : 0;
  let hop = 0;
  let shake = 0;
  if (c.state === 'happy') hop = -Math.abs(Math.sin(c.stateT * 9)) * 10;
  if (c.state === 'angry') shake = Math.sin(c.stateT * 48) * 3.5 * Math.max(0, 1 - c.stateT);
  let alpha = 1;
  if (c.state === 'leaving') alpha = 1 - (c.stateT - 0.35) / 0.35;
  if (c.state === 'entering') alpha = clamp(c.stateT / 0.25, 0, 1);

  ctx.save();
  ctx.globalAlpha = alpha;
  // ground contact shadow on the window sill line (behind counter)
  ctx.translate(c.drawX + shake, 224 + hop + bob);
  ctx.scale(0.98, 0.98);
  if (c.state === 'happy') {
    for (let i = 0; i < 3; i++) {
      const a = t * 2.2 + i * 2.1;
      ctx.save();
      ctx.globalAlpha = alpha * (0.55 + 0.35 * Math.sin(t * 5 + i));
      drawHeart(ctx, Math.sin(a) * 42, -112 - ((t * 26 + i * 14) % 26), 8 + i, i === 1 ? '#ff9f43' : '#ff5b48', 3);
      ctx.restore();
    }
  }
  if (sp.id === 'trex') drawTrexCustomer(ctx, sp, mood, t);
  else if (sp.id === 'trike') drawTrikeCustomer(ctx, sp, mood, t);
  else if (sp.id === 'stego') drawStegoCustomer(ctx, sp, mood, t);
  else if (sp.id === 'bronto') drawBrontoCustomer(ctx, sp, mood, t);
  else drawPteraCustomer(ctx, sp, mood, t);
  customerMoodFx(ctx, mood, t);
  ctx.restore();
}

export function bubbleWidthFor(order) {
  return Math.max(108, order.length * 43 + 26);
}

export function drawCustomerBubble(ctx, c, t) {
  if (c.state !== 'entering' && c.state !== 'waiting') return;
  const n = c.order.length;
  const bw = bubbleWidthFor(c.order);
  const bh = 66;
  const bx = c.drawX;
  const by = 50;
  const frac = clamp(c.patience / c.maxPatience, 0, 1);
  const impat = frac < 0.28 && c.state === 'waiting';
  const wobble = impat ? Math.sin(t * 26 + c.seed) * 0.022 : Math.sin(t * 2 + c.seed) * 0.012;
  let s = 1;
  if (c.state === 'entering') s = lerp(0.55, 1, easeOutBack(clamp(c.stateT / 0.45, 0, 1)));
  const pop = Math.max(0, c.pop || 0);
  s *= 1 + pop * 0.14;

  ctx.save();
  ctx.translate(bx, by + bh / 2);
  ctx.rotate(wobble);
  ctx.scale(s, s);
  ctx.translate(0, -(by + bh / 2));

  // soft shadow
  ctx.save();
  ctx.translate(3, 5);
  rr(ctx, -bw / 2, by, bw, bh, 19);
  ctx.fillStyle = 'rgba(43, 20, 10, 0.2)';
  ctx.fill();
  ctx.restore();

  // speech tail
  ctx.beginPath();
  ctx.moveTo(-13, by + bh - 3);
  ctx.quadraticCurveTo(-8, by + bh + 9, 0, by + bh + 15);
  ctx.quadraticCurveTo(2, by + bh + 7, 13, by + bh - 3);
  ctx.closePath();
  fillStroke(ctx, c.flash > 0 ? '#e9ffd9' : '#fffaf0', 4.8);

  // main bubble
  rr(ctx, -bw / 2, by, bw, bh, 19);
  fillStroke(ctx, c.flash > 0 ? '#e9ffd9' : '#fffaf0', 4.8);
  // little inner highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-bw / 2 + 15, by + 7);
  ctx.quadraticCurveTo(0, by + 2, bw / 2 - 15, by + 7);
  ctx.stroke();

  // order icons
  const spacing = 42;
  const startX = -((n - 1) * spacing) / 2;
  const iconSize = 36;
  for (let i = 0; i < n; i++) {
    const ix = startX + i * spacing;
    const iy = by + 28;
    const delivered = c.done[i];
    if (delivered) {
      drawItem(ctx, c.order[i], ix, iy, iconSize, { alpha: 0.22, rot: -0.08 });
      ctx.save();
      ctx.strokeStyle = '#2f9d58';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ix - 7, iy + 1);
      ctx.lineTo(ix - 2, iy + 6);
      ctx.lineTo(ix + 8, iy - 6);
      ctx.stroke();
      ctx.restore();
    } else {
      const bounce = impat ? Math.abs(Math.sin(t * 8 + i)) * -2.5 : Math.sin(t * 3 + i * 1.2 + c.seed) * 1.2;
      drawItem(ctx, c.order[i], ix, iy + bounce, iconSize);
    }
  }

  // patience bar
  const barW = bw - 30;
  const barX = -barW / 2;
  const barY = by + 51;
  fsRR(ctx, barX, barY, barW, 8, 4, '#eadbc2', 0);
  const col = frac > 0.55 ? '#5fc55f' : frac > 0.28 ? '#ffbf3f' : '#ff5a45';
  if (frac > 0.02) {
    rr(ctx, barX + 1.2, barY + 1.2, Math.max(2, (barW - 2.4) * frac), 5.6, 3);
    ctx.fillStyle = col;
    ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Chef mascots
// ---------------------------------------------------------------------------
function drawChefHat(ctx, x, y, band = '#e8503a', tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  // puffs
  ctx.beginPath();
  ctx.arc(-17, -24, 15, 0, TAU);
  ctx.arc(1, -32, 19, 0, TAU);
  ctx.arc(20, -23, 15, 0, TAU);
  ctx.rect(-19, -26, 40, 20);
  fillStroke(ctx, '#fffaf0', 5);
  // a few fluff lines
  ctx.strokeStyle = 'rgba(43, 26, 19, 0.16)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -32);
  ctx.quadraticCurveTo(-6, -38, 0, -34);
  ctx.moveTo(10, -37);
  ctx.quadraticCurveTo(17, -36, 20, -30);
  ctx.stroke();
  // band
  fsRR(ctx, -24, -15, 48, 15, 6, band, 5);
  ctx.fillStyle = '#fff6e3';
  ctx.beginPath();
  ctx.arc(-12, -7.5, 2.4, 0, TAU);
  ctx.arc(0, -7.5, 3.2, 0, TAU);
  ctx.arc(12, -7.5, 2.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Dino cosmetics (hats, shades, halos) — drawn procedurally on top of each chef
// ---------------------------------------------------------------------------
function drawCosmetic(ctx, id, dino, o, h) {
  const { x, y, band, tilt } = h;
  const time = o.time || 0;
  switch (id) {
    case 'flower': {
      const fx = x - (dino === 'trike' ? 22 : 16);
      const fy = y + (dino === 'trike' ? 8 : 6);
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(-0.35 + Math.sin(time * 2.2 + (o.id || 0)) * 0.06);
      // leaves
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.rotate(side * 0.98);
        ctx.beginPath();
        ctx.ellipse(0, -20, 8, 18, 0, 0, TAU);
        fillStroke(ctx, '#2f9e6d', 4);
        ctx.restore();
      }
      // petals
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i / 5) * TAU);
        ctx.beginPath();
        ctx.ellipse(0, -16, 9.5, 15, 0, 0, TAU);
        fillStroke(ctx, i % 2 ? '#ff7da8' : '#ffa4c2', 3.8);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, TAU);
      fillStroke(ctx, '#ffe27a', 3.5);
      ctx.restore();
      break;
    }
    case 'visor': {
      ctx.save();
      ctx.translate(x, y + 3);
      ctx.rotate(tilt);
      // cap dome
      ctx.beginPath();
      ctx.moveTo(-28, 2);
      ctx.bezierCurveTo(-30, -26, 26, -30, 28, 2);
      ctx.closePath();
      fillStroke(ctx, '#2fc4b2', 5);
      // stripe
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#fff6e3';
      ctx.beginPath();
      ctx.moveTo(-6, -30);
      ctx.lineTo(8, -30);
      ctx.lineTo(2, 6);
      ctx.lineTo(-12, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // band
      fsRR(ctx, -29, -4, 58, 12, 6, '#ff7a9c', 4.5);
      // brim forward
      fsEllipse(ctx, 30, 3, 28, 8.5, '#25a99b', 4.5);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.ellipse(26, 0, 17, 3.2, 0.04, 0, TAU);
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'shades': {
      ctx.save();
      if (dino === 'trike') {
        // arm + two lenses
        ctx.strokeStyle = '#1b1626';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-8, -114);
        ctx.lineTo(12, -122);
        ctx.stroke();
        ctx.save();
        ctx.translate(24, -121);
        ctx.rotate(-0.06);
        fsRR(ctx, -15, -13, 30, 25, 10, '#221b33', 4.5);
        fsRR(ctx, 12, -12, 28, 23, 10, '#221b33', 4.5);
        ctx.strokeStyle = '#221b33';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(14, -8);
        ctx.quadraticCurveTo(17, -11, 19, -8);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        ctx.beginPath();
        ctx.moveTo(-8, 5); ctx.lineTo(-2, -8); ctx.lineTo(3, -8); ctx.lineTo(-3, 5); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(19, 5); ctx.lineTo(25, -8); ctx.lineTo(30, -8); ctx.lineTo(24, 5); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        ctx.save();
        ctx.translate(24, -128);
        ctx.rotate(-0.06);
        ctx.strokeStyle = '#1b1626';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-18, -8);
        ctx.lineTo(-11, -3);
        ctx.stroke();
        fsRR(ctx, -15, -15, 48, 27, 11, '#221b33', 4.5);
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-13, -9);
        ctx.lineTo(31, -9);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        ctx.beginPath();
        ctx.moveTo(-6, 7); ctx.lineTo(2, -9); ctx.lineTo(8, -9); ctx.lineTo(0, 7); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(10, 7); ctx.lineTo(18, -9); ctx.lineTo(21, -9); ctx.lineTo(13, 7); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      break;
    }
    case 'beanie': {
      ctx.save();
      ctx.translate(x, y + 2);
      ctx.rotate(tilt);
      // dome
      ctx.beginPath();
      ctx.moveTo(-28, 2);
      ctx.bezierCurveTo(-32, -34, 30, -36, 28, 2);
      ctx.closePath();
      fillStroke(ctx, '#5b7cfa', 5);
      // knit stripes
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 7;
      for (let sx = -28; sx <= 28; sx += 16) {
        ctx.beginPath();
        ctx.moveTo(sx, -34);
        ctx.lineTo(sx * 0.76, 8);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(20, 25, 80, 0.25)';
      ctx.lineWidth = 2.5;
      for (let sx = -20; sx <= 20; sx += 16) {
        ctx.beginPath();
        ctx.moveTo(sx, -34);
        ctx.lineTo(sx * 0.76, 8);
        ctx.stroke();
      }
      ctx.restore();
      // cuff
      fsRR(ctx, -30, -3, 60, 15, 7, '#ffd166', 5);
      // stem + propeller
      fsRR(ctx, -3, -46, 6, 18, 3, '#c8432f', 3.5);
      ctx.save();
      ctx.translate(0, -48);
      ctx.rotate(time * 13);
      fsEllipse(ctx, -15, 0, 15, 5.5, '#ff6b6b', 3.5);
      fsEllipse(ctx, 15, 0, 15, 5.5, '#6ed36e', 3.5);
      ctx.restore();
      fsEllipse(ctx, 0, -48, 5.5, 5.5, '#ffe27a', 3.5);
      ctx.restore();
      break;
    }
    case 'party': {
      ctx.save();
      ctx.translate(x, y + 3);
      ctx.rotate(tilt);
      ctx.beginPath();
      ctx.moveTo(-27, 4);
      ctx.lineTo(27, 4);
      ctx.lineTo(2, -64);
      ctx.closePath();
      fillStroke(ctx, '#ff6b4a', 5);
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = '#ffe27a';
      ctx.lineWidth = 8;
      for (let i = -3; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-34 + i * 20, 10);
        ctx.lineTo(-10 + i * 20, -68);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 3;
      for (let i = -3; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-36 + i * 20, 10);
        ctx.lineTo(-12 + i * 20, -68);
        ctx.stroke();
      }
      ctx.restore();
      fsRR(ctx, -29, -1, 58, 11, 5.5, '#ffd166', 4.5);
      ctx.beginPath();
      ctx.arc(2, -67, 10, 0, TAU);
      fillStroke(ctx, '#5ec8e5', 4.5);
      ctx.restore();
      break;
    }
    case 'cowboy': {
      ctx.save();
      ctx.translate(x, y + 6);
      ctx.rotate(tilt);
      // crown
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.quadraticCurveTo(-24, -30, -12, -34);
      ctx.quadraticCurveTo(0, -38, 12, -34);
      ctx.quadraticCurveTo(24, -30, 22, -2);
      ctx.closePath();
      fillStroke(ctx, '#c48a52', 5);
      // crease
      ctx.strokeStyle = 'rgba(110, 62, 28, 0.55)';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -30);
      ctx.quadraticCurveTo(0, -22, 10, -30);
      ctx.stroke();
      // band + star
      fsRR(ctx, -23, -14, 46, 11, 5, '#2c7a7b', 4);
      ctx.save();
      ctx.translate(0, -8);
      starPath(ctx, 0, 0, 5, 8.5, 3.8);
      fillStroke(ctx, '#ffd166', 3);
      ctx.restore();
      // wide brim
      ctx.beginPath();
      ctx.ellipse(3, 2, 45, 11, 0.02, 0, TAU);
      fillStroke(ctx, '#d39a60', 5);
      ctx.strokeStyle = 'rgba(110, 62, 28, 0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(3, 1, 30, 5, 0.02, 0, TAU);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'tophat': {
      ctx.save();
      ctx.translate(x + 2, y - 2);
      ctx.rotate(tilt);
      // brim
      fsRR(ctx, -43, -6, 86, 13, 6.5, '#33294a', 5);
      // tall crown
      fsRR(ctx, -27, -62, 54, 58, 8, '#3d3158', 5.5);
      // sheen
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      rr(ctx, -20, -55, 9, 42, 4);
      ctx.fill();
      // band
      fsRR(ctx, -27, -20, 54, 15, 4, '#ffd166', 4.5);
      // buckle
      fsRR(ctx, -8, -18, 16, 11, 3, '#e8503a', 3.5);
      ctx.restore();
      break;
    }
    case 'halo': {
      ctx.save();
      ctx.translate(x + 2, y - 46 + Math.sin(time * 2.3 + (o.id || 0)) * 3);
      ctx.rotate(Math.sin(time * 1.3 + (o.id || 0)) * 0.1);
      ctx.shadowColor = '#ffe066';
      ctx.shadowBlur = 22;
      ctx.strokeStyle = '#ffd23f';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 11, 0, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fff4b0';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, -2, 32, 9, 0, 0, TAU);
      ctx.stroke();
      ctx.restore();
      break;
    }
    case 'crown': {
      ctx.save();
      ctx.translate(x + 2, y + 4);
      ctx.rotate(tilt * 0.7);
      ctx.beginPath();
      ctx.moveTo(-29, 4);
      ctx.lineTo(-31, -28);
      ctx.lineTo(-16, -13);
      ctx.lineTo(-8, -38);
      ctx.lineTo(1, -15);
      ctx.lineTo(10, -38);
      ctx.lineTo(18, -13);
      ctx.lineTo(32, -28);
      ctx.lineTo(29, 4);
      ctx.closePath();
      fillStroke(ctx, '#ffd23f', 5);
      // sparkle highlight
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(-25, -2); ctx.lineTo(-26, -20); ctx.lineTo(-17, -10); ctx.closePath();
      ctx.fill();
      // band
      ctx.strokeStyle = '#c27a12';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(-27, -5);
      ctx.lineTo(28, -5);
      ctx.stroke();
      // jewels
      const gems = [[-16, 0, '#ff5b48'], [1, 0, '#5ec8e5'], [18, 0, '#b58cf2']];
      for (const [gx, gy, col] of gems) {
        ctx.beginPath();
        ctx.arc(gx, gy, 5.2, 0, TAU);
        fillStroke(ctx, col, 3);
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(gx - 1.5, gy - 1.5, 1.4, 0, TAU);
        ctx.fill();
      }
      // tip pearls
      for (const [px, py] of [[-31, -28], [-8, -38], [10, -38], [32, -28]]) {
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, TAU);
        fillStroke(ctx, '#fff6e3', 3);
      }
      ctx.restore();
      break;
    }
    default:
      drawChefHat(ctx, x, y, band, tilt);
      break;
  }
}

function chefLeg(ctx, x, swing, lift, color, shoe, outline = 5) {
  ctx.save();
  ctx.translate(x + swing * 13, -lift);
  fsRR(ctx, -11, -40, 23, 32, 10, color, outline);
  // sneaker
  fsRR(ctx, -15, -15, 35, 17, 8, shoe, outline);
  ctx.strokeStyle = 'rgba(255, 250, 240, 0.85)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-11, -3);
  ctx.lineTo(16, -3);
  ctx.stroke();
  ctx.fillStyle = '#fffaf0';
  ctx.beginPath();
  ctx.ellipse(4, -9, 6, 2.4, -0.1, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawTrayAndItems(ctx, trayY, items, t, armColor = '#3ba85f', scale = 1) {
  const bob = Math.sin(t * 3.2) * 1.5;
  ctx.save();
  ctx.translate(47, trayY + bob);
  // arm
  ctx.beginPath();
  ctx.moveTo(-28, -18);
  ctx.quadraticCurveTo(-12, -12, 0, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 19;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.strokeStyle = armColor;
  ctx.lineWidth = 10;
  ctx.stroke();
  if (items.length > 0) {
    // tray (widens for bigger-tray upgrades)
    const count = Math.min(items.length, 4);
    const trayRx = 25 + Math.max(0, count - 2) * 8;
    fsEllipse(ctx, 0, -1, trayRx, 6.5, '#cfd8dc', 4.2);
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -2.5, trayRx - 8, 3.2, 0, Math.PI, TAU);
    ctx.stroke();
    let positions;
    let itemScale = 1;
    if (count === 1) positions = [[0, -20]];
    else if (count === 2) positions = [[-13, -20], [12, -21]];
    else if (count === 3) { positions = [[-25, -16], [0, -23], [25, -16]]; itemScale = 0.82; }
    else { positions = [[-33, -13], [-11, -21], [11, -21], [33, -13]]; itemScale = 0.72; }
    items.forEach((it, i) => {
      const [ix, iy] = positions[i] || [0, -20];
      const rot = count === 1 ? 0 : (i / (count - 1) - 0.5) * 0.2;
      drawItem(ctx, it, ix, iy, 33 * scale * itemScale, { rot });
    });
  } else {
    // small claws
    ctx.fillStyle = '#fffaf0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    for (const dx of [-3, 4]) {
      ctx.beginPath();
      ctx.moveTo(dx - 3, 2);
      ctx.lineTo(dx, 8);
      ctx.lineTo(dx + 3, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawRexChef(ctx, o) {
  const body = '#58c472';
  const dark = '#369a59';
  const shoe = '#ea5a41';
  const swingF = o.moving ? Math.sin(o.walk) : 0;
  const swingB = o.moving ? -Math.sin(o.walk) : 0;
  const liftB = o.moving ? Math.max(0, -Math.sin(o.walk)) * 7 : 0;
  const liftF = o.moving ? Math.max(0, Math.sin(o.walk)) * 7 : 0;
  const sway = Math.sin(o.time * 2.2 + o.id) * 0.05;

  // tail
  ctx.save();
  ctx.translate(-22, -86);
  ctx.rotate(sway);
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.bezierCurveTo(-36, -4, -64, 18, -74, 52);
  ctx.bezierCurveTo(-60, 52, -52, 42, -44, 36);
  ctx.bezierCurveTo(-40, 48, -27, 49, -19, 41);
  ctx.bezierCurveTo(-14, 50, -4, 46, 2, 38);
  ctx.closePath();
  fillStroke(ctx, body, 5.5);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-30, 10);
  ctx.lineTo(-22, 28);
  ctx.moveTo(-46, 19);
  ctx.lineTo(-40, 33);
  ctx.stroke();
  ctx.restore();

  // back leg
  chefLeg(ctx, -17, swingB, liftB, dark, '#c8432f');
  // body
  fsEllipse(ctx, -2, -68, 38, 44, body, 5.5);
  fsEllipse(ctx, 5, -63, 27, 35, '#ffe8ad', 0);
  // spots
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(-28, -92, 5.5, 0, TAU);
  ctx.arc(-32, -76, 4, 0, TAU);
  ctx.arc(-23, -103, 3.4, 0, TAU);
  ctx.fill();
  // front leg
  chefLeg(ctx, 14, swingF, liftF, body, shoe);
  // apron
  ctx.beginPath();
  ctx.moveTo(-19, -95);
  ctx.lineTo(26, -95);
  ctx.quadraticCurveTo(36, -64, 32, -31);
  ctx.lineTo(-30, -31);
  ctx.quadraticCurveTo(-34, -64, -19, -95);
  ctx.closePath();
  fillStroke(ctx, '#fff7e8', 4.5);
  fsRR(ctx, -3, -62, 25, 19, 6, '#ffe2ad', 3.5);
  ctx.save();
  ctx.translate(9.5, -52);
  heartPath(ctx, 0, 0, 6);
  ctx.fillStyle = '#ff6b4a';
  ctx.fill();
  ctx.restore();
  // apron strap
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-18, -94);
  ctx.quadraticCurveTo(-30, -88, -34, -74);
  ctx.stroke();

  // head: lower jaw, mouth, teeth, upper head
  fsRR(ctx, 2, -104, 60, 24, 12, dark, 5);
  fsRR(ctx, 6, -115, 51, 20, 9, '#7a2b2b', 4.5);
  ctx.fillStyle = '#fffaf0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  for (const tx of [39, 48]) {
    ctx.beginPath();
    ctx.moveTo(tx - 4, -112);
    ctx.lineTo(tx, -102);
    ctx.lineTo(tx + 4, -112);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  for (const tx of [27, 35]) {
    ctx.beginPath();
    ctx.moveTo(tx - 3.6, -99);
    ctx.lineTo(tx, -107);
    ctx.lineTo(tx + 3.6, -99);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  // upper head
  ctx.beginPath();
  ctx.moveTo(-27, -118);
  ctx.bezierCurveTo(-29, -144, -7, -154, 16, -151);
  ctx.bezierCurveTo(42, -149, 62, -137, 66, -120);
  ctx.bezierCurveTo(68, -109, 62, -105, 53, -106);
  ctx.lineTo(10, -104);
  ctx.bezierCurveTo(-4, -104, -19, -108, -27, -118);
  ctx.closePath();
  fillStroke(ctx, body, 5.5);
  // head spots / brow ridge
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(-12, -140, 4.2, 0, TAU);
  ctx.arc(-2, -145, 2.8, 0, TAU);
  ctx.fill();
  // eye
  const blink = ((o.time + o.id * 1.37) % 3.8) < 0.11;
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(15, -128);
    ctx.quadraticCurveTo(24, -124, 33, -128);
    ctx.stroke();
  } else {
    fsEllipse(ctx, 24, -128, 10.5, 11.5, '#fffaf0', 4);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(27.5, -127, 5.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(25.8, -129.2, 1.9, 0, TAU);
    ctx.fill();
  }
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(12, -141);
  ctx.quadraticCurveTo(22, -144, 33, -139);
  ctx.stroke();
  // nostril + blush
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(55, -129, 2.4, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = '#ff7d70';
  ctx.beginPath();
  ctx.ellipse(5, -114, 7.5, 4.5, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;

  // cosmetic (default: chef hat)
  drawCosmetic(ctx, o.cosmetic || 'chef', 'rex', o, { x: 2, y: -147, band: '#e8503a', tilt: -0.06 + swingF * 0.035 });

  // tray / arms
  drawTrayAndItems(ctx, -48, o.items, o.time + o.id, body);
}

function drawHorn(ctx, bx, by, tx, ty, w) {
  ctx.beginPath();
  ctx.moveTo(bx - w / 2, by);
  ctx.quadraticCurveTo(bx - w * 0.25, (by + ty) / 2, tx, ty);
  ctx.quadraticCurveTo(bx + w * 0.45, (by + ty) / 2 + 2, bx + w / 2, by);
  ctx.closePath();
  fillStroke(ctx, '#fff1d0', 4.5);
}

function drawTrikeChef(ctx, o) {
  const body = '#ff9d3f';
  const dark = '#de7a21';
  const shoe = '#1f9e97';
  const swingF = o.moving ? Math.sin(o.walk) : 0;
  const swingB = o.moving ? -Math.sin(o.walk) : 0;
  const liftB = o.moving ? Math.max(0, -Math.sin(o.walk)) * 7 : 0;
  const liftF = o.moving ? Math.max(0, Math.sin(o.walk)) * 7 : 0;
  const sway = Math.sin(o.time * 2.0 + o.id + 1) * 0.045;

  // tail
  ctx.save();
  ctx.translate(-28, -80);
  ctx.rotate(sway);
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.bezierCurveTo(-30, -8, -54, 12, -62, 40);
  ctx.bezierCurveTo(-48, 42, -38, 34, -30, 28);
  ctx.bezierCurveTo(-24, 38, -12, 38, -6, 30);
  ctx.closePath();
  fillStroke(ctx, body, 5.5);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, 8);
  ctx.lineTo(-20, 22);
  ctx.moveTo(-40, 14);
  ctx.lineTo(-34, 26);
  ctx.stroke();
  ctx.restore();

  chefLeg(ctx, -20, swingB, liftB, dark, '#14756f');
  // body
  fsEllipse(ctx, -2, -62, 44, 43, body, 5.5);
  fsEllipse(ctx, 6, -58, 29, 31, '#ffe8b0', 0);
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(-30, -84, 5, 0, TAU);
  ctx.arc(-34, -68, 3.6, 0, TAU);
  ctx.arc(24, -92, 4, 0, TAU);
  ctx.fill();
  chefLeg(ctx, 16, swingF, liftF, body, shoe);
  // apron (teal)
  ctx.beginPath();
  ctx.moveTo(-20, -91);
  ctx.lineTo(27, -91);
  ctx.quadraticCurveTo(37, -62, 33, -24);
  ctx.lineTo(-32, -24);
  ctx.quadraticCurveTo(-36, -60, -20, -91);
  ctx.closePath();
  fillStroke(ctx, '#1f9e97', 5);
  // star on apron
  ctx.save();
  ctx.translate(3, -52);
  starPath(ctx, 0, 0, 5, 11, 4.6);
  fillStroke(ctx, '#ffe27a', 3.5);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-20, -82);
  ctx.quadraticCurveTo(-26, -66, -24, -50);
  ctx.stroke();

  // frill behind head
  ctx.save();
  ctx.translate(12, -32);
  ctx.save();
  ctx.translate(2, -4);
  ctx.beginPath();
  ctx.moveTo(-20, -58);
  ctx.bezierCurveTo(-52, -62, -54, -88, -38, -92);
  ctx.bezierCurveTo(-46, -114, -21, -125, -10, -108);
  ctx.bezierCurveTo(-2, -128, 24, -126, 24, -106);
  ctx.bezierCurveTo(46, -110, 54, -84, 38, -74);
  ctx.bezierCurveTo(48, -60, 25, -51, 12, -62);
  ctx.closePath();
  fillStroke(ctx, '#22a699', 5.5);
  ctx.strokeStyle = 'rgba(255, 244, 220, 0.55)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-18, -64);
  ctx.bezierCurveTo(-40, -69, -40, -87, -29, -89);
  ctx.bezierCurveTo(-34, -103, -19, -111, -10, -99);
  ctx.bezierCurveTo(-4, -111, 16, -111, 18, -97);
  ctx.bezierCurveTo(34, -100, 39, -83, 27, -75);
  ctx.bezierCurveTo(33, -64, 21, -59, 12, -67);
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  for (const [dx, dy] of [[-28, -82], [-13, -99], [5, -103], [22, -90], [0, -76]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, 4.2, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();

  // big horns (behind head front)
  drawHorn(ctx, 9, -138, -3, -167, 15);
  drawHorn(ctx, 39, -136, 46, -162, 14);

  // head
  fsEllipse(ctx, 22, -116, 34, 29, body, 5.5);
  // brow bump
  fsEllipse(ctx, 27, -133, 19, 12, dark, 0);
  fsEllipse(ctx, 22, -118, 32, 27, body, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.ellipse(22, -116, 34, 29, 0, 0, TAU);
  ctx.stroke();
  // cheek / beak
  ctx.beginPath();
  ctx.moveTo(38, -108);
  ctx.quadraticCurveTo(52, -108, 64, -100);
  ctx.quadraticCurveTo(50, -90, 38, -92);
  ctx.closePath();
  fillStroke(ctx, '#ffe9b8', 4.5);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(42, -96);
  ctx.quadraticCurveTo(52, -97, 60, -100);
  ctx.stroke();

  // eyes
  const blink = ((o.time + o.id * 1.91 + 0.8) % 4.1) < 0.11;
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(19, -122);
    ctx.quadraticCurveTo(26, -118, 33, -123);
    ctx.moveTo(40, -121);
    ctx.quadraticCurveTo(45, -118, 51, -122);
    ctx.stroke();
  } else {
    fsEllipse(ctx, 25, -122, 9.5, 10.5, '#fffaf0', 4);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(28, -121, 4.8, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(26.4, -123, 1.7, 0, TAU);
    ctx.fill();
    fsEllipse(ctx, 45, -120, 7.8, 9, '#fffaf0', 3.8);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(47.5, -119, 4, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(46.2, -120.8, 1.4, 0, TAU);
    ctx.fill();
  }
  // freckles + blush
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.arc(12, -108, 3, 0, TAU);
  ctx.arc(19, -104, 2.4, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = '#ff7d70';
  ctx.beginPath();
  ctx.ellipse(8, -111, 7, 4.4, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;

  // nose horn
  drawHorn(ctx, 53, -111, 69, -124, 11);

  // cosmetic (default: chef hat)
  drawCosmetic(ctx, o.cosmetic || 'chef', 'trike', o, { x: 18, y: -139, band: '#1f9e97', tilt: -0.07 + swingF * 0.03 });

  drawTrayAndItems(ctx, -44, o.items, o.time + o.id, body);
}

export function drawPlayerDino(ctx, o) {
  const S = 0.84;
  ctx.save();
  ctx.translate(o.x, o.y);
  // ground shadow
  ctx.fillStyle = 'rgba(43, 22, 12, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 48, 13, 0, 0, TAU);
  ctx.fill();
  const bob = o.moving ? Math.abs(Math.sin(o.walk)) * -5 : Math.sin(o.time * 2.4 + o.id) * -2.2;
  const sq = o.squash || 0;
  ctx.scale((o.face || 1) * S * (1 + sq * 0.05), S * (1 - sq * 0.07));
  ctx.translate(0, bob);
  ctx.rotate(o.moving ? Math.sin(o.walk) * 0.025 : Math.sin(o.time * 1.7 + o.id) * 0.015);
  if (!o.active) ctx.globalAlpha = 0.35;
  if (o.kind === 'trike') drawTrikeChef(ctx, o);
  else drawRexChef(ctx, o);
  ctx.restore();
}

export function drawPrompt(ctx, x, y, key, label, accent = '#7ed957', t = 0) {
  ctx.save();
  ctx.font = "800 18px 'Outfit Variable', 'Outfit', sans-serif";
  const labelW = ctx.measureText(label).width;
  ctx.font = "800 14px 'Outfit Variable', 'Outfit', sans-serif";
  const keyW = Math.max(28, ctx.measureText(key).width + 16);
  const w = keyW + labelW + 34;
  const h = 38;
  const bx = x - w / 2;
  const by = y - h + Math.sin(t * 5) * 2;
  // shadow + body
  rr(ctx, bx + 2, by + 4, w, h, 14);
  ctx.fillStyle = 'rgba(25, 12, 8, 0.45)';
  ctx.fill();
  rr(ctx, bx, by, w, h, 14);
  fillStroke(ctx, '#fff7e6', 4);
  // little pointer
  ctx.beginPath();
  ctx.moveTo(x - 8, by + h - 1);
  ctx.lineTo(x, by + h + 9);
  ctx.lineTo(x + 8, by + h - 1);
  ctx.closePath();
  fillStroke(ctx, '#fff7e6', 4);
  // cover seam
  ctx.fillStyle = '#fff7e6';
  ctx.fillRect(x - 6, by + h - 6, 12, 5);
  // key cap
  fsRR(ctx, bx + 8, by + 7, keyW, h - 14, 8, accent, 3);
  ctx.fillStyle = '#2b1a13';
  ctx.font = "800 14px 'Outfit Variable', 'Outfit', sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(key, bx + 8 + keyW / 2, by + h / 2 + 1);
  ctx.font = "800 18px 'Outfit Variable', 'Outfit', sans-serif";
  ctx.textAlign = 'left';
  ctx.fillStyle = '#3a2116';
  ctx.fillText(label, bx + 8 + keyW + 8, by + h / 2 + 1);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Cooking stations
// ---------------------------------------------------------------------------
function drawSizzle(ctx, cx, cy, t, color = '#fff0c2', spread = 26, count = 4) {
  for (let i = 0; i < count; i++) {
    const ph = (t * 1.6 + i / count) % 1;
    const px = cx + Math.sin(i * 2.4 + t * 5) * spread;
    const py = cy - ph * 34;
    ctx.globalAlpha = (1 - ph) * 0.7;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px, py, 3 + i * 0.7, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawBurntHunk(ctx, x, y, t, size = 1) {
  ctx.save();
  ctx.translate(x + Math.sin(t * 30) * 1.2, y);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.ellipse(0, 0, 29, 18, -0.06, 0, TAU);
  fillStroke(ctx, '#3b2a25', 4.5);
  ctx.strokeStyle = '#1c110e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.lineTo(12, 3);
  ctx.moveTo(-8, 7);
  ctx.lineTo(16, -6);
  ctx.stroke();
  // angry little smoke
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i / 3) % 1;
    ctx.globalAlpha = (1 - ph) * 0.6;
    fsEllipse(ctx, -14 + i * 14 + Math.sin(t * 2 + i) * 5, -24 - ph * 32, 9 + i * 1.5, 8, '#4a3a36', 0);
  }
  ctx.restore();
}

export function drawGrill(ctx, st, t) {
  const cx = 226;
  // shadow
  fsEllipse(ctx, cx, 704, 170, 15, 'rgba(35, 18, 10, 0.22)', 0);
  // body
  fsRR(ctx, 62, 630, 328, 74, 16, '#1f9e97', 5.5);
  // lower trim
  fsRR(ctx, 70, 674, 312, 22, 10, '#17817b', 0);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(82, 640);
  ctx.lineTo(370, 640);
  ctx.stroke();
  // label plate
  fsRR(ctx, 164, 642, 124, 30, 10, '#ffd166', 4);
  outlinedText(ctx, 'GRILL', 226, 658, { size: 18, fill: '#6b2a12', stroke: 'rgba(0,0,0,0)', lw: 0 });
  // knobs
  for (const kx of [92, 116, 140]) {
    fsEllipse(ctx, kx, 670, 8, 8, '#fff2d8', 3.5);
    ctx.strokeStyle = '#6b2a12';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(kx, 670);
    ctx.lineTo(kx + 3, 665);
    ctx.stroke();
  }
  // little flame dial
  fsCircle(ctx, 358, 678, 5, '#ff8a5c', 3);
  // worktop
  fsRR(ctx, 54, 594, 344, 42, 14, '#3b3b46', 5.5);
  fsRR(ctx, 70, 602, 312, 25, 9, '#24242c', 0);
  // grill ridges
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 3;
  for (let gx = 92; gx < 372; gx += 24) {
    ctx.beginPath();
    ctx.moveTo(gx, 606);
    ctx.lineTo(gx - 12, 624);
    ctx.stroke();
  }
  // glow under grate
  const glow = ctx.createLinearGradient(0, 610, 0, 628);
  glow.addColorStop(0, 'rgba(255, 120, 50, 0)');
  glow.addColorStop(1, 'rgba(255, 110, 40, 0.32)');
  ctx.fillStyle = glow;
  ctx.fillRect(74, 612, 304, 15);

  // item state
  const ix = 226;
  const iy = 612;
  if (st.state === 'cooking') {
    const p = clamp(st.t / st.cook, 0, 1);
    // patty
    const done = p;
    const col = done < 0.5 ? '#c0744b' : done < 0.85 ? '#9a5632' : '#7d4327';
    ctx.save();
    ctx.translate(ix, iy + 2);
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 11, 0, 0, TAU);
    fillStroke(ctx, col, 4.5);
    ctx.beginPath();
    ctx.ellipse(0, -3, 30, 7, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255, 200, 140, 0.3)';
    ctx.fill();
    ctx.strokeStyle = '#5d2f1a';
    ctx.lineWidth = 3;
    for (const gx of [-14, 0, 14]) {
      ctx.beginPath();
      ctx.moveTo(gx - 4, -7);
      ctx.lineTo(gx + 4, 5);
      ctx.stroke();
    }
    ctx.restore();
    // flames / sizzle
    for (let i = 0; i < 3; i++) {
      const fx = ix - 22 + i * 22;
      const fh = 8 + Math.sin(t * 15 + i * 2) * 4;
      ctx.beginPath();
      ctx.moveTo(fx - 5, 628);
      ctx.quadraticCurveTo(fx - 2, 628 - fh, fx, 628 - fh - 4);
      ctx.quadraticCurveTo(fx + 3, 628 - fh, fx + 5, 628);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#ffd166' : '#ff8a3d';
      ctx.fill();
    }
    drawSizzle(ctx, ix, 602, t, '#fff0c2', 28, 4);
  } else if (st.state === 'ready') {
    const b = 1 + Math.sin(t * 6) * 0.04;
    // warm halo
    ctx.save();
    ctx.globalAlpha = 0.35 + Math.sin(t * 5) * 0.12;
    fsEllipse(ctx, ix, 594, 52, 30, '#ffe38a', 0);
    ctx.restore();
    ctx.save();
    ctx.translate(ix, 596 + Math.sin(t * 6) * 2);
    ctx.scale(b, b);
    drawItem(ctx, 'burger', 0, 0, 58);
    ctx.restore();
  } else if (st.state === 'burnt') {
    drawBurntHunk(ctx, ix, 607, t, 1.05);
  } else {
    // idle: little shine
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(287, 608);
    ctx.lineTo(303, 608);
    ctx.stroke();
  }
}

function fsCircle(ctx, x, y, r, fill, lw = 3.5, stroke = INK) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  fillStroke(ctx, fill, lw, stroke);
}

export function drawFryer(ctx, st, t) {
  const cx = 576;
  fsEllipse(ctx, cx, 704, 168, 15, 'rgba(35, 18, 10, 0.22)', 0);
  // body
  fsRR(ctx, 420, 634, 312, 70, 16, '#e9513c', 5.5);
  fsRR(ctx, 428, 676, 296, 20, 10, '#c53c2c', 0);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(440, 644);
  ctx.lineTo(712, 644);
  ctx.stroke();
  // label
  fsRR(ctx, 512, 644, 128, 30, 10, '#fff1d6', 4);
  outlinedText(ctx, 'FRYER', 576, 660, { size: 18, fill: '#a12f22', stroke: 'rgba(0,0,0,0)', lw: 0 });
  for (const kx of [449, 472]) {
    fsCircle(ctx, kx, 671, 8, '#ffd166', 3.5);
  }
  // ketchup & mustard bottles
  ctx.save();
  ctx.translate(668, 668);
  fsRR(ctx, -8, -16, 16, 26, 6, '#ffd166', 3.5);
  fsRR(ctx, -4, -22, 8, 8, 3, '#e9513c', 3);
  ctx.translate(22, 2);
  fsRR(ctx, -8, -16, 16, 26, 6, '#e9513c', 3.5);
  fsRR(ctx, -4, -22, 8, 8, 3, '#ffd166', 3);
  ctx.restore();
  // top
  fsRR(ctx, 412, 600, 328, 42, 14, '#4b2c22', 5.5);
  fsRR(ctx, 432, 608, 288, 25, 9, '#f6b63d', 3.5, '#6b3d12');
  // oil waves
  ctx.strokeStyle = 'rgba(255, 240, 180, 0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const ox = 448 + i * 68 + Math.sin(t * 3 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(ox, 622);
    ctx.quadraticCurveTo(ox + 10, 616 + Math.sin(t * 4 + i) * 2, ox + 20, 622);
    ctx.stroke();
  }

  const ix = 580;
  if (st.state === 'cooking') {
    // wire basket
    ctx.save();
    ctx.translate(ix, 604 + Math.sin(t * 12) * 1.2);
    // fries poking out
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(-19 + i * 8, -4);
      ctx.rotate((i - 2.5) * 0.08);
      fsRR(ctx, -3, -18, 6, 22, 2.5, i < 2 || i > 4 ? '#ffe17a' : '#ffcf4a', 3);
      ctx.restore();
    }
    // basket body
    ctx.beginPath();
    ctx.moveTo(-27, 0);
    ctx.lineTo(27, 0);
    ctx.lineTo(22, 18);
    ctx.lineTo(-22, 18);
    ctx.closePath();
    fillStroke(ctx, '#b9c6cc', 4.5);
    ctx.strokeStyle = 'rgba(43,26,19,.35)';
    ctx.lineWidth = 2.2;
    for (let gx = -14; gx <= 14; gx += 9) {
      ctx.beginPath();
      ctx.moveTo(gx, 3);
      ctx.lineTo(gx * 0.86, 15);
      ctx.stroke();
    }
    ctx.restore();
    // bubbles
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.5 + i * 0.27) % 1;
      ctx.globalAlpha = (1 - ph) * 0.8;
      fsCircle(ctx, ix - 26 + i * 17 + Math.sin(t * 6 + i) * 4, 616 - ph * 22, 3 + i * 0.4, '#ffe9a8', 2.2);
    }
    ctx.globalAlpha = 1;
    drawSizzle(ctx, ix, 590, t, '#fff6dd', 30, 3);
  } else if (st.state === 'ready') {
    ctx.save();
    ctx.globalAlpha = 0.35 + Math.sin(t * 5) * 0.12;
    fsEllipse(ctx, ix, 590, 48, 30, '#ffe38a', 0);
    ctx.restore();
    ctx.save();
    ctx.translate(ix, 592 + Math.sin(t * 6) * 2);
    const b = 1 + Math.sin(t * 6) * 0.045;
    ctx.scale(b, b);
    drawItem(ctx, 'fries', 0, 0, 60);
    ctx.restore();
  } else if (st.state === 'burnt') {
    // burnt basket
    ctx.save();
    ctx.translate(ix, 606);
    for (let i = 0; i < 4; i++) {
      fsRR(ctx, -18 + i * 10, -14, 7, 18, 2.5, '#3b2a25', 3);
    }
    fsRR(ctx, -24, -2, 48, 16, 6, '#4a3731', 4);
    ctx.restore();
    // smoke puffs
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.7 + i / 3) % 1;
      ctx.globalAlpha = (1 - ph) * 0.6;
      fsEllipse(ctx, ix - 14 + i * 14 + Math.sin(t * 2 + i) * 5, 586 - ph * 34, 10, 8, '#4a3a36', 0);
    }
    ctx.globalAlpha = 1;
  }
}

export function drawSoda(ctx, st, t) {
  const cx = 982;
  fsEllipse(ctx, cx, 704, 148, 15, 'rgba(35, 18, 10, 0.22)', 0);
  // little crates beside machine
  fsRR(ctx, 828, 662, 44, 36, 8, '#ffd166', 4.5);
  ctx.strokeStyle = 'rgba(122, 66, 12, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(834, 680);
  ctx.lineTo(866, 680);
  ctx.moveTo(850, 666);
  ctx.lineTo(850, 694);
  ctx.stroke();
  // lemons on crate
  fsEllipse(ctx, 842, 657, 10, 8, '#ffe15a', 3.5, INK, -0.2);
  fsEllipse(ctx, 860, 658, 9, 7.5, '#ffd23f', 3.5, INK, 0.25);
  fsRR(ctx, 1102, 668, 36, 30, 7, '#e9513c', 4.5);
  ctx.fillStyle = '#fff4dd';
  for (const [dx, dy] of [[1111, 680], [1129, 682], [1120, 688]]) {
    ctx.beginPath();
    ctx.arc(dx, dy, 3, 0, TAU);
    ctx.fill();
  }
  // main machine body
  fsRR(ctx, 866, 566, 232, 138, 22, '#1f9e97', 5.5);
  // top highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(884, 578);
  ctx.lineTo(1080, 578);
  ctx.stroke();
  // sign
  fsRR(ctx, 880, 578, 204, 36, 11, '#ffd166', 4.5);
  outlinedText(ctx, 'FIZZ', 982, 597, { size: 23, fill: '#8b2f1f', stroke: 'rgba(0,0,0,0)', lw: 0 });
  // light bulbs
  for (const bx of [892, 1072]) {
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 4 + bx);
    fsCircle(ctx, bx, 627, 5.5, '#fff3c0', 2.5);
  }
  ctx.globalAlpha = 1;
  // nozzle bank
  fsRR(ctx, 896, 624, 172, 32, 10, '#15736e', 4);
  for (let i = 0; i < 3; i++) {
    const nx = 922 + i * 60;
    fsRR(ctx, nx - 8, 630, 16, 12, 5, i === 0 ? '#ff6b4a' : i === 1 ? '#ffd166' : '#8ee27a', 3);
    fsRR(ctx, nx - 4, 641, 8, 11, 3, '#dfe8ea', 3);
  }
  // drip tray
  fsRR(ctx, 902, 668, 160, 20, 8, '#3b4a4d', 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2.5;
  for (let gx = 914; gx < 1056; gx += 14) {
    ctx.beginPath();
    ctx.moveTo(gx, 672);
    ctx.lineTo(gx, 684);
    ctx.stroke();
  }
  // side buttons
  fsCircle(ctx, 886, 686, 6, '#ffd166', 3);
  fsCircle(ctx, 1078, 686, 6, '#ff6b4a', 3);

  const ix = 982;
  if (st.state === 'cooking') {
    // cup under the center nozzle, filling with fizz
    const p = clamp(st.t / st.cook, 0, 1);
    ctx.save();
    ctx.translate(ix, 646);
    // stream
    ctx.strokeStyle = '#8ee8ff';
    ctx.lineWidth = 5;
    ctx.setLineDash([6, 5]);
    ctx.lineDashOffset = -t * 40;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 2 - p * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // cup
    ctx.beginPath();
    ctx.moveTo(-15, -6);
    ctx.lineTo(15, -6);
    ctx.lineTo(11, 20);
    ctx.lineTo(-11, 20);
    ctx.closePath();
    fillStroke(ctx, '#fff4dd', 4.5);
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#2bb3a6';
    ctx.fillRect(-16, 20 - p * 26, 32, p * 26 + 2);
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(-8 + i * 8, 12 - p * 10 - (i % 2) * 5, 2.4, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
    // fizz bubbles above
    for (let i = 0; i < 4; i++) {
      const ph = (t * 1.4 + i * 0.25) % 1;
      ctx.globalAlpha = (1 - ph) * 0.8;
      fsCircle(ctx, ix - 20 + i * 13 + Math.sin(t * 5 + i) * 4, 640 - ph * 22, 2.6 + i * 0.4, '#c9f4ff', 2);
    }
    ctx.globalAlpha = 1;
  } else if (st.state === 'ready') {
    ctx.save();
    ctx.globalAlpha = 0.35 + Math.sin(t * 5) * 0.12;
    fsEllipse(ctx, ix, 630, 46, 32, '#ffe38a', 0);
    ctx.restore();
    ctx.save();
    ctx.translate(ix, 634 + Math.sin(t * 6) * 2);
    const b = 1 + Math.sin(t * 6) * 0.045;
    ctx.scale(b, b);
    drawItem(ctx, 'soda', 0, 0, 60);
    ctx.restore();
  } else if (st.state === 'burnt') {
    // spilled flat soda puddle + cup
    fsEllipse(ctx, ix, 672, 44, 11, '#3d3a33', 4.5);
    ctx.save();
    ctx.translate(ix - 4, 648);
    ctx.rotate(0.35);
    ctx.beginPath();
    ctx.moveTo(-13, -14);
    ctx.lineTo(13, -14);
    ctx.lineTo(9, 12);
    ctx.lineTo(-9, 12);
    ctx.closePath();
    fillStroke(ctx, '#756b58', 4.5);
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const ph = (t * 0.7 + i / 3) % 1;
      ctx.globalAlpha = (1 - ph) * 0.5;
      fsEllipse(ctx, ix - 10 + i * 12 + Math.sin(t * 2 + i) * 4, 626 - ph * 28, 8 + i, 7, '#4a3a36', 0);
    }
    ctx.globalAlpha = 1;
  }
}

export function drawStation(ctx, kind, st, t) {
  if (kind === 'grill') drawGrill(ctx, st, t);
  else if (kind === 'fryer') drawFryer(ctx, st, t);
  else drawSoda(ctx, st, t);
}

export function drawStationStatus(ctx, kind, st, t) {
  if (st.state === 'idle') return;
  const cx = kind === 'grill' ? 226 : kind === 'fryer' ? 576 : 982;
  const cy = kind === 'grill' ? 558 : kind === 'fryer' ? 566 : 526;
  const w = 150;
  const h = 34;
  const wobble = st.state === 'burnt' ? Math.sin(t * 24) * 0.035 : 0;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(wobble);
  let label, fill, frac, bg, txt;
  if (st.state === 'cooking') {
    label = 'COOKING';
    frac = clamp(st.t / st.cook, 0, 1);
    bg = '#3a2318';
    fill = '#ffb84a';
    txt = '#ffe9bf';
  } else if (st.state === 'ready') {
    label = 'READY!';
    frac = clamp(1 - st.readyT / st.window, 0, 1);
    bg = '#fff3cf';
    fill = frac > 0.5 ? '#6ac95f' : frac > 0.22 ? '#ffb33d' : '#ff5b45';
    txt = '#3a1b0e';
  } else {
    label = 'BURNT! CLEAR IT';
    frac = 1;
    bg = '#3a1a16';
    fill = '#ff6b52';
    txt = '#ffd2c6';
  }
  fsRR(ctx, -w / 2, -h / 2, w, h, 13, bg, 4);
  ctx.fillStyle = txt;
  ctx.font = "800 13px 'Outfit Variable', 'Outfit', sans-serif";
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, -w / 2 + 12, -4);
  // bar inside pill
  const bx = -w / 2 + 12;
  const bw = w - 24;
  fsRR(ctx, bx, 6, bw, 7, 3.5, 'rgba(0,0,0,0.3)', 0);
  if (frac > 0.02) {
    rr(ctx, bx + 1, 7, Math.max(3, (bw - 2) * frac), 5, 2.5);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  // little diamond tick
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 13, -7);
  ctx.lineTo(w / 2 - 8, -2);
  ctx.lineTo(w / 2 - 13, 3);
  ctx.lineTo(w / 2 - 18, -2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawShiftBanner(ctx, text, sub, alpha, t) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const y = 350 + (1 - easeOutCubic(alpha)) * 20;
  const slide = Math.sin(t * 2.2) * 4;
  ctx.translate(W / 2 + slide, y);
  ctx.rotate(-0.022);
  // ribbon tails behind the main card
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(sx * 250, -30);
    ctx.lineTo(sx * 322, -30);
    ctx.lineTo(sx * 302, -2);
    ctx.lineTo(sx * 322, 26);
    ctx.lineTo(sx * 250, 26);
    ctx.closePath();
    fillStroke(ctx, '#e9553b', 5.5);
    ctx.strokeStyle = 'rgba(122, 32, 18, 0.6)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx * 270, -18);
    ctx.lineTo(sx * 270, 14);
    ctx.stroke();
  }
  // main card
  fsRR(ctx, -272, -56, 544, 94, 24, '#ffd166', 6.5);
  // inner highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-238, -45);
  ctx.quadraticCurveTo(0, -53, 238, -45);
  ctx.stroke();
  // little stars
  for (const sx of [-228, 228]) {
    starPath(ctx, sx, -4, 5, 15, 6.5);
    fillStroke(ctx, '#ff6b4a', 3.5);
  }
  outlinedText(ctx, text, 0, -18, { size: 40, fill: '#fff8e8', stroke: INK, lw: 8 });
  outlinedText(ctx, sub, 0, 20, { size: 19, fill: '#7a2c1d', stroke: 'rgba(0,0,0,0)', lw: 0 });
  ctx.restore();
}
