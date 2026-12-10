// =====================================================================
//  FOXFIRE
//  Walk the halls of Foxfire in 3D, seeing through your own eyes.
//  Collect floating coins for points, finish each level's mission,
//  then take the stairs to the next level. After the six school levels
//  you head outside to the Elite towers and the glass pyramid.
//
//  A fan game. Foxfire and its levels come from the
//  Keeper of the Lost Cities books by Shannon Messenger.
// =====================================================================


// ============ SETTINGS — change these numbers! ============
const SETTINGS = {
  moveSpeed: 2.8,       // how fast you walk (tiles per second)
  turnSpeed: 2.6,       // how fast the arrow keys turn you
  dragTurn: 0.006,      // how much dragging the mouse or your finger turns you
  fov: 0.66,            // how wide you can see (bigger = wider)
  viewDistance: 14,     // how far you see before the halls fade
  coinPoints: 10,       // points for a coin
  itemPoints: 50,       // points for a mission item (like a crystal)
  missionPoints: 200,   // bonus points for finishing a mission
  laserOff: 1.3,        // seconds a laser trap is off (lower = harder)
  laserOn: 1.1,         // seconds a laser trap is on
};


// ============ THE LEVELS ============
// kind: "school" (halls, classrooms and lockers), "outside", "tower" (Elite levels),
//       "pyramid" (a floor of the glass pyramid) or "office" (the principal's office).
// Each has its colors (walls, trim, floor, ceiling) and a mission:
//   items: find every item ("crystal", "key", "egg", "star", "flame" or "horseshoe"; one color each)
//   coins: collect this many coins
//   stink: drop the stinkbomb on the principal's desk
// A mission with none of these is just "find the way on".
// lasers / holes = how many traps. cells = how big a tower maze is. size = how big a pyramid floor is.
const CRYSTAL_COLORS = ["#39ff6a", "#ff3b4a", "#ff9a2e", "#b45cff", "#ff6ec7"]; // green, red, orange, purple, pink

const LEVELS = [
  { kind: "school", title: "Level 1: Gremlin", name: "Gremlin", colors: "Black / Onyx", motto: "Curious & capable",
    wall: "#34343e", trim: "#9a9ab0", floor: "#0b0b0f", ceiling: "#16161d", glow: "#c9c9de",
    mission: { text: "Find the 5 leaping crystals",
               items: { kind: "crystal", label: "Leaping crystals", colors: CRYSTAL_COLORS } } },

  { kind: "school", title: "Level 2: Halcyon", name: "Halcyon", colors: "Blue / Sapphire", motto: "Calm & steadfast",
    wall: "#1f45a3", trim: "#7aa2ff", floor: "#06112b", ceiling: "#0c1d4a", glow: "#8fb2ff",
    mission: { text: "Collect 20 coins", coins: 20 } },

  { kind: "school", title: "Level 3: Mastodon", name: "Mastodon", colors: "Orange / Amber", motto: "Clever & cooperative",
    wall: "#a8581b", trim: "#ffbf5e", floor: "#231103", ceiling: "#3a1d08", glow: "#ffc46b",
    mission: { text: "Find the 4 amber keys",
               items: { kind: "key", label: "Amber keys", colors: ["#ffb020", "#ffcf4a", "#ff9a1f", "#ffd77a"] } } },

  { kind: "school", title: "Level 4: Dragon", name: "Dragon", colors: "Green / Emerald", motto: "Adaptable & cunning",
    wall: "#16703c", trim: "#5ff09a", floor: "#041a0c", ceiling: "#0a2c16", glow: "#6dffa8",
    mission: { text: "Find the 6 dragon eggs",
               items: { kind: "egg", label: "Dragon eggs",
                        colors: ["#59e08b", "#2fbf9f", "#a6f04a", "#3fd7d0", "#7be35a", "#c4ff7a"] } } },

  { kind: "school", title: "Level 5: Saber-Toothed Tiger", name: "Saber-Toothed Tiger", colors: "Red / Ruby", motto: "Bold & calculating",
    wall: "#931d2c", trim: "#ff6b7d", floor: "#22040a", ceiling: "#3a0a12", glow: "#ff7d8e",
    mission: { text: "Find the 5 ruby stars and collect 15 coins", coins: 15,
               items: { kind: "star", label: "Ruby stars", colors: ["#ff3b4a", "#ff5a6a", "#e8233a", "#ff7a86", "#ff2d55"] } } },

  { kind: "school", title: "Level 6: Yeti", name: "Yeti", colors: "White / Diamond", motto: "Earnest & fearless",
    wall: "#dfe8f2", trim: "#ffffff", floor: "#8ea4b8", ceiling: "#c3d3e2", glow: "#ffffff",
    mission: { text: "Find the 5 leaping crystals and collect 25 coins", coins: 25,
               items: { kind: "crystal", label: "Leaping crystals", colors: CRYSTAL_COLORS } } },

  { kind: "outside", stage: 1, title: "Outside Foxfire", name: "Outside", colors: "A sunny day", motto: "Head for the Gold Tower",
    wall: "#2f7d3a", trim: "#5fbf5a", floor: "#6db85c", ceiling: "#8fd3ff", glow: "#ffffff",
    mission: { text: "Walk to the Gold Tower door" } },

  { kind: "tower", title: "Elite Level 7: Flareadon", name: "Flareadon", colors: "Gold Tower", motto: "Resolute & enduring",
    wall: "#b8860b", trim: "#ffe27a", floor: "#241904", ceiling: "#3a2a08", glow: "#ffd84a",
    cells: 11, lasers: 7,
    mission: { text: "Find the 6 golden flames and collect 30 coins", coins: 30,
               items: { kind: "flame", label: "Golden flames",
                        colors: ["#ffd84a", "#ffb020", "#ffe27a", "#ff9a1f", "#ffc83a", "#fff0a0"] } } },

  { kind: "tower", title: "Elite Level 8: Unicorn", name: "Unicorn", colors: "Silver Tower", motto: "Noble & gentle",
    wall: "#8e99a8", trim: "#eef3fb", floor: "#161a21", ceiling: "#262c36", glow: "#e9f1ff",
    cells: 12, lasers: 10,
    mission: { text: "Find the 6 silver horseshoes and collect 35 coins", coins: 35,
               items: { kind: "horseshoe", label: "Silver horseshoes",
                        colors: ["#e9f1ff", "#c9d3e0", "#f5f8ff", "#b8c4d4", "#dfe8f5", "#ffffff"] } } },

  { kind: "outside", stage: 2, title: "Outside Foxfire", name: "Outside", colors: "The Elite levels are done!", motto: "Now sneak into the Glass Pyramid",
    wall: "#2f7d3a", trim: "#5fbf5a", floor: "#6db85c", ceiling: "#8fd3ff", glow: "#ffffff",
    mission: { text: "Walk to the Glass Pyramid door" } },

  { kind: "pyramid", floorNumber: 1, title: "The Glass Pyramid: Floor 1", name: "The Glass Pyramid", colors: "Glass & gold", motto: "Watch out for traps!",
    wall: "#f2f5fa", trim: "#e8c25a", floor: "#cfd8e3", ceiling: "#ffffff", glow: "#ffd84a",
    size: 21, lasers: 5, holes: 5,
    mission: { text: "Find the stairs up. Watch out for lasers and holes!" } },

  { kind: "pyramid", floorNumber: 2, title: "The Glass Pyramid: Floor 2", name: "The Glass Pyramid", colors: "Glass & gold", motto: "The holes drop you to floor 1!",
    wall: "#f2f5fa", trim: "#e8c25a", floor: "#cfd8e3", ceiling: "#ffffff", glow: "#ffd84a",
    size: 17, lasers: 6, holes: 6,
    mission: { text: "Find the stairs up. Watch out for lasers and holes!" } },

  { kind: "pyramid", floorNumber: 3, title: "The Glass Pyramid: Floor 3", name: "The Glass Pyramid", colors: "Glass & gold", motto: "Almost at the top...",
    wall: "#f2f5fa", trim: "#e8c25a", floor: "#cfd8e3", ceiling: "#ffffff", glow: "#ffd84a",
    size: 13, lasers: 6, holes: 5,
    mission: { text: "Find the stairs up. Watch out for lasers and holes!" } },

  { kind: "office", title: "The Principal's Office", name: "The Principal's Office", colors: "Very, very fancy", motto: "Shhh...",
    wall: "#5b2a1a", trim: "#e8c25a", floor: "#2e1510", ceiling: "#f3ead6", glow: "#ffd84a",
    mission: { text: "Drop the stinkbomb on the principal's desk, then get outside!", stink: true } },
];


// ============ THE SCHOOL — classrooms, the library and lockers ============
// Each classroom has a chalkboard, desks, a teacher's desk and something for its subject.
// prop can be "cauldron", "globe", "starOrb", "tank", "bookPile" or "crystalOrb".
const CLASSROOMS = [
  { name: "Alchemy",                 prop: "cauldron" },
  { name: "Elvin History",           prop: "globe" },
  { name: "Universe Studies",        prop: "starOrb" },
  { name: "Multispeciesial Studies", prop: "tank" },
  { name: "Linguistics",             prop: "bookPile" },
  { name: "Metaphysics",             prop: "crystalOrb" },
];
const SCHOOL = {
  classroomsPerLevel: [2, 2, 3, 3, 3, 2], // how many classrooms on levels 1 to 6
  libraryOnLevel: 6,                       // the level with the big library
  cafeteriaOnLevel: 1,                     // the level with the cafeteria
  lockerChance: 0.3,                       // how many hall walls are lockers (0 to 1)
};
// The Elite towers have classrooms and a common room (with a fireplace) too
const ELITE = {
  classroomsPerTower: 2,
};
// What you might find when you open a locker
const LOCKER_SURPRISES = [
  "Just your school books. Better not forget them!",
  "A stack of Alchemy books. Heavy!",
  "Books... and a crumpled note.",
  "Books, and one lonely sock.",
  "Books, and someone's forgotten homework!",
  "Books, and an old lunch. Ew!",
  "A history book with a drawing of a dragon in it. Nice!",
];


// ============ SOUNDS — change the beeps! ============
// Each sound is a list of notes: [frequency (Hz), length (seconds), slide to (optional)].
// A frequency of 0 is a short silence. Extras: volume (1 = normal), echo (plays it again, softer).
const SOUNDS = {
  volume: 0.25,
  start:   { wave: "sine",     echo: true, notes: [[784, 0.1], [1047, 0.1], [1568, 0.3]] },
  coin:    { wave: "sine",     echo: true, volume: 1.2, notes: [[1568, 0.05], [2093, 0.22]] },              // a little bell
  item:    { wave: "triangle", echo: true, notes: [[1047, 0.05], [1319, 0.05], [1568, 0.05], [2093, 0.05], [2637, 0.25]] }, // magic sparkle
  mission: { wave: "triangle", echo: true, notes: [[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.12], [0, 0.06], [784, 0.1], [1047, 0.4]] },
  locked:  { wave: "sawtooth", volume: 0.45, notes: [[140, 0.12, 120], [0, 0.05], [110, 0.22, 90]] },
  stairs:  { wave: "sine",     echo: true, notes: [[1200, 0.7, 150], [0, 0.05], [523, 0.1], [784, 0.3]] }, // whoosh, then a chime
  step:    { wave: "triangle", volume: 0.5, notes: [[95, 0.06, 60]] },                                  // a soft footstep
  locker:  { wave: "square",   volume: 0.35, notes: [[260, 0.06, 520], [0, 0.03], [200, 0.1, 160]] },  // a squeaky metal door
  door:    { wave: "sine",     volume: 0.5, notes: [[300, 0.25, 600]] },                                // a door sliding open
  zap:     { wave: "sawtooth", volume: 0.6, notes: [[1400, 0.18, 200], [0, 0.04], [900, 0.12, 150]] }, // a laser zap
  fall:    { wave: "sine",     echo: true, notes: [[1000, 1.0, 70]] },                                  // falling down a hole
  stink:   { wave: "square",   volume: 0.7, notes: [[110, 0.15, 95], [100, 0.2, 75], [90, 0.4, 50]] },  // pffffft!
  win:     { wave: "triangle", echo: true, notes: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.2], [0, 0.05], [988, 0.1], [1047, 0.1], [1319, 0.5]] },
};

// ============ MUSIC — background music for each level ============
// The music plays chords in a loop. Each chord is three notes (MIDI numbers: 60 = middle C).
// tempo = beats per minute. sparkle = extra high twinkly notes. One tune for each level above.
const MUSIC = {
  volume: 0.6,  // 0 = no music, 1 = loud
  title:  { tempo: 72,  chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]] },
  levels: [
    { tempo: 76,  chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]] },  // Gremlin: mysterious
    { tempo: 68,  chords: [[50, 54, 57], [47, 50, 54], [55, 59, 62], [57, 61, 64]] },  // Halcyon: calm
    { tempo: 88,  chords: [[53, 57, 60], [50, 53, 57], [46, 50, 53], [48, 52, 55]] },  // Mastodon: warm and clever
    { tempo: 96,  chords: [[52, 55, 59], [50, 54, 57], [48, 52, 55], [50, 54, 57]] },  // Dragon: adventurous
    { tempo: 108, chords: [[48, 51, 55], [44, 48, 51], [51, 55, 58], [46, 50, 53]] },  // Saber-Toothed Tiger: bold
    { tempo: 64,  sparkle: true, chords: [[55, 59, 62], [52, 55, 59], [48, 52, 55], [50, 54, 57]] }, // Yeti: snowy
    { tempo: 92,  chords: [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]] },  // Outside: sunny
    { tempo: 100, chords: [[50, 54, 57], [55, 59, 62], [57, 61, 64], [50, 54, 57]] },  // Gold Tower: heroic
    { tempo: 84,  sparkle: true, chords: [[57, 61, 64], [54, 57, 61], [50, 54, 57], [52, 56, 59]] }, // Silver Tower: noble
    { tempo: 92,  chords: [[48, 52, 55], [53, 57, 60], [55, 59, 62], [48, 52, 55]] },  // Outside again
    { tempo: 112, chords: [[52, 55, 59], [48, 52, 55], [50, 54, 57], [47, 51, 54]] },  // Pyramid: tense
    { tempo: 116, chords: [[52, 55, 59], [48, 52, 55], [50, 54, 57], [47, 51, 54]] },
    { tempo: 120, chords: [[52, 55, 59], [48, 52, 55], [50, 54, 57], [47, 51, 54]] },
    { tempo: 80,  chords: [[48, 51, 55], [46, 50, 53], [44, 48, 51], [43, 47, 50]] },  // Principal's office: sneaky
  ],
};


// =====================================================================
//  GAME ENGINE
// =====================================================================

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;
const COL_W = 2;              // each ray draws a strip this many pixels wide
const RAYS = W / COL_W;
const zBuffer = new Float32Array(RAYS); // how far away the wall is in each strip

// state: "title", "intro" (level card), "play", "won"
let state = "title";
let paused = false;
let levelIndex = 0;
let map = null;               // the current level: walls, coins, items, exits, traps, furniture
let px = 1.5, py = 1.5, ang = 0; // where you are and which way you face
let points = 0;
let coinsGot = 0, itemsGot = 0, missionDone = false, stinkDropped = false;
let message = { text: "", t: 0, color: "#fff" };
let best = loadNumber("foxfire-best");
let stepTimer = 0;       // time until the next footstep sound
let currentRoom = -1;    // which classroom you're in (-1 = the halls)
let lockerTarget = null; // the locker in front of you that you can open
let stinkTarget = false; // standing at the principal's desk with the stinkbomb
let zapWait = 0;         // a moment of safety after a laser zaps you
let levelStartPoints = 0; // your points when this level began (for Restart level)
let eyeZ = 0.5;
let lookY = 0;   // looking down (less than 0) or up (more than 0) on the stairs, in pixels          // how high your eyes are (0 = floor, 1 = ceiling). Changes as you walk down or up stairs.
let walk = null;         // walking down the stairs (or through a door) to the next level
let fadeIn = 0;          // the screen fading in when you arrive on a new level
let cam = {};            // which way the camera faces, for drawing the stairs

const PYRAMID_FIRST = LEVELS.findIndex(L => L.kind === "pyramid"); // where holes drop you

function level() { return LEVELS[levelIndex]; }

// ---------- Colors ----------
function rgbOf(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function css(c, k = 1) { return `rgb(${c[0] * k | 0},${c[1] * k | 0},${c[2] * k | 0})`; }


// =====================================================================
//  BUILDING THE LEVELS
// =====================================================================

// What each square of a level can be
const HALL = 0, WALL = 1, LOCKER = 2, SHELF = 3, BOARD = 4, BANNER = 5,
      DOOR = 6, GLASS = 7, HEDGE = 8, FANCY = 9, PAINTING = 10, COUNTER = 11, FIREPLACE = 12;
const passable = v => v === HALL || v === DOOR; // you can walk through halls and (open) doors
const keyOf = (x, y) => x + "," + y;

// The same "random" numbers every time for a level, so each level always looks the same
function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rand) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
}

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// How many steps every square is from (sx, sy), going around anything in "blocked"
function stepsFrom(grid, sx, sy, blocked = new Set()) {
  const dist = grid.map(row => row.map(() => -1));
  dist[sy][sx] = 0;
  const queue = [[sx, sy]];
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy;
      if (grid[ny] && passable(grid[ny][nx]) && dist[ny][nx] < 0 && !blocked.has(keyOf(nx, ny))) {
        dist[ny][nx] = dist[y][x] + 1;
        queue.push([nx, ny]);
      }
    }
  }
  return dist;
}

