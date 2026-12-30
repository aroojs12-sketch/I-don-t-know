# Notes for AI sessions working on this repo

A browser game, hosted on GitHub Pages from `main`:

- Foxfire is NOT here any more. It has its own repo (aroojs12-sketch/Foxfire, live at https://aroojs12-sketch.github.io/Foxfire/).
- `i-dont-know/` — I Don't Know: Random Chaos (2D canvas). **This one is also on IU Arena.**
- `index.html` at the root is the "Pick a game" page. `game.js` at the root is only a redirect for old cached pages.

The author usually wants to see a change before it's pushed: ask, then push to `main` when they say so.

## I Don't Know: one game, three copies — always rebuild

`i-dont-know/game.js` is the only place to change the game. Two copies are made from it:

- `arena/` — the IU Arena build (`index.html`, `style.css`, `game.js`). Arena loads `arena/index.html`.
- `I-Dont-Know-Game.html` — the play-without-internet copy.

**Release command** (after any change to `i-dont-know/game.js` or `i-dont-know/index.html`, before pushing):

```
cd tests
npm install                       # first time only
npx playwright install chromium   # first time only
npm test                          # rebuilds arena/ and I-Dont-Know-Game.html, then tests everything
```

A plain push without rebuilding leaves an **old** `arena/game.js` on Arena and an old offline copy.
Nothing on GitHub checks this. `npm test` rebuilds them for you; `node arena-tests.mjs` alone only reports
"arena/game.js is out of date". Commit the rebuilt `arena/` and `I-Dont-Know-Game.html`
together with the change. Never edit `arena/` by hand.

What the tests cover, and what they can't (real IU accounts, real Arena storage and its `saved` events
are simulated by a stand-in in `tests/arena-tests.mjs`): see the comment at the top of that file.

## IU Arena rules the game follows (guide: https://iuarena.org/students/studio/guide/v1/en.md)

- No network: no fetch, WebSocket, CDNs, iframes, workers, eval, redirects. `tools/build-arena.mjs` checks this.
- Saves: in Arena everything goes to `IUArena.storage` under the key `progress.v1` (see `getSaved` / `setSaved`
  in game.js). Only the fields a tab changed are written, merged with what's stored, so an old tab can't undo
  newer progress. Off Arena (GitHub Pages, offline) the game keeps using localStorage as before.
- `data-iu-start` is on the "Let's go!" button. `document.documentElement.dataset.iuPlaying` is "true"
  only while playing and not paused. `globalThis.IUArenaTest` has `state()`, `save()`, `progress()`.
- The trailer demo (`IUArenaDemo`) only exists when `globalThis.IUArenaRecording === true`.
  Its shots are in `DEMO_SCENES` and described in `IU-VIDEO.md`; keep the two in step.
  If you change the game's rules, rerun the tests and look at `tests/results/demo/*.png`.
- Use `rand()` instead of `Math.random()` and `nowMs()` instead of `performance.now()` in game code,
  so the demo stays the same every time.

Keep test results, videos and secrets out of Git (`.gitignore` covers `tests/results/` and video files).
