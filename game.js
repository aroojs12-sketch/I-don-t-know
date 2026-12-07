// =====================================================================
//  I DON'T KNOW — Random Chaos
//  Two ways to play:
//    1. Endless Chaos: survive as long as you can. Every few seconds the rules change!
//    2. Levels: 30 levels in 6 worlds, each with its own task, getting harder every level.
// =====================================================================


// ============ SETTINGS — change these numbers! ============
const SETTINGS = {
  chaosEvery: 10,          // seconds between chaos changes
  playerSpeed: 560,        // how fast you move (pixels per second)
  playerSize: 28,          // size of your square
  startLives: 5,           // lives at the start (levels can change this)
  enemySpeed: 130,         // how fast enemies move
  enemySize: 14,           // enemy radius
  enemySpawnEvery: 1.1,    // seconds between new enemies
  coinSpawnEvery: 2,       // seconds between new coins
  coinPoints: 10,          // points for a coin
  friendPoints: 5,         // points for hugging a friendly enemy
  difficultyRamp: 60,      // enemies get faster over time (lower = harder faster)
  hunterLife: 10,          // seconds before a hunter gives up and fades away
  hunterDizzyTime: 5,      // the longest two confused hunters chase each other before giving up
  confuseCooldown: 4,      // seconds before you can confuse the arrows again (C key or button)
  snapRange: 75,           // Crab: how far its claw snap reaches (pixels)
  snapCooldown: 1.2,       // Crab: seconds before it can snap again
  laserOff: 2.0,           // seconds a blinking laser is off (levels can change this)
  laserOn: 1.2,            // seconds a blinking laser is on
  levelsPerStrength: 3,    // Levels mode: finish this many levels to start with 1 more strength
  maxStrength: 10,         // the most strength you can have
  coinStrength: 1,         // strength you gain from each coin
  hitStrength: 1,          // strength you lose when a red enemy or purple arrow hits you
  shieldStrength: 3,       // with at least this much strength, enemies and arrows can't take a life
};

// ============ COLORS — change the look! ============
const COLORS = {
  background: "#170096",   // Endless Chaos background (each world in Levels has its own)
  player: "#66acc6",
  enemy: "#ff4d6d",
  friend: "#8cc6a4",
  coin: "#e0af0e",
  text: "#ffffff",
  banner: "#6729a0",
  hunter: "#e879f9",
  gem: "#5eead4",
  portal: "#a3ff8f",
  laser: "#ff3355",
  spinner: "#ff9f43",
  wall: "rgba(255,255,255,0.16)",
  strength: "#ffb703",
};

// ============ AVATARS — pick who you play as! ============
// Chosen on the menu. Each page fills the same 10 boxes; tap the arrow under them to slide to the next page.
// Add more by copying a line (any emoji works). Keep 10 per page, or add a whole new page.
const AVATAR_PAGES = [
  { name: "Land animals", avatars: [
    { name: "Square",  emoji: null },   // the original "?" square
    { name: "Cat",     emoji: "🐱" },
    { name: "Dog",     emoji: "🐶" },
    { name: "Frog",    emoji: "🐸" },
    { name: "Bunny",   emoji: "🐰" },
    { name: "Fox",     emoji: "🦊" },
    { name: "Panda",   emoji: "🐼" },
    { name: "Penguin", emoji: "🐧" },
    { name: "Turtle",  emoji: "🐢" },
    { name: "Monkey",  emoji: "🐵" },
  ]},
  { name: "Sea creatures", avatars: [
    { name: "Fish",          emoji: "🐟" },
    { name: "Tropical Fish", emoji: "🐠" },
    { name: "Pufferfish",    emoji: "🐡" },
    { name: "Octopus",       emoji: "🐙" },
    { name: "Squid",         emoji: "🦑" },
    { name: "Crab",          emoji: "🦀", power: "snap" },   // can snap its claws! (Space or click)
    { name: "Lobster",       emoji: "🦞" },
    { name: "Whale",         emoji: "🐳" },
    { name: "Dolphin",       emoji: "🐬" },
    { name: "Shark",         emoji: "🦈" },
  ]},
];
// All avatars in one list (page 1 first, then page 2...)
const AVATARS = AVATAR_PAGES.flatMap(p => p.avatars);
const AVATARS_PER_PAGE = 10;

// ============ SOUNDS — change the beeps! ============
// Each sound is a list of notes: [frequency (Hz), length (seconds)].
// Add a third number to slide the pitch to it: [frequency, length, slide to].
// A frequency of 0 is a short silence: [0, length].
// "wave" can be "sine", "square", "triangle" or "sawtooth".
// Extras: volume (1 = normal), wobble (shakes the pitch, bigger = faster), hold (notes stay loud longer),
//         pop (a party popper "POP!" first).
const SOUNDS = {
  volume: 0.25,  // 0 = silent, 1 = loud
  start:    { wave: "triangle", notes: [[330, 0.08], [440, 0.08], [660, 0.14]] },
  coin:     { wave: "square",   notes: [[988, 0.05], [1319, 0.12]] },
  gem:      { wave: "sine",     notes: [[1175, 0.06], [1568, 0.06], [2093, 0.12]] },
  portal:   { wave: "triangle", notes: [[392, 0.08], [523, 0.08], [659, 0.08], [784, 0.16]] },
  // Losing a life: a retro video-game "you got hit" sound. Quick blips going down, then a falling "dwoooop".
  hit:      { wave: "square", volume: 0.8, hold: true,
              notes: [[880, 0.06], [698, 0.06], [587, 0.06], [440, 0.06], [392, 0.32, 98]] },
  smash:    { wave: "square",   notes: [[220, 0.04], [440, 0.04], [880, 0.08]] },
  // The crab snapping its claws: two quick sharp clicks, "snip-snip!"
  clawSnap: { wave: "square", volume: 1.1, notes: [[2200, 0.025, 900], [0, 0.04], [2600, 0.03, 1000]] },
  // You confuse two arrows: a wobbly "woo-ooo"
  confuse:  { wave: "sine", volume: 1.2, wobble: 14, notes: [[700, 0.22, 350], [350, 0.28, 800]] },
  // Two confused hunters crash into each other: a cartoon "BONK!"
  bonk:     { wave: "triangle", volume: 1.4, notes: [[700, 0.05, 220], [0, 0.03], [520, 0.16, 160]] },
  friend:   { wave: "sine",     notes: [[523, 0.06], [784, 0.1]] },
  chaos:    { wave: "square",   notes: [[440, 0.07], [370, 0.07], [554, 0.07], [415, 0.07], [660, 0.16]] },
  gameOver: { wave: "triangle", notes: [[392, 0.18], [330, 0.18], [262, 0.18], [196, 0.45]] },
  // Passing a level: a party popper "POP!" then a bouncy celebration jingle
  levelUp:  { pop: true, wave: "square", volume: 0.8,
              notes: [[523, 0.09], [659, 0.09], [784, 0.09], [1047, 0.16], [0, 0.05],
                      [784, 0.09], [1047, 0.09], [1319, 0.35]] },
};


// ============ CHAOS EVENTS — add your own! ============
// Each event changes "mods" (the game's rules).
// Before every new event, all mods go back to normal.
// To add one, copy a line and change the name and what it does.
const CHAOS_EVENTS = [
  { name: "Controls Flipped!",      apply: m => { m.flipControls = true; } },
  { name: "Gravity Down!",          apply: m => { m.gravity = 600; } },
  { name: "Gravity Up!",            apply: m => { m.gravity = -600; } },
  { name: "Enemies Are Friends!",   apply: m => { m.friendlyEnemies = true; } },
  { name: "Enemies Speed Up!",      apply: m => { m.enemySpeed = 2.2; } },
  { name: "Tiny You!",              apply: m => { m.playerScale = 0.5; } },
  { name: "Giant You!",             apply: m => { m.playerScale = 2.2; } },
  { name: "Ice Floor!",             apply: m => { m.slippery = true; } },
  { name: "Lights Out!",            apply: m => { m.darkness = true; } },
  { name: "Upside Down World!",     apply: m => { m.upsideDown = true; } },
  { name: "Coin Rain!",             apply: m => { m.coinRate = 8; } },
  { name: "Slow Motion!",           apply: m => { m.timeScale = 0.5; } },
  { name: "Turbo Mode!",            apply: m => { m.timeScale = 1.6; } },
  { name: "Enemy Party!",           apply: m => { m.enemyRate = 4; } },
];


// ============ LEVEL PIECES — walls, lasers and spinners ============
// The screen is 800 wide and 600 tall. (0, 0) is the top-left corner.

// Walls are rectangles: [x, y, width, height]. You and the enemies can't go through them.
const WALLS = {
  boxes:    [[150, 150, 120, 60], [530, 150, 120, 60], [150, 390, 120, 60], [530, 390, 120, 60]],
  zigzag:   [[0, 180, 560, 24], [240, 400, 560, 24]],
  pillars:  [160, 320, 480, 640].flatMap(x => [170, 300, 430].map(y => [x - 20, y - 20, 40, 40])),
  rooms:    [[388, 0, 24, 250], [388, 350, 24, 250], [0, 288, 330, 24], [470, 288, 330, 24]],
  corridor: [[0, 120, 650, 24], [150, 240, 650, 24], [0, 360, 650, 24], [150, 480, 650, 24]],
};

// Blinking lasers are lines from (x1, y1) to (x2, y2). They flash a warning, then turn on.
// "offset" shifts when each one blinks, so they don't all go at once.
const LASERS = {
  rows: [
    { x1: 0, y1: 200, x2: 800, y2: 200, offset: 0 },
    { x1: 0, y1: 400, x2: 800, y2: 400, offset: 1.6 },
  ],
  grid: [
    { x1: 0, y1: 200, x2: 800, y2: 200, offset: 0 },
    { x1: 0, y1: 400, x2: 800, y2: 400, offset: 1.6 },
    { x1: 270, y1: 0, x2: 270, y2: 600, offset: 0.8 },
    { x1: 530, y1: 0, x2: 530, y2: 600, offset: 2.4 },
  ],
};

// Spinners are beams that turn around a center point.
// len = beam length, speed = how fast it turns (minus = other way), arms = 1 or 2 beams.
const SPINNERS = {
  one:   [{ x: 600, y: 300, len: 170, speed: 1.2, arms: 1 }],
  two:   [{ x: 200, y: 300, len: 140, speed: 1.3, arms: 1 }, { x: 600, y: 300, len: 140, speed: -1.3, arms: 1 }],
  fast:  [{ x: 200, y: 300, len: 140, speed: 1.9, arms: 2 }, { x: 600, y: 300, len: 140, speed: -2.1, arms: 2 }],
  top:   [{ x: 400, y: 115, len: 105, speed: 2.0, arms: 2 }],
};


