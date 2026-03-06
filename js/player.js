// ─── Draw Avi ─────────────────────────────────────────────────────────────────
// sx, sy   = screen-space top-left corner of the hitbox
// facing   = 1 (right) or -1 (left)
// anim     = 0 idle | 1 walk-a | 2 jump | 3 walk-b
// inv      = invincibility frames (blinks when > 0)

function drawAvi(sx, sy, facing, anim, inv) {
  if (inv > 0 && Math.floor(inv / 5) % 2 === 0) return; // blink effect

  ctx.save();
  ctx.translate(sx + 14, sy + 20); // pivot = horizontal centre, ~mid-body
  if (facing === -1) ctx.scale(-1, 1);

  const walk = anim === 2 ? 0 : [0, 2, 0, -2][anim];
  const bodyBob = (anim === 1 || anim === 3) ? 1 : 0;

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
  ctx.fillRect(-10, -7 + bodyBob, 20, 12);  // chest
  ctx.fillRect(-10,  5 + bodyBob, 5, 10);  // left side
  ctx.fillRect(  5,  5 + bodyBob, 5, 10);  // right side
  ctx.fillRect(-10, 10 + bodyBob, 20, 5);  // waist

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

  // Brim, Mario-like and simple
  ctx.fillRect(-12, -38 + bodyBob, 27, 4);

  ctx.restore();
}
