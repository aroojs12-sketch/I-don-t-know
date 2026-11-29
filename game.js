// =====================================================================
//  I DON'T KNOW — Random Chaos
//  Two ways to play:
//    1. Endless Chaos: survive as long as you can. Every few seconds the rules change!
//    2. Levels: beat each level by finishing its task.
// =====================================================================


// ============ SETTINGS — change these numbers! ============
const SETTINGS = {
  chaosEvery: 10,          // seconds between chaos changes
  playerSpeed: 560,        // how fast you move (pixels per second)
  playerSize: 28,          // size of your square
  startLives: 5,           // lives at the start (and at the start of every level)
  enemySpeed: 130,         // how fast enemies move
  enemySize: 14,           // enemy radius
  enemySpawnEvery: 1.1,    // seconds between new enemies
  coinSpawnEvery: 2,       // seconds between new coins
  coinPoints: 10,          // points for a coin
  friendPoints: 5,         // points for hugging a friendly enemy
  difficultyRamp: 60,      // enemies get faster over time (lower = harder faster)
};

// ============ COLORS — change the look! ============
const COLORS = {
  background: "#170096",
  player: "#66acc6",
  enemy: "#ff4d6d",
  friend: "#8cc6a4",
  coin: "#e0af0e",
  text: "#ffffff",
  banner: "#6729a0",
};

// ============ SOUNDS — change the beeps! ============
// Each sound is a list of notes: [frequency (Hz), length (seconds)].
// "wave" can be "sine", "square", "triangle" or "sawtooth".
const SOUNDS = {
  volume: 0.25,  // 0 = silent, 1 = loud
  start:    { wave: "triangle", notes: [[330, 0.08], [440, 0.08], [660, 0.14]] },
  coin:     { wave: "square",   notes: [[988, 0.05], [1319, 0.12]] },
  hit:      { wave: "sawtooth", notes: [[180, 0.1], [90, 0.2]] },
  friend:   { wave: "sine",     notes: [[523, 0.06], [784, 0.1]] },
  chaos:    { wave: "square",   notes: [[440, 0.07], [370, 0.07], [554, 0.07], [415, 0.07], [660, 0.16]] },
  gameOver: { wave: "triangle", notes: [[392, 0.18], [330, 0.18], [262, 0.18], [196, 0.45]] },
  levelUp:  { wave: "square",   notes: [[523, 0.09], [659, 0.09], [784, 0.09], [1047, 0.3]] },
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


// ============ LEVELS — add your own! ============
// Each level has a task (the "goal") and can change the rules with "setup".
// Goals you can use (pick one per level):
//   coins: N    collect N coins
//   hugs: N     hug N green friends (use with m.friendlyEnemies = true)
//   survive: N  stay alive for N seconds
//   points: N   reach N points
// Optional extras:
//   timeLimit: N  finish within N seconds or the level fails
//   chaos: true   the rules change every few seconds, like Endless Chaos
const LEVELS = [
  { name: "Coin Collector", task: "Collect 5 coins",
    goal: { coins: 5 },
    setup: m => { m.enemyRate = 0.5; } },

  { name: "Hold On", task: "Survive for 20 seconds",
    goal: { survive: 20 } },

  { name: "Group Hug", task: "Hug 8 green friends in 25 seconds",
    goal: { hugs: 8 }, timeLimit: 25,
    setup: m => { m.friendlyEnemies = true; m.enemyRate = 1.5; } },

  { name: "Lights Out", task: "Collect 6 coins in the dark",
    goal: { coins: 6 }, timeLimit: 45,
    setup: m => { m.darkness = true; } },

  { name: "Ice Rink", task: "Collect 8 coins on slippery ice",
    goal: { coins: 8 }, timeLimit: 50,
    setup: m => { m.slippery = true; } },

  { name: "Enemy Party", task: "Survive 25 seconds of the party",
    goal: { survive: 25 },
    setup: m => { m.enemyRate = 3; } },

  { name: "Topsy Turvy", task: "Collect 6 coins upside down",
    goal: { coins: 6 }, timeLimit: 45,
    setup: m => { m.upsideDown = true; } },

  { name: "Total Chaos", task: "Score 150 points while the rules keep changing",
    goal: { points: 150 }, chaos: true },
];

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
//   "menu"        choosing a mode
//   "play"        playing
//   "over"        Endless Chaos game over
//   "levelIntro"  showing the next level's task
//   "levelDone"   level finished
//   "levelFailed" out of lives or out of time
//   "won"         every level beaten
let state = "menu";
let mode = "endless";   // "endless" or "levels"
let levelIndex = 0;     // which level (0 = level 1)
let failReason = "";
let player, enemies, coins, particles;
let score, lives, elapsed, mods, currentEvent;
let chaosTimer, spawnTimer, coinTimer, invincible, shake;
let coinsGot, hugs, levelTime;
let bannerText = "", bannerTimer = 0;
let best = loadBest();
let savedLevel = loadLevel();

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

  if (k === "escape" && state !== "menu") { state = "menu"; return; }

  if (state === "menu") {
    if (k === "1" || go) startEndless();
    if (k === "2") startLevels(savedLevel);
    if (k === "3" && savedLevel > 0) startLevels(0);
  }
  else if (state === "over" && go) startEndless();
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
  pointer.active = true;
}
canvas.addEventListener("pointermove", updatePointer);
canvas.addEventListener("pointerdown", e => {
  updatePointer(e);
  if (state === "menu") {
    const b = menuButtons().find(b => isOver(b));
    if (b) b.action();
  } else if (state !== "play") {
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
    for (const [freq, len] of s.notes) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = s.wave;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(SOUNDS.volume, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + len); // fade out each note
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + len);
      t += len;
    }
  } catch (e) { /* no sound available, keep playing */ }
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

