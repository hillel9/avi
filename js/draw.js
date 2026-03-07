// ─── Shape Helpers ────────────────────────────────────────────────────────────

// Rounded rectangle path (call ctx.fill() / ctx.stroke() after)
function rrect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r); ctx.closePath();
}

function pyrm(x, bY, w, h) {
  ctx.beginPath();
  ctx.moveTo(x, bY); ctx.lineTo(x + w / 2, bY - h); ctx.lineTo(x + w, bY);
  ctx.closePath(); ctx.fill();
}

function dune(x, bY, w, h) {
  ctx.beginPath(); ctx.moveTo(x, bY);
  ctx.bezierCurveTo(x + w * .25, bY, x + w * .4, bY - h, x + w * .5, bY - h);
  ctx.bezierCurveTo(x + w * .6, bY - h, x + w * .75, bY, x + w, bY);
  ctx.closePath(); ctx.fill();
}

function drawPalmTree(x, baseY, scale = 1, silhouette = false) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);

  const trunk = silhouette ? '#1a1208' : '#7B4F1D';
  const trunk2 = silhouette ? '#0f0a0a' : '#94602A';
  const frond = silhouette ? '#0d0a08' : '#2E7D32';
  const frond2 = silhouette ? '#0a0806' : '#43A047';

  ctx.fillStyle = trunk;
  ctx.fillRect(-4, -58, 8, 58);
  ctx.fillStyle = trunk2;
  [-48, -36, -24, -12].forEach(y => ctx.fillRect(-5, y, 10, 2));

  ctx.fillStyle = frond;
  [
    [-24, -58, 26, 8],
    [-20, -66, 24, 7],
    [-6, -70, 26, 7],
    [6, -66, 24, 7],
    [10, -58, 26, 8],
  ].forEach(([fx, fy, fw, fh]) => ctx.fillRect(fx, fy, fw, fh));

  ctx.fillStyle = frond2;
  ctx.fillRect(-2, -64, 16, 4);

  ctx.restore();
}

// ─── Level splash screen ───────────────────────────────────────────────────────
function drawLevelSplash() {
  const savedCam = cam;
  cam = 0;
  drawBG();
  cam = savedCam;

  // Dark overlay
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(0, 0, W, H);

  // Level name panel
  const name = LEVEL_NAMES[currentLevel] || 'Level ' + currentLevel;
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  rrect(W / 2 - 220, H / 2 - 55, 440, 110, 16);
  ctx.fill();
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 3;
  rrect(W / 2 - 220, H / 2 - 55, 440, 110, 16);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFD700';
  ctx.font = 'bold 36px monospace';
  ctx.fillText(name, W / 2, H / 2 - 10);
  ctx.fillStyle = '#FFF9C4';
  ctx.font = '14px monospace';
  ctx.fillText('Starting in ' + Math.max(1, Math.ceil(splashTimer / 60)) + '...', W / 2, H / 2 + 28);

  ctx.textAlign = 'left';
}

