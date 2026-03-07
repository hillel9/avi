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
      if (currentLevel === 3) buildLevel(3, 'desert');  // rebuild for desert intro
      gameState = 'playing';
    }
    drawLevelSplash();

  } else if (gameState === 'playing') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.add('hidden');

    if (level3Phase === 'transition') {
      holeTransitionTimer--;
      if (holeTransitionTimer <= 0) {
        level3Phase = 'cave';
        buildLevel(3, 'cave');
        player.x = 80;
        player.y = CAVE_FLOOR_Y - 44;
        player.vx = 0;
        player.vy = 0;
        player.inv = 0;
        cam = 0;
      }
    } else {
      update();
    }
    drawBG();
    drawPlatforms();
    drawGoal();
    drawCoins();
    drawLifePickups();
    enemies.forEach(e => {
      if (!e.alive) return;
      const sx = e.x - cam;
      if (sx + e.w < -10 || sx > W + 10) return;
      if (e.type === 'mouse') drawMouse(sx, e.y, e.vx < 0 ? -1 : 1, e.anim);
      else drawScorpion(sx, e.y, e.vx < 0 ? -1 : 1, e.anim);
    });
    birds.forEach(b => {
      if (!b.alive) return;
      const sx = b.x - cam;
      if (sx + b.w < -20 || sx > W + 20) return;
      drawNesher(sx, b.y, b.vx > 0 ? 1 : -1);
    });
    spiders.forEach(s => {
      if (s.state === 'hidden') return;
      const sx = s.x - cam;
      if (sx + s.w < -20 || sx > W + 20) return;
      drawSpider(sx, s.y, s.ceilingY);
    });
    drawAvi(player.x - cam, player.y, player.facing, player.anim, player.inv, currentLevel >= 2);
    drawShout();
    drawParticles();
    // Level 3: fade to black during hole transition
    if (level3Phase === 'transition' && holeTransitionTimer > 0) {
      const alpha = 1 - holeTransitionTimer / 120;
      ctx.fillStyle = `rgba(0,0,0,${alpha})`;
      ctx.fillRect(0, 0, W, H);
    }
    drawHUD();

  } else if (gameState === 'gameover') {

    canvas.classList.remove('hidden');
    startScreen.classList.add('hidden');
    switchWrap.classList.remove('hidden');
    drawBG(); drawPlatforms(); drawGoal(); drawCoins(); drawLifePickups();
    enemies.forEach(e => {
      if (!e.alive) return;
      const sx = e.x - cam;
      if (e.type === 'mouse') drawMouse(sx, e.y, e.vx < 0 ? -1 : 1, e.anim);
      else drawScorpion(sx, e.y, e.vx < 0 ? -1 : 1, e.anim);
    });
    birds.forEach(b => { if (!b.alive) return; const sx = b.x - cam; if (sx + b.w >= -20 && sx <= W + 20) drawNesher(sx, b.y, b.vx > 0 ? 1 : -1); });
    spiders.forEach(s => {
      if (s.state === 'hidden') return;
      const sx = s.x - cam;
      if (sx + s.w >= -20 && sx <= W + 20) drawSpider(sx, s.y, s.ceilingY);
    });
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