// ---------- Start / chaos ----------
// Clears the board for a fresh round
function resetRound() {
  player = { x: W / 2, y: H / 2, vx: 0, vy: 0, gvy: 0 };
  enemies = [];
  coins = [];
  particles = [];
  score = 0;
  lives = SETTINGS.startLives;
  elapsed = 0;
  chaosTimer = SETTINGS.chaosEvery;
  spawnTimer = 0;
  coinTimer = 0;
  invincible = 0;
  shake = 0;
  coinsGot = 0;
  hugs = 0;
  levelTime = 0;
  bannerTimer = 0;
}

// The rules before any chaos: normal, plus the current level's changes
function baseMods() {
  const m = normalMods();
  if (mode === "levels" && LEVELS[levelIndex].setup) LEVELS[levelIndex].setup(m);
  return m;
}

function startEndless() {
  mode = "endless";
  resetRound();
  mods = baseMods();
  currentEvent = { name: "Normal... for now" };
  showBanner(currentEvent.name);
  state = "play";
  playSound("start");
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
  resetRound();
  mods = baseMods();
  currentEvent = { name: LEVELS[index].name };
  state = "levelIntro";
}

function beginLevel() {
  state = "play";
  showBanner(LEVELS[levelIndex].task);
  playSound("start");
}

function chaosIsOn() {
  return mode === "endless" || LEVELS[levelIndex].chaos;
}

function triggerChaos() {
  let next;
  do {
    next = CHAOS_EVENTS[Math.floor(Math.random() * CHAOS_EVENTS.length)];
  } while (CHAOS_EVENTS.length > 1 && next === currentEvent);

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
  const L = LEVELS[levelIndex];
  const g = L.goal;
  if (g.coins)   return { done: coinsGot >= g.coins, text: `Coins: ${coinsGot} / ${g.coins}` };
  if (g.hugs)    return { done: hugs >= g.hugs, text: `Hugs: ${hugs} / ${g.hugs}` };
  if (g.survive) return { done: levelTime >= g.survive, text: `Survive: ${Math.max(0, Math.ceil(g.survive - levelTime))}s` };
  if (g.points)  return { done: score >= g.points, text: `Points: ${Math.floor(score)} / ${g.points}` };
  return { done: false, text: "" };
}