// A maze of halls, with some extra gaps so the halls loop around
function makeMaze(cells, rand) {
  const size = cells * 2 + 1;
  const grid = Array.from({ length: size }, () => new Array(size).fill(WALL));
  const seen = new Set(["0,0"]);
  const stack = [[0, 0]];
  grid[1][1] = HALL;
  while (stack.length) {
    const [cx, cy] = stack[stack.length - 1];
    const options = DIRS.filter(([dx, dy]) => {
      const nx = cx + dx, ny = cy + dy;
      return nx >= 0 && ny >= 0 && nx < cells && ny < cells && !seen.has(keyOf(nx, ny));
    });
    if (!options.length) { stack.pop(); continue; }
    const [dx, dy] = options[Math.floor(rand() * options.length)];
    const nx = cx + dx, ny = cy + dy;
    seen.add(keyOf(nx, ny));
    grid[cy * 2 + 1 + dy][cx * 2 + 1 + dx] = HALL;
    grid[ny * 2 + 1][nx * 2 + 1] = HALL;
    stack.push([nx, ny]);
  }
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      if (grid[y][x] !== WALL) continue;
      const across = !grid[y][x - 1] && !grid[y][x + 1] && grid[y - 1][x] && grid[y + 1][x];
      const down = !grid[y - 1][x] && !grid[y + 1][x] && grid[y][x - 1] && grid[y][x + 1];
      if ((across || down) && rand() < 0.18) grid[y][x] = HALL;
    }
  }
  return grid;
}

// A fresh, empty level for the builders below to fill in
function newMap(grid) {
  return {
    grid, size: grid.length,
    roomAt: grid.map(row => row.map(() => -1)), rooms: [],
    decor: [], items: [], coins: [], exits: [], lasers: [], holes: [], scenery: [],
    doors: new Map(), opened: new Set(), reserved: new Set(),
    start: { x: 1.5, y: 1.5 }, startAngle: 0, outdoor: false, desk: null,
  };
}

function addDecor(m, rand, x, y, kind, solid, r = 0.32, wide = false) {
  m.decor.push({ x: x + 0.5, y: y + 0.5, kind, solid, r, wide, phase: rand() * 6 });
}

function buildLevel(index) {
  const L = LEVELS[index];
  const rand = seededRandom(1234 + index * 977);
  const m = L.kind === "school"  ? buildSchool(index, L, rand)
          : L.kind === "tower"   ? buildTower(index, L, rand)
          : L.kind === "outside" ? buildOutside(index, L, rand)
          : L.kind === "pyramid" ? buildPyramid(index, L, rand)
          : buildOffice(index, L, rand);
  setExitDirections(m);
  placeCoinsAndItems(m, L, rand);
  return m;
}

// The exit you're heading for: stairs, a tower door, the way outside...
function addExit(m, x, y, label, to, opts = {}) {
  m.exits.push(Object.assign({ x: x + 0.5, y: y + 0.5, label, to, needsMission: true, locked: false, lockedText: "" }, opts));
  m.reserved.add(keyOf(x, y));
}

// Which way each exit faces: away from the way you walk up to it. Stairs go that way.
// style: "down" or "up" for stairs, "door" for doors (the way outside, the tower and pyramid doors)
function setExitDirections(m) {
  const dist = stepsFrom(m.grid, Math.floor(m.start.x), Math.floor(m.start.y));
  for (const ex of m.exits) {
    const gx = Math.floor(ex.x), gy = Math.floor(ex.y);
    let best = null;
    for (const [dx, dy] of DIRS) {
      const d = dist[gy + dy] && dist[gy + dy][gx + dx];
      if (d >= 0 && (best === null || d < best.d)) best = { d, dx, dy };
    }
    ex.dir = best ? [-best.dx, -best.dy] : [0, 1];
    ex.style = /DOWN/.test(ex.label) ? "down" : /UP|TOP/.test(ex.label) ? "up" : "door";
  }
}

// The furthest open square: a long walk, and far away across the map too
// Stairs go at the end of a hallway (a dead end) when there is one, so they're a real stairwell
function furthest(grid, dist, onlyCenters) {
  let best = null, bestEnd = null;
  for (let y = 0; y < grid.length; y++) for (let x = 0; x < grid.length; x++) {
    if (grid[y][x] !== HALL || dist[y][x] < 0) continue;
    if (onlyCenters && (x % 2 === 0 || y % 2 === 0)) continue;
    const score = dist[y][x] + 2 * (x + y);
    if (!best || score > best.score) best = { x, y, score };
    const ways = DIRS.filter(([dx, dy]) => grid[y + dy] && passable(grid[y + dy][x + dx])).length;
    if (ways === 1 && (!bestEnd || score > bestEnd.score)) bestEnd = { x, y, score };
  }
  return bestEnd || best;
}

// ----- Rooms: classrooms, the library, the cafeteria and the common room -----
// plan: a list of rooms to dig out of the halls, each { type, cw, ch (size in maze cells), subject? }
function digRooms(m, cells, rand, plan) {
  const { grid, roomAt, rooms } = m;
  const names = { library: "The Library", cafeteria: "The Cafeteria", common: "The Common Room" };
  for (const p of plan) {
    for (let tries = 0; tries < 500; tries++) {
      const cx = Math.floor(rand() * (cells - p.cw + 1)), cy = Math.floor(rand() * (cells - p.ch + 1));
      if (cx <= 1 && cy <= 1) continue; // keep the start clear
      const clash = rooms.some(r => cx < r.cx + r.cw + 1 && cx + p.cw + 1 > r.cx && cy < r.cy + r.ch + 1 && cy + p.ch + 1 > r.cy);
      if (clash) continue;
      const room = {
        type: p.type, cx, cy, cw: p.cw, ch: p.ch,
        x0: cx * 2 + 1, y0: cy * 2 + 1, x1: (cx + p.cw - 1) * 2 + 1, y1: (cy + p.ch - 1) * 2 + 1,
        name: names[p.type] || `${p.subject.name} classroom`,
        prop: p.subject && p.subject.prop,
      };
      for (let y = room.y0; y <= room.y1; y++) for (let x = room.x0; x <= room.x1; x++) {
        grid[y][x] = HALL;
        roomAt[y][x] = rooms.length;
      }
      rooms.push(room);
      break;
    }
  }

  // The walls of each room
  for (const r of rooms) {
    const xc = (r.x0 + r.x1) / 2;
    if (r.type === "library") {
      for (const y of [r.y0 + 2, r.y0 + 4]) { // rows of bookshelves to walk between
        if (y >= r.y1) continue;
        for (let x = r.x0 + 1; x <= r.x1 - 1; x++) if (x !== xc) { grid[y][x] = SHELF; roomAt[y][x] = -1; }
      }
      for (let y = r.y0 - 1; y <= r.y1 + 1; y++) for (let x = r.x0 - 1; x <= r.x1 + 1; x++) {
        if (grid[y][x] === WALL) grid[y][x] = SHELF; // bookshelves all the way around the walls
      }
    } else if (r.type === "cafeteria") {
      for (let x = r.x0; x <= r.x1; x++) if (grid[r.y0 - 1][x] === WALL) grid[r.y0 - 1][x] = COUNTER; // the lunch counter
    } else if (r.type === "common") {
      // A fireplace in the middle of a wall (whichever wall has room), with bookshelves beside it
      const spots = [];
      for (let x = r.x0; x <= r.x1; x++) spots.push([x, r.y0 - 1], [x, r.y1 + 1]);
      for (let y = r.y0; y <= r.y1; y++) spots.push([r.x0 - 1, y], [r.x1 + 1, y]);
      spots.sort((a, b) => Math.abs(a[0] - xc) - Math.abs(b[0] - xc));
      const fire = spots.find(([x, y]) => grid[y][x] === WALL);
      if (fire) grid[fire[1]][fire[0]] = FIREPLACE;
      for (let x = r.x0; x <= r.x1; x++) if (grid[r.y0 - 1][x] === WALL) grid[r.y0 - 1][x] = SHELF;
    } else {
      for (let x = r.x0 + 1; x <= r.x1 - 1; x++) if (grid[r.y0 - 1][x] === WALL) grid[r.y0 - 1][x] = BOARD; // chalkboard
    }
  }

  // Doors: every hall that leads into a room gets a door, which slides open when you walk up
  for (const r of rooms) {
    const ring = [];
    for (let x = r.x0; x <= r.x1; x++) ring.push([x, r.y0 - 1], [x, r.y1 + 1]);
    for (let y = r.y0; y <= r.y1; y++) ring.push([r.x0 - 1, y], [r.x1 + 1, y]);
    for (const [x, y] of ring) {
      if (isOpenHall(m, x, y)) { grid[y][x] = DOOR; m.doors.set(keyOf(x, y), { open: 0, wasOpening: false }); }
    }
  }
}

// A hall square (not inside a room)
function isOpenHall(m, x, y) {
  return x >= 0 && y >= 0 && x < m.size && y < m.size && m.grid[y][x] === HALL && m.roomAt[y][x] < 0;
}

// Desks, tables, sofas and everything else inside the rooms
function furnishRooms(m, rand) {
  const grid = m.grid;
  const isDoor = (r, x, y) =>
    (x === r.x0 && grid[y][x - 1] === DOOR) || (x === r.x1 && grid[y][x + 1] === DOOR) ||
    (y === r.y0 && grid[y - 1][x] === DOOR) || (y === r.y1 && grid[y + 1][x] === DOOR);
  const taken = new Set();
  const free = (r, x, y) => !taken.has(keyOf(x, y)) && !m.reserved.has(keyOf(x, y)) && !isDoor(r, x, y) && grid[y][x] === HALL;
  const add = (x, y, kind, solid, rr, wide) => { addDecor(m, rand, x, y, kind, solid, rr, wide); if (solid) taken.add(keyOf(x, y)); };
  const edgesOf = r => {
    const edges = [[r.x1, r.y1], [r.x0, r.y1], [r.x1, r.y0], [r.x0, r.y0]];
    for (let x = r.x0; x <= r.x1; x++) edges.push([x, r.y1], [x, r.y0]);
    for (let y = r.y0; y <= r.y1; y++) edges.push([r.x0, y], [r.x1, y]);
    return edges;
  };

  for (const r of m.rooms) {
    const xc = (r.x0 + r.x1) / 2, yc = (r.y0 + r.y1) / 2;
    if (r.type === "library") {
      let tables = 0;
      const spots = [[r.x0 + 2, r.y0 + 1], [r.x1 - 2, r.y0 + 5], [r.x1 - 2, r.y0 + 1], [r.x0 + 2, r.y0 + 5],
                     [r.x0 + 2, r.y1], [r.x1 - 2, r.y1], [r.x0 + 2, r.y0], [r.x1 - 2, r.y0]];
      for (const [x, y] of spots) {
        if (tables < 4 && y <= r.y1 && free(r, x, y)) { add(x, y, "readingTable", true, 0.42, true); add(x, y, "lamp", false); tables++; }
      }
      add(xc, yc, "lamp", false);
    } else if (r.type === "cafeteria") {
      // Long lunch tables in rows, with walkways between them
      for (let y = r.y0 + 1; y < r.y1; y += 2) {
        for (let x = r.x0 + 2; x <= r.x1 - 2; x += 4) if (free(r, x, y)) add(x, y, "lunchTable", true, 0.5, true);
      }
      let bins = 0;
      for (const [x, y] of edgesOf(r)) if (bins < 2 && free(r, x, y) && (x === r.x0 || x === r.x1)) { add(x, y, "trashCan", true, 0.2); bins++; }
      for (let x = r.x0 + 2; x <= r.x1 - 2; x += 4) add(x, Math.floor(yc), "lamp", false);
    } else if (r.type === "common") {
      // A cozy room: sofas around a coffee table, beanbags and plants
      if (free(r, xc, r.y0 + 1)) add(xc, r.y0 + 1, "coffeeTable", true, 0.35, true);
      for (const [x, y] of [[xc - 1, r.y0 + 1], [xc + 1, r.y0 + 1], [xc, r.y1]]) if (free(r, x, y)) add(x, y, "sofa", true, 0.45, true);
      let extras = 0;
      for (const [x, y] of edgesOf(r)) {
        if (extras >= 3 || !free(r, x, y)) continue;
        add(x, y, extras === 0 ? "plant" : "beanbag", true, 0.3);
        extras++;
      }
      add(xc, Math.floor(yc), "lamp", false);
    } else {
      // A classroom: desks in rows, the teacher's desk, and something for the subject
      for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) {
        if ((x - r.x0) % 2 === 1 && (y - r.y0) % 2 === 1 && free(r, x, y)) add(x, y, "desk", true);
      }
      if (grid[r.y0 - 1][xc] !== HALL && grid[r.y0 - 1][xc] !== DOOR && free(r, xc, r.y0)) add(xc, r.y0, "teacherDesk", true, 0.38, true);
      for (const [x, y] of edgesOf(r)) if (free(r, x, y)) { add(x, y, r.prop, true, 0.3); break; }
      add(xc, Math.floor(yc), "lamp", false);
    }
  }
}

// ----- School levels 1 to 6: halls, classrooms with doors, the library, the cafeteria, lockers -----
function buildSchool(index, L, rand) {
  const cells = 8 + index;
  const m = newMap(makeMaze(cells, rand));
  const grid = m.grid;

  const plan = [];
  if (index + 1 === SCHOOL.libraryOnLevel) plan.push({ type: "library", cw: 5, ch: 4 });
  if (index + 1 === SCHOOL.cafeteriaOnLevel) plan.push({ type: "cafeteria", cw: 5, ch: 3 });
  const subjects = CLASSROOMS.slice();
  shuffle(subjects, rand);
  for (let i = 0; i < (SCHOOL.classroomsPerLevel[index] || 2); i++) {
    plan.push({ type: "class", cw: 3, ch: rand() < 0.5 ? 2 : 3, subject: subjects[i % subjects.length] });
  }
  digRooms(m, cells, rand, plan);

  // Lockers and banners along the hall walls
  for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) {
    if (grid[y][x] !== WALL) continue;
    if (!DIRS.some(([dx, dy]) => isOpenHall(m, x + dx, y + dy))) continue;
    const r = rand();
    if (r < SCHOOL.lockerChance) grid[y][x] = LOCKER;
    else if (r < SCHOOL.lockerChance + 0.06) grid[y][x] = BANNER;
  }

  // The stairs (or the way outside, on the last school level)
  const spot = furthest(grid, stepsFrom(grid, 1, 1), true);
  const next = index + 1;
  addExit(m, spot.x, spot.y, LEVELS[next].kind === "outside" ? "WAY OUTSIDE" : "STAIRS DOWN", next);
  m.reserved.add("1,1");

  furnishRooms(m, rand);
  addHallDetails(m, rand, true);
  m.startAngle = grid[1][2] === HALL ? 0 : Math.PI / 2;
  return m;
}

// Lamps along the halls, and plants at the dead ends
function addHallDetails(m, rand, plants) {
  for (let y = 1; y < m.size - 1; y++) for (let x = 1; x < m.size - 1; x++) {
    if (m.grid[y][x] !== HALL || m.roomAt[y][x] >= 0 || m.reserved.has(keyOf(x, y))) continue;
    if (m.decor.some(d => Math.floor(d.x) === x && Math.floor(d.y) === y)) continue;
    if ((x * 7 + y * 3) % 9 === 0) addDecor(m, rand, x, y, "lamp", false);
    const walls = DIRS.filter(([dx, dy]) => !passable(m.grid[y + dy][x + dx])).length;
    if (plants && walls === 3 && rand() < 0.6) addDecor(m, rand, x, y, "plant", true, 0.26);
  }
}

// ----- Elite levels 7 and 8: the Gold and Silver Towers, with classrooms and a common room -----
function buildTower(index, L, rand) {
  const m = newMap(makeMaze(L.cells, rand));
  const grid = m.grid;
  const plan = [{ type: "common", cw: 3, ch: 2 }];
  const subjects = CLASSROOMS.slice();
  shuffle(subjects, rand);
  for (let i = 0; i < ELITE.classroomsPerTower; i++) {
    plan.push({ type: "class", cw: 3, ch: rand() < 0.5 ? 2 : 3, subject: subjects[i % subjects.length] });
  }
  digRooms(m, L.cells, rand, plan);
  for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) {
    if (grid[y][x] === WALL && DIRS.some(([dx, dy]) => isOpenHall(m, x + dx, y + dy)) && rand() < 0.12) grid[y][x] = BANNER;
  }
  const dist = stepsFrom(grid, 1, 1);
  const spot = furthest(grid, dist, true);
  const next = index + 1;
  addExit(m, spot.x, spot.y, LEVELS[next].kind === "outside" ? "WAY OUTSIDE" : "STAIRS UP", next);
  m.reserved.add("1,1");
  // Laser traps across straight bits of hall (never inside a room), spread out
  const spots = [];
  for (let y = 1; y < m.size - 1; y++) for (let x = 1; x < m.size - 1; x++) {
    if (!isOpenHall(m, x, y) || dist[y][x] < 5 || m.reserved.has(keyOf(x, y))) continue;
    const across = !passable(grid[y][x - 1]) && !passable(grid[y][x + 1]);
    const along = !passable(grid[y - 1][x]) && !passable(grid[y + 1][x]);
    if (across !== along) spots.push({ x, y });
  }
  shuffle(spots, rand);
  for (const s of spots) {
    if (m.lasers.length >= L.lasers) break;
    if (m.lasers.every(l => Math.abs(l.x - 0.5 - s.x) + Math.abs(l.y - 0.5 - s.y) >= 4)) {
      m.lasers.push({ x: s.x + 0.5, y: s.y + 0.5, phase: rand() * 3 });
    }
  }
  furnishRooms(m, rand);
  addHallDetails(m, rand, true);
  m.startAngle = grid[1][2] === HALL ? 0 : Math.PI / 2;
  return m;
}

// ----- Outside: a courtyard with the towers and the pyramid in the distance -----
function buildOutside(index, L, rand) {
  const s = 21;
  const grid = Array.from({ length: s }, (_, y) => Array.from({ length: s }, (_, x) =>
    (x === 0 || y === 0 || x === s - 1 || y === s - 1) ? HEDGE : HALL));
  const m = newMap(grid);
  m.outdoor = true;
  m.start = { x: 10.5, y: 18.5 };
  m.startAngle = -Math.PI / 2;
  m.reserved.add("10,18");
  // The towers stand far away to the north, the pyramid far to the east
  m.scenery.push({ kind: "towers", x: 10.5, y: -16 }, { kind: "pyramid", x: 42, y: 10.5 });
  const firstVisit = L.stage === 1;
  addExit(m, 10, 1, "GOLD TOWER", index + 1, { needsMission: false,
    locked: !firstVisit, lockedText: "You already beat the Elite levels! Go to the Glass Pyramid." });
  addExit(m, 19, 10, "GLASS PYRAMID", firstVisit ? null : PYRAMID_FIRST, { needsMission: false,
    locked: firstVisit, lockedText: "Locked! Beat the Elite levels in the towers first." });
  // A fountain, trees, benches and lamp posts
  addDecor(m, rand, 10, 10, "fountain", true, 0.85, true);
  for (const [x, y] of [[4, 4], [16, 4], [4, 15], [16, 15], [3, 9], [17, 6], [6, 17], [14, 2]]) addDecor(m, rand, x, y, "tree", true, 0.4, true);
  for (const [x, y] of [[7, 12], [13, 12], [8, 5]]) addDecor(m, rand, x, y, "bench", true, 0.45, true);
  for (const [x, y] of [[7, 7], [13, 7], [7, 15], [13, 15]]) addDecor(m, rand, x, y, "lampPost", true, 0.15);
  return m;
}

