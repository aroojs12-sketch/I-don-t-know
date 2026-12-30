// Tests for the 4 languages of I Don't Know (English, Spanish, Russian, Arabic).
//
//   node language-tests.mjs      (npm test runs it too)
//
// Runs the real Arena build in Chromium at 1280x720 and 390x844. Screenshots go to
// tests/results/languages/ (ignored by Git): look through them after changing any words.
//
//   1. The dictionaries: the same keys, placeholders and plural forms in every language, with no
//      falling back to English, and nothing in them that the game never uses
//   2. Every screen, all 30 levels, every banner, room and avatar in every language: nothing
//      sticks out of the screen or its button, no words overlap, no English left over
//   3. IUArenaTest.setLanguage: en, es, ru, ar during play, no saves written
//   4. A real player's way through: language button, menu, a level to its result, game over,
//      then close and open again
//   5. Auto: Arena's language, the browser's language, and going back to Auto
//   6. A Russian keyboard still steers the game
//
// The IUArena here is a stand-in, not the real service. Nobody can test here whether a
// translation sounds natural: that needs people who speak the language.

import { chromium } from "playwright";
import { readFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.ROOT || join(HERE, "..");
const SHOTS = join(HERE, "results", "languages");
if (!process.env.ONLY) rmSync(SHOTS, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });
const ARENA = "http://game.test/arena/";
const CODES = ["en", "es", "ru", "ar"];
const SIZES = { "1280x720": { viewport: { width: 1280, height: 720 } },
                "390x844": { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } };
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let passed = 0, failed = 0;
async function test(name, fn, ms = 60000) {
  if (process.env.ONLY && !name.includes(process.env.ONLY)) return; // ONLY="every screen" runs just those
  let timer;
  try {
    const detail = await Promise.race([fn(), new Promise((_, no) => { timer = setTimeout(() => no(new Error(`timed out after ${ms / 1000}s`)), ms); })]);
    passed++; console.log(`PASS  ${name}${detail ? "  (" + detail + ")" : ""}`);
  } catch (e) { failed++; console.log(`FAIL  ${name}\n      ${String(e.stack || e).split("\n").slice(0, 45).join("\n      ")}`); }
  finally { clearTimeout(timer); }
}

