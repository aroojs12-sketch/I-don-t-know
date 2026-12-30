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

// ============ LANGUAGES — every word in the game, in 4 languages ============
// English for avatars, chaos events, worlds, levels, tasks, hints and rooms comes straight from
// the lists above, so change them there. Their translations are found by the English words:
// the level "First Steps" is "level.first_steps", and a task's numbers become {0} and {1}.
// If you add or rename something, add its line to es, ru and ar too (the tests tell you which
// are missing). Until then the English shows.
//   {name}      gets filled in
//   {n:coins}   gets filled in with the right word after the number ("1 coin", "5 coins")
const LANGUAGE_NAMES = { en: "English", ru: "Русский", ar: "العربية", es: "Español" };

const TEXTS = {
  en: {
    "title": "I Don't Know", "subtitle": "Random Chaos",
    "lang.title": "Language", "lang.auto": "Auto", "lang.back": "Back", "lang.hint": "Press 1 to 5, or click one",
    "name.question": "What's your code name?",
    "name.advice": "It goes on the scoreboard. Make one up, don't use your real name!",
    "name.label": "Your code name", "name.go": "Let's go!", "name.missing": "Type a code name first!",
    "name.ready": "Ready to play?", "name.playing_as": "Playing as {name}", "name.change": "{name} (change)", "name.default": "Player",
    "menu.choose": "Press 1, 2, 3 or 4, or click a mode",
    "menu.endless": "Endless Chaos", "menu.endless_sub": "The original: rules change every {n:seconds}",
    "menu.levels": "Levels", "menu.levels_continue": "Continue at level {level} of {total}, or start over",
    "menu.levels_sub": "{levels:levels} in {worlds} worlds, harder every level",
    "menu.world": "Player World", "menu.world_sub": "Like OG with {n} rooms. Same chaos for everyone",
    "menu.scores": "Scoreboard", "menu.scores_sub": "The top {n} players for each mode",
    "menu.move": "Move: arrow keys, WASD, mouse or trackpad", "menu.dodge": "Dodge red, grab yellow coins.",
    "menu.best": "Endless best: {n}", "menu.pick_avatar": "Pick your avatar", "menu.change_avatar": "{arrows} to change",
    "sound.on": "Sound on (M)", "sound.off": "Sound off (M)",
    "esc.back": "Esc: back to menu", "end.scores": "See scoreboard",
    "choice.title": "Levels", "choice.reached": "You got to level {level} of {total} last time.",
    "choice.continue": "Continue", "choice.continue_sub": "Pick up at level {level}: {name}",
    "choice.over": "Start over", "choice.over_sub": "Go back to level 1. Your saved progress is reset.",
    "choice.hint": "Press 1 or 2, or click one",
    "scores.title": "Scoreboard", "scores.og": "OG", "scores.levels": "Levels", "scores.player": "Player",
    "scores.points": "Points", "scores.no_hit": "No-hit levels", "scores.time": "Total time", "scores.back": "Back to menu",
    "scores.og_note": "Your best Endless Chaos score. Players on this device.",
    "scores.levels_note": "Finish levels without touching enemies. Ties: fastest wins. Players on this device.",
    "scores.og_note_iu": "Your best Endless Chaos score.",
    "scores.levels_note_iu": "Finish levels without touching enemies to get on this board.",
    "hud.score": "Score: {n}", "hud.chaos_in": "Chaos in {n}", "hud.chaos_next": "Chaos in {n}: {event}",
    "hud.level": "Level {n}: {name}", "hud.time_left": "Time left: {n}s", "hud.world": "World {n}: {name}   ·   Esc: menu",
    "hud.gems": "Gems: {got} / {goal}", "hud.portal_open": "Portal open! Go!", "hud.coins": "Coins: {got} / {goal}",
    "hud.hugs": "Hugs: {got} / {goal}", "hud.survive": "Survive: {n}s", "hud.points": "Points: {got} / {goal}",
    "hud.strength": "Strength", "hud.shield_on": "Shield on", "hud.shield_off": "Shield off: need {n}",
    "hud.portal": "Portal", "hud.portal_locked": "Get all the gems first",
    "hud.confuse": "Confuse arrows (C)", "hud.recharging": "Recharging...", "hud.need_arrows": "Need 2 arrows to confuse!",
    "hud.snap": "Snap!", "hud.snap_ready": "Space or click: SNAP!", "hud.snap_wait": "Claws reloading...",
    "world.others": "{n:others} here", "world.offline": "Other players: not online yet",
    "pause.title": "Paused", "pause.continue": "Continue", "pause.hint": "P, Space or click to continue   ·   Esc: menu",
    "over.title": "Game over", "over.joke": "What happened? I don't know.", "over.score": "Score: {score}    Best: {best}",
    "over.again": "Press SPACE or click to play again",
    "intro.world": "World {n}: {name}", "intro.level": "Level {n} of {total}", "intro.time": "Time limit: {n}s",
    "intro.lives": "Lives: {n}", "intro.strength": "Strength: {n}", "intro.start": "Press SPACE or click to start",
    "done.title": "Level complete!", "done.no_hits": "NO HITS in {time}! Added to the scoreboard",
    "done.new_world": "New world: {name}!", "done.next": "Next up: level {n}, {name}",
    "done.stronger": "STRENGTH UP! You start the next level with {n} strength", "done.continue": "Press SPACE or click to continue",
    "fail.time": "Out of time!", "fail.lives": "Out of lives!", "fail.level": "Level {n}: {task}",
    "fail.again": "Press SPACE or click to try again",
    "won.title": "You beat all {n:levels}!", "won.joke": "How did you do that? I don't know.", "won.menu": "Press SPACE or click for the menu",
    "chaos.normal_for_now": "Normal... for now",
    "unit.seconds": { one: "second", other: "seconds" }, "unit.levels": { one: "level", other: "levels" },
    "unit.gems": { one: "gem", other: "gems" }, "unit.coins": { one: "coin", other: "coins" },
    "unit.points": { one: "point", other: "points" }, "unit.friends": { one: "green friend", other: "green friends" },
    "unit.others": { one: "other player", other: "other players" },
  },

  es: {
    "title": "No lo sé", "subtitle": "Caos aleatorio",
    "lang.title": "Idioma", "lang.auto": "Automático", "lang.back": "Volver", "lang.hint": "Pulsa del 1 al 5 o haz clic en uno",
    "name.question": "¿Cuál es tu nombre en clave?",
    "name.advice": "Aparecerá en la clasificación. ¡Inventa uno, no uses tu nombre real!",
    "name.label": "Tu nombre en clave", "name.go": "¡Vamos allá!", "name.missing": "¡Primero escribe un nombre en clave!",
    "name.ready": "¿Jugamos?", "name.playing_as": "Juegas como {name}", "name.change": "{name} (cambiar)", "name.default": "Jugador",
    "menu.choose": "Pulsa 1, 2, 3 o 4, o haz clic en un modo",
    "menu.endless": "Caos sin fin", "menu.endless_sub": "El original: las reglas cambian cada {n:seconds}",
    "menu.levels": "Niveles", "menu.levels_continue": "Sigue en el nivel {level} de {total} o empieza de nuevo",
    "menu.levels_sub": "{levels:levels} en {worlds} mundos, cada vez más difíciles",
    "menu.world": "Mundo de jugadores", "menu.world_sub": "Como OG, con {n} salas. El mismo caos para todos",
    "menu.scores": "Clasificación", "menu.scores_sub": "Los {n} mejores jugadores de cada modo",
    "menu.move": "Muévete: flechas, WASD, ratón o panel táctil", "menu.dodge": "Esquiva lo rojo y atrapa las monedas amarillas.",
    "menu.best": "Récord en Caos sin fin: {n}", "menu.pick_avatar": "Elige tu avatar", "menu.change_avatar": "{arrows} para cambiar",
    "sound.on": "Sonido activado (M)", "sound.off": "Sonido apagado (M)",
    "esc.back": "Esc: volver al menú", "end.scores": "Ver clasificación",
    "choice.title": "Niveles", "choice.reached": "La última vez llegaste al nivel {level} de {total}.",
    "choice.continue": "Continuar", "choice.continue_sub": "Sigue en el nivel {level}: {name}",
    "choice.over": "Empezar de nuevo", "choice.over_sub": "Vuelve al nivel 1. Se borra tu progreso guardado.",
    "choice.hint": "Pulsa 1 o 2, o haz clic en uno",
    "scores.title": "Clasificación", "scores.og": "OG", "scores.levels": "Niveles", "scores.player": "Jugador",
    "scores.points": "Puntos", "scores.no_hit": "Niveles sin golpes", "scores.time": "Tiempo total", "scores.back": "Volver al menú",
    "scores.og_note": "Tu mejor puntuación en Caos sin fin. Jugadores de este dispositivo.",
    "scores.levels_note": "Termina niveles sin tocar enemigos. En caso de empate, gana el más rápido. Jugadores de este dispositivo.",
    "scores.og_note_iu": "Tu mejor puntuación en Caos sin fin.",
    "scores.levels_note_iu": "Termina niveles sin tocar enemigos para aparecer aquí.",
    "hud.score": "Puntos: {n}", "hud.chaos_in": "Caos en {n}", "hud.chaos_next": "Caos en {n}: {event}",
    "hud.level": "Nivel {n}: {name}", "hud.time_left": "Tiempo: {n} s", "hud.world": "Mundo {n}: {name}   ·   Esc: menú",
    "hud.gems": "Gemas: {got} / {goal}", "hud.portal_open": "¡Portal abierto! ¡Corre!", "hud.coins": "Monedas: {got} / {goal}",
    "hud.hugs": "Abrazos: {got} / {goal}", "hud.survive": "Resiste: {n} s", "hud.points": "Puntos: {got} / {goal}",
    "hud.strength": "Fuerza", "hud.shield_on": "Escudo activado", "hud.shield_off": "Sin escudo: necesitas {n}",
    "hud.portal": "Portal", "hud.portal_locked": "Primero consigue todas las gemas",
    "hud.confuse": "Confundir flechas (C)", "hud.recharging": "Recargando...", "hud.need_arrows": "¡Hacen falta 2 flechas para confundirlas!",
    "hud.snap": "¡Clac!", "hud.snap_ready": "Espacio o clic: ¡CLAC!", "hud.snap_wait": "Recargando pinzas...",
    "world.others": "{n:others} aquí", "world.offline": "Otros jugadores: aún sin conexión",
    "pause.title": "En pausa", "pause.continue": "Continuar", "pause.hint": "P, Espacio o clic para continuar   ·   Esc: menú",
    "over.title": "Fin del juego", "over.joke": "¿Qué ha pasado? No lo sé.", "over.score": "Puntos: {score}    Récord: {best}",
    "over.again": "Pulsa ESPACIO o haz clic para jugar otra vez",
    "intro.world": "Mundo {n}: {name}", "intro.level": "Nivel {n} de {total}", "intro.time": "Tiempo límite: {n} s",
    "intro.lives": "Vidas: {n}", "intro.strength": "Fuerza: {n}", "intro.start": "Pulsa ESPACIO o haz clic para empezar",
    "done.title": "¡Nivel completado!", "done.no_hits": "¡SIN GOLPES en {time}! Añadido a la clasificación",
    "done.new_world": "Nuevo mundo: {name}", "done.next": "A continuación: nivel {n}, {name}",
    "done.stronger": "¡MÁS FUERZA! Empiezas el siguiente nivel con {n} de fuerza", "done.continue": "Pulsa ESPACIO o haz clic para continuar",
    "fail.time": "¡Se acabó el tiempo!", "fail.lives": "¡Sin vidas!", "fail.level": "Nivel {n}: {task}",
    "fail.again": "Pulsa ESPACIO o haz clic para intentarlo otra vez",
    "won.title": "¡Superaste los {n:levels}!", "won.joke": "¿Cómo lo hiciste? No lo sé.", "won.menu": "Pulsa ESPACIO o haz clic para ir al menú",
    "unit.seconds": { one: "segundo", other: "segundos" }, "unit.levels": { one: "nivel", other: "niveles" },
    "unit.gems": { one: "gema", other: "gemas" }, "unit.coins": { one: "moneda", other: "monedas" },
    "unit.points": { one: "punto", other: "puntos" }, "unit.friends": { one: "amigo verde", other: "amigos verdes" },
    "unit.others": { one: "jugador más", other: "jugadores más" },

    "page.land_animals": "Animales de tierra", "page.sea_creatures": "Animales marinos",
    "avatar.square": "Cuadrado", "avatar.cat": "Gato", "avatar.dog": "Perro", "avatar.frog": "Rana", "avatar.bunny": "Conejito",
    "avatar.fox": "Zorro", "avatar.panda": "Panda", "avatar.penguin": "Pingüino", "avatar.turtle": "Tortuga", "avatar.monkey": "Mono",
    "avatar.fish": "Pez", "avatar.tropical_fish": "Pez tropical", "avatar.pufferfish": "Pez globo", "avatar.octopus": "Pulpo",
    "avatar.squid": "Calamar", "avatar.crab": "Cangrejo", "avatar.lobster": "Langosta", "avatar.whale": "Ballena",
    "avatar.dolphin": "Delfín", "avatar.shark": "Tiburón",

    "chaos.normal_for_now": "Normal... por ahora", "chaos.controls_flipped": "¡Controles al revés!",
    "chaos.gravity_down": "¡Gravedad hacia abajo!", "chaos.gravity_up": "¡Gravedad hacia arriba!",
    "chaos.enemies_are_friends": "¡Los enemigos son amigos!", "chaos.enemies_speed_up": "¡Enemigos más rápidos!",
    "chaos.tiny_you": "¡Tamaño mini!", "chaos.giant_you": "¡Tamaño gigante!", "chaos.ice_floor": "¡Suelo de hielo!",
    "chaos.lights_out": "¡Luces apagadas!", "chaos.upside_down_world": "¡Mundo al revés!", "chaos.coin_rain": "¡Lluvia de monedas!",
    "chaos.slow_motion": "¡Cámara lenta!", "chaos.turbo_mode": "¡Modo turbo!", "chaos.enemy_party": "¡Fiesta de enemigos!",

    "world.coin_meadow": "Pradera de Monedas", "world.block_factory": "Fábrica de Bloques", "world.hunting_grounds": "Tierra de Cazadores",
    "world.laser_lab": "Laboratorio Láser", "world.frozen_dark": "Oscuridad Helada", "world.chaos_core": "Núcleo del Caos",

    "level.first_steps": "Primeros pasos", "level.coin_picker": "Buscamonedas", "level.hang_in_there": "¡Aguanta!",
    "level.gem_hunt": "Caza de gemas", "level.meadow_rush": "Carrera en la pradera", "level.boxed_in": "Entre bloques",
    "level.zigzag": "En zigzag", "level.pillars": "Columnas", "level.slippery_rooms": "Salas resbaladizas",
    "level.factory_floor": "La planta de la fábrica", "level.being_followed": "Te están siguiendo", "level.hide_and_seek": "El escondite",
    "level.pack_hunt": "Caza en manada", "level.friend_or_foe": "¿Amigo o enemigo?", "level.alpha_hunt": "La caza del líder",
    "level.blinking_beams": "Rayos parpadeantes", "level.spinner": "El rayo giratorio", "level.double_spin": "Doble giro",
    "level.laser_grid": "Red de láseres", "level.lab_meltdown": "Laboratorio en apuros", "level.thin_ice": "Hielo fino",
    "level.night_walk": "Paseo nocturno", "level.black_ice": "Hielo negro", "level.upside_downstairs": "Patas arriba",
    "level.mirror_maze": "Laberinto de espejos", "level.core_breach": "Brecha en el núcleo", "level.laser_storm": "Tormenta láser",
    "level.tiny_terror": "Pequeño terror", "level.everything_everywhere": "Todo en todas partes", "level.i_dont_know": "No lo sé",

    "task.grab_gems_then_step_into_the_portal": "Consigue {0:gems} y entra en el portal",
    "task.grab_gems_then_reach_the_portal": "Consigue {0:gems} y llega al portal",
    "task.collect_coins": "Recoge {0:coins}", "task.survive_for_seconds": "Resiste {0:seconds}",
    "task.grab_gems_and_escape_in_seconds": "Consigue {0:gems} y escapa en {1:seconds}",
    "task.collect_coins_in_seconds": "Recoge {0:coins} en {1:seconds}",
    "task.collect_coins_on_ice_in_seconds": "Recoge {0:coins} sobre hielo en {1:seconds}",
    "task.hug_green_friends_in_seconds": "Abraza a {0:friends} en {1:seconds}",
    "task.collect_coins_in_the_dark_in_seconds": "Recoge {0:coins} a oscuras en {1:seconds}",
    "task.survive_seconds_in_the_dark_on_ice": "Resiste {0:seconds} a oscuras y sobre hielo",
    "task.grab_gems_upside_down_in_seconds": "Consigue {0:gems} con el mundo al revés en {1:seconds}",
    "task.grab_gems_with_flipped_controls_in_seconds": "Consigue {0:gems} con los controles al revés en {1:seconds}",
    "task.score_points_while_the_rules_keep_changing": "Consigue {0:points} mientras cambian las reglas",
    "task.score_points_somehow": "Consigue {0:points}. Como sea.",

    "hint.first_steps": "Las gemas abren el portal verde. ¡Consíguelas todas y salta dentro!",
    "hint.boxed_in": "Novedad: ¡paredes! Nadie puede atravesarlas. Los enemigos rebotan.",
    "hint.being_followed": "Novedad: ¡te persiguen flechas moradas! Pulsa C (o el botón) para que dos choquen entre sí.",
    "hint.hide_and_seek": "Los cazadores se atascan en las paredes. ¡Aprovéchalo!",
    "hint.friend_or_foe": "Los verdes son amigos. ¡Los cazadores morados siguen haciendo daño!",
    "hint.blinking_beams": "Novedad: ¡láseres! Parpadean para avisar y luego se encienden. ¡No te quedes en la línea!",
    "hint.spinner": "Novedad: rayos giratorios. Nunca se apagan.",
    "hint.mirror_maze": "Todo lo que pulses irá al revés. ¡Buena suerte!",
    "hint.core_breach": "A partir de aquí, las reglas cambian cada {0:seconds}.",
    "hint.i_dont_know": "El último nivel. Todo a la vez.",

    "room.ice_cave": "Cueva de Hielo", "room.sky_deck": "Mirador del Cielo", "room.moon_garden": "Jardín Lunar", "room.jungle": "Jungla",
    "room.the_plaza": "La Plaza", "room.lava_room": "Sala de Lava", "room.candy_land": "Tierra de Dulces", "room.factory": "Fábrica",
    "room.deep_sea": "Mar Profundo",
  },

  ru: {
    "title": "Я не знаю", "subtitle": "Случайный хаос",
    "lang.title": "Язык", "lang.auto": "Авто", "lang.back": "Назад", "lang.hint": "Нажми от 1 до 5 или выбери мышкой",
    "name.question": "Какое у тебя кодовое имя?",
    "name.advice": "Оно попадёт в таблицу рекордов. Придумай его, не пиши настоящее имя!",
    "name.label": "Твоё кодовое имя", "name.go": "Ну, поехали!", "name.missing": "Сначала введи кодовое имя!",
    "name.ready": "Начнём игру?", "name.playing_as": "Ты играешь как {name}", "name.change": "{name} (сменить)", "name.default": "Игрок",
    "menu.choose": "Нажми 1, 2, 3 или 4 или выбери режим",
    "menu.endless": "Бесконечный хаос", "menu.endless_sub": "Оригинал: правила меняются каждые {n:seconds}",
    "menu.levels": "Уровни", "menu.levels_continue": "Продолжи с уровня {level} из {total} или начни заново",
    "menu.levels_sub": "{levels:levels} в {worlds} мирах, и каждый сложнее",
    "menu.world": "Мир игроков", "menu.world_sub": "Как OG, но комнат {n}. Хаос общий для всех",
    "menu.scores": "Таблица рекордов", "menu.scores_sub": "Лучшие игроки в каждом режиме: топ-{n}",
    "menu.move": "Движение: стрелки, WASD, мышь или тачпад", "menu.dodge": "Уворачивайся от красных, собирай жёлтые монеты.",
    "menu.best": "Рекорд в бесконечном хаосе: {n}", "menu.pick_avatar": "Выбери аватар", "menu.change_avatar": "{arrows} сменить",
    "sound.on": "Звук включён (M)", "sound.off": "Звук выключен (M)",
    "esc.back": "Esc: назад в меню", "end.scores": "Таблица рекордов",
    "choice.title": "Уровни", "choice.reached": "В прошлый раз игра остановилась на уровне {level} из {total}.",
    "choice.continue": "Продолжить", "choice.continue_sub": "Продолжи с уровня {level}: {name}",
    "choice.over": "Начать заново", "choice.over_sub": "Вернуться на уровень 1. Прогресс сбросится.",
    "choice.hint": "Нажми 1 или 2 или выбери мышкой",
    "scores.title": "Таблица рекордов", "scores.og": "OG", "scores.levels": "Уровни", "scores.player": "Игрок",
    "scores.points": "Очки", "scores.no_hit": "Уровни без ударов", "scores.time": "Общее время", "scores.back": "Назад в меню",
    "scores.og_note": "Лучший результат в бесконечном хаосе. Игроки на этом устройстве.",
    "scores.levels_note": "Проходи уровни, не касаясь врагов. При равенстве побеждает самый быстрый. Игроки на этом устройстве.",
    "scores.og_note_iu": "Твой лучший результат в бесконечном хаосе.",
    "scores.levels_note_iu": "Проходи уровни, не касаясь врагов, чтобы попасть сюда.",
    "hud.score": "Очки: {n}", "hud.chaos_in": "Хаос через {n}", "hud.chaos_next": "Хаос через {n}: {event}",
    "hud.level": "Уровень {n}: {name}", "hud.time_left": "Осталось: {n} с", "hud.world": "Мир {n}: {name}   ·   Esc: меню",
    "hud.gems": "Кристаллы: {got} / {goal}", "hud.portal_open": "Портал открыт! Беги!", "hud.coins": "Монеты: {got} / {goal}",
    "hud.hugs": "Объятия: {got} / {goal}", "hud.survive": "Продержись: {n} с", "hud.points": "Очки: {got} / {goal}",
    "hud.strength": "Сила", "hud.shield_on": "Щит включён", "hud.shield_off": "Щита нет: нужно {n}",
    "hud.portal": "Портал", "hud.portal_locked": "Сначала собери все кристаллы",
    "hud.confuse": "Запутать стрелки (C)", "hud.recharging": "Перезарядка...", "hud.need_arrows": "Чтобы запутать, нужны 2 стрелки!",
    "hud.snap": "Щёлк!", "hud.snap_ready": "Пробел или клик: ЩЁЛК!", "hud.snap_wait": "Клешни заряжаются...",
    "world.others": "Здесь {n:others}", "world.offline": "Другие игроки: пока не в сети",
    "pause.title": "Пауза", "pause.continue": "Продолжить", "pause.hint": "P, пробел или клик: продолжить   ·   Esc: меню",
    "over.title": "Игра окончена", "over.joke": "Что случилось? Я не знаю.", "over.score": "Очки: {score}    Рекорд: {best}",
    "over.again": "Нажми ПРОБЕЛ или кликни, чтобы сыграть ещё",
    "intro.world": "Мир {n}: {name}", "intro.level": "Уровень {n} из {total}", "intro.time": "Время: {n} с",
    "intro.lives": "Жизни: {n}", "intro.strength": "Сила: {n}", "intro.start": "Нажми ПРОБЕЛ или кликни, чтобы начать",
    "done.title": "Уровень пройден!", "done.no_hits": "БЕЗ УДАРОВ за {time}! Добавлено в таблицу рекордов",
    "done.new_world": "Новый мир: {name}!", "done.next": "Дальше: уровень {n}, «{name}»",
    "done.stronger": "СИЛА РАСТЁТ! На следующем уровне начальная сила: {n}", "done.continue": "Нажми ПРОБЕЛ или кликни, чтобы продолжить",
    "fail.time": "Время вышло!", "fail.lives": "Жизни кончились!", "fail.level": "Уровень {n}: {task}",
    "fail.again": "Нажми ПРОБЕЛ или кликни, чтобы попробовать снова",
    "won.title": "Пройдено {n:levels}! Это всё!", "won.joke": "Как у тебя получилось? Я не знаю.", "won.menu": "Нажми ПРОБЕЛ или кликни, чтобы выйти в меню",
    "unit.seconds": { one: "секунду", few: "секунды", many: "секунд", other: "секунды" },
    "unit.levels": { one: "уровень", few: "уровня", many: "уровней", other: "уровня" },
    "unit.gems": { one: "кристалл", few: "кристалла", many: "кристаллов", other: "кристалла" },
    "unit.coins": { one: "монету", few: "монеты", many: "монет", other: "монеты" },
    "unit.points": { one: "очко", few: "очка", many: "очков", other: "очка" },
    "unit.friends": { one: "зелёного друга", few: "зелёных друзей", many: "зелёных друзей", other: "зелёных друзей" },
    "unit.others": { one: "другой игрок", few: "других игрока", many: "других игроков", other: "других игрока" },

    "page.land_animals": "Наземные", "page.sea_creatures": "Морские",
    "avatar.square": "Квадрат", "avatar.cat": "Кот", "avatar.dog": "Собака", "avatar.frog": "Лягушка", "avatar.bunny": "Зайчик",
    "avatar.fox": "Лиса", "avatar.panda": "Панда", "avatar.penguin": "Пингвин", "avatar.turtle": "Черепаха", "avatar.monkey": "Обезьянка",
    "avatar.fish": "Рыба", "avatar.tropical_fish": "Тропическая рыбка", "avatar.pufferfish": "Рыба-ёж", "avatar.octopus": "Осьминог",
    "avatar.squid": "Кальмар", "avatar.crab": "Краб", "avatar.lobster": "Омар", "avatar.whale": "Кит",
    "avatar.dolphin": "Дельфин", "avatar.shark": "Акула",

    "chaos.normal_for_now": "Всё нормально... пока", "chaos.controls_flipped": "Управление наоборот!",
    "chaos.gravity_down": "Тянет вниз!", "chaos.gravity_up": "Тянет вверх!",
    "chaos.enemies_are_friends": "Враги стали друзьями!", "chaos.enemies_speed_up": "Враги ускорились!",
    "chaos.tiny_you": "Ты — кроха!", "chaos.giant_you": "Ты — великан!", "chaos.ice_floor": "Ледяной пол!",
    "chaos.lights_out": "Свет погас!", "chaos.upside_down_world": "Мир вверх ногами!", "chaos.coin_rain": "Дождь из монет!",
    "chaos.slow_motion": "Замедление!", "chaos.turbo_mode": "Турборежим!", "chaos.enemy_party": "Вечеринка врагов!",

    "world.coin_meadow": "Монетный луг", "world.block_factory": "Фабрика блоков", "world.hunting_grounds": "Земли охотников",
    "world.laser_lab": "Лазерная лаборатория", "world.frozen_dark": "Ледяная тьма", "world.chaos_core": "Ядро хаоса",

    "level.first_steps": "Первые шаги", "level.coin_picker": "Собиратель монет", "level.hang_in_there": "Держись!",
    "level.gem_hunt": "Охота за кристаллами", "level.meadow_rush": "Гонка по лугу", "level.boxed_in": "Среди блоков",
    "level.zigzag": "Зигзаг", "level.pillars": "Колонны", "level.slippery_rooms": "Скользкие комнаты",
    "level.factory_floor": "Цех фабрики", "level.being_followed": "За тобой погоня", "level.hide_and_seek": "Прятки",
    "level.pack_hunt": "Охота стаей", "level.friend_or_foe": "Друг или враг", "level.alpha_hunt": "Охота вожака",
    "level.blinking_beams": "Мигающие лучи", "level.spinner": "Вертушка", "level.double_spin": "Двойное вращение",
    "level.laser_grid": "Лазерная сетка", "level.lab_meltdown": "Переполох в лаборатории", "level.thin_ice": "Тонкий лёд",
    "level.night_walk": "Ночная прогулка", "level.black_ice": "Чёрный лёд", "level.upside_downstairs": "Вверх тормашками",
    "level.mirror_maze": "Зеркальный лабиринт", "level.core_breach": "Прорыв ядра", "level.laser_storm": "Лазерная буря",
    "level.tiny_terror": "Крошечный ужас", "level.everything_everywhere": "Всё и везде", "level.i_dont_know": "Я не знаю",

    "task.grab_gems_then_step_into_the_portal": "Собери {0:gems} и войди в портал",
    "task.grab_gems_then_reach_the_portal": "Собери {0:gems} и доберись до портала",
    "task.collect_coins": "Собери {0:coins}", "task.survive_for_seconds": "Продержись {0:seconds}",
    "task.grab_gems_and_escape_in_seconds": "Собери {0:gems} и выберись за {1:seconds}",
    "task.collect_coins_in_seconds": "Собери {0:coins} за {1:seconds}",
    "task.collect_coins_on_ice_in_seconds": "Собери на льду {0:coins} за {1:seconds}",
    "task.hug_green_friends_in_seconds": "Обними {0:friends} за {1:seconds}",
    "task.collect_coins_in_the_dark_in_seconds": "Собери в темноте {0:coins} за {1:seconds}",
    "task.survive_seconds_in_the_dark_on_ice": "Продержись {0:seconds} в темноте на льду",
    "task.grab_gems_upside_down_in_seconds": "Собери вверх ногами {0:gems} за {1:seconds}",
    "task.grab_gems_with_flipped_controls_in_seconds": "Собери {0:gems} с управлением наоборот за {1:seconds}",
    "task.score_points_while_the_rules_keep_changing": "Набери {0:points}, пока правила меняются",
    "task.score_points_somehow": "Набери {0:points}. Как-нибудь.",

    "hint.first_steps": "Кристаллы открывают зелёный портал. Собери все и прыгай в него!",
    "hint.boxed_in": "Новое: стены! Сквозь них никто не пройдёт. Враги от них отскакивают.",
    "hint.being_followed": "Новое: за тобой гонятся фиолетовые стрелки! Нажми C (или кнопку), чтобы две столкнулись.",
    "hint.hide_and_seek": "Охотники застревают в стенах. Пользуйся этим!",
    "hint.friend_or_foe": "Зелёные — друзья. Фиолетовые охотники всё ещё опасны!",
    "hint.blinking_beams": "Новое: лазеры! Сначала они мигают, потом включаются. Не стой на линии!",
    "hint.spinner": "Новое: вращающиеся лучи. Они никогда не выключаются.",
    "hint.mirror_maze": "Всё, что ты нажмёшь, сработает наоборот. Удачи!",
    "hint.core_breach": "Отсюда правила меняются каждые {0:seconds}.",
    "hint.i_dont_know": "Последний уровень. Всё сразу.",

    "room.ice_cave": "Ледяная пещера", "room.sky_deck": "Небесная палуба", "room.moon_garden": "Лунный сад", "room.jungle": "Джунгли",
    "room.the_plaza": "Площадь", "room.lava_room": "Комната с лавой", "room.candy_land": "Страна сладостей", "room.factory": "Фабрика",
    "room.deep_sea": "Морские глубины",
  },

  ar: {
    "title": "لا أعرف", "subtitle": "فوضى عشوائية",
    "lang.title": "اللغة", "lang.auto": "تلقائي", "lang.back": "رجوع", "lang.hint": "اضغط من 1 إلى 5 أو انقر على لغة",
    "name.question": "ما اسمك السري؟",
    "name.advice": "سيظهر في لوحة النتائج. اخترع اسمًا ولا تستخدم اسمك الحقيقي!",
    "name.label": "اسمك السري", "name.go": "هيا بنا!", "name.missing": "اكتب اسمًا سريًا أولًا!",
    "name.ready": "هل نبدأ اللعب؟", "name.playing_as": "تلعب باسم {name}", "name.change": "{name} (تغيير)", "name.default": "لاعب",
    "menu.choose": "اضغط 1 أو 2 أو 3 أو 4 أو انقر على طور",
    "menu.endless": "فوضى بلا نهاية", "menu.endless_sub": "اللعبة الأصلية: تتغير القواعد كل {n:seconds}",
    "menu.levels": "المراحل", "menu.levels_continue": "تابع من المرحلة {level} من {total} أو ابدأ من جديد",
    "menu.levels_sub": "{levels:levels} في {worlds} عوالم، وكل مرحلة أصعب",
    "menu.world": "عالم اللاعبين", "menu.world_sub": "مثل OG مع {n} غرف. الفوضى نفسها للجميع",
    "menu.scores": "لوحة النتائج", "menu.scores_sub": "أفضل {n} لاعبين في كل طور",
    "menu.move": "تحرّك: الأسهم أو WASD أو الفأرة أو لوحة اللمس", "menu.dodge": "تجنّب الأحمر واجمع العملات الصفراء.",
    "menu.best": "أفضل نتيجة في الفوضى: {n}", "menu.pick_avatar": "اختر شخصيتك", "menu.change_avatar": "{arrows} للتغيير",
    "sound.on": "الصوت يعمل (M)", "sound.off": "الصوت مغلق (M)",
    "esc.back": "Esc: العودة إلى القائمة", "end.scores": "عرض النتائج",
    "choice.title": "المراحل", "choice.reached": "وصلت في المرة الماضية إلى المرحلة {level} من {total}.",
    "choice.continue": "متابعة", "choice.continue_sub": "أكمل من المرحلة {level}: {name}",
    "choice.over": "البدء من جديد", "choice.over_sub": "العودة إلى المرحلة 1. سيُمحى تقدمك المحفوظ.",
    "choice.hint": "اضغط 1 أو 2 أو انقر على أحدهما",
    "scores.title": "لوحة النتائج", "scores.og": "OG", "scores.levels": "المراحل", "scores.player": "اللاعب",
    "scores.points": "النقاط", "scores.no_hit": "مراحل بلا إصابة", "scores.time": "الوقت الكلي", "scores.back": "العودة إلى القائمة",
    "scores.og_note": "أفضل نتيجة لك في فوضى بلا نهاية. اللاعبون على هذا الجهاز.",
    "scores.levels_note": "أنهِ المراحل دون لمس الأعداء. عند التعادل يفوز الأسرع. اللاعبون على هذا الجهاز.",
    "scores.og_note_iu": "أفضل نتيجة لك في فوضى بلا نهاية.",
    "scores.levels_note_iu": "أنهِ المراحل دون لمس الأعداء لتظهر هنا.",
    "hud.score": "النقاط: {n}", "hud.chaos_in": "الفوضى بعد {n}", "hud.chaos_next": "الفوضى بعد {n}: {event}",
    "hud.level": "المرحلة {n}: {name}", "hud.time_left": "الوقت المتبقي: {n} ث", "hud.world": "العالم {n}: {name}   ·   Esc: القائمة",
    "hud.gems": "الجواهر: {got} من {goal}", "hud.portal_open": "انفتحت البوابة! أسرع!", "hud.coins": "العملات: {got} من {goal}",
    "hud.hugs": "الأحضان: {got} من {goal}", "hud.survive": "اصمد: {n} ث", "hud.points": "النقاط: {got} من {goal}",
    "hud.strength": "القوة", "hud.shield_on": "الدرع يعمل", "hud.shield_off": "لا درع: تحتاج إلى {n}",
    "hud.portal": "البوابة", "hud.portal_locked": "اجمع كل الجواهر أولًا",
    "hud.confuse": "حيّر الأسهم (C)", "hud.recharging": "جارٍ الشحن...", "hud.need_arrows": "تحتاج إلى سهمين لتحييرهما!",
    "hud.snap": "طق!", "hud.snap_ready": "مسافة أو نقرة: طق!", "hud.snap_wait": "المخالب تستعد...",
    "world.others": "هنا {n:others}", "world.offline": "اللاعبون الآخرون: غير متصلين بعد",
    "pause.title": "توقف مؤقت", "pause.continue": "متابعة", "pause.hint": "P أو المسافة أو نقرة للمتابعة   ·   Esc: القائمة",
    "over.title": "انتهت اللعبة", "over.joke": "ماذا حدث؟ لا أعرف.", "over.score": "النقاط: {score}    الأفضل: {best}",
    "over.again": "اضغط المسافة أو انقر للعب مرة أخرى",
    "intro.world": "العالم {n}: {name}", "intro.level": "المرحلة {n} من {total}", "intro.time": "الوقت: {n} ث",
    "intro.lives": "الأرواح: {n}", "intro.strength": "القوة: {n}", "intro.start": "اضغط المسافة أو انقر للبدء",
    "done.title": "اكتملت المرحلة!", "done.no_hits": "بلا أي إصابة في {time}! أُضيفت إلى لوحة النتائج",
    "done.new_world": "عالم جديد: {name}!", "done.next": "التالي: المرحلة {n}، {name}",
    "done.stronger": "زادت قوتك! تبدأ المرحلة التالية بقوة {n}", "done.continue": "اضغط المسافة أو انقر للمتابعة",
    "fail.time": "انتهى الوقت!", "fail.lives": "نفدت الأرواح!", "fail.level": "المرحلة {n}: {task}",
    "fail.again": "اضغط المسافة أو انقر للمحاولة مجددًا",
    "won.title": "أنهيت {n:levels} كاملة!", "won.joke": "كيف فعلت ذلك؟ لا أعرف.", "won.menu": "اضغط المسافة أو انقر للعودة إلى القائمة",
    "unit.seconds": { zero: "ثانية", one: "ثانية", two: "ثانيتين", few: "ثوانٍ", many: "ثانية", other: "ثانية" },
    "unit.levels": { zero: "مرحلة", one: "مرحلة", two: "مرحلتين", few: "مراحل", many: "مرحلة", other: "مرحلة" },
    "unit.gems": { zero: "جوهرة", one: "جوهرة", two: "جوهرتين", few: "جواهر", many: "جوهرة", other: "جوهرة" },
    "unit.coins": { zero: "عملة", one: "عملة", two: "عملتين", few: "عملات", many: "عملة", other: "عملة" },
    "unit.points": { zero: "نقطة", one: "نقطة", two: "نقطتين", few: "نقاط", many: "نقطة", other: "نقطة" },
    "unit.friends": { zero: "صديق أخضر", one: "صديق أخضر", two: "صديقين أخضرين", few: "أصدقاء خضر", many: "صديقًا أخضر", other: "صديق أخضر" },
    "unit.others": { zero: "لاعب آخر", one: "لاعب آخر", two: "لاعبان آخران", few: "لاعبين آخرين", many: "لاعبًا آخر", other: "لاعب آخر" },

    "page.land_animals": "حيوانات البر", "page.sea_creatures": "كائنات البحر",
    "avatar.square": "مربع", "avatar.cat": "قطة", "avatar.dog": "كلب", "avatar.frog": "ضفدع", "avatar.bunny": "أرنب",
    "avatar.fox": "ثعلب", "avatar.panda": "باندا", "avatar.penguin": "بطريق", "avatar.turtle": "سلحفاة", "avatar.monkey": "قرد",
    "avatar.fish": "سمكة", "avatar.tropical_fish": "سمكة استوائية", "avatar.pufferfish": "سمكة منتفخة", "avatar.octopus": "أخطبوط",
    "avatar.squid": "حبار", "avatar.crab": "سلطعون", "avatar.lobster": "كركند", "avatar.whale": "حوت",
    "avatar.dolphin": "دلفين", "avatar.shark": "قرش",

    "chaos.normal_for_now": "كل شيء عادي... الآن", "chaos.controls_flipped": "التحكم معكوس!",
    "chaos.gravity_down": "الجاذبية إلى الأسفل!", "chaos.gravity_up": "الجاذبية إلى الأعلى!",
    "chaos.enemies_are_friends": "الأعداء صاروا أصدقاء!", "chaos.enemies_speed_up": "الأعداء أسرع!",
    "chaos.tiny_you": "أصبحت صغيرًا جدًا!", "chaos.giant_you": "أصبحت عملاقًا!", "chaos.ice_floor": "أرض جليدية!",
    "chaos.lights_out": "انطفأت الأنوار!", "chaos.upside_down_world": "العالم مقلوب!", "chaos.coin_rain": "مطر من العملات!",
    "chaos.slow_motion": "حركة بطيئة!", "chaos.turbo_mode": "سرعة فائقة!", "chaos.enemy_party": "حفلة الأعداء!",

    "world.coin_meadow": "مرج العملات", "world.block_factory": "مصنع المكعبات", "world.hunting_grounds": "أرض الصيادين",
    "world.laser_lab": "مختبر الليزر", "world.frozen_dark": "الظلام المتجمد", "world.chaos_core": "قلب الفوضى",

    "level.first_steps": "الخطوات الأولى", "level.coin_picker": "جامع العملات", "level.hang_in_there": "اصمد!",
    "level.gem_hunt": "البحث عن الجواهر", "level.meadow_rush": "سباق المرج", "level.boxed_in": "بين المكعبات",
    "level.zigzag": "طريق متعرّج", "level.pillars": "الأعمدة", "level.slippery_rooms": "غرف زلقة",
    "level.factory_floor": "أرض المصنع", "level.being_followed": "هناك من يتبعك", "level.hide_and_seek": "الغميضة",
    "level.pack_hunt": "مطاردة جماعية", "level.friend_or_foe": "صديق أم عدو؟", "level.alpha_hunt": "مطاردة القائد",
    "level.blinking_beams": "أشعة وامضة", "level.spinner": "الشعاع الدوّار", "level.double_spin": "دوران مزدوج",
    "level.laser_grid": "شبكة الليزر", "level.lab_meltdown": "فوضى في المختبر", "level.thin_ice": "جليد رقيق",
    "level.night_walk": "نزهة ليلية", "level.black_ice": "جليد أسود", "level.upside_downstairs": "رأسًا على عقب",
    "level.mirror_maze": "متاهة المرايا", "level.core_breach": "اختراق النواة", "level.laser_storm": "عاصفة الليزر",
    "level.tiny_terror": "المشاغب الصغير", "level.everything_everywhere": "كل شيء في كل مكان", "level.i_dont_know": "لا أعرف",

    "task.grab_gems_then_step_into_the_portal": "اجمع {0:gems} ثم ادخل البوابة",
    "task.grab_gems_then_reach_the_portal": "اجمع {0:gems} ثم اذهب إلى البوابة",
    "task.collect_coins": "اجمع {0:coins}", "task.survive_for_seconds": "اصمد لمدة {0:seconds}",
    "task.grab_gems_and_escape_in_seconds": "اجمع {0:gems} واهرب خلال {1:seconds}",
    "task.collect_coins_in_seconds": "اجمع {0:coins} خلال {1:seconds}",
    "task.collect_coins_on_ice_in_seconds": "اجمع {0:coins} على الجليد خلال {1:seconds}",
    "task.hug_green_friends_in_seconds": "عانق {0:friends} خلال {1:seconds}",
    "task.collect_coins_in_the_dark_in_seconds": "اجمع {0:coins} في الظلام خلال {1:seconds}",
    "task.survive_seconds_in_the_dark_on_ice": "اصمد لمدة {0:seconds} في الظلام وعلى الجليد",
    "task.grab_gems_upside_down_in_seconds": "اجمع {0:gems} والعالم مقلوب خلال {1:seconds}",
    "task.grab_gems_with_flipped_controls_in_seconds": "اجمع {0:gems} والتحكم معكوس خلال {1:seconds}",
    "task.score_points_while_the_rules_keep_changing": "اجمع {0:points} بينما تتغير القواعد",
    "task.score_points_somehow": "اجمع {0:points}. بأي طريقة.",

    "hint.first_steps": "الجواهر تفتح البوابة الخضراء. اجمعها كلها ثم اقفز فيها!",
    "hint.boxed_in": "جديد: جدران! لا أحد يستطيع عبورها. الأعداء يرتدّون عنها.",
    "hint.being_followed": "جديد: أسهم بنفسجية تطاردك! اضغط C (أو الزر) لتجعل اثنين منها يتصادمان.",
    "hint.hide_and_seek": "الصيادون يعلقون عند الجدران. استفد من ذلك!",
    "hint.friend_or_foe": "الخضر أصدقاء. لكن الصيادين البنفسجيين ما زالوا خطرين!",
    "hint.blinking_beams": "جديد: أشعة ليزر! تومض للتحذير ثم تعمل. لا تقف على الخط!",
    "hint.spinner": "جديد: أشعة دوّارة. لا تنطفئ أبدًا.",
    "hint.mirror_maze": "كل ما تضغطه يعمل بالعكس. حظًا سعيدًا!",
    "hint.core_breach": "من هنا تتغير القواعد كل {0:seconds}.",
    "hint.i_dont_know": "المرحلة الأخيرة. كل شيء معًا.",

    "room.ice_cave": "كهف الجليد", "room.sky_deck": "شرفة السماء", "room.moon_garden": "حديقة القمر", "room.jungle": "الأدغال",
    "room.the_plaza": "الساحة", "room.lava_room": "غرفة الحمم", "room.candy_land": "أرض الحلوى", "room.factory": "المصنع",
    "room.deep_sea": "أعماق البحر",
  },
};