// ----- The glass pyramid: bright floors with glass walls, lasers and holes -----
function buildPyramid(index, L, rand) {
  const s = L.size;
  const grid = Array.from({ length: s }, (_, y) => Array.from({ length: s }, (_, x) =>
    (x === 0 || y === 0 || x === s - 1 || y === s - 1) ? GLASS : HALL));
  // Pillars, and a few walls to make it tricky
  for (let y = 2; y < s - 2; y++) for (let x = 2; x < s - 2; x++) if (x % 4 === 2 && y % 4 === 2) grid[y][x] = WALL;
  const partitions = [];
  for (let k = 0; k < Math.floor(s / 3); k++) {
    const x = 2 + Math.floor(rand() * (s - 4)), y = 2 + Math.floor(rand() * (s - 4));
    const across = rand() < 0.5, len = 3 + Math.floor(rand() * 3);
    for (let i = 0; i < len; i++) {
      const wx = across ? x + i : x, wy = across ? y : y + i;
      if (wx < s - 1 && wy < s - 1 && !(wx < 4 && wy < 4) && !(wx > s - 5 && wy > s - 5) && grid[wy][wx] === HALL) {
        grid[wy][wx] = WALL;
        partitions.push([wx, wy]);
      }
    }
  }
  const m = newMap(grid);
  // If the walls cut off the stairs, take them away again
  let dist = stepsFrom(grid, 1, 1);
  if (dist[s - 2][s - 2] < 0) {
    for (const [wx, wy] of partitions) grid[wy][wx] = HALL;
    dist = stepsFrom(grid, 1, 1);
  }
  // Seal off any spots you can't walk to
  for (let y = 1; y < s - 1; y++) for (let x = 1; x < s - 1; x++) if (grid[y][x] === HALL && dist[y][x] < 0) grid[y][x] = WALL;
  const ex = { x: s - 2, y: s - 2 };
  addExit(m, ex.x, ex.y, LEVELS[index + 1].kind === "office" ? "TO THE TOP" : "STAIRS UP", index + 1, { needsMission: false });
  m.reserved.add("1,1");
  // Holes: one at a time, only if you can still get everywhere around them
  const holeAt = new Set();
  const spots = [];
  for (let y = 1; y < s - 1; y++) for (let x = 1; x < s - 1; x++) {
    if (grid[y][x] === HALL && dist[y][x] >= 3 && !m.reserved.has(keyOf(x, y))) spots.push({ x, y });
  }
  shuffle(spots, rand);
  for (const p of spots) {
    if (holeAt.size >= L.holes) break;
    if (DIRS.some(([dx, dy]) => holeAt.has(keyOf(p.x + dx, p.y + dy)))) continue;
    holeAt.add(keyOf(p.x, p.y));
    const d2 = stepsFrom(grid, 1, 1, holeAt);
    const allOk = spots.every(q => holeAt.has(keyOf(q.x, q.y)) || d2[q.y][q.x] >= 0) && d2[ex.y][ex.x] >= 0;
    if (!allOk) holeAt.delete(keyOf(p.x, p.y));
  }
  for (const k of holeAt) { const [x, y] = k.split(",").map(Number); m.holes.push({ x: x + 0.5, y: y + 0.5 }); }
  // Lasers
  for (const p of spots) {
    if (m.lasers.length >= L.lasers) break;
    if (holeAt.has(keyOf(p.x, p.y))) continue;
    if (m.lasers.every(l => Math.abs(l.x - 0.5 - p.x) + Math.abs(l.y - 0.5 - p.y) >= 3)) {
      m.lasers.push({ x: p.x + 0.5, y: p.y + 0.5, phase: rand() * 3 });
    }
  }
  // Bright lamps and a few plants
  for (let y = 1; y < s - 1; y++) for (let x = 1; x < s - 1; x++) {
    if (grid[y][x] !== HALL || holeAt.has(keyOf(x, y)) || m.reserved.has(keyOf(x, y))) continue;
    if ((x + y) % 4 === 0 && x % 2 === 1) addDecor(m, rand, x, y, "lamp", false);
  }
  for (const [x, y] of [[1, s - 2], [s - 2, 1]]) {
    if (grid[y][x] === HALL && !holeAt.has(keyOf(x, y))) addDecor(m, rand, x, y, "plant", true, 0.26);
  }
  m.startAngle = Math.PI / 4;
  return m;
}

// ----- The principal's office at the top of the pyramid -----
function buildOffice(index, L, rand) {
  const s = 11;
  const grid = Array.from({ length: s }, (_, y) => Array.from({ length: s }, (_, x) =>
    (x === 0 || y === 0 || x === s - 1 || y === s - 1) ? FANCY : HALL));
  for (let x = 1; x < s - 1; x++) grid[0][x] = GLASS;                // big windows looking outside
  for (let y = 2; y <= 8; y++) grid[y][0] = SHELF;                    // bookshelves
  for (const y of [2, 5, 8]) grid[y][s - 1] = PAINTING;               // fancy paintings
  const m = newMap(grid);
  m.start = { x: 5.5, y: 9.5 };
  m.startAngle = -Math.PI / 2;
  m.reserved.add("5,9");
  addExit(m, 1, 9, "WAY OUTSIDE", "won");
  m.desk = { x: 5.5, y: 2.5 };
  addDecor(m, rand, 5, 2, "bigDesk", true, 0.65, true);
  for (const [x, y] of [[1, 1], [9, 1], [9, 9]]) addDecor(m, rand, x, y, "plant", true, 0.26);
  addDecor(m, rand, 2, 6, "sofa", true, 0.5, true);
  addDecor(m, rand, 8, 6, "sofa", true, 0.5, true);
  addDecor(m, rand, 5, 6, "coffeeTable", true, 0.35, true);
  addDecor(m, rand, 5, 4, "chandelier", false);
  addDecor(m, rand, 5, 7, "chandelier", false);
  addDecor(m, rand, 9, 4, "trophy", true, 0.22);
  return m;
}

// Coins and mission items, only where you can actually walk to
function placeCoinsAndItems(m, L, rand) {
  const grid = m.grid;
  const sx = Math.floor(m.start.x), sy = Math.floor(m.start.y);
  const blocked = new Set(m.holes.map(h => keyOf(Math.floor(h.x), Math.floor(h.y))));
  for (const d of m.decor) if (d.solid) blocked.add(keyOf(Math.floor(d.x), Math.floor(d.y)));

  // Make sure no furniture blocks off part of the level: if it does, take that piece away
  let dist;
  for (let pass = 0; pass < 60; pass++) {
    dist = stepsFrom(grid, sx, sy, blocked);
    let stuck = null;
    for (let y = 0; y < m.size && !stuck; y++) for (let x = 0; x < m.size; x++) {
      if (passable(grid[y][x]) && !blocked.has(keyOf(x, y)) && dist[y][x] < 0) { stuck = { x, y }; break; }
    }
    if (!stuck) break;
    let bestI = -1, bestD = Infinity;
    m.decor.forEach((d, i) => {
      if (!d.solid) return;
      const dd = Math.abs(d.x - 0.5 - stuck.x) + Math.abs(d.y - 0.5 - stuck.y);
      if (dd < bestD) { bestD = dd; bestI = i; }
    });
    if (bestI < 0) break;
    const d = m.decor.splice(bestI, 1)[0];
    blocked.delete(keyOf(Math.floor(d.x), Math.floor(d.y)));
  }
  const ok = (x, y) => grid[y][x] === HALL && dist[y][x] >= 0 && !blocked.has(keyOf(x, y)) && !m.reserved.has(keyOf(x, y));
  const maze = L.kind === "school" || L.kind === "tower";

  // Mission items, spread out and away from the start
  const M = L.mission.items;
  if (M) {
    const choices = [];
    for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) {
      if (ok(x, y) && dist[y][x] >= 4 && (!maze || (x % 2 === 1 && y % 2 === 1))) choices.push({ x, y });
    }
    shuffle(choices, rand);
    const addItem = c => m.items.push({ x: c.x + 0.5, y: c.y + 0.5, kind: M.kind, color: M.colors[m.items.length], phase: rand() * 6, got: false });
    for (const c of choices) {
      if (m.items.length >= M.colors.length) break;
      if (m.items.every(it => Math.abs(it.x - 0.5 - c.x) + Math.abs(it.y - 0.5 - c.y) >= 4)) addItem(c);
    }
    for (const c of choices) {
      if (m.items.length >= M.colors.length) break;
      if (!m.items.some(it => it.x === c.x + 0.5 && it.y === c.y + 0.5)) addItem(c);
    }
  }

  // Coins floating around
  const rate = { school: 0.25, tower: 0.25, outside: 0.12, pyramid: 0.15, office: 0 }[L.kind];
  const spots = [];
  for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) {
    if (ok(x, y) && !(x === sx && y === sy) && !m.items.some(it => it.x === x + 0.5 && it.y === y + 0.5)) spots.push({ x, y });
  }
  shuffle(spots, rand);
  const count = rate === 0 ? 0 : Math.max(Math.round(spots.length * rate), (L.mission.coins || 0) + 10);
  for (const o of spots.slice(0, count)) m.coins.push({ x: o.x + 0.5, y: o.y + 0.5, phase: rand() * 6, got: false });
}

// Is this spot inside a wall (or a closed door)?
function isWall(x, y) {
  const gx = Math.floor(x), gy = Math.floor(y);
  if (gx < 0 || gy < 0 || gx >= map.size || gy >= map.size) return true;
  const t = map.grid[gy][gx];
  if (t === DOOR) return doorOpen(gx, gy) < 0.8;
  return t !== HALL;
}

function doorOpen(x, y) {
  const d = map.doors.get(keyOf(x, y));
  return d ? d.open : 1;
}


// =====================================================================
//  PLAYING
// =====================================================================

// Start over from level 1
function startGame() {
  points = 0;
  enterLevel(0);
}

// Pick up at the level you got to last time, with the points you had then
function continueGame() {
  points = loadNumber("foxfire-points");
  enterLevel(Math.min(loadNumber("foxfire-level"), LEVELS.length - 1));
}

function hasSavedGame() { return loadNumber("foxfire-level") > 0; }

// Try the level you're on again, from its start
function restartLevel() {
  points = levelStartPoints;
  enterLevel(levelIndex, { skipIntro: true });
  showMessage("Starting this level again!", "#ffffff", 2);
}

function enterLevel(index, opts = {}) {
  levelIndex = index;
  levelStartPoints = points;
  saveNumber("foxfire-level", index);    // so Continue can bring you back here
  saveNumber("foxfire-points", points);
  map = buildLevel(index);
  px = map.start.x; py = map.start.y; ang = map.startAngle;
  coinsGot = 0; itemsGot = 0; stinkDropped = false;
  const m = level().mission;
  missionDone = !(m.items || m.coins || m.stink); // nothing to do but find the way on
  paused = false;
  zapWait = 0;
  currentRoom = -1;
  for (const ex of map.exits) ex.wasNear = Math.hypot(ex.x - px, ex.y - py) < 0.55;
  eyeZ = 0.5;
  lookY = 0;
  walk = null;
  fadeIn = 0.6;
  state = opts.skipIntro ? "play" : "intro";
}

function beginLevel() {
  state = "play";
  currentRoom = -1;
  showMessage(`Mission: ${level().mission.text}`, level().glow, 3);
  playSound("start");
}

function missionProgress() {
  const m = level().mission;
  const parts = [];
  if (m.items) parts.push(`${m.items.label}: ${itemsGot} / ${m.items.colors.length}`);
  if (m.coins) parts.push(`Coins: ${Math.min(coinsGot, m.coins)} / ${m.coins}`);
  if (m.stink) parts.push(stinkDropped ? "Stinkbomb dropped! Get outside!" : "Stinkbomb: still in your pocket");
  return parts.length ? parts.join("    ") : m.text;
}

function checkMission() {
  if (missionDone) return;
  const m = level().mission;
  const itemsOk = !m.items || itemsGot >= m.items.colors.length;
  const coinsOk = !m.coins || coinsGot >= m.coins;
  const stinkOk = !m.stink || stinkDropped;
  if (itemsOk && coinsOk && stinkOk) {
    missionDone = true;
    points += SETTINGS.missionPoints;
    if (!m.stink) {
      showMessage("Mission complete! Find the way on", "#7dff9a", 4);
      playSound("mission");
    }
  }
}

function exitOpen(ex) { return !ex.locked && (!ex.needsMission || missionDone); }

// Why the stairs (or a door) won't let you through
function lockedMessage(ex) {
  showMessage(ex.locked ? ex.lockedText : `Locked. ${level().mission.text.replace(/[.!]$/, "")}!`, "#ff8a9d", 2.8);
  playSound("locked");
}

// Stepping into a doorway (outside, or the way outside): walk through it if it's open
function useExit(ex) {
  if (!exitOpen(ex)) { lockedMessage(ex); return; }
  if (isWayOutside(ex) && !map.stairwell) { enterStairwell(ex); return; } // down the hallway to the gold doors
  walk = { ex, t: 0, length: 0.8, fromX: px, fromY: py };
  playSound("stairs");
}

// How deep the stairs go down (or how high they go up), in wall heights
const STAIR_HEIGHT = 0.36;

// How far along the stairs you are: 0 at the top step, 1 at the door at the bottom (or -1 if you're not on them)
function stairProgress(ex) {
  if (Math.floor(px) !== Math.floor(ex.x) || Math.floor(py) !== Math.floor(ex.y)) return -1;
  return Math.max(0, Math.min(1, (px - ex.x) * ex.dir[0] + (py - ex.y) * ex.dir[1] + 0.5));
}

// Stepping onto the stairs: if they're open, down (or up) you go into the stairwell
function updateStairs(ex, dt) {
  const near = Math.hypot(ex.x - px, ex.y - py) < 1.0;
  const justArrived = near && !ex.wasNear;
  ex.wasNear = near;
  if (!exitOpen(ex)) { if (justArrived) lockedMessage(ex); return false; }
  const a = stairProgress(ex);
  if (a >= 0) eyeZ = 0.5 + (ex.style === "down" ? -1 : 1) * STAIR_HEIGHT * a;
  if (a > 0.35) { enterStairwell(ex); return true; }
  return false;
}

// ---------- The stairwell between levels ----------
// A long staircase (about 15 seconds of walking), then a hallway (about 5 seconds),
// then a door that slides open onto the next level.
const STAIRWELL = {
  stairTiles: 42,     // how long the stairs are (you walk 2.8 tiles a second)
  hallTiles: 14,      // how long the hallway at the bottom is
  stepsPerTile: 3,    // steps in each tile of stairs
  rise: 0.12,         // how tall each step is (a wall is 1 tall)
};

// The way outside is the same, but just the hallway (no stairs), with gold double doors at the end
function isWayOutside(ex) { return ex.label === "WAY OUTSIDE"; }

function buildStairwell(ex) {
  const gold = isWayOutside(ex);
  const S = gold ? 0 : STAIRWELL.stairTiles, X0 = 2;     // the stairs start at x = 2, after a small landing
  const D = X0 + S + STAIRWELL.hallTiles;                 // the door at the end of the hallway
  const n = D + 3;
  const grid = Array.from({ length: n }, () => Array(n).fill(WALL));
  for (let x = 1; x <= D + 1; x++) grid[1][x] = HALL;
  grid[1][D] = DOOR;
  for (let x = X0 + 4; x < D - 1; x += 6) grid[x % 12 < 6 ? 0 : 2][x] = BANNER; // banners along the walls
  const m = newMap(grid);
  m.doors.set(keyOf(D, 1), { open: 0, wasOpening: false });
  const sgn = ex.style === "down" ? -1 : 1;
  const run = 1 / STAIRWELL.stepsPerTile, rise = STAIRWELL.rise;
  const bottom = sgn * S * STAIRWELL.stepsPerTile * rise;
  m.stairwell = { to: ex.to, sgn, X0, S, D, light: D + 2, bottom, gold };
  // How high the floor is at x (step by step), and how high your eyes are there (smoothly)
  m.floorAt = x => { const a = x - X0; return a <= 0 ? 0 : a >= S ? bottom : sgn * (Math.floor(a / run) + 0.5) * rise; };
  m.eyeAt = x => 0.5 + sgn * (rise / run) * Math.max(0, Math.min(S, x - X0));
  m.start = { x: 1.5, y: 1.5 };
  m.startAngle = 0;
  // Walk through the door at the end to get to the next level
  m.exits.push({ x: D + 1.5, y: 1.5, label: "", to: ex.to, needsMission: false, locked: false, lockedText: "",
                 dir: [1, 0], style: "door", hidden: true });
  // Lamps on the walls all the way down, and the next level's name above the door
  for (let x = X0 + 2; x < D; x += 4) {
    m.decor.push({ x: x + 0.5, y: x % 8 < 4 ? 1.06 : 1.94, kind: "sconce", solid: false, r: 0.1, wide: false,
                   phase: 0, z: m.floorAt(x + 0.5) + 0.95 });
  }
  const next = LEVELS[ex.to];
  m.decor.push({ x: D - 0.02, y: 1.5, kind: "stairSign", solid: false, r: 0, wide: true, phase: 0, z: bottom + 1.12,
                 text: gold ? "OUTSIDE" : next.name.toUpperCase(), color: gold ? "#ffd23f" : next.glow });
  return m;
}

