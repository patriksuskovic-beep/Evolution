// Sunset farm backdrop: sky, retro sun, clouds, hills, fence, field and foreground weeds.

import {
  clamp,
  lerp,
  mod,
  hash,
  mix,
  rgb,
  rgba,
  ellipsePath,
  roundedRect,
} from './util.js';

const PALETTE_SUNSET = {
  skyTop: [46, 20, 80],
  skyMid: [123, 45, 103],
  skyLow: [203, 80, 103],
  skyHorizon: [248, 151, 94],
  sunTop: [255, 239, 176],
  sunBottom: [255, 172, 84],
  farHill: [166, 63, 104],
  farHillLow: [190, 78, 106],
  midHill: [107, 43, 92],
  nearHill: [64, 31, 78],
  groundTop: [216, 150, 91],
  groundMid: [191, 124, 75],
  groundBottom: [138, 86, 58],
  cloudTop: [255, 229, 197],
  cloudBottom: [242, 143, 127],
  weed: '#2b1745',
  fence: '#3a1d4c',
  fenceLight: '#5b2c5e',
  hillA: '#b04a70',
  hillB: '#e2757d',
  hillC: '#7a3367',
};

const PALETTE_TWILIGHT = {
  skyTop: [22, 17, 62],
  skyMid: [62, 32, 94],
  skyLow: [136, 52, 104],
  skyHorizon: [226, 103, 94],
  sunTop: [255, 228, 178],
  sunBottom: [255, 140, 88],
  farHill: [122, 52, 101],
  farHillLow: [146, 64, 104],
  midHill: [81, 36, 88],
  nearHill: [47, 25, 69],
  groundTop: [189, 125, 87],
  groundMid: [153, 97, 70],
  groundBottom: [99, 63, 56],
  cloudTop: [239, 197, 187],
  cloudBottom: [196, 112, 135],
  weed: '#1e1239',
  fence: '#2c1847',
  fenceLight: '#45245b',
  hillA: '#88406f',
  hillB: '#b75c79',
  hillC: '#582c64',
};

const CLOUD_DEFS = [
  { x: 0.84, off: 0.47, s: 1.02, drift: 1.0, layer: 1 },
  { x: 0.115, off: 0.38, s: 0.6, drift: 0.7, layer: 1 },
  { x: 0.4, off: 0.58, s: 0.42, drift: 0.55, layer: 0 },
  { x: 1.04, off: 0.24, s: 0.8, drift: 1.3, layer: 1 },
  { x: -0.03, off: 0.23, s: 0.68, drift: 1.2, layer: 0 },
  { x: 0.63, off: 0.7, s: 0.3, drift: 0.5, layer: 0 },
];

const STAR_DEFS = Array.from({ length: 80 }, (_, i) => ({
  x: hash(i * 3.17 + 1.2),
  y: hash(i * 5.31 + 4.7) * 0.56,
  r: 1.1 + hash(i * 7.7) * 1.9,
  ph: hash(i * 9.13) * Math.PI * 2,
}));

const TITLE_MID_ITEMS = [
  { type: 'bush', x: 0.2, s: 0.84 },
  { type: 'tree', x: 0.555, s: 1.04 },
  { type: 'sunflowers', x: 0.715, s: 1.0 },
  { type: 'bush', x: 0.92, s: 0.62 },
];

const GAME_MID_ITEMS = [
  { type: 'bush', x: 80, s: 0.8 },
  { type: 'tree', x: 380, s: 0.98 },
  { type: 'sunflowers', x: 700, s: 0.92 },
  { type: 'haystack', x: 1010, s: 0.9 },
  { type: 'bush', x: 1290, s: 0.72 },
];

const TITLE_WEEDS = [0.055, 0.2, 0.41, 0.635, 0.77, 0.955];