// ============ LEVELS — 6 worlds, 30 levels. Add your own! ============
// Each level has:
//   name, task        what it's called and what you see on screen
//   goal              ONE of these:
//                       coins: N    collect N coins
//                       gems: N     collect N gems, then step into the portal
//                       hugs: N     hug N green friends (use with friendly: true)
//                       survive: N  stay alive for N seconds
//                       points: N   reach N points
// Optional extras:
//   timeLimit: N     finish within N seconds or the level fails
//   lives: N         how many lives you get (normally 5)
//   enemies: N       how often red enemies appear (1 = normal, 2 = twice as often, 0 = none)
//   speed: N         how fast enemies move (1 = normal)
//   hunters: N       a purple hunter that chases you appears every N seconds
//   walls, lasers, spinners   pick from the lists above, e.g. walls: WALLS.maze
//   laserOff: N      how long blinking lasers stay off (lower = harder)
//   chaos: true      the rules change every few seconds, like Endless Chaos
//   setup            change other rules, like  m => { m.darkness = true; }
//   hint             a tip shown before the level starts
const WORLDS = [
  { name: "Coin Meadow", background: "#14532d", levels: [
    { name: "First Steps", task: "Grab 3 gems, then step into the portal",
      goal: { gems: 3 }, enemies: 0.3, speed: 0.8,
      hint: "Gems open the green portal. Get them all, then jump in!" },
    { name: "Coin Picker", task: "Collect 6 coins",
      goal: { coins: 6 }, enemies: 0.6, speed: 0.9 },
    { name: "Hang In There", task: "Survive for 20 seconds",
      goal: { survive: 20 }, enemies: 1, speed: 1 },
    { name: "Gem Hunt", task: "Grab 5 gems and escape in 40 seconds",
      goal: { gems: 5 }, timeLimit: 40, enemies: 1, speed: 1 },
    { name: "Meadow Rush", task: "Collect 10 coins in 40 seconds",
      goal: { coins: 10 }, timeLimit: 40, enemies: 1.3, speed: 1.1 },
  ]},

  { name: "Block Factory", background: "#3b2a1a", levels: [
    { name: "Boxed In", task: "Grab 4 gems, then reach the portal",
      goal: { gems: 4 }, walls: WALLS.boxes, enemies: 0.8, speed: 1,
      hint: "New: walls! Nobody can go through them. Enemies bounce off." },
    { name: "Zigzag", task: "Grab 4 gems and escape in 50 seconds",
      goal: { gems: 4 }, timeLimit: 50, walls: WALLS.zigzag, enemies: 1, speed: 1.05 },
    { name: "Pillars", task: "Survive for 25 seconds",
      goal: { survive: 25 }, walls: WALLS.pillars, enemies: 1.6, speed: 1.1 },
    { name: "Slippery Rooms", task: "Collect 8 coins on ice in 50 seconds",
      goal: { coins: 8 }, timeLimit: 50, walls: WALLS.rooms, enemies: 1.1, speed: 1.1,
      setup: m => { m.slippery = true; } },
    { name: "Factory Floor", task: "Grab 6 gems and escape in 45 seconds",
      goal: { gems: 6 }, timeLimit: 45, walls: WALLS.corridor, enemies: 1.4, speed: 1.15, lives: 4 },
  ]},

  { name: "Hunting Grounds", background: "#3a0f47", levels: [
    { name: "Being Followed", task: "Survive for 20 seconds",
      goal: { survive: 20 }, hunters: 4, enemies: 0.4, speed: 1.1,
      hint: "New: purple arrows chase you! Press C (or the button) to make two of them crash." },
    { name: "Hide and Seek", task: "Grab 4 gems, then reach the portal",
      goal: { gems: 4 }, walls: WALLS.boxes, hunters: 3.5, enemies: 0.6, speed: 1.1,
      hint: "Hunters get stuck on walls. Use that!" },
    { name: "Pack Hunt", task: "Collect 10 coins in 50 seconds",
      goal: { coins: 10 }, timeLimit: 50, hunters: 2.8, enemies: 0.9, speed: 1.15 },
    { name: "Friend or Foe", task: "Hug 10 green friends in 35 seconds",
      goal: { hugs: 10 }, timeLimit: 35, hunters: 2.5, enemies: 1.6, speed: 1.2,
      setup: m => { m.friendlyEnemies = true; },
      hint: "Green ones are friends. Purple hunters still hurt!" },
    { name: "Alpha Hunt", task: "Survive for 30 seconds",
      goal: { survive: 30 }, walls: WALLS.pillars, hunters: 1.8, enemies: 1.2, speed: 1.2, lives: 4 },
  ]},

  { name: "Laser Lab", background: "#0b2a4a", levels: [
    { name: "Blinking Beams", task: "Grab 4 gems, then reach the portal",
      goal: { gems: 4 }, lasers: LASERS.rows, enemies: 0.4, speed: 1.1,
      hint: "New: lasers! They flash a warning, then switch on. Don't be on the line!" },
    { name: "Spinner", task: "Collect 8 coins in 50 seconds",
      goal: { coins: 8 }, timeLimit: 50, spinners: SPINNERS.one, enemies: 0.7, speed: 1.2,
      hint: "New: spinning beams. They never switch off." },
    { name: "Double Spin", task: "Survive for 25 seconds",
      goal: { survive: 25 }, spinners: SPINNERS.two, enemies: 1.1, speed: 1.2 },
    { name: "Laser Grid", task: "Grab 5 gems and escape in 60 seconds",
      goal: { gems: 5 }, timeLimit: 60, lasers: LASERS.grid, hunters: 4, enemies: 0.8, speed: 1.25 },
    { name: "Lab Meltdown", task: "Collect 12 coins in 55 seconds",
      goal: { coins: 12 }, timeLimit: 55, spinners: SPINNERS.fast, lasers: LASERS.rows, laserOff: 1.6,
      enemies: 1.2, speed: 1.3, lives: 4 },
  ]},

  { name: "Frozen Dark", background: "#0a1a2e", levels: [
    { name: "Thin Ice", task: "Grab 5 gems and escape in 50 seconds",
      goal: { gems: 5 }, timeLimit: 50, enemies: 1.1, speed: 1.25,
      setup: m => { m.slippery = true; } },
    { name: "Night Walk", task: "Collect 8 coins in the dark in 50 seconds",
      goal: { coins: 8 }, timeLimit: 50, hunters: 4, enemies: 1.2, speed: 1.3,
      setup: m => { m.darkness = true; } },
    { name: "Black Ice", task: "Survive 30 seconds in the dark, on ice",
      goal: { survive: 30 }, enemies: 1.3, speed: 1.35, lives: 4,
      setup: m => { m.darkness = true; m.slippery = true; } },
    { name: "Upside Downstairs", task: "Grab 5 gems upside down in 55 seconds",
      goal: { gems: 5 }, timeLimit: 55, walls: WALLS.zigzag, hunters: 3.5, enemies: 1, speed: 1.35, lives: 4,
      setup: m => { m.upsideDown = true; } },
    { name: "Mirror Maze", task: "Grab 4 gems with flipped controls in 60 seconds",
      goal: { gems: 4 }, timeLimit: 60, walls: WALLS.rooms, enemies: 1.1, speed: 1.35, lives: 4,
      setup: m => { m.flipControls = true; },
      hint: "Everything you press goes the other way. Good luck!" },
  ]},

  { name: "Chaos Core", background: "#2a0b14", levels: [
    { name: "Core Breach", task: "Score 120 points while the rules keep changing",
      goal: { points: 120 }, chaos: true, enemies: 1.3, speed: 1.4, lives: 4,
      hint: "The rules change every 10 seconds from here on." },
    { name: "Laser Storm", task: "Survive for 30 seconds",
      goal: { survive: 30 }, spinners: SPINNERS.two, lasers: LASERS.rows, laserOff: 1.5,
      hunters: 3, enemies: 1.4, speed: 1.45, lives: 4 },
    { name: "Tiny Terror", task: "Grab 6 gems and escape in 50 seconds",
      goal: { gems: 6 }, timeLimit: 50, walls: WALLS.pillars, hunters: 2.5, enemies: 2.4, speed: 1.55, lives: 3,
      setup: m => { m.playerScale = 0.6; } },
    { name: "Everything Everywhere", task: "Collect 15 coins in 75 seconds",
      goal: { coins: 15 }, timeLimit: 75, chaos: true, walls: WALLS.boxes, spinners: SPINNERS.top,
      hunters: 3, enemies: 1.8, speed: 1.6, lives: 3 },
    { name: "I Don't Know", task: "Score 150 points. Somehow.",
      goal: { points: 150 }, chaos: true, spinners: SPINNERS.fast, lasers: LASERS.grid, laserOff: 1.4,
      hunters: 2.2, enemies: 2.2, speed: 1.7, lives: 10, // extra lives for the hardest level
      hint: "The final level. Everything at once." },
  ]},
];

// ============ PLAYER WORLD — the rooms. Change them! ============
// A 3 x 3 grid of rooms. Walk through a glowing door at the edge to go to the room next door.
// Each room has a name, a background color and walls (from WALLS above, or [] for none).
// Pick walls that leave the middle of each edge open, so the doors can be reached.
const WORLD_ROOMS = [
  [ { name: "Ice Cave",    background: "#0b2f45", walls: WALLS.pillars },
    { name: "Sky Deck",    background: "#1d3b6b", walls: [] },
    { name: "Moon Garden", background: "#26204a", walls: WALLS.boxes } ],
  [ { name: "Jungle",      background: "#14532d", walls: WALLS.boxes },
    { name: "The Plaza",   background: "#170096", walls: [] },          // you start here
    { name: "Lava Room",   background: "#4a1206", walls: WALLS.zigzag } ],
  [ { name: "Candy Land",  background: "#5a1e4a", walls: [] },
    { name: "Factory",     background: "#3b2a1a", walls: WALLS.pillars },
    { name: "Deep Sea",    background: "#06283d", walls: WALLS.zigzag } ],
];

// All levels in one list, each one knowing which world it's in
const LEVELS = WORLDS.flatMap((w, i) => w.levels.map(l => Object.assign({ world: w, worldNumber: i + 1 }, l)));

// The normal rules (used when no chaos is active)
function normalMods() {
  return {
    flipControls: false,
    gravity: 0,
    friendlyEnemies: false,
    enemySpeed: 1,
    enemyRate: 1,
    playerScale: 1,
    slippery: false,
    darkness: false,
    upsideDown: false,
    coinRate: 1,
    timeScale: 1,
  };
}


// =====================================================================
//  GAME ENGINE (you can change this too, it's just more code!)
// =====================================================================

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;

// state is one of:
//   "name"        typing your code name (the first page)
//   "scores"      looking at the scoreboard
//   "menu"        choosing a mode
//   "play"        playing
//   "over"        Endless Chaos game over
//   "levelIntro"  showing the next level's task
//   "levelDone"   level finished
//   "levelFailed" out of lives or out of time
//   "won"         every level beaten
let state = "name";
let mode = "endless";   // "endless" or "levels"
let levelIndex = 0;     // which level (0 = level 1)
let failReason = "";
let player, enemies, hunters, coins, gems, particles;
let walls = [], lasers = [], spinners = [], exit = null;
let score, lives, elapsed, mods, currentEvent;
let chaosTimer, spawnTimer, coinTimer, hunterTimer, invincible, shake;
let coinsGot, gemsGot, hugs, levelTime, reachedExit;
let enemyHits = 0;      // how many red enemies and purple arrows you've touched this level
let strength = 0;
let paused = false;
let confetti = [];
let snapReadyIn = 0;   // Crab: seconds until it can snap again
let snapShow = 0;      // Crab: seconds left of the snap animation
let confuseReadyIn = 0;           // seconds until you can confuse the arrows again
let confuseShow = null;           // { a, b, t } the two arrows you just confused, for the swirl effect
let confuseMsg = { text: "", t: 0 }; // a short message near the button
let bannerText = "", bannerTimer = 0;
let best = loadBest();
let savedLevel = loadLevel();
let avatarIndex = loadAvatar();
let avatarPage = Math.floor(avatarIndex / AVATARS_PER_PAGE); // which page of avatars is showing
let avatarSlide = null; // { from, dir, start } while a page is sliding in

function level() { return LEVELS[levelIndex]; }
function inLevels() { return mode === "levels"; }
function inWorld() { return mode === "world"; }

// ---------- Keyboard ----------
const keys = {};
window.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
    e.preventDefault();
  }
  if (!e.repeat) handleKey(k);
});
window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });

function isDown(...names) { return names.some(n => keys[n]); }

// What each key does on each screen
function handleKey(k) {
  const go = k === " " || k === "enter";

  // The code name page comes first: you can't skip it
  if (state === "name") { if (k === "enter") submitName(); return; }

  if (k === "escape" && state !== "menu") { state = "menu"; paused = false; return; }

  // P pauses and continues. While paused, Space or Enter also continue.
  if (state === "play" && (k === "p" || (paused && go))) { togglePause(); return; }

  // C confuses the arrows. Space snaps the crab's claws, or confuses the arrows for everyone else.
  if (state === "play" && k === "c") { confuseArrows(); return; }
  if (state === "play" && k === " ") { if (hasSnap()) trySnap(); else confuseArrows(); return; }

  if (state === "menu") {
    if (k === "arrowleft")  setAvatar(avatarIndex - 1);
    if (k === "arrowright") setAvatar(avatarIndex + 1);
    if (k === "1" || go) startEndless();
    if (k === "2") chooseLevels();
    if (k === "3") startWorld();
    if (k === "4") showScores();
  }
  else if (state === "scores") {
    if (k === "1" || k === "arrowleft")  scoreTab = "og";
    if (k === "2" || k === "arrowright") scoreTab = "levels";
    if (go) state = "menu";
  }
  else if (state === "levelChoice") {
    if (k === "1" || go) startLevels(savedLevel);
    if (k === "2") startLevels(0);
  }
  else if (state === "over" && go) { if (inWorld()) startWorld(); else startEndless(); }
  else if (state === "levelIntro" && go) beginLevel();
  else if (state === "levelDone" && go) showLevelIntro(levelIndex + 1);
  else if (state === "levelFailed" && go) showLevelIntro(levelIndex);
  else if (state === "won" && go) state = "menu";
}

// ---------- Mouse / trackpad / touch ----------
// Move the pointer over the game and your square follows it.
// Click (or tap) to choose and start. Pressing a movement key switches back to keyboard.
const pointer = { x: 0, y: 0, active: false };

function updatePointer(e) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = (e.clientX - rect.left) * (W / rect.width);
  pointer.y = (e.clientY - rect.top) * (H / rect.height);
  // Just came through a door in Player World? Wait until the mouse moves away from the
  // door, or you'd follow it straight back through.
  if (pointerParked) {
    if (Math.hypot(pointer.x - pointerParked.x, pointer.y - pointerParked.y) < 150) return;
    pointerParked = null;
  }
  pointer.active = true;
}
canvas.addEventListener("pointermove", updatePointer);
canvas.addEventListener("pointerdown", e => {
  pointerParked = null; // a click or tap always counts
  updatePointer(e);
  if (state === "menu") {
    const b = menuButtons().find(b => isOver(b));
    if (b) b.action();
    const cell = avatarCells().find(c => isOver(c));
    if (cell) setAvatar(cell.index);
    if (isOver(avatarPageButton())) changeAvatarPage(avatarPage + 1);
    if (isOver(changeNameButton())) showNamePage();
  } else if (state === "name") {
    if (isOver(nameGoButton())) submitName();
  } else if (state === "scores") {
    const tab = scoreTabs().find(t => isOver(t));
    if (tab) scoreTab = tab.id;
    if (isOver(scoreBackButton())) state = "menu";
  } else if (onEndScreen() && isOver(endScoresButton())) {
    showScores(inLevels() ? "levels" : "og");
  } else if (state === "levelChoice") {
    const b = levelChoiceButtons().find(b => isOver(b));
    if (b) b.action();
  } else if (state === "play") {
    if (isOver(pauseButton()) || (paused && isOver(continueButton()))) togglePause();
    else if (confuseAvailable() && isOver(confuseButton())) confuseArrows();
    else trySnap(); // a click or tap snaps the crab's claws (does nothing for other avatars)
  } else {
    handleKey(" "); // a click works like pressing Space
  }
});
canvas.addEventListener("pointerleave", e => {
  if (e.pointerType === "mouse") pointer.active = false;
});
canvas.addEventListener("pointerup", e => {
  if (e.pointerType !== "mouse") pointer.active = false; // finger lifted
});
window.addEventListener("keydown", e => {
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(e.key.toLowerCase())) {
    pointer.active = false;
  }
});

