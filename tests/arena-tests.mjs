// Tests for the IU Arena build of I Don't Know. Not part of the game (Arena never sees this folder).
//
//   cd tests
//   npm install            (once: installs Playwright)
//   npx playwright install chromium   (once)
//   npm test               (builds arena/ and runs everything)
//
// Set ROOT=<folder> to test another copy of the project (like a clean checkout).
// Screenshots go to tests/results/ (ignored by Git).
//
// What runs:
//   1. arena/ is up to date with i-dont-know/ (same game.js)
//   2. checkLaunch() from the IU guide, desktop 1280x720 and touch 390x844, offline, in a sandboxed iframe
//   3. checkParity() from the IU guide on every screen, both sizes, original vs Arena build,
//      plus a check for the 2D canvas (this game draws with Canvas 2D, not WebGL), the same
//      canvas pixels on screens that don't move, and paired screenshots
//   4. A real play-through with the mouse: Levels, level 1 to "LEVEL COMPLETE", then on
//   5. data-iu-playing on start, pause, resume, menus, the end, and replay
//   6. Saves with a SIMULATED IUArena (a stand-in made here, not the real IU service):
//      two accounts, fresh window, a stale tab, and an IU storage that answers slowly
//   7. The trailer demo: schema, 1280x720 opaque frames, two runs come out the same, no saves,
//      and the normal game still starts without the recording flag

import { chromium } from "playwright";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.ROOT || join(HERE, "..");
const RESULTS = join(HERE, "results");
mkdirSync(join(RESULTS, "parity"), { recursive: true });
mkdirSync(join(RESULTS, "demo"), { recursive: true });