// A new browser with the game open. arena: { language, playerName } makes a stand-in IUArena
// whose saves live in "store" (a Map), so the next browser can carry on with them.
async function open(browser, { size = "1280x720", arena = null, store = new Map(), locale = "en-US", spy = false } = {}) {
  const ctx = await browser.newContext({ ...SIZES[size], locale });
  const errors = [], writes = [];
  await ctx.route("**/*", route => {
    const url = new URL(route.request().url());
    let p = url.pathname; if (p.endsWith("/")) p += "index.html";
    if (url.hostname !== "game.test") { errors.push("external " + url.href); return route.abort(); }
    return route.fulfill({ body: readFileSync(join(ROOT, p)), contentType: TYPES[extname(p)] });
  });
  await ctx.exposeFunction("__store", (op, key, value) => {
    if (op === "get") return store.has(key) ? store.get(key) : null;
    writes.push(key); store.set(key, value);
  });
  if (arena) await ctx.addInitScript(a => {
    globalThis.IUArena = { gameId: "test", playerId: "p1", playerName: a.playerName, language: a.language, on() {},
      storage: { getItem: async k => window.__store("get", k), setItem: async (k, v) => window.__store("set", k, v) } };
  }, arena);
  // Watch what the game writes on its canvas: the words and the box they fill, in game pixels
  if (spy) await ctx.addInitScript(() => {
    globalThis.__seen = [];
    const real = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...rest) {
      if (globalThis.__watch && /[\p{L}\p{N}]/u.test(s) && this.globalAlpha > 0.05) {
        const m = this.measureText(s), t = this.getTransform(), at = (a, b) => [t.a * a + t.c * b + t.e, t.b * a + t.d * b + t.f];
        const [l, top] = at(x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent), [r, bottom] = at(x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent);
        globalThis.__seen.push({ s, l, r, top: Math.min(top, bottom), bottom: Math.max(top, bottom), size: parseFloat(/([\d.]+)px/.exec(this.font)[1]) });
      }
      return real.call(this, s, x, y, ...rest);
    };
  });
  const page = await ctx.newPage();
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(ARENA);
  await page.waitForFunction(() => document.getElementById("game").getAttribute("aria-label"));
  return { ctx, page, errors, writes, store, touch: size === "390x844",
    label: () => page.locator("#game").getAttribute("aria-label"),
    shot: name => page.screenshot({ path: join(SHOTS, `${size}-${name}.png`) }),
    async close() { await ctx.close(); if (errors.length) throw new Error(errors.join(" | ")); } };
}
// Click or tap the middle of a button, given in the game's own pixels
async function press(g, b) {
  const box = await g.page.locator("#game").boundingBox();
  const x = box.x + (b.x + b.w / 2) * box.width / 800, y = box.y + (b.y + b.h / 2) * box.height / 600;
  if (g.touch) await g.page.touchscreen.tap(x, y); else await g.page.mouse.click(x, y);
  await sleep(120);
}
const button = (g, expression) => g.page.evaluate(expression);
async function start(g) {
  const go = g.page.locator("[data-iu-start]");
  if (g.touch) await go.tap(); else await go.click();
  await g.page.waitForFunction(() => state === "menu");
}
async function pickLanguage(g, code) {
  await press(g, await button(g, () => languageButton()));
  await press(g, await g.page.evaluate(c => { const { x, y, w, h } = languageButtons().find(b => b.code === c); return { x, y, w, h }; }, code));
  await sleep(120);
}
const pageLanguage = g => g.page.evaluate(() => `${document.documentElement.lang} ${document.documentElement.dir}`);
const wanted = code => `${code} ${code === "ar" ? "rtl" : "ltr"}`;
function same(what, got, want) { if (got !== want) throw new Error(`${what}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); }

const browser = await chromium.launch();
const jobs = [];

jobs.push(() => test("dictionaries: same keys, placeholders and plurals, no fallback, nothing unused", async () => {
  const g = await open(browser);
  const d = await g.page.evaluate(() => {
    const need = [];
    const add = (kind, english, key = slug(english)) => need.push([`${kind}.${key}`, english]);
    CHAOS_EVENTS.forEach(e => add("chaos", e.name));
    WORLDS.forEach(w => { add("world", w.name); w.levels.forEach(l => { add("level", l.name); add("task", l.task); if (l.hint) add("hint", l.hint, slug(l.name)); }); });
    WORLD_ROOMS.flat().forEach(r => add("room", r.name));
    AVATAR_PAGES.forEach(p => { add("page", p.name); p.avatars.forEach(a => add("avatar", a.name)); });
    return { TEXTS, need, names: SUGGESTED_NAMES, max: MAX_NAME, plurals: Object.fromEntries(Object.keys(TEXTS).map(c => [c, new Intl.PluralRules(c).resolvedOptions().pluralCategories])) };
  });
  const problems = [], holes = s => (s.match(/\{\w+(:\w+)?\}/g) || []).sort().join();
  const base = Object.keys(d.TEXTS.en), lists = new Map(d.need);
  for (const code of CODES) {
    const T = d.TEXTS[code];
    for (const key of base) {
      if (T[key] === undefined) { problems.push(`${code} has no ${key}`); continue; }
      // (Spanish "many" is only for millions, and the game uses "other" there)
      if (key.startsWith("unit.")) { for (const c of d.plurals[code]) if (!T[key][c] && !(code === "es" && c === "many")) problems.push(`${code} ${key} has no "${c}" form`); }
      else if (holes(T[key]) !== holes(d.TEXTS.en[key])) problems.push(`${code} ${key}: ${holes(T[key])} but English has ${holes(d.TEXTS.en[key])}`);
    }
    if (code !== "en") for (const [key, english] of lists) {
      if (T[key] === undefined) { problems.push(`${code} has no ${key} ("${english}")`); continue; }
      const slots = (T[key].match(/\{(\d+)/g) || []).map(s => s.slice(1)).sort().join(), numbers = (english.match(/\d+/g) || []).map((_, i) => i).join();
      if (slots !== numbers) problems.push(`${code} ${key}: numbers {${slots}} but English has {${numbers}}`);
      for (const [, unit] of T[key].matchAll(/:(\w+)\}/g)) if (!T["unit." + unit]) problems.push(`${code} ${key}: no unit.${unit}`);
    }
    for (const key of Object.keys(T)) {
      if (!base.includes(key) && !lists.has(key)) problems.push(`${code} ${key} isn't used by anything`);
      if (code === "ru" && typeof T[key] === "string" && key !== "scores.og" && !/[а-яё]/i.test(T[key])) problems.push(`ru ${key} isn't Russian`);
      if (code === "ar" && typeof T[key] === "string" && key !== "scores.og" && !/[\u0600-\u06ff]/.test(T[key])) problems.push(`ar ${key} isn't Arabic`);
    }
    for (const n of d.names[code]) if ([...n].length > d.max) problems.push(`${code} suggested name too long: ${n}`);
  }
  // Every key must be asked for somewhere in the code
  const code = readFileSync(join(ROOT, "arena/game.js"), "utf8").replace(/const TEXTS = \{[\s\S]*?\n\};\n/, "");
  for (const key of base) if (!key.startsWith("unit.") && key !== "chaos.normal_for_now" && !/^scores\.(og|levels)_note/.test(key) && !code.includes(`"${key}"`)) problems.push(`the game never uses ${key}`);
  await g.close();
  if (problems.length) throw new Error(problems.join("\n"));
  return `${base.length} texts and ${lists.size} names, tasks and hints in each of ${CODES.length} languages`;
}));