// ---------- Pause ----------
function togglePause() {
  if (state !== "play") return;
  paused = !paused;
  // When continuing, don't jump to where you clicked Continue. Wait for the pointer to move.
  if (!paused) pointer.active = false;
  playSound("friend");
}
// Pause by itself when you switch to another tab or window
function autoPause() {
  if (state === "play" && !paused) paused = true;
}
window.addEventListener("blur", autoPause);
document.addEventListener("visibilitychange", () => { if (document.hidden) autoPause(); });

function pauseButton()    { return { x: W / 2 - 22, y: 6, w: 44, h: 38 }; }
function continueButton() { return { x: W / 2 - 120, y: H / 2 - 8, w: 240, h: 64 }; }

// ---------- Sound ----------
// Sounds are made in code, so no sound files are needed. Press M to mute.
let audio = null;
let muted = loadMuted();

function playSound(name) {
  const s = SOUNDS[name];
  if (muted || !s) return;
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    let t = audio.currentTime;
    const vol = SOUNDS.volume * (s.volume || 1);
    if (s.pop) t = playPop(t); // a party popper "POP!" before the notes
    for (const [freq, len, slideTo] of s.notes) {
      if (freq === 0) { t += len; continue; } // a frequency of 0 is a short silence
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = s.wave;
      osc.frequency.setValueAtTime(freq, t);
      // A third number slides the pitch, like a slide whistle or trombone
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + len);
      // "wobble" makes the pitch shake, like a wobbly cartoon voice
      if (s.wobble) {
        const lfo = audio.createOscillator();
        const depth = audio.createGain();
        lfo.frequency.value = s.wobble;
        depth.gain.value = freq * 0.04;
        lfo.connect(depth).connect(osc.frequency);
        lfo.start(t);
        lfo.stop(t + len);
      }
      gain.gain.setValueAtTime(vol, t);
      if (s.hold) gain.gain.setValueAtTime(vol, t + len * 0.75); // keep the note loud before fading
      gain.gain.exponentialRampToValueAtTime(0.001, t + len); // fade out each note
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + len);
      t += len;
    }
  } catch (e) { /* no sound available, keep playing */ }
}

// A party popper "POP!": a quick burst of noise that fades very fast.
// Returns the time the notes after it should start.
function playPop(t) {
  const len = 0.16;
  const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * len), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4);
  }
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 700;
  const gain = audio.createGain();
  gain.gain.value = SOUNDS.volume * 2.2;
  noise.connect(filter).connect(gain).connect(audio.destination);
  noise.start(t);
  return t + 0.12;
}

window.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "m") {
    muted = !muted;
    try { localStorage.setItem("idk-muted", muted ? "1" : "0"); } catch (err) { /* ignore */ }
  }
});
function loadMuted() {
  try { return localStorage.getItem("idk-muted") === "1"; } catch (e) { return false; }
}

// ---------- Saving best score and level progress ----------
function loadBest() {
  try { return Number(localStorage.getItem("idk-best")) || 0; } catch (e) { return 0; }
}
function saveBest(v) {
  try { localStorage.setItem("idk-best", String(v)); } catch (e) { /* ignore */ }
}
function loadLevel() {
  try {
    const n = Number(localStorage.getItem("idk-level")) || 0;
    return Math.min(Math.max(0, n), LEVELS.length - 1);
  } catch (e) { return 0; }
}
function saveLevel(n) {
  savedLevel = n;
  try { localStorage.setItem("idk-level", String(n)); } catch (e) { /* ignore */ }
}
function loadAvatar() {
  try {
    const n = Number(localStorage.getItem("idk-avatar")) || 0;
    return n >= 0 && n < AVATARS.length ? n : 0;
  } catch (e) { return 0; }
}
function setAvatar(n) {
  const goingRight = n > avatarIndex;
  avatarIndex = (n + AVATARS.length) % AVATARS.length; // wraps around at the ends
  // Arrow keys can walk off the end of a page: slide to the page the new avatar is on
  const page = Math.floor(avatarIndex / AVATARS_PER_PAGE);
  if (page !== avatarPage) changeAvatarPage(page, goingRight ? 1 : -1);
  try { localStorage.setItem("idk-avatar", String(avatarIndex)); } catch (e) { /* ignore */ }
  playSound("friend");
}

// ---------- Code name ----------
const MAX_NAME = 12; // longest code name, in letters
let playerName = loadName();
let nameError = "";

function loadName() {
  try { return cleanName(localStorage.getItem("idk-name") || ""); } catch (e) { return ""; }
}
function cleanName(s) {
  return s.replace(/\s+/g, " ").trim().slice(0, MAX_NAME).trim();
}

// A real text box on top of the game, so phones bring up their keyboard
const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.maxLength = MAX_NAME;
nameInput.autocomplete = "off";
nameInput.spellcheck = false;
nameInput.setAttribute("aria-label", "Your code name");
nameInput.style.cssText = "position:fixed;box-sizing:border-box;display:none;text-align:center;" +
  "font-family:'Trebuchet MS',sans-serif;font-weight:bold;color:#fff;background:#0d0060;" +
  "border:3px solid #39ff6a;border-radius:12px;outline:none;padding:0 8px;";
document.body.appendChild(nameInput);
// Typing here shouldn't also press game keys (like M for mute)
nameInput.addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Enter" && !e.isComposing) submitName();
});
nameInput.addEventListener("input", () => { nameError = ""; });

function showNamePage() {
  state = "name";
  nameError = "";
  nameInput.value = playerName;
  placeNameInput();
  nameInput.focus();
  nameInput.select();
}

function submitName() {
  const name = cleanName(nameInput.value);
  if (!name) { nameError = "Type a code name first!"; nameInput.focus(); return; }
  playerName = name;
  try { localStorage.setItem("idk-name", name); } catch (e) { /* ignore */ }
  state = "menu";
  nameInput.blur();
  placeNameInput();
  playSound("friend");
}

// Keeps the text box lined up with the game, and hides it on every other page
function placeNameInput() {
  const show = state === "name";
  nameInput.style.display = show ? "block" : "none";
  if (!show) return;
  const rect = canvas.getBoundingClientRect();
  const scale = rect.width / W;
  const h = Math.max(40, 60 * scale);
  const w = Math.max(200, 380 * scale);
  nameInput.style.width = w + "px";
  nameInput.style.height = h + "px";
  nameInput.style.left = rect.left + rect.width / 2 - w / 2 + "px";
  nameInput.style.top = rect.top + 290 * scale - h / 2 + "px";
  nameInput.style.fontSize = Math.max(16, 28 * scale) + "px"; // under 16 makes iPhones zoom in
}

// ---------- Scoreboard ----------
// Scores are saved in this browser, so each device has its own scoreboard.
//   og:     [{ name, points }]         each player's best Endless Chaos score
//   levels: [{ name, times: {0: 12.3} }]  best time for each level finished without touching an enemy
const TOP_SCORES = 10;
let scores = loadScores();
let scoreTab = "og"; // "og" or "levels"

function loadScores() {
  try {
    const s = JSON.parse(localStorage.getItem("idk-scores")) || {};
    return { og: Array.isArray(s.og) ? s.og : [], levels: Array.isArray(s.levels) ? s.levels : [] };
  } catch (e) { return { og: [], levels: [] }; }
}
function saveScores() {
  try { localStorage.setItem("idk-scores", JSON.stringify(scores)); } catch (e) { /* ignore */ }
}
function samePlayer(a, b) { return a.toLowerCase() === b.toLowerCase(); }

// Finds this player's line on a board, or adds one
function scoreEntry(board, blank) {
  let entry = board.find(e => samePlayer(e.name, playerName));
  if (!entry) { entry = Object.assign({ name: playerName }, blank); board.push(entry); }
  return entry;
}

function recordPoints(points) {
  const entry = scoreEntry(scores.og, { points: 0 });
  entry.points = Math.max(entry.points, points);
  saveScores();
}

function recordLevel(index, seconds) {
  const entry = scoreEntry(scores.levels, { times: {} });
  entry.times[index] = Math.min(entry.times[index] || Infinity, Math.round(seconds * 10) / 10);
  saveScores();
}

// OG: most points first
function topPoints() {
  return scores.og.filter(e => e.points > 0).sort((a, b) => b.points - a.points).slice(0, TOP_SCORES);
}

// Levels: most no-hit levels first. If it's a tie, the fastest total time wins.
function topLevels() {
  return scores.levels.map(e => {
    const times = Object.values(e.times);
    return { name: e.name, count: times.length, time: times.reduce((sum, t) => sum + t, 0) };
  }).sort((a, b) => b.count - a.count || a.time - b.time).slice(0, TOP_SCORES);
}

function formatTime(seconds) {
  const tenths = Math.round(seconds * 10);
  const s = (tenths % 600) / 10;
  return `${Math.floor(tenths / 600)}:${s < 10 ? "0" : ""}${s.toFixed(1)}`;
}

function showScores(tab = scoreTab) {
  scoreTab = tab;
  state = "scores";
}

function onEndScreen() {
  return ["over", "levelDone", "levelFailed", "won"].includes(state);
}

// ---------- Walls ----------
// Is a circle (or square, roughly) at x, y with radius r touching any wall?
function hitsWall(x, y, r) {
  return walls.some(([wx, wy, ww, wh]) =>
    x + r > wx && x - r < wx + ww && y + r > wy && y - r < wy + wh);
}

// Pushes the player out of any wall they're inside
function pushPlayerOutOfWalls() {
  const half = playerSize() / 2;
  for (const [wx, wy, ww, wh] of walls) {
    const overlapX = Math.min(player.x + half - wx, wx + ww - (player.x - half));
    const overlapY = Math.min(player.y + half - wy, wy + wh - (player.y - half));
    if (overlapX <= 0 || overlapY <= 0) continue;
    if (overlapX < overlapY) {
      player.x += player.x < wx + ww / 2 ? -overlapX : overlapX;
      player.vx = 0;
    } else {
      player.y += player.y < wy + wh / 2 ? -overlapY : overlapY;
      player.vy = 0;
      player.gvy = 0;
    }
  }
}

// Makes an enemy bounce off walls
function bounceOffWalls(e) {
  for (const [wx, wy, ww, wh] of walls) {
    const overlapX = Math.min(e.x + e.r - wx, wx + ww - (e.x - e.r));
    const overlapY = Math.min(e.y + e.r - wy, wy + wh - (e.y - e.r));
    if (overlapX <= 0 || overlapY <= 0) continue;
    if (overlapX < overlapY) {
      e.x += e.x < wx + ww / 2 ? -overlapX : overlapX;
      e.vx = -e.vx;
    } else {
      e.y += e.y < wy + wh / 2 ? -overlapY : overlapY;
      e.vy = -e.vy;
    }
  }
}

// Picks a random spot that isn't inside a wall
function freeSpot(minX, minY, maxX, maxY, margin, okay = () => true) {
  for (let i = 0; i < 80; i++) {
    const x = minX + Math.random() * (maxX - minX);
    const y = minY + Math.random() * (maxY - minY);
    if (!hitsWall(x, y, margin) && okay(x, y)) return { x, y };
  }
  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
}

// ---------- Start / chaos ----------
// Clears the board for a fresh round
function resetRound() {
  const L = inLevels() ? level() : null;
  player = { x: W / 2, y: H / 2, vx: 0, vy: 0, gvy: 0 };
  enemies = [];
  hunters = [];
  coins = [];
  gems = [];
  particles = [];
  walls = (L && L.walls) || [];
  lasers = (L && L.lasers) || [];
  spinners = (L && L.spinners) || [];
  exit = null;
  score = 0;
  lives = (L && L.lives) || SETTINGS.startLives;
  elapsed = 0;
  chaosTimer = SETTINGS.chaosEvery;
  spawnTimer = 0;
  coinTimer = 0;
  hunterTimer = (L && L.hunters) || 0;
  invincible = 0;
  shake = 0;
  coinsGot = 0;
  gemsGot = 0;
  hugs = 0;
  enemyHits = 0;
  levelTime = 0;
  reachedExit = false;
  bannerTimer = 0;
  strength = L ? strengthFor(levelIndex) : 0; // the further you've got, the stronger you start

  // Gem levels: place the portal far away, then the gems
  if (L && L.goal.gems) {
    exit = freeSpot(60, 100, W - 60, H - 60, 36,
      (x, y) => Math.hypot(x - player.x, y - player.y) > 320);
    for (let i = 0; i < L.goal.gems; i++) {
      gems.push(freeSpot(40, 90, W - 40, H - 40, 18, (x, y) =>
        Math.hypot(x - player.x, y - player.y) > 90 &&
        Math.hypot(x - exit.x, y - exit.y) > 60 &&
        gems.every(g => Math.hypot(x - g.x, y - g.y) > 50)));
    }
  }
}

