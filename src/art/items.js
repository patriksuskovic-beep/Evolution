// Farm obstacles, collectibles and pickups.

import {
  OUTLINE,
  clamp,
  roundedRect,
  paint,
  ellipsePath,
  linear,
  radial,
  inkStroke,
} from './util.js';

export const OBSTACLE_TYPES = {
  hay: { w: 112, h: 66, half: 48 },
  fence: { w: 132, h: 86, half: 54 },
  crate: { w: 94, h: 110, half: 40 },
  churn: { w: 68, h: 100, half: 29 },
  barrel: { w: 82, h: 94, half: 35 },
};

/** Obstacles are drawn with their bottom-centre at (x, groundY). */
export function drawObstacle(ctx, type, x, groundY, scale = 1, opts = {}) {
  const { time = 0, hit = 0 } = opts;
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (hit) ctx.rotate(Math.sin(time * 40) * 0.04 * hit);

  // soft ground shadow
  ctx.fillStyle = 'rgba(45, 20, 45, 0.25)';
  ellipsePath(ctx, 4, 2, OBSTACLE_TYPES[type].half + 18, 10);
  ctx.fill();

  if (type === 'hay') {
    roundedRect(ctx, -55, -64, 110, 64, 14);
    paint(ctx, linear(ctx, 0, -64, 0, 0, [[0, '#f6c15b'], [0.6, '#e7a03c'], [1, '#c77c2d']]), OUTLINE, 7);
    // straw texture
    ctx.save();
    roundedRect(ctx, -54, -63, 108, 62, 13);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 235, 155, 0.65)';
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 7; i++) {
      const y = -54 + i * 8;
      ctx.beginPath();
      ctx.moveTo(-44 + ((i * 23) % 24), y);
      ctx.lineTo(-18 + ((i * 31) % 30), y + 2);
      ctx.moveTo(8 + ((i * 17) % 20), y + 1);
      ctx.lineTo(44 + ((i * 11) % 10), y - 1);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(122, 71, 31, 0.55)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const y = -48 + i * 11;
      ctx.beginPath();
      ctx.moveTo(-40 + ((i * 29) % 30), y);
      ctx.lineTo(-12 + ((i * 13) % 30), y + 1);
      ctx.stroke();
    }
    ctx.restore();
    // twine bands
    for (const bx of [-24, 20]) {
      ctx.beginPath();
      ctx.moveTo(bx, -63);
      ctx.lineTo(bx + 2, -2);
      ctx.strokeStyle = '#7b4927';
      ctx.lineWidth = 7;
      ctx.stroke();
    }
    // loose straw
    ctx.strokeStyle = '#ffd57a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-52, -56);
    ctx.lineTo(-67, -66);
    ctx.moveTo(50, -48);
    ctx.lineTo(66, -55);
    ctx.moveTo(-50, -8);
    ctx.lineTo(-65, -2);
    ctx.stroke();
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-58, -59);
    ctx.lineTo(-68, -67);
    ctx.stroke();
    return ctx.restore();
  }

  if (type === 'fence') {
    // back rails
    const wood = linear(ctx, 0, -86, 0, 0, [[0, '#f8d6a2'], [0.55, '#e8b477'], [1, '#c98d58']]);
    for (const ry of [-64, -34]) {
      roundedRect(ctx, -67, ry, 134, 15, 7);
      paint(ctx, wood, OUTLINE, 7);
      ctx.beginPath();
      ctx.moveTo(-52, ry + 4);
      ctx.lineTo(-20, ry + 4);
      ctx.strokeStyle = 'rgba(255, 245, 214, 0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    // posts
    for (const px of [-51, 35]) {
      roundedRect(ctx, px, -86, 18, 86, 7);
      paint(ctx, wood, OUTLINE, 7);
      // pointed cap
      ctx.beginPath();
      ctx.moveTo(px - 2, -84);
      ctx.lineTo(px + 9, -97);
      ctx.lineTo(px + 20, -84);
      ctx.closePath();
      paint(ctx, '#f6d09a', OUTLINE, 6.5);
      // wood grain
      ctx.beginPath();
      ctx.moveTo(px + 9, -60);
      ctx.lineTo(px + 9, -36);
      ctx.moveTo(px + 9, -22);
      ctx.lineTo(px + 9, -8);
      ctx.strokeStyle = 'rgba(123, 73, 39, 0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    // warning paint stripe on top rail
    ctx.save();
    roundedRect(ctx, -66, -64, 132, 15, 7);
    ctx.clip();
    ctx.fillStyle = '#e2503a';
    for (let i = -4; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 22 - 12, -50);
      ctx.lineTo(i * 22 + 2, -50);
      ctx.lineTo(i * 22 + 18, -64);
      ctx.lineTo(i * 22 + 4, -64);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    roundedRect(ctx, -67, -64, 134, 15, 7);
    paint(ctx, null, OUTLINE, 7);
    return ctx.restore();
  }

  if (type === 'crate') {
    // bottom crate
    roundedRect(ctx, -46, -58, 92, 58, 7);
    paint(ctx, linear(ctx, 0, -58, 0, 0, [[0, '#dc9a5c'], [1, '#b66e3c']]), OUTLINE, 7);
    ctx.strokeStyle = 'rgba(92, 48, 29, 0.65)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-43, -55);
    ctx.lineTo(43, -3);
    ctx.moveTo(43, -55);
    ctx.lineTo(-43, -3);
    ctx.stroke();
    ctx.strokeStyle = '#e6aa70';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-41, -52);
    ctx.lineTo(39, -4);
    ctx.stroke();
    roundedRect(ctx, -46, -58, 92, 58, 7);
    paint(ctx, null, OUTLINE, 7);
    // top crate
    roundedRect(ctx, -31, -108, 62, 52, 7);
    paint(ctx, linear(ctx, 0, -108, 0, -56, [[0, '#efb679'], [1, '#cc8850']]), OUTLINE, 7);
    ctx.strokeStyle = 'rgba(92, 48, 29, 0.6)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-28, -105);
    ctx.lineTo(28, -59);
    ctx.moveTo(28, -105);
    ctx.lineTo(-28, -59);
    ctx.stroke();
    // stamped badge
    roundedRect(ctx, -21, -89, 42, 22, 5);
    paint(ctx, '#d9432f', OUTLINE, 4);
    ctx.fillStyle = '#fff7e6';
    ctx.font = '900 15px "Lilita One", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KFC', 0.5, -77.5);
    // nails
    ctx.fillStyle = '#5b3225';
    for (const [nx, ny] of [[-39, -51], [39, -51], [-39, -7], [39, -7], [-25, -102], [25, -102]]) {
      ctx.beginPath();
      ctx.arc(nx, ny, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    return ctx.restore();
  }

  if (type === 'churn') {
    ctx.fillStyle = 'rgba(45, 20, 45, 0.2)';
    ellipsePath(ctx, 2, 0, 38, 8);
    ctx.fill();
    // feet
    for (const fx of [-19, 19]) {
      roundedRect(ctx, fx - 6, -8, 12, 9, 3);
      paint(ctx, '#9ca8b8', OUTLINE, 5);
    }
    // can body
    ctx.beginPath();
    ctx.moveTo(-26, -72);
    ctx.lineTo(26, -72);
    ctx.bezierCurveTo(32, -58, 32, -26, 27, -8);
    ctx.lineTo(-27, -8);
    ctx.bezierCurveTo(-32, -26, -32, -58, -26, -72);
    ctx.closePath();
    paint(ctx, linear(ctx, -30, 0, 32, 0, [[0, '#f2f6fa'], [0.35, '#d8e0ea'], [0.72, '#b3bfce'], [1, '#8d9aab']]), OUTLINE, 7);
    // highlight
    ctx.beginPath();
    ctx.moveTo(-17, -64);
    ctx.quadraticCurveTo(-22, -42, -18, -20);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 5;
    ctx.stroke();
    // red band
    roundedRect(ctx, -28, -48, 56, 19, 4);
    paint(ctx, '#d9432f', OUTLINE, 4.5);
    ctx.fillStyle = '#fff7e6';
    ctx.font = '900 12px "Lilita One", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('FRESH', 0.5, -37.8);
    // neck + lid
    ctx.beginPath();
    ctx.moveTo(-17, -72);
    ctx.lineTo(-15, -92);
    ctx.lineTo(15, -92);
    ctx.lineTo(17, -72);
    ctx.closePath();
    paint(ctx, linear(ctx, -17, 0, 17, 0, [[0, '#eef3f8'], [0.6, '#c0cbd9'], [1, '#94a1b2']]), OUTLINE, 7);
    roundedRect(ctx, -21, -101, 42, 12, 5.5);
    paint(ctx, linear(ctx, 0, -101, 0, -89, [[0, '#ffffff'], [1, '#b8c4d3']]), OUTLINE, 6.5);
    // handle
    inkStroke(
      ctx,
      (c) => {
        c.moveTo(16, -88);
        c.bezierCurveTo(37, -86, 36, -62, 26, -56);
      },
      '#d5dde8',
      11,
      5.5,
    );
    return ctx.restore();
  }

  // barrel
  ctx.beginPath();
  ctx.moveTo(-31, -90);
  ctx.bezierCurveTo(-39, -68, -39, -24, -31, 0);
  ctx.lineTo(31, 0);
  ctx.bezierCurveTo(39, -24, 39, -68, 31, -90);
  ctx.closePath();
  paint(ctx, linear(ctx, -34, 0, 36, 0, [[0, '#d18a54'], [0.45, '#b76d3f'], [1, '#8f4a2e']]), OUTLINE, 7);
  // staves
  ctx.strokeStyle = 'rgba(92, 46, 28, 0.55)';
  ctx.lineWidth = 3.5;
  for (const sx of [-16, 0, 16]) {
    ctx.beginPath();
    ctx.moveTo(sx, -86);
    ctx.quadraticCurveTo(sx * 1.25, -45, sx, -4);
    ctx.stroke();
  }
  // red band + label
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-36, -63);
  ctx.quadraticCurveTo(0, -56, 36, -63);
  ctx.lineTo(36, -41);
  ctx.quadraticCurveTo(0, -34, -36, -41);
  ctx.closePath();
  paint(ctx, '#d9432f', OUTLINE, 5);
  ctx.fillStyle = '#fff7e6';
  ctx.font = '900 17px "Lilita One", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KFC', 0, -48.4);
  ctx.restore();
  // metal hoops
  for (const [hy, curve] of [[-82, -77], [-16, -10]]) {
    ctx.beginPath();
    ctx.moveTo(-35, hy + 7);
    ctx.quadraticCurveTo(0, curve, 35, hy + 7);
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = '#d7dee7';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  // lid ellipse
  ellipsePath(ctx, 0, -90, 31, 8);
  paint(ctx, '#c98250', OUTLINE, 6.5);
  return ctx.restore();
}