function paletteFor(phase) {
  const t = clamp(phase, 0, 1);
  const out = {};
  for (const key of Object.keys(PALETTE_SUNSET)) {
    const a = PALETTE_SUNSET[key];
    const b = PALETTE_TWILIGHT[key];
    if (Array.isArray(a)) out[key] = mix(a, b, t);
    else out[key] = t < 0.5 ? a : b;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Sky elements
// ---------------------------------------------------------------------------

function drawStars(ctx, env, phase) {
  if (phase <= 0.02) return;
  const { w, horizonY, time } = env;
  for (let i = 0; i < STAR_DEFS.length; i++) {
    const s = STAR_DEFS[i];
    const tw = 0.55 + 0.45 * Math.sin(time * (1.2 + (i % 5) * 0.25) + s.ph);
    const a = clamp((phase - 0.04) * 1.6, 0, 1) * tw * (s.y < 0.36 ? 1 : 0.45);
    if (a <= 0.01) continue;
    ctx.fillStyle = `rgba(255, 244, 214, ${a})`;
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * horizonY, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSun(ctx, env, pal, phase) {
  const { w, h, horizonY, time } = env;
  const radius = clamp(w * 0.08, 32, 132);
  const cx = w * (0.68 + phase * 0.05);
  const cy = horizonY - h * (0.305 - phase * 0.135);

  // warm atmosphere glow
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.4, cx, cy, radius * 3.6);
  glow.addColorStop(0, rgba('#ffd68d', 0.38));
  glow.addColorStop(0.45, rgba('#ffb07c', 0.16));
  glow.addColorStop(1, rgba('#ff9a78', 0));
  ctx.fillStyle = glow;
  ctx.fillRect(cx - radius * 3.7, cy - radius * 3.7, radius * 7.4, radius * 7.4);

  // halo ring
  ctx.strokeStyle = rgba('#ffe8ad', 0.14);
  ctx.lineWidth = radius * 0.09;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.34, 0, Math.PI * 2);
  ctx.stroke();

  // sun disc
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius + Math.sin(time * 0.8) * 1.5, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createLinearGradient(0, cy - radius, 0, cy + radius);
  g.addColorStop(0, rgb(pal.sunTop));
  g.addColorStop(0.5, rgb(mix(pal.sunTop, pal.sunBottom, 0.55)));
  g.addColorStop(1, rgb(pal.sunBottom));
  ctx.fillStyle = g;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  // retro horizontal cut stripes
  const stripeFill = ctx.createLinearGradient(0, cy, 0, cy + radius);
  stripeFill.addColorStop(0, rgba('#f8a27c', 0.85));
  stripeFill.addColorStop(1, rgb(pal.skyHorizon));
  ctx.fillStyle = stripeFill;
  const bands = [
    [0.14, 0.085],
    [0.34, 0.105],
    [0.57, 0.13],
    [0.8, 0.19],
  ];
  for (const [at, th] of bands) {
    ctx.fillRect(cx - radius, cy + at * radius, radius * 2, th * radius);
  }
  ctx.restore();
}

function drawCloud(ctx, x, y, scale, pal, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha *= alpha;

  const g = ctx.createLinearGradient(0, -56, 0, 26);
  g.addColorStop(0, rgb(pal.cloudTop));
  g.addColorStop(0.58, rgb(mix(pal.cloudTop, pal.cloudBottom, 0.48)));
  g.addColorStop(1, rgb(pal.cloudBottom));

  ctx.beginPath();
  ctx.arc(-42, -6, 22, 0, Math.PI * 2);
  ctx.arc(-12, -24, 30, 0, Math.PI * 2);
  ctx.arc(24, -20, 26, 0, Math.PI * 2);
  ctx.arc(49, -4, 19, 0, Math.PI * 2);
  ctx.arc(4, 0, 30, 0, Math.PI * 2);
  ctx.rect(-42, -10, 92, 24);
  ctx.fillStyle = g;
  ctx.fill();

  // creamy top highlight
  ctx.beginPath();
  ctx.arc(-13, -26, 26, Math.PI * 1.08, Math.PI * 1.85);
  ctx.arc(24, -22, 22, Math.PI * 1.08, Math.PI * 1.82);
  ctx.strokeStyle = 'rgba(255, 247, 228, 0.42)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // soft underbelly shade
  ctx.beginPath();
  ctx.ellipse(4, 8, 52, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(150, 62, 98, 0.16)';
  ctx.fill();

  ctx.restore();
}

function drawClouds(ctx, env, pal, scrollPx) {
  const { w, horizonY, u, time } = env;
  const wrap = w + 360 * u;
  for (const c of CLOUD_DEFS) {
    if (c.layer === 0) continue;
    drawOneCloud(ctx, c, env, pal, scrollPx, wrap);
  }
  for (const c of CLOUD_DEFS) {
    if (c.layer !== 0) continue;
    drawOneCloud(ctx, c, env, pal, scrollPx, wrap);
  }
}

function drawOneCloud(ctx, c, env, pal, scrollPx, wrap) {
  const { w, horizonY, u, time } = env;
  const drift = env.title ? 1 : 1.6;
  const raw = c.x * w - scrollPx * 0.03 * c.drift - time * 3.5 * c.drift * drift + 180 * u;
  const x = mod(raw, wrap) - 180 * u;
  const y = horizonY - c.off * env.h - Math.sin(time * 0.35 + c.x * 9) * 3 * u;
  drawCloud(ctx, x, y, c.s * clamp(u, 0.62, 1.12) * 1.06, pal, c.layer === 0 ? 0.58 : 1);
}

function drawBirds(ctx, env, pal) {
  const { w, horizonY, u, time } = env;
  ctx.strokeStyle = rgba('#3b1c4c', 0.7);
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const speed = 12 + i * 3;
    const raw = w * (0.25 + i * 0.27) - env.scroll * 0.015 * u - time * speed;
    const x = mod(raw + 80, w + 160) - 80;
    const y = horizonY - env.h * (0.42 + i * 0.045) + Math.sin(time * 0.7 + i) * 7;
    const flap = Math.sin(time * 5 + i * 1.7) * 5 * u;
    ctx.lineWidth = 3.2 * clamp(u, 0.7, 1.1);
    ctx.beginPath();
    ctx.moveTo(x - 11 * u, y - flap);
    ctx.quadraticCurveTo(x - 4 * u, y - 4 * u, x, y);
    ctx.quadraticCurveTo(x + 4 * u, y - 4 * u, x + 11 * u, y - flap * 0.6);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------------------
// Hills and distant farm silhouettes
// ---------------------------------------------------------------------------

function drawHillLayer(ctx, env, baseY, amp, freq, phaseShift, offsetPx, topCol, bottomCol) {
  const { w, horizonY } = env;
  const yAt = (x) => {
    const q = (x + offsetPx) / freq;
    return (
      baseY -
      amp *
        (0.46 +
          0.28 * Math.sin(q + phaseShift) +
          0.17 * Math.sin(q * 2.17 + 1.4 + phaseShift * 1.3) +
          0.09 * Math.sin(q * 4.6 + phaseShift * 2.1))
    );
  };
  ctx.beginPath();
  ctx.moveTo(0, horizonY + 75);
  for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, yAt(x));
  ctx.lineTo(w, horizonY + 75);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, horizonY - amp * 1.4, 0, horizonY + 20);
  g.addColorStop(0, rgb(topCol));
  g.addColorStop(1, rgb(bottomCol));
  ctx.fillStyle = g;
  ctx.fill();
}

function drawBarnSilhouette(ctx, x, baseY, scale, color) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  // barn body
  ctx.fillRect(-30, -34, 60, 36);
  // gambrel roof
  ctx.beginPath();
  ctx.moveTo(-36, -34);
  ctx.lineTo(-22, -51);
  ctx.lineTo(0, -57);
  ctx.lineTo(22, -51);
  ctx.lineTo(36, -34);
  ctx.closePath();
  ctx.fill();
  // cupola
  ctx.fillRect(-6, -67, 12, 12);
  ctx.beginPath();
  ctx.moveTo(-10, -67);
  ctx.lineTo(0, -76);
  ctx.lineTo(10, -67);
  ctx.closePath();
  ctx.fill();
  // door
  ctx.fillStyle = 'rgba(30, 14, 42, 0.28)';
  ctx.fillRect(-9, -22, 18, 24);
  ctx.restore();
}

function drawSiloSilhouette(ctx, x, baseY, scale, color) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.fillRect(-13, -64, 26, 66);
  ctx.beginPath();
  ctx.arc(0, -64, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = 'rgba(30, 14, 42, 0.22)';
  ctx.fillRect(-13, -52, 26, 4);
  ctx.fillRect(-13, -30, 26, 4);
  ctx.restore();
}

function drawWindmillSilhouette(ctx, x, baseY, scale, color, time) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(-5, -66);
  ctx.lineTo(5, -66);
  ctx.lineTo(14, 0);
  ctx.closePath();
  ctx.fill();
  ctx.translate(0, -66);
  ctx.save();
  ctx.rotate(time * 0.55);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.fillRect(-2.5, -36, 5, 34);
    ctx.fillRect(2.5, -35, 13, 17);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFarmSilhouettes(ctx, env, pal, scrollPx) {
  const { w, horizonY, u, time } = env;
  const col = rgb(pal.nearHill);
  const soft = rgba('#3b1d4e', 0.85);
  const period = 1180;
  const scrolled = scrollPx * 0.075;
  const viewRef0 = scrolled - 160;
  const viewRef1 = scrolled + w / u + 160;
  const k0 = Math.floor(viewRef0 / period);
  const k1 = Math.ceil(viewRef1 / period);
  for (let k = k0; k <= k1; k++) {
    const base = k * period;
    const by = horizonY + 10 * u;
    const bx = (base + 180 - scrolled) * u;
    if (bx > -90 * u && bx < w + 90 * u) drawBarnSilhouette(ctx, bx, by, u * 1.05, soft);
    const sx = (base + 800 - scrolled) * u;
    if (sx > -60 * u && sx < w + 60 * u) drawSiloSilhouette(ctx, sx, horizonY + 6 * u, u * 0.92, soft);
    const wx = (base + 520 - scrolled) * u;
    if (wx > -90 * u && wx < w + 90 * u) drawWindmillSilhouette(ctx, wx, horizonY + 8 * u, u * 0.92, col, time);
  }
}

// ---------------------------------------------------------------------------
// Ground, fence and midground scenery
// ---------------------------------------------------------------------------

function drawGround(ctx, env, pal, scrollPx) {
  const { w, h, horizonY, u } = env;
  const gg = ctx.createLinearGradient(0, horizonY, 0, h);
  gg.addColorStop(0, rgb(pal.groundTop));
  gg.addColorStop(0.22, rgb(mix(pal.groundTop, pal.groundMid, 0.7)));
  gg.addColorStop(0.62, rgb(pal.groundMid));
  gg.addColorStop(1, rgb(pal.groundBottom));
  ctx.fillStyle = gg;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // horizon glow seam
  const seam = ctx.createLinearGradient(0, horizonY, 0, horizonY + 26 * u);
  seam.addColorStop(0, 'rgba(255, 205, 130, 0.45)');
  seam.addColorStop(1, 'rgba(255, 205, 130, 0)');
  ctx.fillStyle = seam;
  ctx.fillRect(0, horizonY, w, 28 * u);

  // broad soft field bands
  ctx.fillStyle = 'rgba(92, 48, 56, 0.14)';
  ctx.beginPath();
  ctx.moveTo(0, horizonY + (h - horizonY) * 0.34);
  ctx.bezierCurveTo(w * 0.25, horizonY + (h - horizonY) * 0.31, w * 0.6, horizonY + (h - horizonY) * 0.38, w, horizonY + (h - horizonY) * 0.33);
  ctx.lineTo(w, horizonY + (h - horizonY) * 0.4);
  ctx.bezierCurveTo(w * 0.6, horizonY + (h - horizonY) * 0.46, w * 0.25, horizonY + (h - horizonY) * 0.39, 0, horizonY + (h - horizonY) * 0.42);
  ctx.closePath();
  ctx.fill();

  const depth = h - horizonY;
  const rows = [
    { f: 0.085, span: 140, len: 36, alpha: 0.26, color: '#ffe1aa', dark: false },
    { f: 0.195, span: 175, len: 24, alpha: 0.19, color: '#6e3b3a', dark: true },
    { f: 0.37, span: 215, len: 46, alpha: 0.21, color: '#ffe0a8', dark: false },
    { f: 0.6, span: 270, len: 58, alpha: 0.2, color: '#5f3335', dark: true },
  ];

  rows.forEach((row, ri) => {
    const world = env.title ? 0 : scrollPx * 1.02;
    const i0 = Math.floor((world - 80 * u) / (row.span * u));
    const i1 = Math.ceil((world + w + 80 * u) / (row.span * u));
    for (let i = i0; i <= i1; i++) {
      const j = hash(i * 1.37 + ri * 17.3);
      const j2 = hash(i * 2.91 + ri * 5.7);
      const x = i * row.span * u + j * row.span * 0.78 * u - world;
      const y = horizonY + row.f * depth + (j2 - 0.5) * 12 * u;
      const len = row.len * (0.55 + j2 * 0.8) * u;
      const kind = hash(i * 4.7 + ri * 2.1 + 0.6);
      if (kind < 0.4) {
        // soft dash
        ctx.strokeStyle = rgba(row.color, row.dark ? row.alpha * 0.9 : row.alpha);
        ctx.lineWidth = (row.dark ? 3.6 : 5.2) * u;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - len / 2, y);
        ctx.quadraticCurveTo(x, y - 2 * u, x + len / 2, y);
        ctx.stroke();
      } else if (kind < 0.73) {
        // pebble
        ctx.fillStyle = rgba(row.color, row.alpha * (row.dark ? 1 : 0.85));
        ctx.beginPath();
        ctx.ellipse(x, y, len * 0.19, len * 0.1, j * 0.6 - 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 235, 201, 0.14)';
        ctx.beginPath();
        ctx.ellipse(x - len * 0.04, y - len * 0.035, len * 0.11, len * 0.045, j * 0.6 - 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // tiny dry grass tuft
        ctx.strokeStyle = rgba(row.color, row.alpha * 1.05);
        ctx.lineWidth = 2.6 * u;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - len * 0.12, y - len * 0.16);
        ctx.moveTo(x, y);
        ctx.lineTo(x, y - len * 0.22);
        ctx.moveTo(x, y);
        ctx.lineTo(x + len * 0.14, y - len * 0.15);
        ctx.stroke();
      }
    }
  });

  // horizon grass fringe
  const fringeWorld = env.title ? 0 : scrollPx * 0.7;
  const span = 44 * u;
  const f0 = Math.floor((fringeWorld - 40 * u) / span);
  const f1 = Math.ceil((fringeWorld + w + 40 * u) / span);
  for (let i = f0; i <= f1; i++) {
    const j = hash(i * 2.33 + 7.7);
    const x = i * span - fringeWorld + j * span * 0.5;
    const hgt = (7 + j * 13) * u;
    ctx.strokeStyle = rgba('#4a2051', 0.82);
    ctx.lineWidth = 2.8 * u;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, horizonY + 2 * u);
    ctx.quadraticCurveTo(x - 3 * u, horizonY - hgt * 0.4, x - 5 * u + j * 8 * u, horizonY - hgt);
    ctx.moveTo(x + 3 * u, horizonY + 2 * u);
    ctx.quadraticCurveTo(x + 3 * u, horizonY - hgt * 0.35, x + 7 * u - j * 5 * u, horizonY - hgt * 0.8);
    ctx.stroke();
  }

  // crisp dark horizon rim
  ctx.strokeStyle = rgba('#4d2252', 0.85);
  ctx.lineWidth = 3 * u;
  ctx.beginPath();
  ctx.moveTo(0, horizonY + 1.5 * u);
  ctx.lineTo(w, horizonY + 1.5 * u);
  ctx.stroke();
}