// How strong you are on a level: grows with every few levels you've finished before it
function strengthFor(index) {
  return Math.min(SETTINGS.maxStrength, Math.ceil(index / SETTINGS.levelsPerStrength));
}

// The rules before any chaos: normal, plus the current level's changes
function baseMods() {
  const m = normalMods();
  if (inLevels()) {
    const L = level();
    if (L.enemies !== undefined) m.enemyRate = L.enemies;
    if (L.speed !== undefined) m.enemySpeed = L.speed;
    if (L.setup) L.setup(m);
  }
  return m;
}

function startEndless() {
  mode = "endless";
  paused = false;
  confetti = [];
  snapReadyIn = snapShow = confuseReadyIn = 0;
  confuseShow = null;
  resetRound();
  mods = baseMods();
  currentEvent = { name: "Normal... for now" };
  showBanner(currentEvent.name);
  state = "play";
  playSound("start");
}

// ---------- Player World ----------
// Like Endless Chaos, but spread over rooms. The chaos follows the clock, so every
// player in the world gets the same chaos event at the same moment.
let room = { col: 1, row: 1 };   // which room you're in (column, row)
let doorWait = 0;                 // a short wait after going through a door
let pointerParked = null;         // after a door, the mouse must move a bit before you follow it again
let worldSlot = -1;               // which 10-second chaos slot the world is in

function worldRoom(col = room.col, row = room.row) {
  return (WORLD_ROOMS[row] || [])[col] || null;
}

function startWorld() {
  mode = "world";
  paused = false;
  confetti = [];
  snapReadyIn = snapShow = confuseReadyIn = 0;
  confuseShow = null;
  resetRound();
  room = { col: 1, row: 1 };
  walls = worldRoom().walls;
  worldSlot = -1;
  updateWorldChaos(); // join whatever chaos the world is having right now
  state = "play";
  playSound("start");
}

// Doors: a glowing gap in the middle of each edge that has a room behind it
const DOOR = 110; // how wide a door is
function doors() {
  const list = [];
  const add = (dc, dr, x, y, w, h) => {
    const next = worldRoom(room.col + dc, room.row + dr);
    if (next) list.push({ dc, dr, x, y, w, h, next });
  };
  add(-1, 0, 0, H / 2 - DOOR / 2, 12, DOOR);        // left
  add(1, 0, W - 12, H / 2 - DOOR / 2, 12, DOOR);    // right
  add(0, -1, W / 2 + 70, 0, DOOR, 12);              // top (beside the pause button)
  add(0, 1, W / 2 + 70, H - 12, DOOR, 12);          // bottom
  return list;
}

function checkDoors() {
  if (doorWait > 0) return;
  const half = playerSize() / 2;
  for (const d of doors()) {
    const touching = player.x + half >= d.x && player.x - half <= d.x + d.w &&
                     player.y + half >= d.y && player.y - half <= d.y + d.h;
    if (touching) { goThroughDoor(d); return; }
  }
}

function goThroughDoor(d) {
  room = { col: room.col + d.dc, row: room.row + d.dr };
  walls = worldRoom().walls;
  // Come out of the matching door on the other side
  if (d.dc === -1) player.x = W - 50;
  if (d.dc === 1)  player.x = 50;
  if (d.dr === -1) player.y = H - 50;
  if (d.dr === 1)  player.y = 50;
  player.vx = player.vy = player.gvy = 0;
  pushPlayerOutOfWalls();
  // A fresh room: no enemies or coins from the last one
  enemies = [];
  coins = [];
  hunters = [];
  spawnTimer = 1;
  invincible = Math.max(invincible, 1); // a moment of safety when you walk in
  doorWait = 0.4;
  if (pointer.active) { pointerParked = { x: pointer.x, y: pointer.y }; pointer.active = false; }
  showBanner(worldRoom().name);
  playSound("portal");
}

// The same "random" chaos for everyone: it's worked out from the clock
function worldChaosIndex(slot) {
  let x = (slot * 2654435761) >>> 0;
  x = (x ^ (x >>> 15)) >>> 0;
  x = Math.imul(x, 2246822519) >>> 0;
  x = (x ^ (x >>> 13)) >>> 0;
  return x % CHAOS_EVENTS.length;
}
function updateWorldChaos() {
  const every = SETTINGS.chaosEvery * 1000;
  const now = Date.now();
  const slot = Math.floor(now / every);
  chaosTimer = (every - (now % every)) / 1000;
  if (slot === worldSlot) return;
  worldSlot = slot;
  let i = worldChaosIndex(slot);
  if (i === worldChaosIndex(slot - 1)) i = (i + 1) % CHAOS_EVENTS.length; // never the same twice in a row
  applyChaos(CHAOS_EVENTS[i]);
}

// ---------- Other players (switches on once the game is online) ----------
// Each other player: { name, avatar (avatar number), x, y, col, row }
// This list stays empty until the game is connected to the online database.
let otherPlayers = [];

function otherPlayersHere() {
  return otherPlayers.filter(p => p.col === room.col && p.row === room.row);
}

function drawOtherPlayers() {
  for (const p of otherPlayersHere()) {
    ctx.save();
    ctx.translate(p.x, p.y);
    if (mods.upsideDown) ctx.scale(1, -1);
    ctx.globalAlpha = 0.85;
    drawAvatar(AVATARS[p.avatar] || AVATARS[0], SETTINGS.playerSize);
    ctx.globalAlpha = 1;
    text(p.name, 0, -SETTINGS.playerSize / 2 - 12, 13, "#ffffff");
    ctx.restore();
  }
}

function drawDoors() {
  const t = performance.now() / 1000;
  for (const d of doors()) {
    ctx.save();
    ctx.fillStyle = `rgba(163,255,143,${0.35 + Math.sin(t * 4) * 0.15})`;
    ctx.shadowColor = COLORS.portal;
    ctx.shadowBlur = 18;
    ctx.fillRect(d.x, d.y, d.w, d.h);
    ctx.restore();
  }
}

// The names of the rooms next door, beside each door (drawn the right way up)
function drawDoorLabels() {
  for (const d of doors()) {
    let x = d.x + d.w / 2, y = d.y + d.h / 2;
    if (mods.upsideDown) y = H - y;
    let align = "center";
    if (d.dc === -1) { x = 20; align = "left"; }
    if (d.dc === 1)  { x = W - 20; align = "right"; }
    if (d.dr !== 0)  y += (y < H / 2 ? 24 : -24);
    const arrow = d.dc === -1 ? "← " : "";
    const after = d.dc === 1 ? " →" : "";
    text(`${arrow}${d.next.name}${after}`, x, y, 13, "rgba(200,255,190,0.8)", align);
  }
}

// A little map of the 3 x 3 rooms, bottom right. You're the bright one.
function drawWorldHUD() {
  const size = 14, gap = 3;
  const cols = WORLD_ROOMS[0].length, rows = WORLD_ROOMS.length;
  const x0 = W - 16 - cols * (size + gap), y0 = H - 40 - rows * (size + gap);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const here = r === room.row && c === room.col;
      const busy = otherPlayers.some(p => p.col === c && p.row === r);
      ctx.fillStyle = here ? COLORS.coin : busy ? COLORS.friend : "rgba(255,255,255,0.18)";
      ctx.fillRect(x0 + c * (size + gap), y0 + r * (size + gap), size, size);
    }
  }
  text(worldRoom().name, W - 16, y0 - 12, 14, COLORS.coin, "right");
  const others = otherPlayersHere().length;
  text(others ? `${others} other player${others > 1 ? "s" : ""} here`
              : "Other players: not online yet",
       16, H - 18, 13, "rgba(255,255,255,0.5)", "left");
}

// Clicking "Levels": ask whether to continue, unless there's nothing to continue
function chooseLevels() {
  if (savedLevel > 0) state = "levelChoice";
  else startLevels(0);
}

function startLevels(index) {
  mode = "levels";
  showLevelIntro(index);
}

function showLevelIntro(index) {
  if (index >= LEVELS.length) {
    state = "won";
    saveLevel(0);
    return;
  }
  levelIndex = index;
  saveLevel(index);
  mods = normalMods();
  resetRound();
  mods = baseMods();
  currentEvent = { name: level().name };
  state = "levelIntro";
}

function beginLevel() {
  state = "play";
  paused = false;
  confetti = [];
  snapReadyIn = snapShow = confuseReadyIn = 0;
  confuseShow = null;
  confuseMsg.t = 0;
  invincible = 1.5; // a moment of safety at the start
  showBanner(level().task);
  playSound("start");
}

function chaosIsOn() {
  return !inLevels() || level().chaos;
}

function triggerChaos() {
  let next;
  do {
    next = CHAOS_EVENTS[Math.floor(Math.random() * CHAOS_EVENTS.length)];
  } while (CHAOS_EVENTS.length > 1 && next === currentEvent);

  applyChaos(next);
}

function applyChaos(next) {
  currentEvent = next;
  mods = baseMods();
  next.apply(mods);
  player.gvy = 0;
  showBanner(next.name);
  playSound("chaos");
}

function showBanner(text) {
  bannerText = text;
  bannerTimer = 2.2;
}

// ---------- Level goals ----------
// Returns how the current level's task is going
function levelProgress() {
  const g = level().goal;
  if (g.gems) {
    if (gemsGot < g.gems) return { done: false, text: `Gems: ${gemsGot} / ${g.gems}` };
    return { done: reachedExit, text: "Portal open! Go!" };
  }
  if (g.coins)   return { done: coinsGot >= g.coins, text: `Coins: ${coinsGot} / ${g.coins}` };
  if (g.hugs)    return { done: hugs >= g.hugs, text: `Hugs: ${hugs} / ${g.hugs}` };
  if (g.survive) return { done: levelTime >= g.survive, text: `Survive: ${Math.max(0, Math.ceil(g.survive - levelTime))}s` };
  if (g.points)  return { done: score >= g.points, text: `Points: ${Math.floor(score)} / ${g.points}` };
  return { done: false, text: "" };
}

function checkLevel() {
  const L = level();
  if (levelProgress().done) {
    state = "levelDone";
    if (enemyHits === 0) recordLevel(levelIndex, levelTime); // no hits: it counts for the scoreboard
    burst(player.x, player.y, COLORS.coin, 40);
    launchConfetti();
    if (levelIndex + 1 >= LEVELS.length) {
      state = "won";
      saveLevel(0);
    } else {
      saveLevel(levelIndex + 1);
    }
    playSound("levelUp");
  } else if (L.timeLimit && levelTime >= L.timeLimit) {
    failLevel("Out of time!");
  }
}

// ---------- Confetti ----------
// Two party poppers fire confetti up from the bottom corners. It flutters down over the screen.
const CONFETTI_COLORS = ["#ff4d6d", "#ffd23f", "#3bceac", "#5e9cff", "#c77dff", "#ff9f43", "#ffffff"];

function launchConfetti() {
  confetti = [];
  for (const side of [0, 1]) {
    const x = side === 0 ? 20 : W - 20;
    const aim = side === 0 ? -65 : -115; // degrees: up and in toward the middle
    for (let i = 0; i < 80; i++) {
      const a = (aim + (Math.random() - 0.5) * 40) * Math.PI / 180;
      const speed = 450 + Math.random() * 450;
      confetti.push({
        x, y: H - 10,
        vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
        w: 6 + Math.random() * 5, h: 3 + Math.random() * 3,
        rot: Math.random() * Math.PI, spin: (Math.random() - 0.5) * 14,
        sway: Math.random() * Math.PI * 2,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        life: 3 + Math.random(),
      });
    }
  }
}

function updateConfetti(dt) {
  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.vy += 700 * dt;                    // gravity
    c.vx *= 1 - 1.6 * dt;                // air slows it down
    if (c.vy > 160) c.vy = 160;          // falls slowly, like paper
    c.sway += dt * 5;
    c.x += (c.vx + Math.sin(c.sway) * 40) * dt;
    c.y += c.vy * dt;
    c.rot += c.spin * dt;
    c.life -= dt;
    if (c.life <= 0 || c.y > H + 20) confetti.splice(i, 1);
  }
}

function drawConfetti() {
  for (const c of confetti) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, c.life);
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rot);
    ctx.scale(1, Math.cos(c.rot * 1.7)); // flips like a spinning piece of paper
    ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctx.restore();
  }
}

function failLevel(reason) {
  failReason = reason;
  state = "levelFailed";
  playSound("gameOver");
}

// Something hurt the player
function hurtPlayer() {
  if (invincible > 0) return false;
  lives--;
  invincible = 1.5;
  shake = 0.3;
  burst(player.x, player.y, COLORS.enemy, 24);
  if (lives <= 0) {
    if (inLevels()) failLevel("Out of lives!");
    else gameOver();
  } else {
    playSound("hit");
  }
  return true;
}