// Jump straight to every screen (the play-through below reaches the main ones the real way) and
// measure all the words on it
for (const arenaMode of [false, true]) jobs.push(() => test(`every screen fits in every language${arenaMode ? ", in Arena" : ""}`, async () => {
  const g = await open(browser, { spy: true, arena: arenaMode ? { language: "en", playerName: "Моя Panda 77" } : null });
  const out = await g.page.evaluate(async codes => {
    const problems = [], small = {}; let screens = 0;
    const englishWords = new Set();
    function check(where) {
      __seen = []; __watch = true; draw(); __watch = false; screens++;
      const words = __seen;
      if (lang === "en") words.forEach(w => englishWords.add(w.s));
      for (const w of words) {
        const say_ = `${lang} ${where}: "${w.s}"`;
        if (w.l < 1 || w.r > 799 || w.top < 0 || w.bottom > 600) problems.push(`${say_} sticks out of the screen (${Math.round(w.l)} to ${Math.round(w.r)}, ${Math.round(w.top)} to ${Math.round(w.bottom)})`);
        if (lang !== "en" && /[A-Za-z]{2}/.test(w.s) && englishWords.has(w.s) && !/^(OG$|Pat$|Panda$|PORTAL$|W+\d*$)|English|Español|Моя Panda/.test(w.s)) problems.push(`${say_} is still English`);
        if (w.size < 10) problems.push(`${say_} is tiny: ${w.size.toFixed(1)}px`);
        if (!small[lang] || w.size < small[lang][0]) small[lang] = [Math.round(w.size * 10) / 10, w.s];
      }
      // The portal's words follow the portal around, so they may cross others for a moment
      const fixed = words.filter(w => ![capitals(say("hud.portal")), say("hud.portal_locked"), "?"].includes(w.s));
      for (let i = 0; i < fixed.length; i++) for (let j = i + 1; j < fixed.length; j++) {
        const a = fixed[i], b = fixed[j];
        const x = Math.min(a.r, b.r) - Math.max(a.l, b.l), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (x > 1 && y > 2) problems.push(`${lang} ${where}: "${a.s}" and "${b.s}" overlap by ${Math.round(x)}x${Math.round(y)}`);
      }
      // Words inside a button must stay inside it
      const spots = [languageButton(), ...(langOpen ? [...languageButtons(), languageBackButton()] : []),
        ...(!langOpen && state === "menu" ? [...menuButtons(), ...(arenaNames ? [] : [changeNameButton()]), avatarPageButton()] : []),
        ...(state === "levelChoice" ? levelChoiceButtons() : []), ...(state === "scores" ? [...scoreTabs(), scoreBackButton()] : []),
        ...(onEndScreen() ? [endScoresButton()] : []), ...(state === "play" && paused && !langOpen ? [continueButton()] : []),
        ...(state === "play" && !paused && confuseAvailable() ? [confuseButton()] : [])].filter(Boolean);
      for (const w of words) for (const b of spots) {
        const mx = (w.l + w.r) / 2, my = (w.top + w.bottom) / 2;
        if (mx > b.x && mx < b.x + b.w && my > b.y && my < b.y + b.h && (w.l < b.x || w.r > b.x + b.w)) problems.push(`${lang} ${where}: "${w.s}" is wider than its button`);
      }
      const heard = canvas.getAttribute("aria-label");
      for (const w of words) if (/\p{L}/u.test(w.s) && !heard.includes(w.s.replace(/[\u2066-\u2069]/g, "").replace(/\s+/g, " "))) problems.push(`${lang} ${where}: aria-label misses "${w.s}"`);
      if (new Set(heard.match(/\p{L}+/gu)).size < 2) problems.push(`${lang} ${where}: aria-label has fewer than 2 words`);
    }
    // Stop the game's own loop from moving anything while we look
    window.requestAnimationFrame = () => 0; muted = true;
    await new Promise(r => setTimeout(r, 60));
    for (const code of codes) {
      chooseLanguage(code, false);
      best = 12345; savedLevel = 28; if (!arenaNames) playerName = "WWWWWWWWWWWW";
      state = "name"; nameMissing = false; check("name page"); if (!arenaNames) { nameMissing = true; check("name page, empty"); nameMissing = false; }
      langOpen = true; check("language page"); langOpen = false;
      for (let i = 0; i < AVATARS.length; i++) { avatarIndex = i; avatarPage = Math.floor(i / 10); avatarSlide = null; state = "menu"; check("menu, " + AVATARS[i].name); }
      savedLevel = 0; check("menu, new player"); muted = false; check("menu, sound on"); muted = true;
      scores = { og: Array.from({ length: 10 }, (_, i) => ({ name: "WWWWWWWWWWW" + i, points: 1e6 + i })), levels: Array.from({ length: 10 }, (_, i) => ({ name: "WWWWWWWWWWW" + i, times: { 1: 1000 + i, 2: 9 } })) };
      state = "scores"; scoreTab = "og"; check("scoreboard OG"); scoreTab = "levels"; check("scoreboard levels");
      for (let i = 0; i < LEVELS.length; i++) {
        savedLevel = i; state = "levelChoice"; check("level choice " + (i + 1));
        mode = "levels"; levelIndex = i; resetRound(); mods = baseMods(); currentEvent = { name: level().name, isLevel: true };
        state = "levelIntro"; check("level intro " + (i + 1));
        for (const crab of [0, AVATAR_CRAB]) {
          avatarIndex = crab;
          state = "play"; paused = false; invincible = 0; bannerTimer = 0; confuseReadyIn = 0; confuseMsg.t = 0; snapReadyIn = 0; check("playing level " + (i + 1));
          strength = 10; confuseReadyIn = 1; confuseMsg = { key: "hud.need_arrows", t: 1 }; snapReadyIn = 1; check("playing level, busy, " + (i + 1));
        }
        gems = []; score = 149; showBanner(() => levelTask(level())); bannerTimer = 1.5; snapReadyIn = 0; confuseMsg.t = 0; check("level banner " + (i + 1));
        if (i < 29) { state = "levelDone"; enemyHits = 0; levelTime = 1000; check("level done " + (i + 1)); }
        for (const why of ["fail.time", "fail.lives"]) { state = "levelFailed"; failReason = why; check(why + " " + (i + 1)); }
      }
      state = "won"; check("won");
      state = "play"; paused = true; check("paused level"); langOpen = true; check("language page, paused"); langOpen = false; paused = false;
      levelIndex = 25;
      const chaos = [{ name: "Normal... for now" }, ...CHAOS_EVENTS];
      for (const e of chaos) { currentEvent = e; mods = normalMods(); bannerTimer = 0; state = "play"; mode = "levels"; check("chaos level, " + e.name); }
      resetRound(); avatarIndex = AVATAR_CRAB;
      for (const e of chaos) for (const m of ["endless", "world"]) {
        mode = m; currentEvent = e; mods = normalMods(); score = 12345; showBanner(() => chaosName(e)); bannerTimer = 1.5; check(m + ", " + e.name);
      }
      bannerTimer = 0;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { room = { col: c, row: r }; showBanner(() => roomName(worldRoom())); bannerTimer = 1.5; check("room " + worldRoom().name); }
      for (const n of [1, 2, 3, 11]) { otherPlayers = Array.from({ length: n }, () => ({ name: "Pat", avatar: 1, x: 300, y: 300, col: room.col, row: room.row })); bannerTimer = 0; mods = normalMods();
        check(`${n} other players`); otherPlayers = []; }
      paused = true; check("paused"); paused = false;
      state = "over"; score = 12345; check("game over");
    }
    return { problems: [...new Set(problems)], small, screens };
  }, CODES);
  await g.close();
  // Other players all standing on one spot (only in this test) do overlap
  const problems = out.problems.filter(p => !/"Pat" and "Pat"/.test(p));
  if (problems.length) throw new Error(`${problems.length} problems\n` + problems.slice(0, Number(process.env.MOST) || 40).join("\n"));
  return `${out.screens} screens; smallest words: ${Object.entries(out.small).map(([c, [px, s]]) => `${c} ${px}px "${s}"`).join(", ")}`;
}, 180000));