function drawFence(ctx, env, pal, scrollPx) {
  const { w, horizonY, h, u } = env;
  const fy = horizonY + 0.037 * h;
  const world = env.title ? 0 : scrollPx * 0.22;
  const spacing = 118 * u;
  const i0 = Math.floor((world - 60 * u) / spacing);
  const i1 = Math.ceil((world + w + 60 * u) / spacing);
  const postH = 38 * u;
  const railA = fy - postH * 0.72;
  const railB = fy - postH * 0.38;

  // rails
  ctx.strokeStyle = pal.fence;
  ctx.lineCap = 'round';
  ctx.lineWidth = 6.5 * u;
  ctx.beginPath();
  ctx.moveTo(0, railA);
  ctx.lineTo(w, railA);
  ctx.moveTo(0, railB);
  ctx.lineTo(w, railB);
  ctx.stroke();
  ctx.strokeStyle = rgba(pal.fenceLight, 0.65);
  ctx.lineWidth = 2 * u;
  ctx.beginPath();
  ctx.moveTo(0, railA - 1.8 * u);
  ctx.lineTo(w, railA - 1.8 * u);
  ctx.stroke();

  // posts with rounded caps
  for (let i = i0; i <= i1; i++) {
    const x = i * spacing - world;
    roundedRect(ctx, x - 4.5 * u, fy - postH, 9 * u, postH + 5 * u, 3.5 * u);
    ctx.fillStyle = pal.fence;
    ctx.fill();
    ctx.fillStyle = rgba(pal.fenceLight, 0.85);
    roundedRect(ctx, x - 4.5 * u, fy - postH, 9 * u, 5.5 * u, 3.5 * u);
    ctx.fill();
  }
}