// ---------- Spawning ----------
function edgeSpot(r) {
  const side = Math.floor(Math.random() * 4);
  if (side === 0) return { x: Math.random() * W, y: -r };
  if (side === 1) return { x: W + r, y: Math.random() * H };
  if (side === 2) return { x: Math.random() * W, y: H + r };
  return { x: -r, y: Math.random() * H };
}

function spawnEnemy() {
  const r = SETTINGS.enemySize;
  const { x, y } = edgeSpot(r);
  // Aim roughly at the player
  const angle = Math.atan2(player.y - y, player.x - x) + (Math.random() - 0.5) * 0.8;
  const speed = SETTINGS.enemySpeed * (1 + elapsed / SETTINGS.difficultyRamp);
  enemies.push({ x, y, r, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
}

function spawnHunter() {
  const r = 13;
  const { x, y } = edgeSpot(r);
  hunters.push({ x, y, r, vx: 0, vy: 0, life: SETTINGS.hunterLife,
    dizzy: 0,                                   // seconds left of being confused
    target: null });                            // the hunter it's confused about and charging at
}

function spawnCoin() {
  if (coins.length > 25) return;
  const spot = freeSpot(30, 30, W - 30, H - 30, 14);
  coins.push({ x: spot.x, y: spot.y, r: 9, life: 8 });
}

function burst(x, y, color, count = 14) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = 60 + Math.random() * 200;
    particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.6, color });
  }
}

// ---------- Update ----------
function update(realDt) {
  if (state === "play" && paused) return; // everything freezes, including timers
  if (confetti.length) updateConfetti(realDt);
  bannerTimer -= realDt;
  if (state !== "play") {
    if (particles) updateParticles(realDt); // let celebration sparkles finish
    return;
  }

  // Chaos timer uses real time so slow-mo doesn't make it last longer
  if (inWorld()) {
    updateWorldChaos(); // follows the clock, the same for everyone
  } else if (chaosIsOn()) {
    chaosTimer -= realDt;
    if (chaosTimer <= 0) {
      triggerChaos();
      chaosTimer = SETTINGS.chaosEvery;
    }
  }

  const dt = realDt * mods.timeScale;
  elapsed += dt;
  levelTime += realDt;
  score += dt; // 1 point per second survived
  invincible -= dt;
  shake = Math.max(0, shake - realDt);
  snapReadyIn = Math.max(0, snapReadyIn - realDt);
  snapShow = Math.max(0, snapShow - realDt);
  confuseReadyIn = Math.max(0, confuseReadyIn - realDt);
  confuseMsg.t = Math.max(0, confuseMsg.t - realDt);
  if (confuseShow && (confuseShow.t -= realDt) <= 0) confuseShow = null;

  updatePlayer(dt);
  if (inWorld()) { doorWait = Math.max(0, doorWait - realDt); checkDoors(); }
  updateEnemies(dt);
  if (state === "play") updateHunters(dt);
  if (state === "play") updateHazards();
  updateCoins(dt);
  updateGems();
  updateParticles(dt);

  if (inLevels() && state === "play") checkLevel();
}

function updatePlayer(dt) {
  let dx = (isDown("arrowright", "d") ? 1 : 0) - (isDown("arrowleft", "a") ? 1 : 0);
  let dy = (isDown("arrowdown", "s") ? 1 : 0) - (isDown("arrowup", "w") ? 1 : 0);
  let pull = 1; // how hard to push toward the target (0 to 1)
  const half = playerSize() / 2;

  if (dx === 0 && dy === 0 && pointer.active) {
    let tx = pointer.x, ty = pointer.y;
    if (mods.upsideDown) ty = H - ty;                 // screen is flipped, so flip the pointer too
    if (mods.flipControls) { tx = W - tx; ty = H - ty; } // go to the mirror spot instead

    if (!mods.slippery) {
      // Jump straight to the pointer, no delay.
      // With walls, move there in small steps so you slide along walls instead of going through.
      tx = Math.max(half, Math.min(W - half, tx));
      ty = Math.max(half, Math.min(H - half, ty));
      if (walls.length === 0) {
        player.x = tx;
        player.y = ty;
      } else {
        const steps = Math.ceil(Math.hypot(tx - player.x, ty - player.y) / 6) + 10;
        for (let i = 0; i < steps; i++) {
          const ddx = tx - player.x, ddy = ty - player.y;
          const d = Math.hypot(ddx, ddy);
          if (d < 0.5) break;
          const step = Math.min(6, d); // never more than 6 pixels at a time
          player.x += (ddx / d) * step;
          player.y += (ddy / d) * step;
          pushPlayerOutOfWalls();
        }
      }
      player.vx = player.vy = player.gvy = 0;
      return;
    }

    // On ice you still slide toward the pointer
    dx = tx - player.x;
    dy = ty - player.y;
    pull = Math.min(1, Math.hypot(dx, dy) / 40);
  } else if (mods.flipControls) {
    dx = -dx; dy = -dy;
  }

  const len = Math.hypot(dx, dy) || 1;
  const targetVx = (dx / len) * SETTINGS.playerSpeed * pull;
  const targetVy = (dy / len) * SETTINGS.playerSpeed * pull;

  if (mods.slippery) {
    // Slide around like on ice
    player.vx += (targetVx - player.vx) * Math.min(1, 1.2 * dt);
    player.vy += (targetVy - player.vy) * Math.min(1, 1.2 * dt);
  } else {
    player.vx = targetVx;
    player.vy = targetVy;
  }

  player.gvy += mods.gravity * dt;

  player.x += player.vx * dt;
  player.y += (player.vy + player.gvy) * dt;

  pushPlayerOutOfWalls();

  // Keep inside the screen
  if (player.x < half) { player.x = half; player.vx = 0; }
  if (player.x > W - half) { player.x = W - half; player.vx = 0; }
  if (player.y < half) { player.y = half; player.vy = 0; player.gvy = Math.max(0, player.gvy); }
  if (player.y > H - half) { player.y = H - half; player.vy = 0; player.gvy = Math.min(0, player.gvy); }
}

function playerSize() {
  return SETTINGS.playerSize * mods.playerScale;
}

function updateEnemies(dt) {
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    if (mods.enemyRate > 0) spawnEnemy();
    spawnTimer = mods.enemyRate > 0 ? SETTINGS.enemySpawnEvery / mods.enemyRate : 1;
  }

  const half = playerSize() / 2;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    e.x += e.vx * mods.enemySpeed * dt;
    e.y += e.vy * mods.enemySpeed * dt;
    if (walls.length) bounceOffWalls(e);

    // Gone off screen?
    if (e.x < -80 || e.x > W + 80 || e.y < -80 || e.y > H + 80) {
      enemies.splice(i, 1);
      continue;
    }

    // Touching the player?
    if (Math.hypot(e.x - player.x, e.y - player.y) < e.r + half) {
      if (mods.friendlyEnemies) {
        score += SETTINGS.friendPoints;
        hugs++;
        burst(e.x, e.y, COLORS.friend);
        enemies.splice(i, 1);
        playSound("friend");
      } else if (shielded()) {
        smash(e);
        enemies.splice(i, 1);
      } else if (hurtPlayer()) {
        loseStrength();
        enemies.splice(i, 1);
        if (state !== "play") return;
      }
    }
  }
}

// Purple hunters steer toward you, then give up after a while
function updateHunters(dt) {
  const L = inLevels() ? level() : null;
  if (L && L.hunters) {
    hunterTimer -= dt;
    if (hunterTimer <= 0) {
      spawnHunter();
      hunterTimer = L.hunters;
    }
  }

  const half = playerSize() / 2;
  const speed = SETTINGS.enemySpeed * 0.9 * mods.enemySpeed;
  for (let i = hunters.length - 1; i >= 0; i--) {
    const h = hunters[i];
    h.life -= dt;
    if (h.life <= 0) { burst(h.x, h.y, COLORS.hunter, 8); hunters.splice(i, 1); continue; }

    // Confused by you (see confuseArrows): it charges at its partner until they crash.
    if (h.dizzy > 0) {
      h.dizzy -= dt;
      // Its partner is gone (crashed into someone else, or faded away)? Snap out of it.
      if (h.dizzy <= 0 || !hunters.includes(h.target)) {
        h.dizzy = 0;
        h.target = null;
      }
    }

    // Normally it chases you. When confused, it charges at its partner, aiming where the
    // partner is heading so it doesn't swerve past it into thin air.
    let a, chase = speed, turn = 1.6;
    if (h.dizzy > 0) {
      const o = h.target;
      h.life = Math.max(h.life, 1.2); // don't fade away in the middle of a charge
      const lead = 0.25; // seconds ahead
      a = Math.atan2(o.y + o.vy * lead - h.y, o.x + o.vx * lead - h.x);
      chase = speed * 1.5; // charges faster when confused
      turn = 7;            // and turns sharply
    } else {
      a = Math.atan2(player.y - h.y, player.x - h.x);
    }
    h.vx += (Math.cos(a) * chase - h.vx) * Math.min(1, turn * dt);
    h.vy += (Math.sin(a) * chase - h.vy) * Math.min(1, turn * dt);
    h.x += h.vx * dt;
    h.y += h.vy * dt;
    if (walls.length) bounceOffWalls(h);

    if (Math.hypot(h.x - player.x, h.y - player.y) < h.r + half) {
      if (shielded()) {
        smash(h);
        hunters.splice(i, 1);
      } else if (hurtPlayer()) {
        loseStrength();
        hunters.splice(i, 1);
        if (state !== "play") return;
      }
    }
  }

  crashHunters();
}

// The closest other hunter. With notDizzy, skip hunters that already have a partner.
function nearestHunter(h, notDizzy = false) {
  let best = null, bestDist = Infinity;
  for (const o of hunters) {
    if (o === h || (notDizzy && o.dizzy > 0)) continue;
    const d = Math.hypot(o.x - h.x, o.y - h.y);
    if (d < bestDist) { best = o; bestDist = d; }
  }
  return best;
}

// ---------- Confusing the arrows ----------
// Only in levels that have purple arrows
function confuseAvailable() {
  return state === "play" && inLevels() && (!!level().hunters || hunters.length > 0);
}

// Confuse the two arrows closest to you: they forget about you and charge at each other.
function confuseArrows() {
  if (!confuseAvailable() || paused || confuseReadyIn > 0) return;
  const free = hunters
    .filter(h => !(h.dizzy > 0))
    .sort((p, q) => Math.hypot(p.x - player.x, p.y - player.y) - Math.hypot(q.x - player.x, q.y - player.y));
  if (free.length < 2) {
    confuseMsg = { text: "Need 2 arrows to confuse!", t: 1.4 };
    return; // nothing used up
  }
  const [a, b] = free;
  a.dizzy = b.dizzy = SETTINGS.hunterDizzyTime;
  a.target = b;
  b.target = a;
  confuseReadyIn = SETTINGS.confuseCooldown;
  confuseShow = { a, b, t: 0.6 };
  playSound("confuse");
}

function confuseButton() {
  return { x: W / 2 - 95, y: H - 64, w: 190, h: 34 };
}

function drawConfuseButton() {
  if (!confuseAvailable()) return;
  const b = confuseButton();
  const ready = confuseReadyIn <= 0;
  const hover = isOver(b);

  ctx.fillStyle = hover && ready ? "rgba(232,121,249,0.35)" : "rgba(0,0,0,0.35)";
  ctx.strokeStyle = ready ? COLORS.hunter : "rgba(232,121,249,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 10);
  ctx.fill();
  ctx.stroke();
  // Recharging: a bar fills up along the bottom
  if (!ready) {
    const fill = 1 - confuseReadyIn / SETTINGS.confuseCooldown;
    ctx.fillStyle = "rgba(232,121,249,0.5)";
    ctx.fillRect(b.x + 6, b.y + b.h - 6, (b.w - 12) * fill, 3);
  }

  // A little spinning swirl icon
  const cx = b.x + 20, cy = b.y + b.h / 2;
  ctx.strokeStyle = ready ? COLORS.hunter : "rgba(232,121,249,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  const spin = performance.now() / 300;
  for (let i = 0; i <= 30; i++) {
    const ang = spin + i * 0.45, rad = i * 0.33;
    const px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  text(ready ? "Confuse arrows (C)" : "Recharging...", b.x + b.w / 2 + 10, cy, 14,
       ready ? "#f5b8ff" : "rgba(255,255,255,0.45)");

  if (confuseMsg.t > 0) {
    ctx.globalAlpha = Math.min(1, confuseMsg.t * 2);
    text(confuseMsg.text, W / 2, b.y - 14, 15, "#f5b8ff");
    ctx.globalAlpha = 1;
  }
}

// Swirly lines from you to the two arrows you just confused
function drawConfuseSwirl() {
  if (!confuseShow) return;
  const { a, b, t } = confuseShow;
  ctx.save();
  ctx.globalAlpha = Math.min(1, t * 2);
  ctx.strokeStyle = "#f5b8ff";
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 6]);
  ctx.lineDashOffset = -performance.now() / 20;
  for (const h of [a, b]) {
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.lineTo(h.x, h.y);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
}

// ---------- Crab claw snap ----------
function hasSnap() {
  return AVATARS[avatarIndex].power === "snap";
}