// Made-up code names to suggest (outside IU Arena, where players use their IU nickname)
const SUGGESTED_NAMES = {
  en: ["Agent", "Super", "Turbo", "Cosmic", "Lucky", "Sneaky", "Ninja", "Rocket"].flatMap(a =>
      ["Fox", "Cat", "Panda", "Frog", "Crab", "Bunny", "Squid", "Shark", "Owl", "Yak"].map(b => `${a} ${b}`)),
  es: ["Super Gato", "Zorro Turbo", "Agente Búho", "Ninja Panda", "Rana Veloz", "Pulpo Genial", "Mono Cósmico", "Tigre Astuto"],
  ru: ["Супер Кот", "Турбо Лис", "Агент Сова", "Ниндзя Краб", "Супер Панда", "Космо Заяц", "Турбо Як", "Агент Енот"],
  ar: ["قط خارق", "ثعلب سريع", "نينجا باندا", "أرنب الفضاء", "بومة ذكية", "ضفدع محظوظ", "قرش مرح"],
};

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

// ---------- IU Arena ----------
// Inside IU Arena, globalThis.IUArena is there and saves go to the player's IU account.
// Everywhere else (GitHub Pages, your own computer) it's missing and nothing changes.
const iu = globalThis.IUArena || null;
// Arena's trailer recorder sets this before the game starts (see IU-VIDEO.md)
const recording = globalThis.IUArenaRecording === true;

