// =====================================================================
//  FOXFIRE
//  Walk the halls of Foxfire in 3D, seeing through your own eyes.
//  Collect floating coins for points, finish each level's mission,
//  then take the stairs down to the next level.
//
//  A fan game. Foxfire and its six levels come from the
//  Keeper of the Lost Cities books by Shannon Messenger.
// =====================================================================


// ============ SETTINGS — change these numbers! ============
const SETTINGS = {
  moveSpeed: 2.8,       // how fast you walk (tiles per second)
  turnSpeed: 2.6,       // how fast the arrow keys turn you
  dragTurn: 0.006,      // how much dragging the mouse or your finger turns you
  fov: 0.66,            // how wide you can see (bigger = wider)
  viewDistance: 14,     // how far you see before the halls fade into darkness
  coinPoints: 10,       // points for a coin
  itemPoints: 50,       // points for a mission item (like a crystal)
  missionPoints: 200,   // bonus points for finishing a mission
};


// ============ THE LEVELS OF FOXFIRE ============
// Go down the stairs to reach the next level. The stairs only open once the mission is done.
// Each level has its colors (walls, trim, floor, ceiling) and a mission:
//   items: find every item (kind can be "crystal", "key", "egg" or "star"; one color per item)
//   coins: collect this many coins
// A mission can have both.
const CRYSTAL_COLORS = ["#39ff6a", "#ff3b4a", "#ff9a2e", "#b45cff", "#ff6ec7"]; // green, red, orange, purple, pink

const LEVELS = [
  { name: "Gremlin", colors: "Black / Onyx", motto: "Curious & capable",
    wall: "#34343e", trim: "#9a9ab0", floor: "#0b0b0f", ceiling: "#16161d", glow: "#c9c9de",
    mission: { text: "Find the 5 leaping crystals",
               items: { kind: "crystal", label: "Leaping crystals", colors: CRYSTAL_COLORS } } },

  { name: "Halcyon", colors: "Blue / Sapphire", motto: "Calm & steadfast",
    wall: "#1f45a3", trim: "#7aa2ff", floor: "#06112b", ceiling: "#0c1d4a", glow: "#8fb2ff",
    mission: { text: "Collect 20 coins", coins: 20 } },

  { name: "Mastodon", colors: "Orange / Amber", motto: "Clever & cooperative",
    wall: "#a8581b", trim: "#ffbf5e", floor: "#231103", ceiling: "#3a1d08", glow: "#ffc46b",
    mission: { text: "Find the 4 amber keys",
               items: { kind: "key", label: "Amber keys", colors: ["#ffb020", "#ffcf4a", "#ff9a1f", "#ffd77a"] } } },

  { name: "Dragon", colors: "Green / Emerald", motto: "Adaptable & cunning",
    wall: "#16703c", trim: "#5ff09a", floor: "#041a0c", ceiling: "#0a2c16", glow: "#6dffa8",
    mission: { text: "Find the 6 dragon eggs",
               items: { kind: "egg", label: "Dragon eggs",
                        colors: ["#59e08b", "#2fbf9f", "#a6f04a", "#3fd7d0", "#7be35a", "#c4ff7a"] } } },

  { name: "Saber-Toothed Tiger", colors: "Red / Ruby", motto: "Bold & calculating",
    wall: "#931d2c", trim: "#ff6b7d", floor: "#22040a", ceiling: "#3a0a12", glow: "#ff7d8e",
    mission: { text: "Find the 5 ruby stars and collect 15 coins", coins: 15,
               items: { kind: "star", label: "Ruby stars", colors: ["#ff3b4a", "#ff5a6a", "#e8233a", "#ff7a86", "#ff2d55"] } } },

  { name: "Yeti", colors: "White / Diamond", motto: "Earnest & fearless",
    wall: "#dfe8f2", trim: "#ffffff", floor: "#8ea4b8", ceiling: "#c3d3e2", glow: "#ffffff",
    mission: { text: "Find the 5 leaping crystals and collect 25 coins", coins: 25,
               items: { kind: "crystal", label: "Leaping crystals", colors: CRYSTAL_COLORS } } },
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
  lockerChance: 0.3,                       // how many hall walls are lockers (0 to 1)
};
// What you might find when you open a locker
const LOCKER_SURPRISES = [
  "Empty. Just a crumpled note.",
  "Empty... except for one lonely sock.",
  "Someone forgot their homework!",
  "Just an old lunch. Ew!",
  "A drawing of a dragon. Nice!",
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
  stairs:  { wave: "sine",     echo: true, notes: [[1200, 0.7, 150], [0, 0.05], [523, 0.1], [784, 0.3]] }, // whoosh down, then a chime
  step:    { wave: "triangle", volume: 0.5, notes: [[95, 0.06, 60]] },                                  // a soft footstep
  locker:  { wave: "square",   volume: 0.35, notes: [[260, 0.06, 520], [0, 0.03], [200, 0.1, 160]] },  // a squeaky metal door
};

// ============ MUSIC — background music for each level ============
// The music plays chords in a loop. Each chord is three notes (MIDI numbers: 60 = middle C).
// tempo = beats per minute. sparkle = extra high twinkly notes.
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
let map = null;               // the current level's halls, coins, items and stairs
let px = 1.5, py = 1.5, ang = 0; // where you are and which way you face
let points = 0;
let coinsGot = 0, itemsGot = 0, missionDone = false;
let message = { text: "", t: 0, color: "#fff" };
let stepTimer = 0;    // time until the next footstep sound
let currentRoom = -1; // which classroom you're in (-1 = the halls)
let lockerTarget = null; // the locker in front of you that you can open
let best = loadNumber("foxfire-best");

function level() { return LEVELS[levelIndex]; }