function checkLevel() {
  const L = LEVELS[levelIndex];
  if (levelProgress().done) {
    state = "levelDone";
    burst(player.x, player.y, COLORS.coin, 40);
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

function failLevel(reason) {
  failReason = reason;
  state = "levelFailed";
  playSound("gameOver");
}

// ---------- Spawning ----------
function spawnEnemy() {
  const r = SETTINGS.enemySize;
  let x, y;
  const side = Math.floor(Math.random() * 4);
  if (side === 0) { x = Math.random() * W; y = -r; }
  if (side === 1) { x = W + r; y = Math.random() * H; }
  if (side === 2) { x = Math.random() * W; y = H + r; }
  if (side === 3) { x = -r; y = Math.random() * H; }

  // Aim roughly at the player
  const angle = Math.atan2(player.y - y, player.x - x) + (Math.random() - 0.5) * 0.8;
  const speed = SETTINGS.enemySpeed * (1 + elapsed / SETTINGS.difficultyRamp);
  enemies.push({ x, y, r, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed });
}

function spawnCoin() {
  if (coins.length > 25) return;
  coins.push({
    x: 30 + Math.random() * (W - 60),
    y: 30 + Math.random() * (H - 60),
    r: 9,
    life: 8,
  });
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
  bannerTimer -= realDt;
  if (state !== "play") {
    if (particles) updateParticles(realDt); // let celebration sparkles finish
    return;
  }

  // Chaos timer uses real time so slow-mo doesn't make it last longer
  if (chaosIsOn()) {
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

  updatePlayer(dt);
  updateEnemies(dt);
  updateCoins(dt);
  updateParticles(dt);

  if (mode === "levels" && state === "play") checkLevel();
}

function updatePlayer(dt) {
  let dx = (isDown("arrowright", "d") ? 1 : 0) - (isDown("arrowleft", "a") ? 1 : 0);
  let dy = (isDown("arrowdown", "s") ? 1 : 0) - (isDown("arrowup", "w") ? 1 : 0);
  let pull = 1; // how hard to push toward the target (0 to 1)

  if (dx === 0 && dy === 0 && pointer.active) {
    let tx = pointer.x, ty = pointer.y;
    if (mods.upsideDown) ty = H - ty;                 // screen is flipped, so flip the pointer too
    if (mods.flipControls) { tx = W - tx; ty = H - ty; } // go to the mirror spot instead

    if (!mods.slippery) {
      // Jump straight to the pointer, no delay
      const half = playerSize() / 2;
      player.x = Math.max(half, Math.min(W - half, tx));
      player.y = Math.max(half, Math.min(H - half, ty));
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

  // Keep inside the screen
  const half = playerSize() / 2;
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
    spawnEnemy();
    spawnTimer = SETTINGS.enemySpawnEvery / mods.enemyRate;
  }

  const half = playerSize() / 2;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    e.x += e.vx * mods.enemySpeed * dt;
    e.y += e.vy * mods.enemySpeed * dt;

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
      } else if (invincible <= 0) {
        lives--;
        invincible = 1.5;
        shake = 0.3;
        burst(player.x, player.y, COLORS.enemy, 24);
        enemies.splice(i, 1);
        if (lives <= 0) {
          if (mode === "levels") failLevel("Out of lives!");
          else gameOver();
          return;
        }
        playSound("hit");
      }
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
      burst(c.x, c.y, COLORS.coin, 10);
      coins.splice(i, 1);
      playSound("coin");
    }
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
  if (final > best) { best = final; saveBest(best); }
}

// ---------- Menu buttons ----------
function menuButtons() {
  const bw = 420, bh = 66, x = W / 2 - bw / 2;
  const list = [
    { x, y: 215, w: bw, h: bh, key: "1", label: "Endless Chaos",
      sub: `The original: rules change every ${SETTINGS.chaosEvery} seconds`, action: startEndless },
    { x, y: 297, w: bw, h: bh, key: "2", label: "Levels",
      sub: savedLevel > 0
        ? `Continue at level ${savedLevel + 1} of ${LEVELS.length}`
        : `${LEVELS.length} levels, each with its own task`,
      action: () => startLevels(savedLevel) },
  ];
  if (savedLevel > 0) {
    list.push({ x: W / 2 - 130, y: 377, w: 260, h: 34, key: "3", label: "Restart levels from 1",
      small: true, action: () => startLevels(0) });
  }
  return list;
}

function isOver(b) {
  return pointer.active && pointer.x >= b.x && pointer.x <= b.x + b.w && pointer.y >= b.y && pointer.y <= b.y + b.h;
}

// ---------- Drawing ----------
function draw() {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, W, H);

  if (state === "menu") return drawMenu();

  ctx.save();
  if (shake > 0) ctx.translate((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
  if (mods.upsideDown) { ctx.translate(0, H); ctx.scale(1, -1); }

  drawGrid();
  drawCoins();
  drawEnemies();
  drawPlayer();
  drawParticles();
  if (mods.darkness) drawDarkness();

  ctx.restore();

  if (mode === "levels") drawLevelHUD(); else drawHUD();
  drawBanner();
  if (state === "over") drawGameOver();
  if (state === "levelIntro") drawLevelIntro();
  if (state === "levelDone") drawLevelDone();
  if (state === "levelFailed") drawLevelFailed();
  if (state === "won") drawWon();
}

function drawGrid() {
  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

function drawPlayer() {
  // Blink while invincible
  if (invincible > 0 && Math.floor(invincible * 10) % 2 === 0) return;
  const s = playerSize();
  ctx.fillStyle = COLORS.player;
  ctx.shadowColor = COLORS.player;
  ctx.shadowBlur = 15;
  ctx.fillRect(player.x - s / 2, player.y - s / 2, s, s);
  ctx.shadowBlur = 0;

  // A "?" face, because the player doesn't know either
  ctx.save();
  ctx.translate(player.x, player.y);
  if (mods.upsideDown) ctx.scale(1, -1);
  ctx.fillStyle = COLORS.background;
  ctx.font = `bold ${Math.round(s * 0.8)}px Trebuchet MS`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("?", 0, 1);
  ctx.restore();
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
  const L = LEVELS[levelIndex];
  text(`Level ${levelIndex + 1}: ${L.name}`, 16, 24, 20, COLORS.text, "left");
  text("♥".repeat(Math.max(0, lives)), 16, 52, 22, COLORS.enemy, "left");
  text(levelProgress().text, W - 16, 24, 22, COLORS.coin, "right");
  if (L.timeLimit) {
    const left = Math.max(0, Math.ceil(L.timeLimit - levelTime));
    text(`Time left: ${left}s`, W - 16, 52, 18, left <= 5 ? COLORS.enemy : "rgba(255,255,255,0.7)", "right");
  } else if (L.chaos) {
    text(`Chaos in ${Math.ceil(chaosTimer)}: ${currentEvent.name}`, W - 16, 52, 16, "rgba(255,255,255,0.6)", "right");
  }
  text("Esc: menu", 16, H - 18, 14, "rgba(255,255,255,0.4)", "left");
  drawSoundHint();
}

function drawBanner() {
  if (bannerTimer <= 0 || state !== "play") return;
  const grow = Math.min(1, (2.2 - bannerTimer) * 6);
  // Shrink long messages so they fit on screen
  ctx.font = "bold 40px Trebuchet MS";
  const size = Math.min(40, 40 * (W - 40) / ctx.measureText(bannerText).width);
  ctx.globalAlpha = Math.min(1, bannerTimer);
  text(bannerText, W / 2, H / 2 - 120, size * grow, COLORS.banner);
  ctx.globalAlpha = 1;
}

function drawMenu() {
  drawGrid();
  text("I DON'T KNOW", W / 2, 90, 64, COLORS.player);
  text("Random Chaos", W / 2, 148, 30, COLORS.banner);

  for (const b of menuButtons()) {
    const hover = isOver(b);
    ctx.fillStyle = hover ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)";
    ctx.strokeStyle = hover ? COLORS.coin : "rgba(255,255,255,0.3)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.stroke();
    if (b.small) {
      text(`${b.key}   ${b.label}`, W / 2, b.y + b.h / 2, 15, "rgba(255,255,255,0.75)");
    } else {
      text(`${b.key}   ${b.label}`, W / 2, b.y + 24, 26, hover ? COLORS.coin : COLORS.text);
      text(b.sub, W / 2, b.y + 50, 15, "rgba(255,255,255,0.65)");
    }
  }

  text("Press 1 or 2, or click a mode", W / 2, 450, 22, COLORS.coin);
  text("Move: arrow keys, WASD, mouse or trackpad", W / 2, 490, 17);
  text("Dodge red, grab yellow coins.", W / 2, 516, 17);
  if (best > 0) text(`Endless best: ${best}`, W / 2, 552, 16, "rgba(255,255,255,0.6)");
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
  const L = LEVELS[levelIndex];
  text(`LEVEL ${levelIndex + 1} of ${LEVELS.length}`, W / 2, H / 2 - 110, 26, COLORS.banner);
  text(L.name, W / 2, H / 2 - 60, 52, COLORS.player);
  text(L.task, W / 2, H / 2 + 5, 26, COLORS.coin);
  if (L.timeLimit) text(`Time limit: ${L.timeLimit} seconds`, W / 2, H / 2 + 42, 18);
  text("Press SPACE or click to start", W / 2, H / 2 + 110, 22);
  text("Esc: back to menu", W / 2, H / 2 + 145, 16, "rgba(255,255,255,0.6)");
}

function drawLevelDone() {
  dim();
  text("LEVEL COMPLETE!", W / 2, H / 2 - 60, 52, COLORS.friend);
  text(`Next up: level ${levelIndex + 2}, ${LEVELS[levelIndex + 1].name}`, W / 2, H / 2 + 5, 24);
  text("Press SPACE or click to continue", W / 2, H / 2 + 80, 22, COLORS.coin);
}

function drawLevelFailed() {
  dim();
  text(failReason.toUpperCase(), W / 2, H / 2 - 60, 52, COLORS.enemy);
  text(`Level ${levelIndex + 1}: ${LEVELS[levelIndex].task}`, W / 2, H / 2 + 5, 22);
  text("Press SPACE or click to try again", W / 2, H / 2 + 80, 22, COLORS.coin);
  text("Esc: back to menu", W / 2, H / 2 + 115, 16, "rgba(255,255,255,0.6)");
}

function drawWon() {
  dim();
  text("YOU BEAT EVERY LEVEL!", W / 2, H / 2 - 60, 46, COLORS.coin);
  text("How did you do that? I don't know.", W / 2, H / 2 + 5, 24);
  text("Press SPACE or click for the menu", W / 2, H / 2 + 80, 22);
}

// ---------- Main loop ----------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