// The game's clock and dice. Normally the real clock and Math.random. The demo recorder
// swaps in a clock that counts frames and dice with a fixed seed, so every recording
// of the trailer comes out exactly the same.
let demoClock = null, demoDice = null;
function nowMs() { return demoClock !== null ? demoClock : performance.now(); }
function wallMs() { return demoClock !== null ? demoClock : Date.now(); }
function rand() { return demoDice ? demoDice() : Math.random(); }
function seededDice(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// ---------- Languages ----------
// "auto" follows IU Arena's language, or the browser's language outside Arena.
// A language you pick yourself is remembered on its own, away from your progress:
// "settings.v1" in Arena, "idk-language" in this browser everywhere else.
const LANGUAGE_CHOICES = ["auto", "en", "ru", "ar", "es"];
const SETTINGS_KEY = "settings.v1";
let languageChoice = "auto"; // what the player picked
let lang = "en";             // the language on screen now
let languageTouched = false; // picked since the game opened (a slow save must not undo it)
let langOpen = false;        // the language page is open, on top of the menu, name page or pause

function knownLanguage(tag) {
  const code = String(tag || "").toLowerCase().split(/[-_]/)[0]; // "es-MX" is Spanish
  return Object.hasOwn(TEXTS, code) ? code : null;
}
function autoLanguage() {
  const arena = globalThis.IUArena && knownLanguage(globalThis.IUArena.language);
  if (arena) return arena;
  for (const tag of navigator.languages || [navigator.language]) if (knownLanguage(tag)) return knownLanguage(tag);
  return "en";
}

// Works out the language and, if it changed, updates the page around the canvas
function updateLanguage() {
  // The trailer is always in English, so every recording comes out the same
  const next = recording ? "en" : languageChoice === "auto" ? autoLanguage() : languageChoice;
  if (next === lang && document.documentElement.lang === next && document.documentElement.dir) return;
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = `${say("title")} - ${say("subtitle")}`;
  nameInput.setAttribute("aria-label", say("name.label"));
  nameGo.textContent = say("name.go");
  // A suggested name nobody has changed yet: suggest one in the new language
  if (nameSuggestion && nameInput.value === nameSuggestion) nameInput.value = nameSuggestion = suggestName();
}

// The language button and the test hook both come through here.
// remember: false (the test hook) switches without writing anything.
function chooseLanguage(choice, remember = true) {
  languageChoice = choice;
  languageTouched = true;
  langOpen = false;
  updateLanguage();
  if (remember) saveLanguage();
  playSound("friend");
}

function checkLanguage(code) { return Object.hasOwn(TEXTS, code || "") ? code : "auto"; }

function saveLanguage() {
  if (recording) return;
  if (iu) {
    const settings = languageChoice === "auto" ? { v: 1 } : { v: 1, language: languageChoice };
    Promise.resolve().then(() => iu.storage.setItem(SETTINGS_KEY, JSON.stringify(settings))).catch(() => {});
    return;
  }
  try {
    if (languageChoice === "auto") localStorage.removeItem("idk-language");
    else localStorage.setItem("idk-language", languageChoice);
  } catch (e) { /* ignore */ }
}

function loadLanguage() {
  updateLanguage(); // Auto is right from the first frame
  if (recording) return;
  if (!iu) {
    try { languageChoice = checkLanguage(localStorage.getItem("idk-language")); } catch (e) { /* ignore */ }
    updateLanguage();
    return;
  }
  (async () => {
    let choice = "auto";
    try {
      const s = JSON.parse(await iu.storage.getItem(SETTINGS_KEY));
      if (s && s.v === 1) choice = checkLanguage(s.language);
    } catch (e) { /* nothing saved yet */ }
    if (languageTouched) return;
    languageChoice = choice;
    updateLanguage();
  })();
}

const pluralRules = {};
function pluralWord(unit, n) {
  const forms = (TEXTS[lang] || {})["unit." + unit] || TEXTS.en["unit." + unit];
  const rules = pluralRules[lang] || (pluralRules[lang] = new Intl.PluralRules(lang));
  const form = rules.select(n);
  // Arabic says "one coin" and "two coins" in the word itself, without a number
  if (lang === "ar" && (form === "one" || form === "two")) return forms[form];
  return `${n} ${forms[form] || forms.other}`;
}

// Fills in {name} and {n:coins}. Names are wrapped in invisible marks, so an English name
// inside an Arabic sentence (or the other way round) stays in the right order.
function fillIn(pattern, params) {
  return pattern.replace(/\{(\w+)(?::(\w+))?\}/g, (all, key, unit) => {
    const v = params[key];
    if (unit) return pluralWord(unit, Number(v));
    if (typeof v !== "string") return String(v);
    return lang === "ar" || /[\u0590-\u08ff]/.test(v) ? "\u2068" + v + "\u2069" : v;
  });
}
// A text by its key, like say("hud.score", { n: 12 })
function say(key, params = {}) {
  const pattern = TEXTS[lang][key] !== undefined ? TEXTS[lang][key] : TEXTS.en[key];
  return pattern === undefined ? key : fillIn(pattern, params);
}
const slug = s => s.toLowerCase().replace(/['’]/g, "").replace(/[0-9]+/g, " ").replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
// The translation of something in the lists at the top of this file. Its numbers become {0}, {1}...
function translated(kind, english, key = slug(english)) {
  const pattern = lang === "en" ? undefined : TEXTS[lang][kind + "." + key];
  return pattern === undefined ? english : fillIn(pattern, (english.match(/[0-9]+/g) || []).map(Number));
}
const levelName  = l => translated("level", l.name);
const levelTask  = l => translated("task", l.task);
const levelHint  = l => translated("hint", l.hint, slug(l.name));
const worldName  = w => translated("world", w.name);
const roomName   = r => translated("room", r.name);
const avatarName = a => translated("avatar", a.name);
const pageName   = p => translated("page", p.name);
const chaosName  = e => translated("chaos", e.name);
const capitals   = s => s.toLocaleUpperCase(lang);
// Keeps things like "1." and "← Jungle" in left-to-right order, even in Arabic
const leftToRight = s => lang === "ar" ? "\u2066" + s + "\u2069" : s;

// ---------- Saving ----------
// The game saves a few things: best score, level, avatar, code name, sound on/off and the
// scoreboard. Off Arena they go in this browser (localStorage, the keys starting "idk-"),
// just like before. In Arena they all go together in one checkpoint, "progress.v1", in the
// player's IU account, so each player only ever sees their own progress.
const SAVE_KEY = "progress.v1";
const SAVE_FIELDS = { "idk-best": "best", "idk-level": "level", "idk-avatar": "avatar",
                      "idk-name": "name", "idk-muted": "muted", "idk-scores": "scores" };
const arenaSave = { data: {}, changed: new Set(), writing: null, again: false, rev: 0 };

function getSaved(key) {
  if (recording) return null;                  // the trailer recorder never reads or writes saves
  if (!iu) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  const v = arenaSave.data[SAVE_FIELDS[key]];
  if (v === undefined || v === null) return null;
  return typeof v === "string" ? v : key === "idk-muted" ? (v ? "1" : "0") : key === "idk-scores" ? JSON.stringify(v) : String(v);
}

function setSaved(key, value) {
  if (recording) return;
  if (!iu) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } return; }
  const field = SAVE_FIELDS[key];
  arenaSave.data[field] = field === "name" ? value
                        : field === "muted" ? value === "1"
                        : field === "scores" ? JSON.parse(value)
                        : Number(value);
  arenaSave.changed.add(field);
  writeArenaSave();
}

// Check a saved checkpoint: right version, right types, numbers in range. Anything wrong is dropped.
function checkSave(raw) {
  let s = raw;
  if (typeof s === "string") { try { s = JSON.parse(s); } catch (e) { return {}; } }
  if (!s || typeof s !== "object" || s.v !== 1) return {};
  const out = {};
  const whole = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  if (whole(s.best, 1e7)) out.best = s.best;
  if (whole(s.level, LEVELS.length - 1)) out.level = s.level;
  if (whole(s.avatar, AVATARS.length - 1)) out.avatar = s.avatar;
  if (typeof s.name === "string" && s.name.length <= 40) out.name = s.name;
  if (typeof s.muted === "boolean") out.muted = s.muted;
  if (s.scores && typeof s.scores === "object") out.scores = checkScores(s.scores);
  return out;
}

// Only well-formed scoreboard lines: a short name, and numbers that make sense
function checkScores(s) {
  const name = e => e && typeof e.name === "string" && e.name.length > 0 && e.name.length <= 40;
  const og = (Array.isArray(s.og) ? s.og : [])
    .filter(e => name(e) && Number.isFinite(e.points) && e.points >= 0 && e.points <= 1e7)
    .slice(0, 500).map(e => ({ name: e.name, points: Math.floor(e.points) }));
  const levels = (Array.isArray(s.levels) ? s.levels : [])
    .filter(e => name(e) && e.times && typeof e.times === "object").slice(0, 500).map(e => {
      const times = {};
      for (const [k, t] of Object.entries(e.times)) {
        const i = Number(k);
        if (Number.isInteger(i) && i >= 0 && i < LEVELS.length && Number.isFinite(t) && t > 0 && t < 1e5) times[i] = t;
      }
      return { name: e.name, times };
    });
  return { og, levels };
}

// Two scoreboards together: each player keeps their best points and fastest times
function mergeScores(a, b) {
  const out = { og: [], levels: [] };
  for (const e of [...(a.og || []), ...(b.og || [])]) {
    const old = out.og.find(o => o.name.toLowerCase() === e.name.toLowerCase());
    if (old) old.points = Math.max(old.points, e.points); else out.og.push({ name: e.name, points: e.points });
  }
  for (const e of [...(a.levels || []), ...(b.levels || [])]) {
    let old = out.levels.find(o => o.name.toLowerCase() === e.name.toLowerCase());
    if (!old) { old = { name: e.name, times: {} }; out.levels.push(old); }
    for (const [k, t] of Object.entries(e.times)) old.times[k] = Math.min(old.times[k] || Infinity, t);
  }
  return out;
}

// Writing to IU: read what's saved now first, so an old tab that's been open a long time
// can't wipe out newer progress. Only the things this tab changed are written over;
// best scores and scoreboard times only ever get better.
function writeArenaSave() {
  if (arenaSave.writing) { arenaSave.again = true; return arenaSave.writing; }
  arenaSave.writing = (async () => {
    await new Promise(r => setTimeout(r, 150)); // gather quick changes (like scrolling avatars) into one save
    let stored = {};
    try { stored = checkSave(await iu.storage.getItem(SAVE_KEY)); } catch (e) { /* keep going */ }
    const mine = arenaSave.data, next = Object.assign({}, stored);
    for (const f of arenaSave.changed) if (mine[f] !== undefined) next[f] = mine[f];
    next.best = Math.max(stored.best || 0, mine.best || 0);
    next.scores = mergeScores(stored.scores || {}, mine.scores || {});
    arenaSave.changed.clear();
    arenaSave.data = Object.assign({}, next);
    try { await iu.storage.setItem(SAVE_KEY, JSON.stringify(Object.assign({ v: 1 }, next))); } catch (e) { /* try again next time */ }
  })().finally(() => {
    arenaSave.writing = null;
    if (arenaSave.again) { arenaSave.again = false; writeArenaSave(); }
  });
  return arenaSave.writing;
}

// Load the IU checkpoint when the game starts. The first time in Arena, bring over
// any old progress saved in this browser, so nothing is lost.
const saveReady = (async () => {
  if (!iu || recording) return;
  if (typeof iu.on === "function") iu.on("saved", e => { arenaSave.rev = (e && e.rev) || arenaSave.rev + 1; });
  let raw = null;
  try { raw = await iu.storage.getItem(SAVE_KEY); } catch (e) { /* no save yet */ }
  let loaded = checkSave(raw);
  if (raw === null || raw === undefined) {
    try {
      const old = {};
      for (const [key, field] of Object.entries(SAVE_FIELDS)) {
        const v = localStorage.getItem(key);
        if (v !== null) old[field] = field === "name" ? v : field === "muted" ? v === "1" : field === "scores" ? JSON.parse(v) : Number(v);
      }
      loaded = checkSave(Object.assign({ v: 1 }, old));
    } catch (e) { /* this browser has nothing, or can't be read here */ }
  }
  // Anything the player already changed while the save was loading wins
  for (const f of arenaSave.changed) loaded[f] = arenaSave.data[f];
  arenaSave.data = loaded;
  applySavedProgress();
})();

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
let failReason = "fail.lives"; // the key of the text that says why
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
let confuseMsg = { key: "", t: 0 }; // a short message near the button
let bannerText = () => "", bannerTimer = 0; // bannerText() gives the words, in the language of the moment
let best = loadBest();
let savedLevel = loadLevel();
let avatarIndex = loadAvatar();
let avatarPage = Math.floor(avatarIndex / AVATARS_PER_PAGE); // which page of avatars is showing
let avatarSlide = null; // { from, dir, start } while a page is sliding in

function level() { return LEVELS[levelIndex]; }
function inLevels() { return mode === "levels"; }
function inWorld() { return mode === "world"; }

// ---------- Keyboard ----------
// Which key was pressed. On a Russian or Arabic keyboard the C key types "с" or "ؤ", so
// use the key's place on the keyboard there: W A S D, C, P, M and the numbers always work.
function keyName(e) {
  const k = e.key.toLowerCase();
  if (k.length === 1 && k > "~") {
    const m = /^(?:Key|Digit)([A-Z0-9])$/.exec(e.code || "");
    if (m) return m[1].toLowerCase();
  }
  return k;
}
const keys = {};
window.addEventListener("keydown", e => {
  const k = keyName(e);
  keys[k] = true;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
    e.preventDefault();
  }
  if (!e.repeat) handleKey(k);
});
window.addEventListener("keyup", e => { keys[keyName(e)] = false; });

