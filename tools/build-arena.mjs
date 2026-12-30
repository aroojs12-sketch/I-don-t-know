// Builds the IU Arena version of I Don't Know into arena/.
//
//   node tools/build-arena.mjs
//
// There is only ONE game: i-dont-know/game.js. GitHub Pages plays it from i-dont-know/
// (index.html loads it with a "?v=" tag so browsers never use an old copy). IU Arena can't
// load scripts that way, so arena/ gets a plain copy of the same game.js, the same page
// style as a style.css file, and a page that loads them the way Arena wants:
//   <link rel="stylesheet" href="style.css">  and  <script src="game.js"></script> at the end of body.
//
// Run this every time you change i-dont-know/game.js or i-dont-know/index.html, before you push.
// tests/arena-tests.mjs fails if arena/ is out of date, so a forgotten build gets caught.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "i-dont-know");
const OUT = join(ROOT, "arena");

const page = readFileSync(join(SRC, "index.html"), "utf8");
const game = readFileSync(join(SRC, "game.js"), "utf8");

// The page's style, as its own file
const style = page.match(/<style>([\s\S]*?)<\/style>/);
if (!style) throw new Error("i-dont-know/index.html has no <style> block");
const title = (page.match(/<title>([\s\S]*?)<\/title>/) || [, "I Don't Know"])[1];
// The game's titles for Arena's catalogue, in English, Russian and Arabic
const titles = [...page.matchAll(/<meta name="iu:title:[a-z]+" content="[^"]*">/g)].map(m => "  " + m[0]).join("\n");
const canvas = page.match(/<canvas[^>]*><\/canvas>/);
if (!canvas) throw new Error("i-dont-know/index.html has no <canvas>");

const arenaPage = `<!DOCTYPE html>
<html lang="en">
<head>
${titles}
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  ${canvas[0]}
  <script src="game.js"></script>
</body>
</html>
`;

const styleCss = style[1].replace(/^\n/, "").split("\n").map(l => l.replace(/^ {4}/, "")).join("\n").trimEnd() + "\n";

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "index.html"), arenaPage);
writeFileSync(join(OUT, "style.css"), styleCss);
writeFileSync(join(OUT, "game.js"), game);

// The play-without-internet copy (README: double-click I-Dont-Know-Game.html): the same page with
// game.js inside it, so it keeps up with the game too.
if (/<\/script/i.test(game)) throw new Error("game.js contains </script, can't put it inside a page");
const offline = page.replace(/<script>[\s\S]*<\/script>/, () => `<script>\n${game}</script>`);
if (offline === page) throw new Error("i-dont-know/index.html has no <script> block");
writeFileSync(join(ROOT, "I-Dont-Know-Game.html"), offline);

// ---------- Check the build against Arena's rules ----------
const problems = [];
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p); else files.push(p);
  }
})(OUT);
const total = files.reduce((sum, f) => sum + statSync(f).size, 0);
if (files.length > 96) problems.push(`${files.length} files (most allowed: 96)`);
if (total > 16 * 1024 * 1024) problems.push(`${total} bytes (most allowed: 16 MiB)`);
for (const f of files) {
  const name = relative(OUT, f).replace(/\\/g, "/");
  if (!/^[A-Za-z0-9._\/-]+$/.test(name)) problems.push(`not a simple ASCII file name: ${name}`);
  if (!/\.(html|css|js|png|jpe?g|webp|gif|avif|mp3|wav|ogg|woff2?)$/i.test(name)) problems.push(`file type Arena doesn't take: ${name}`);
  const text = readFileSync(f, "utf8");
  const banned = [
    [/\bfetch\s*\(/, "fetch"], [/\bWebSocket\b/, "WebSocket"], [/\bXMLHttpRequest\b/, "XMLHttpRequest"],
    [/\beval\s*\(/, "eval"], [/new\s+Function\s*\(/, "new Function"], [/\bnew\s+(Shared)?Worker\s*\(/, "a worker"],
    [/\bimport\s*\(|^\s*import\s/m, "import"], [/<iframe/i, "an iframe"], [/<form/i, "a form"],
    [/location\.(href\s*=|replace|assign)/, "a redirect"], [/https?:\/\//, "an outside web address"],
    [/<script[^>]*\b(async|defer|type="module")/i, "an async or module script"],
  ];
  for (const [re, what] of banned) if (re.test(text)) problems.push(`${name} uses ${what}`);
}
// Every src / href / url() must point at a file that's really there, with the exact same letters
for (const f of files.filter(f => /\.(html|css)$/.test(f))) {
  const text = readFileSync(f, "utf8");
  for (const m of text.matchAll(/(?:src|href)="([^"#]+)"|url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const ref = m[1] || m[2];
    if (/^data:/.test(ref)) continue;
    const want = relative(OUT, join(dirname(f), ref)).replace(/\\/g, "/");
    if (!files.some(x => relative(OUT, x).replace(/\\/g, "/") === want)) problems.push(`${relative(OUT, f)} links to missing ${ref}`);
  }
}
const arenaHtml = readFileSync(join(OUT, "index.html"), "utf8");
if (!/<script src="game\.js"><\/script>\s*<\/body>/.test(arenaHtml)) problems.push("index.html must end its body with <script src=\"game.js\"></script>");

for (const code of ["en", "ru", "ar"]) {
  const m = arenaHtml.match(new RegExp(`<meta name="iu:title:${code}" content="([^"]*)">`));
  if (!m || [...m[1]].length < 2 || [...m[1]].length > 54) problems.push(`index.html needs an iu:title:${code} of 2 to 54 characters`);
}

if (problems.length) {
  console.error("Arena build has problems:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`Built arena/: ${files.length} files, ${(total / 1024).toFixed(1)} KiB. Checks passed. Updated I-Dont-Know-Game.html.`);