function drawTree(ctx, x, baseY, scale, pal) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  const trunk = 'rgba(45, 24, 66, 0.96)';
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(-11, 4);
  ctx.quadraticCurveTo(-7, -28, -8, -62);
  ctx.lineTo(-17, -88);
  ctx.lineTo(-4, -72);
  ctx.lineTo(2, -92);
  ctx.lineTo(8, -70);
  ctx.lineTo(21, -84);
  ctx.lineTo(11, -54);
  ctx.quadraticCurveTo(8, -22, 13, 4);
  ctx.closePath();
  ctx.fill();

  const canopy = 'rgba(48, 28, 76, 0.98)';
  const canopyLight = 'rgba(82, 46, 104, 0.72)';
  ctx.fillStyle = canopy;
  ctx.beginPath();
  ctx.arc(-31, -94, 29, 0, Math.PI * 2);
  ctx.arc(4, -122, 37, 0, Math.PI * 2);
  ctx.arc(36, -98, 31, 0, Math.PI * 2);
  ctx.arc(-4, -90, 34, 0, Math.PI * 2);
  ctx.arc(26, -80, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = canopyLight;
  ctx.beginPath();
  ctx.arc(-10, -128, 16, 0, Math.PI * 2);
  ctx.arc(17, -123, 12, 0, Math.PI * 2);
  ctx.arc(-33, -102, 10, 0, Math.PI * 2);
  ctx.fill();
  // tiny warm blossoms
  ctx.fillStyle = 'rgba(242, 146, 98, 0.7)';
  for (const [fx, fy] of [[-28, -112], [30, -112], [8, -90], [-4, -144], [46, -94]]) {
    ctx.beginPath();
    ctx.arc(fx, fy, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBush(ctx, x, baseY, scale, pal) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(46, 26, 72, 0.97)';
  ctx.beginPath();
  ctx.arc(-24, -14, 20, 0, Math.PI * 2);
  ctx.arc(0, -26, 25, 0, Math.PI * 2);
  ctx.arc(26, -15, 21, 0, Math.PI * 2);
  ctx.rect(-24, -14, 50, 16);
  ctx.fill();
  ctx.fillStyle = 'rgba(84, 46, 104, 0.55)';
  ctx.beginPath();
  ctx.arc(-2, -34, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSunflower(ctx, x, baseY, scale, pal, seed, time) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  const sway = Math.sin(time * 1.4 + seed) * 0.055;
  ctx.rotate(sway);

  const stemH = 62 + seed * 12;
  // stems
  ctx.strokeStyle = '#3c6d58';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.quadraticCurveTo(-3, -stemH * 0.45, 0, -stemH);
  ctx.moveTo(13, 2);
  ctx.quadraticCurveTo(17, -stemH * 0.35, 14, -stemH * 0.78);
  ctx.moveTo(-12, 2);
  ctx.quadraticCurveTo(-15, -stemH * 0.3, -10, -stemH * 0.58);
  ctx.stroke();
  // leaves
  ctx.fillStyle = '#3b735b';
  for (const [lx, ly, rot] of [[4, -30, -0.5], [12, -20, 0.55], [-8, -22, 2.6]]) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(10, 0, 12, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // flower heads
  const heads = [
    [0, -stemH, 17],
    [14, -stemH * 0.78, 13.5],
    [-10, -stemH * 0.58, 11.5],
  ];
  for (const [hx, hy, hr] of heads) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + seed;
      ctx.fillStyle = i % 2 === 0 ? '#f6b944' : '#f9c95f';
      ctx.beginPath();
      ctx.ellipse(hx + Math.cos(a) * hr * 0.82, hy + Math.sin(a) * hr * 0.82, hr * 0.46, hr * 0.26, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#48234f';
    ctx.beginPath();
    ctx.arc(hx, hy, hr * 0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 190, 90, 0.55)';
    ctx.beginPath();
    ctx.arc(hx - hr * 0.1, hy - hr * 0.1, hr * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawHaystack(ctx, x, baseY, scale, pal) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(45, 24, 66, 0.4)';
  ctx.beginPath();
  ctx.ellipse(4, 3, 56, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c38a43';
  ctx.beginPath();
  ctx.moveTo(-48, 2);
  ctx.bezierCurveTo(-42, -44, -18, -62, 0, -62);
  ctx.bezierCurveTo(20, -62, 43, -42, 50, 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 211, 130, 0.45)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-28, -12);
  ctx.quadraticCurveTo(-12, -36, 2, -44);
  ctx.moveTo(6, -10);
  ctx.quadraticCurveTo(18, -30, 24, -38);
  ctx.moveTo(-8, -50);
  ctx.quadraticCurveTo(4, -54, 10, -48);
  ctx.stroke();
  ctx.restore();
}

function drawMidground(ctx, env, pal, scrollPx) {
  const { w, horizonY, h, u, time } = env;
  const baseY = horizonY + 0.074 * h;

  if (env.title) {
    for (const item of TITLE_MID_ITEMS) {
      const x = item.x * w;
      const s = item.s * u * (env.compact ? 0.85 : 1.03);
      drawMidItem(ctx, item.type, x, baseY, s, pal, hash(item.x * 17 + 0.4), time);
    }
    return;
  }

  const period = 1500;
  const scrolled = env.scroll * 0.3;
  const refLeft = scrolled - 150;
  const refRight = scrolled + w / u + 150;
  const k0 = Math.floor(refLeft / period);
  const k1 = Math.ceil(refRight / period);
  for (let k = k0; k <= k1; k++) {
    for (const item of GAME_MID_ITEMS) {
      const ref = k * period + item.x;
      if (ref < refLeft - 100 || ref > refRight + 100) continue;
      const x = (ref - scrolled) * u;
      drawMidItem(ctx, item.type, x, baseY, item.s * u * 0.98, pal, hash(item.x * 0.013 + k * 7.31 + 1.7), time);
    }
  }
}

function drawMidItem(ctx, type, x, baseY, s, pal, seed, time) {
  if (type === 'tree') drawTree(ctx, x, baseY, s, pal);
  else if (type === 'bush') drawBush(ctx, x, baseY, s, pal);
  else if (type === 'sunflowers') {
    drawSunflower(ctx, x - 22 * s, baseY, s, pal, seed, time);
    drawSunflower(ctx, x + 18 * s, baseY, s * 0.82, pal, seed + 2.3, time);
  } else if (type === 'haystack') drawHaystack(ctx, x, baseY, s, pal);
}

// ---------------------------------------------------------------------------
// Foreground weeds
// ---------------------------------------------------------------------------

function drawWeedCluster(ctx, x, baseY, scale, seed, color, time) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const count = 5 + Math.floor(seed * 3);
  for (let i = 0; i < count; i++) {
    const j = hash(seed * 31.7 + i * 4.3);
    const bx = (i - count / 2) * 12 + (j - 0.5) * 8;
    const bh = 46 + j * 52 + (i === Math.floor(count / 2) ? 18 : 0);
    const sway = Math.sin(time * 1.7 + seed * 9 + i * 0.7) * 5;
    const tipX = bx + (j - 0.5) * 34 + sway;
    ctx.beginPath();
    ctx.moveTo(bx - 4, 0);
    ctx.quadraticCurveTo(bx - 2 + (tipX - bx) * 0.35, -bh * 0.58, tipX, -bh);
    ctx.quadraticCurveTo(bx + 5 + (tipX - bx) * 0.3, -bh * 0.52, bx + 5, 0);
    ctx.closePath();
    ctx.fill();
  }
  // seed heads / little lavender blooms on a couple of stalks
  if (seed > 0.35) {
    const bx = (hash(seed * 5.1) - 0.5) * 26;
    const bh = 95 + seed * 22;
    const sway = Math.sin(time * 1.7 + seed * 9) * 6;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.quadraticCurveTo(bx + 3, -bh * 0.5, bx + sway, -bh);
    ctx.stroke();
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.ellipse(bx + sway + (k % 2 === 0 ? -5 : 5), -bh + 4 + k * 8, 6, 4, k % 2 === 0 ? -0.5 : 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawForeground(ctx, env) {
  const { w, h, u, time } = env;
  const pal = paletteFor(env.phase);
  const color = pal.weed;
  const baseY = h + 10;

  if (env.title) {
    TITLE_WEEDS.forEach((fx, i) => {
      drawWeedCluster(ctx, fx * w, baseY, u * (0.72 + (i % 3) * 0.12), 0.2 + i * 0.31, color, time);
    });
    return;
  }

  const period = 245;
  const scrolled = env.scroll * 1.32;
  const refLeft = scrolled - 80;
  const refRight = scrolled + w / u + 80;
  const k0 = Math.floor(refLeft / period);
  const k1 = Math.ceil(refRight / period);
  for (let k = k0; k <= k1; k++) {
    const seed = hash(k * 3.77 + 1.4);
    const x = (k * period + seed * period - scrolled) * u;
    drawWeedCluster(ctx, x, baseY, u * (0.62 + seed * 0.34), seed, color, time);
  }
}

// ---------------------------------------------------------------------------
// Main backdrop entry
// ---------------------------------------------------------------------------

export function drawBackdrop(ctx, env) {
  const { w, h, horizonY, u, phase, time } = env;
  const pal = paletteFor(phase);
  const scrollPx = (env.scroll || 0) * u;

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 40);
  sky.addColorStop(0, rgb(pal.skyTop));
  sky.addColorStop(0.36, rgb(pal.skyMid));
  sky.addColorStop(0.68, rgb(pal.skyLow));
  sky.addColorStop(1, rgb(pal.skyHorizon));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizonY + 60);

  drawStars(ctx, env, phase);
  drawSun(ctx, env, pal, phase);
  drawClouds(ctx, env, pal, scrollPx);
  drawBirds(ctx, env, pal);

  // rolling hills, far to near
  drawHillLayer(ctx, env, horizonY + 6 * u, h * 0.074, 235 * u, 0.4, scrollPx * 0.012, pal.farHill, pal.farHillLow);
  drawHillLayer(ctx, env, horizonY + 12 * u, h * 0.048, 155 * u, 2.1, scrollPx * 0.03, pal.midHill, mix(pal.midHill, pal.nearHill, 0.6));
  drawFarmSilhouettes(ctx, env, pal, scrollPx);
  drawHillLayer(ctx, env, horizonY + 17 * u, h * 0.026, 105 * u, 4.4, scrollPx * 0.055, pal.nearHill, pal.nearHill);

  drawGround(ctx, env, pal, scrollPx);
  drawFence(ctx, env, pal, scrollPx);
  drawMidground(ctx, env, pal, scrollPx);
}

export { paletteFor };