// ---------- Colors ----------
function rgbOf(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function css(c, k = 1) { return `rgb(${c[0] * k | 0},${c[1] * k | 0},${c[2] * k | 0})`; }

// ---------- Building a level ----------
// The same "random" numbers every time for a level, so each level always has the same halls
function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// What each square of a level can be
const HALL = 0, WALL = 1, LOCKER = 2, SHELF = 3, BOARD = 4, BANNER = 5;

function buildLevel(index) {
  const L = LEVELS[index];
  const rand = seededRandom(1234 + index * 977);
  const cells = 7 + index;                 // bigger halls on deeper levels
  const size = cells * 2 + 1;
  const grid = Array.from({ length: size }, () => new Array(size).fill(WALL));

  // Dig a maze of halls
  const seen = new Set(["0,0"]);
  const stack = [[0, 0]];
  grid[1][1] = 0;
  while (stack.length) {
    const [cx, cy] = stack[stack.length - 1];
    const options = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => {
      const nx = cx + dx, ny = cy + dy;
      return nx >= 0 && ny >= 0 && nx < cells && ny < cells && !seen.has(nx + "," + ny);
    });
    if (!options.length) { stack.pop(); continue; }
    const [dx, dy] = options[Math.floor(rand() * options.length)];
    const nx = cx + dx, ny = cy + dy;
    seen.add(nx + "," + ny);
    grid[cy * 2 + 1 + dy][cx * 2 + 1 + dx] = 0;
    grid[ny * 2 + 1][nx * 2 + 1] = 0;
    stack.push([nx, ny]);
  }
  // Knock through some extra walls so the halls loop around (not just dead ends)
  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      if (grid[y][x] !== 1) continue;
      const across = !grid[y][x - 1] && !grid[y][x + 1] && grid[y - 1][x] && grid[y + 1][x];
      const down = !grid[y - 1][x] && !grid[y + 1][x] && grid[y][x - 1] && grid[y][x + 1];
      if ((across || down) && rand() < 0.18) grid[y][x] = 0;
    }
  }

  // ----- Classrooms and the library: big open rooms dug out of the halls -----
  const roomAt = grid.map(row => row.map(() => -1)); // which room each square is in (-1 = a hall)
  const rooms = [];
  const plan = [];
  if (index + 1 === SCHOOL.libraryOnLevel) plan.push({ type: "library", cw: 5, ch: 4 });
  const subjects = CLASSROOMS.slice();
  shuffle(subjects, rand);
  for (let i = 0; i < (SCHOOL.classroomsPerLevel[index] || 2); i++) {
    plan.push({ type: "class", cw: 3, ch: rand() < 0.5 ? 2 : 3, subject: subjects[i % subjects.length] });
  }
  for (const p of plan) {
    for (let tries = 0; tries < 400; tries++) {
      const cx = Math.floor(rand() * (cells - p.cw + 1)), cy = Math.floor(rand() * (cells - p.ch + 1));
      if (cx <= 1 && cy <= 1) continue; // keep the start clear
      const clash = rooms.some(r => cx < r.cx + r.cw + 1 && cx + p.cw + 1 > r.cx && cy < r.cy + r.ch + 1 && cy + p.ch + 1 > r.cy);
      if (clash) continue;
      const room = {
        type: p.type, cx, cy, cw: p.cw, ch: p.ch,
        x0: cx * 2 + 1, y0: cy * 2 + 1, x1: (cx + p.cw - 1) * 2 + 1, y1: (cy + p.ch - 1) * 2 + 1,
        name: p.type === "library" ? "The Library" : `${p.subject.name} classroom`,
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
  for (const r of rooms) {
    if (r.type === "library") {
      // Rows of bookshelves to walk between, with a gap in the middle
      const mid = (r.x0 + r.x1) / 2;
      for (const y of [r.y0 + 2, r.y0 + 4]) {
        if (y >= r.y1) continue;
        for (let x = r.x0 + 1; x <= r.x1 - 1; x++) if (x !== mid) { grid[y][x] = SHELF; roomAt[y][x] = -1; }
      }
      // Bookshelves all the way around the walls
      for (let y = r.y0 - 1; y <= r.y1 + 1; y++) for (let x = r.x0 - 1; x <= r.x1 + 1; x++) {
        if (grid[y][x] === WALL) grid[y][x] = SHELF;
      }
    } else {
      // A chalkboard along the front wall
      for (let x = r.x0 + 1; x <= r.x1 - 1; x++) if (grid[r.y0 - 1][x] === WALL) grid[r.y0 - 1][x] = BOARD;
    }
  }

  // ----- Lockers and banners along the hall walls -----
  const isHall = (x, y) => x >= 0 && y >= 0 && x < size && y < size && grid[y][x] === HALL && roomAt[y][x] < 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    if (grid[y][x] !== WALL) continue;
    if (!(isHall(x - 1, y) || isHall(x + 1, y) || isHall(x, y - 1) || isHall(x, y + 1))) continue;
    const r = rand();
    if (r < SCHOOL.lockerChance) grid[y][x] = LOCKER;
    else if (r < SCHOOL.lockerChance + 0.06) grid[y][x] = BANNER;
  }

  // How many steps every spot is from the start
  const dist = grid.map(row => row.map(() => -1));
  const queue = [[1, 1]];
  dist[1][1] = 0;
  while (queue.length) {
    const [x, y] = queue.shift();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (!grid[ny][nx] && dist[ny][nx] < 0) { dist[ny][nx] = dist[y][x] + 1; queue.push([nx, ny]); }
    }
  }
  const open = [];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!grid[y][x]) open.push({ x, y, d: dist[y][x] });

  // The stairs down go far from the start: a long walk, and far away across the map too
  const centers = open.filter(o => o.x % 2 === 1 && o.y % 2 === 1 && o.d >= 0);
  const farness = o => o.d + 2 * (o.x + o.y);
  const stairsSpot = centers.reduce((a, b) => (farness(b) > farness(a) ? b : a));
  const stairs = { x: stairsSpot.x + 0.5, y: stairsSpot.y + 0.5 };

  // ----- Furniture, lamps and plants -----
  const decor = [];
  const blocked = new Set();                                             // squares furniture fills up
  const reserved = new Set(["1,1", stairsSpot.x + "," + stairsSpot.y]); // no furniture on the start or the stairs
  const key = (x, y) => x + "," + y;
  const add = (x, y, kind, solid, r = 0.32, wide = false) => {
    decor.push({ x: x + 0.5, y: y + 0.5, kind, solid, r, wide, phase: rand() * 6 });
    if (solid) blocked.add(key(x, y));
  };
  // A square on the edge of a room that a hall leads into: keep it clear
  const isDoor = (r, x, y) =>
    (x === r.x0 && isHall(x - 1, y)) || (x === r.x1 && isHall(x + 1, y)) ||
    (y === r.y0 && isHall(x, y - 1)) || (y === r.y1 && isHall(x, y + 1));
  const free = (r, x, y) => !blocked.has(key(x, y)) && !reserved.has(key(x, y)) && !isDoor(r, x, y) && grid[y][x] === HALL;

  for (const r of rooms) {
    const xc = (r.x0 + r.x1) / 2, yc = (r.y0 + r.y1) / 2;
    if (r.type === "library") {
      let tables = 0;
      const spots = [[r.x0 + 2, r.y0 + 1], [r.x1 - 2, r.y0 + 5], [r.x1 - 2, r.y0 + 1], [r.x0 + 2, r.y0 + 5],
                     [r.x0 + 2, r.y1], [r.x1 - 2, r.y1], [r.x0 + 2, r.y0], [r.x1 - 2, r.y0]];
      for (const [x, y] of spots) {
        if (tables < 4 && y <= r.y1 && free(r, x, y)) {
          add(x, y, "readingTable", true, 0.42, true);
          add(x, y, "lamp", false);
          tables++;
        }
      }
      add(xc, yc, "lamp", false);
      continue;
    }
    // Desks in rows, with gaps to walk between
    for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) {
      if ((x - r.x0) % 2 === 1 && (y - r.y0) % 2 === 1 && free(r, x, y)) add(x, y, "desk", true);
    }
    // The teacher's desk in front of the chalkboard (unless a door is there)
    if (grid[r.y0 - 1][xc] !== HALL && free(r, xc, r.y0)) add(xc, r.y0, "teacherDesk", true, 0.38, true);
    // Something for the subject: in a corner if there's room, or else along a wall
    const edges = [[r.x1, r.y1], [r.x0, r.y1], [r.x1, r.y0], [r.x0, r.y0]];
    for (let x = r.x0; x <= r.x1; x++) edges.push([x, r.y1], [x, r.y0]);
    for (let y = r.y0; y <= r.y1; y++) edges.push([r.x0, y], [r.x1, y]);
    for (const [x, y] of edges) {
      if (free(r, x, y)) { add(x, y, r.prop, true, 0.3); break; }
    }
    add(xc, Math.floor(yc), "lamp", false);
  }
  // Hall lamps and plants
  for (const o of open) {
    if (roomAt[o.y][o.x] >= 0 || blocked.has(key(o.x, o.y)) || reserved.has(key(o.x, o.y))) continue;
    if ((o.x * 7 + o.y * 3) % 9 === 0) add(o.x, o.y, "lamp", false);
    const walls = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => grid[o.y + dy][o.x + dx] !== HALL).length;
    if (walls === 3 && rand() < 0.6) add(o.x, o.y, "plant", true, 0.26);
  }

  // Make sure no furniture blocks off part of the level: if it does, take that piece away
  let reach;
  for (let pass = 0; pass < 60; pass++) {
    reach = new Set(["1,1"]);
    const q = [[1, 1]];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (grid[ny][nx] === HALL && !blocked.has(k) && !reach.has(k)) { reach.add(k); q.push([nx, ny]); }
      }
    }
    const stuck = open.find(o => !blocked.has(key(o.x, o.y)) && !reach.has(key(o.x, o.y)));
    if (!stuck) break;
    // Remove the closest piece of furniture to the cut-off spot
    let best = -1, bestD = Infinity;
    decor.forEach((d, i) => {
      if (!d.solid) return;
      const dd = Math.abs(d.x - 0.5 - stuck.x) + Math.abs(d.y - 0.5 - stuck.y);
      if (dd < bestD) { bestD = dd; best = i; }
    });
    if (best < 0) break;
    const d = decor.splice(best, 1)[0];
    blocked.delete(key(Math.floor(d.x), Math.floor(d.y)));
  }
  const reachable = o => reach.has(key(o.x, o.y));

  // Mission items, spread out and away from the start
  const items = [];
  const M = L.mission.items;
  if (M) {
    const choices = centers.filter(o => o.d >= 4 && !blocked.has(key(o.x, o.y)) && !reserved.has(key(o.x, o.y)) && reachable(o));
    shuffle(choices, rand);
    for (const c of choices) {
      if (items.length >= M.colors.length) break;
      if (items.every(it => Math.abs(it.x - 0.5 - c.x) + Math.abs(it.y - 0.5 - c.y) >= 4)) {
        items.push({ x: c.x + 0.5, y: c.y + 0.5, kind: M.kind, color: M.colors[items.length], phase: rand() * 6, got: false });
      }
    }
    for (const c of choices) { // not enough room to spread them out? squeeze the rest in
      if (items.length >= M.colors.length) break;
      if (!items.some(it => it.x === c.x + 0.5 && it.y === c.y + 0.5)) {
        items.push({ x: c.x + 0.5, y: c.y + 0.5, kind: M.kind, color: M.colors[items.length], phase: rand() * 6, got: false });
      }
    }
  }

  // Coins floating around the halls
  const taken = o => blocked.has(key(o.x, o.y)) || reserved.has(key(o.x, o.y)) || !reachable(o) ||
                     items.some(it => it.x === o.x + 0.5 && it.y === o.y + 0.5);
  const spots = open.filter(o => !taken(o));
  shuffle(spots, rand);
  const coinCount = Math.max(Math.round(spots.length * 0.25), (L.mission.coins || 0) + 10);
  const coins = spots.slice(0, coinCount).map(o => ({ x: o.x + 0.5, y: o.y + 0.5, phase: rand() * 6, got: false }));

  return { grid, size, stairs, items, coins, decor, rooms, roomAt, opened: new Set(),
           startAngle: !grid[1][2] ? 0 : Math.PI / 2 };
}

