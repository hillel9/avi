// ─── Level Builder ────────────────────────────────────────────────────────────
// Populates the global arrays: platforms, enemies, coins, lifePickups, hazards, particles

function buildLevel() {
  platforms = [];
  enemies   = [];
  coins     = [];
  lifePickups = [];
  hazards   = [];
  particles = [];

  function overlapsRect(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  // ── Ground segments (type 0) ─────────────────────────────────────────────
  // 3 holes: gaps at 1100–1250, 2500–2650, 3800–3950
  [
    [0, 1100], [1250, 2500], [2650, 3800], [3950, LEVEL_W],
  ].forEach(([x1, x2]) => platforms.push({ x: x1, y: GY, w: x2 - x1, h: H - GY, t: 0 }));

  // ── Elevated brick platforms (type 1) ────────────────────────────────────
  // Format: [x, y, width] — no overlaps
  [
    [170, 325, 125], [475, 325, 115], [640, 265, 140],
    [900, 255, 120],
    [1100, 300, 150],  // bridge over hole 1
    [1540, 290, 125], [1700, 245, 135], [1865, 305, 120],
    [2520, 300, 150],  // bridge over hole 2
    [2760, 248, 145],
    [3440, 355, 145],
    [3820, 300, 150],  // bridge over hole 3
    [4200, 258, 125],
    [4440, 350, 140], [4600, 290, 115], [4760, 248, 135],
  ].forEach(([x, y, w]) => platforms.push({ x, y, w, h: 18, t: 1 }));

  // ── Scorpion enemies ─────────────────────────────────────────────────────
  // Format: [startX, direction (+1 right / -1 left)]
  [
    [300,  1], [980,  -1],
    [2590, 1],
    [4150, 1], [4580, 1],
  ].forEach(([x, d]) => enemies.push({
    x, y: GY - 30, w: 32, h: 30,
    vx: 1.4 * d, vy: 0,
    alive: true, anim: 0, animT: 0,
  }));

  // ── Hazard cacti on select platforms ─────────────────────────────────────
  // x/y represent the base of the cactus anchored to the top of a platform.
  [
    [505,  325],
    [1558, 290],
    [4510, 350], [4827, 248],  // toward the end
  ].forEach(([x, y], i) => hazards.push({
    x,
    y,
    w: 40,
    h: 55,
    phase: i * 0.8,
  }));

  // ── One bonus menorah for an extra life ──────────────────────────────────
  lifePickups.push({
    x: 1728,
    y: 205,
    taken: false,
    bob: Math.PI / 3,
  });

  // ── Mini-falafel collectibles ────────────────────────────────────────────
  // Keep coins clear of both platforms and cactus hazards.
  for (let x = 130; x < LEVEL_W - 400; x += 150) {
    let placed = false;

    for (let attempt = 0; attempt < 20 && !placed; attempt++) {
      const coin = {
        x:     x + Math.random() * 80,
        y:     GY - 58 - Math.random() * 120,
        taken: false,
        bob:   Math.random() * Math.PI * 2,
      };

      const coinBox = {
        x: coin.x - 2,
        y: coin.y - 2,
        w: 24,
        h: 24,
      };

      const hitsPlatform = platforms.some(p =>
        overlapsRect(coinBox.x, coinBox.y, coinBox.w, coinBox.h, p.x, p.y, p.w, p.h)
      );

      const hitsHazard = hazards.some(h =>
        overlapsRect(coinBox.x, coinBox.y, coinBox.w, coinBox.h, h.x - 20, h.y - h.h, h.w, h.h)
      );

      if (!hitsPlatform && !hitsHazard) {
        coins.push(coin);
        placed = true;
      }
    }
  }
}