for (const size of Object.keys(SIZES)) jobs.push(() => test(`setLanguage during play, no saves written, ${size}`, async () => {
  const g = await open(browser, { size, arena: { language: "en", playerName: "Robin" } });
  await start(g);
  await g.page.evaluate(() => IUArenaTest.progress());
  await sleep(400);
  const before = g.writes.length, seen = [];
  async function round(where) {
    for (const code of CODES) {
      const r = await g.page.evaluate(async c => {
        await IUArenaTest.setLanguage(c);
        const marked = [...document.querySelectorAll("[data-iu-i18n]")].filter(e => e.checkVisibility());
        return { langs: `${document.documentElement.lang} ${document.documentElement.dir}`, label: marked.map(e => e.getAttribute("aria-label") || e.textContent).join("; "), state, paused, langOpen, playing: document.documentElement.dataset.iuPlaying };
      }, code);
      same(`${where} ${code}`, r.langs, wanted(code));
      if (seen.some(s => s.where === where && s.label === r.label)) throw new Error(`${where} ${code}: the words didn't change`);
      if (!(r.state === "menu" || (r.state === "play" && r.paused)) || r.langOpen || r.playing !== "false") throw new Error(`${where} ${code}: ${JSON.stringify(r)}`);
      seen.push({ where, label: r.label });
      await g.shot(`${where}-${code}`);
    }
  }
  await round("menu");
  await press(g, { x: 390, y: 220, w: 20, h: 20 }); // Endless Chaos
  await g.page.waitForFunction(() => state === "play");
  await sleep(700);
  const lives = await g.page.evaluate(() => `${lives} ${mode}`), score = await g.page.evaluate(() => score);
  await round("paused");
  same("lives and mode after switching", await g.page.evaluate(() => `${lives} ${mode}`), lives);
  if (await g.page.evaluate(() => score) < score) throw new Error("the game started over");
  await press(g, await button(g, () => continueButton())); // carry on with the same game
  same("carries on", await g.page.evaluate(() => `${state} ${paused}`), "play false");
  same("saves written by switching", g.writes.slice(before).join(), "");
  await g.close();
  return "menu and pause, en es ru ar, the same game carries on";
}));

