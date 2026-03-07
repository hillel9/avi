// ─── Canvas setup ─────────────────────────────────────────────────────────────
const canvas = document.getElementById('c');
const ctx    = canvas.getContext('2d');

// ─── Fullscreen scaling ───────────────────────────────────────────────────────
function resize() {
  const scaleX = window.innerWidth  / W;
  const scaleY = window.innerHeight / H;
  const s = Math.min(scaleX, scaleY);
  canvas.style.transform = `translate(-50%, -50%) scale(${s})`;
}
window.addEventListener('resize', resize);
resize();

// ─── Main Loop ────────────────────────────────────────────────────────────────
function loop() {
  frame++;
  ctx.clearRect(0, 0, W, H);

  const startScreen   = document.getElementById('start-screen');
  const switchWrap    = document.getElementById('switch-user-wrap');

  if (gameState === 'start') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.add('hidden');
    drawStart();

  } else if (gameState === 'userSelect') {

    canvas.classList.add('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.add('hidden');

  } else if (gameState === 'levelSplash') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.add('hidden');
    splashTimer--;
    if (splashTimer <= 0) {
      splashTimer = 0;
      gameState = 'playing';
    }
    drawLevelSplash();

  } else if (gameState === 'playing') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.add('hidden');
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

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.remove('hidden');
    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    enemies.forEach(e => { if (!e.alive) return; drawScorpion(e.x - cam, e.y, e.vx < 0 ? -1 : 1, e.anim); });
    birds.forEach(b => { if (!b.alive) return; const sx = b.x - cam; if (sx + b.w >= -20 && sx <= W + 20) drawNesher(sx, b.y, b.vx > 0 ? 1 : -1); });
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv, currentLevel >= 2);
    drawShout(); drawParticles(); drawHUD(); drawGameOver();

  } else if (gameState === 'win') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.remove('hidden');
    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    drawParticles(); drawHUD(); drawWin();

  }

  requestAnimationFrame(loop);
}

loop(); // kick off the game