const results = [];
function pass(name, detail = "") { results.push({ name, ok: true, detail }); console.log(`PASS  ${name}${detail ? "  (" + detail + ")" : ""}`); }
function fail(name, err) { results.push({ name, ok: false, detail: String(err && err.message || err) }); console.log(`FAIL  ${name}\n      ${String(err && err.stack || err).split("\n").slice(0, 4).join("\n      ")}`); }
async function test(name, fn, ms = 60000) {
  let timer;
  try {
    const detail = await Promise.race([fn(), new Promise((_, no) => { timer = setTimeout(() => no(new Error(`timed out after ${ms / 1000}s`)), ms); })]);
    pass(name, detail || "");
  } catch (e) { fail(name, e); } finally { clearTimeout(timer); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- The files ----------
const read = p => readFileSync(join(ROOT, p), "utf8");
const arenaHtml = read("arena/index.html");
const arenaJs = read("arena/game.js");
const arenaCss = read("arena/style.css");
// One HTML file with everything inside, for checkLaunch's iframe
if (/<\/script/i.test(arenaJs)) throw new Error("game.js contains </script, can't inline it");
const inlinedHtml = arenaHtml
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${arenaCss}</style>`)
  .replace('<script src="game.js"></script>', () => `<script>\n${arenaJs}</script>`);

// A pretend web server for the project folder (no real network needed)
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
async function serveProject(ctx, issues) {
  await ctx.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.hostname !== "game.test") { issues.push("external " + url.href); return route.abort(); }
    let p = decodeURIComponent(url.pathname);
    if (p.endsWith("/")) p += "index.html";
    try { return route.fulfill({ body: readFileSync(join(ROOT, p)), contentType: TYPES[extname(p)] || "application/octet-stream" }); }
    catch (e) { issues.push("missing " + p); return route.fulfill({ status: 404, body: "" }); }
  });
}
const ORIGINAL = "http://game.test/i-dont-know/";
const ARENA = "http://game.test/arena/";

// ---------- From the IU guide (unchanged) ----------
async function checkLaunch(browser, html, touch) {
  const viewport = touch ? {width:390,height:844} : {width:1280,height:720}
  const ctx = await browser.newContext({viewport, hasTouch:touch, isMobile:touch, offline:true, serviceWorkers:'block'})
  try {
    const page = await ctx.newPage(), issues = []
    page.setDefaultTimeout(5000)
    page.on('pageerror', e => issues.push(e.name))
    page.on('dialog', d => { issues.push('dialog'); d.dismiss().catch(()=>{}) })
    await ctx.route('**/*', route => { issues.push('external'); return route.abort() })
    await page.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><body style="margin:0"><iframe sandbox="allow-scripts allow-pointer-lock" style="border:0;width:100vw;height:100vh"></iframe>')
    const [f] = await Promise.all([
      page.waitForEvent('framenavigated', {predicate: frame => frame.url()==='about:srcdoc'}),
      page.locator('iframe').evaluate((f, code) => { f.srcdoc = code }, html)
    ])
    await f.waitForLoadState()
    const state = () => f.evaluate(async () => {
      const value = await globalThis.IUArenaTest.state()
      if (!['string','number','boolean'].includes(typeof value)) throw Error('state')
      return String(value).slice(0,512)
    })
    const before = await state()
    const start = f.locator('[data-iu-start]').first()
    const r = await start.count() ? await start.boundingBox() : null
    const x = r ? r.x+r.width/2 : viewport.width/2
    const y = r ? r.y+r.height/2 : viewport.height/2
    if (touch) await page.touchscreen.tap(x,y)
    else { await page.mouse.click(x,y); await page.keyboard.press('ArrowRight') }
    await page.waitForTimeout(700)
    if (before === await state()) issues.push('input')
    if (await f.evaluate(() => document.documentElement.scrollWidth > innerWidth+5)) issues.push('width')
    if (issues.length) throw Error(viewport.width+' '+issues.join(', '))
    return `${before} -> ${await state()}`
  } finally { await ctx.close() }
}

async function checkParity(original, arena) {
  async function inspect(page) {
    const controls = await page.evaluate(() => Array.from(
      document.querySelectorAll('button,select,[role="button"]')
    ).filter(e => e.checkVisibility({visibilityProperty:true,opacityProperty:true}))
      .map(e => (e.id || e.getAttribute('aria-label') || e.innerText.trim()) +
        (e.options ? '/' + e.options.length : '') + (e.disabled ? '/disabled' : '')));
    // Observe live contexts without calling getContext() or changing the game.
    const cdp = await page.context().newCDPSession(page);
    const gl = [];
    try {
      for (const type of ['WebGLRenderingContext','WebGL2RenderingContext']) {
        const {result} = await cdp.send('Runtime.evaluate',{expression:'window.'+type+'?.prototype'});
        if (!result.objectId) continue;
        const {objects} = await cdp.send('Runtime.queryObjects',{prototypeObjectId:result.objectId});
        const list = await cdp.send('Runtime.callFunctionOn',{
          objectId:objects.objectId,returnByValue:true,
          functionDeclaration:'function(){return this.filter(g => !g.isContextLost() && g.canvas?.isConnected && g.canvas.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(g => g.canvas.id || "canvas")}'
        });
        if (list.exceptionDetails) throw Error('Cannot inspect WebGL');
        gl.push(...list.result.value.map(id => type + '/' + id));
      }
    } finally { await cdp.detach(); }
    return [...gl,...controls];
  }
  const expected = await inspect(original), actual = await inspect(arena);
  if (!expected.length) throw Error('Add checks for this scene');
  const missing = expected.filter(key => {
    const i = actual.indexOf(key);
    if (i < 0) return true;
    actual.splice(i,1);
    return false;
  });
  if (missing.length) throw Error('Compare with original: ' + missing.join(', '));
}

// ---------- Added for this game: it draws with Canvas 2D ----------
// The same way the guide looks for WebGL: find live 2D contexts without calling getContext().
async function canvas2d(page) {
  const cdp = await page.context().newCDPSession(page);
  try {
    const { result } = await cdp.send("Runtime.evaluate", { expression: "CanvasRenderingContext2D.prototype" });
    const { objects } = await cdp.send("Runtime.queryObjects", { prototypeObjectId: result.objectId });
    const list = await cdp.send("Runtime.callFunctionOn", {
      objectId: objects.objectId, returnByValue: true,
      functionDeclaration: 'function(){return this.filter(c => c.canvas?.isConnected && c.canvas.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(c => "2d/" + (c.canvas.id || "canvas") + "/" + c.canvas.width + "x" + c.canvas.height)}',
    });
    return list.result.value.sort();
  } finally { await cdp.detach(); }
}
// The game's own canvas pixels (read only). skip: a part to leave out, like an animation
// [x, y, w, h] in game pixels, copied onto a separate canvas first.
const canvasPixels = (page, skip) => page.evaluate(skip => {
  const game = document.getElementById("game");
  if (!skip) return game.toDataURL();
  const copy = document.createElement("canvas");
  copy.width = game.width; copy.height = game.height;
  const c = copy.getContext("2d");
  c.drawImage(game, 0, 0);
  c.clearRect(...skip);
  return copy.toDataURL();
}, skip);
const hash = s => createHash("sha1").update(s).digest("hex").slice(0, 12);

// The game's state and positions, read from the page (watching only)
const look = page => page.evaluate(() => ({
  state, paused, mode, levelIndex, savedLevel, lives,
  player: player && { x: player.x, y: player.y },
  gems: (gems || []).map(g => ({ x: g.x, y: g.y })), exit,
  coins: (coins || []).map(c => ({ x: c.x, y: c.y })),
}));
const iuState = page => page.evaluate(() => globalThis.IUArenaTest.state());
const playing = page => page.evaluate(() => document.documentElement.dataset.iuPlaying);

// Click or tap a spot given in game pixels (the canvas is 800x600 inside, scaled on screen)
async function press(page, gx, gy, touch) {
  const box = await page.locator("#game").boundingBox();
  const x = box.x + gx * box.width / 800, y = box.y + gy * box.height / 600;
  if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
  await sleep(250);
}
async function pointAt(page, gx, gy) {
  const box = await page.locator("#game").boundingBox();
  await page.mouse.move(box.x + gx * box.width / 800, box.y + gy * box.height / 600, { steps: 4 });
}
async function goPastName(page, touch, name = "Test Pilot") {
  // In Arena there's no name to type: the IU nickname shows instead
  if (await page.locator("input").isVisible()) await page.locator("input").fill(name);
  const go = page.locator("[data-iu-start]");
  const b = await go.boundingBox();
  if (touch) await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await go.click();
  await page.waitForFunction(() => state === "menu");
}

// Steer the mouse from gem to gem, then into the portal, like a player would
async function playLevelWithMouse(page, maxMs = 30000) {
  const end = Date.now() + maxMs;
  while (Date.now() < end) {
    const s = await look(page);
    if (s.state !== "play") return s.state;
    const near = list => list.slice().sort((a, b) => Math.hypot(a.x - s.player.x, a.y - s.player.y) - Math.hypot(b.x - s.player.x, b.y - s.player.y))[0];
    const goal = s.gems.length ? near(s.gems) : s.exit ? s.exit : s.coins.length ? near(s.coins) : null;
    if (goal) await pointAt(page, goal.x, goal.y);
    await sleep(60);
  }
  return (await look(page)).state;
}

// ---------- A simulated IUArena (a stand-in for testing, NOT the real IU service) ----------
// Each "account" has its own storage, kept here in Node so fresh windows and other
// "devices" (new browser contexts) see the same saves. It answers slowly, like a real server.
const accounts = new Map();
async function arenaContext(browser, account, opts = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 720 } }, opts.context || {}));
  const issues = [];
  await serveProject(ctx, issues);
  if (!accounts.has(account)) accounts.set(account, { store: new Map(), writes: 0 });
  const acc = accounts.get(account);
  await ctx.exposeFunction("__iuStore", (op, key, value) => {
    if (op === "get") return acc.store.has(key) ? acc.store.get(key) : null;
    acc.writes++;
    acc.store.set(key, value);
    return acc.writes;
  });
  await ctx.addInitScript(({ recordingFlag, playerId, nickname }) => {
    if (recordingFlag) globalThis.IUArenaRecording = true;
    const handlers = {};
    globalThis.IUArena = {
      gameId: "test-game", playerId, playerName: nickname, language: "en",
      storage: {
        getItem: async key => { await new Promise(r => setTimeout(r, 80)); return window.__iuStore("get", key); },
        setItem: async (key, value) => {
          await new Promise(r => setTimeout(r, 80));
          const rev = await window.__iuStore("set", key, value);
          setTimeout(() => (handlers.saved || []).forEach(h => h({ rev })), 30);
        },
      },
      on(name, fn) { (handlers[name] = handlers[name] || []).push(fn); },
    };
  }, { recordingFlag: !!opts.recording, playerId: account, nickname: opts.nickname });
  return { ctx, acc, issues };
}

// ======================================================================
const browser = await chromium.launch();
try {

  await test("arena/ and I-Dont-Know-Game.html are built from the current game (same game.js)", async () => {
    if (read("arena/game.js") !== read("i-dont-know/game.js")) throw new Error("arena/game.js is out of date: run node tools/build-arena.mjs");
    if (!read("I-Dont-Know-Game.html").includes(read("i-dont-know/game.js"))) throw new Error("I-Dont-Know-Game.html is out of date: run node tools/build-arena.mjs");
    return `${(arenaJs.length / 1024).toFixed(1)} KiB`;
  });

  await test("checkLaunch desktop 1280x720", () => checkLaunch(browser, inlinedHtml, false), 20000);
  await test("checkLaunch touch 390x844", () => checkLaunch(browser, inlinedHtml, true), 20000);

  // ---------- Parity: the original (as on GitHub Pages) vs the Arena build ----------
  for (const touch of [false, true]) {
    const size = touch ? "390x844" : "1280x720";
    await test(`parity, every screen, ${size}`, async () => {
      const viewport = touch ? { width: 390, height: 844 } : { width: 1280, height: 720 };
      const pages = {}, issues = [], errors = [];
      for (const which of ["original", "arena"]) {
        const ctx = await browser.newContext({ viewport, hasTouch: touch, isMobile: touch });
        await serveProject(ctx, issues);
        // The same settings in both: a saved level, so the Continue / Start over screen shows
        await ctx.addInitScript(() => { localStorage.setItem("idk-level", "3"); localStorage.setItem("idk-muted", "1"); });
        const page = await ctx.newPage();
        page.on("pageerror", e => errors.push(`${which}: ${e.message}`));
        page.on("console", m => { if (m.type() === "error") errors.push(`${which}: ${m.text()}`); });
        await page.goto(which === "original" ? ORIGINAL : ARENA);
        await page.waitForFunction(() => typeof state !== "undefined" && document.querySelector("[data-iu-start]"));
        pages[which] = page;
      }
      const { original, arena } = pages;
      const both = async fn => { await fn(original); await fn(arena); };
      const done = [];
      // still: the canvas must match pixel for pixel (true), or except an animated part ([x, y, w, h])
      async function scene(name, still = false) {
        await sleep(400);
        await checkParity(original, arena).catch(e => { if (!/Add checks/.test(e.message)) throw e; });
        const [a, b] = [await canvas2d(original), await canvas2d(arena)];
        if (!a.length) throw new Error(`${name}: no visible 2D canvas`);
        if (a.join() !== b.join()) throw new Error(`${name}: canvas differs: ${a} vs ${b}`);
        const [sa, sb] = [await iuState(original), await iuState(arena)];
        if (sa !== sb) throw new Error(`${name}: state differs: ${sa} vs ${sb}`);
        if (still) {
          const skip = Array.isArray(still) ? still : undefined;
          const [pa, pb] = [await canvasPixels(original, skip), await canvasPixels(arena, skip)];
          if (pa !== pb) {
            for (const [which, url] of [["original", pa], ["arena", pb]]) {
              writeFileSync(join(RESULTS, "parity", `${size}-DIFF-${name}-${which}-canvas.png`), Buffer.from(url.split(",")[1], "base64"));
            }
            throw new Error(`${name}: canvas pixels differ (saved as tests/results/parity/${size}-DIFF-${name}-*-canvas.png)`);
          }
        }
        for (const [which, page] of Object.entries(pages)) {
          await page.screenshot({ path: join(RESULTS, "parity", `${size}-${String(done.length).padStart(2, "0")}-${name}-${which}.png`) });
        }
        done.push(name);
      }
      await scene("name-page", true);
      await both(p => goPastName(p, touch));
      await scene("menu", [0, 120, 205, 480]);   // the avatar panel bounces with the clock
      await both(p => press(p, 400, 431, touch));             // 4 Scoreboard
      await scene("scoreboard", true);
      await both(p => press(p, 400, 567, touch));             // Back to menu
      await both(p => press(p, 400, 299, touch));             // 2 Levels -> Continue / Start over
      await scene("level-choice", true);
      await both(p => press(p, 400, 364, touch));             // Start over
      await scene("level-intro");
      await both(p => press(p, 400, 300, touch));             // tap to start
      await scene("level-play");
      await both(p => press(p, 400, 25, touch));              // pause button
      await scene("paused");
      await both(p => press(p, 400, 324, touch));             // Continue
      await both(async p => { await p.keyboard.press("Escape"); });
      await both(p => press(p, 400, 233, touch));             // 1 Endless Chaos
      await scene("endless-play");
      await both(async p => { await p.keyboard.press("Escape"); });
      await both(p => press(p, 400, 365, touch));             // 3 Player World
      await scene("player-world");
      if (issues.length) throw new Error(issues.join(", "));
      if (errors.length) throw new Error(errors.join(" | "));
      for (const p of Object.values(pages)) await p.context().close();
      return done.join(", ");
    }, 90000);
  }

  // ---------- A real play-through with the mouse ----------
  await test("play Levels with the mouse: level 1 to LEVEL COMPLETE, then level 2", async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const issues = [], errors = [];
    await serveProject(ctx, issues);
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(ARENA);
    await page.waitForFunction(() => document.querySelector("[data-iu-start]"));
    await goPastName(page, false);
    await press(page, 400, 299, false);                      // Levels (nothing saved: straight to level 1)
    await page.waitForFunction(() => state === "levelIntro");
    await press(page, 400, 300, false);
    const end = await playLevelWithMouse(page);
    if (end !== "levelDone") throw new Error("level 1 ended as " + end);
    await page.screenshot({ path: join(RESULTS, "level-complete.png") });
    await page.keyboard.press("Space");                        // continue to level 2
    await page.waitForFunction(() => state === "levelIntro" && levelIndex === 1);
    if (issues.length || errors.length) throw new Error([...issues, ...errors].join(", "));
    const s = await look(page);
    await ctx.close();
    return `level 1 done, now on level ${s.levelIndex + 1}, saved level ${s.savedLevel + 1}`;
  });

  // ---------- data-iu-playing ----------
  await test("data-iu-playing: menus false, play true, pause false, resume true, end false, replay true", async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const issues = [];
    await serveProject(ctx, issues);
    const page = await ctx.newPage();
    await page.goto(ARENA);
    await page.waitForFunction(() => document.querySelector("[data-iu-start]"));
    const seen = [];
    const expect = async (what, want) => {
      await sleep(150);
      const got = await playing(page);
      seen.push(`${what}=${got}`);
      if (got !== want) throw new Error(`${what}: data-iu-playing is ${got}, wanted ${want}`);
    };
    await expect("name page", "false");
    await goPastName(page, false);
    await expect("menu", "false");
    await page.keyboard.press("1");
    await expect("endless", "true");
    await page.keyboard.press("p");
    await expect("paused", "false");
    await page.keyboard.press("p");
    await expect("resumed", "true");
    // The end: in Endless Chaos, stand still until the enemies win
    await page.mouse.move(640, 360);
    await page.waitForFunction(() => state === "over", null, { timeout: 120000, polling: 200 });
    await expect("game over", "false");
    await page.keyboard.press("Space");
    await expect("replay", "true");
    await page.keyboard.press("Escape");
    await expect("back to menu", "false");
    await ctx.close();
    return seen.join(", ");
  }, 150000);

  // ---------- Saves (simulated IUArena) ----------
  await test("saves, simulated IUArena: account A progress, fresh window, another device", async () => {
    const A = await arenaContext(browser, "player-A", { nickname: "Nick One" });
    let page = await A.ctx.newPage();
    await page.goto(ARENA);
    await page.waitForFunction(() => document.querySelector("[data-iu-start]"));
    const fresh = await page.evaluate(() => globalThis.IUArenaTest.progress());
    if (fresh !== "level 1, best 0, avatar 0") throw new Error("new account didn't start fresh: " + fresh);
    // Real input: pick another avatar, finish level 1
    await goPastName(page, false, "Player A");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("2");
    await page.waitForFunction(() => state === "levelIntro");
    await page.keyboard.press("Space");
    if (await playLevelWithMouse(page) !== "levelDone") throw new Error("couldn't finish level 1");
    const saved = await page.evaluate(() => globalThis.IUArenaTest.save());
    const stored = JSON.parse(A.acc.store.get("progress.v1"));
    if (stored.v !== 1 || stored.level !== 1 || stored.avatar !== 2 || JSON.stringify(stored).includes("Nick One")) throw new Error("checkpoint wrong: " + JSON.stringify(stored));
    await page.close();
    // A fresh window, before any input, shows the same checkpoint
    page = await A.ctx.newPage();
    await page.goto(ARENA);
    const again = await page.evaluate(() => globalThis.IUArenaTest.progress());
    if (again !== saved) throw new Error(`fresh window: ${again}, saved: ${saved}`);
    const label = p => p.locator("#game").getAttribute("aria-label");
    if (!(await label(page)).includes("Playing as Nick One") || await page.locator("input").isVisible()) throw new Error("IU nickname not shown: " + await label(page));
    await A.ctx.close();
    // "Another device": a brand-new browser, same account, and the player renamed their IU profile
    const A2 = await arenaContext(browser, "player-A", { nickname: "Nick Two" });
    const p2 = await A2.ctx.newPage();
    await p2.goto(ARENA);
    const other = await p2.evaluate(() => globalThis.IUArenaTest.progress());
    if (other !== saved) throw new Error(`other device: ${other}, saved: ${saved}`);
    await p2.waitForFunction(() => /Playing as Nick Two/.test(document.getElementById("game").getAttribute("aria-label")));
    await A2.ctx.close();
    return `saved "${saved}", same in a fresh window and on another device; renaming the IU profile keeps it`;
  }, 90000);

  await test("saves, simulated IUArena: account B only sees its own progress", async () => {
    const B = await arenaContext(browser, "player-B");
    const page = await B.ctx.newPage();
    await page.goto(ARENA);
    const p = await page.evaluate(() => globalThis.IUArenaTest.progress());
    await page.waitForFunction(() => document.getElementById("game").getAttribute("aria-label"));
    const name = await page.locator("#game").getAttribute("aria-label");
    if (p !== "level 1, best 0, avatar 0" || !name.includes("Playing as Player")) throw new Error(`B sees ${p}, name ${name}`);
    if (B.acc.store.size !== 0) throw new Error("B's storage isn't empty before B plays");
    await B.ctx.close();
    return `B: ${p}, no IU nickname, so it says "Player"`;
  });

  await test("saves, simulated IUArena: an old tab can't wipe out newer progress", async () => {
    const A = await arenaContext(browser, "player-A");
    const oldTab = await A.ctx.newPage();
    await oldTab.goto(ARENA);
    await oldTab.evaluate(() => globalThis.IUArenaTest.progress());
    await goPastName(oldTab, false, "Player A");
    // A newer tab gets further: finishes level 2
    const newTab = await A.ctx.newPage();
    await newTab.goto(ARENA);
    await newTab.evaluate(() => globalThis.IUArenaTest.progress());
    await goPastName(newTab, false, "Player A");
    await newTab.keyboard.press("2");
    await newTab.waitForFunction(() => state === "levelChoice");
    await newTab.keyboard.press("1");                          // Continue at level 2
    await newTab.keyboard.press("Space");
    if (await playLevelWithMouse(newTab) !== "levelDone") throw new Error("couldn't finish level 2");
    await newTab.evaluate(() => globalThis.IUArenaTest.save());
    // The old tab still thinks you're on level 2. It changes the avatar and saves.
    await oldTab.bringToFront();
    await oldTab.keyboard.press("ArrowLeft");
    await oldTab.evaluate(() => globalThis.IUArenaTest.save()).catch(() => {});
    await sleep(500);
    const stored = JSON.parse(A.acc.store.get("progress.v1"));
    if (stored.level !== 2) throw new Error("the old tab wiped out level progress: " + JSON.stringify(stored));
    // No double rewards: two tabs saving the same player still means one scoreboard entry
    // (a level only gets a time there if it was finished with no hits)
    const mine = stored.scores.levels.filter(e => e.name === "Player");
    if (mine.length > 1) throw new Error(`the player is on the scoreboard ${mine.length} times`);
    const timed = mine.length ? Object.keys(mine[0].times).map(Number) : [];
    if (timed.some(i => i > stored.level)) throw new Error(`a level that wasn't reached has a time: ${JSON.stringify(mine[0].times)}`);
    // And a reload doesn't add anything
    const again = await A.ctx.newPage();
    await again.goto(ARENA);
    await again.evaluate(() => globalThis.IUArenaTest.save());
    const after = JSON.parse(A.acc.store.get("progress.v1"));
    if (JSON.stringify(after.scores) !== JSON.stringify(stored.scores) || after.level !== stored.level) throw new Error("a reload changed the rewards: " + JSON.stringify(after));
    await A.ctx.close();
    return `level kept at ${stored.level + 1}, avatar from the old tab: ${stored.avatar}, one scoreboard entry, reload adds nothing`;
  }, 90000);

  // ---------- The trailer demo ----------
  await test("demo: registers within 5 s, valid schema", async () => {
    const R = await arenaContext(browser, "recorder", { recording: true });
    const page = await R.ctx.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    const t0 = Date.now();
    await page.goto(ARENA);
    await page.waitForFunction(() => globalThis.IUArenaDemo, null, { timeout: 5000 });
    const ms = Date.now() - t0;
    const d = await page.evaluate(() => ({ bpm: IUArenaDemo.bpm, music: IUArenaDemo.music, scenes: IUArenaDemo.scenes, draw: typeof IUArenaDemo.draw }));
    const EFFECTS = "engine pass boost switch ring jump hit finish skid lift block bridge blade".split(" ");
    const bad = [];
    if (!Number.isInteger(d.bpm) || d.bpm < 96 || d.bpm > 182) bad.push("bpm");
    if (typeof d.music !== "string" || !d.music) bad.push("music");
    if (d.draw !== "function") bad.push("draw");
    if (d.scenes.length < 5 || d.scenes.length > 32) bad.push("scene count");
    let act = 0;
    for (const s of d.scenes) {
      if (!/^[a-z0-9-]{1,28}$/.test(s.tag)) bad.push("tag " + s.tag);
      if (!Number.isInteger(s.act) || s.act < act || s.act > 3) bad.push("act order at " + s.tag);
      act = s.act;
      if (!Number.isInteger(s.beats) || s.beats < 1 || s.beats > 24) bad.push("beats " + s.tag);
      if (typeof s.action !== "string" || !s.action) bad.push("action " + s.tag);
      if (!Array.isArray(s.cues) || s.cues.length > 15) bad.push("cues " + s.tag);
      for (const [b, e] of s.cues) if (!Number.isInteger(b) || b < 0 || b >= s.beats || !EFFECTS.includes(e)) bad.push(`cue ${b},${e} in ${s.tag}`);
    }
    const acts = [...new Set(d.scenes.map(s => s.act))].join("");
    if (acts !== "0123") bad.push("acts " + acts);
    const beats = d.scenes.reduce((n, s) => n + s.beats, 0);
    const seconds = beats * 60 / d.bpm;
    if (seconds < 25 || seconds > 30) bad.push(`length ${seconds}s`);
    if (bad.length || errors.length) throw new Error([...bad, ...errors].join(", "));
    await R.ctx.close();
    return `${ms} ms, ${d.scenes.length} scenes, ${beats} beats at ${d.bpm} BPM = ${seconds} s`;
  });

  await test("demo: every frame 1280x720 and opaque, two runs the same, nothing saved", async () => {
    const runs = [];
    for (let run = 0; run < 2; run++) {
      const R = await arenaContext(browser, "recorder", { recording: true });
      const page = await R.ctx.newPage();
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      await page.goto(ARENA);
      await page.waitForFunction(() => globalThis.IUArenaDemo, null, { timeout: 5000 });
      const out = await page.evaluate(async () => {
        const D = globalThis.IUArenaDemo;
        const frameHashes = [], problems = [], stills = [];
        let cumulative = 0, startFrame = 0;
        for (let si = 0; si < D.scenes.length; si++) {
          cumulative += D.scenes[si].beats;
          const endFrame = Math.round(cumulative * 1800 / D.bpm);
          const frameCount = endFrame - startFrame;
          for (let fi = 0; fi < frameCount; fi++) {
            const c = await D.draw(si, fi, frameCount);
            if (!(c instanceof HTMLCanvasElement) || c.width !== 1280 || c.height !== 720) { problems.push(`scene ${si} frame ${fi}: not a 1280x720 canvas`); continue; }
            const px = c.getContext("2d").getImageData(0, 0, 1280, 720).data;
            let h = 2166136261;
            for (let i = 0; i < px.length; i += 4) {
              if (px[i + 3] !== 255) { problems.push(`scene ${si} frame ${fi}: not opaque`); break; }
              if (i % 64 === 0) h = Math.imul(h ^ px[i] ^ (px[i + 1] << 8) ^ (px[i + 2] << 16), 16777619) >>> 0;
            }
            frameHashes.push(h);
            if (fi === 0 || fi === frameCount - 1 || fi === Math.floor(frameCount / 2)) stills.push({ name: `${String(si).padStart(2, "0")}-${D.scenes[si].tag}-${fi}`, url: c.toDataURL("image/png") });
          }
          startFrame = endFrame;
        }
        return { frameHashes, problems, stills, state: document.documentElement.dataset.iuPlaying };
      });
      const local = await page.evaluate(() => Object.keys(localStorage).length);
      if (R.acc.writes || local) throw new Error(`the demo saved something (IU writes ${R.acc.writes}, browser keys ${local})`);
      if (out.problems.length || errors.length) throw new Error([...out.problems.slice(0, 5), ...errors].join(", "));
      if (run === 0) for (const s of out.stills) writeFileSync(join(RESULTS, "demo", s.name + ".png"), Buffer.from(s.url.split(",")[1], "base64"));
      runs.push(out.frameHashes);
      await R.ctx.close();
    }
    const [a, b] = runs;
    const diff = a.findIndex((h, i) => h !== b[i]);
    if (a.length !== b.length || diff >= 0) throw new Error(`runs differ at frame ${diff}`);
    return `${a.length} frames, both runs identical, stills in tests/results/demo`;
  }, 300000);

  await test("demo: off without the recording flag (the normal game starts, no demo object)", async () => {
    const A = await arenaContext(browser, "player-A");
    const page = await A.ctx.newPage();
    await page.goto(ARENA);
    await page.waitForFunction(() => document.querySelector("[data-iu-start]"));
    const s = await page.evaluate(() => ({ demo: typeof globalThis.IUArenaDemo, state, shown: getComputedStyle(document.querySelector("[data-iu-start]")).display }));
    if (s.demo !== "undefined" || s.state !== "name" || s.shown === "none") throw new Error(JSON.stringify(s));
    await A.ctx.close();
    return "opens on the code name page";
  });

} finally {
  await browser.close();
}

const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length} passed, ${failed.length} failed`);
writeFileSync(join(RESULTS, "summary.json"), JSON.stringify(results, null, 2));
process.exit(failed.length ? 1 : 0);