for (const size of Object.keys(SIZES)) for (const code of CODES) jobs.push(() => test(`play it through in ${code}, ${size}`, async () => {
  const store = new Map();
  let g = await open(browser, { size, store, arena: { language: code === "ru" ? "ar" : "ru", playerName: "Robin" } });
  await start(g);
  await pickLanguage(g, code);
  same("menu", await pageLanguage(g), wanted(code));
  const has = async key => { const words = await g.page.evaluate(k => capitals(say(k)), key); await g.page.waitForFunction(w => capitals(document.getElementById("game").getAttribute("aria-label")).includes(w), words); };
  await has("menu.endless");
  await g.shot(`play-${code}-1-menu`);
  await press(g, { x: 390, y: 420, w: 20, h: 20 }); await has("scores.title"); await g.shot(`play-${code}-2-scoreboard`);
  await press(g, await button(g, () => scoreBackButton()));
  await press(g, await button(g, () => languageButton())); await has("lang.title"); await g.shot(`play-${code}-3-languages`);
  await press(g, await button(g, () => languageBackButton()));
  await press(g, { x: 390, y: 290, w: 20, h: 20 }); // Levels
  await g.page.waitForFunction(() => state === "levelIntro"); await has("intro.start"); await g.shot(`play-${code}-4-intro`);
  await press(g, { x: 390, y: 290, w: 20, h: 20 });
  await sleep(300); await has("hud.strength"); await g.shot(`play-${code}-5-playing`);
  await press(g, await button(g, () => pauseButton())); await has("pause.title"); await g.shot(`play-${code}-6-paused`);
  await press(g, await button(g, () => continueButton()));
  // Grab the gems and jump into the portal, steering with the arrow keys
  const held = new Set(), hold = async want => {
    for (const k of [...held]) if (!want.includes(k)) { held.delete(k); await g.page.keyboard.up(k); }
    for (const k of want) if (!held.has(k)) { held.add(k); await g.page.keyboard.down(k); }
  };
  const end = Date.now() + 45000;
  while (Date.now() < end) {
    const s = await g.page.evaluate(() => { const goals = gems.length ? gems : exit ? [exit] : []; const d = p => Math.hypot(p.x - player.x, p.y - player.y); const t = goals.slice().sort((a, b) => d(a) - d(b))[0]; return { state, dx: t ? t.x - player.x : 0, dy: t ? t.y - player.y : 0 }; });
    if (s.state !== "play") break;
    await hold([...(Math.abs(s.dx) > 14 ? [s.dx > 0 ? "ArrowRight" : "ArrowLeft"] : []), ...(Math.abs(s.dy) > 14 ? [s.dy > 0 ? "ArrowDown" : "ArrowUp"] : [])]);
    await sleep(15);
  }
  await hold([]);
  same("level 1", await g.page.evaluate(() => state), "levelDone");
  await has("done.title"); await sleep(1500); await g.shot(`play-${code}-7-level-done`);
  await g.page.keyboard.press("Escape");
  await press(g, { x: 390, y: 220, w: 20, h: 20 }); // Endless Chaos: stand still until it's over
  if (!g.touch) { const b = await g.page.locator("#game").boundingBox(); await g.page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); }
  await sleep(300); await g.shot(`play-${code}-8-endless`);
  await g.page.waitForFunction(() => state === "over", null, { timeout: 100000, polling: 200 });
  await has("over.title"); await g.shot(`play-${code}-9-game-over`);
  const progress = await g.page.evaluate(() => IUArenaTest.save());
  await sleep(300);
  same("the language is saved on its own", store.get("settings.v1"), JSON.stringify({ v: 1, language: code }));
  if (/language|Robin/.test(store.get("progress.v1"))) throw new Error("progress has the language or nickname in it");
  await g.close();
  // Close it, open it again: the same language and the same progress, before touching anything
  g = await open(browser, { size, store, arena: { language: code === "ru" ? "ar" : "ru", playerName: "Robin" } });
  await g.page.waitForFunction(c => document.documentElement.lang === c, code);
  same("progress after opening again", await g.page.evaluate(() => IUArenaTest.progress()), progress);
  await g.shot(`play-${code}-0-opened-again`);
  await g.close();
  return "menu, scoreboard, level 1 won, game over, opened again";
}, 200000));

