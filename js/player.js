// ─── Draw Avi ─────────────────────────────────────────────────────────────────
// sx, sy   = screen-space top-left corner of the hitbox
// facing   = 1 (right) or -1 (left)
// anim     = 0 idle | 1 walk-a | 2 jump | 3 walk-b | 4 squat
// inv      = invincibility frames (blinks when > 0)

function drawAvi(sx, sy, facing, anim, inv, hasHeadlamp = false) {
  if (inv > 0 && Math.floor(inv / 5) % 2 === 0) return; // blink effect

  const squat = anim === 4;
  ctx.save();
  ctx.translate(sx + 14, sy + (squat ? 28 : 20)); // pivot lower when squatting
  if (facing === -1) ctx.scale(-1, 1);

  const walk = (anim === 2 || squat) ? 0 : [0, 2, 0, -2][anim] || 0;
  const bodyBob = (anim === 1 || anim === 3) ? 1 : 0;
  const squatOff = squat ? 10 : 0;  // push body down when squatting

  // Headlamp (forehead light) — level 2 night
  if (hasHeadlamp) {
    ctx.fillStyle = '#FFF9C4';
    ctx.beginPath();
    ctx.ellipse(0, -42 + bodyBob + squatOff, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFDE7';
    ctx.beginPath();
    ctx.ellipse(0, -42 + bodyBob + squatOff, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    // Light cone glow (soft)
    const gr = ctx.createRadialGradient(0, -42 + bodyBob + squatOff, 0, 0, -42 + bodyBob + squatOff, 55);
    gr.addColorStop(0, 'rgba(255,249,196,0.25)');
    gr.addColorStop(0.4, 'rgba(255,249,196,0.08)');
    gr.addColorStop(1, 'rgba(255,249,196,0)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.ellipse(28, -42 + bodyBob + squatOff, 50, 35, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (squat) {
    // Squat pose — compressed, legs bent
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 18, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-11, -8 + squatOff, 22, 18);
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-10, -6 + squatOff, 20, 10);
    ctx.fillRect(-10, 4 + squatOff, 5, 8);
    ctx.fillRect(5, 4 + squatOff, 5, 8);
    ctx.fillStyle = '#FFD54F';
    ctx.fillRect(-8, 0 + squatOff, 2, 2);
    ctx.fillRect(6, 0 + squatOff, 2, 2);
    ctx.fillStyle = '#FFCC80';
    ctx.fillRect(-5, -14 + squatOff, 10, 8);
    ctx.fillRect(-11, -32 + squatOff, 22, 20);
    ctx.fillRect(9, -26 + squatOff, 5, 6);
    ctx.fillStyle = '#6D4C41';
    ctx.fillRect(-13, -32 + squatOff, 4, 10);
    ctx.fillStyle = '#111111';
    ctx.fillRect(-7, -27 + squatOff, 3, 4);
    ctx.fillRect(1, -27 + squatOff, 3, 4);
    ctx.fillStyle = '#8D4E3A';
    ctx.fillRect(3, -19 + squatOff, 5, 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-12, -48 + squatOff, 23, 12);
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-12, -40 + squatOff, 23, 4);
    ctx.fillRect(-12, -36 + squatOff, 27, 4);
    // Bent legs (squat)
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-10, 8 + squatOff, 8, 6);
    ctx.fillRect(2, 8 + squatOff, 8, 6);
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(-12, 13 + squatOff, 10, 3);
    ctx.fillRect(0, 13 + squatOff, 10, 3);
  } else {
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 25 + bodyBob, 13, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Back arm
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(7, -2 + walk, 5, 11);
    ctx.fillStyle = '#FFCC80';
    ctx.fillRect(7, 8 + walk, 4, 5);

    // Legs
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-9, 12 + walk + bodyBob, 7, 12);
    ctx.fillRect( 2, 12 - walk + bodyBob, 7, 12);

    // Shoes
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(-11, 23 + walk + bodyBob, 10, 4);
    ctx.fillRect(  1, 23 - walk + bodyBob, 10, 4);

    // White shirt
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-11, -9 + bodyBob, 22, 24);

    // Blue overalls
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-10, -7 + bodyBob, 20, 12);
    ctx.fillRect(-10,  5 + bodyBob, 5, 10);
    ctx.fillRect(  5,  5 + bodyBob, 5, 10);
    ctx.fillRect(-10, 10 + bodyBob, 20, 5);

    // Straps and buckles
    ctx.fillRect(-8, -2 + bodyBob, 3, 13);
    ctx.fillRect( 5, -2 + bodyBob, 3, 13);
    ctx.fillStyle = '#FFD54F';
    ctx.fillRect(-8, 1 + bodyBob, 2, 2);
    ctx.fillRect( 6, 1 + bodyBob, 2, 2);

    // Front arm
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-12, -2 - walk, 5, 11);
    ctx.fillStyle = '#FFCC80';
    ctx.fillRect(-11, 8 - walk, 4, 5);

    // Neck
    ctx.fillStyle = '#FFCC80';
    ctx.fillRect(-5, -16 + bodyBob, 10, 8);

    // Face block
    ctx.fillRect(-11, -38 + bodyBob, 22, 24);

    // Nose
    ctx.fillRect(9, -30 + bodyBob, 5, 8);

    // Side hair
    ctx.fillStyle = '#6D4C41';
    ctx.fillRect(-13, -38 + bodyBob, 4, 12);

    // Eyes
    ctx.fillStyle = '#111111';
    ctx.fillRect(-7, -31 + bodyBob, 3, 5);
    ctx.fillRect( 1, -31 + bodyBob, 3, 5);

    // Mouth
    ctx.fillStyle = '#8D4E3A';
    ctx.fillRect(3, -21 + bodyBob, 5, 2);

    // Cap top
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-12, -51 + bodyBob, 23, 13);

    // Blue cap band
    ctx.fillStyle = '#1565C0';
    ctx.fillRect(-12, -42 + bodyBob, 23, 4);

    // Brim
    ctx.fillRect(-12, -38 + bodyBob, 27, 4);
  }

  ctx.restore();
}
