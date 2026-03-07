// ─── Level Builder ────────────────────────────────────────────────────────────
// Populates the global arrays: platforms, enemies, coins, lifePickups, hazards, particles

function buildLevel(level = 1) {
  platforms = [];
  enemies   = [];
  coins     = [];
  lifePickups = [];
  hazards   = [];
  birds     = [];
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
  // Format: [x, y, width] — level 2 has higher platforms (lower y) to jump up to
  const level1Platforms = [
    [170, 325, 125], [475, 325, 115], [640, 265, 140],
    [900, 255, 120],
    [1100, 300, 150], [1540, 290, 125], [1700, 245, 135], [1865, 305, 120],
    [2520, 300, 150], [2760, 248, 145],
    [3440, 343, 145],
    [3820, 300, 150], [4200, 258, 125],
    [4440, 343, 140], [4600, 290, 115], [4760, 248, 135],
  ];
  const level2Platforms = [
    [170, 325, 125], [475, 325, 115], [640, 265, 140],
    [400, 195, 95],   // HIGH — jump from 475 or 640
    [900, 255, 120],
    [1100, 300, 150], [1540, 290, 125], [1700, 245, 135], [1865, 305, 120],
    [1180, 185, 100], // HIGH — jump from 1100 bridge
    [2520, 300, 150], [2760, 248, 145],
    [2820, 190, 95],  // HIGH — jump from 2760
    [3440, 343, 145],
    [3820, 300, 150], [4200, 258, 125],
    [4020, 195, 90],  // HIGH — jump from 3820 bridge or 4200
    [4440, 343, 140], [4600, 290, 115], [4760, 248, 135],
  ];
  (level >= 2 ? level2Platforms : level1Platforms).forEach(([x, y, w]) =>
    platforms.push({ x, y, w, h: 18, t: 1 }));

  // ── Scorpion enemies ─────────────────────────────────────────────────────
  // Format: [startX, direction (+1 right / -1 left)] — level 2 has 4 more
  const scorpions = [
    [300,  1], [980,  -1],
    [2590, 1],
    [4150, 1], [4580, 1],
  ];
  if (level >= 2) {
    scorpions.push([520, -1], [1400, 1], [3200, 1], [4360, -1]);
  }
  scorpions.forEach(([x, d]) => enemies.push({
    x, y: GY - 30, w: 32, h: 30,
    vx: 1.4 * d, vy: 0,
    alive: true, anim: 0, animT: 0,
  }));

  // ── Nesher birds (level 2 only) — fly horizontally, lethal on contact ───────
  if (level >= 2) {
    [
      { x: 600, y: 165, vx: 2.8, w: 40, h: 28, alive: true },
      { x: 1500, y: 160, vx: -2.5, w: 40, h: 28, alive: true },
      { x: 2600, y: 175, vx: 2.6, w: 40, h: 28, alive: true },
      { x: 3500, y: 170, vx: -2.7, w: 40, h: 28, alive: true },
      { x: 4400, y: 165, vx: 2.4, w: 40, h: 28, alive: true },
    ].forEach(b => birds.push({ ...b }));
  }

  // ── Hazard cacti on select platforms ─────────────────────────────────────
  // x/y represent the base of the cactus anchored to the top of a platform.
  [
    [505,  325],
    [1558, 290],
    [4827, 248],  // toward the end (second-to-last removed)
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
  // Fixed positions, same every game. Never above holes or on cacti.
  // Format: [x, y, bobPhase] — holes at 1100–1250, 2500–2650, 3800–3950
  const aboveHole = (x) =>
    (x >= 1080 && x <= 1270) || (x >= 2480 && x <= 2670) || (x >= 3780 && x <= 3970);
  const nearCactus = (x, y) => {
    const boxes = [[485, 270, 40, 55], [1538, 235, 40, 55], [4807, 193, 40, 55]];
    return boxes.some(([bx, by, bw, bh]) =>
      x + 24 > bx && x < bx + bw && y + 24 > by && y < by + bh);
  };

  const coinPositions = [
    [180, GY - 95, 0], [380, GY - 110, 0.5], [720, GY - 180, 1], [950, GY - 140, 1.5],
    [1320, GY - 160, 2], [1780, GY - 200, 2.5], [2050, GY - 130, 3],
    [2720, GY - 170, 3.5], [3020, GY - 150, 0.2], [3320, GY - 190, 0.7],
    [3620, GY - 140, 1.2], [3980, GY - 165, 1.7], [4280, GY - 200, 2.2],
    [4650, GY - 160, 2.7], [4900, GY - 120, 3.2],
  ];

  coinPositions.forEach(([x, y, bob]) => {
    if (aboveHole(x) || nearCactus(x, y)) return;
    coins.push({ x, y, taken: false, bob });
  });
}