// Snap! Knocks out every red enemy and purple arrow close to you.
function trySnap() {
  if (!hasSnap() || state !== "play" || paused || snapReadyIn > 0) return;
  snapReadyIn = SETTINGS.snapCooldown;
  snapShow = 0.35;
  playSound("clawSnap");
  const reach = SETTINGS.snapRange + playerSize() / 2;
  for (const list of [enemies, hunters]) {
    for (let i = list.length - 1; i >= 0; i--) {
      const f = list[i];
      if (list === enemies && mods.friendlyEnemies) continue; // don't snap your friends!
      if (Math.hypot(f.x - player.x, f.y - player.y) < reach + f.r) {
        burst(f.x, f.y, "#ff6b35", 16);
        score += SETTINGS.friendPoints;
        list.splice(i, 1);
      }
    }
  }
}

// Two hunters bump into each other (when at least one is confused): BONK! Both are knocked out.
function crashHunters() {
  for (let i = hunters.length - 1; i >= 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const a = hunters[i], b = hunters[j];
      if (!(a.dizzy > 0 || b.dizzy > 0)) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r + 4) continue;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      burst(mx, my, COLORS.hunter, 20);
      burst(mx, my, "#ffffff", 10);
      score += SETTINGS.friendPoints;
      shake = Math.max(shake, 0.1);
      playSound("bonk");
      hunters.splice(i, 1); // i is bigger than j, so remove it first
      hunters.splice(j, 1);
      i--;                  // the list just got shorter by two
      break;
    }
  }
}

// ---------- Strength ----------
// With enough strength, red enemies and purple arrows get smashed instead of taking a life.
// Every hit from them costs strength either way. Lasers and spinners always take a life.
function shielded() {
  return invincible <= 0 && strength >= SETTINGS.shieldStrength;
}
// Called every time a red enemy or purple arrow touches you, shield or not
function loseStrength() {
  enemyHits++;
  strength = Math.max(0, strength - SETTINGS.hitStrength);
}
function smash(foe) {
  loseStrength();
  shake = 0.12;
  burst(foe.x, foe.y, COLORS.strength, 22);
  playSound("smash");
}

// Is point (px, py) within dist of the line from (x1, y1) to (x2, y2)?
function nearLine(px, py, x1, y1, x2, y2, dist) {
  const lx = x2 - x1, ly = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * lx + (py - y1) * ly) / (lx * lx + ly * ly || 1)));
  return Math.hypot(px - (x1 + t * lx), py - (y1 + t * ly)) < dist;
}

function laserState(l) {
  const off = (inLevels() && level().laserOff) || SETTINGS.laserOff;
  const t = (levelTime + l.offset) % (off + SETTINGS.laserOn);
  if (t >= off) return "on";
  if (t >= off - 0.7) return "warning";
  return "off";
}

function spinnerArms(s) {
  const angle = levelTime * s.speed;
  const arms = [];
  for (let i = 0; i < (s.arms || 1); i++) {
    const a = angle + i * Math.PI;
    arms.push([s.x, s.y, s.x + Math.cos(a) * s.len, s.y + Math.sin(a) * s.len]);
  }
  return arms;
}

function updateHazards() {
  const reach = playerSize() / 2 + 4;
  for (const l of lasers) {
    if (laserState(l) === "on" && nearLine(player.x, player.y, l.x1, l.y1, l.x2, l.y2, reach)) {
      hurtPlayer();
      return;
    }
  }
  for (const s of spinners) {
    if (Math.hypot(player.x - s.x, player.y - s.y) < reach + 10) { hurtPlayer(); return; }
    for (const [x1, y1, x2, y2] of spinnerArms(s)) {
      if (nearLine(player.x, player.y, x1, y1, x2, y2, reach)) { hurtPlayer(); return; }
    }
  }
}

function updateCoins(dt) {
  coinTimer -= dt;
  if (coinTimer <= 0) {
    spawnCoin();
    coinTimer = SETTINGS.coinSpawnEvery / mods.coinRate;
  }

  const half = playerSize() / 2;
  for (let i = coins.length - 1; i >= 0; i--) {
    const c = coins[i];
    c.life -= dt;
    if (c.life <= 0) { coins.splice(i, 1); continue; }
    if (Math.hypot(c.x - player.x, c.y - player.y) < c.r + half) {
      score += SETTINGS.coinPoints;
      coinsGot++;
      if (inLevels()) strength = Math.min(SETTINGS.maxStrength, strength + SETTINGS.coinStrength);
      burst(c.x, c.y, COLORS.coin, 10);
      coins.splice(i, 1);
      playSound("coin");
    }
  }
}

function updateGems() {
  const half = playerSize() / 2;
  for (let i = gems.length - 1; i >= 0; i--) {
    const g = gems[i];
    if (Math.hypot(g.x - player.x, g.y - player.y) < 12 + half) {
      gemsGot++;
      score += SETTINGS.coinPoints;
      burst(g.x, g.y, COLORS.gem, 14);
      gems.splice(i, 1);
      playSound(gems.length === 0 ? "portal" : "gem");
    }
  }
  if (exit && gems.length === 0 && Math.hypot(exit.x - player.x, exit.y - player.y) < 26 + half) {
    reachedExit = true;
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function gameOver() {
  state = "over";
  playSound("gameOver");
  const final = Math.floor(score);
  if (inWorld()) return; // Player World scores don't go on the OG scoreboard
  if (final > best) { best = final; saveBest(best); }
  recordPoints(final);
}

// ---------- Menu buttons ----------
function menuButtons() {
  const bw = 380, bh = 56, x = W / 2 - bw / 2;
  const list = [
    { x, y: 205, w: bw, h: bh, key: "1", label: "Endless Chaos",
      sub: `The original: rules change every ${SETTINGS.chaosEvery} seconds`, action: startEndless },
    { x, y: 271, w: bw, h: bh, key: "2", label: "Levels",
      sub: savedLevel > 0
        ? `Continue at level ${savedLevel + 1} of ${LEVELS.length}, or start over`
        : `${LEVELS.length} levels in ${WORLDS.length} worlds, harder every level`,
      action: chooseLevels },
    { x, y: 337, w: bw, h: bh, key: "3", label: "Player World",
      sub: `Like OG with ${WORLD_ROOMS.length * WORLD_ROOMS[0].length} rooms. Same chaos for everyone`,
      action: startWorld },
    { x, y: 403, w: bw, h: bh, key: "4", label: "Scoreboard",
      sub: `The top ${TOP_SCORES} players for each mode`, action: () => showScores() },
  ];
  return list;
}

// Smaller buttons with one line of text
function changeNameButton() { return { x: W - 224, y: 12, w: 212, h: 34 }; }
function nameGoButton()     { return { x: W / 2 - 120, y: 350, w: 240, h: 60 }; }
function scoreBackButton()  { return { x: W / 2 - 110, y: 546, w: 220, h: 42 }; }
function endScoresButton()  { return { x: W / 2 - 110, y: 500, w: 220, h: 44 }; }
function scoreTabs() {
  return [
    { id: "og",     label: "OG",     x: W / 2 - 250, y: 70, w: 240, h: 46 },
    { id: "levels", label: "Levels", x: W / 2 + 10,  y: 70, w: 240, h: 46 },
  ];
}

function drawSmallButton(b, label, size, chosen = false) {
  const lit = chosen || isOver(b);
  ctx.fillStyle = chosen ? "rgba(224,175,14,0.25)" : lit ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.08)";
  ctx.strokeStyle = lit ? COLORS.coin : "rgba(255,255,255,0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 10);
  ctx.fill();
  ctx.stroke();
  text(label, b.x + b.w / 2, b.y + b.h / 2, size, lit ? COLORS.coin : COLORS.text);
}

// The Continue / Start over screen
function levelChoiceButtons() {
  const bw = 420, bh = 76, x = W / 2 - bw / 2;
  return [
    { x, y: 230, w: bw, h: bh, key: "1", label: "Continue",
      sub: `Pick up at level ${savedLevel + 1}: ${LEVELS[savedLevel].name}`,
      action: () => startLevels(savedLevel) },
    { x, y: 326, w: bw, h: bh, key: "2", label: "Start over",
      sub: "Go back to level 1. Your saved progress is reset.",
      action: () => startLevels(0) },
  ];
}

function drawButton(b) {
  const hover = isOver(b);
  ctx.fillStyle = hover ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)";
  ctx.strokeStyle = hover ? COLORS.coin : "rgba(255,255,255,0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.stroke();
  text(`${b.key}   ${b.label}`, W / 2, b.y + b.h / 2 - 12, 26, hover ? COLORS.coin : COLORS.text);
  text(b.sub, W / 2, b.y + b.h / 2 + 15, 15, "rgba(255,255,255,0.65)");
}

// The avatar picker on the left side of the menu: 2 columns of boxes
const AVATAR_PANEL = { x: 14, y: 190, w: 172 };
const AVATAR_PAGE_COUNT = Math.ceil(AVATARS.length / AVATARS_PER_PAGE);

// The 10 boxes for one page (the page showing now, unless you pass another one)
function avatarCells(page = avatarPage) {
  const cells = [];
  for (let i = 0; i < AVATARS_PER_PAGE; i++) {
    const index = page * AVATARS_PER_PAGE + i;
    if (index >= AVATARS.length) break;
    cells.push({
      index,
      x: AVATAR_PANEL.x + 8 + (i % 2) * 80,
      y: AVATAR_PANEL.y + 44 + Math.floor(i / 2) * 62,
      w: 76,
      h: 58,
    });
  }
  return cells;
}

// The arrow button under the boxes that slides in the next page
function avatarPageButton() {
  return { x: AVATAR_PANEL.x + 8, y: AVATAR_PANEL.y + 44 + 5 * 62 + 2, w: AVATAR_PANEL.w - 16, h: 30 };
}

// Slide to another page. dir 1 = new page comes in from the right, -1 = from the left.
function changeAvatarPage(page, dir = 1) {
  page = (page + AVATAR_PAGE_COUNT) % AVATAR_PAGE_COUNT;
  if (page === avatarPage) return;
  avatarSlide = { from: avatarPage, dir, start: performance.now() };
  avatarPage = page;
  playSound("friend");
}

function isOver(b) {
  return pointer.active && pointer.x >= b.x && pointer.x <= b.x + b.w && pointer.y >= b.y && pointer.y <= b.y + b.h;
}