// ─── Background ───────────────────────────────────────────────────────────────
function drawBG() {
  const isNight = currentLevel >= 2;

  if (isNight) {
    // Night desert sky
    const g = ctx.createLinearGradient(0, 0, 0, GY);
    g.addColorStop(0, '#0a0a1a'); g.addColorStop(0.3, '#1a1a3a');
    g.addColorStop(0.6, '#2d1b4e'); g.addColorStop(1, '#1a0f2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Stars
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 80; i++) {
      const sx = ((i * 137 + 42) % (W + 200)) - 100 - cam * 0.02;
      const sy = (i * 73 + 19) % (GY - 40) + 20;
      const twinkle = 0.4 + Math.sin(frame * 0.03 + i) * 0.3;
      ctx.globalAlpha = twinkle;
      ctx.beginPath(); ctx.arc(sx, sy, 1 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Moon
    const moonX = W * 0.78 - (cam * 0.006 % W);
    ctx.fillStyle = '#FFFDE7'; ctx.beginPath(); ctx.arc(moonX, 55, 32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1a3a'; ctx.beginPath(); ctx.arc(moonX + 8, 50, 12, 0, Math.PI * 2); ctx.fill();

    // Darker sand dunes
    ctx.fillStyle = '#3d2e1a';
    for (let i = 0; i < 12; i++) {
      const dx = ((i * 260 - cam * 0.28) % (W + 320)) - 160;
      dune(dx, GY + 1, 270, 38);
    }

    [
      [120, 0.84], [520, 0.76], [910, 0.88], [1320, 0.8],
      [1710, 0.92], [2130, 0.78], [2550, 0.9], [2960, 0.82],
      [3380, 0.86], [3810, 0.76], [4260, 0.9], [4720, 0.82],
    ].forEach(([x, scale]) => drawPalmTree(x - cam * 0.38, GY, scale, true));
  } else {
    // Day desert sky
    const g = ctx.createLinearGradient(0, 0, 0, GY);
    g.addColorStop(0, '#C94B10'); g.addColorStop(0.4, '#FF8C00');
    g.addColorStop(0.8, '#FFB347'); g.addColorStop(1, '#FFD4A0');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    const sunX = W * 0.82 - (cam * 0.008 % W);
    ctx.fillStyle = '#FFF9C4'; ctx.beginPath(); ctx.arc(sunX, 60, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF176'; ctx.beginPath(); ctx.arc(sunX, 60, 34, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#B8780E';
    for (let i = 0; i < 12; i++) {
      const dx = ((i * 260 - cam * 0.28) % (W + 320)) - 160;
      dune(dx, GY + 1, 270, 38);
    }

    [
      [120, 0.84], [520, 0.76], [910, 0.88], [1320, 0.8],
      [1710, 0.92], [2130, 0.78], [2550, 0.9], [2960, 0.82],
      [3380, 0.86], [3810, 0.76], [4260, 0.9], [4720, 0.82],
    ].forEach(([x, scale]) => drawPalmTree(x - cam * 0.38, GY, scale));
  }
}

// ─── Platforms & Ground ───────────────────────────────────────────────────────
function drawPlatforms() {
  const isNight = currentLevel >= 2;
  platforms.forEach(p => {
    const sx = p.x - cam;
    if (sx + p.w < 0 || sx > W) return;

    if (p.t === 0) {
      const g = ctx.createLinearGradient(0, p.y, 0, p.y + 32);
      if (isNight) {
        g.addColorStop(0, '#5c4520'); g.addColorStop(0.3, '#3d2e14'); g.addColorStop(1, '#2a1f0d');
      } else {
        g.addColorStop(0, '#E8A838'); g.addColorStop(0.3, '#C4861A'); g.addColorStop(1, '#8B5E0A');
      }
      ctx.fillStyle = g; ctx.fillRect(sx, p.y, p.w, p.h);
      ctx.fillStyle = isNight ? '#4a3818' : '#F0B840'; ctx.fillRect(sx, p.y, p.w, 3);
      ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1;
      for (let tx = Math.ceil(sx / 42) * 42; tx < sx + p.w; tx += 42) {
        ctx.beginPath(); ctx.moveTo(tx, p.y); ctx.lineTo(tx, p.y + 22); ctx.stroke();
      }
    } else {
      if (isNight) {
        ctx.fillStyle = '#6b5a2a'; ctx.fillRect(sx, p.y, p.w, p.h);
        ctx.fillStyle = '#7a6828'; ctx.fillRect(sx, p.y, p.w, 3);
        ctx.fillStyle = '#4a3a10'; ctx.fillRect(sx, p.y + p.h - 3, p.w, 3);
      } else {
        ctx.fillStyle = '#C8962A'; ctx.fillRect(sx, p.y, p.w, p.h);
        ctx.fillStyle = '#F0B640'; ctx.fillRect(sx, p.y, p.w, 3);
        ctx.fillStyle = '#A07010'; ctx.fillRect(sx, p.y + p.h - 3, p.w, 3);
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1;
      for (let tx = sx; tx < sx + p.w; tx += 22) {
        ctx.beginPath(); ctx.moveTo(tx, p.y); ctx.lineTo(tx, p.y + p.h); ctx.stroke();
      }
    }
  });

  drawHazards();
}

function drawCactus(x, gy, scale = 1, silhouette = false) {
  if (x < -50 || x > W + 50) return;
  ctx.save();
  ctx.translate(x, gy);
  ctx.scale(scale, scale);
  const col1 = silhouette ? '#1a2518' : '#4A9B4A';
  const col2 = silhouette ? '#0f1810' : '#5CB85C';
  ctx.fillStyle = col1;
  ctx.fillRect(-5, -55, 10, 55);
  ctx.fillRect(-20, -38, 15, 8);
  ctx.fillRect(-20, -50, 8, 16);
  ctx.fillRect(5, -32, 15, 8);
  ctx.fillRect(12, -43, 8, 16);
  ctx.fillStyle = col2;
  ctx.fillRect(-4, -57, 8, 5);
  ctx.restore();
}

function drawHazards() {
  hazards.forEach(h => {
    const sx = h.x - cam;
    if (sx < -50 || sx > W + 50) return;

    const grow = 0.9 + Math.sin(frame * 0.08 + h.phase) * 0.1;
    drawCactus(sx, h.y, grow, currentLevel >= 2);
  });
}

function drawGiantPitaFalafel(cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Pita pocket
  ctx.fillStyle = '#E2B36B';
  ctx.beginPath();
  ctx.ellipse(0, 0, 36, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F1C27D';
  ctx.beginPath();
  ctx.ellipse(0, -3, 31, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pocket opening
  ctx.fillStyle = '#8D5A24';
  ctx.beginPath();
  ctx.ellipse(8, 0, 23, 16, -0.12, 0, Math.PI * 2);
  ctx.fill();

  // Salad / filling
  ctx.fillStyle = '#66BB6A';
  ctx.beginPath(); ctx.arc(-5, -8, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(16, -4, 6, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#EF5350';
  ctx.beginPath(); ctx.arc(2, -2, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(13, 4, 4, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = '#CE93D8';
  ctx.fillRect(-1, -13, 3, 16);
  ctx.fillRect(10, -11, 3, 15);

  // Falafel balls peeking out
  ctx.fillStyle = '#5D3F0A';
  [[-8, 8], [5, 10], [17, 8]].forEach(([dx, dy]) => {
    ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#8D6E34';
  [[-8, 8], [5, 10], [17, 8]].forEach(([dx, dy]) => {
    ctx.beginPath(); ctx.arc(dx, dy, 6, 0, Math.PI * 2); ctx.fill();
  });

  ctx.restore();
}

function drawMenorah(x, y, scale = 1, glow = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (glow > 0) {
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#FFF59D';
    ctx.beginPath();
    ctx.arc(0, -14, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Base and stem
  ctx.fillStyle = '#FFD54F';
  ctx.fillRect(-10, 8, 20, 3);
  ctx.fillRect(-4, -10, 8, 18);

  // Branches
  ctx.fillRect(-12, -2, 24, 3);
  ctx.fillRect(-14, -8, 5, 3);
  ctx.fillRect(9, -8, 5, 3);
  ctx.fillRect(-18, -12, 5, 3);
  ctx.fillRect(13, -12, 5, 3);

  // Candle tops
  [-16, -11, -6, 0, 6, 11, 16].forEach(cx => {
    ctx.fillRect(cx - 1, -16, 2, 6);
  });

  // Flames
  ctx.fillStyle = '#FFF176';
  [-16, -11, -6, 0, 6, 11, 16].forEach(cx => {
    ctx.beginPath();
    ctx.arc(cx, -18, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

// ─── Goal (giant falafel on a pole) ──────────────────────────────────────────
function drawGoal() {
  const sx = GOAL_X - cam;
  if (sx + 80 < 0 || sx > W) return;

  // Pole
  ctx.fillStyle = '#9E9E9E'; ctx.fillRect(sx + 30, GY - 140, 5, 140);

  // Pulsing golden glow
  const glowA = (Math.sin(frame * 0.07) + 1) * 0.2 + 0.15;
  ctx.strokeStyle = `rgba(255,215,0,${glowA + 0.3})`; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(sx + 32, GY - 155, 40, 0, Math.PI * 2); ctx.stroke();

  // Giant pita falafel
  const pulse = 1 + Math.sin(frame * 0.06) * 0.04;
  drawGiantPitaFalafel(sx + 32, GY - 155, pulse);

  // Sign below the pole
  ctx.fillStyle = '#5D3F0A'; ctx.fillRect(sx + 5, GY - 25, 55, 24);
  ctx.strokeStyle = '#FFD700'; ctx.lineWidth = 1; ctx.strokeRect(sx + 5, GY - 25, 55, 24);
  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 11px monospace';
  ctx.fillText('PITA!', sx + 13, GY - 9);
}

// ─── Mini-falafel collectibles ────────────────────────────────────────────────
function drawCoins() {
  coins.forEach(c => {
    if (c.taken) return;
    const sx = c.x - cam;
    if (sx < -25 || sx > W + 25) return;
    const by = Math.sin(frame * 0.055 + c.bob) * 5; // bobbing

    ctx.fillStyle = '#795548'; ctx.beginPath(); ctx.arc(sx + 10, c.y + 10 + by, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#A0784E'; ctx.beginPath(); ctx.arc(sx + 10, c.y + 10 + by,  9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#BCAAA4'; ctx.beginPath(); ctx.arc(sx +  8, c.y +  7 + by,  3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4A3008';
    [[7,7],[12,9],[9,14]].forEach(([dx, dy]) => ctx.fillRect(sx + dx, c.y + dy + by, 2, 2));
    ctx.fillStyle = '#FFD700'; ctx.font = '9px serif'; ctx.fillText('*', sx + 5, c.y + by - 3);
  });
}

function drawLifePickups() {
  lifePickups.forEach(m => {
    if (m.taken) return;
    const sx = m.x - cam;
    if (sx < -30 || sx > W + 30) return;
    const by = Math.sin(frame * 0.055 + m.bob) * 4;
    drawMenorah(sx + 12, m.y + 14 + by, 0.7, 0.22);
  });
}

// ─── Particle effects ─────────────────────────────────────────────────────────
function drawStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerA = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const innerA = outerA + (2 * Math.PI) / 10;
    if (i === 0) ctx.moveTo(x + r * Math.cos(outerA), y + r * Math.sin(outerA));
    else         ctx.lineTo(x + r * Math.cos(outerA), y + r * Math.sin(outerA));
    ctx.lineTo(x + (r * 0.4) * Math.cos(innerA), y + (r * 0.4) * Math.sin(innerA));
  }
  ctx.closePath();
  ctx.fill();
}

function drawParticles() {
  particles.forEach(p => {
    ctx.globalAlpha = Math.max(0, p.life / 50);
    ctx.fillStyle   = p.col;
    drawStar(p.x - cam, p.y, p.sz);
  });
  ctx.globalAlpha = 1;
}

function drawShout() {
  if (shoutTimer <= 0) return;

  const sx = shoutX - cam;
  const sy = shoutY - (40 - shoutTimer) * 0.35;
  const wobble = Math.sin(frame * 0.5) * 2;

  ctx.save();
  ctx.globalAlpha = Math.min(1, shoutTimer / 10);
  ctx.textAlign = 'center';
  ctx.font = 'bold 18px monospace';

  ctx.fillStyle = '#000000';
  ctx.fillText('AIIE!', sx + 2, sy + wobble + 2);

  ctx.fillStyle = '#FFF176';
  ctx.fillText('AIIE!', sx, sy + wobble);
  ctx.restore();
}

// ─── HUD (score, lives, falafel counter, progress bar) ───────────────────────
function drawHUD() {
  // Top bar
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, 34);

  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 15px monospace';
  ctx.fillText('SCORE: ' + score, 10, 22);
  ctx.fillStyle = '#FFF9C4'; ctx.font = '12px monospace';
  ctx.fillText(LEVEL_NAMES[currentLevel] || 'Level ' + currentLevel, 140, 22);

  const taken = coins.filter(c => c.taken).length;
  ctx.font = '14px monospace';
  ctx.fillText('FALAFEL: ' + taken + '/' + coins.length, W / 2 - 50, 22);

  // Menorah icon + live count and username — right side, no overlap
  const countX = W - 10;
  const userMaxW = 100;
  drawMenorah(countX - 32, 19, 0.4, 0);  // menorah right next to the number
  ctx.font = 'bold 14px monospace';
  ctx.fillStyle = '#FFD54F';
  ctx.textAlign = 'right';
  ctx.fillText('×' + lives, countX, 22);
  ctx.textAlign = 'left';

  if (currentUser) {
    ctx.font = '12px monospace';
    ctx.fillStyle = '#B0BEC5';
    ctx.textAlign = 'right';
    let displayName = currentUser;
    while (ctx.measureText(displayName + '…').width > userMaxW && displayName.length > 0) {
      displayName = displayName.slice(0, -1);
    }
    if (displayName.length < currentUser.length) displayName += '…';
    ctx.fillText(displayName, countX - 55, 22);  // left of menorah + count
    ctx.textAlign = 'left';
  }

  // Progress bar at bottom
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(0, H - 8, W, 8);
  const progress = Math.min(1, (player ? player.x : 0) / (LEVEL_W - 100));
  const pg = ctx.createLinearGradient(0, 0, W, 0);
  pg.addColorStop(0, '#FF8F00'); pg.addColorStop(1, '#FFD700');
  ctx.fillStyle = pg; ctx.fillRect(0, H - 8, W * progress, 8);
  ctx.fillStyle = '#8D6E34'; ctx.beginPath(); ctx.arc(W - 6, H - 4, 4, 0, Math.PI * 2); ctx.fill();
}