function isDown(...names) { return names.some(n => keys[n]); }

// What each key does on each screen
function handleKey(k) {
  const go = k === " " || k === "enter";

  // The language page is on top of everything else
  if (langOpen) {
    const choice = LANGUAGE_CHOICES[Number(k) - 1];
    if (choice) chooseLanguage(choice);
    else if (go || k === "escape" || k === "l") langOpen = false;
    return;
  }
  if (k === "l" && languageButton()) { openLanguages(); return; }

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
  if (langOpen) {
    const b = languageButtons().find(b => isOver(b));
    if (b) b.action();
    else if (isOver(languageBackButton())) langOpen = false;
    return;
  }
  if (languageButton() && isOver(languageButton())) { openLanguages(); return; }
  if (state === "menu") {
    const b = menuButtons().find(b => isOver(b));
    if (b) b.action();
    const cell = avatarCells().find(c => isOver(c));
    if (cell) setAvatar(cell.index);
    if (isOver(avatarPageButton())) changeAvatarPage(avatarPage + 1);
    if (!arenaNames && isOver(changeNameButton())) showNamePage();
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
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(keyName(e))) {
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
    data[i] = (rand() * 2 - 1) * Math.pow(1 - i / data.length, 4);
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
  if (keyName(e) === "m") {
    muted = !muted;
    setSaved("idk-muted", muted ? "1" : "0");
  }
});
function loadMuted() {
  return getSaved("idk-muted") === "1";
}