// ---------- Drawing ----------
function draw() {
  placeNameInput();
  const onMenu = ["name", "menu", "scores", "levelChoice"].includes(state);
  ctx.fillStyle = onMenu ? COLORS.background
                : inLevels() ? level().world.background
                : inWorld() ? worldRoom().background
                : COLORS.background;
  ctx.fillRect(0, 0, W, H);

  if (state === "name") return drawNamePage();
  if (state === "scores") return drawScores();
  if (state === "menu") return drawMenu();
  if (state === "levelChoice") return drawLevelChoice();

  ctx.save();
  if (shake > 0) ctx.translate((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
  if (mods.upsideDown) { ctx.translate(0, H); ctx.scale(1, -1); }

  drawGrid();
  drawWalls();
  drawLasers();
  drawExit();
  drawGems();
  drawCoins();
  drawEnemies();
  drawHunters();
  drawConfuseSwirl();
  if (inWorld()) { drawDoors(); drawOtherPlayers(); }
  drawPlayer();
  drawSpinners();
  drawParticles();
  if (mods.darkness) drawDarkness();

  ctx.restore();

  drawPortalLabel();
  if (inLevels()) drawLevelHUD(); else drawHUD();
  if (inWorld()) { drawDoorLabels(); drawWorldHUD(); }
  drawSnapHint();
  if (state === "play" && !paused) drawConfuseButton();
  drawBanner();
  if (state === "play") {
    if (paused) drawPaused();
    drawPauseButton();
  }
  if (state === "over") drawGameOver();
  if (state === "levelIntro") drawLevelIntro();
  if (state === "levelDone") drawLevelDone();
  if (state === "levelFailed") drawLevelFailed();
  if (state === "won") drawWon();
  if (onEndScreen()) drawSmallButton(endScoresButton(), "See scoreboard", 20);
  drawConfetti(); // on top of everything
}

function drawGrid() {
  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

function drawWalls() {
  for (const [x, y, w, h] of walls) {
    ctx.fillStyle = COLORS.wall;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
}

function drawLasers() {
  for (const l of lasers) {
    const s = laserState(l);
    ctx.beginPath();
    ctx.moveTo(l.x1, l.y1);
    ctx.lineTo(l.x2, l.y2);
    if (s === "on") {
      ctx.strokeStyle = COLORS.laser;
      ctx.lineWidth = 8;
      ctx.shadowColor = COLORS.laser;
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else {
      // Faint line, flashing when it's about to switch on
      const flash = s === "warning" && Math.floor(performance.now() / 90) % 2 === 0;
      ctx.strokeStyle = flash ? "rgba(255,80,100,0.8)" : "rgba(255,80,100,0.18)";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}

function drawSpinners() {
  ctx.strokeStyle = COLORS.spinner;
  ctx.fillStyle = COLORS.spinner;
  ctx.shadowColor = COLORS.spinner;
  ctx.shadowBlur = 14;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (const s of spinners) {
    for (const [x1, y1, x2, y2] of spinnerArms(s)) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(s.x, s.y, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.lineCap = "butt";
}

// The portal: a glowing green hole. Dim until you've collected every gem.
function drawExit() {
  if (!exit) return;
  const open = gems.length === 0;
  const t = performance.now() / 1000;
  const r = 28;
  const pulse = 1 + Math.sin(t * 4) * 0.08;

  ctx.save();
  ctx.translate(exit.x, exit.y);
  ctx.globalAlpha = open ? 1 : 0.4;

  // Green glow around the hole
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2.3 * pulse);
  glow.addColorStop(0, "rgba(120,255,110,0.6)");
  glow.addColorStop(1, "rgba(120,255,110,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2.3 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  // The hole: almost black in the middle, bright green at the edge
  const hole = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
  hole.addColorStop(0, "#010d03");
  hole.addColorStop(0.55, "#06380f");
  hole.addColorStop(0.85, "#1fbf3a");
  hole.addColorStop(1, "#b6ff9e");
  ctx.fillStyle = hole;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Swirls spinning down into the hole
  ctx.strokeStyle = "rgba(170,255,150,0.75)";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const a = t * (open ? 3 : 1) + (i * Math.PI * 2) / 3;
    ctx.beginPath();
    ctx.arc(0, 0, r * (0.35 + i * 0.18), a, a + Math.PI * 0.9);
    ctx.stroke();
  }
  ctx.lineCap = "butt";

  // Bright glowing rim
  ctx.strokeStyle = COLORS.portal;
  ctx.shadowColor = COLORS.portal;
  ctx.shadowBlur = open ? 24 : 8;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
  ctx.shadowBlur = 0;
}

// "PORTAL" in glowing yellow with a bouncing arrow pointing at it.
// Drawn after the world, so it's never upside down and shows even in the dark.
function drawPortalLabel() {
  if (!exit) return;
  const open = gems.length === 0;
  const x = exit.x;
  const y = mods.upsideDown ? H - exit.y : exit.y; // where the portal is on screen
  // Too close to the top? Put the label underneath instead, so it doesn't cover
  // the hearts and Strength meter (they reach down to about 90 pixels from the top).
  const below = y < 210;
  const dir = below ? 1 : -1;

  ctx.save();
  ctx.globalAlpha = open ? 1 : 0.6;
  drawBouncingArrow(x, y + dir * 52, below);
  const tx = Math.max(80, Math.min(W - 80, x)); // keep the words on screen near the edges
  ctx.shadowColor = COLORS.coin;
  ctx.shadowBlur = open ? 16 : 6;
  text("PORTAL", tx, y + dir * 84, 20, COLORS.coin);
  ctx.shadowBlur = 0;
  if (!open) text("Get all the gems first", tx, y + dir * 104, 12, "rgba(255,255,255,0.75)");
  ctx.restore();
}

function drawGems() {
  const now = performance.now();
  const bob = Math.sin(now / 200) * 3;
  for (let i = 0; i < gems.length; i++) {
    const g = gems[i];
    const y = g.y + bob;
    const pulse = 0.75 + Math.sin(now / 260 + i) * 0.25; // each gem pulses a little differently

    // Bright glowing halo behind the gem ("lighter" makes it add light, like a real glow)
    const r = 40 * pulse + 12;
    ctx.globalCompositeOperation = "lighter";
    const halo = ctx.createRadialGradient(g.x, y, 2, g.x, y, r);
    halo.addColorStop(0, "rgba(94,234,212,0.9)");
    halo.addColorStop(0.35, "rgba(94,234,212,0.35)");
    halo.addColorStop(1, "rgba(94,234,212,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(g.x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Three little sparkles circling the gem
    for (let s = 0; s < 3; s++) {
      const a = now / 700 + i + (s * Math.PI * 2) / 3;
      const twinkle = Math.max(0, Math.sin(now / 180 + s * 2 + i));
      const sx = g.x + Math.cos(a) * 22, sy = y + Math.sin(a) * 22;
      ctx.fillStyle = `rgba(220,255,250,${twinkle})`;
      ctx.fillRect(sx - 1, sy - 4, 2, 8);
      ctx.fillRect(sx - 4, sy - 1, 8, 2);
    }
    ctx.globalCompositeOperation = "source-over";

    // The gem itself, with a strong glow and a bright outline
    ctx.beginPath();
    ctx.moveTo(g.x, y - 13);
    ctx.lineTo(g.x + 10, y);
    ctx.lineTo(g.x, y + 13);
    ctx.lineTo(g.x - 10, y);
    ctx.closePath();
    ctx.fillStyle = COLORS.gem;
    ctx.shadowColor = COLORS.gem;
    ctx.shadowBlur = 20 + 14 * pulse;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // A little white shine on the top-left face
    ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.4 * pulse})`;
    ctx.beginPath();
    ctx.moveTo(g.x - 1, y - 9);
    ctx.lineTo(g.x - 6, y - 1);
    ctx.lineTo(g.x - 2, y - 1);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHunters() {
  ctx.fillStyle = COLORS.hunter;
  ctx.shadowColor = COLORS.hunter;
  ctx.shadowBlur = 14;
  const now = performance.now() / 1000;
  for (const h of hunters) {
    // Fade out in the last second
    ctx.globalAlpha = Math.min(1, h.life);
    const dizzy = h.dizzy > 0;
    // A confused hunter wobbles from side to side
    const a = Math.atan2(h.vy, h.vx) + (dizzy ? Math.sin(now * 18) * 0.5 : 0);
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(a);
    ctx.fillStyle = dizzy ? "#f5b8ff" : COLORS.hunter;
    ctx.beginPath();
    ctx.moveTo(h.r + 4, 0);
    ctx.lineTo(-h.r, h.r);
    ctx.lineTo(-h.r * 0.4, 0);
    ctx.lineTo(-h.r, -h.r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Dizzy stars spinning around its head
    if (dizzy) {
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.translate(h.x, h.y);
      if (mods.upsideDown) ctx.scale(1, -1); // keep the stars above it on screen
      for (let s = 0; s < 3; s++) {
        const sa = now * 6 + (s * Math.PI * 2) / 3;
        drawStar(Math.cos(sa) * 14, -20 + Math.sin(sa) * 5, 4, "#ffe14d");
      }
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

// A little 4-pointed star (for dizzy hunters)
function drawStar(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r * 0.35, y - r * 0.35);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + r * 0.35, y + r * 0.35);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r * 0.35, y + r * 0.35);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - r * 0.35, y - r * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawPlayer() {
  // Blink while invincible
  if (invincible > 0 && Math.floor(invincible * 10) % 2 === 0) return;
  ctx.save();
  ctx.translate(player.x, player.y);
  if (mods.upsideDown) ctx.scale(1, -1); // keep the face the right way up
  drawAvatar(AVATARS[avatarIndex], playerSize() * (snapShow > 0 ? 1.15 : 1)); // puffs up when snapping
  if (snapShow > 0) drawSnap();
  ctx.restore();
}

// The crab's snap: claws clamping shut on both sides, an orange ring showing the reach, and "SNAP!"
function drawSnap() {
  const p = 1 - snapShow / 0.35;          // 0 at the start of the snap, 1 at the end
  const reach = SETTINGS.snapRange + playerSize() / 2;

  ctx.save();
  ctx.globalAlpha = 1 - p;
  ctx.strokeStyle = "#ff6b35";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, reach * (0.6 + 0.4 * p), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Two claws, one each side, closing fast
  const open = Math.max(0, 1 - p * 3) * 0.7; // jaws open wide, then snap shut
  ctx.fillStyle = "#ff4b2b";
  ctx.shadowColor = "#ff4b2b";
  ctx.shadowBlur = 10;
  for (const side of [-1, 1]) {
    const cx = side * (playerSize() / 2 + 16);
    for (const jaw of [-1, 1]) {
      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(side, 1);
      ctx.rotate(jaw * open);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(10, jaw * -10, 20, jaw * -2);
      ctx.lineTo(0, jaw * 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.shadowBlur = 0;

  ctx.globalAlpha = 1 - p * 0.5;
  text("SNAP!", 0, -playerSize() / 2 - 22 - p * 12, 22, "#ffd23f");
  ctx.globalAlpha = 1;
}

// Under the game while playing as the crab: is the snap ready?
function drawSnapHint() {
  if (!hasSnap() || state !== "play") return;
  if (snapReadyIn > 0) {
    text("Claws reloading...", W / 2, H - 18, 14, "rgba(255,255,255,0.45)");
  } else {
    text("Space or click: SNAP!", W / 2, H - 18, 14, "#ff8a5c");
  }
}

// Draws an avatar centered at (0, 0). s = size in pixels.
function drawAvatar(avatar, s) {
  ctx.shadowColor = COLORS.player;
  ctx.shadowBlur = 15;
  if (!avatar.emoji) {
    // The original square, with a "?" face because the player doesn't know either
    ctx.fillStyle = COLORS.player;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#170096";
    ctx.font = `bold ${Math.round(s * 0.8)}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", 0, 1);
  } else {
    // An animal. Drawn a bit bigger than the square because emoji have empty space around them.
    ctx.fillStyle = "#ffffff"; // emoji take their see-through-ness from this, so keep it solid
    ctx.font = `${Math.round(s * 1.25)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(avatar.emoji, 0, s * 0.06);
  }
  ctx.shadowBlur = 0;
}

// A gold arrow pointing down (or up, if pointUp is true) that bobs up and down. (x, y) is its middle.
function drawBouncingArrow(x, y, pointUp = false) {
  const bob = Math.sin(performance.now() / 180) * 5;
  ctx.save();
  ctx.translate(x, y + bob);
  if (pointUp) ctx.scale(1, -1);
  ctx.fillStyle = COLORS.coin;
  ctx.shadowColor = COLORS.coin;
  ctx.shadowBlur = 10;
  ctx.fillRect(-3, -12, 6, 12);   // the shaft
  ctx.beginPath();                 // the head
  ctx.moveTo(-9, 0);
  ctx.lineTo(9, 0);
  ctx.lineTo(0, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawAvatarPanel() {
  const p = AVATAR_PANEL;
  const btn = avatarPageButton();
  const h = btn.y + btn.h + 8 - p.y;

  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.strokeStyle = "rgba(255,255,255,0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, h, 14);
  ctx.fill();
  ctx.stroke();

  // "Pick your avatar" above the panel, with a bouncing arrow pointing down at the avatars
  text("Pick your avatar", p.x + 2, p.y - 18, 16, COLORS.coin, "left");
  drawBouncingArrow(p.x + 156, p.y - 18);

  text(AVATARS[avatarIndex].name, p.x + p.w / 2, p.y + 16, 17, COLORS.text);
  text("← → to change", p.x + p.w / 2, p.y + 34, 12, "rgba(255,255,255,0.55)");

  // The boxes. While a page is sliding, the old page slides out and the new one slides in.
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.x + 4, p.y + 40, p.w - 8, 5 * 62 + 2); // only show boxes inside the panel
  ctx.clip();
  let progress = 1;
  if (avatarSlide) {
    progress = Math.min(1, (performance.now() - avatarSlide.start) / 320);
    progress = 1 - Math.pow(1 - progress, 3); // start fast, then ease in
    if (progress >= 1) avatarSlide = null;
  }
  if (avatarSlide) {
    drawAvatarCells(avatarSlide.from, -avatarSlide.dir * progress * p.w, false);
    drawAvatarCells(avatarPage, avatarSlide.dir * (1 - progress) * p.w, false);
  } else {
    drawAvatarCells(avatarPage, 0, true);
  }
  ctx.restore();

  // The arrow button that slides in the next page
  const next = AVATAR_PAGES[(avatarPage + 1) % AVATAR_PAGE_COUNT];
  const hover = isOver(btn);
  ctx.fillStyle = hover ? "rgba(94,234,212,0.3)" : "rgba(94,234,212,0.14)";
  ctx.strokeStyle = COLORS.gem;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 9);
  ctx.fill();
  ctx.stroke();
  text(next.name, btn.x + btn.w / 2 - 10, btn.y + btn.h / 2, 14, COLORS.gem);
  // A bouncing arrow pointing right
  const nudge = Math.sin(performance.now() / 180) * 3;
  ctx.fillStyle = COLORS.gem;
  ctx.beginPath();
  ctx.moveTo(btn.x + btn.w - 22 + nudge, btn.y + 8);
  ctx.lineTo(btn.x + btn.w - 10 + nudge, btn.y + btn.h / 2);
  ctx.lineTo(btn.x + btn.w - 22 + nudge, btn.y + btn.h - 8);
  ctx.closePath();
  ctx.fill();
}

// Draws one page of avatar boxes, shifted sideways by dx (for the slide)
function drawAvatarCells(page, dx, allowHover) {
  for (const c of avatarCells(page)) {
    const chosen = c.index === avatarIndex;
    const hover = allowHover && isOver(c);
    const x = c.x + dx;
    ctx.fillStyle = chosen ? "rgba(224,175,14,0.25)" : hover ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)";
    ctx.strokeStyle = chosen ? COLORS.coin : hover ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.12)";
    ctx.lineWidth = chosen ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, c.y, c.w, c.h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(x + c.w / 2, c.y + c.h / 2);
    drawAvatar(AVATARS[c.index], 30);
    ctx.restore();
  }
}

function drawEnemies() {
  const color = mods.friendlyEnemies ? COLORS.friend : COLORS.enemy;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  for (const e of enemies) {
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
}

function drawCoins() {
  const pulse = 1 + Math.sin(performance.now() / 150) * 0.15;
  ctx.fillStyle = COLORS.coin;
  for (const c of coins) {
    ctx.globalAlpha = c.life < 2 ? (Math.floor(c.life * 8) % 2 ? 1 : 0.3) : 1;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r * pulse, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawParticles() {
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / 0.6);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
}

function drawDarkness() {
  const r = 150;
  const g = ctx.createRadialGradient(player.x, player.y, r * 0.3, player.x, player.y, r);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.97)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function text(str, x, y, size, color = COLORS.text, align = "center") {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Trebuchet MS`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

// Like text(), but shrinks long lines so they fit on screen
function fitText(str, x, y, size, color) {
  ctx.font = `bold ${size}px Trebuchet MS`;
  const fit = Math.min(size, size * (W - 40) / ctx.measureText(str).width);
  text(str, x, y, fit, color);
}

function drawSoundHint() {
  text(muted ? "Sound off (M)" : "Sound on (M)", W - 16, H - 18, 14, "rgba(255,255,255,0.4)", "right");
}

function drawHUD() {
  text(`Score: ${Math.floor(score)}`, 16, 24, 22, COLORS.text, "left");
  text("♥".repeat(Math.max(0, lives)), 16, 52, 22, COLORS.enemy, "left");
  text(`Chaos in ${Math.ceil(chaosTimer)}`, W - 16, 24, 20, COLORS.banner, "right");
  text(currentEvent.name, W - 16, 52, 16, "rgba(255,255,255,0.6)", "right");
  drawSoundHint();
}

function drawLevelHUD() {
  const L = level();
  text(`Level ${levelIndex + 1}: ${L.name}`, 16, 24, 20, COLORS.text, "left");
  text("♥".repeat(Math.max(0, lives)), 16, 52, 22, COLORS.enemy, "left");
  text(levelProgress().text, W - 16, 24, 22, COLORS.coin, "right");
  if (L.timeLimit) {
    const left = Math.max(0, Math.ceil(L.timeLimit - levelTime));
    text(`Time left: ${left}s`, W - 16, 52, 18, left <= 5 ? COLORS.enemy : "rgba(255,255,255,0.7)", "right");
  } else if (L.chaos) {
    text(`Chaos in ${Math.ceil(chaosTimer)}: ${currentEvent.name}`, W - 16, 52, 16, "rgba(255,255,255,0.6)", "right");
  }
  text(`World ${L.worldNumber}: ${L.world.name}   ·   Esc: menu`, 16, H - 18, 14, "rgba(255,255,255,0.4)", "left");
  drawStrengthMeter(16, 78);
  drawSoundHint();
}

// 10 boxes: each solid box is 1 strength. A white line marks where the shield turns on.
function drawStrengthMeter(x, y) {
  text("Strength", x, y, 13, COLORS.strength, "left");
  const bx = x + 66, size = 11, gap = 4;
  for (let i = 0; i < SETTINGS.maxStrength; i++) {
    const px = bx + i * (size + gap), py = y - size / 2;
    if (i < Math.floor(strength)) {
      ctx.fillStyle = COLORS.strength;
      ctx.fillRect(px, py, size, size);
    }
    ctx.strokeStyle = i < Math.floor(strength) ? COLORS.strength : "rgba(255,183,3,0.35)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px, py, size, size);
  }
  // The shield line, after box number 3
  const lineX = bx + SETTINGS.shieldStrength * (size + gap) - gap / 2;
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fillRect(lineX - 1, y - size / 2 - 3, 2, size + 6);

  const endX = bx + SETTINGS.maxStrength * (size + gap) + 6;
  if (strength >= SETTINGS.shieldStrength) {
    text("SHIELD ON", endX, y, 12, COLORS.strength, "left");
  } else {
    text(`Shield off: need ${SETTINGS.shieldStrength}`, endX, y, 12, "rgba(255,255,255,0.5)", "left");
  }
}

function drawBanner() {
  if (bannerTimer <= 0 || state !== "play" || paused) return;
  const grow = Math.min(1, (2.2 - bannerTimer) * 6);
  ctx.globalAlpha = Math.min(1, bannerTimer);
  fitText(bannerText, W / 2, H / 2 - 120, 40 * grow, inLevels() ? "rgba(255,255,255,0.85)" : COLORS.banner);
  ctx.globalAlpha = 1;
}

function drawMenu() {
  drawGrid();
  text("I DON'T KNOW", W / 2, 90, 64, COLORS.player);
  // Bright red with a soft glow so it's easy to read, even on a small phone screen
  ctx.shadowColor = "#ff2a2a";
  ctx.shadowBlur = 12;
  text("Random Chaos", W / 2, 148, 32, "#ff3b3b");
  ctx.shadowColor = "#2bff5e"; // bright green glow for the hint line
  text("Press 1, 2, 3 or 4, or click a mode", W / 2, 186, 20, "#39ff6a");
  ctx.shadowBlur = 0;

  for (const b of menuButtons()) drawButton(b);

  drawAvatarPanel();

  drawSmallButton(changeNameButton(), `${playerName} (change)`, 15);

  text("Move: arrow keys, WASD, mouse or trackpad", W / 2, 480, 17);
  text("Dodge red, grab yellow coins.", W / 2, 506, 17);
  if (best > 0) text(`Endless best: ${best}`, W / 2, 540, 16, "rgba(255,255,255,0.6)");
  drawSoundHint();
}

// The first page: choose your code name. The text box itself is nameInput.
function drawNamePage() {
  drawGrid();
  text("I DON'T KNOW", W / 2, 90, 64, COLORS.player);
  text("What's your code name?", W / 2, 180, 34, COLORS.coin);
  text("It goes on the scoreboard. Make one up, don't use your real name!", W / 2, 222, 18);
  drawSmallButton(nameGoButton(), "Let's go!", 28);
  if (nameError) text(nameError, W / 2, 445, 22, "#ff8a9d");
}

function drawScores() {
  drawGrid();
  text("SCOREBOARD", W / 2, 38, 40, COLORS.player);
  for (const t of scoreTabs()) drawSmallButton(t, t.label, 24, t.id === scoreTab);

  const og = scoreTab === "og";
  const rows = og ? topPoints() : topLevels();
  const grey = "rgba(255,255,255,0.65)";
  text("Player", 150, 140, 16, grey, "left");
  if (og) {
    text("Points", 700, 140, 16, grey, "right");
  } else {
    text("No-hit levels", 530, 140, 16, grey, "right");
    text("Total time", 700, 140, 16, grey, "right");
  }

  for (let i = 0; i < TOP_SCORES; i++) {
    const y = 172 + i * 34, row = rows[i];
    const you = row && samePlayer(row.name, playerName);
    if (you) {
      ctx.fillStyle = "rgba(224,175,14,0.22)";
      ctx.fillRect(84, y - 16, 632, 32);
    }
    const color = you ? COLORS.coin : row ? COLORS.text : "rgba(255,255,255,0.25)";
    text(`${i + 1}.`, 130, y, 21, color, "right");
    text(row ? row.name : "---", 150, y, 21, color, "left");
    if (!row) continue;
    if (og) {
      text(String(row.points), 700, y, 21, color, "right");
    } else {
      text(String(row.count), 530, y, 21, color, "right");
      text(formatTime(row.time), 700, y, 21, color, "right");
    }
  }

  text(og ? "Your best Endless Chaos score. Players on this device."
          : "Finish levels without touching enemies. Ties: fastest wins. Players on this device.",
       W / 2, 522, 15, grey);
  drawSmallButton(scoreBackButton(), "Back to menu", 20);
}

// The small button at the top: two bars while playing, a ▶ triangle while paused
function drawPauseButton() {
  const b = pauseButton();
  const hover = isOver(b);
  ctx.fillStyle = hover ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)";
  ctx.strokeStyle = hover ? COLORS.coin : "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 9);
  ctx.fill();
  ctx.stroke();

  const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
  ctx.fillStyle = hover ? COLORS.coin : COLORS.text;
  if (paused) {
    drawPlayTriangle(cx + 2, cy, 9);
  } else {
    ctx.fillRect(cx - 8, cy - 9, 5, 18);
    ctx.fillRect(cx + 3, cy - 9, 5, 18);
  }
}

function drawPlayTriangle(cx, cy, r) {
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.8, cy - r);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx - r * 0.8, cy + r);
  ctx.closePath();
  ctx.fill();
}

function drawPaused() {
  dim();
  text("PAUSED", W / 2, H / 2 - 70, 56, COLORS.player);

  const b = continueButton();
  const hover = isOver(b);
  ctx.fillStyle = hover ? "rgba(224,175,14,0.35)" : "rgba(224,175,14,0.18)";
  ctx.strokeStyle = COLORS.coin;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLORS.coin;
  drawPlayTriangle(b.x + 52, b.y + b.h / 2, 13);
  text("Continue", b.x + 140, b.y + b.h / 2, 28, COLORS.coin);

  text("P, Space or click to continue   ·   Esc: menu", W / 2, H / 2 + 95, 17, "rgba(255,255,255,0.7)");
}

function drawLevelChoice() {
  drawGrid();
  text("LEVELS", W / 2, 110, 52, COLORS.player);
  text(`You got to level ${savedLevel + 1} of ${LEVELS.length} last time.`, W / 2, 170, 22);
  for (const b of levelChoiceButtons()) drawButton(b);
  text("Press 1 or 2, or click one", W / 2, 450, 22, COLORS.coin);
  text("Esc: back to menu", W / 2, 485, 16, "rgba(255,255,255,0.6)");
  drawSoundHint();
}

function dim() {
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.fillRect(0, 0, W, H);
}

function drawGameOver() {
  dim();
  text("GAME OVER", W / 2, H / 2 - 70, 60, COLORS.enemy);
  text("What happened? I don't know.", W / 2, H / 2 - 15, 22);
  text(`Score: ${Math.floor(score)}    Best: ${best}`, W / 2, H / 2 + 30, 26, COLORS.coin);
  text("Press SPACE or click to play again", W / 2, H / 2 + 90, 22);
  text("Esc: back to menu", W / 2, H / 2 + 125, 16, "rgba(255,255,255,0.6)");
}

function drawLevelIntro() {
  dim();
  const L = level();
  text(`WORLD ${L.worldNumber}: ${L.world.name.toUpperCase()}`, W / 2, H / 2 - 150, 20, COLORS.gem);
  text(`Level ${levelIndex + 1} of ${LEVELS.length}`, W / 2, H / 2 - 118, 20, "rgba(255,255,255,0.7)");
  fitText(L.name, W / 2, H / 2 - 65, 52, COLORS.player);
  fitText(L.task, W / 2, H / 2 - 5, 26, COLORS.coin);
  const extras = [];
  if (L.timeLimit) extras.push(`Time limit: ${L.timeLimit}s`);
  extras.push(`Lives: ${L.lives || SETTINGS.startLives}`);
  extras.push(`Strength: ${strength}`);
  text(extras.join("     "), W / 2, H / 2 + 32, 18);
  if (L.hint) fitText(L.hint, W / 2, H / 2 + 72, 18, COLORS.gem);
  text("Press SPACE or click to start", W / 2, H / 2 + 125, 22);
  text("Esc: back to menu", W / 2, H / 2 + 158, 16, "rgba(255,255,255,0.6)");
}

function drawLevelDone() {
  dim();
  const next = LEVELS[levelIndex + 1];
  text("LEVEL COMPLETE!", W / 2, H / 2 - 70, 52, COLORS.friend);
  if (enemyHits === 0) text(`NO HITS in ${formatTime(levelTime)}! Added to the scoreboard`, W / 2, H / 2 - 122, 20, COLORS.coin);
  if (next.worldNumber !== level().worldNumber) {
    text(`New world: ${next.world.name}!`, W / 2, H / 2 - 10, 28, COLORS.gem);
  }
  text(`Next up: level ${levelIndex + 2}, ${next.name}`, W / 2, H / 2 + 30, 22);
  const newStrength = strengthFor(levelIndex + 1);
  if (newStrength > strengthFor(levelIndex)) {
    text(`STRENGTH UP! You start the next level with ${newStrength} strength`, W / 2, H / 2 + 68, 20, COLORS.strength);
  }
  text("Press SPACE or click to continue", W / 2, H / 2 + 115, 22, COLORS.coin);
}

function drawLevelFailed() {
  dim();
  text(failReason.toUpperCase(), W / 2, H / 2 - 60, 52, COLORS.enemy);
  fitText(`Level ${levelIndex + 1}: ${level().task}`, W / 2, H / 2 + 5, 22, COLORS.text);
  text("Press SPACE or click to try again", W / 2, H / 2 + 80, 22, COLORS.coin);
  text("Esc: back to menu", W / 2, H / 2 + 115, 16, "rgba(255,255,255,0.6)");
}

function drawWon() {
  dim();
  text(`YOU BEAT ALL ${LEVELS.length} LEVELS!`, W / 2, H / 2 - 60, 44, COLORS.coin);
  text("How did you do that? I don't know.", W / 2, H / 2 + 5, 24);
  text("Press SPACE or click for the menu", W / 2, H / 2 + 80, 22);
}

// ---------- Main loop ----------
showNamePage(); // the game opens on the code name page
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
