// ─── Draw Scorpion ────────────────────────────────────────────────────────────
// sx, sy   = screen-space top-left of the enemy hitbox
// facing   = 1 (right) or -1 (left)
// anim     = 0 or 1 (alternating leg positions)

function drawScorpion(sx, sy, facing, anim) {
  ctx.save();
  ctx.translate(sx + 16, sy + 15);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.translate(-16, -15);

  // Body
  ctx.fillStyle = '#BF360C'; ctx.fillRect(6,  8, 20, 14);
  ctx.fillStyle = '#E64A19'; ctx.fillRect(7,  9, 18,  5); // highlight

  // Head
  ctx.fillStyle = '#D84315'; ctx.fillRect(24, 10, 10, 11);

  // Eyes
  ctx.fillStyle = '#111';    ctx.fillRect(31, 12, 2, 2); ctx.fillRect(31, 15, 2, 2);
  ctx.fillStyle = '#F44336'; ctx.fillRect(32, 12, 1, 1); ctx.fillRect(32, 15, 1, 1);

  // Claws
  ctx.fillStyle = '#BF360C';
  ctx.fillRect(32,  7, 7, 4); ctx.fillRect(36,  3, 4, 6); // upper claw
  ctx.fillRect(32, 17, 7, 4); ctx.fillRect(36, 18, 4, 6); // lower claw
  ctx.fillStyle = '#FF5722';
  ctx.fillRect(37, 3, 3, 3);  // upper tip
  ctx.fillRect(37, 20, 3, 3); // lower tip

  // Legs (animated)
  const ly = anim === 0 ? 0 : 2;
  [-2, 2, 6, 10].forEach((lx, i) => {
    const ldy = i % 2 === 0 ? ly : -ly;
    ctx.fillStyle = '#BF360C';
    ctx.fillRect(8 + lx, 22 + ldy, 3,  8); // leg
    ctx.fillRect(8 + lx - 1, 29 + ldy, 5, 2); // foot
  });

  // Tail segments (curving upward)
  ctx.fillStyle = '#BF360C';
  ctx.fillRect( 2,  8, 5, 4);
  ctx.fillRect(-1,  4, 4, 6);
  ctx.fillRect(-3,  0, 4, 6);
  ctx.fillRect(-4, -4, 5, 5);

  // Stinger
  ctx.fillStyle = '#FF8F00'; ctx.fillRect(-3, -8, 3, 6);
  ctx.fillStyle = '#FFC107'; ctx.fillRect(-2,-10, 2, 3);

  ctx.restore();
}
