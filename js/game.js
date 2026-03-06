// ─── Canvas setup ─────────────────────────────────────────────────────────────
const canvas = document.getElementById('c');
const ctx    = canvas.getContext('2d');

// ─── Fullscreen scaling ───────────────────────────────────────────────────────
// The game runs at a fixed virtual resolution (800x500).
// CSS transform scales it to fill the window while preserving aspect ratio.
function resize() {
  const scaleX = window.innerWidth  / W;
  const scaleY = window.innerHeight / H;
  canvas.style.transform = `scale(${Math.min(scaleX, scaleY)})`;
}
window.addEventListener('resize', resize);
resize();

// ─── Main Loop ────────────────────────────────────────────────────────────────
function loop() {
  frame++;
  ctx.clearRect(0, 0, W, H);

  if (gameState === 'start') {

    drawStart();

  } else if (gameState === 'levelSplash') {

    splashTimer--;
    if (splashTimer <= 0) {
      splashTimer = 0;
      gameState = 'playing';
    }
    drawLevelSplash();

  } else if (gameState === 'playing') {

    update();
    drawBG();
    drawPlatforms();
    drawGoal();
    drawCoins();
    drawLifePickups();
    enemies.forEach(e => {
      if (!e.alive) return;
      const sx = e.x - cam;
      if (sx + e.w < -10 || sx > W + 10) return;
      drawScorpion(sx, e.y, e.vx < 0 ? -1 : 1, e.anim);
    });
    birds.forEach(b => {
      if (!b.alive) return;
      const sx = b.x - cam;
      if (sx + b.w < -20 || sx > W + 20) return;
      drawNesher(sx, b.y, b.vx > 0 ? 1 : -1);
    });
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv, currentLevel >= 2);
    drawShout();
    drawParticles();
    drawHUD();

  } else if (gameState === 'gameover') {

    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    enemies.forEach(e => { if (!e.alive) return; drawScorpion(e.x - cam, e.y, e.vx < 0 ? -1 : 1, e.anim); });
    birds.forEach(b => { if (!b.alive) return; const sx = b.x - cam; if (sx + b.w >= -20 && sx <= W + 20) drawNesher(sx, b.y, b.vx > 0 ? 1 : -1); });
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv, currentLevel >= 2);
    drawShout(); drawParticles(); drawHUD(); drawGameOver();

  } else if (gameState === 'win') {

    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    drawParticles(); drawHUD(); drawWin();

  }

  requestAnimationFrame(loop);
}

loop(); // kick off the game