function enterStairwell(ex) {
  const next = LEVELS[ex.to];
  map = buildStairwell(ex);
  px = map.start.x; py = map.start.y; ang = 0;
  eyeZ = map.eyeAt(px);
  walk = null;
  currentRoom = -1;
  fadeIn = 0.5;
  if (isWayOutside(ex)) showMessage("The way outside!", "#ffd23f", 3);
  else showMessage(`${ex.style === "down" ? "Down" : "Up"} the stairs to ${next.name}`, next.glow, 3);
  playSound("stairs");
}

// Walking through a door: you keep walking, and the screen fades. Then you arrive on the next level.
function updateWalk(dt) {
  walk.t += dt;
  const p = Math.min(1, walk.t / walk.length);
  const ex = walk.ex;
  if (ex.style === "door") {
    ang += Math.atan2(Math.sin(Math.atan2(ex.dir[1], ex.dir[0]) - ang), Math.cos(Math.atan2(ex.dir[1], ex.dir[0]) - ang)) * Math.min(1, dt * 6);
    px = walk.fromX + (ex.x + ex.dir[0] * 0.15 - walk.fromX) * p;
    py = walk.fromY + (ex.y + ex.dir[1] * 0.15 - walk.fromY) * p;
  }
  stepTimer -= dt;
  if (stepTimer <= 0) { playSound("step"); stepTimer = 0.25; }
  if (p >= 1) { walk = null; finishExit(ex); }
}

function finishExit(ex) {
  if (ex.to === "won") {
    state = "won";
    playSound("win");
    if (points > best) { best = points; saveNumber("foxfire-best", best); }
    saveNumber("foxfire-level", 0); // you finished: next time starts fresh
    saveNumber("foxfire-points", 0);
    eyeZ = 0.5;
    return;
  }
  enterLevel(ex.to);
}

function showMessage(text, color = "#fff", seconds = 2.5) {
  message = { text, color, t: seconds };
}

// ---------- Lockers ----------
// The locker you're looking at, if you're close enough to open it
function lockerInFront() {
  let x = px, y = py;
  const dx = Math.cos(ang) * 0.05, dy = Math.sin(ang) * 0.05;
  for (let i = 0; i < 28; i++) { // look up to 1.4 tiles ahead
    x += dx; y += dy;
    const gx = Math.floor(x), gy = Math.floor(y);
    const type = map.grid[gy] && map.grid[gy][gx];
    if (type === HALL) continue;
    const k = keyOf(gx, gy);
    return type === LOCKER && !map.opened.has(k) ? k : null;
  }
  return null;
}

function openLocker() {
  if (!lockerTarget) return;
  map.opened.add(lockerTarget);
  lockerTarget = null;
  playSound("locker");
  const r = Math.random();
  if (r < 0.6) {
    const n = 1 + Math.floor(Math.random() * 3);
    coinsGot += n;
    points += n * SETTINGS.coinPoints;
    showMessage(`Books, and ${n} coin${n > 1 ? "s" : ""} tucked between them! +${n * SETTINGS.coinPoints}`, "#ffd23f", 2);
    setTimeout(() => playSound("coin"), 150);
  } else if (r < 0.88) {
    showMessage(LOCKER_SURPRISES[Math.floor(Math.random() * LOCKER_SURPRISES.length)], "#ffffff", 2.2);
  } else {
    points += 50;
    showMessage("A shiny bonus! +50 points", "#7dff9a", 2);
    setTimeout(() => playSound("item"), 150);
  }
  checkMission();
}

// ---------- The stinkbomb ----------
function dropStinkbomb() {
  if (!stinkTarget || stinkDropped) return;
  stinkDropped = true;
  stinkTarget = false;
  playSound("stink");
  const rand = seededRandom(Date.now() | 0);
  for (let i = 0; i < 6; i++) {
    map.decor.push({ x: map.desk.x + (rand() - 0.5) * 1.6, y: map.desk.y + 0.6 + rand() * 0.8,
                     kind: "stinkCloud", solid: false, r: 0, wide: true, phase: rand() * 6 });
  }
  showMessage("Pfffft! EWWW! Now get OUTSIDE, quick!", "#9dff5a", 4);
  checkMission();
}

// The action you can do right now (Space, or the button on screen)
function action() {
  if (lockerTarget) return { text: "Press SPACE or tap OPEN to open the locker", button: "OPEN", go: openLocker };
  if (stinkTarget) return { text: "Press SPACE or tap DROP to drop the stinkbomb!", button: "DROP", go: dropStinkbomb };
  return null;
}

// ---------- Traps ----------
function laserState(l, t) {
  const cycle = SETTINGS.laserOff + SETTINGS.laserOn;
  const k = (t + l.phase) % cycle;
  if (k >= SETTINGS.laserOff) return "on";
  if (k >= SETTINGS.laserOff - 0.5) return "warning";
  return "off";
}

function checkTraps(dt) {
  const t = performance.now() / 1000;
  zapWait = Math.max(0, zapWait - dt);
  if (zapWait === 0) {
    for (const l of map.lasers) {
      if (laserState(l, t) === "on" && Math.abs(px - l.x) < 0.45 && Math.abs(py - l.y) < 0.45) {
        px = map.start.x; py = map.start.y; ang = map.startAngle;
        zapWait = 1.2;
        showMessage("ZAP! The laser sent you back to the start", "#ff5a6a", 2.5);
        playSound("zap");
        return;
      }
    }
  }
  for (const h of map.holes) {
    if (Math.hypot(px - h.x, py - h.y) < 0.33) {
      playSound("fall");
      enterLevel(PYRAMID_FIRST, { skipIntro: true });
      showMessage("Aaaah! You fell through a hole, all the way down to floor 1!", "#ff8a9d", 3.5);
      return;
    }
  }
}

// ---------- Saving ----------
function loadNumber(key) {
  try { return Number(localStorage.getItem(key)) || 0; } catch (e) { return 0; }
}
function saveNumber(key, value) {
  try { localStorage.setItem(key, String(value)); } catch (e) { /* ignore */ }
}

// ---------- Keyboard ----------
const keys = {};
window.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
  startAudio(); // the music starts the first time you press a key
  if (!e.repeat) handleKey(k);
});
window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });
window.addEventListener("blur", () => { for (const k in keys) keys[k] = false; if (state === "play") paused = true; });

function handleKey(k) {
  const go = k === " " || k === "enter";
  if (k === "m") { muted = !muted; saveNumber("foxfire-muted", muted ? 1 : 0); return; }
  if (k === "f") { toggleFullScreen(); return; }
  if (state === "title") {
    if (go || k === "1") { if (hasSavedGame()) continueGame(); else startGame(); }
    if (k === "2" || k === "n") startGame();
  }
  else if (state === "intro" && go) beginLevel();
  else if (state === "won" && go) state = "title";
  else if (state === "play") {
    if (paused && k === "r") { restartLevel(); return; }
    if (k === "p" || (paused && go)) paused = !paused;
    else if (go && action()) action().go(); // open a locker, drop the stinkbomb...
    if (k === "escape") { state = "title"; paused = false; }
  }
}

// ---------- Mouse and touch ----------
// Drag anywhere to look around. On-screen arrows (bottom left) walk and turn.
const pointers = new Map(); // every finger / mouse button that's down right now

function canvasPoint(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
function inside(p, b) { return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h; }

const BTN = 64;
const CONTROLS = {
  forward: { x: 84,  y: 410, w: BTN, h: BTN, label: "up" },
  left:    { x: 14,  y: 480, w: BTN, h: BTN, label: "left" },
  back:    { x: 84,  y: 480, w: BTN, h: BTN, label: "down" },
  right:   { x: 154, y: 480, w: BTN, h: BTN, label: "right" },
};
const PAUSE_BTN = { x: W / 2 - 22, y: 8, w: 44, h: 38 };
const FULL_BTN = { x: W / 2 + 30, y: 8, w: 44, h: 38 };   // full screen, next to the pause button

// Full screen on and off
function isFullScreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
function toggleFullScreen() {
  const page = document.documentElement;
  if (isFullScreen()) {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  } else if (page.requestFullscreen || page.webkitRequestFullscreen) {
    const asked = (page.requestFullscreen || page.webkitRequestFullscreen).call(page);
    if (asked && asked.catch) asked.catch(() => {});
  } else {
    showMessage("Full screen doesn't work here. On iPhone: Share, then Add to Home Screen", "#ffe9a8", 4);
  }
}
const ACTION_BTN = { x: W - 168, y: 420, w: 150, h: 62 }; // OPEN / DROP, when there's something to do
// The two big buttons on the title screen and the pause screen
const LEFT_BTN  = { x: W / 2 - 250, y: 0, w: 240, h: 58 };
const RIGHT_BTN = { x: W / 2 + 10,  y: 0, w: 240, h: 58 };
const TITLE_Y = 340, PAUSE_Y = H / 2 - 10;
const at = (b, y) => Object.assign({}, b, { y });

canvas.addEventListener("pointerdown", e => {
  const p = canvasPoint(e);
  startAudio(); // ...or the first time you click or tap
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  if (inside(p, FULL_BTN)) { toggleFullScreen(); return; }
  if (state === "title") {
    if (!hasSavedGame()) { startGame(); return; }                 // nothing saved: tap anywhere to start
    if (inside(p, at(LEFT_BTN, TITLE_Y))) continueGame();
    else if (inside(p, at(RIGHT_BTN, TITLE_Y))) startGame();
    return;
  }
  if (state === "intro") { beginLevel(); return; }
  if (state === "won") { state = "title"; return; }
  if (paused) {
    if (inside(p, at(RIGHT_BTN, PAUSE_Y))) restartLevel();
    else paused = false;                                          // Continue, or tap anywhere else
    return;
  }
  if (inside(p, PAUSE_BTN)) { paused = true; return; }
  if (action() && inside(p, ACTION_BTN)) { action().go(); return; }
  const onButton = Object.values(CONTROLS).some(b => inside(p, b));
  pointers.set(e.pointerId, { x: p.x, y: p.y, lastX: p.x, look: !onButton });
});
canvas.addEventListener("pointermove", e => {
  const ptr = pointers.get(e.pointerId);
  if (!ptr) return;
  const p = canvasPoint(e);
  if (ptr.look && state === "play" && !paused) ang += (p.x - ptr.lastX) * SETTINGS.dragTurn;
  ptr.x = p.x; ptr.y = p.y; ptr.lastX = p.x;
});
function dropPointer(e) { pointers.delete(e.pointerId); }
canvas.addEventListener("pointerup", dropPointer);
canvas.addEventListener("pointercancel", dropPointer);

function controlHeld(name) {
  for (const ptr of pointers.values()) if (!ptr.look && inside(ptr, CONTROLS[name])) return true;
  return false;
}

// ---------- Sound ----------
// Browsers only allow sound after you click, tap or press a key, so it all starts then.
let audio = null;
let musicGain = null;   // the music's own volume knob
let muted = loadNumber("foxfire-muted") === 1;

function startAudio() {
  try {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
      musicGain = audio.createGain();
      musicGain.connect(audio.destination);
      setInterval(scheduleMusic, 100);
    }
    if (audio.state === "suspended") audio.resume();
    setMusicVolume();
  } catch (e) { /* no sound available, keep playing */ }
}

// Quieter while paused, silent when muted
function setMusicVolume() {
  if (!musicGain) return;
  const v = muted ? 0 : MUSIC.volume * (paused ? 0.35 : 1);
  musicGain.gain.setTargetAtTime(v, audio.currentTime, 0.2);
}

function midiToHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

function playSound(name) {
  const s = SOUNDS[name];
  if (muted || !s) return;
  startAudio();
  if (!audio) return;
  playNotes(s, audio.currentTime, SOUNDS.volume * (s.volume || 1));
  if (s.echo) playNotes(s, audio.currentTime + 0.16, SOUNDS.volume * (s.volume || 1) * 0.3);
}

function playNotes(s, t, vol) {
  for (const [freq, len, slideTo] of s.notes) {
    if (freq === 0) { t += len; continue; }
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = s.wave;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + len);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + len);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + len);
    t += len;
  }
}

// ---------- Background music ----------
// Plays one bar (4 beats) at a time, a little ahead, so it never stutters.
let nextBarTime = 0;
let barNumber = 0;

function currentTune() {
  return state === "title" ? MUSIC.title : (MUSIC.levels[levelIndex] || MUSIC.title);
}

function scheduleMusic() {
  if (!audio) return;
  if (nextBarTime < audio.currentTime) nextBarTime = audio.currentTime + 0.05;
  while (nextBarTime < audio.currentTime + 1.2) {
    const tune = currentTune();
    playBar(tune, nextBarTime);
    nextBarTime += 4 * 60 / tune.tempo;
    barNumber++;
  }
}

// One note of music: fades in, then fades out
function musicNote(midi, t, len, vol, wave, attack = 0.02) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = wave;
  osc.frequency.value = midiToHz(midi);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(gain).connect(musicGain);
  osc.start(t);
  osc.stop(t + len + 0.05);
}

function playBar(tune, t) {
  const beat = 60 / tune.tempo;
  const chord = tune.chords[barNumber % tune.chords.length];
  for (const n of chord) musicNote(n, t, beat * 4.2, 0.035, "sine", beat * 0.8); // soft chord
  musicNote(chord[0] - 12, t, beat * 1.8, 0.07, "triangle");                    // bass on beats 1 and 3
  musicNote(chord[0] - 12, t + beat * 2, beat * 1.8, 0.06, "triangle");
  const pattern = [0, 1, 2, 1, 0, 2, 1, 2];                                       // a gentle tune
  pattern.forEach((p, i) => musicNote(chord[p] + 12, t + i * beat / 2, beat * 0.9, 0.025, "sine"));
  if (tune.sparkle) {                                                             // twinkles
    musicNote(chord[2] + 24, t + beat * 1.5, beat, 0.018, "sine");
    musicNote(chord[1] + 24, t + beat * 3.5, beat, 0.018, "sine");
  }
}

// ---------- Update ----------
function update(dt) {
  message.t = Math.max(0, message.t - dt);
  if (state === "title") { ang += dt * 0.25; return; } // slowly look around behind the title
  updateDoors(dt);
  fadeIn = Math.max(0, fadeIn - dt);
  if (state !== "play" || paused) return;
  if (walk) { updateWalk(dt); return; } // walking down the stairs: the game moves you

  // Turning
  const turn = (isDown("arrowright", "e") || controlHeld("right") ? 1 : 0) -
               (isDown("arrowleft", "q") || controlHeld("left") ? 1 : 0);
  ang += turn * SETTINGS.turnSpeed * dt;

  // Walking (W/S forward and back, A/D step sideways)
  const fwd = (isDown("arrowup", "w") || controlHeld("forward") ? 1 : 0) -
              (isDown("arrowdown", "s") || controlHeld("back") ? 1 : 0);
  const side = (isDown("d") ? 1 : 0) - (isDown("a") ? 1 : 0);
  const cos = Math.cos(ang), sin = Math.sin(ang);
  const mx = cos * fwd - sin * side, my = sin * fwd + cos * side;
  const len = Math.hypot(mx, my);
  if (len > 0) {
    const step = SETTINGS.moveSpeed * dt / len;
    const x0 = px, y0 = py;
    move(mx * step, my * step);
    if (px !== x0 || py !== y0) { // footsteps while you're actually moving
      stepTimer -= dt;
      if (stepTimer <= 0) { playSound("step"); stepTimer = 0.38; }
    }
  } else {
    stepTimer = 0;
  }

  // Coins
  for (const c of map.coins) {
    if (!c.got && Math.hypot(c.x - px, c.y - py) < 0.45) {
      c.got = true;
      coinsGot++;
      points += SETTINGS.coinPoints;
      playSound("coin");
    }
  }
  // Mission items
  for (const it of map.items) {
    if (!it.got && Math.hypot(it.x - px, it.y - py) < 0.5) {
      it.got = true;
      itemsGot++;
      points += SETTINGS.itemPoints;
      showMessage(`${level().mission.items.label}: ${itemsGot} / ${map.items.length}`, it.color, 1.8);
      playSound("item");
    }
  }
  checkMission();

  // Walking into a classroom or the library? Show its name.
  const roomNow = map.roomAt[Math.floor(py)][Math.floor(px)];
  if (roomNow !== currentRoom) {
    currentRoom = roomNow;
    if (roomNow >= 0) showMessage(map.rooms[roomNow].name, "#ffe9a8", 2);
  }

  // Something to do in front of you?
  lockerTarget = lockerInFront();
  stinkTarget = !!map.desk && !stinkDropped && Math.hypot(map.desk.x - px, map.desk.y - py) < 1.7;

  // Lasers and holes
  checkTraps(dt);
  if (state !== "play") return;

  // Exits: stairs, tower doors, the way outside
  eyeZ = map.eyeAt ? map.eyeAt(px) : 0.5; // in the stairwell, your eyes follow the steps
  // On the stairs you look down at the steps going down (or up at the steps going up)
  const sw = map.stairwell;
  const onStairs = sw && px > sw.X0 - 0.6 && px < sw.X0 + sw.S - 0.4;
  const facing = Math.cos(ang); // looking along the stairs (1) or back up them (-1)
  const lookTarget = onStairs ? (sw.sgn < 0 ? -0.2 : 0.12) * H * facing : 0;
  lookY += (lookTarget - lookY) * Math.min(1, dt * 3);
  for (const ex of map.exits) {
    if (ex.style !== "door") { if (updateStairs(ex, dt)) return; continue; }
    const near = Math.hypot(ex.x - px, ex.y - py) < 0.55;
    const justArrived = near && !ex.wasNear; // only try once each time you step onto it
    ex.wasNear = near;
    if (justArrived) { const before = map; useExit(ex); if (walk || map !== before) return; }
  }
}

// Doors slide open when you come close, and close again when you leave
function updateDoors(dt) {
  if (!map) return;
  for (const [k, d] of map.doors) {
    const [x, y] = k.split(",").map(Number);
    const close = Math.hypot(x + 0.5 - px, y + 0.5 - py) < 1.7;
    if (close && !d.wasOpening && d.open < 0.1 && state === "play") playSound("door");
    d.wasOpening = close;
    const target = close ? 1 : 0;
    d.open = Math.max(0, Math.min(1, d.open + Math.sign(target - d.open) * dt * 3));
  }
}

