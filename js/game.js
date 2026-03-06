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
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv);
    drawShout();
    drawParticles();
    drawHUD();

  } else if (gameState === 'gameover') {

    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    enemies.forEach(e => { if (!e.alive) return; drawScorpion(e.x - cam, e.y, e.vx < 0 ? -1 : 1, e.anim); });
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv);
    drawShout(); drawParticles(); drawHUD(); drawGameOver();

  } else if (gameState === 'win') {

    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    drawParticles(); drawHUD(); drawWin();

  }

  requestAnimationFrame(loop);
}

loop(); // kick off the game