jobs.push(() => test("Auto: Arena's language, the browser's, and back to Auto", async () => {
  const seen = [];
  for (const [language, code] of [["en", "en"], ["ru", "ru"], ["ar", "ar"], ["es-MX", "es"], ["fr", "en"]]) {
    const g = await open(browser, { arena: { language } });
    same(`Arena ${language}`, await pageLanguage(g), wanted(code)); await g.close(); seen.push(`Arena ${language}=${code}`);
  }
  for (const [locale, code] of [["es-MX", "es"], ["ru-RU", "ru"], ["ar-EG", "ar"], ["en-GB", "en"], ["de-DE", "en"]]) {
    const g = await open(browser, { locale });
    same(`browser ${locale}`, await pageLanguage(g), wanted(code)); seen.push(`${locale}=${code}`);
    if (code === "es") {
      await start(g); await pickLanguage(g, "ru");
      same("picked", await pageLanguage(g), wanted("ru"));
      await g.page.reload(); await g.page.waitForFunction(() => document.getElementById("game").getAttribute("aria-label"));
      same("after a reload", await pageLanguage(g), wanted("ru"));
      await pickLanguage(g, "auto");
      same("Auto again", await pageLanguage(g), wanted("es"));
      same("nothing left saved", await g.page.evaluate(() => localStorage.getItem("idk-language")), null);
    }
    await g.close();
  }
  const store = new Map([["settings.v1", '{"v":1,"language":"klingon"}']]);
  const g = await open(browser, { store, arena: { language: "ar" } });
  await sleep(300); same("a broken saved language", await pageLanguage(g), wanted("ar"));
  await pickLanguage(g, "es"); await pickLanguage(g, "auto"); await sleep(200);
  same("Auto clears the choice in Arena", store.get("settings.v1"), '{"v":1}');
  await g.close();
  return seen.join(", ");
}, 90000));