function isDown(...names) { return names.some(n => keys[n]); }

// Move, sliding along walls and furniture instead of going through them
function move(dx, dy) {
  const r = 0.22;
  const bumps = (x, y) => map.decor.some(d => d.solid && Math.hypot(d.x - x, d.y - y) < d.r + r);
  // Locked stairs have a rope across them: you can't step on until they open
  const roped = (x, y) => map.exits.some(ex => ex.style !== "door" && !exitOpen(ex) &&
    Math.floor(x) === Math.floor(ex.x) && Math.floor(y) === Math.floor(ex.y));
  const blocked = (x, y) => isWall(x, y) || roped(x, y);
  const free = (x, y) => !blocked(x - r, y - r) && !blocked(x + r, y - r) && !blocked(x - r, y + r) &&
                         !blocked(x + r, y + r) && !bumps(x, y);
  if (free(px + dx, py)) px += dx;
  if (free(px, py + dy)) py += dy;
}


// =====================================================================
//  DRAWING THE 3D VIEW
// =====================================================================

function draw() {
  const L = level();
  const sw = map.stairwell;
  const wallRGB = rgbOf(L.wall), trimRGB = rgbOf(L.trim);
  const fogRGB = sw ? [6, 6, 9] : rgbOf(map.outdoor ? "#cfe9ff" : L.floor);
  const half = H / 2 + lookY;

  if (sw) { // the stairwell is dark, lit by lamps
    ctx.fillStyle = "#060609";
    ctx.fillRect(0, 0, W, H);
  } else {
    // Sky and grass outside; ceiling and floor inside
    let g = ctx.createLinearGradient(0, 0, 0, half);
    if (map.outdoor) { g.addColorStop(0, "#4fa3ef"); g.addColorStop(1, "#cfe9ff"); }
    else { g.addColorStop(0, L.ceiling); g.addColorStop(1, L.kind === "pyramid" ? "#eef3f9" : L.floor); }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, half);
    g = ctx.createLinearGradient(0, half, 0, H);
    if (map.outdoor) { g.addColorStop(0, "#8fcf7a"); g.addColorStop(1, "#3f8f3a"); }
    else { g.addColorStop(0, L.floor); g.addColorStop(1, css(mix(rgbOf(L.floor), rgbOf(L.wall), 0.35))); }
    ctx.fillStyle = g;
    ctx.fillRect(0, half, W, half);
  }

  const dirX = Math.cos(ang), dirY = Math.sin(ang);
  const plX = -dirY * SETTINGS.fov, plY = dirX * SETTINGS.fov;
  cam = { dirX, dirY, plX, plY };
  if (map.scenery.length) drawScenery(dirX, dirY, plX, plY);

  // The walls: one ray for every strip of the screen
  for (let col = 0; col < RAYS; col++) {
    const camX = 2 * (col + 0.5) / RAYS - 1;
    const rdx = dirX + plX * camX, rdy = dirY + plY * camX;
    let mx = Math.floor(px), my = Math.floor(py);
    const ddx = Math.abs(1 / rdx), ddy = Math.abs(1 / rdy);
    const stepX = rdx < 0 ? -1 : 1, stepY = rdy < 0 ? -1 : 1;
    let sdx = rdx < 0 ? (px - mx) * ddx : (mx + 1 - px) * ddx;
    let sdy = rdy < 0 ? (py - my) * ddy : (my + 1 - py) * ddy;
    let side = 0, dist = 1, wallX = 0, type = WALL, open = 0;
    for (let guard = 0; guard < 160; guard++) {
      if (sdx < sdy) { sdx += ddx; mx += stepX; side = 0; } else { sdy += ddy; my += stepY; side = 1; }
      if (mx < 0 || my < 0 || mx >= map.size || my >= map.size) { type = WALL; break; }
      type = map.grid[my][mx];
      if (type === HALL) continue;
      dist = Math.max(0.05, side === 0 ? sdx - ddx : sdy - ddy);
      wallX = side === 0 ? py + dist * rdy : px + dist * rdx;
      wallX -= Math.floor(wallX);
      if (type === DOOR) {
        open = doorOpen(mx, my);
        // the door has slid this far open: look through the gap (gold double doors open from the middle)
        if (sw && sw.gold ? Math.abs(wallX - 0.5) < open / 2 : wallX < open) continue;
      }
      break;
    }
    dist = Math.max(0.05, side === 0 ? sdx - ddx : sdy - ddy);
    zBuffer[col] = dist;
    const lineH = H / dist;
    // In the stairwell the walls step down (or up) with the stairs
    const base = sw ? map.floorAt(px + dist * rdx) : 0, tall = sw && (type !== DOOR || sw.gold) ? 1.3 : 1;
    const top = half + (eyeZ - base - tall) * lineH; // lower eyes (going down stairs) make the walls look taller
    const fog = Math.min(1, dist / SETTINGS.viewDistance) * (map.outdoor ? 0.6 : 1);
    const light = side === 1 ? 0.78 : 1;
    if (sw && mx === sw.light) { // light from the next level (or daylight), through the door
      ctx.fillStyle = sw.gold ? "#e8f6ff" : "#fff4cf";
      ctx.fillRect(col * COL_W, top, COL_W, lineH * tall);
    } else if (sw && sw.gold && type === DOOR) {
      drawGoldDoorStrip(col * COL_W, top, lineH * tall, wallX, open, fog, fogRGB);
    } else {
      drawWallStrip(col * COL_W, top, lineH * tall, wallX, type, mx, my, light, fog, wallRGB, trimRGB, fogRGB, open);
    }
  }

  if (sw) drawStairwellSteps(fogRGB);
  drawSprites(dirX, dirY, plX, plY);

  // Fade to black at the bottom of the stairs, and back in on the new level
  const fade = walk ? Math.max(0, (walk.t / walk.length - 0.3) / 0.55) : fadeIn / 0.6;
  if (fade > 0) {
    ctx.fillStyle = `rgba(0,0,0,${Math.min(1, fade)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

// ---------- What each kind of wall looks like ----------
const WOOD = [96, 60, 30], DARK = [14, 14, 18], CHALK = [225, 232, 225], BOARD_GREEN = [30, 78, 54];
const BOOK_COLORS = [[178, 40, 48], [40, 90, 170], [40, 130, 70], [200, 150, 40], [120, 60, 150],
                     [200, 100, 40], [30, 120, 130], [150, 30, 90], [220, 210, 190], [70, 70, 80]];
const GOLD = [232, 194, 90];

function drawWallStrip(x, top, lineH, wallX, type, mx, my, light, fog, wallRGB, trimRGB, fogRGB, open) {
  // Paints part of this strip: from y0 to y1 (0 = top of the wall, 1 = the floor)
  const paint = (y0, y1, rgb, k = 1) => {
    ctx.fillStyle = css(mix(rgb.map(v => v * light * k), fogRGB, fog));
    ctx.fillRect(x, top + lineH * y0, COL_W, Math.max(1, lineH * (y1 - y0)));
  };

  if (type === HEDGE) {
    // A low hedge: the sky shows above it
    const leaf = ((wallX * 23 + mx * 7 + my * 3) % 1) < 0.5 ? 1 : 0.85;
    paint(0.55, 1, [46, 125, 58], leaf);
    paint(0.55, 0.58, [80, 170, 80]);
    return;
  }
  if (type === SHELF) {
    // A bookshelf packed with books of different colors and heights
    paint(0, 1, WOOD, 0.8);
    const b = Math.floor(wallX * 16);
    const gap = (wallX * 16) % 1 < 0.09;
    for (let row = 0; row < 5; row++) {
      const shelf = 0.05 + row * 0.18;
      if (!gap) {
        const color = BOOK_COLORS[(b * 73 + row * 151 + mx * 31 + my * 17) % BOOK_COLORS.length];
        const h = 0.1 + ((b * 37 + row * 11 + mx) % 5) * 0.012;
        paint(shelf + 0.16 - h, shelf + 0.16, color);
      }
      paint(shelf + 0.16, shelf + 0.18, WOOD, 0.55);
    }
    return;
  }
  if (type === GLASS) {
    // A big window: blue sky and green grass outside, with gold frames
    paint(0, 0.5, [150, 205, 250]);
    paint(0.5, 1, [110, 180, 95]);
    paint(0.47, 0.5, [215, 235, 250]); // the far-away horizon
    if ((wallX * 2) % 1 < 0.04) paint(0, 1, GOLD);
    paint(0, 0.03, GOLD);
    paint(0.97, 1, GOLD);
    return;
  }
  if (type === DOOR) {
    // A wooden classroom door with a little window and a sign. It slides sideways to open.
    const u = wallX - open;
    paint(0, 1, wallRGB);
    paint(0.06, 1, [120, 76, 38]);
    if (u < 0.05 || u > 0.95) paint(0.06, 1, trimRGB, 0.8);
    if (u > 0.3 && u < 0.7) paint(0.18, 0.36, [170, 215, 240]);           // window
    if (u > 0.3 && u < 0.7) paint(0.42, 0.48, rgbOf(level().glow), 0.9); // sign
    if (u > 0.8 && u < 0.86) paint(0.52, 0.57, [235, 220, 150]);         // handle
    return;
  }
  if (type === COUNTER) {
    // The cafeteria's lunch counter: a menu board, trays of food, and a shiny metal counter
    paint(0, 1, wallRGB);
    paint(0.12, 0.34, [28, 30, 34]);                                   // menu board
    const lineB = Math.floor(wallX * 10);
    for (const [v, c] of [[0.17, [255, 210, 63]], [0.23, [255, 255, 255]], [0.29, [125, 255, 154]]]) {
      if ((lineB + Math.round(v * 100)) % 3 !== 0 && wallX > 0.08 && wallX < 0.92) paint(v, v + 0.02, c);
    }
    paint(0.44, 0.46, [200, 230, 245]);                                // the glass sneeze guard
    const FOODS = [[220, 60, 50], [250, 205, 60], [90, 175, 70], [170, 110, 60], [255, 150, 60], [240, 240, 230]];
    const f = Math.floor(wallX * 5);
    if ((wallX * 5) % 1 > 0.1) paint(0.5, 0.56, FOODS[(f + mx * 2 + my) % FOODS.length]); // trays of food
    paint(0.56, 0.58, [215, 220, 228]);                                // the counter top
    paint(0.58, 0.95, [170, 176, 186], ((wallX * 6) % 1 < 0.05) ? 0.8 : 1);
    return;
  }
  if (type === FIREPLACE) {
    // A stone fireplace with a crackling fire
    paint(0, 1, [128, 120, 112]);
    for (let r = 0; r < 8; r++) { // stone blocks
      const y = r * 0.125;
      paint(y, y + 0.008, [90, 84, 78]);
      if (((wallX * 4 + (r % 2) * 0.5) % 1) < 0.04) paint(y, y + 0.125, [90, 84, 78]);
    }
    paint(0.5, 0.54, [110, 70, 40]);                                   // the wooden mantel
    if (wallX > 0.2 && wallX < 0.8) {
      paint(0.58, 0.95, [20, 12, 10]);                                 // the opening
      const t = performance.now() / 1000;
      const flick = 0.5 + 0.5 * Math.sin(t * 9 + wallX * 30) * Math.sin(t * 5.3 + wallX * 13);
      const flameTop = 0.95 - (0.12 + flick * 0.18) * (1 - Math.abs(wallX - 0.5) * 2.2);
      paint(flameTop, 0.95, [255, 120, 30]);
      paint(Math.min(0.94, flameTop + 0.06), 0.95, [255, 210, 80]);
      paint(0.92, 0.95, [90, 50, 30]);                                 // logs
    }
    return;
  }
  if (type === FANCY || type === PAINTING) {
    // Rich wooden panels with gold trim, for the principal's office
    paint(0, 1, wallRGB);
    if ((wallX * 3) % 1 < 0.04) paint(0, 1, wallRGB, 0.7);
    paint(0.5, 0.52, GOLD);
    if (type === PAINTING && wallX > 0.18 && wallX < 0.82) {
      paint(0.18, 0.46, GOLD);
      const sky = wallX < 0.5 ? [80, 140, 200] : [110, 160, 210];
      paint(0.2, 0.34, sky);                                            // a painted sky...
      paint(0.34, 0.44, [70, 130, 70]);                                 // ...over green hills
      if (Math.abs(wallX - 0.62) < 0.04) paint(0.24, 0.29, [255, 220, 120]); // the sun
    }
    paint(0.04, 0.07, GOLD);
    paint(0.92, 0.95, GOLD);
    return;
  }

  // Every other wall starts as the level's wall, with panel lines
  const panelLine = (wallX * 4) % 1 < 0.05 ? 0.7 : 1;
  paint(0, 1, wallRGB, panelLine);

  if (type === LOCKER) {
    const lockerRGB = mix(trimRGB, wallRGB, 0.35);
    const u = (wallX * 3) % 1; // three lockers on each wall square
    const isOpen = map.opened.has(keyOf(mx, my));
    if (u < 0.05 || u > 0.95) {
      paint(0.08, 0.92, DARK);
    } else if (isOpen) {
      // Inside an open locker: a shelf with books on it, and more books stacked at the bottom
      paint(0.08, 0.92, DARK, 1.4);
      const b = Math.floor(u * 9);
      const gap = (u * 9) % 1 < 0.12;
      if (!gap) {
        const top = BOOK_COLORS[(b * 31 + mx * 7 + my * 13) % BOOK_COLORS.length];
        paint(0.36 - (0.1 + (b % 3) * 0.02), 0.36, top);                          // books on the shelf
        const bottom = BOOK_COLORS[(b * 17 + mx * 3 + my * 29 + 4) % BOOK_COLORS.length];
        paint(0.82 - (0.06 + ((b + mx) % 2) * 0.03), 0.9, bottom);                // books at the bottom
      }
      paint(0.36, 0.38, [90, 90, 100]);                                           // the shelf
    } else {
      paint(0.08, 0.92, lockerRGB);
      if (u > 0.25 && u < 0.75) for (const v of [0.15, 0.18, 0.21]) paint(v, v + 0.012, DARK); // air vents
      if (u > 0.8 && u < 0.87) paint(0.48, 0.55, [230, 230, 240]);                         // handle
    }
  } else if (type === BOARD) {
    if (wallX > 0.04 && wallX < 0.96) {
      paint(0.22, 0.72, WOOD);
      paint(0.24, 0.70, BOARD_GREEN);
      const b = Math.floor(wallX * 40);
      for (let line = 0; line < 4; line++) {
        if ((b * 97 + line * 41 + mx * 13) % 5 < 3 && wallX > 0.12 && wallX < 0.88) {
          const y = 0.3 + line * 0.09;
          paint(y, y + 0.012, CHALK);
        }
      }
      paint(0.70, 0.725, [200, 200, 190]);
    }
  } else if (type === BANNER) {
    const d = Math.abs(wallX - 0.5);
    if (d < 0.2) {
      paint(0.1, 0.6 + (0.2 - d) * 0.5, rgbOf(level().glow), 0.85);
      if (d < 0.05) paint(0.28, 0.4, [255, 255, 255]);
    }
  }
  paint(0.06, 0.085, trimRGB);
  paint(0.92, 0.94, trimRGB);
}

// ---------- Far-away scenery: the twisting towers and the glass pyramid ----------
function project(x, y, dirX, dirY, plX, plY) {
  const invDet = 1 / (plX * dirY - dirX * plY);
  const rx = x - px, ry = y - py;
  const side = invDet * (dirY * rx - dirX * ry);
  const depth = invDet * (-plY * rx + plX * ry);
  return { depth, sx: (W / 2) * (1 + side / depth), size: H / depth };
}

function drawScenery(dirX, dirY, plX, plY) {
  const t = performance.now() / 1000;
  for (const s of map.scenery) {
    const p = project(s.x, s.y, dirX, dirY, plX, plY);
    if (p.depth < 1) continue;
    if (s.kind === "towers") drawTowers(p.sx, p.size, t);
    else drawPyramid(p.sx, p.size, t);
  }
}

// The Gold and Silver Towers, twisting around each other
function drawTowers(x, size, t) {
  const height = 14, steps = 70;
  const segs = [];
  for (let i = 0; i < steps; i++) {
    const z = (i / steps) * height;
    for (const which of [0, 1]) {
      const a = z * 0.55 + which * Math.PI + t * 0.15;
      segs.push({ z, which, front: Math.cos(a), off: Math.sin(a) });
    }
  }
  segs.sort((a, b) => a.front - b.front); // the back of each twist first
  for (const s of segs) {
    const w = size * (0.9 - s.z * 0.035);
    const cx = x + s.off * size * 0.8;
    const y = screenY(s.z, size);
    const shade = 0.65 + 0.35 * (s.front + 1) / 2;
    const base = s.which === 0 ? [255, 205, 70] : [220, 228, 240];
    ctx.fillStyle = css(base, shade);
    ctx.fillRect(cx - w / 2, y - size * height / steps - 1, w, size * height / steps + 2);
  }
  // Sparkly tips on top
  for (const which of [0, 1]) {
    const a = height * 0.55 + which * Math.PI + t * 0.15;
    const cx = x + Math.sin(a) * size * 0.8, y = screenY(height, size);
    ctx.fillStyle = which === 0 ? "#ffe27a" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx, y - size * 1.6);
    ctx.lineTo(cx + size * 0.3, y);
    ctx.lineTo(cx - size * 0.3, y);
    ctx.closePath();
    ctx.fill();
  }
}

// The giant glass pyramid
function drawPyramid(x, size, t) {
  const h = 11, half = 9;
  const top = screenY(h, size), bottom = screenY(0, size);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, top);
  ctx.lineTo(x + half * size, bottom);
  ctx.lineTo(x - half * size, bottom);
  ctx.closePath();
  const g = ctx.createLinearGradient(x - half * size, top, x + half * size, bottom);
  g.addColorStop(0, "rgba(220,245,255,0.85)");
  g.addColorStop(0.5, "rgba(150,210,240,0.75)");
  g.addColorStop(1, "rgba(200,235,255,0.85)");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.clip();
  // Floors inside, and a moving shine
  ctx.strokeStyle = "rgba(232,194,90,0.8)";
  ctx.lineWidth = Math.max(1, size * 0.05);
  for (let z = 2.5; z < h; z += 2.5) {
    const y = screenY(z, size), w = half * size * (1 - z / h);
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  const shine = ((t * 0.2) % 1) * 2 - 0.5;
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(x + shine * half * size, top, size * 1.2, bottom - top);
  ctx.restore();
  ctx.strokeStyle = "#e8c25a";
  ctx.lineWidth = Math.max(2, size * 0.08);
  ctx.beginPath();
  ctx.moveTo(x, top);
  ctx.lineTo(x + half * size, bottom);
  ctx.moveTo(x, top);
  ctx.lineTo(x - half * size, bottom);
  ctx.moveTo(x, top);
  ctx.lineTo(x, bottom);
  ctx.stroke();
}

// ---------- Things in the halls: drawn from far to near, hidden behind walls ----------
function drawSprites(dirX, dirY, plX, plY) {
  const t = performance.now() / 1000;
  const list = [];
  for (const c of map.coins) if (!c.got) list.push({ x: c.x, y: c.y, draw: drawCoin, data: c });
  for (const it of map.items) if (!it.got) list.push({ x: it.x, y: it.y, draw: ITEM_DRAWERS[it.kind], data: it });
  for (const ex of map.exits) if (!ex.hidden) list.push({ x: ex.x, y: ex.y, draw: drawExit, data: ex, wide: true });
  for (const l of map.lasers) list.push({ x: l.x, y: l.y, draw: drawLaser, data: l, wide: true });
  for (const h of map.holes) list.push({ x: h.x, y: h.y, draw: drawHole, data: h, wide: true });
  for (const d of map.decor) {
    if (Math.abs(d.x - px) + Math.abs(d.y - py) < SETTINGS.viewDistance) {
      list.push({ x: d.x, y: d.y, draw: DECOR_DRAWERS[d.kind], data: d, wide: d.wide });
    }
  }

  for (const s of list) {
    const p = project(s.x, s.y, dirX, dirY, plX, plY);
    s.depth = p.depth; s.sx = p.sx; s.size = p.size;
  }
  list.sort((a, b) => b.depth - a.depth);

  for (const s of list) {
    // Standing on (or right next to) the stairs: draw all of them, nothing is in the way
    if (s.draw === drawExit && s.data.style !== "door" && Math.hypot(s.x - px, s.y - py) < 1.3) {
      ctx.save();
      s.draw(s.sx, s.size, s.data, t, s.depth);
      ctx.restore();
      continue;
    }
    if (s.depth < 0.15 || s.depth > SETTINGS.viewDistance + 4) continue;
    const halfW = s.size * (s.wide ? 0.8 : 0.3);
    const c0 = Math.max(0, Math.floor((s.sx - halfW) / COL_W));
    const c1 = Math.min(RAYS - 1, Math.floor((s.sx + halfW) / COL_W));
    if (c0 > c1) continue;
    // Only draw the parts not hidden behind a wall
    ctx.save();
    ctx.beginPath();
    let run = -1, any = false;
    for (let c = c0; c <= c1 + 1; c++) {
      const visible = c <= c1 && zBuffer[c] > s.depth;
      if (visible && run < 0) run = c;
      if (!visible && run >= 0) { ctx.rect(run * COL_W, 0, (c - run) * COL_W, H); run = -1; any = true; }
    }
    if (!any) { ctx.restore(); continue; }
    ctx.clip();
    ctx.globalAlpha = 1 - Math.min(1, s.depth / SETTINGS.viewDistance) * (map.outdoor ? 0.4 : 0.85);
    s.draw(s.sx, s.size, s.data, t, s.depth);
    ctx.restore();
  }
}

// Where something at height z (0 = floor, 1 = ceiling) appears on screen
function screenY(z, size) { return H / 2 + lookY + (eyeZ - z) * size; }

function glowBehind(x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color + "aa");
  g.addColorStop(1, color + "00");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// A box from height z0 to z1, w wide (in tiles)
function box(x, size, w, z0, z1, color) {
  const top = screenY(z1, size), bottom = screenY(z0, size);
  ctx.fillStyle = color;
  ctx.fillRect(x - w * size / 2, top, w * size, bottom - top);
}

function drawCoin(x, size, c, t) {
  const y = screenY(0.42 + Math.sin(t * 2 + c.phase) * 0.05, size);
  const r = size * 0.085;
  const squash = Math.max(0.15, Math.abs(Math.cos(t * 2.5 + c.phase))); // spinning
  ctx.fillStyle = "#c98f00";
  ctx.beginPath();
  ctx.ellipse(x, y, r * squash, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd23f";
  ctx.beginPath();
  ctx.ellipse(x, y, r * squash * 0.78, r * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillRect(x - r * squash * 0.25, y - r * 0.5, Math.max(1, r * squash * 0.15), r * 0.5);
}

// ---------- Mission items ----------
function drawCrystal(x, size, it, t) { // a crystal that leaps up and down
  const leap = Math.abs(Math.sin(t * 2.2 + it.phase));
  const y = screenY(0.22 + leap * 0.42, size);
  const h = size * 0.2, w = size * 0.09;
  glowBehind(x, y, size * 0.2, it.color);
  ctx.fillStyle = it.color;
  ctx.beginPath();
  ctx.moveTo(x, y - h / 2);
  ctx.lineTo(x + w, y - h * 0.1);
  ctx.lineTo(x, y + h / 2);
  ctx.lineTo(x - w, y - h * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.moveTo(x, y - h / 2);
  ctx.lineTo(x - w * 0.6, y - h * 0.12);
  ctx.lineTo(x - w * 0.1, y - h * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(x, screenY(0, size) - 2, w * (1.2 - leap * 0.6), w * 0.25, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawKey(x, size, it, t) {
  const y = screenY(0.42 + Math.sin(t * 2 + it.phase) * 0.06, size);
  const s = size * 0.06;
  glowBehind(x, y, size * 0.18, it.color);
  ctx.strokeStyle = it.color;
  ctx.fillStyle = it.color;
  ctx.lineWidth = Math.max(2, s * 0.45);
  ctx.beginPath();
  ctx.arc(x - s * 1.2, y, s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillRect(x - s * 0.2, y - s * 0.22, s * 2.6, s * 0.44);
  ctx.fillRect(x + s * 1.6, y, s * 0.4, s * 0.8);
  ctx.fillRect(x + s * 2.1, y, s * 0.4, s * 0.6);
}

function drawEgg(x, size, it, t) {
  const wobble = Math.sin(t * 3 + it.phase) * 0.12;
  const y = screenY(0.17, size);
  const w = size * 0.07, h = size * 0.095;
  glowBehind(x, y, size * 0.16, it.color);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(wobble);
  ctx.fillStyle = it.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  for (const [sx, sy] of [[-0.4, -0.3], [0.3, 0.1], [-0.1, 0.5]]) {
    ctx.beginPath();
    ctx.arc(sx * w, sy * h, w * 0.18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawStar(x, size, it, t) {
  const y = screenY(0.45 + Math.sin(t * 2 + it.phase) * 0.06, size);
  const r = size * 0.09;
  const spin = t * 1.5 + it.phase;
  glowBehind(x, y, size * 0.2, it.color);
  ctx.fillStyle = it.color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = spin + (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    const sx = x + Math.cos(a) * rr * Math.abs(Math.cos(spin * 0.7)), sy = y + Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  ctx.fill();
}

function drawFlame(x, size, it, t) { // a flickering golden flame
  const y = screenY(0.4, size);
  const flick = 1 + Math.sin(t * 12 + it.phase) * 0.08;
  glowBehind(x, y, size * 0.25, it.color);
  for (const [k, color] of [[1, it.color], [0.55, "#fff6c8"]]) {
    const h = size * 0.2 * k * flick, w = size * 0.08 * k;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.quadraticCurveTo(x + w * 1.4, y - h * 0.2, x, y + h * 0.35);
    ctx.quadraticCurveTo(x - w * 1.4, y - h * 0.2, x, y - h);
    ctx.fill();
  }
}

function drawHorseshoe(x, size, it, t) { // a shiny silver horseshoe
  const y = screenY(0.42 + Math.sin(t * 2 + it.phase) * 0.06, size);
  const r = size * 0.075;
  glowBehind(x, y, size * 0.22, "#ffffff");
  ctx.strokeStyle = it.color;
  ctx.lineWidth = Math.max(2, r * 0.45);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * 0.1, Math.PI * 0.9, true);
  ctx.stroke();
  ctx.lineCap = "butt";
  ctx.fillStyle = "rgba(120,130,150,0.9)";
  for (const a of [0.3, 0.7, 1.3, 1.7]) {
    ctx.beginPath();
    ctx.arc(x + Math.cos(-Math.PI * a / 2) * r, y + Math.sin(-Math.PI * a / 2) * r, Math.max(1, r * 0.09), 0, Math.PI * 2);
    ctx.fill();
  }
}

const ITEM_DRAWERS = { crystal: drawCrystal, key: drawKey, egg: drawEgg, star: drawStar, flame: drawFlame, horseshoe: drawHorseshoe };

// ---------- Exits: stairs, doors to the towers and the pyramid, the way outside ----------
// Real stairs you can walk down (or up): steps, railings and a sign above them
// Fill a flat shape in the 3D world (points are [x, y, height]), cutting off any part behind you
function fillShape3D(pts, color) {
  const inv = 1 / (cam.plX * cam.dirY - cam.dirX * cam.plY);
  const cs = pts.map(([x, y, z]) => {
    const rx = x - px, ry = y - py;
    return [inv * (cam.dirY * rx - cam.dirX * ry), inv * (-cam.plY * rx + cam.plX * ry), z]; // [side, depth, z]
  });
  const near = 0.04, out = [];
  for (let i = 0; i < cs.length; i++) {
    const a = cs[i], b = cs[(i + 1) % cs.length];
    if (a[1] >= near) out.push(a);
    if ((a[1] >= near) !== (b[1] >= near)) {
      const k = (near - a[1]) / (b[1] - a[1]);
      out.push([a[0] + (b[0] - a[0]) * k, near, a[2] + (b[2] - a[2]) * k]);
    }
  }
  if (out.length < 3) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  out.forEach(([s, d, z], i) => {
    const sx = (W / 2) * (1 + s / d), sy = H / 2 + lookY + (eyeZ - z) * H / d;
    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
  });
  ctx.closePath();
  ctx.fill();
}

// The steps, landing, hallway floor and handrail of the stairwell, drawn from far to near
function drawStairwellSteps(fogRGB) {
  const sw = map.stairwell, per = STAIRWELL.stepsPerTile, run = 1 / per, rise = STAIRWELL.rise;
  const stone = rgbOf(level().trim), steel = [150, 154, 164];
  const shapes = [];
  const add = (d, pts, rgb) => shapes.push({ d, pts, rgb });
  const total = sw.S * per;
  const i0 = Math.max(0, Math.floor((px - sw.X0 - SETTINGS.viewDistance) / run));
  const i1 = Math.min(total - 1, Math.floor((px - sw.X0 + SETTINGS.viewDistance) / run));
  for (let i = i0; i <= i1; i++) {
    const a0 = sw.X0 + i * run, a1 = a0 + run, z = sw.sgn * (i + 0.5) * rise;
    const zBefore = i === 0 ? 0 : z - sw.sgn * rise;
    const d = Math.abs((a0 + a1) / 2 - px);
    add(d, [[a0, 1, z], [a1, 1, z], [a1, 2, z], [a0, 2, z]], mix(stone, [0, 0, 0], 0.25 + (i % 2) * 0.06));  // the step
    add(d - 0.001, [[a0, 1, z], [a0 + 0.03, 1, z], [a0 + 0.03, 2, z], [a0, 2, z]], mix(stone, [255, 255, 255], 0.25)); // its edge
    if ((px - a0) * -sw.sgn > 0) {                                                                    // the front of the step
      add(Math.abs(a0 - px) + 0.01, [[a0, 1, zBefore], [a0, 2, zBefore], [a0, 2, z], [a0, 1, z]], mix(stone, [0, 0, 0], 0.5));
    }
  }
  add(Math.abs(1.5 - px), [[1, 1, 0], [sw.X0, 1, 0], [sw.X0, 2, 0], [1, 2, 0]], mix(stone, [0, 0, 0], 0.3)); // the landing at the top
  for (let x = sw.X0 + sw.S; x < sw.D; x++) {                                                               // the hallway floor
    add(Math.abs(x + 0.5 - px), [[x, 1, sw.bottom], [x + 1, 1, sw.bottom], [x + 1, 2, sw.bottom], [x, 2, sw.bottom]],
        mix(rgbOf(level().floor), [0, 0, 0], x % 2 ? 0.2 : 0.3));
  }
  // A handrail along the wall
  for (let x = sw.X0; x < sw.X0 + sw.S; x++) {
    const h0 = map.eyeAt(x) + 0.22, h1 = map.eyeAt(x + 1) + 0.22;
    add(Math.abs(x + 0.5 - px) - 0.3, [[x, 1.03, h0], [x + 1, 1.03, h1], [x + 1, 1.03, h1 - 0.03], [x, 1.03, h0 - 0.03]], steel);
  }
  shapes.sort((a, b) => b.d - a.d);
  for (const s of shapes) {
    const fog = Math.min(1, Math.max(0, s.d) / SETTINGS.viewDistance);
    fillShape3D(s.pts, css(mix(s.rgb, fogRGB, fog)));
  }
}

// One strip of the gold double doors at the end of the way outside. Each door slides
// away from the middle as they open.
function drawGoldDoorStrip(x, top, lineH, wallX, open, fog, fogRGB) {
  const left = wallX < 0.5;
  const u = left ? wallX + open / 2 : wallX - open / 2;   // where on its door this strip is (0 to 1 across both)
  const v = left ? u / 0.5 : (u - 0.5) / 0.5;             // 0 to 1 across this one door
  const shine = 0.85 + 0.25 * Math.sin(v * Math.PI);      // shinier in the middle of each door
  let rgb = mix([232, 186, 70], [255, 236, 150], Math.max(0, shine - 0.85) * 2.5);
  const edge = v < 0.06 || v > 0.94;                      // the door's edges
  const paint = (y0, y1, c) => {
    ctx.fillStyle = css(mix(c, fogRGB, fog * 0.8));
    ctx.fillRect(x, top + lineH * y0, COL_W, lineH * (y1 - y0) + 1);
  };
  paint(0, 1, edge ? [150, 110, 30] : rgb);
  if (!edge) {
    // Two raised panels on each door
    const inPanel = v > 0.18 && v < 0.82;
    if (inPanel) {
      paint(0.1, 0.12, [160, 118, 34]);
      paint(0.45, 0.47, [160, 118, 34]);
      paint(0.55, 0.57, [160, 118, 34]);
      paint(0.88, 0.9, [160, 118, 34]);
    }
    if (Math.abs(v - 0.18) < 0.025 || Math.abs(v - 0.82) < 0.025) {
      paint(0.1, 0.47, [170, 128, 40]);
      paint(0.55, 0.9, [170, 128, 40]);
    }
    // The handles, next to the middle where the doors meet
    const handleV = left ? 0.88 : 0.12;
    if (Math.abs(v - handleV) < 0.035) paint(0.42, 0.6, [255, 248, 210]);
  }
  paint(0, 0.025, [120, 86, 20]); // the top of the door frame
}

// A lamp on the stairwell wall
function drawSconce(x, size, d) {
  const y = screenY(d.z, size);
  glowBehind(x, y, size * 0.35, "#ffd27a");
  ctx.fillStyle = "#4a3a28";
  ctx.fillRect(x - size * 0.025, y + size * 0.02, size * 0.05, size * 0.07);
  ctx.fillStyle = "#ffe9b0";
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1.5, size * 0.035), 0, Math.PI * 2);
  ctx.fill();
}

// The next level's name, glowing above the door at the end of the hallway
function drawStairSign(x, size, d) {
  const y = screenY(d.z, size);
  ctx.font = `bold ${Math.max(8, size * 0.09)}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = d.color;
  ctx.shadowBlur = 12;
  ctx.fillStyle = d.color;
  ctx.fillText(d.text, x, y);
  ctx.shadowBlur = 0;
}

