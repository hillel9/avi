// ─── Canvas dimensions (virtual resolution) ──────────────────────────────────
const W = 800;
const H = 500;

// ─── Game world ───────────────────────────────────────────────────────────────
const LEVEL_W = 5200;  // total level width in pixels
const GY      = 405;   // ground Y position
const GOAL_X  = 5060;  // X position of the final falafel

const LEVEL_NAMES = { 1: 'Negev Desert', 2: 'Night Shift' };

// ─── Physics ──────────────────────────────────────────────────────────────────
const GRAVITY = 0.55;
const SPEED   = 4.5;
const JUMP    = -12.5;

// ─── Mutable game state (reset each new game via startGame) ──────────────────
let gameState   = 'start'; // 'start' | 'userSelect' | 'levelSplash' | 'playing' | 'gameover' | 'win'
let currentLevel = 1;      // 1 = day desert, 2 = night desert (headlamp)
let currentUser  = null;   // nickname of active player
let splashTimer = 0;        // frames before level starts
let score     = 0;
let lives     = 3;  // menorah count: 3 to start + collect menorah pickups
let cam       = 0;
let frame     = 0;
let winTimer  = 0;
let shoutTimer = 0;
let shoutX     = 0;
let shoutY     = 0;

// ─── Entity lists (populated by level.js / startGame) ────────────────────────
let player    = { x:80, y:GY-60, w:28, h:44, vx:0, vy:0, onGround:false,
                  facing:1, anim:0, animT:0, inv:0, jumping:false };
let platforms = [];
let enemies   = [];
let coins     = [];
let lifePickups = [];
let hazards   = [];
let birds     = [];  // Nesher — level 2 only, horizontal flyers
let particles = [];
