// ─── Level Builder ────────────────────────────────────────────────────────────
// Populates the global arrays: platforms, enemies, coins, lifePickups, hazards, particles

function buildLevel(level = 1, phase = 'desert') {
  platforms = [];
  enemies   = [];
  coins     = [];
  lifePickups = [];
  hazards   = [];
  birds     = [];
  spiders   = [];
  particles = [];

  if (level >= 3) level3Phase = phase;

  function overlapsRect(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  // ── Ground segments (type 0) ─────────────────────────────────────────────
  if (level >= 3 && level3Phase === 'cave') {
    // Level 3 cave: floor only (ceiling added after filter)
    platforms.push({ x: 0, y: CAVE_FLOOR_Y, w: LEVEL_W, h: H - CAVE_FLOOR_Y, t: 0 });
  } else if (level >= 3) {
    // Level 3 desert: ground before hole + ground after hole (same style), hole in between
    platforms.push({ x: 0, y: GY, w: HOLE_LEFT, h: H - GY, t: 0 });
    platforms.push({ x: HOLE_RIGHT, y: GY, w: LEVEL3_DESERT_END - HOLE_RIGHT, h: H - GY, t: 0 });
  } else {
    // Levels 1–2: 3 holes at 1100–1250, 2500–2650, 3800–3950
    [
      [0, 1100], [1250, 2500], [2650, 3800], [3950, LEVEL_W],
    ].forEach(([x1, x2]) => platforms.push({ x: x1, y: GY, w: x2 - x1, h: H - GY, t: 0 }));
  }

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

  // ── Level 3: Desert (hole) or Cave (low ceilings, mice) ───────────────────
  if (level >= 3) {
    platforms = platforms.filter(p => p.t === 0);
    const ceilingSegments = [
      [0, 450, CAVE_CEILING_H], [450, 280, CAVE_CEILING_LOW], [730, 320, CAVE_CEILING_H],
      [1050, 250, CAVE_CEILING_LOW], [1300, 400, CAVE_CEILING_H], [1700, 300, CAVE_CEILING_LOW],
      [2000, 350, CAVE_CEILING_H], [2350, 280, CAVE_CEILING_LOW], [2630, 320, CAVE_CEILING_H],
      [2950, 250, CAVE_CEILING_LOW], [3200, 400, CAVE_CEILING_H], [3600, 300, CAVE_CEILING_LOW],
      [3900, 350, CAVE_CEILING_H], [4250, 280, CAVE_CEILING_LOW], [4530, 400, CAVE_CEILING_H],
      [4930, 270, CAVE_CEILING_LOW],
    ];
    const getCeilingAt = (wx) => {
      const seg = ceilingSegments.find(([sx, sw]) => wx >= sx && wx < sx + sw);
      return seg ? seg[2] : CAVE_CEILING_H;
    };
    if (level3Phase === 'cave') {
      ceilingSegments.forEach(([x, w, h]) =>
        platforms.push({ x, y: 0, w, h, t: 2 }));
      // Cave: 2 heights, varied lengths, gaps — long, short, some parts without
      const CAVE_HIGH = 280, CAVE_LOW = 365;
      const cavePlatforms = [
        [80, CAVE_LOW, 220], [350, CAVE_HIGH, 70], [500, CAVE_LOW, 140],
        [720, CAVE_HIGH, 200], [1000, CAVE_LOW, 85],
        [1200, CAVE_HIGH, 180], [1450, CAVE_LOW, 100],
        [1700, CAVE_HIGH, 120], [1900, CAVE_LOW, 220], [2180, CAVE_HIGH, 65],
        [2400, CAVE_LOW, 160], [2650, CAVE_HIGH, 150],
        [2900, CAVE_LOW, 90], [3080, CAVE_HIGH, 200], [3350, CAVE_LOW, 80],
        [3550, CAVE_HIGH, 170], [3800, CAVE_LOW, 130],
        [4050, CAVE_HIGH, 140], [4280, CAVE_LOW, 210], [4560, CAVE_HIGH, 90],
        [4750, CAVE_LOW, 180],
      ];
      cavePlatforms.forEach(([x, y, w]) =>
        platforms.push({ x, y, w, h: 18, t: 1 }));
    } else {
      // Short desert intro: brick platforms before and after hole (same look)
      const desertPlatforms = [
        [80, 365, HOLE_LEFT - 80],  // platform before hole
        [HOLE_RIGHT, 365, LEVEL3_DESERT_END - HOLE_RIGHT],  // platform after hole — same brick style
      ];
      desertPlatforms.forEach(([x, y, w]) =>
        platforms.push({ x, y, w, h: 18, t: 1 }));
    }
    if (level3Phase === 'cave') {
      [[350, 1], [750, -1], [1200, 1], [1650, -1], [2100, 1], [2550, -1], [3000, 1], [3450, -1], [3900, -1], [4350, 1]].forEach(([x, d]) =>
        enemies.push({ x, y: CAVE_FLOOR_Y - 22, w: 24, h: 22, vx: 1.2 * d, vy: 0, alive: true, anim: 0, animT: 0, type: 'mouse' }));
      [[700, 110], [1400, 165], [2100, 165], [2800, 110], [3500, 165], [4200, 165]].forEach(([x, dropMax], i) =>
        spiders.push({ x, y: getCeilingAt(x), w: 22, h: 26, state: 'hidden', timer: 240 - i * 40, phase: i, dropMax, ceilingY: getCeilingAt(x) }));
    }
  }

  // ── Scorpion enemies (desert) / Mouse enemies (cave, level 3) ─────────────
  const scorpions = [
    [300,  1], [980,  -1],
    [2590, 1],
    [4150, 1], [4580, 1],
  ];
  if (level >= 2 && level < 3) {
    scorpions.push([520, -1], [1400, 1], [3200, 1], [4360, -1]);
  }
  scorpions.forEach(([x, d]) => {
    if (level >= 3 && level3Phase === 'cave') return;
    if (level >= 3 && x >= HOLE_LEFT) return;
    enemies.push({
      x, y: GY - 30, w: 32, h: 30,
      vx: 1.4 * d, vy: 0,
      alive: true, anim: 0, animT: 0,
      type: 'scorpion',
    });
  });

  // ── Nesher birds (level 2 only, not in cave) ───────────────────────────────
  if (level >= 2 && level < 3) {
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
  ].forEach(([x, y], i) => {
    if (level >= 3 && (level3Phase === 'cave' || x >= HOLE_LEFT)) return;
    hazards.push({ x, y, w: 40, h: 55, phase: i * 0.8 });
  });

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
  const aboveHole = (x) => {
    if (level >= 3) {
      return (x >= 1080 && x <= 1270) || (x >= HOLE_LEFT - 40 && x <= HOLE_RIGHT + 40) || (x >= 3780 && x <= 3970);
    }
    return (x >= 1080 && x <= 1270) || (x >= 2480 && x <= 2670) || (x >= 3780 && x <= 3970);
  };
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

  if (level >= 3 && level3Phase === 'cave') {
    // Coins at 2 heights — above platforms, fewer to match layout
    [[180, 345, 0], [600, 260, 0.5], [900, 345, 1], [1300, 260, 1.5], [1850, 345, 2],
     [2300, 260, 2.5], [2750, 345, 3], [3200, 260, 0.2], [3700, 345, 0.7], [4150, 260, 1.2], [4650, 345, 1.7]].forEach(([cx, cy, cb]) =>
      coins.push({ x: cx, y: cy, taken: false, bob: cb }));
  } else {
    coinPositions.forEach(([x, y, bob]) => {
      if (aboveHole(x) || nearCactus(x, y)) return;
      if (level >= 3 && x >= HOLE_RIGHT) return;
      coins.push({ x, y, taken: false, bob });
    });
  }
}