function drawStairway(ex, t) {
  const L = level();
  const open = exitOpen(ex);
  const [dx, dy] = ex.dir, ax = -dy, ay = dx;            // along the stairs, and across them
  const down = ex.style === "down";
  const steps = 6, rise = STAIR_HEIGHT / steps, run = 0.9 / steps, half = 0.42;
  const end = down ? -STAIR_HEIGHT : STAIR_HEIGHT;       // the height of the bottom (or top) of the stairs
  // A point on the stairs: a = along (-0.45 is where you step on, 0.45 is the door), s = across, z = height
  const pt = (a, s, z) => {
    const p = project(ex.x + dx * a + ax * s, ex.y + dy * a + ay * s, cam.dirX, cam.dirY, cam.plX, cam.plY);
    return p.depth > 0.06 ? [p.sx, screenY(z, p.size)] : null;
  };
  const shape = (pts, color) => {
    if (pts.some(p => !p)) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
    ctx.closePath();
    ctx.fill();
  };
  const rect = (a, s0, s1, z0, z1, color) => shape([pt(a, s0, z0), pt(a, s1, z0), pt(a, s1, z1), pt(a, s0, z1)], color);
  const line = (p1, p2, color, width) => {
    if (!p1 || !p2) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.stroke();
  };
  const stone = rgbOf(L.trim), dark = rgbOf(L.wall);

  // The dark way on, at the bottom (or top) of the steps: the stairwell carries on from here
  const drawDoor = () => {
    rect(0.47, -half, half, Math.min(0, end), down ? 0 : 0.98, css(dark, 0.6));
    rect(0.46, -0.36, 0.36, end, down ? Math.min(-0.02, end + 0.75) : 0.96, "#060609");
  };

  if (down) {
    // A stairwell in the floor: dark walls going down, the door at the bottom, and the steps
    shape([pt(-0.45, -half, 0), pt(-0.45, half, 0), pt(0.45, half, 0), pt(0.45, -half, 0)], "#040406");
    for (const s of [-half, half]) {
      shape([pt(-0.45, s, 0), pt(0.45, s, 0), pt(0.45, s, end), pt(-0.45, s, -rise)], css(dark, 0.45));
    }
    drawDoor();
    for (let i = steps - 1; i >= 0; i--) {
      const a0 = -0.45 + i * run, z = -(i + 1) * rise;
      const shade = 1 - i * 0.09;
      shape([pt(a0, -half, z), pt(a0, half, z), pt(a0 + run, half, z), pt(a0 + run, -half, z)], css(mix(stone, [0, 0, 0], 1 - shade)));
      rect(a0, -half, half, z, z + rise, css(stone, shade * 0.6));
      line(pt(a0, -half, z), pt(a0, half, z), css(stone, Math.min(1.2, shade + 0.25)), 2);
    }
  } else {
    // Steps going up to a door at the top
    drawDoor();
    for (const s of [-half, half]) {
      shape([pt(-0.45, s, 0), pt(0.45, s, 0), pt(0.45, s, end), pt(0.45 - run, s, end)], css(dark, 0.7));
    }
    for (let i = steps - 1; i >= 0; i--) {
      const a0 = -0.45 + i * run, z0 = i * rise, z1 = (i + 1) * rise;
      shape([pt(a0, -half, z1), pt(a0, half, z1), pt(a0 + run, half, z1), pt(a0 + run, -half, z1)], css(stone));   // tread
      rect(a0, -half, half, z0, z1, css(stone, 0.7));                                                              // riser
    }
  }

  // Railings on both sides
  for (const s of [-half - 0.03, half + 0.03]) {
    line(pt(-0.45, s, 0), pt(-0.45, s, 0.5), "#c9ccd6", 3);
    line(pt(0.45, s, end), pt(0.45, s, end + 0.5), "#c9ccd6", 3);
    line(pt(-0.45, s, 0.5), pt(0.45, s, end + 0.5), "#e3e6ee", 3);
  }

  // Locked: a red rope across the top step
  if (!open) {
    line(pt(-0.47, -half, 0.32), pt(-0.47, half, 0.32), "#ff3b4a", 5);
    line(pt(-0.47, -half, 0.32), pt(-0.47, half, 0.32), "#ff8a95", 1.5);
  }

  // A sign above the stairs
  const sign = project(ex.x - dx * 0.45, ex.y - dy * 0.45, cam.dirX, cam.dirY, cam.plX, cam.plY);
  if (sign.depth > 0.3 && stairProgress(ex) < 0) {
    const fontSize = Math.max(9, sign.size * 0.07);
    const y = screenY(0.95, sign.size);
    const color = open ? L.glow : "#ff8a9d";
    if (open) glowBehind(sign.sx, y, sign.size * 0.3, L.glow);
    ctx.font = `bold ${fontSize}px Trebuchet MS`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(open ? `${ex.label} ${down ? "▼" : "▲"}` : "LOCKED", sign.sx, y);
  }
}