// ---------- Saving best score and level progress ----------
function loadBest() {
  const n = Number(getSaved("idk-best"));
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}
function saveBest(v) {
  setSaved("idk-best", String(v));
}
function loadLevel() {
  try {
    const n = Number(getSaved("idk-level")) || 0;
    return Math.min(Math.max(0, n), LEVELS.length - 1);
  } catch (e) { return 0; }
}
function saveLevel(n) {
  savedLevel = n;
  setSaved("idk-level", String(n));
}
function loadAvatar() {
  try {
    const n = Number(getSaved("idk-avatar")) || 0;
    return n >= 0 && n < AVATARS.length ? n : 0;
  } catch (e) { return 0; }
}
function setAvatar(n) {
  const goingRight = n > avatarIndex;
  avatarIndex = (n + AVATARS.length) % AVATARS.length; // wraps around at the ends
  // Arrow keys can walk off the end of a page: slide to the page the new avatar is on
  const page = Math.floor(avatarIndex / AVATARS_PER_PAGE);
  if (page !== avatarPage) changeAvatarPage(page, goingRight ? 1 : -1);
  setSaved("idk-avatar", String(avatarIndex));
  playSound("friend");
}

// ---------- Code name ----------
const MAX_NAME = 12; // longest code name, in letters
// In Arena the player's IU nickname is shown instead, so there's no name to type or change.
// It's only ever shown: saves and the scoreboard use the fixed name "Player" there.
const arenaNames = !!iu && !recording;
let playerName = arenaNames ? "Player" : loadName();
let nameMissing = false;
let nameSuggestion = ""; // the made-up name in the text box, until you type your own

function shownName() {
  if (!arenaNames) return playerName;
  const nick = typeof iu.playerName === "string" ? iu.playerName.replace(/\s+/g, " ").trim().slice(0, 40) : "";
  return nick || say("name.default");
}

function loadName() {
  return cleanName(getSaved("idk-name") || "");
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
nameInput.style.cssText = "position:fixed;box-sizing:border-box;display:none;text-align:center;" +
  "font-family:'Trebuchet MS',sans-serif;font-weight:bold;color:#fff;background:#0d0060;" +
  "border:3px solid #39ff6a;border-radius:12px;outline:none;padding:0 8px;";
document.body.appendChild(nameInput);
// Typing here shouldn't also press game keys (like M for mute)
nameInput.addEventListener("keydown", e => {
  e.stopPropagation();
  if (e.key === "Enter" && !e.isComposing) submitName();
});
nameInput.addEventListener("input", () => { nameMissing = false; });

// The "Let's go!" button under the text box. It's a real button (not drawn on the canvas),
// so it works with every mouse, finger and keyboard, and IU Arena can find it (data-iu-start).
const nameGo = document.createElement("button");
nameGo.type = "button";
nameGo.dataset.iuStart = "";
nameGo.dataset.iuI18n = "name.go"; // its words come from updateLanguage()
nameGo.style.cssText = "position:fixed;box-sizing:border-box;display:none;cursor:pointer;" +
  "font-family:'Trebuchet MS',sans-serif;font-weight:bold;color:#fff;background:rgba(255,255,255,0.08);" +
  "border:2px solid rgba(255,255,255,0.35);border-radius:10px;padding:0;";
nameGo.addEventListener("pointerenter", () => { nameGo.style.color = COLORS.coin; nameGo.style.borderColor = COLORS.coin; });
nameGo.addEventListener("pointerleave", () => { nameGo.style.color = "#fff"; nameGo.style.borderColor = "rgba(255,255,255,0.35)"; });
nameGo.addEventListener("click", () => submitName());
document.body.appendChild(nameGo);

// No code name yet? Suggest a made-up one (you can type your own instead)
function suggestName() {
  const list = SUGGESTED_NAMES[lang] || SUGGESTED_NAMES.en;
  return list[Math.floor(Math.random() * list.length)];
}

function showNamePage() {
  state = "name";
  nameMissing = false;
  placeNameInput();
  if (arenaNames) return;
  nameSuggestion = playerName ? "" : suggestName();
  nameInput.value = playerName || nameSuggestion;
  nameInput.focus();
  nameInput.select();
}

function submitName() {
  if (!arenaNames) {
    const name = cleanName(nameInput.value);
    if (!name) { nameMissing = true; nameInput.focus(); return; }
    playerName = name;
    nameSuggestion = "";
    setSaved("idk-name", name);
  }
  state = "menu";
  nameInput.blur();
  placeNameInput();
  playSound("friend");
}

// Keeps the text box lined up with the game, and hides it on every other page
function placeNameInput() {
  const show = state === "name" && !langOpen;
  nameInput.style.display = show && !arenaNames ? "block" : "none";
  nameGo.style.display = show ? "block" : "none";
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
  // The "Let's go!" button, in the same spot as nameGoButton() on the canvas
  const b = nameGoButton();
  const bw = Math.max(160, b.w * scale), bh = Math.max(44, b.h * scale);
  nameGo.style.width = bw + "px";
  nameGo.style.height = bh + "px";
  nameGo.style.left = rect.left + (b.x + b.w / 2) * scale - bw / 2 + "px";
  nameGo.style.top = rect.top + (b.y + b.h / 2) * scale - bh / 2 + "px";
  nameGo.style.fontSize = Math.max(16, 28 * scale) + "px";
}

// When the IU save finishes loading, use it (the game starts before it arrives)
function applySavedProgress() {
  best = loadBest();
  savedLevel = loadLevel();
  avatarIndex = loadAvatar();
  avatarPage = Math.floor(avatarIndex / AVATARS_PER_PAGE);
  muted = loadMuted();
  scores = loadScores();
  const name = loadName();
  if (name && !arenaNames) {
    playerName = name;
    if (state === "name") nameInput.value = name;
  }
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
    return checkScores(JSON.parse(getSaved("idk-scores")) || {});
  } catch (e) { return { og: [], levels: [] }; }
}
function saveScores() {
  setSaved("idk-scores", JSON.stringify(scores));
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
  // In Arena every saved line belongs to this one player (old versions let them type names)
  if (arenaNames) {
    const points = Math.max(0, ...scores.og.map(e => e.points));
    return points > 0 ? [{ name: shownName(), points }] : [];
  }
  return scores.og.filter(e => e.points > 0).sort((a, b) => b.points - a.points).slice(0, TOP_SCORES);
}