jobs.push(() => test("controls: a Russian keyboard, and Arabic doesn't mirror anything", async () => {
  const g = await open(browser, { arena: { language: "ar" } });
  await start(g);
  const key = (type, key, code) => g.page.evaluate(([t, k, c]) => { window.dispatchEvent(new KeyboardEvent(t, { key: k, code: c, bubbles: true })); }, [type, key, code]);
  await key("keydown", "١", "Digit1"); await key("keyup", "١", "Digit1");
  same("Arabic 1 key starts Endless Chaos", await g.page.evaluate(() => `${state} ${mode}`), "play endless");
  const x0 = await g.page.evaluate(() => player.x);
  await key("keydown", "в", "KeyD"); await sleep(250); await key("keyup", "в", "KeyD"); // D on a Russian keyboard
  const x1 = await g.page.evaluate(() => player.x);
  if (!(x1 > x0 + 20)) throw new Error(`D moved from ${x0} to ${x1}`);
  await g.page.keyboard.down("ArrowLeft"); await sleep(250); await g.page.keyboard.up("ArrowLeft");
  if (!(await g.page.evaluate(() => player.x) < x1 - 20)) throw new Error("the left arrow doesn't go left in Arabic");
  await key("keydown", "з", "KeyP");
  same("P pauses on a Russian keyboard", await g.page.evaluate(() => paused), true);
  await g.close();
  return "D, P, 1 and the arrows";
}));

// Three at a time. They don't touch each other, but more would slow the game down on a laptop
await Promise.all(Array.from({ length: 3 }, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