function shuffle(list, rand) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
}

function isWall(x, y) {
  const gx = Math.floor(x), gy = Math.floor(y);
  if (gx < 0 || gy < 0 || gx >= map.size || gy >= map.size) return true;
  return map.grid[gy][gx] !== HALL;
}

// ---------- Starting, levels, missions ----------
function startGame() {
  points = 0;
  enterLevel(0);
}

function enterLevel(index) {
  levelIndex = index;
  map = buildLevel(index);
  px = 1.5; py = 1.5; ang = map.startAngle;
  coinsGot = 0; itemsGot = 0; missionDone = false;
  paused = false;
  state = "intro";
}

function beginLevel() {
  state = "play";
  currentRoom = -1;
  showMessage(`Mission: ${level().mission.text}`, level().glow, 3);
  playSound("start");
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
    const k = gx + "," + gy;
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
    showMessage(`Locker: +${n} coin${n > 1 ? "s" : ""}!`, "#ffd23f", 1.8);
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

function missionProgress() {
  const m = level().mission;
  const parts = [];
  if (m.items) parts.push(`${m.items.label}: ${itemsGot} / ${m.items.colors.length}`);
  if (m.coins) parts.push(`Coins: ${Math.min(coinsGot, m.coins)} / ${m.coins}`);
  return parts.join("    ");
}

function checkMission() {
  if (missionDone) return;
  const m = level().mission;
  const itemsOk = !m.items || itemsGot >= m.items.colors.length;
  const coinsOk = !m.coins || coinsGot >= m.coins;
  if (itemsOk && coinsOk) {
    missionDone = true;
    points += SETTINGS.missionPoints;
    showMessage("Mission complete! Find the stairs down", "#7dff9a", 4);
    playSound("mission");
  }
}

function useStairs() {
  if (!missionDone) {
    showMessage(`The stairs are locked. ${level().mission.text}!`, "#ff8a9d", 2.5);
    playSound("locked");
    return;
  }
  playSound("stairs");
  if (levelIndex + 1 >= LEVELS.length) {
    state = "won";
    if (points > best) { best = points; saveNumber("foxfire-best", best); }
  } else {
    enterLevel(levelIndex + 1);
  }
}

function showMessage(text, color = "#fff", seconds = 2.5) {
  message = { text, color, t: seconds };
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
  if (state === "title" && go) startGame();
  else if (state === "intro" && go) beginLevel();
  else if (state === "won" && go) state = "title";
  else if (state === "play") {
    if (k === "p" || (paused && go)) paused = !paused;
    else if (go && lockerTarget) openLocker(); // Space or Enter opens the locker in front of you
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
const OPEN_BTN = { x: W - 168, y: 420, w: 150, h: 62 };  // shows up when you're at a locker

canvas.addEventListener("pointerdown", e => {
  const p = canvasPoint(e);
  startAudio(); // ...or the first time you click or tap
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  if (state === "title") { startGame(); return; }
  if (state === "intro") { beginLevel(); return; }
  if (state === "won") { state = "title"; return; }
  if (paused) { paused = false; return; }
  if (inside(p, PAUSE_BTN)) { paused = true; return; }
  if (lockerTarget && inside(p, OPEN_BTN)) { openLocker(); return; }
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
  // Soft chord in the background
  for (const n of chord) musicNote(n, t, beat * 4.2, 0.035, "sine", beat * 0.8);
  // Low bass notes on beats 1 and 3
  musicNote(chord[0] - 12, t, beat * 1.8, 0.07, "triangle");
  musicNote(chord[0] - 12, t + beat * 2, beat * 1.8, 0.06, "triangle");
  // A gentle tune going up and down the chord
  const pattern = [0, 1, 2, 1, 0, 2, 1, 2];
  pattern.forEach((p, i) => musicNote(chord[p] + 12, t + i * beat / 2, beat * 0.9, 0.025, "sine"));
  // Snowy twinkles (Yeti)
  if (tune.sparkle) {
    musicNote(chord[2] + 24, t + beat * 1.5, beat, 0.018, "sine");
    musicNote(chord[1] + 24, t + beat * 3.5, beat, 0.018, "sine");
  }
}

// ---------- Update ----------
function update(dt) {
  message.t = Math.max(0, message.t - dt);
  if (state === "title") { ang += dt * 0.25; return; } // slowly look around behind the title
  if (state !== "play" || paused) return;

  // Turning
  const turn = (isDown("arrowright", "e") || controlHeld("right") ? 1 : 0) -
               (isDown("arrowleft", "q") || controlHeld("left") ? 1 : 0);
  ang += turn * SETTINGS.turnSpeed * dt;

  // Walking (W/S forward and back, A/D step sideways)
  const fwd = (isDown("arrowup", "w") || controlHeld("forward") ? 1 : 0) -
              (isDown("arrowdown", "s") || controlHeld("back") ? 1 : 0);
  const side = (isDown("d") ? 1 : 0) - (isDown("a") ? 1 : 0);
  const cos = Math.cos(ang), sin = Math.sin(ang);
  let mx = cos * fwd - sin * side, my = sin * fwd + cos * side;
  const len = Math.hypot(mx, my);
  if (len > 0) {
    const step = SETTINGS.moveSpeed * dt / len;
    const x0 = px, y0 = py;
    move(mx * step, my * step);
    // Footsteps while you're actually moving (not when walking into a wall)
    if (px !== x0 || py !== y0) {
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

  // A locker right in front of you?
  lockerTarget = lockerInFront();

  // The stairs
  const nearStairs = Math.hypot(map.stairs.x - px, map.stairs.y - py) < 0.55;
  if (nearStairs && !map.onStairs) useStairs();
  if (map) map.onStairs = nearStairs; // only try once each time you step onto them
}

function isDown(...names) { return names.some(n => keys[n]); }

// Move, sliding along walls instead of going through them
function move(dx, dy) {
  const r = 0.22;
  const bumps = (x, y) => map.decor.some(d => d.solid && Math.hypot(d.x - x, d.y - y) < d.r + r); // furniture
  const free = (x, y) => !isWall(x - r, y - r) && !isWall(x + r, y - r) && !isWall(x - r, y + r) &&
                         !isWall(x + r, y + r) && !bumps(x, y);
  if (free(px + dx, py)) px += dx;
  if (free(px, py + dy)) py += dy;
}

// ---------- Drawing the 3D view ----------
function draw() {
  const L = level();
  const wallRGB = rgbOf(L.wall), trimRGB = rgbOf(L.trim), fogRGB = rgbOf(L.floor);
  const half = H / 2;

  // Ceiling and floor fade toward the middle, like a long hall
  let g = ctx.createLinearGradient(0, 0, 0, half);
  g.addColorStop(0, L.ceiling);
  g.addColorStop(1, L.floor);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, half);
  g = ctx.createLinearGradient(0, half, 0, H);
  g.addColorStop(0, L.floor);
  g.addColorStop(1, css(mix(rgbOf(L.floor), rgbOf(L.wall), 0.35)));
  ctx.fillStyle = g;
  ctx.fillRect(0, half, W, half);

  // The walls: one ray for every strip of the screen
  const dirX = Math.cos(ang), dirY = Math.sin(ang);
  const plX = -dirY * SETTINGS.fov, plY = dirX * SETTINGS.fov;
  for (let col = 0; col < RAYS; col++) {
    const camX = 2 * (col + 0.5) / RAYS - 1;
    const rdx = dirX + plX * camX, rdy = dirY + plY * camX;
    let mx = Math.floor(px), my = Math.floor(py);
    const ddx = Math.abs(1 / rdx), ddy = Math.abs(1 / rdy);
    const stepX = rdx < 0 ? -1 : 1, stepY = rdy < 0 ? -1 : 1;
    let sdx = rdx < 0 ? (px - mx) * ddx : (mx + 1 - px) * ddx;
    let sdy = rdy < 0 ? (py - my) * ddy : (my + 1 - py) * ddy;
    let side = 0;
    for (let guard = 0; guard < 128; guard++) {
      if (sdx < sdy) { sdx += ddx; mx += stepX; side = 0; } else { sdy += ddy; my += stepY; side = 1; }
      if (isWall(mx + 0.5, my + 0.5)) break;
    }
    const dist = Math.max(0.05, side === 0 ? sdx - ddx : sdy - ddy);
    zBuffer[col] = dist;

    const lineH = H / dist;
    const top = half - lineH / 2;
    let wallX = side === 0 ? py + dist * rdy : px + dist * rdx;
    wallX -= Math.floor(wallX);

    const fog = Math.min(1, dist / SETTINGS.viewDistance);
    const light = side === 1 ? 0.78 : 1;
    const type = map.grid[my] ? map.grid[my][mx] : WALL;
    drawWallStrip(col * COL_W, top, lineH, wallX, type, mx, my, light, fog, wallRGB, trimRGB, fogRGB);
  }

  drawSprites(dirX, dirY, plX, plY);
}

// ---------- What each kind of wall looks like ----------
const WOOD = [96, 60, 30], DARK = [14, 14, 18], CHALK = [225, 232, 225], BOARD_GREEN = [30, 78, 54];
const BOOK_COLORS = [[178, 40, 48], [40, 90, 170], [40, 130, 70], [200, 150, 40], [120, 60, 150],
                     [200, 100, 40], [30, 120, 130], [150, 30, 90], [220, 210, 190], [70, 70, 80]];

function drawWallStrip(x, top, lineH, wallX, type, mx, my, light, fog, wallRGB, trimRGB, fogRGB) {
  // Paints part of this strip: from y0 to y1 (0 = top of the wall, 1 = the floor)
  const paint = (y0, y1, rgb, k = 1) => {
    ctx.fillStyle = css(mix(rgb.map(v => v * light * k), fogRGB, fog));
    ctx.fillRect(x, top + lineH * y0, COL_W, Math.max(1, lineH * (y1 - y0)));
  };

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

  // Every other wall starts as the level's wall, with panel lines
  const panelLine = (wallX * 4) % 1 < 0.05 ? 0.7 : 1;
  paint(0, 1, wallRGB, panelLine);

  if (type === LOCKER) {
    const lockerRGB = mix(trimRGB, wallRGB, 0.35);
    const u = (wallX * 3) % 1; // three lockers on each wall square
    const open = map.opened.has(mx + "," + my);
    if (u < 0.05 || u > 0.95) {
      paint(0.08, 0.92, DARK);
    } else if (open) {
      paint(0.08, 0.92, DARK, 1.4);            // the inside of an open locker
      paint(0.36, 0.38, [90, 90, 100]);        // a little shelf
    } else {
      paint(0.08, 0.92, lockerRGB);
      if (u > 0.25 && u < 0.75) for (const v of [0.15, 0.18, 0.21]) paint(v, v + 0.012, DARK); // air vents
      if (u > 0.8 && u < 0.87) paint(0.48, 0.55, [230, 230, 240]); // the handle
    }
  } else if (type === BOARD) {
    // A chalkboard in a wooden frame, with chalk writing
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
      paint(0.70, 0.725, [200, 200, 190]); // the chalk tray
    }
  } else if (type === BANNER) {
    // A banner in the level's colors with a gem in the middle
    const d = Math.abs(wallX - 0.5);
    if (d < 0.2) {
      paint(0.1, 0.6 + (0.2 - d) * 0.5, rgbOf(level().glow), 0.85);
      if (d < 0.05) paint(0.28, 0.4, [255, 255, 255]);
    }
  }

  // A shiny trim along the top and bottom of the walls
  paint(0.06, 0.085, trimRGB);
  paint(0.92, 0.94, trimRGB);
}

// Coins, mission items and the stairs, drawn from far to near and hidden behind walls
function drawSprites(dirX, dirY, plX, plY) {
  const t = performance.now() / 1000;
  const list = [];
  for (const c of map.coins) if (!c.got) list.push({ x: c.x, y: c.y, draw: drawCoin, data: c });
  for (const it of map.items) if (!it.got) list.push({ x: it.x, y: it.y, draw: ITEM_DRAWERS[it.kind], data: it });
  list.push({ x: map.stairs.x, y: map.stairs.y, draw: drawStairs, data: map.stairs, wide: true });
  for (const d of map.decor) {
    // Only things close enough to see, so lots of furniture doesn't slow the game down
    if (Math.abs(d.x - px) + Math.abs(d.y - py) < SETTINGS.viewDistance) {
      list.push({ x: d.x, y: d.y, draw: DECOR_DRAWERS[d.kind], data: d, wide: d.wide });
    }
  }

  const invDet = 1 / (plX * dirY - dirX * plY);
  for (const s of list) {
    const rx = s.x - px, ry = s.y - py;
    s.side = invDet * (dirY * rx - dirX * ry);
    s.depth = invDet * (-plY * rx + plX * ry);
  }
  list.sort((a, b) => b.depth - a.depth);

  for (const s of list) {
    if (s.depth < 0.15 || s.depth > SETTINGS.viewDistance + 2) continue;
    const sx = (W / 2) * (1 + s.side / s.depth);
    const size = H / s.depth;
    const halfW = size * (s.wide ? 0.45 : 0.3);
    const c0 = Math.max(0, Math.floor((sx - halfW) / COL_W));
    const c1 = Math.min(RAYS - 1, Math.floor((sx + halfW) / COL_W));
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
    ctx.globalAlpha = 1 - Math.min(1, s.depth / SETTINGS.viewDistance) * 0.85;
    s.draw(sx, size, s.data, t);
    ctx.restore();
  }
}

// Where something at height z (0 = floor, 1 = ceiling) appears on screen
function screenY(z, size) { return H / 2 + (0.5 - z) * size; }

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

// A crystal that leaps up and down
function drawCrystal(x, size, it, t) {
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
  // Its shadow on the floor shrinks when it leaps up high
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

const ITEM_DRAWERS = { crystal: drawCrystal, key: drawKey, egg: drawEgg, star: drawStar };

// ---------- Furniture and decorations ----------
// A box from height z0 to z1 (0 = floor, 1 = ceiling), w wide (in tiles)
function box(x, size, w, z0, z1, color) {
  const top = screenY(z1, size), bottom = screenY(z0, size);
  ctx.fillStyle = color;
  ctx.fillRect(x - w * size / 2, top, w * size, bottom - top);
}

function drawDesk(x, size) {
  box(x, size, 0.5, 0.33, 0.37, "#8a5a2b");                   // the desk top
  box(x, size, 0.46, 0.2, 0.33, "#6b4420");                   // the front
  box(x - size * 0.2, size, 0.04, 0, 0.2, "#4a2e15");         // legs
  box(x + size * 0.2, size, 0.04, 0, 0.2, "#4a2e15");
  box(x - size * 0.08, size, 0.12, 0.37, 0.39, "#f2efe6");    // a piece of paper
  box(x + size * 0.1, size, 0.02, 0.37, 0.44, "#f2c230");     // a pencil standing in a cup
}

function drawTeacherDesk(x, size) {
  box(x, size, 0.8, 0.38, 0.43, "#7a4a22");
  box(x, size, 0.76, 0.05, 0.38, "#5e3818");
  box(x, size, 0.6, 0.12, 0.3, "#704422");                    // a panel on the front
  box(x - size * 0.22, size, 0.14, 0.43, 0.5, "#b2343e");     // a stack of books
  box(x - size * 0.22, size, 0.13, 0.5, 0.55, "#2f6bb0");
  box(x + size * 0.2, size, 0.08, 0.43, 0.52, "#d94e4e");     // an apple
}

function drawReadingTable(x, size) {
  box(x, size, 0.86, 0.32, 0.36, "#7a4a22");
  box(x - size * 0.38, size, 0.05, 0, 0.32, "#4a2e15");
  box(x + size * 0.38, size, 0.05, 0, 0.32, "#4a2e15");
  box(x - size * 0.18, size, 0.16, 0.36, 0.38, "#f2efe6");    // an open book
  box(x - size * 0.18, size, 0.005, 0.36, 0.385, "#9b8f74");
  box(x + size * 0.2, size, 0.12, 0.36, 0.42, "#2e7d4f");     // a closed book
}

function drawCauldron(x, size, d, t) {
  const y = screenY(0.18, size), r = size * 0.16;
  ctx.fillStyle = "#1c1c22";
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.9, 0, 0, Math.PI * 2);
  ctx.fill();
  glowBehind(x, screenY(0.32, size), size * 0.2, "#7dff6a");
  ctx.fillStyle = "#59e04b";                                   // bubbling potion
  ctx.beginPath();
  ctx.ellipse(x, screenY(0.3, size), r * 0.85, r * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {                                // bubbles rising
    const k = (t * 0.6 + i / 3 + d.phase) % 1;
    ctx.fillStyle = `rgba(160,255,140,${1 - k})`;
    ctx.beginPath();
    ctx.arc(x + Math.sin(i * 2 + d.phase) * r * 0.5, screenY(0.3 + k * 0.25, size), size * 0.015, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGlobe(x, size, d, t) {
  box(x, size, 0.03, 0, 0.3, "#6b4420");                      // the stand
  box(x, size, 0.2, 0, 0.03, "#6b4420");
  const y = screenY(0.42, size), r = size * 0.12;
  ctx.fillStyle = "#2f6bd0";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3cae5a";                                   // land, slowly turning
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
  ctx.fillStyle = "#ffe36e";                                   // a little sun...
  ctx.beginPath();
  ctx.arc(x, y, size * 0.05, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {                                // ...with planets going around it
    const a = t * (1 + i * 0.4) + d.phase + i * 2;
    const rr = size * (0.08 + i * 0.05);
    ctx.fillStyle = ["#7ab8ff", "#ff9a5e", "#c38cff"][i];
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.35, size * 0.018, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTank(x, size, d, t) {
  box(x, size, 0.42, 0, 0.18, "#4a2e15");                     // the table
  box(x, size, 0.4, 0.18, 0.48, "rgba(110,200,230,0.45)");     // the water
  box(x, size, 0.4, 0.47, 0.49, "#b9e6f2");
  const fx = x + Math.sin(t + d.phase) * size * 0.12;          // a creature swimming
  ctx.fillStyle = "#ff8a3d";
  ctx.beginPath();
  ctx.ellipse(fx, screenY(0.33, size), size * 0.04, size * 0.022, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBookPile(x, size) {
  const colors = ["#b2343e", "#2f6bb0", "#2e7d4f", "#c99a2a", "#7a3c9a"];
  colors.forEach((c, i) => box(x + (i % 2 ? 1 : -1) * size * 0.02, size, 0.28 - i * 0.02, i * 0.06, i * 0.06 + 0.055, c));
}

function drawCrystalOrb(x, size, d, t) {
  box(x, size, 0.05, 0, 0.25, "#3a3a4a");
  const y = screenY(0.45 + Math.sin(t * 1.5 + d.phase) * 0.04, size); // floating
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
  box(x, size, 0.2, 0, 0.18, "#a0522d");                      // the pot
  ctx.fillStyle = "#2f9e4f";
  for (let i = 0; i < 5; i++) {                                // leaves, swaying a little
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

// A glowing lamp hanging from the ceiling
function drawLamp(x, size, d) {
  const y = screenY(0.9, size);
  box(x, size, 0.01, 0.95, 1, "#333");
  glowBehind(x, y, size * 0.18, "#ffe9a8");
  ctx.fillStyle = "#fff4cf";
  ctx.beginPath();
  ctx.arc(x, y, size * 0.035, 0, Math.PI * 2);
  ctx.fill();
}

const DECOR_DRAWERS = {
  desk: drawDesk, teacherDesk: drawTeacherDesk, readingTable: drawReadingTable,
  cauldron: drawCauldron, globe: drawGlobe, starOrb: drawStarOrb, tank: drawTank,
  bookPile: drawBookPile, crystalOrb: drawCrystalOrb, plant: drawPlant, lamp: drawLamp,
};

function glowBehind(x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color + "aa");
  g.addColorStop(1, color + "00");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// The stairs down: a glowing doorway with steps going down, and a bouncing arrow
function drawStairs(x, size, s, t) {
  const L = level();
  const open = missionDone;
  const color = open ? L.glow : "#777777";
  const top = screenY(0.85, size), bottom = screenY(0, size);
  const w = size * 0.32;
  if (open) glowBehind(x, (top + bottom) / 2, size * 0.5, L.glow.length === 7 ? L.glow : "#ffffff");
  ctx.fillStyle = "#050505";
  ctx.fillRect(x - w, top, w * 2, bottom - top);
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) { // steps getting smaller as they go down into the dark
    const k = i / 5;
    const sw = w * (1 - k * 0.6);
    ctx.globalAlpha *= 0.85;
    ctx.fillRect(x - sw, bottom - (bottom - top) * (0.08 + k * 0.17), sw * 2, Math.max(1, size * 0.012));
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.015);
  ctx.strokeRect(x - w, top, w * 2, bottom - top);

  const fontSize = Math.max(9, size * 0.07);
  ctx.font = `bold ${fontSize}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(open ? "STAIRS DOWN" : "LOCKED", x, top - fontSize * 1.8);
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

// ---------- The map in the corner ----------
function drawMap() {
  const box = 150, x0 = W - box - 12, y0 = 12;
  const cell = box / map.size;
  const L = level();
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(x0 - 4, y0 - 4, box + 8, box + 8);
  ctx.fillStyle = L.trim;
  ctx.globalAlpha = 0.55;
  const mapColors = { [WALL]: L.trim, [LOCKER]: L.glow, [SHELF]: "#a0683a", [BOARD]: "#3f9a6c", [BANNER]: L.glow };
  for (let y = 0; y < map.size; y++) {
    for (let x = 0; x < map.size; x++) {
      const type = map.grid[y][x];
      if (type === HALL && map.roomAt[y][x] < 0) continue;
      ctx.fillStyle = type === HALL ? "rgba(255,233,168,0.35)" : mapColors[type]; // classrooms glow a little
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
  // The stairs: a square, bright when they're open
  ctx.fillStyle = missionDone ? "#ffffff" : "#777777";
  ctx.fillRect(x0 + (map.stairs.x - 0.4) * cell, y0 + (map.stairs.y - 0.4) * cell, cell * 0.8, cell * 0.8);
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
  ctx.strokeRect(x0 - 4, y0 - 4, box + 8, box + 8);
  text("MAP", x0 + box / 2, y0 + box + 16, 12, "rgba(255,255,255,0.7)");
}

// ---------- Screen text and buttons ----------
function text(str, x, y, size, color = "#fff", align = "center") {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px Trebuchet MS`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

function fitText(str, x, y, size, color, maxWidth = W - 40) {
  ctx.font = `bold ${size}px Trebuchet MS`;
  const fit = Math.min(size, size * maxWidth / ctx.measureText(str).width);
  text(str, x, y, fit, color);
}

function glowText(str, x, y, size, color) {
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  fitText(str, x, y, size, color);
  ctx.shadowBlur = 0;
}

function drawHUD() {
  const L = level();
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.fillRect(0, 0, 440, 84);
  ctx.shadowColor = L.glow;
  ctx.shadowBlur = 10;
  text(`LEVEL ${levelIndex + 1}: ${L.name.toUpperCase()}`, 14, 20, 20, L.glow, "left");
  ctx.shadowBlur = 0;
  text(`${L.colors}  ·  ${L.motto}`, 14, 42, 13, "rgba(255,255,255,0.7)", "left");
  text(`Points: ${points}`, 14, 64, 18, "#ffd23f", "left");
  text(missionDone ? "Mission complete! Find the stairs" : missionProgress(), 150, 64, 14,
       missionDone ? "#7dff9a" : "#ffffff", "left");

  // The crystals (or other items) you've found, as little colored dots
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
  if (lockerTarget && !paused) {
    ctx.fillStyle = "rgba(255,210,63,0.25)";
    ctx.strokeStyle = "#ffd23f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(OPEN_BTN.x, OPEN_BTN.y, OPEN_BTN.w, OPEN_BTN.h, 14);
    ctx.fill();
    ctx.stroke();
    text("OPEN", OPEN_BTN.x + OPEN_BTN.w / 2, OPEN_BTN.y + OPEN_BTN.h / 2, 26, "#ffd23f");
    text("Press SPACE or tap OPEN to open the locker", W / 2, H / 2 + 120, 18, "#ffe9a8");
  }
  text("W / ↑ walk   ←/→ turn   A/D step sideways   drag to look   P pause", W / 2 + 90, H - 14, 12,
       "rgba(255,255,255,0.45)");
  text(muted ? "Sound off (M)" : "Sound on (M)", W - 14, H - 32, 12, "rgba(255,255,255,0.45)", "right");

  if (message.t > 0) {
    ctx.globalAlpha = Math.min(1, message.t * 2);
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(0, H / 2 - 140, W, 44);
    glowText(message.text, W / 2, H / 2 - 118, 24, message.color);
    ctx.globalAlpha = 1;
  }
}

// The on-screen arrows (for phones, or clicking with the mouse)
function drawControls() {
  for (const [name, b] of Object.entries(CONTROLS)) {
    const held = controlHeld(name);
    ctx.fillStyle = held ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)";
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
  glowText("FOXFIRE", W / 2, 130, 80, "#ffd23f");
  text("Walk the halls in 3D. Collect floating coins for points.", W / 2, 245, 19);
  text(`Finish each level's mission, then take the stairs down. ${LEVELS.length} levels.`, W / 2, 272, 19);
  LEVELS.forEach((L, i) => text(`${i + 1}. ${L.name}`, W / 2 - 250 + (i % 3) * 250, 322 + Math.floor(i / 3) * 28, 17, L.glow));
  glowText("Click, tap or press SPACE to start", W / 2, 420, 26, "#7dff9a");
  text("W / ↑ walk   ←/→ turn   A/D step sideways   drag to look", W / 2, 462, 15, "rgba(255,255,255,0.75)");
  text("On a phone: use the arrow buttons, and drag to look around", W / 2, 486, 15, "rgba(255,255,255,0.75)");
  if (best > 0) text(`Best: ${best} points`, W / 2, 522, 16, "#ffd23f");
  text("A fan game. Foxfire and its levels come from the Keeper of the Lost Cities books by Shannon Messenger.",
       W / 2, H - 22, 12, "rgba(255,255,255,0.5)");
}

function drawIntro() {
  const L = level();
  dim(0.7);
  text(`LEVEL ${levelIndex + 1} of ${LEVELS.length}`, W / 2, 150, 22, "rgba(255,255,255,0.75)");
  glowText(L.name.toUpperCase(), W / 2, 205, 58, L.glow);
  text(`${L.colors}  ·  ${L.motto}`, W / 2, 255, 20, "rgba(255,255,255,0.8)");
  fitText(`Mission: ${L.mission.text}`, W / 2, 315, 26, "#ffd23f");
  if (L.mission.items) {
    L.mission.items.colors.forEach((c, i, all) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(W / 2 + (i - (all.length - 1) / 2) * 26, 352, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  text("Then find the stairs down. Coins are worth points!", W / 2, 392, 18);
  glowText("Click, tap or press SPACE", W / 2, 450, 24, "#7dff9a");
}

function drawPaused() {
  dim(0.6);
  glowText("PAUSED", W / 2, H / 2 - 30, 56, "#ffffff");
  text("Click, tap, or press P or SPACE to keep going   ·   Esc: title screen", W / 2, H / 2 + 30, 17);
}

function drawWon() {
  dim(0.65);
  glowText("YOU EXPLORED ALL OF FOXFIRE!", W / 2, H / 2 - 70, 40, "#ffd23f");
  text(`Points: ${points}`, W / 2, H / 2, 30, "#ffffff");
  text(`Best: ${best}`, W / 2, H / 2 + 40, 20, "rgba(255,255,255,0.75)");
  text("Click, tap or press SPACE to play again", W / 2, H / 2 + 100, 22, "#7dff9a");
}

// ---------- Main loop ----------
map = buildLevel(0);
ang = map.startAngle;
let last = performance.now();
let musicWas = "";
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // Music gets quieter when paused and goes silent when muted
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
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