function drawExit(x, size, ex, t) {
  if (ex.style !== "door") { drawStairway(ex, t); return; }
  const L = level();
  const open = !ex.locked && (!ex.needsMission || missionDone);
  const color = open ? (map.outdoor ? "#ffd84a" : L.glow) : "#777777";
  const top = screenY(0.85, size), bottom = screenY(0, size);
  const w = size * 0.32;
  if (open) glowBehind(x, (top + bottom) / 2, size * 0.5, color);
  ctx.fillStyle = "#050505";
  ctx.fillRect(x - w, top, w * 2, bottom - top);
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) { // steps disappearing into the dark
    const k = i / 5, sw = w * (1 - k * 0.6);
    ctx.fillRect(x - sw, bottom - (bottom - top) * (0.08 + k * 0.17), sw * 2, Math.max(1, size * 0.012));
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.015);
  ctx.strokeRect(x - w, top, w * 2, bottom - top);
  const fontSize = Math.max(9, size * 0.07);
  ctx.font = `bold ${fontSize}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = map.outdoor ? (open ? "#7a4a00" : "#444") : color;
  ctx.fillText(open ? ex.label : "LOCKED", x, top - fontSize * 1.8);
  if (open) {
    const bob = Math.sin(t * 5) * size * 0.02;
    ctx.beginPath();
    ctx.moveTo(x - fontSize * 0.6, top - fontSize * 0.9 + bob);
    ctx.lineTo(x + fontSize * 0.6, top - fontSize * 0.9 + bob);
    ctx.lineTo(x, top - fontSize * 0.1 + bob);
    ctx.closePath();
    ctx.fill();
  }
}

// ---------- Traps ----------
function drawLaser(x, size, l, t) {
  const s = laserState(l, t);
  box(x - size * 0.45, size, 0.05, 0, 0.85, "#555c66"); // the two laser posts
  box(x + size * 0.45, size, 0.05, 0, 0.85, "#555c66");
  for (const z of [0.2, 0.42, 0.64]) {
    const y = screenY(z, size);
    if (s === "on") {
      ctx.fillStyle = "rgba(255,40,60,0.35)";
      ctx.fillRect(x - size * 0.45, y - size * 0.02, size * 0.9, size * 0.04);
      ctx.fillStyle = "#ff3048";
      ctx.fillRect(x - size * 0.45, y - Math.max(1, size * 0.006), size * 0.9, Math.max(2, size * 0.012));
    } else {
      const flash = s === "warning" && Math.floor(t * 12) % 2 === 0;
      ctx.fillStyle = flash ? "#ff7080" : "#802030";
      ctx.fillRect(x - size * 0.47, y - size * 0.01, size * 0.04, size * 0.02);
      ctx.fillRect(x + size * 0.43, y - size * 0.01, size * 0.04, size * 0.02);
    }
  }
}

function drawHole(x, size, h, t, depth) {
  const y = screenY(0, size);
  const rx = size * 0.4, ry = rx * Math.max(0.08, Math.min(0.7, 0.45 / depth));
  ctx.fillStyle = "#ffd23f";                    // a yellow warning ring
  ctx.beginPath();
  ctx.ellipse(x, y, rx * 1.12, ry * 1.12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#050507";                    // and a deep, dark hole
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- Furniture and decorations ----------
function drawDesk(x, size) {
  box(x, size, 0.5, 0.33, 0.37, "#8a5a2b");
  box(x, size, 0.46, 0.2, 0.33, "#6b4420");
  box(x - size * 0.2, size, 0.04, 0, 0.2, "#4a2e15");
  box(x + size * 0.2, size, 0.04, 0, 0.2, "#4a2e15");
  box(x - size * 0.08, size, 0.12, 0.37, 0.39, "#f2efe6");
  box(x + size * 0.1, size, 0.02, 0.37, 0.44, "#f2c230");
}

function drawTeacherDesk(x, size) {
  box(x, size, 0.8, 0.38, 0.43, "#7a4a22");
  box(x, size, 0.76, 0.05, 0.38, "#5e3818");
  box(x, size, 0.6, 0.12, 0.3, "#704422");
  box(x - size * 0.22, size, 0.14, 0.43, 0.5, "#b2343e");
  box(x - size * 0.22, size, 0.13, 0.5, 0.55, "#2f6bb0");
  box(x + size * 0.2, size, 0.08, 0.43, 0.52, "#d94e4e");
}

function drawReadingTable(x, size) {
  box(x, size, 0.86, 0.32, 0.36, "#7a4a22");
  box(x - size * 0.38, size, 0.05, 0, 0.32, "#4a2e15");
  box(x + size * 0.38, size, 0.05, 0, 0.32, "#4a2e15");
  box(x - size * 0.18, size, 0.16, 0.36, 0.38, "#f2efe6");
  box(x - size * 0.18, size, 0.005, 0.36, 0.385, "#9b8f74");
  box(x + size * 0.2, size, 0.12, 0.36, 0.42, "#2e7d4f");
}

function drawCauldron(x, size, d, t) {
  const y = screenY(0.18, size), r = size * 0.16;
  ctx.fillStyle = "#1c1c22";
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.9, 0, 0, Math.PI * 2);
  ctx.fill();
  glowBehind(x, screenY(0.32, size), size * 0.2, "#7dff6a");
  ctx.fillStyle = "#59e04b";
  ctx.beginPath();
  ctx.ellipse(x, screenY(0.3, size), r * 0.85, r * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.6 + i / 3 + d.phase) % 1;
    ctx.fillStyle = `rgba(160,255,140,${1 - k})`;
    ctx.beginPath();
    ctx.arc(x + Math.sin(i * 2 + d.phase) * r * 0.5, screenY(0.3 + k * 0.25, size), size * 0.015, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGlobe(x, size, d, t) {
  box(x, size, 0.03, 0, 0.3, "#6b4420");
  box(x, size, 0.2, 0, 0.03, "#6b4420");
  const y = screenY(0.42, size), r = size * 0.12;
  ctx.fillStyle = "#2f6bd0";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3cae5a";
  const spin = (t * 0.3 + d.phase) % 1;
  for (const [a, b] of [[0.1, 0.3], [0.55, 0.2]]) {
    const cx = x + Math.sin((spin + a) * Math.PI * 2) * r * 0.6;
    ctx.beginPath();
    ctx.ellipse(cx, y - r * 0.2 + b * r, r * 0.25 * Math.abs(Math.cos((spin + a) * Math.PI * 2)) + 1, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStarOrb(x, size, d, t) {
  box(x, size, 0.05, 0, 0.3, "#3a3a4a");
  const y = screenY(0.5, size);
  glowBehind(x, y, size * 0.22, "#ffe36e");
  ctx.fillStyle = "#ffe36e";
  ctx.beginPath();
  ctx.arc(x, y, size * 0.05, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const a = t * (1 + i * 0.4) + d.phase + i * 2;
    const rr = size * (0.08 + i * 0.05);
    ctx.fillStyle = ["#7ab8ff", "#ff9a5e", "#c38cff"][i];
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.35, size * 0.018, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTank(x, size, d, t) {
  box(x, size, 0.42, 0, 0.18, "#4a2e15");                      // the table
  box(x, size, 0.4, 0.18, 0.48, "rgba(110,200,230,0.45)");      // the water
  box(x, size, 0.4, 0.18, 0.21, "#d8c48a");                     // sand at the bottom
  // Some seaweed swaying
  ctx.fillStyle = "#2f9e4f";
  for (const [ox, h] of [[-0.14, 0.16], [0.13, 0.12]]) {
    const sway = Math.sin(t * 1.5 + ox * 20) * size * 0.01;
    ctx.beginPath();
    ctx.ellipse(x + ox * size + sway, screenY(0.21 + h / 2, size), size * 0.012, h * size / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two fish swimming back and forth
  drawFish(x + Math.sin(t * 0.9 + d.phase) * size * 0.11, screenY(0.36, size), size * 0.05,
           Math.cos(t * 0.9 + d.phase), "#ff8a3d", "#ffffff");
  drawFish(x + Math.sin(t * 0.7 + d.phase + 2) * size * 0.1, screenY(0.27, size), size * 0.035,
           Math.cos(t * 0.7 + d.phase + 2), "#3fa9ff", "#ffe14d");
  // Bubbles going up
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.5 + i / 3 + d.phase) % 1;
    ctx.fillStyle = `rgba(255,255,255,${0.8 - k * 0.6})`;
    ctx.beginPath();
    ctx.arc(x + (i - 1) * size * 0.06, screenY(0.22 + k * 0.25, size), size * 0.008, 0, Math.PI * 2);
    ctx.fill();
  }
  box(x, size, 0.4, 0.47, 0.49, "#b9e6f2");                     // the top of the glass
}

// A little fish: body, tail, fin, stripe and an eye. heading > 0 means it swims to the right.
function drawFish(x, y, s, heading, body, stripe) {
  const dir = heading >= 0 ? 1 : -1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.fillStyle = body;
  ctx.beginPath();                                   // the tail
  ctx.moveTo(-s * 0.7, 0);
  ctx.lineTo(-s * 1.4, -s * 0.55);
  ctx.lineTo(-s * 1.25, 0);
  ctx.lineTo(-s * 1.4, s * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();                                   // the body
  ctx.ellipse(0, 0, s, s * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();                                   // the top fin
  ctx.moveTo(-s * 0.3, -s * 0.45);
  ctx.lineTo(s * 0.15, -s * 0.85);
  ctx.lineTo(s * 0.35, -s * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = stripe;                            // a stripe
  ctx.fillRect(-s * 0.15, -s * 0.5, s * 0.22, s);
  ctx.fillStyle = "#ffffff";                         // the eye
  ctx.beginPath();
  ctx.arc(s * 0.55, -s * 0.12, s * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#111111";
  ctx.beginPath();
  ctx.arc(s * 0.6, -s * 0.12, s * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBookPile(x, size) {
  const colors = ["#b2343e", "#2f6bb0", "#2e7d4f", "#c99a2a", "#7a3c9a"];
  colors.forEach((c, i) => box(x + (i % 2 ? 1 : -1) * size * 0.02, size, 0.28 - i * 0.02, i * 0.06, i * 0.06 + 0.055, c));
}

function drawCrystalOrb(x, size, d, t) {
  box(x, size, 0.05, 0, 0.25, "#3a3a4a");
  const y = screenY(0.45 + Math.sin(t * 1.5 + d.phase) * 0.04, size);
  glowBehind(x, y, size * 0.25, "#c38cff");
  ctx.fillStyle = "#d9b8ff";
  ctx.beginPath();
  ctx.arc(x, y, size * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(x - size * 0.02, y - size * 0.02, size * 0.02, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlant(x, size, d, t) {
  box(x, size, 0.2, 0, 0.18, "#a0522d");
  ctx.fillStyle = "#2f9e4f";
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.45 + Math.sin(t + d.phase + i) * 0.05;
    ctx.save();
    ctx.translate(x, screenY(0.18, size));
    ctx.rotate(a + Math.PI / 2);
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.12, size * 0.035, size * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawLamp(x, size) {
  const y = screenY(0.9, size);
  box(x, size, 0.01, 0.95, 1, "#333");
  glowBehind(x, y, size * 0.18, "#ffe9a8");
  ctx.fillStyle = "#fff4cf";
  ctx.beginPath();
  ctx.arc(x, y, size * 0.035, 0, Math.PI * 2);
  ctx.fill();
}

// Outside
function drawTree(x, size, d, t) {
  box(x, size, 0.1, 0, 0.75, "#6b4420");
  const sway = Math.sin(t * 0.8 + d.phase) * size * 0.01;
  for (const [ox, oz, r, c] of [[-0.12, 0.95, 0.3, "#2f8a3e"], [0.14, 1.0, 0.28, "#3aa04a"], [0, 1.25, 0.3, "#46b456"]]) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x + ox * size + sway, screenY(oz, size), r * size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBench(x, size) {
  box(x, size, 0.8, 0.22, 0.26, "#8a5a2b");
  box(x, size, 0.8, 0.34, 0.4, "#8a5a2b");
  box(x - size * 0.34, size, 0.04, 0, 0.22, "#333");
  box(x + size * 0.34, size, 0.04, 0, 0.22, "#333");
}

function drawLampPost(x, size, d) {
  box(x, size, 0.04, 0, 1.2, "#2a2a30");
  const y = screenY(1.2, size);
  glowBehind(x, y, size * 0.2, "#fff1b8");
  ctx.fillStyle = "#fff6d0";
  ctx.beginPath();
  ctx.arc(x, y, size * 0.05, 0, Math.PI * 2);
  ctx.fill();
}

function drawFountain(x, size, d, t) {
  box(x, size, 1.5, 0, 0.18, "#b9c2cc");
  box(x, size, 1.36, 0.14, 0.17, "#5fb3e8");
  box(x, size, 0.12, 0.17, 0.6, "#b9c2cc");
  for (let i = 0; i < 6; i++) { // water splashing up and down
    const k = (t * 0.8 + i / 6) % 1;
    const a = (i / 6) * Math.PI * 2;
    ctx.fillStyle = `rgba(170,220,255,${0.9 - k * 0.7})`;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * size * 0.35 * k, screenY(0.6 + Math.sin(k * Math.PI) * 0.35, size), size * 0.025, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The principal's office
function drawBigDesk(x, size) {
  box(x, size, 1.3, 0.4, 0.46, "#4a1f10");
  box(x, size, 1.24, 0.05, 0.4, "#3a170b");
  box(x, size, 1.0, 0.15, 0.32, "#52230f");
  box(x, size, 1.26, 0.44, 0.46, "#e8c25a");                 // gold edge
  box(x - size * 0.32, size, 0.2, 0.46, 0.475, "#f7f3e8");   // papers
  box(x - size * 0.27, size, 0.18, 0.475, 0.49, "#fffdf6");
  box(x + size * 0.05, size, 0.16, 0.46, 0.475, "#f7f3e8");
  box(x + size * 0.38, size, 0.04, 0.46, 0.62, "#e8c25a");   // a golden lamp
  glowBehind(x + size * 0.38, screenY(0.64, size), size * 0.12, "#fff1b8");
  box(x - size * 0.05, size, 0.08, 0.46, 0.56, "#c9302c");   // a fancy pen pot
  box(x, size, 0.5, 0.46, 0.78, "#2a120a");                  // the big chair behind
}

function drawSofa(x, size) {
  box(x, size, 1.0, 0.0, 0.28, "#7a1f3a");
  box(x, size, 1.0, 0.28, 0.5, "#8e2a48");
  box(x - size * 0.46, size, 0.1, 0.0, 0.38, "#6a1a32");
  box(x + size * 0.46, size, 0.1, 0.0, 0.38, "#6a1a32");
  box(x - size * 0.2, size, 0.25, 0.28, 0.36, "#e8c25a");    // a gold cushion
}

function drawCoffeeTable(x, size) {
  box(x, size, 0.6, 0.2, 0.24, "#3a170b");
  box(x, size, 0.05, 0, 0.2, "#e8c25a");
  box(x + size * 0.1, size, 0.12, 0.24, 0.3, "#f2efe6");      // a little vase
  ctx.fillStyle = "#ff6ec7";
  ctx.beginPath();
  ctx.arc(x + size * 0.1, screenY(0.34, size), size * 0.03, 0, Math.PI * 2);
  ctx.fill();
}

function drawChandelier(x, size, d, t) {
  box(x, size, 0.01, 0.85, 1, "#e8c25a");
  const y = screenY(0.82, size);
  glowBehind(x, y, size * 0.3, "#fff1b8");
  box(x, size, 0.5, 0.8, 0.82, "#e8c25a");
  for (let i = -2; i <= 2; i++) {
    ctx.fillStyle = Math.floor(t * 3 + i) % 3 === 0 ? "#ffffff" : "#cfe9ff";
    ctx.beginPath();
    ctx.arc(x + i * size * 0.1, y + size * 0.03, size * 0.018, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTrophy(x, size) {
  box(x, size, 0.16, 0, 0.3, "#3a170b");
  box(x, size, 0.08, 0.3, 0.36, "#e8c25a");
  ctx.fillStyle = "#ffd84a";
  ctx.beginPath();
  ctx.ellipse(x, screenY(0.44, size), size * 0.07, size * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawStinkCloud(x, size, d, t) {
  const y = screenY(0.4 + Math.sin(t + d.phase) * 0.08 + ((t * 0.05 + d.phase) % 0.4), size);
  ctx.fillStyle = "rgba(140,220,60,0.35)";
  for (const [ox, oy, r] of [[0, 0, 0.18], [0.14, 0.05, 0.13], [-0.13, 0.04, 0.14], [0.04, -0.1, 0.12]]) {
    ctx.beginPath();
    ctx.arc(x + ox * size, y + oy * size, r * size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The cafeteria
function drawLunchTable(x, size, d) {
  box(x, size, 1.5, 0.3, 0.34, "#d9dde3");                     // a long white table
  box(x, size, 1.4, 0.0, 0.3, "rgba(80,85,95,0.9)");
  box(x, size, 1.5, 0.12, 0.17, "#3f6fb5");                     // a bench in front
  const FOODS = ["#e03c32", "#fac83c", "#5aaf46", "#aa6e3c", "#ff963c"];
  for (let i = -2; i <= 2; i++) {                               // lunch trays with food on them
    const tx = x + i * size * 0.28;
    box(tx, size, 0.2, 0.34, 0.355, "#8a8f99");
    ctx.fillStyle = FOODS[(i + 2 + Math.floor(d.phase * 3)) % FOODS.length];
    ctx.beginPath();
    ctx.arc(tx - size * 0.03, screenY(0.37, size), size * 0.025, 0, Math.PI * 2);
    ctx.fill();
    box(tx + size * 0.05, size, 0.03, 0.355, 0.42, "#ffffff");  // a carton of milk
  }
}

function drawTrashCan(x, size) {
  box(x, size, 0.26, 0, 0.42, "#5a6270");
  box(x, size, 0.3, 0.42, 0.46, "#3e444e");
  box(x - size * 0.05, size, 0.03, 0.05, 0.38, "#6c7482");
}

// The common room
function drawBeanbag(x, size, d) {
  const colors = ["#e85d75", "#5d9be8", "#f2b134", "#7fd46b"];
  ctx.fillStyle = colors[Math.floor(d.phase * 10) % colors.length];
  ctx.beginPath();
  ctx.ellipse(x, screenY(0.13, size), size * 0.22, size * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.beginPath();
  ctx.ellipse(x - size * 0.06, screenY(0.18, size), size * 0.07, size * 0.04, 0, 0, Math.PI * 2);
  ctx.fill();
}

const DECOR_DRAWERS = {
  sconce: drawSconce, stairSign: drawStairSign,
  lunchTable: drawLunchTable, trashCan: drawTrashCan, beanbag: drawBeanbag,
  desk: drawDesk, teacherDesk: drawTeacherDesk, readingTable: drawReadingTable,
  cauldron: drawCauldron, globe: drawGlobe, starOrb: drawStarOrb, tank: drawTank,
  bookPile: drawBookPile, crystalOrb: drawCrystalOrb, plant: drawPlant, lamp: drawLamp,
  tree: drawTree, bench: drawBench, lampPost: drawLampPost, fountain: drawFountain,
  bigDesk: drawBigDesk, sofa: drawSofa, coffeeTable: drawCoffeeTable, chandelier: drawChandelier,
  trophy: drawTrophy, stinkCloud: drawStinkCloud,
};


// =====================================================================
//  THE MAP, THE SCREEN TEXT AND THE BUTTONS
// =====================================================================

// The full screen button: four corners pointing out (or in, to leave full screen)
function drawFullScreenButton() {
  const b = FULL_BTN;
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 9);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = 11, l = 6;
  const inward = isFullScreen() ? -1 : 1;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = cx + sx * r, y = cy + sy * (r - 3);
    ctx.beginPath();
    if (inward > 0) { ctx.moveTo(x - sx * l, y); ctx.lineTo(x, y); ctx.lineTo(x, y - sy * l); }
    else { ctx.moveTo(x, y - sy * l); ctx.lineTo(x - sx * l, y - sy * l); ctx.lineTo(x - sx * l, y); }
    ctx.stroke();
  }
}

function drawMap() {
  if (map.stairwell) return; // no map needed on the stairs
  const boxSize = 150, x0 = W - boxSize - 12, y0 = 12;
  const cell = boxSize / map.size;
  const L = level();
  ctx.fillStyle = map.outdoor ? "rgba(40,100,40,0.7)" : "rgba(0,0,0,0.6)";
  ctx.fillRect(x0 - 4, y0 - 4, boxSize + 8, boxSize + 8);
  const mapColors = { [WALL]: L.trim, [LOCKER]: L.glow, [SHELF]: "#a0683a", [BOARD]: "#3f9a6c", [BANNER]: L.glow,
                      [DOOR]: "#c48a4a", [GLASS]: "#9fd8ff", [HEDGE]: "#2f7d3a", [FANCY]: "#8a4a2a", [PAINTING]: "#e8c25a",
                      [COUNTER]: "#c0c6cf", [FIREPLACE]: "#ff7a2a" };
  ctx.globalAlpha = 0.8;
  for (let y = 0; y < map.size; y++) {
    for (let x = 0; x < map.size; x++) {
      const type = map.grid[y][x];
      if (type === HALL && map.roomAt[y][x] < 0) continue;
      ctx.fillStyle = type === HALL ? "rgba(255,233,168,0.35)" : mapColors[type];
      ctx.fillRect(x0 + x * cell, y0 + y * cell, cell + 0.5, cell + 0.5);
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#ffd23f";
  for (const c of map.coins) if (!c.got) ctx.fillRect(x0 + c.x * cell - 1, y0 + c.y * cell - 1, 2, 2);
  for (const it of map.items) {
    if (it.got) continue;
    ctx.fillStyle = it.color;
    ctx.beginPath();
    ctx.arc(x0 + it.x * cell, y0 + it.y * cell, Math.max(2.5, cell * 0.35), 0, Math.PI * 2);
    ctx.fill();
  }
  for (const h of map.holes) {
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath();
    ctx.arc(x0 + h.x * cell, y0 + h.y * cell, Math.max(3, cell * 0.45), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(x0 + h.x * cell, y0 + h.y * cell, Math.max(2, cell * 0.32), 0, Math.PI * 2);
    ctx.fill();
  }
  const t = performance.now() / 1000;
  for (const l of map.lasers) {
    ctx.fillStyle = laserState(l, t) === "on" ? "#ff3048" : "#80303a";
    ctx.fillRect(x0 + l.x * cell - 2, y0 + l.y * cell - 2, 4, 4);
  }
  for (const ex of map.exits) { // exits: white when you can use them, grey when locked
    const open = !ex.locked && (!ex.needsMission || missionDone);
    ctx.fillStyle = open ? "#ffffff" : "#777777";
    ctx.fillRect(x0 + (ex.x - 0.45) * cell, y0 + (ex.y - 0.45) * cell, Math.max(4, cell * 0.9), Math.max(4, cell * 0.9));
  }
  // You: an arrow pointing the way you're facing
  const mx = x0 + px * cell, my = y0 + py * cell, r = Math.max(5, cell * 0.7);
  ctx.fillStyle = "#ff3b3b";
  ctx.beginPath();
  ctx.moveTo(mx + Math.cos(ang) * r, my + Math.sin(ang) * r);
  ctx.lineTo(mx + Math.cos(ang + 2.5) * r * 0.7, my + Math.sin(ang + 2.5) * r * 0.7);
  ctx.lineTo(mx + Math.cos(ang - 2.5) * r * 0.7, my + Math.sin(ang - 2.5) * r * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = L.glow;
  ctx.lineWidth = 2;
  ctx.strokeRect(x0 - 4, y0 - 4, boxSize + 8, boxSize + 8);
  text("MAP", x0 + boxSize / 2, y0 + boxSize + 16, 12, "rgba(255,255,255,0.8)");
}

function text(str, x, y, size, color = "#fff", align = "center") {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Trebuchet MS`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