// Levels: most no-hit levels first. If it's a tie, the fastest total time wins.
function topLevels() {
  let lines = scores.levels;
  if (arenaNames && lines.length) {
    const times = {};
    for (const e of lines) for (const [k, s] of Object.entries(e.times)) times[k] = Math.min(times[k] || Infinity, s);
    lines = [{ name: shownName(), times }];
  }
  return lines.map(e => {
    const times = Object.values(e.times);
    return { name: e.name, count: times.length, time: times.reduce((sum, t) => sum + t, 0) };
  }).sort((a, b) => b.count - a.count || a.time - b.time).slice(0, TOP_SCORES);
}

function formatTime(seconds) {
  const tenths = Math.round(seconds * 10);
  const s = (tenths % 600) / 10;
  const time = `${Math.floor(tenths / 600)}:${s < 10 ? "0" : ""}${s.toFixed(1)}`;
  return lang === "es" || lang === "ru" ? time.replace(".", ",") : time; // 0:12,3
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
    const x = minX + rand() * (maxX - minX);
    const y = minY + rand() * (maxY - minY);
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
  showBanner(() => chaosName(currentEvent));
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
  showBanner(() => roomName(worldRoom()));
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
  const now = wallMs();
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
    text(p.name, 0, -SETTINGS.playerSize / 2 - 12, 13, "#ffffff", "center", 200);
    ctx.restore();
  }
}

