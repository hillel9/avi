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

// ─── Draw Mouse (cave enemy, level 3) ─────────────────────────────────────
function drawMouse(sx, sy, facing, anim) {
  ctx.save();
  ctx.translate(sx + 12, sy + 11);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.translate(-12, -11);

  const bob = Math.sin(frame * 0.15 + anim) * 1;
  // Body — gray
  ctx.fillStyle = '#9E9E9E';
  ctx.fillRect(4, 6 + bob, 16, 12);
  ctx.fillStyle = '#BDBDBD';
  ctx.fillRect(5, 7 + bob, 14, 4);
  // Head
  ctx.fillStyle = '#757575';
  ctx.fillRect(18, 8 + bob, 6, 8);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(22, 10 + bob, 2, 2);  // eye
  // Ears
  ctx.fillStyle = '#9E9E9E';
  ctx.beginPath();
  ctx.ellipse(20, 6 + bob, 4, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(24, 6 + bob, 4, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tail
  ctx.fillStyle = '#757575';
  ctx.fillRect(-4, 12 + bob, 8, 2);
  // Legs (animated)
  const ly = anim % 2 === 0 ? 0 : 1;
  ctx.fillStyle = '#616161';
  ctx.fillRect(6, 18 + ly, 2, 4);
  ctx.fillRect(14, 18 - ly, 2, 4);

  ctx.restore();
}

// ─── Draw Spider (cave ceiling, white) ──────────────────────────────────────
// Hangs from ceiling on white thread, faces down
function drawSpider(sx, sy, ceilingY = CAVE_CEILING_H) {
  ctx.save();

  // White wire/thread from ceiling to spider
  const threadTop = ceilingY;
  const threadBot = sy + 6;  // attachment at top of spider
  if (threadBot > threadTop) {
    ctx.strokeStyle = '#F0F0F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sx + 11, threadTop);
    ctx.lineTo(sx + 11, threadBot);
    ctx.stroke();
  }

  ctx.translate(sx + 11, sy + 13);

  // Body — white/cream
  ctx.fillStyle = '#F5F5F5';
  ctx.beginPath();
  ctx.ellipse(0, 8, 10, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(0, 6, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#EEEEEE';
  ctx.beginPath();
  ctx.arc(0, -2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(-2, -3, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, -3, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Legs — 4 pairs, splayed down
  const legPairs = [[-8, 4], [-6, 10], [6, 10], [8, 4]];
  const wiggle = Math.sin(frame * 0.2) * 2;
  ctx.strokeStyle = '#E0E0E0';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  legPairs.forEach(([lx, ly], i) => {
    const w = (i < 2 ? -1 : 1) * (4 + wiggle);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + w, ly + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-lx, ly);
    ctx.lineTo(-lx - w, ly + 8);
    ctx.stroke();
  });

  ctx.restore();
}

// ─── Draw Nesher (Israeli eagle) ─────────────────────────────────────────────
// sx, sy = screen position; facing = 1 (right) or -1 (left)
function drawNesher(sx, sy, facing) {
  ctx.save();
  ctx.translate(sx + 20, sy + 14);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.translate(-20, -14);

  // Body — brown/gold eagle
  ctx.fillStyle = '#8B6914';
  ctx.beginPath();
  ctx.ellipse(12, 14, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#A67C00';
  ctx.beginPath();
  ctx.ellipse(12, 14, 10, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#8B6914';
  ctx.beginPath();
  ctx.arc(28, 8, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F4D03F';
  ctx.beginPath();
  ctx.moveTo(34, 8);
  ctx.lineTo(40, 6);
  ctx.lineTo(40, 10);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(30, 7, 2, 0, Math.PI * 2);
  ctx.fill();

  // Wings (spread)
  ctx.fillStyle = '#6B4E0A';
  ctx.beginPath();
  ctx.ellipse(8, 12, 8, 4, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(16, 12, 8, 4, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8B6914';
  ctx.beginPath();
  ctx.ellipse(4, 14, 6, 3, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(20, 14, 6, 3, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Tail feathers
  ctx.fillStyle = '#6B4E0A';
  ctx.beginPath();
  ctx.moveTo(2, 14);
  ctx.lineTo(-4, 10);
  ctx.lineTo(-2, 16);
  ctx.lineTo(-6, 18);
  ctx.lineTo(0, 18);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}