function fitText(str, x, y, size, color, maxWidth = W - 40, align = "center") {
  ctx.font = `bold ${size}px Trebuchet MS`;
  const fit = Math.min(size, size * maxWidth / ctx.measureText(str).width);
  text(str, x, y, fit, color, align);
}

function glowText(str, x, y, size, color) {
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  fitText(str, x, y, size, color);
  ctx.shadowBlur = 0;
}

function drawHUD() {
  const L = level();
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.fillRect(0, 0, 440, 84);
  ctx.shadowColor = L.glow;
  ctx.shadowBlur = 10;
  fitText(L.title.toUpperCase(), 14, 20, 20, map.outdoor ? "#ffffff" : L.glow, 330, "left");
  ctx.shadowBlur = 0;
  text(`${L.colors}  ·  ${L.motto}`, 14, 42, 13, "rgba(255,255,255,0.75)", "left");
  text(`Points: ${points}`, 14, 64, 18, "#ffd23f", "left");
  const hasWork = L.mission.items || L.mission.coins || L.mission.stink;
  const done = hasWork && missionDone && !L.mission.stink;
  fitText(done ? "Mission complete! Find the way on" : missionProgress(), 150, 64, 14,
          done ? "#7dff9a" : "#ffffff", 280, "left");
  if (map.items.length) {
    map.items.forEach((it, i) => {
      ctx.fillStyle = it.got ? it.color : "rgba(255,255,255,0.15)";
      ctx.beginPath();
      ctx.arc(20 + i * 16, 100, 6, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Pause button
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(PAUSE_BTN.x, PAUSE_BTN.y, PAUSE_BTN.w, PAUSE_BTN.h, 9);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.fillRect(PAUSE_BTN.x + 14, PAUSE_BTN.y + 10, 5, 18);
  ctx.fillRect(PAUSE_BTN.x + 25, PAUSE_BTN.y + 10, 5, 18);

  drawControls();
  const act = action();
  if (act && !paused) {
    ctx.fillStyle = "rgba(255,210,63,0.25)";
    ctx.strokeStyle = "#ffd23f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(ACTION_BTN.x, ACTION_BTN.y, ACTION_BTN.w, ACTION_BTN.h, 14);
    ctx.fill();
    ctx.stroke();
    text(act.button, ACTION_BTN.x + ACTION_BTN.w / 2, ACTION_BTN.y + ACTION_BTN.h / 2, 26, "#ffd23f");
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(W / 2 - 230, H / 2 + 104, 460, 32);
    text(act.text, W / 2, H / 2 + 120, 18, "#ffe9a8");
  }
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.fillRect(250, H - 24, 460, 20);
  ctx.fillRect(W - 110, H - 42, 106, 20);
  text("W / ↑ walk   ←/→ turn   A/D step sideways   drag to look   P pause   F full screen", W / 2 + 80, H - 14, 12,
       "rgba(255,255,255,0.8)");
  text(muted ? "Sound off (M)" : "Sound on (M)", W - 14, H - 32, 12, "rgba(255,255,255,0.8)", "right");

  if (message.t > 0) {
    ctx.globalAlpha = Math.min(1, message.t * 2);
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(0, H / 2 - 140, W, 44);
    glowText(message.text, W / 2, H / 2 - 118, 24, message.color);
    ctx.globalAlpha = 1;
  }
}

// The on-screen arrows (for phones, or clicking with the mouse)
function drawControls() {
  for (const [name, b] of Object.entries(CONTROLS)) {
    const held = controlHeld(name);
    ctx.fillStyle = held ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)"; // dark, so it shows on bright floors too
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.stroke();
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = 14;
    const a = { up: -Math.PI / 2, down: Math.PI / 2, left: Math.PI, right: 0 }[b.label];
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.lineTo(cx + Math.cos(a + 2.4) * r, cy + Math.sin(a + 2.4) * r);
    ctx.lineTo(cx + Math.cos(a - 2.4) * r, cy + Math.sin(a - 2.4) * r);
    ctx.closePath();
    ctx.fill();
  }
}

function dim(a = 0.6) {
  ctx.fillStyle = `rgba(0,0,0,${a})`;
  ctx.fillRect(0, 0, W, H);
}

function drawTitle() {
  dim(0.55);
  glowText("FOXFIRE", W / 2, 110, 80, "#ffd23f");
  text("Walk the halls in 3D. Collect coins, finish missions and take the stairs.", W / 2, 178, 18);
  text("Then head outside to the Elite towers and the glass pyramid...", W / 2, 204, 18);
  const names = LEVELS.filter(L => L.kind === "school").map((L, i) => [`${i + 1}. ${L.name}`, L.glow]);
  names.push(["7. Flareadon (Gold Tower)", "#ffd84a"], ["8. Unicorn (Silver Tower)", "#e9f1ff"], ["The Glass Pyramid", "#9fd8ff"]);
  names.forEach(([n, c], i) => text(n, W / 2 - 250 + (i % 3) * 250, 250 + Math.floor(i / 3) * 26, 16, c));
  if (hasSavedGame()) {
    const saved = LEVELS[Math.min(loadNumber("foxfire-level"), LEVELS.length - 1)];
    drawBigButton(at(LEFT_BTN, TITLE_Y), "▶ Continue", saved.title, "#7dff9a");
    drawBigButton(at(RIGHT_BTN, TITLE_Y), "↺ Start over", "Back to level 1", "#ffffff");
    text("Press SPACE to continue, or N to start over", W / 2, TITLE_Y - 14, 13, "rgba(255,255,255,0.65)");
  } else {
    glowText("Click, tap or press SPACE to start", W / 2, 375, 26, "#7dff9a");
  }
  text("W / ↑ walk   ←/→ turn   A/D step sideways   drag to look   SPACE open", W / 2, 418, 15, "rgba(255,255,255,0.8)");
  text("On a phone: use the arrow buttons, and drag to look around", W / 2, 442, 15, "rgba(255,255,255,0.8)");
  if (best > 0) text(`Best: ${best} points`, W / 2, 480, 16, "#ffd23f");
  text("A fan game. Foxfire and its levels come from the Keeper of the Lost Cities books by Shannon Messenger.",
       W / 2, H - 22, 12, "rgba(255,255,255,0.55)");
}

function drawIntro() {
  const L = level();
  dim(0.7);
  const color = map.outdoor ? "#ffd84a" : L.glow;
  glowText(L.title.toUpperCase(), W / 2, 190, 44, color);
  text(`${L.colors}  ·  ${L.motto}`, W / 2, 245, 20, "rgba(255,255,255,0.85)");
  fitText(`Mission: ${L.mission.text}`, W / 2, 305, 24, "#ffd23f");
  if (L.mission.items) {
    L.mission.items.colors.forEach((c, i, all) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(W / 2 + (i - (all.length - 1) / 2) * 26, 342, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  const tip = L.kind === "tower" ? "Elite level! Red lasers zap you back to the start, so wait for them to switch off."
            : L.kind === "pyramid" ? "Lasers zap you back to the start. Holes drop you all the way to floor 1!"
            : L.kind === "outside" ? "Look around: the twisting towers are north, the glass pyramid is east."
            : L.kind === "office" ? "Walk up to the big desk and press SPACE (or tap DROP)."
            : "Then find the stairs down. Coins are worth points!";
  fitText(tip, W / 2, 385, 17, "#ffffff");
  glowText("Click, tap or press SPACE", W / 2, 450, 24, "#7dff9a");
}

function drawPaused() {
  dim(0.6);
  glowText("PAUSED", W / 2, H / 2 - 70, 56, "#ffffff");
  drawBigButton(at(LEFT_BTN, PAUSE_Y), "▶ Continue", "Keep playing", "#7dff9a");
  drawBigButton(at(RIGHT_BTN, PAUSE_Y), "↺ Restart level", "Start this level again", "#ffd23f");
  text("P or SPACE: continue   ·   R: restart level   ·   Esc: title screen", W / 2, PAUSE_Y + 86, 15,
       "rgba(255,255,255,0.75)");
}

// A big button with a title and a smaller line under it
function drawBigButton(b, label, sub, color) {
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(b.x, b.y, b.w, b.h, 14);
  ctx.fill();
  ctx.stroke();
  fitText(label, b.x + b.w / 2, b.y + 21, 22, color, b.w - 20);
  fitText(sub, b.x + b.w / 2, b.y + 43, 13, "rgba(255,255,255,0.8)", b.w - 20);
}

function drawWon() {
  dim(0.65);
  glowText("ALL LEVELS COMPLETE!", W / 2, H / 2 - 90, 46, "#ffd23f");
  text("You stinkbombed the principal's office and escaped outside!", W / 2, H / 2 - 35, 20, "#9dff5a");
  text(`Points: ${points}`, W / 2, H / 2 + 10, 30, "#ffffff");
  text(`Best: ${best}`, W / 2, H / 2 + 50, 20, "rgba(255,255,255,0.75)");
  text("Click, tap or press SPACE to play again", W / 2, H / 2 + 110, 22, "#7dff9a");
}

// ---------- Main loop ----------
map = buildLevel(0);
ang = map.startAngle;
let last = performance.now();
let musicWas = "";
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const musicNow = `${muted}${paused}`;
  if (musicNow !== musicWas) { musicWas = musicNow; setMusicVolume(); }
  update(dt);
  draw();
  if (state === "title") drawTitle();
  else {
    drawMap();
    if (state === "play") drawHUD();
    if (state === "intro") drawIntro();
    if (state === "won") drawWon();
    if (paused) drawPaused();
  }
  drawFullScreenButton();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