function drawDoors() {
  const t = nowMs() / 1000;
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
    if (d.dr !== 0)  y += (y < H / 2 ? 24 : hasSnap() ? -36 : -24); // higher for the crab, whose hint is below
    const arrow = d.dc === -1 ? "← " : "";
    const after = d.dc === 1 ? " →" : "";
    const name = fillIn("{name}", { name: roomName(d.next) });
    text(leftToRight(`${arrow}${name}${after}`), x, y, 13, "rgba(200,255,190,0.8)", align);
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
  text(roomName(worldRoom()), W - 16, y0 - 12, 14, COLORS.coin, "right");
  const others = otherPlayersHere().length;
  text(others ? say("world.others", { n: others }) : say("world.offline"),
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
  currentEvent = { name: level().name, isLevel: true }; // no chaos yet: the level's own name shows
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
  showBanner(() => levelTask(level()));
  playSound("start");
}

function chaosIsOn() {
  return !inLevels() || level().chaos;
}

function triggerChaos() {
  let next;
  do {
    next = CHAOS_EVENTS[Math.floor(rand() * CHAOS_EVENTS.length)];
  } while (CHAOS_EVENTS.length > 1 && next === currentEvent);

  applyChaos(next);
}

function applyChaos(next) {
  currentEvent = next;
  mods = baseMods();
  next.apply(mods);
  player.gvy = 0;
  showBanner(() => chaosName(next));
  playSound("chaos");
}

function showBanner(words) {
  bannerText = words;
  bannerTimer = 2.2;
}

// ---------- Level goals ----------
// Returns how the current level's task is going
function levelProgress() {
  const g = level().goal;
  if (g.gems) {
    if (gemsGot < g.gems) return { done: false, text: say("hud.gems", { got: gemsGot, goal: g.gems }) };
    return { done: reachedExit, text: say("hud.portal_open") };
  }
  if (g.coins)   return { done: coinsGot >= g.coins, text: say("hud.coins", { got: coinsGot, goal: g.coins }) };
  if (g.hugs)    return { done: hugs >= g.hugs, text: say("hud.hugs", { got: hugs, goal: g.hugs }) };
  if (g.survive) return { done: levelTime >= g.survive, text: say("hud.survive", { n: Math.max(0, Math.ceil(g.survive - levelTime)) }) };
  if (g.points)  return { done: score >= g.points, text: say("hud.points", { got: Math.floor(score), goal: g.points }) };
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
    failLevel("fail.time");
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
      const a = (aim + (rand() - 0.5) * 40) * Math.PI / 180;
      const speed = 450 + rand() * 450;
      confetti.push({
        x, y: H - 10,
        vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
        w: 6 + rand() * 5, h: 3 + rand() * 3,
        rot: rand() * Math.PI, spin: (rand() - 0.5) * 14,
        sway: rand() * Math.PI * 2,
        color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
        life: 3 + rand(),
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
    if (inLevels()) failLevel("fail.lives");
    else gameOver();
  } else {
    playSound("hit");
  }
  return true;
}

// ---------- Spawning ----------
function edgeSpot(r) {
  const side = Math.floor(rand() * 4);
  if (side === 0) return { x: rand() * W, y: -r };
  if (side === 1) return { x: W + r, y: rand() * H };
  if (side === 2) return { x: rand() * W, y: H + r };
  return { x: -r, y: rand() * H };
}

function spawnEnemy() {
  const r = SETTINGS.enemySize;
  const { x, y } = edgeSpot(r);
  // Aim roughly at the player
  const angle = Math.atan2(player.y - y, player.x - x) + (rand() - 0.5) * 0.8;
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
    const a = rand() * Math.PI * 2;
    const s = 60 + rand() * 200;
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
    confuseMsg = { key: "hud.need_arrows", t: 1.4 };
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
  const spin = nowMs() / 300;
  for (let i = 0; i <= 30; i++) {
    const ang = spin + i * 0.45, rad = i * 0.33;
    const px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  text(ready ? say("hud.confuse") : say("hud.recharging"), b.x + b.w / 2 + 14, cy, 14,
       ready ? "#f5b8ff" : "rgba(255,255,255,0.45)", "center", b.w - 44);

  if (confuseMsg.t > 0) {
    ctx.globalAlpha = Math.min(1, confuseMsg.t * 2);
    text(say(confuseMsg.key), W / 2, b.y - 14, 15, "#f5b8ff");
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
  ctx.lineDashOffset = -nowMs() / 20;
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
    { x, y: 205, w: bw, h: bh, key: "1", label: say("menu.endless"),
      sub: say("menu.endless_sub", { n: SETTINGS.chaosEvery }), action: startEndless },
    { x, y: 271, w: bw, h: bh, key: "2", label: say("menu.levels"),
      sub: savedLevel > 0
        ? say("menu.levels_continue", { level: savedLevel + 1, total: LEVELS.length })
        : say("menu.levels_sub", { levels: LEVELS.length, worlds: WORLDS.length }),
      action: chooseLevels },
    { x, y: 337, w: bw, h: bh, key: "3", label: say("menu.world"),
      sub: say("menu.world_sub", { n: WORLD_ROOMS.length * WORLD_ROOMS[0].length }),
      action: startWorld },
    { x, y: 403, w: bw, h: bh, key: "4", label: say("menu.scores"),
      sub: say("menu.scores_sub", { n: TOP_SCORES }), action: () => showScores() },
  ];
  return list;
}

// ---------- The language page ----------
// Its button is on the name page, the menu and the pause screen (null anywhere else)
function languageButton() {
  if (langOpen) return null;
  if (state === "name" || state === "menu") return { x: 12, y: 8, w: 214, h: 42 };
  if (state === "play" && paused) return { x: W / 2 - 120, y: H / 2 + 128, w: 240, h: 48 };
  return null;
}
function openLanguages() {
  langOpen = true;
  playSound("friend");
}
function languageButtons() {
  const bw = 380, bh = 62, x = W / 2 - bw / 2;
  return LANGUAGE_CHOICES.map((code, i) => ({
    x, y: 104 + i * 72, w: bw, h: bh, key: String(i + 1), code,
    label: code === "auto" ? say("lang.auto") : LANGUAGE_NAMES[code],
    sub: code === "auto" ? LANGUAGE_NAMES[autoLanguage()] : "",
    action: remember => chooseLanguage(code, remember),
  }));
}
function languageBackButton() { return { x: W / 2 - 110, y: 520, w: 220, h: 50 }; }

function drawLanguageButton() {
  const b = languageButton();
  if (b) drawSmallButton(b, `${say("lang.title")}: ${fillIn("{name}", { name: LANGUAGE_NAMES[lang] })}`, 17);
}
function drawLanguagePage() {
  drawGrid();
  text(capitals(say("lang.title")), W / 2, 56, 44, COLORS.player);
  for (const b of languageButtons()) drawButton(b, b.code === languageChoice);
  text(say("lang.hint"), W / 2, 486, 18, COLORS.coin);
  drawSmallButton(languageBackButton(), say("lang.back"), 20);
}

// Smaller buttons with one line of text
function changeNameButton() { return { x: W - 224, y: 12, w: 212, h: 34 }; }
function nameGoButton()     { return { x: W / 2 - 120, y: 350, w: 240, h: 60 }; }
function scoreBackButton()  { return { x: W / 2 - 110, y: 546, w: 220, h: 42 }; }
function endScoresButton()  { return { x: W / 2 - 110, y: 500, w: 220, h: 44 }; }
function scoreTabs() {
  return [
    { id: "og",     label: say("scores.og"),     x: W / 2 - 250, y: 70, w: 240, h: 46 },
    { id: "levels", label: say("scores.levels"), x: W / 2 + 10,  y: 70, w: 240, h: 46 },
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
  text(label, b.x + b.w / 2, b.y + b.h / 2, size, lit ? COLORS.coin : COLORS.text, "center", b.w - 16);
}

// The Continue / Start over screen
function levelChoiceButtons() {
  const bw = 420, bh = 76, x = W / 2 - bw / 2;
  return [
    { x, y: 230, w: bw, h: bh, key: "1", label: say("choice.continue"),
      sub: say("choice.continue_sub", { level: savedLevel + 1, name: levelName(LEVELS[savedLevel]) }),
      action: () => startLevels(savedLevel) },
    { x, y: 326, w: bw, h: bh, key: "2", label: say("choice.over"),
      sub: say("choice.over_sub"),
      action: () => startLevels(0) },
  ];
}

function drawButton(b, chosen = false) {
  const hover = isOver(b) || chosen;
  ctx.fillStyle = chosen ? "rgba(224,175,14,0.25)" : hover ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)";
  ctx.strokeStyle = hover ? COLORS.coin : "rgba(255,255,255,0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 12);
  ctx.fill();
  ctx.stroke();
  const label = `${b.key}   ${fillIn("{name}", { name: b.label })}`;
  text(label, W / 2, b.y + b.h / 2 - (b.sub ? 12 : 0), 26, hover ? COLORS.coin : COLORS.text, "center", b.w - 24);
  if (b.sub) text(b.sub, W / 2, b.y + b.h / 2 + 15, 15, "rgba(255,255,255,0.65)", "center", b.w - 16);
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
  avatarSlide = { from: avatarPage, dir, start: nowMs() };
  avatarPage = page;
  playSound("friend");
}

function isOver(b) {
  return pointer.active && pointer.x >= b.x && pointer.x <= b.x + b.w && pointer.y >= b.y && pointer.y <= b.y + b.h;
}

// ---------- Drawing ----------
function draw() {
  drawnLabels = [];
  drawScreen();
  describeCanvas();
}

// The canvas is a picture, so say in its aria-label which words are on it right now.
// text() below collects them as it draws them.
let drawnLabels = [];
canvas.dataset.iuI18n = "canvas";
canvas.setAttribute("role", "img");
function describeCanvas() {
  const words = [...new Set(drawnLabels)].filter(s => /\p{L}/u.test(s)).join("; ")
    .replace(/[\u2066-\u2069]/g, "").replace(/\s+/g, " ");
  if (canvas.getAttribute("aria-label") !== words) canvas.setAttribute("aria-label", words);
}

function drawScreen() {
  placeNameInput();
  if (langOpen) {
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, W, H);
    return drawLanguagePage();
  }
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
  if (shake > 0) ctx.translate((rand() - 0.5) * 14, (rand() - 0.5) * 14);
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
  if (onEndScreen()) drawSmallButton(endScoresButton(), say("end.scores"), 20);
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
      const flash = s === "warning" && Math.floor(nowMs() / 90) % 2 === 0;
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
  const t = nowMs() / 1000;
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
  // Keep the words on screen near the edges
  ctx.font = `bold 12px ${FONT}`;
  const half = Math.max(80, ctx.measureText(say("hud.portal_locked")).width / 2 + 12);
  const tx = Math.max(half, Math.min(W - half, x));
  ctx.shadowColor = COLORS.coin;
  ctx.shadowBlur = open ? 16 : 6;
  text(capitals(say("hud.portal")), tx, y + dir * 84, 20, COLORS.coin);
  ctx.shadowBlur = 0;
  if (!open) text(say("hud.portal_locked"), tx, y + dir * 104, 12, "rgba(255,255,255,0.75)");
  ctx.restore();
}

function drawGems() {
  const now = nowMs();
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
  const now = nowMs() / 1000;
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
  text(capitals(say("hud.snap")), 0, -playerSize() / 2 - 22 - p * 12, 22, "#ffd23f", "center", 200);
  ctx.globalAlpha = 1;
}

// Under the game while playing as the crab: is the snap ready?
function drawSnapHint() {
  if (!hasSnap() || state !== "play") return;
  if (snapReadyIn > 0) {
    text(say("hud.snap_wait"), W / 2, H - 18, 14, "rgba(255,255,255,0.45)", "center", 190);
  } else {
    text(say("hud.snap_ready"), W / 2, H - 18, 14, "#ff8a5c", "center", 190);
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
  const bob = Math.sin(nowMs() / 180) * 5;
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
  text(say("menu.pick_avatar"), p.x + 2, p.y - 18, 16, COLORS.coin, "left", 142);
  drawBouncingArrow(p.x + 156, p.y - 18);

  text(avatarName(AVATARS[avatarIndex]), p.x + p.w / 2, p.y + 16, 17, COLORS.text, "center", p.w - 12);
  text(say("menu.change_avatar", { arrows: leftToRight("← →") }), p.x + p.w / 2, p.y + 34, 12, "rgba(255,255,255,0.55)", "center", p.w - 12);

  // The boxes. While a page is sliding, the old page slides out and the new one slides in.
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.x + 4, p.y + 40, p.w - 8, 5 * 62 + 2); // only show boxes inside the panel
  ctx.clip();
  let progress = 1;
  if (avatarSlide) {
    progress = Math.min(1, (nowMs() - avatarSlide.start) / 320);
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
  text(pageName(next), btn.x + btn.w / 2 - 10, btn.y + btn.h / 2, 14, COLORS.gem, "center", btn.w - 40);
  // A bouncing arrow pointing right
  const nudge = Math.sin(nowMs() / 180) * 3;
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
  const pulse = 1 + Math.sin(nowMs() / 150) * 0.15;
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

// Trebuchet has no Arabic letters, so fonts that do (and join them properly) come next
const FONT = '"Trebuchet MS", "Segoe UI", Tahoma, "Geeza Pro", "Noto Sans Arabic", "Noto Naskh Arabic", Arial, sans-serif';

// Draws words. If they're wider than "room" they shrink to fit, because some languages need
// more letters than others. Without "room", they may use the space up to the edge of the screen.
function text(str, x, y, size, color = COLORS.text, align = "center", room) {
  if (!(size > 0) || !str) return;
  if (room === undefined) room = align === "left" ? W - x - 8 : align === "right" ? x - 8 : 2 * Math.min(x, W - x) - 16;
  ctx.direction = lang === "ar" ? "rtl" : "ltr"; // only the order of the words: the game itself isn't mirrored
  ctx.font = `bold ${size}px ${FONT}`;
  const wide = ctx.measureText(str).width;
  if (wide > room) ctx.font = `bold ${size * room / wide}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
  drawnLabels.push(str);
}

// Like text(), with a bit more space left at the edges
function fitText(str, x, y, size, color) {
  text(str, x, y, size, color, "center", W - 40);
}

function drawSoundHint() {
  text(muted ? say("sound.off") : say("sound.on"), W - 16, H - 18, 14, "rgba(255,255,255,0.4)", "right", 230);
}

const HUD_ROOM = 350; // the space on each side of the pause button
function drawHUD() {
  text(say("hud.score", { n: Math.floor(score) }), 16, 24, 22, COLORS.text, "left", HUD_ROOM);
  text("♥".repeat(Math.max(0, lives)), 16, 52, 22, COLORS.enemy, "left");
  text(say("hud.chaos_in", { n: Math.ceil(chaosTimer) }), W - 16, 24, 20, COLORS.banner, "right", inWorld() ? 180 : HUD_ROOM);
  text(chaosName(currentEvent), W - 16, 52, 16, "rgba(255,255,255,0.6)", "right", 440);
  drawSoundHint();
}

function drawLevelHUD() {
  const L = level();
  text(say("hud.level", { n: levelIndex + 1, name: levelName(L) }), 16, 24, 20, COLORS.text, "left", HUD_ROOM);
  text("♥".repeat(Math.max(0, lives)), 16, 52, 22, COLORS.enemy, "left");
  text(levelProgress().text, W - 16, 24, 22, COLORS.coin, "right", HUD_ROOM);
  if (L.timeLimit) {
    const left = Math.max(0, Math.ceil(L.timeLimit - levelTime));
    text(say("hud.time_left", { n: left }), W - 16, 52, 18, left <= 5 ? COLORS.enemy : "rgba(255,255,255,0.7)", "right");
  } else if (L.chaos) {
    const event = currentEvent.isLevel ? levelName(L) : chaosName(currentEvent);
    text(say("hud.chaos_next", { n: Math.ceil(chaosTimer), event }), W - 16, 52, 16, "rgba(255,255,255,0.6)", "right", 440);
  }
  text(say("hud.world", { n: L.worldNumber, name: worldName(L.world) }), 16, H - 18, 14, "rgba(255,255,255,0.4)", "left", hasSnap() ? 280 : 480);
  drawStrengthMeter(16, 78);
  drawSoundHint();
}

// 10 boxes: each solid box is 1 strength. A white line marks where the shield turns on.
function drawStrengthMeter(x, y) {
  text(say("hud.strength"), x, y, 13, COLORS.strength, "left", 62);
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
    text(capitals(say("hud.shield_on")), endX, y, 12, COLORS.strength, "left", 220);
  } else {
    text(say("hud.shield_off", { n: SETTINGS.shieldStrength }), endX, y, 12, "rgba(255,255,255,0.5)", "left", 220);
  }
}

function drawBanner() {
  if (bannerTimer <= 0 || state !== "play" || paused) return;
  const grow = Math.min(1, (2.2 - bannerTimer) * 6);
  ctx.globalAlpha = Math.min(1, bannerTimer);
  fitText(bannerText(), W / 2, H / 2 - 120, 40 * grow, inLevels() ? "rgba(255,255,255,0.85)" : COLORS.banner);
  ctx.globalAlpha = 1;
}

function drawMenu() {
  drawGrid();
  text(capitals(say("title")), W / 2, 90, 64, COLORS.player);
  // Bright red with a soft glow so it's easy to read, even on a small phone screen
  ctx.shadowColor = "#ff2a2a";
  ctx.shadowBlur = 12;
  text(say("subtitle"), W / 2, 148, 32, "#ff3b3b");
  ctx.shadowColor = "#2bff5e"; // bright green glow for the hint line
  text(say("menu.choose"), W / 2, 186, 20, "#39ff6a", "center", 420);
  ctx.shadowBlur = 0;

  for (const b of menuButtons()) drawButton(b);

  drawAvatarPanel();

  drawLanguageButton();
  const nameSpot = changeNameButton();
  if (arenaNames) text(shownName(), W - 16, nameSpot.y + nameSpot.h / 2, 17, COLORS.text, "right", 300);
  else drawSmallButton(nameSpot, say("name.change", { name: shownName() }), 15);

  text(say("menu.move"), W / 2, 480, 17, COLORS.text, "center", 410);
  text(say("menu.dodge"), W / 2, 506, 17, COLORS.text, "center", 410);
  if (best > 0) text(say("menu.best", { n: best }), W / 2, 540, 16, "rgba(255,255,255,0.6)", "center", 410);
  drawSoundHint();
}

// The first page: choose your code name. The text box itself is nameInput.
function drawNamePage() {
  drawGrid();
  text(capitals(say("title")), W / 2, 90, 64, COLORS.player);
  drawLanguageButton();
  if (arenaNames) {
    text(say("name.ready"), W / 2, 190, 34, COLORS.coin);
    text(say("name.playing_as", { name: shownName() }), W / 2, 280, 26);
    return;
  }
  text(say("name.question"), W / 2, 180, 34, COLORS.coin);
  text(say("name.advice"), W / 2, 222, 18);
  // (the "Let's go!" button is the real button nameGo, on top of the canvas)
  if (nameMissing) text(say("name.missing"), W / 2, 445, 22, "#ff8a9d");
}

function drawScores() {
  drawGrid();
  text(capitals(say("scores.title")), W / 2, 38, 40, COLORS.player);
  for (const t of scoreTabs()) drawSmallButton(t, t.label, 24, t.id === scoreTab);

  const og = scoreTab === "og";
  const rows = og ? topPoints() : topLevels();
  const grey = "rgba(255,255,255,0.65)";
  text(say("scores.player"), 150, 140, 16, grey, "left", 180);
  if (og) {
    text(say("scores.points"), 700, 140, 16, grey, "right", 180);
  } else {
    text(say("scores.no_hit"), 530, 140, 16, grey, "right", 180);
    text(say("scores.time"), 700, 140, 16, grey, "right", 155);
  }

  for (let i = 0; i < TOP_SCORES; i++) {
    const y = 172 + i * 34, row = rows[i];
    const you = row && (arenaNames || samePlayer(row.name, playerName));
    if (you) {
      ctx.fillStyle = "rgba(224,175,14,0.22)";
      ctx.fillRect(84, y - 16, 632, 32);
    }
    const color = you ? COLORS.coin : row ? COLORS.text : "rgba(255,255,255,0.25)";
    text(leftToRight(`${i + 1}.`), 130, y, 21, color, "right");
    text(row ? row.name : "---", 150, y, 21, color, "left", 330);
    if (!row) continue;
    if (og) {
      text(String(row.points), 700, y, 21, color, "right");
    } else {
      text(String(row.count), 530, y, 21, color, "right");
      text(formatTime(row.time), 700, y, 21, color, "right");
    }
  }

  text(say(`scores.${og ? "og" : "levels"}_note${arenaNames ? "_iu" : ""}`), W / 2, 522, 15, grey);
  drawSmallButton(scoreBackButton(), say("scores.back"), 20);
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
  text(capitals(say("pause.title")), W / 2, H / 2 - 70, 56, COLORS.player);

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
  text(say("pause.continue"), b.x + 150, b.y + b.h / 2, 28, COLORS.coin, "center", 138);

  text(say("pause.hint"), W / 2, H / 2 + 95, 17, "rgba(255,255,255,0.7)");
  drawLanguageButton();
}

function drawLevelChoice() {
  drawGrid();
  text(capitals(say("choice.title")), W / 2, 110, 52, COLORS.player);
  text(say("choice.reached", { level: savedLevel + 1, total: LEVELS.length }), W / 2, 170, 22);
  for (const b of levelChoiceButtons()) drawButton(b);
  text(say("choice.hint"), W / 2, 450, 22, COLORS.coin);
  text(say("esc.back"), W / 2, 485, 16, "rgba(255,255,255,0.6)");
  drawSoundHint();
}

function dim() {
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.fillRect(0, 0, W, H);
}

function drawGameOver() {
  dim();
  text(capitals(say("over.title")), W / 2, H / 2 - 70, 60, COLORS.enemy);
  text(say("over.joke"), W / 2, H / 2 - 15, 22);
  text(say("over.score", { score: Math.floor(score), best }), W / 2, H / 2 + 30, 26, COLORS.coin);
  text(say("over.again"), W / 2, H / 2 + 90, 22);
  text(say("esc.back"), W / 2, H / 2 + 125, 16, "rgba(255,255,255,0.6)");
}

function drawLevelIntro() {
  dim();
  const L = level();
  text(capitals(say("intro.world", { n: L.worldNumber, name: worldName(L.world) })), W / 2, H / 2 - 150, 20, COLORS.gem);
  text(say("intro.level", { n: levelIndex + 1, total: LEVELS.length }), W / 2, H / 2 - 118, 20, "rgba(255,255,255,0.7)");
  fitText(levelName(L), W / 2, H / 2 - 65, 52, COLORS.player);
  fitText(levelTask(L), W / 2, H / 2 - 5, 26, COLORS.coin);
  const extras = [];
  if (L.timeLimit) extras.push(say("intro.time", { n: L.timeLimit }));
  extras.push(say("intro.lives", { n: L.lives || SETTINGS.startLives }));
  extras.push(say("intro.strength", { n: strength }));
  text(extras.join("     "), W / 2, H / 2 + 32, 18);
  if (L.hint) fitText(levelHint(L), W / 2, H / 2 + 72, 18, COLORS.gem);
  text(say("intro.start"), W / 2, H / 2 + 125, 22);
  text(say("esc.back"), W / 2, H / 2 + 158, 16, "rgba(255,255,255,0.6)");
}

function drawLevelDone() {
  dim();
  const next = LEVELS[levelIndex + 1];
  text(capitals(say("done.title")), W / 2, H / 2 - 70, 52, COLORS.friend);
  if (enemyHits === 0) text(say("done.no_hits", { time: formatTime(levelTime) }), W / 2, H / 2 - 122, 20, COLORS.coin);
  if (next.worldNumber !== level().worldNumber) {
    text(say("done.new_world", { name: worldName(next.world) }), W / 2, H / 2 - 10, 28, COLORS.gem);
  }
  text(say("done.next", { n: levelIndex + 2, name: levelName(next) }), W / 2, H / 2 + 30, 22);
  const newStrength = strengthFor(levelIndex + 1);
  if (newStrength > strengthFor(levelIndex)) {
    text(say("done.stronger", { n: newStrength }), W / 2, H / 2 + 68, 20, COLORS.strength);
  }
  text(say("done.continue"), W / 2, H / 2 + 115, 22, COLORS.coin);
}

function drawLevelFailed() {
  dim();
  text(capitals(say(failReason)), W / 2, H / 2 - 60, 52, COLORS.enemy);
  fitText(say("fail.level", { n: levelIndex + 1, task: levelTask(level()) }), W / 2, H / 2 + 5, 22, COLORS.text);
  text(say("fail.again"), W / 2, H / 2 + 80, 22, COLORS.coin);
  text(say("esc.back"), W / 2, H / 2 + 115, 16, "rgba(255,255,255,0.6)");
}

function drawWon() {
  dim();
  text(capitals(say("won.title", { n: LEVELS.length })), W / 2, H / 2 - 60, 44, COLORS.coin);
  text(say("won.joke"), W / 2, H / 2 + 5, 24);
  text(say("won.menu"), W / 2, H / 2 + 80, 22);
}

// ---------- IU Arena: trailer demo ----------
// Only when Arena's recorder sets globalThis.IUArenaRecording = true before the game starts.
// The real game plays each shot: the same rules, enemies, coins and screens. Instead of a
// person, a "pilot" moves the pointer and presses the buttons. The clock counts frames and
// the dice have a fixed seed, so every recording is exactly the same. Nothing is saved.
// The shot list is in IU-VIDEO.md.
const DEMO_FPS = 30, DEMO_BPM = 120;
const chaosEvent = name => CHAOS_EVENTS.find(e => e.name === name);
const AVATAR_SQUARE = 0, AVATAR_CRAB = AVATARS.findIndex(a => a.power === "snap");
const levelNumbered = name => LEVELS.findIndex(l => l.name === name);
let demoSpot = null; // where the pilot is pointing
let demoWarming = false; // playing a shot's warm-up (not filmed)

// Steer toward a goal, keeping away from red enemies and purple arrows
function demoSteer(goal, speed = 420, avoid = 1, margin = 30) {
  let gx = goal.x, gy = goal.y;
  if (avoid) {
    const threats = [...(mods.friendlyEnemies ? [] : enemies), ...hunters.filter(h => !(h.dizzy > 0))];
    for (const f of threats) {
      const dx = player.x - f.x, dy = player.y - f.y, d = Math.hypot(dx, dy) || 1;
      if (d < 140) { const k = (140 - d) / 140 * 170 * avoid; gx += dx / d * k; gy += dy / d * k; }
    }
  }
  gx = Math.max(margin, Math.min(W - margin, gx));
  gy = Math.max(margin, Math.min(H - margin, gy));
  if (!demoSpot) demoSpot = { x: player.x, y: player.y };
  const dx = gx - demoSpot.x, dy = gy - demoSpot.y, d = Math.hypot(dx, dy), max = speed / DEMO_FPS;
  if (d > max) { demoSpot.x += dx / d * max; demoSpot.y += dy / d * max; } else { demoSpot.x = gx; demoSpot.y = gy; }
  // The pointer is flipped the same way the game flips it (upside down, flipped controls)
  let x = demoSpot.x, y = demoSpot.y;
  if (mods.flipControls) { x = W - x; y = H - y; }
  if (mods.upsideDown) y = H - y;
  pointer.x = x; pointer.y = y; pointer.active = true;
}
// Wander around the middle (for dodging shots)
const demoWander = f => ({ x: W / 2 + Math.cos(f / 30 * 0.9) * 190, y: H / 2 + Math.sin(f / 30 * 1.3) * 130 });
const nearest = (list, from = player) => list.slice().sort((a, b) =>
  Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y))[0];
const beatFrame = beat => Math.round(beat * DEMO_FPS * 60 / DEMO_BPM);

function demoLevel(name, avatar = AVATAR_SQUARE) {
  avatarIndex = avatar;
  startLevels(levelNumbered(name));
  beginLevel();
}
function demoEndless(avatar = AVATAR_SQUARE) { avatarIndex = avatar; startEndless(); }
function demoGemGoal() { return gems.length ? nearest(gems) : exit; }
// Endless Chaos with a chosen chaos, and the countdown reading what it would in a real game
function demoChaos(name, secondsLeft = SETTINGS.chaosEvery) {
  demoEndless();
  if (name) applyChaos(chaosEvent(name));
  chaosTimer = secondsLeft;
}
// Player World's chaos follows the clock. Set the clock to a moment when the world has this chaos.
function demoWorldClock(name, secondsIn) {
  const every = SETTINGS.chaosEvery * 1000;
  for (let slot = 100000; slot < 100500; slot++) {
    let i = worldChaosIndex(slot);
    if (i === worldChaosIndex(slot - 1)) i = (i + 1) % CHAOS_EVENTS.length;
    if (CHAOS_EVENTS[i].name === name) { demoClock = slot * every + secondsIn * 1000; return; }
  }
}
const snapReach = h => SETTINGS.snapRange + playerSize() / 2 + h.r;

// The shots. warm: seconds played before the shot starts (not filmed), so it opens mid-action.
const DEMO_SCENES = [
  { tag: "chaos-swarm", act: 0, beats: 4, cues: [[0, "engine"], [2, "pass"]],
    action: "Endless Chaos at full speed: Enemy Party! The blue square weaves through a swarm of red enemies.",
    setup() { demoChaos("Enemy Party!", 8); },
    warm: 5, steer: f => demoSteer(demoWander(f + 300)) },
  { tag: "coin-rain", act: 0, beats: 8, cues: [[2, "ring"], [5, "ring"]],
    action: "Coin Rain! The square dashes from coin to coin, scoring while it dodges enemies.",
    setup() { demoChaos("Coin Rain!"); },
    warm: 3, steer: () => demoSteer(coins.length ? nearest(coins) : demoWander(0), 480, 0.7) },
  { tag: "upside-down", act: 1, beats: 8, cues: [[2, "switch"], [6, "skid"]],
    action: "The countdown hits zero and the rules change: the whole world flips upside down, and the square keeps dodging.",
    // The countdown runs out on beat 2, and this time the chaos it picks is Upside Down World
    setup() { demoChaos(null, 4 + 1.05); },
    warm: 4, steer: f => {
      if (f === beatFrame(2)) { applyChaos(chaosEvent("Upside Down World!")); chaosTimer = SETTINGS.chaosEvery; }
      demoSteer(demoWander(f));
    } },
  { tag: "crab-snap", act: 1, beats: 8, cues: [[2, "blade"], [5, "blade"]],
    action: "Playing as the Crab on Pack Hunt: purple arrows hunt it down, and SNAP, its claws knock them away.",
    setup() { demoLevel("Pack Hunt", AVATAR_CRAB); },
    warm: 12, ready: () => hunters.length >= 2 && nearest(hunters) && Math.hypot(nearest(hunters).x - player.x, nearest(hunters).y - player.y) < 260,
    steer: f => {
      // Walk up to the nearest arrow, but stay just inside claw reach, then snap on the beat
      const h = nearest(hunters);
      if (h) {
        const d = Math.hypot(h.x - player.x, h.y - player.y) || 1, keep = snapReach(h) * 0.6;
        demoSteer({ x: h.x + (player.x - h.x) / d * keep, y: h.y + (player.y - h.y) / d * keep }, 420, 0);
      } else demoSteer(demoWander(f));
      if (!demoWarming && (f === beatFrame(2) || f === beatFrame(5))) trySnap();
    } },
  { tag: "confuse-bonk", act: 2, beats: 8, cues: [[1, "switch"], [2, "hit"]],
    action: "Pack Hunt: two purple arrows close in. Confuse! They forget the player, charge at each other and BONK.",
    setup() { demoLevel("Pack Hunt"); },
    warm: 6, ready: () => hunters.length >= 2,
    steer: f => { if (f === beatFrame(1)) confuseArrows(); demoSteer(demoWander(f)); } },
  { tag: "world-door", act: 2, beats: 8, cues: [[4, "pass"]],
    action: "Player World, during Giant You!: the big square crosses The Plaza and walks through the glowing door into the Lava Room.",
    setup() { demoWorldClock("Giant You!", 1); avatarIndex = AVATAR_SQUARE; startWorld(); player.x = 180; },
    warm: 1, steer: f => room.col === 1
      ? demoSteer(f < beatFrame(1) ? { x: 300, y: H / 2 } : { x: W + 20, y: H / 2 }, 300, 0.3, -40)
      : demoSteer(demoWander(f), 300) },
  { tag: "gem-dash", act: 3, beats: 10, cues: [[1, "ring"], [3, "ring"], [4, "ring"], [7, "finish"]],
    action: "Levels mode, Gem Hunt: the square races from gem to gem, the portal opens, it dives in: LEVEL COMPLETE, with a confetti blast.",
    setup() { demoLevel("Gem Hunt"); },
    warm: 0, steer: () => demoSteer(demoGemGoal(), 520, 0.5) },
];

function startDemoRecorder() {
  muted = true;
  playerName = "Demo";
  const out = document.createElement("canvas");
  out.width = 1280; out.height = 720;
  const octx = out.getContext("2d");
  let cur = null; // the shot being filmed: { index, frame }

  // Set up a shot from scratch: the same seed and clock every time
  function setupScene(index) {
    const scene = DEMO_SCENES[index];
    demoDice = seededDice(1000 + index * 7919);
    demoClock = 1e9 + index * 1e6;
    for (const k in keys) keys[k] = false;
    pointer.active = false;
    demoSpot = null;
    paused = false;
    confetti = [];
    scene.setup();
    // Play the warm-up (not filmed). The pilot can't lose a life here.
    // Warm-up frames count up to 0 from below, so "on beat 2" only happens on film.
    const most = Math.round((scene.warm || 0) * DEMO_FPS);
    demoWarming = true;
    for (let k = 0; k < most && !(scene.ready && k > DEMO_FPS && scene.ready()); k++) {
      invincible = Math.max(invincible, 0.2);
      tick(scene, k - most);
    }
    demoWarming = false;
    demoSpot = demoSpot || { x: player.x, y: player.y };
    cur = { index, frame: -1 };
  }
  function tick(scene, f) {
    demoClock += 1000 / DEMO_FPS;
    if (state === "play") scene.steer(f);
    update(1 / DEMO_FPS);
  }

  globalThis.IUArenaDemo = {
    bpm: DEMO_BPM,
    music: "Upbeat chiptune-pop instrumental at 120 BPM: bouncy square-wave lead, punchy drums and bass. " +
           "Starts at full energy, gets wobbly and playful when the rules flip, builds up through the gem dash " +
           "and ends on a big bright party-popper chord.",
    scenes: DEMO_SCENES.map(s => ({ tag: s.tag, act: s.act, beats: s.beats, action: s.action, cues: s.cues })),
    async draw(sceneIndex, frameIndex, frameCount) {
      const scene = DEMO_SCENES[sceneIndex];
      if (!scene) throw new Error("no such scene");
      // Frames come in order. If not (or it's a new shot), replay the shot from its start.
      if (!cur || cur.index !== sceneIndex || frameIndex <= cur.frame) setupScene(sceneIndex);
      while (cur.frame < frameIndex) { cur.frame++; tick(scene, cur.frame); }
      draw();
      // The game is 4:3; the film is 16:9. Put the game in the middle, on the game's dark color.
      octx.fillStyle = "#0b0a12";
      octx.fillRect(0, 0, 1280, 720);
      octx.drawImage(canvas, 160, 0, 960, 720);
      return out;
    },
  };
}

// ---------- IU Arena: playing or not ----------
// Arena counts play time while this says "true": playing and not paused.
// Menus, the name page, pause and the end screens are "false".
let playingFlag = null;
function updatePlayingFlag() {
  const playing = state === "play" && !paused;
  if (playing === playingFlag) return;
  playingFlag = playing;
  document.documentElement.dataset.iuPlaying = String(playing);
}

// ---------- IU Arena: test hooks ----------
// Arena calls these to check the game reacts and saves. They only look at the real game.
function progressText() {
  return `level ${savedLevel + 1}, best ${best}, avatar ${avatarIndex}`;
}
globalThis.IUArenaTest = {
  // Which screen you're on (and the avatar picked on the menu): changes when you press things
  state() { return `${state}${langOpen ? " language" : ""}${paused ? " paused" : ""} ${mode} avatar ${avatarIndex}`; },
  // Save the progress now, and say what was saved
  // (Off Arena every change is already saved the moment it happens.)
  // Only what this tab really changed is written, so an old tab can't undo newer progress.
  async save() {
    if (!iu) return progressText();
    await saveReady;
    const revBefore = arenaSave.rev;
    await writeArenaSave();
    while (arenaSave.writing) await arenaSave.writing; // and any save that was already on its way
    // Wait for IU to say the save arrived
    for (let i = 0; i < 50 && typeof iu.on === "function" && arenaSave.rev === revBefore; i++) {
      await new Promise(r => setTimeout(r, 100));
    }
    return progressText();
  },
  // The progress the game has loaded (a fresh window should show the same as the last save)
  async progress() { await saveReady; return progressText(); },
  // Switch the language the way a player does: pause (or go to the menu), open the language
  // page, pick one. Nothing is saved. Finishes once the new words are on screen.
  async setLanguage(code) {
    if (!LANGUAGE_CHOICES.includes(code)) throw new Error("no such language: " + code);
    if (state === "play") { if (!paused) togglePause(); }
    else if (state !== "menu" && state !== "name") handleKey("escape");
    openLanguages();
    languageButtons().find(b => b.code === code).action(false);
    draw();
    updatePlayingFlag();
    // The browser shows what was drawn on its next frame (or carry on if the page is hidden)
    await new Promise(done => { requestAnimationFrame(() => requestAnimationFrame(done)); setTimeout(done, 300); });
    return lang;
  },
};

// ---------- Main loop ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (languageChoice === "auto") updateLanguage(); // Auto keeps following Arena or the browser
  update(dt);
  draw();
  updatePlayingFlag();
  requestAnimationFrame(loop);
}
loadLanguage();
if (recording) {
  startDemoRecorder(); // Arena's trailer recorder drives the game itself, frame by frame
} else {
  showNamePage(); // the game opens on the code name page
  updatePlayingFlag();
  requestAnimationFrame(loop);
}
