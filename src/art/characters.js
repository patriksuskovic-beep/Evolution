// Cluck the chicken and the KFC owner — chunky, hand-inked vector characters.

import {
  OUTLINE,
  clamp,
  lerp,
  hash,
  roundedRect,
  paint,
  ellipsePath,
  linear,
  radial,
  inkStroke,
} from './util.js';

const BODY_FONT = '"Lilita One", "Arial Black", sans-serif';

// ---------------------------------------------------------------------------
// Bucket
// ---------------------------------------------------------------------------

/** Draws a KFC bucket hanging below (x, y) which marks the top centre. */
export function drawBucket(ctx, x, y, scale = 1, rot = 0, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);
  ctx.globalAlpha *= alpha;

  const bucketPath = () => {
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(26, 0);
    ctx.lineTo(18.5, 50);
    ctx.quadraticCurveTo(17.5, 54, 13, 54);
    ctx.lineTo(-13, 54);
    ctx.quadraticCurveTo(-17.5, 54, -18.5, 50);
    ctx.closePath();
  };

  // handle behind the rim
  ctx.beginPath();
  ctx.moveTo(-23, 1);
  ctx.bezierCurveTo(-22, -27, 22, -27, 23, 1);
  ctx.lineCap = 'round';
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = '#f5e3c8';
  ctx.lineWidth = 3.4;
  ctx.stroke();

  // bucket body
  bucketPath();
  paint(ctx, linear(ctx, 0, 0, 0, 54, [[0, '#fffaf0'], [0.65, '#fff0d4'], [1, '#e8cba5']]), OUTLINE, 6.5);

  // red stripes, clipped to the bucket
  ctx.save();
  bucketPath();
  ctx.clip();
  ctx.fillStyle = '#df4733';
  ctx.fillRect(-27, 3, 11, 54);
  ctx.fillRect(16, 3, 11, 54);
  ctx.fillRect(-9, 3, 18, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(-22, 3, 3, 54);
  ctx.restore();

  // label plaque
  roundedRect(ctx, -16, 15, 32, 22, 5);
  paint(ctx, '#fff8ea', OUTLINE, 4);
  ctx.fillStyle = '#d63c2a';
  ctx.font = `900 14px ${BODY_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KFC', 0.5, 26.8);
  ctx.font = '700 5.5px "Baloo 2 Variable", sans-serif';
  ctx.fillStyle = '#8a3a2f';
  ctx.fillText('FINGER LICKIN\'', 0, 35.3);

  // rim
  roundedRect(ctx, -30, -5, 60, 11, 5.5);
  paint(ctx, linear(ctx, 0, -5, 0, 6, [[0, '#fffdf5'], [1, '#ecd2af']]), OUTLINE, 6);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Cluck the chicken
// ---------------------------------------------------------------------------

/**
 * Draws Cluck with its feet at (x, footY).
 * opts: { state: 'run'|'idle'|'jump'|'fall'|'dash'|'cheer'|'caught', phase, time,
 *         hop, shield, alpha, facing }
 */
export function drawChicken(ctx, x, footY, scale = 1, opts = {}) {
  const {
    state = 'run',
    phase = 0,
    time = 0,
    hop = 0,
    shield = false,
    alpha = 1,
    facing = 1,
  } = opts;

  ctx.save();
  ctx.translate(x, footY - hop);
  ctx.scale(scale * facing, scale);
  ctx.globalAlpha *= alpha;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let bob = 0;
  let wingRot = -0.05;
  let bodyTilt = -0.04;

  if (state === 'run' || state === 'idle') {
    bob = -Math.abs(Math.sin(phase)) * 5 - 2;
    wingRot = -0.08 + Math.sin(phase) * 0.1;
  } else if (state === 'jump') {
    bob = 0;
    wingRot = -0.85 + Math.sin(time * 18) * 0.12;
    bodyTilt = -0.12;
  } else if (state === 'fall') {
    bob = 0;
    wingRot = -0.7 + Math.sin(time * 22) * 0.18;
    bodyTilt = 0.08;
  } else if (state === 'dash') {
    bob = 1;
    wingRot = 0.65;
    bodyTilt = 0.22;
  } else if (state === 'cheer') {
    bob = -Math.abs(Math.sin(time * 7)) * 8;
    wingRot = -1.0 + Math.sin(time * 14) * 0.25;
    bodyTilt = -0.1;
    bodyTilt += Math.sin(time * 7) * 0.04;
  } else if (state === 'caught') {
    bob = -14 + Math.sin(time * 16) * 4;
    wingRot = -1.15 + Math.sin(time * 20) * 0.45;
    bodyTilt = 0.15 + Math.sin(time * 16) * 0.05;
  }

  ctx.translate(0, bob);

  // ---- Tail feathers (behind body) ----
  ctx.save();
  ctx.translate(-38, -80);
  ctx.rotate(Math.sin(phase * 2 + time * 3) * 0.035);
  ctx.translate(38, 80);

  ctx.beginPath();
  ctx.moveTo(-34, -88);
  ctx.bezierCurveTo(-60, -114, -84, -118, -98, -100);
  ctx.bezierCurveTo(-82, -102, -68, -94, -52, -76);
  ctx.closePath();
  paint(ctx, '#ffd37f', OUTLINE, 7);

  ctx.beginPath();
  ctx.moveTo(-38, -78);
  ctx.bezierCurveTo(-66, -92, -88, -86, -98, -68);
  ctx.bezierCurveTo(-80, -74, -64, -70, -46, -62);
  ctx.closePath();
  paint(ctx, '#ffe4a8', OUTLINE, 7);

  ctx.beginPath();
  ctx.moveTo(-36, -68);
  ctx.bezierCurveTo(-64, -70, -82, -58, -88, -40);
  ctx.bezierCurveTo(-70, -48, -54, -48, -36, -52);
  ctx.closePath();
  paint(ctx, '#f3b35b', OUTLINE, 7);
  ctx.restore();

  // ---- Legs ----
  const drawLeg = (hipX, hipY, footX, footY, lift) => {
    const kneeX = (hipX + footX) / 2 + 9;
    const kneeY = (hipY + footY) / 2 - 2 - lift * 0.25;
    inkStroke(
      ctx,
      (c) => {
        c.moveTo(hipX, hipY);
        c.quadraticCurveTo(kneeX, kneeY, footX, footY);
      },
      '#f08d2d',
      16,
      8.5,
    );
    // three-toed foot
    inkStroke(
      ctx,
      (c) => {
        c.moveTo(footX, footY);
        c.lineTo(footX + 20, footY + 2);
        c.moveTo(footX, footY);
        c.lineTo(footX + 17, footY - 6);
        c.moveTo(footX, footY);
        c.lineTo(footX - 9, footY + 3);
      },
      '#f08d2d',
      12,
      6,
    );
  };

  let footAx = -4;
  let footAy = -7;
  let liftA = 0;
  let footBx = 8;
  let footBy = -7;
  let liftB = 0;

  if (state === 'run' || state === 'idle') {
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    footAx = -2 + s * 30;
    liftA = Math.max(0, c) * 22;
    footAy = -7 - liftA;
    footBx = 8 - s * 30;
    liftB = Math.max(0, -c) * 22;
    footBy = -7 - liftB;
  } else if (state === 'jump') {
    footAx = -16;
    footAy = -26;
    footBx = 18;
    footBy = -18;
  } else if (state === 'fall') {
    footAx = -12;
    footAy = -18;
    footBx = 22;
    footBy = -26;
  } else if (state === 'dash') {
    footAx = -30;
    footAy = -12;
    footBx = 26;
    footBy = -14;
  } else if (state === 'cheer') {
    footAx = -14;
    footAy = -10;
    footBx = 18;
    footBy = -10;
  } else if (state === 'caught') {
    footAx = -10 + Math.sin(time * 22) * 14;
    footAy = -32;
    footBx = 24 + Math.cos(time * 19) * 12;
    footBy = -26;
  }

  drawLeg(-8, -38, footAx, footAy, liftA);
  drawLeg(12, -38, footBx, footBy, liftB);

  // ---- Body ----
  ctx.save();
  ctx.translate(-4, -72);
  ctx.rotate(bodyTilt);

  ellipsePath(ctx, 0, 0, 54, 49);
  paint(
    ctx,
    linear(ctx, -24, -46, 20, 48, [[0, '#fff9e8'], [0.55, '#ffedc4'], [1, '#f3cb8a']]),
    OUTLINE,
    7,
  );

  // soft belly shade
  ctx.save();
  ellipsePath(ctx, 0, 0, 53, 48);
  ctx.clip();
  ctx.fillStyle = 'rgba(222, 158, 86, 0.34)';
  ellipsePath(ctx, 2, 38, 58, 32);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ellipsePath(ctx, -22, -28, 22, 12, -0.5);
  ctx.fill();
  ctx.restore();

  // teal bandolier with golden corn "ammo"
  const strap = (c) => {
    c.moveTo(34, -43);
    c.quadraticCurveTo(2, -2, -36, 30);
  };
  ctx.save();
  inkStroke(ctx, strap, '#2d8c85', 20, 11);
  ctx.strokeStyle = 'rgba(255, 227, 143, 0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  strap(ctx);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  for (const [bx, by] of [
    [19, -25],
    [-2, -4],
    [-22, 16],
  ]) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(0.78);
    roundedRect(ctx, -6.5, -11, 13, 22, 6);
    paint(ctx, '#ffd15a', OUTLINE, 4);
    ctx.fillStyle = 'rgba(255,250,215,0.7)';
    roundedRect(ctx, -2.5, -8, 4, 11, 2);
    ctx.fill();
    ctx.restore();
  }

  // wing
  ctx.save();
  ctx.translate(-14, -2);
  ctx.rotate(wingRot);
  ellipsePath(ctx, 0, 0, 31, 21, -0.22);
  paint(ctx, linear(ctx, -18, -20, 12, 20, [[0, '#fff8e5'], [1, '#f8dfb1']]), OUTLINE, 7);
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.quadraticCurveTo(-2, 12, 15, 4);
  ctx.moveTo(-11, -5);
  ctx.quadraticCurveTo(0, 2, 12, -4);
  ctx.strokeStyle = 'rgba(155, 100, 55, 0.55)';
  ctx.lineWidth = 3.6;
  ctx.stroke();
  ctx.restore();
  ctx.restore(); // end body

  // ---- Head ----
  const headX = 34;
  const headY = -108;

  // red comb peeking over the bandana
  ctx.beginPath();
  ctx.moveTo(22, -132);
  ctx.bezierCurveTo(22, -148, 34, -151, 38, -141);
  ctx.bezierCurveTo(42, -155, 55, -152, 54, -137);
  ctx.bezierCurveTo(58, -149, 69, -142, 66, -129);
  ctx.closePath();
  paint(ctx, '#e24a35', OUTLINE, 6.5);

  ellipsePath(ctx, headX, headY, 34, 34);
  paint(
    ctx,
    linear(ctx, headX - 18, headY - 30, headX + 16, headY + 32, [[0, '#fffbea'], [0.6, '#ffedc6'], [1, '#f4cd8d']]),
    OUTLINE,
    7,
  );

  // rosy cheek
  ctx.fillStyle = 'rgba(240, 125, 110, 0.4)';
  ellipsePath(ctx, 28, -94, 9, 6);
  ctx.fill();

  // bandana tails flying behind the head
  ctx.save();
  ctx.translate(6, -124);
  ctx.rotate(-0.08 + Math.sin(time * 9 + phase) * 0.13);
  ctx.beginPath();
  ctx.moveTo(4, -4);
  ctx.bezierCurveTo(-14, -14, -30, -12, -42, -2);
  ctx.bezierCurveTo(-28, 0, -20, 5, -8, 12);
  ctx.closePath();
  paint(ctx, '#cf3f2e', OUTLINE, 6);
  ctx.beginPath();
  ctx.moveTo(2, 4);
  ctx.bezierCurveTo(-12, 2, -24, 8, -30, 20);
  ctx.bezierCurveTo(-18, 16, -8, 16, 3, 12);
  ctx.closePath();
  paint(ctx, '#e24a35', OUTLINE, 6);
  ctx.restore();

  // bandana cap
  ctx.beginPath();
  ctx.moveTo(3, -110);
  ctx.bezierCurveTo(2, -138, 22, -150, 42, -145);
  ctx.bezierCurveTo(56, -142, 67, -130, 68, -116);
  ctx.bezierCurveTo(53, -126, 30, -125, 16, -104);
  ctx.closePath();
  paint(ctx, linear(ctx, 10, -148, 54, -110, [[0, '#ef5a40'], [1, '#c93829']]), OUTLINE, 7);
  ctx.beginPath();
  ctx.moveTo(14, -131);
  ctx.bezierCurveTo(26, -140, 42, -141, 54, -133);
  ctx.strokeStyle = 'rgba(255, 183, 140, 0.65)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // knot
  ellipsePath(ctx, 8, -115, 9, 8, 0.3);
  paint(ctx, '#e24a35', OUTLINE, 5.5);

  // eye
  if (state === 'caught') {
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(40, -116);
    ctx.lineTo(54, -102);
    ctx.moveTo(54, -116);
    ctx.lineTo(40, -102);
    ctx.stroke();
  } else {
    ellipsePath(ctx, 47, -108, 10.5, 13);
    paint(ctx, '#fffdf7', OUTLINE, 4.5);
    const lookX = state === 'dash' ? 3.5 : state === 'cheer' ? 2.5 : 2;
    ellipsePath(ctx, 49 + lookX, -107, 4.8, 7);
    ctx.fillStyle = OUTLINE;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(50.8 + lookX, -110, 1.9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }

  // determined eyebrow
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(35, -123);
  ctx.lineTo(56, -117);
  ctx.stroke();

  // wattle
  ctx.beginPath();
  ctx.moveTo(60, -82);
  ctx.bezierCurveTo(64, -68, 75, -64, 79, -70);
  ctx.bezierCurveTo(80, -78, 73, -82, 68, -84);
  ctx.closePath();
  paint(ctx, '#d9432f', OUTLINE, 5);

  // beak
  ctx.beginPath();
  ctx.moveTo(62, -108);
  ctx.bezierCurveTo(78, -108, 95, -100, 102, -91);
  ctx.bezierCurveTo(89, -86, 75, -88, 62, -92);
  ctx.closePath();
  paint(ctx, linear(ctx, 64, -108, 88, -88, [[0, '#ffc04b'], [1, '#f2942b']]), OUTLINE, 6.5);
  ctx.beginPath();
  ctx.moveTo(62, -93);
  ctx.bezierCurveTo(75, -89, 86, -86, 94, -85);
  ctx.bezierCurveTo(84, -76, 70, -76, 62, -82);
  ctx.closePath();
  paint(ctx, '#e17e24', OUTLINE, 5.5);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ellipsePath(ctx, 78, -101, 8, 2.6, -0.2);
  ctx.fill();

  ctx.restore();

  // shield bubble lives in world orientation (not flipped inside-out)
  if (shield) {
    ctx.save();
    ctx.translate(0, -76);
    const r = 92 + Math.sin(time * 5) * 3;
    const g = ctx.createRadialGradient(0, 0, r * 0.55, 0, 0, r);
    g.addColorStop(0, 'rgba(140, 255, 235, 0.02)');
    g.addColorStop(0.82, 'rgba(140, 255, 235, 0.1)');
    g.addColorStop(0.95, 'rgba(255, 241, 168, 0.36)');
    g.addColorStop(1, 'rgba(255, 244, 190, 0.0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 238, 164, 0.92)';
    ctx.lineWidth = 5;
    ctx.setLineDash([15, 10]);
    ctx.lineDashOffset = -time * 40;
    ctx.beginPath();
    ctx.arc(0, 0, r - 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < 3; i++) {
      const a = time * 1.6 + i * 2.1;
      const sx = Math.cos(a) * (r - 12);
      const sy = Math.sin(a * 1.3) * (r - 22);
      ctx.fillStyle = 'rgba(255, 251, 215, 0.95)';
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const rr = k % 2 === 0 ? 7 : 2.6;
        const aa = (k / 8) * Math.PI * 2;
        ctx.lineTo(sx + Math.cos(aa) * rr, sy + Math.sin(aa) * rr);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// The Colonel (portly KFC owner in white)
// ---------------------------------------------------------------------------

/**
 * Draws the KFC owner with feet at (x, footY).
 * opts: { state: 'run'|'idle'|'lunge'|'tired', phase, time, alpha, tilt }
 */
export function drawChef(ctx, x, footY, scale = 1, opts = {}) {
  const { state = 'run', phase = 0, time = 0, alpha = 1 } = opts;
  ctx.save();
  ctx.translate(x, footY);
  ctx.scale(scale, scale);
  ctx.globalAlpha *= alpha;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let bob = 0;
  let lean = 0.02;
  let armSwing = 0;

  if (state === 'run' || state === 'idle') {
    bob = -Math.abs(Math.sin(phase)) * 4.5 - 1;
    lean = 0.06 + Math.sin(phase * 2) * 0.015;
    armSwing = -Math.sin(phase) * 26;
  } else if (state === 'lunge') {
    bob = 0;
    lean = 0.13 + Math.sin(time * 18) * 0.02;
  } else if (state === 'tired') {
    bob = Math.sin(time * 6) * 2.5;
    lean = 0.14;
  }

  // ===== far arm carrying the bucket (behind the body) =====
  const bucketSwing = state === 'run' || state === 'idle' ? Math.sin(phase) * 9 : 0;
  const handX = -45 - Math.abs(bucketSwing) * 0.12;
  const handY = -82 + bucketSwing * 0.5;
  inkStroke(
    ctx,
    (c) => {
      c.moveTo(-20, -142 + bob);
      c.quadraticCurveTo(-48, -126 + bob, handX, handY);
    },
    '#fff3dc',
    21,
    13,
  );
  drawBucket(ctx, handX - 1, handY + 5, 0.92, -0.12 + bucketSwing * 0.008);
  ellipsePath(ctx, handX, handY, 11.5, 10.5);
  paint(ctx, '#f7c99f', OUTLINE, 5.5);

  // ===== legs =====
  const drawChefLeg = (hipX, hipY, footX, footY, lift) => {
    const kneeX = (hipX + footX) / 2 + 10;
    const kneeY = (hipY + footY) / 2 + 2 - lift * 0.35;
    inkStroke(
      ctx,
      (c) => {
        c.moveTo(hipX, hipY + bob);
        c.quadraticCurveTo(kneeX, kneeY, footX, footY);
      },
      '#2b3260',
      31,
      21,
    );
    // shoe
    ctx.save();
    ctx.translate(footX, footY);
    ellipsePath(ctx, 11, 2, 25, 12.5, -0.04);
    paint(ctx, linear(ctx, 0, -10, 0, 14, [[0, '#3a2a45'], [1, '#22182d']]), OUTLINE, 6.5);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ellipsePath(ctx, 10, -4, 13, 3.2);
    ctx.fill();
    ctx.restore();
  };

  let footA = [-4, -7];
  let footB = [12, -7];
  if (state === 'run' || state === 'idle') {
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    footA = [-2 + s * 33, -7 - Math.max(0, c) * 23];
    footB = [12 - s * 33, -7 - Math.max(0, -c) * 23];
  } else if (state === 'lunge') {
    footA = [-26, -7];
    footB = [34, -7];
  } else if (state === 'tired') {
    footA = [-24, -7];
    footB = [26, -7];
  }
  drawChefLeg(-15, -78, footA[0], footA[1]);
  drawChefLeg(18, -78, footB[0], footB[1]);

  // ===== torso =====
  ctx.save();
  ctx.translate(2, -116 + bob);
  ctx.rotate(lean * 0.65);

  ellipsePath(ctx, 0, 0, 49, 57);
  paint(
    ctx,
    linear(ctx, -30, -52, 24, 58, [[0, '#fffdf6'], [0.6, '#fff3dd'], [1, '#ead3b6']]),
    OUTLINE,
    7,
  );

  // shading + apron panel
  ctx.save();
  ellipsePath(ctx, 0, 0, 48, 56);
  ctx.clip();
  ctx.fillStyle = 'rgba(212, 181, 144, 0.32)';
  ellipsePath(ctx, 26, 44, 48, 36);
  ctx.fill();
  ctx.restore();

  // red KFC apron
  roundedRect(ctx, -15, -20, 51, 62, 10);
  paint(ctx, linear(ctx, -10, -20, 30, 42, [[0, '#ee5940'], [0.55, '#d8422f'], [1, '#bd3325']]), OUTLINE, 6);
  ctx.beginPath();
  ctx.moveTo(-8, -12);
  ctx.lineTo(-8, 34);
  ctx.strokeStyle = 'rgba(255, 174, 140, 0.5)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#fff8ea';
  ctx.font = `900 21px ${BODY_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KFC', 11, 7);
  // pocket seam
  ctx.strokeStyle = 'rgba(74, 22, 33, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1, 23);
  ctx.lineTo(22, 23);
  ctx.stroke();

  // white double-breasted buttons above apron
  for (const bx of [10, 25]) {
    ellipsePath(ctx, bx, -34, 3.2, 3.2);
    ctx.fillStyle = '#bca58d';
    ctx.fill();
  }
  ctx.restore();

  // neckerchief
  ctx.save();
  ctx.translate(12, -154 + bob);
  ctx.beginPath();
  ctx.moveTo(-17, -6);
  ctx.lineTo(24, -7);
  ctx.lineTo(19, 8);
  ctx.lineTo(5, 22);
  ctx.lineTo(-10, 7);
  ctx.closePath();
  paint(ctx, '#d9432f', OUTLINE, 5.5);
  ctx.restore();

  // ===== head =====
  ctx.save();
  ctx.translate(0, bob);
  const headX = 21;
  const headY = -170;

  // ear behind face
  ellipsePath(ctx, 0, headY + 3, 10, 12);
  paint(ctx, '#f4bd91', OUTLINE, 5.5);

  ellipsePath(ctx, headX, headY, 31, 31);
  paint(
    ctx,
    linear(ctx, headX - 16, headY - 28, headX + 20, headY + 30, [[0, '#ffdcb8'], [0.55, '#f8c99f'], [1, '#eaa97c']]),
    OUTLINE,
    7,
  );

  // jowly cheek
  ctx.fillStyle = 'rgba(226, 111, 92, 0.26)';
  ellipsePath(ctx, 31, -150, 11, 7.5);
  ctx.fill();

  // round glasses
  for (const [gx, gy, gr] of [
    [14, -173, 10.5],
    [40, -170, 12.5],
  ]) {
    ellipsePath(ctx, gx, gy, gr, gr);
    paint(ctx, 'rgba(255, 252, 240, 0.35)', OUTLINE, 4.8);
  }
  // bridge
  ctx.beginPath();
  ctx.moveTo(24.5, -172);
  ctx.lineTo(27.5, -172);
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 4.5;
  ctx.stroke();
  // temple arm
  ctx.beginPath();
  ctx.moveTo(3.5, -173);
  ctx.lineTo(-2, -172);
  ctx.stroke();

  // pupils
  ellipsePath(ctx, 18, -171.5, 3.4, 4.2);
  ctx.fillStyle = OUTLINE;
  ctx.fill();
  ellipsePath(ctx, 44.5, -169, 4, 4.8);
  ctx.fill();

  // angry eyebrows
  ctx.strokeStyle = '#f7eadb';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(6, -187);
  ctx.lineTo(25, -181);
  ctx.moveTo(35, -183);
  ctx.lineTo(56, -186);
  ctx.stroke();
  ctx.strokeStyle = OUTLINE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(6, -190);
  ctx.lineTo(25, -184);
  ctx.moveTo(35, -186);
  ctx.lineTo(56, -189);
  ctx.stroke();

  // nose
  ellipsePath(ctx, 53, -160, 11, 9.5, -0.1);
  paint(ctx, '#f5b589', OUTLINE, 5.5);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ellipsePath(ctx, 50, -165, 4.5, 2.4, -0.2);
  ctx.fill();

  // mouth under moustache
  if (state === 'lunge') {
    ellipsePath(ctx, 44, -140, 9.5, 7.5);
    paint(ctx, '#642335', OUTLINE, 5);
    ctx.fillStyle = '#fff4e3';
    roundedRect(ctx, 38, -145, 12, 4.2, 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(35, -140);
    ctx.quadraticCurveTo(46, -132, 58, -139);
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 5.5;
    ctx.stroke();
  }

  // handlebar moustache
  ctx.beginPath();
  ctx.moveTo(33, -153);
  ctx.bezierCurveTo(42, -164, 62, -160, 72, -146);
  ctx.bezierCurveTo(75, -142, 77, -140, 79, -141);
  ctx.bezierCurveTo(77, -131, 61, -135, 46, -143);
  ctx.bezierCurveTo(40, -146, 35, -148, 33, -153);
  ctx.closePath();
  paint(ctx, '#fffaf0', OUTLINE, 5);
  ctx.beginPath();
  ctx.moveTo(35, -151);
  ctx.bezierCurveTo(26, -160, 13, -153, 7, -143);
  ctx.bezierCurveTo(18, -146, 29, -143, 41, -143);
  ctx.closePath();
  paint(ctx, '#fffaf0', OUTLINE, 5);

  // goatee
  ctx.beginPath();
  ctx.moveTo(34, -136);
  ctx.bezierCurveTo(46, -136, 56, -132, 61, -117);
  ctx.bezierCurveTo(53, -123, 42, -124, 32, -132);
  ctx.closePath();
  paint(ctx, '#fffaf0', OUTLINE, 5);

  // ===== chef hat =====
  // puffs first, band on top so the base seams disappear
  const puffGrad = linear(ctx, 0, -252, 28, -184, [[0, '#fffef8'], [0.62, '#fff5e4'], [1, '#ecd8be']]);
  for (const [px, py, pr] of [
    [-9, -210, 19],
    [17, -224, 25],
    [44, -218, 24],
    [62, -201, 18],
    [27, -198, 21],
  ]) {
    ellipsePath(ctx, px, py, pr, pr);
    paint(ctx, puffGrad, OUTLINE, 7);
  }
  // soft folds
  ctx.strokeStyle = 'rgba(176, 143, 112, 0.5)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(8, -218);
  ctx.quadraticCurveTo(16, -206, 14, -195);
  ctx.moveTo(42, -226);
  ctx.quadraticCurveTo(38, -212, 43, -199);
  ctx.stroke();

  roundedRect(ctx, -11, -201, 67, 16, 8);
  paint(ctx, linear(ctx, 0, -201, 0, -185, [[0, '#fffdf6'], [1, '#f0dec6']]), OUTLINE, 7);
  // red ribbon band
  roundedRect(ctx, -5, -193, 55, 6.5, 3.2);
  paint(ctx, '#d9432f', 'rgba(53,27,63,0.55)', 2.6);

  ctx.restore(); // end head

  // ===== front arm =====
  let shX = 30;
  let shY = -140 + bob;
  let elX;
  let elY;
  let hX;
  let hY;

  if (state === 'lunge') {
    elX = 58;
    elY = -130 + bob;
    hX = 84;
    hY = -124 + bob;
  } else if (state === 'tired') {
    elX = 42;
    elY = -104 + bob;
    hX = 52;
    hY = -76 + bob;
  } else {
    elX = 54 + armSwing * 0.28;
    elY = -122 + bob + armSwing * 0.18;
    hX = 70 + armSwing * 0.75;
    hY = -134 + bob + armSwing;
  }

  inkStroke(
    ctx,
    (c) => {
      c.moveTo(shX, shY);
      c.quadraticCurveTo(elX, elY, hX, hY);
    },
    '#fff6e2',
    22,
    14,
  );
  // cuff
  ctx.beginPath();
  ctx.arc(hX, hY, 13, 0, Math.PI * 2);
  paint(ctx, '#fff6e2', OUTLINE, 6);
  ellipsePath(ctx, hX + 4, hY, 11.5, 10.5);
  paint(ctx, '#f8c99f', OUTLINE, 5.5);
  // pointing finger
  if (state === 'lunge' || state === 'run' || state === 'idle') {
    inkStroke(
      ctx,
      (c) => {
        c.moveTo(hX + 12, hY - 1);
        c.lineTo(hX + 27, hY - 5 + (state === 'run' ? armSwing * 0.15 : 0));
      },
      '#f8c99f',
      12,
      6.5,
    );
  }

  if (state === 'tired') {
    ctx.fillStyle = '#bfe9f4';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(66, -198 + Math.sin(time * 3) * 4);
    ctx.bezierCurveTo(73, -188 + Math.sin(time * 3) * 4, 73, -181 + Math.sin(time * 3) * 4, 66, -181 + Math.sin(time * 3) * 4);
    ctx.bezierCurveTo(59, -181 + Math.sin(time * 3) * 4, 59, -188 + Math.sin(time * 3) * 4, 66, -198 + Math.sin(time * 3) * 4);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