// ---------------------------------------------------------------------------
// Collectibles
// ---------------------------------------------------------------------------

export function drawCorn(ctx, x, y, scale = 1, time = 0, phase = 0) {
  const bob = Math.sin(time * 3.2 + x * 0.02 + phase) * 5;
  const rot = Math.sin(time * 2.4 + phase) * 0.14;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  // glow
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
  g.addColorStop(0, 'rgba(255, 233, 140, 0.42)');
  g.addColorStop(1, 'rgba(255, 233, 140, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(-0.32 + rot);

  // husk leaves
  ctx.beginPath();
  ctx.moveTo(-2, 12);
  ctx.bezierCurveTo(-18, 10, -25, 2, -25, -8);
  ctx.bezierCurveTo(-14, -4, -6, 2, -1, 8);
  ctx.closePath();
  paint(ctx, '#63b86a', OUTLINE, 4.5);
  ctx.beginPath();
  ctx.moveTo(2, 12);
  ctx.bezierCurveTo(17, 12, 26, 5, 27, -5);
  ctx.bezierCurveTo(16, -2, 7, 3, 1, 9);
  ctx.closePath();
  paint(ctx, '#7ccf75', OUTLINE, 4.5);

  // cob
  ellipsePath(ctx, 0, -4, 12.5, 22);
  paint(ctx, linear(ctx, -10, -24, 10, 18, [[0, '#fff09a'], [0.5, '#ffd45a'], [1, '#e99a32']]), OUTLINE, 5);

  // kernels
  ctx.save();
  ellipsePath(ctx, 0, -4, 11.5, 21);
  ctx.clip();
  ctx.strokeStyle = 'rgba(145, 85, 25, 0.55)';
  ctx.lineWidth = 2.2;
  for (let row = -4; row <= 4; row++) {
    for (let col = -1; col <= 1; col++) {
      const kx = col * 8 + (row % 2 === 0 ? 0 : 3.5) - 1.8;
      const ky = -24 + row * 4.8;
      ctx.beginPath();
      ctx.arc(kx, ky, 3.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255, 255, 230, 0.45)';
  ellipsePath(ctx, -5, -15, 3, 8, 0.2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

export function drawGoldenEgg(ctx, x, y, scale = 1, time = 0) {
  const bob = Math.sin(time * 2.6 + x * 0.01) * 7;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  // rotating rays
  ctx.save();
  ctx.rotate(time * 0.6);
  ctx.fillStyle = 'rgba(255, 229, 117, 0.18)';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(58, 84);
    ctx.lineTo(-58, 84);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const g = ctx.createRadialGradient(-6, -10, 4, 0, 0, 58);
  g.addColorStop(0, 'rgba(255, 244, 178, 0.65)');
  g.addColorStop(0.6, 'rgba(255, 211, 92, 0.22)');
  g.addColorStop(1, 'rgba(255, 211, 92, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(Math.sin(time * 1.8) * 0.08 - 0.08);

  // egg silhouette
  ctx.beginPath();
  ctx.moveTo(0, -37);
  ctx.bezierCurveTo(21, -37, 33, -8, 31, 12);
  ctx.bezierCurveTo(29, 31, 15, 39, 0, 39);
  ctx.bezierCurveTo(-15, 39, -29, 31, -31, 12);
  ctx.bezierCurveTo(-33, -8, -21, -37, 0, -37);
  ctx.closePath();
  paint(ctx, linear(ctx, -22, -34, 20, 38, [[0, '#fff9c7'], [0.4, '#ffe167'], [0.78, '#ffc13c'], [1, '#e69627']]), OUTLINE, 6.5);

  // highlight
  ctx.beginPath();
  ctx.moveTo(-18, -4);
  ctx.bezierCurveTo(-18, -18, -10, -28, -2, -29);
  ctx.strokeStyle = 'rgba(255, 255, 240, 0.8)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ellipsePath(ctx, -15, 9, 3, 5, 0.2);
  ctx.fill();

  // star emblem
  ctx.save();
  ctx.translate(4, 9);
  ctx.rotate(-0.12);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? 13 : 5.6;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  paint(ctx, '#e55438', OUTLINE, 4);
  ctx.restore();

  // sparkles
  const tw = (time * 2.5) % 1;
  for (const [sx, sy, sz, ph] of [[28, -30, 9, 0], [-31, -22, 7, 0.4], [33, 18, 6, 0.75]]) {
    const a = 0.55 + 0.45 * Math.sin(time * 5 + ph * 8);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(sz / 8, sz / 8);
    ctx.globalAlpha *= a;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 === 0 ? 8 : 2.6;
      const ang = (i * Math.PI) / 4;
      ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    ctx.closePath();
    ctx.fillStyle = '#fff8d6';
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  void tw;
}

export function drawFeather(ctx, x, y, scale = 1, time = 0) {
  const bob = Math.sin(time * 3 + x * 0.01) * 6;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);

  const g = ctx.createRadialGradient(0, 0, 3, 0, 0, 54);
  g.addColorStop(0, 'rgba(145, 246, 226, 0.55)');
  g.addColorStop(0.55, 'rgba(145, 246, 226, 0.18)');
  g.addColorStop(1, 'rgba(145, 246, 226, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.fill();

  // halo ring
  ctx.strokeStyle = 'rgba(189, 255, 240, 0.65)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([8, 9]);
  ctx.lineDashOffset = -time * 26;
  ctx.beginPath();
  ctx.arc(0, 0, 39, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.rotate(-0.6 + Math.sin(time * 2.2) * 0.16);

  // quill
  ctx.save();
  ctx.rotate(Math.PI / 4);
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(20, -22, 21, 4, 6, 22);
  ctx.bezierCurveTo(3, 26, 2, 29, 0, 33);
  ctx.bezierCurveTo(-2, 29, -3, 26, -6, 22);
  ctx.bezierCurveTo(-21, 4, -20, -22, 0, -34);
  ctx.closePath();
  paint(ctx, linear(ctx, -16, -30, 14, 26, [[0, '#f8fff2'], [0.5, '#9be6d6'], [1, '#3aa99f']]), OUTLINE, 6);
  // feather barb splits
  ctx.strokeStyle = 'rgba(38, 105, 104, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(0, 30);
  ctx.moveTo(0, -12);
  ctx.lineTo(12, -19);
  ctx.moveTo(0, 1);
  ctx.lineTo(14, -6);
  ctx.moveTo(0, -8);
  ctx.lineTo(-12, -15);
  ctx.moveTo(0, 6);
  ctx.lineTo(-13, -1);
  ctx.stroke();
  // notch tip
  ctx.beginPath();
  ctx.moveTo(12, -7);
  ctx.lineTo(19, -4);
  ctx.lineTo(11, 3);
  ctx.closePath();
  ctx.fillStyle = '#401f4b';
  ctx.fill();
  ctx.restore();
  ctx.restore();
}
