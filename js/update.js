// ─── Game Init ────────────────────────────────────────────────────────────────
function startGame(level = 1, saved = null) {
  currentLevel = level;
  score    = saved ? saved.score : 0;
  lives    = saved ? saved.lives : 3;  // lives = menorah count (3 to start + pickups)
  cam      = 0;
  frame    = 0;
  winTimer = 0;
  shoutTimer = 0;
  splashTimer = 180;
  level3Phase = 'desert';
  holeTransitionTimer = 0;
  player   = { x: 80, y: GY - 60, w: 28, h: 44, vx: 0, vy: 0,
               onGround: false, facing: 1, anim: 0, animT: 0, inv: 0, jumping: false, squatting: false };
  buildLevel(level, level === 3 ? 'cave' : undefined);  // level 3 splash shows cave
  gameState = 'levelSplash';
  if (currentUser) saveUserProgress(currentUser, currentLevel, score, lives);  // register user so they appear in list
}

// ─── Main Update (called once per frame while playing) ────────────────────────
function update() {
  if (shoutTimer > 0) shoutTimer--;

  // ── Squat (down arrow / S) ──────────────────────────────────────────────
  const downKey = K['ArrowDown'] || K['KeyS'];
  player.squatting = downKey && player.onGround;

  // ── Player horizontal movement ──────────────────────────────────────────
  let moving = false;
  const moveSpeed = player.squatting ? SPEED * 0.45 : SPEED;
  if (K['ArrowLeft'] || K['KeyA']) {
    player.vx = -moveSpeed; player.facing = -1; moving = true;
  } else if (K['ArrowRight'] || K['KeyD']) {
    player.vx =  moveSpeed; player.facing =  1; moving = true;
  } else {
    player.vx *= 0.65; // friction
  }

  // ── Jump ────────────────────────────────────────────────────────────────
  const jumpKey = K['ArrowUp'] || K['KeyW'] || K['Space'];
  if (jumpKey && !player.jumping && player.onGround) {
    player.vy     = JUMP;
    player.jumping = true;
    snd.jump();
  }
  if (!jumpKey) player.jumping = false;

  // ── Apply gravity & move ─────────────────────────────────────────────────
  player.vy += GRAVITY;
  player.y  += player.vy;
  const nextX = player.x + player.vx;
  const effH = player.squatting ? 28 : player.h;
  if (overlapsOverheadPlatform(nextX, player.y, player.w, effH)) {
    player.vx = 0;
  } else {
    player.x = nextX;
  }
  const maxX = (currentLevel >= 3 && level3Phase === 'desert') ? LEVEL3_DESERT_END - player.w : LEVEL_W - player.w;
  player.x   = Math.max(0, Math.min(player.x, maxX));
  player.onGround = resolveAABB(player);
  if (overlapsOverheadPlatform(player.x, player.y, player.w, effH)) {
    player.vx = 0;
  }

  // Level 3: jump into black hole → transition to cave
  if (currentLevel >= 3 && level3Phase === 'desert' && holeTransitionTimer <= 0) {
    if (player.x + player.w > HOLE_LEFT && player.x < HOLE_RIGHT && player.y > GY + 5) {
      level3Phase = 'transition';
      holeTransitionTimer = 120;
    }
  }
  if (player.y > H + 120) die();
  if (player.inv > 0) player.inv--;

  // ── Walk animation ───────────────────────────────────────────────────────
  player.animT++;
  if (!player.onGround)            player.anim = 2;
  else if (player.squatting)      player.anim = 4;  // squat
  else if (moving && player.animT > 8) { player.anim = (player.anim + 1) % 4; player.animT = 0; }
  else if (!moving)                player.anim = 0;

  // ── Enemies ──────────────────────────────────────────────────────────────
  enemies.forEach(e => {
    if (!e.alive) return;

    e.vy += 0.5;
    e.x  += e.vx;
    e.y  += e.vy;

    // Platform collision (simplified — only resolve from above)
    let onGround = false;
    for (const p of platforms) {
      if (e.x + e.w <= p.x || e.x >= p.x + p.w || e.y + e.h <= p.y || e.y >= p.y + p.h) continue;
      const oT = (e.y + e.h) - p.y;
      if (oT < e.h * 0.6 && e.vy >= 0) { e.y = p.y - e.h; e.vy = 0; onGround = true; }
      else e.vx *= -1;
    }

    // Turn around at platform edges so enemies don't fall off
    if (onGround) {
      const frontX = e.vx > 0 ? e.x + e.w + 2 : e.x - 2;
      const hasFloor = platforms.some(p =>
        frontX > p.x && frontX < p.x + p.w &&
        e.y + e.h + 8 >= p.y && e.y + e.h <= p.y + 12);
      if (!hasFloor) e.vx *= -1;
    }

    // Bounce off level boundaries
    if (e.x < 0 || e.x + e.w > LEVEL_W) e.vx *= -1;

    // Animate legs
    e.animT++;
    if (e.animT > 10) { e.anim = (e.anim + 1) % 2; e.animT = 0; }
  });

  // ── Collect coins ────────────────────────────────────────────────────────
  coins.forEach(c => {
    if (c.taken) return;
    if (player.x + player.w > c.x && player.x < c.x + 20 &&
        player.y + player.h > c.y && player.y < c.y + 20) {
      c.taken = true;
      score  += 50;
      snd.coin();
      burst(c.x + 10, c.y + 10, '#FFD700', 7);
    }
  });

  // ── Collect bonus menorah life-up ────────────────────────────────────────
  lifePickups.forEach(m => {
    if (m.taken) return;
    if (player.x + player.w > m.x && player.x < m.x + 24 &&
        player.y + player.h > m.y && player.y < m.y + 28) {
      m.taken = true;
      lives += 1;
      score += 250;
      snd.coin();
      burst(m.x + 12, m.y + 12, '#FFD54F', 12);
    }
  });

  // ── Player ↔ Enemy collisions ────────────────────────────────────────────
  if (player.inv <= 0) {
    enemies.forEach(e => {
      if (!e.alive) return;
      if (player.x + player.w > e.x + 4 && player.x < e.x + e.w - 4 &&
          player.y + player.h > e.y + 4 && player.y < e.y + e.h - 4) {
        if (player.vy > 0 && player.y + player.h < e.y + e.h * 0.55) {
          // Stomp from above
          e.alive   = false;
          player.vy = -9;
          score    += 100;
          snd.stomp();
          burst(e.x + e.w / 2, e.y + e.h / 2, '#FF6600', 9);
        } else {
          die();
        }
      }
    });
  }

  // ── Cave spiders (level 3) — pop, down, up, hide 4 sec ─────────────────────
  if (currentLevel >= 3 && level3Phase === 'cave') {
    spiders.forEach(s => {
      const ceil = s.ceilingY ?? CAVE_CEILING_H;
      if (s.state === 'hidden') {
        s.timer--;
        if (s.timer <= 0) {
          s.state = 'descending';
          s.y = ceil;
        }
      } else if (s.state === 'descending') {
        s.y += SPIDER_SPEED;
        const maxDrop = s.dropMax ?? SPIDER_DROP_MAX;
        if (s.y >= ceil + maxDrop) {
          s.state = 'ascending';
        }
      } else if (s.state === 'ascending') {
        s.y -= SPIDER_SPEED;
        if (s.y <= ceil) {
          s.state = 'hidden';
          s.timer = SPIDER_HIDE_F;
          s.y = ceil;
        }
      }
    });
  }

  // ── Nesher birds (level 2) — move and wrap ─────────────────────────────────
  birds.forEach(b => {
    if (!b.alive) return;
    b.x += b.vx;
    if (b.x < -60) b.x = LEVEL_W + 60;
    if (b.x > LEVEL_W + 60) b.x = -60;
  });

  // ── Player ↔ Cave spider collisions ───────────────────────────────────────
  if (player.inv <= 0 && currentLevel >= 3 && level3Phase === 'cave') {
    spiders.forEach(s => {
      if (s.state === 'hidden') return;
      if (player.x + player.w > s.x + 3 && player.x < s.x + s.w - 3 &&
          player.y + player.h > s.y + 3 && player.y < s.y + s.h - 3) {
        die();
      }
    });
  }

  // ── Player ↔ Nesher bird collisions (stomp = kill, side = die) ────────────
  if (player.inv <= 0 && birds.length > 0) {
    birds.forEach(b => {
      if (!b.alive) return;
      if (player.x + player.w > b.x + 4 && player.x < b.x + b.w - 4 &&
          player.y + player.h > b.y + 4 && player.y < b.y + b.h - 4) {
        if (player.vy > 0 && player.y + player.h < b.y + b.h * 0.55) {
          b.alive = false;
          player.vy = -9;
          score += 100;
          snd.stomp();
          burst(b.x + b.w / 2, b.y + b.h / 2, '#FF6600', 9);
        } else {
          die();
        }
      }
    });
  }

  // ── Player ↔ Hazard cactus collisions ────────────────────────────────────
  if (player.inv <= 0) {
    hazards.forEach(h => {
      const grow = 0.9 + Math.sin(frame * 0.08 + h.phase) * 0.1;
      const hh = h.h * grow;
      const hw = h.w * grow;
      const hx = h.x - 20 * grow;
      const hy = h.y - hh;

      if (player.x + player.w > hx + 3 && player.x < hx + hw - 3 &&
          player.y + player.h > hy + 2 && player.y < hy + hh) {
        die();
      }
    });
  }

  // ── Reach the goal falafel ───────────────────────────────────────────────
  if (gameState === 'playing' && player.inv < 9000 &&
      player.x + player.w > GOAL_X && player.x < GOAL_X + 65 &&
      player.y + player.h > GY - 90 && player.y < GY) {
    score      += 1000;
    player.inv  = 9999;
    winTimer    = frame + 90;
    snd.win();
    burst(GOAL_X + 32, GY - 60, '#FFD700', 25);
  }
  if (winTimer && frame >= winTimer) {
    winTimer = 0;
    if (currentLevel === 1) {
      currentLevel = 2;
      buildLevel(2);
      player.x = 80; player.y = GY - 60; player.vx = 0; player.vy = 0;
      player.inv = 0; cam = 0;
      splashTimer = 180;
      gameState = 'levelSplash';
      if (currentUser) saveUserProgress(currentUser, currentLevel, score, lives);
    } else if (currentLevel === 2) {
      currentLevel = 3;
      buildLevel(3, 'cave');  // build cave for splash to show cave look
      player.x = 80; player.y = GY - 60; player.vx = 0; player.vy = 0;
      player.inv = 0; cam = 0;
      splashTimer = 180;
      gameState = 'levelSplash';
      if (currentUser) saveUserProgress(currentUser, currentLevel, score, lives);
    } else {
      gameState = 'win';
      if (currentUser) saveUserProgress(currentUser, currentLevel, score, lives);
    }
  }

  // ── Particles ────────────────────────────────────────────────────────────
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += 0.14; p.life--; });

  // ── Smooth camera follow ─────────────────────────────────────────────────
  const targetCam = player.x - W * 0.36;
  cam += (targetCam - cam) * 0.12;
  cam  = Math.max(0, Math.min(cam, LEVEL_W - W));
}

// ─── Player death ─────────────────────────────────────────────────────────────
function die() {
  if (player.inv > 0) return;
  lives--;
  shoutX = player.x + player.w / 2;
  shoutY = player.y - 10;
  shoutTimer = 40;
  if (lives <= 0) {
    if (currentLevel === 1 && currentUser) {
      saveUserProgress(currentUser, 1, 0, 3);  // user stays in list as level 1, fresh start
    }
    setTimeout(() => { gameState = 'gameover'; }, 700);
    return;
  }
  burst(player.x + player.w / 2, player.y + player.h / 2, '#FFE57F', 10);
  // Respawn near current camera position
  player.x   = Math.max(80, cam + 90);
  player.y   = GY - 200;
  player.vx  = 0;
  player.vy  = 0;
  player.inv = 120; // ~2 seconds of invincibility
}

// ─── Particle burst helper ────────────────────────────────────────────────────
function burst(x, y, col, n) {
  for (let i = 0; i < n; i++) {
    particles.push({
      x, y, col,
      vx:   (Math.random() - 0.5) * 8,
      vy:   (Math.random() - 0.5) * 7 - 2,
      life: 32 + Math.random() * 18,
      sz:   3  + Math.random() * 4,
    });
  }
}
