# I Don't Know: Random Chaos

A small browser game with two modes: survive as long as you can while the rules change every 10 seconds, or work your way through levels that each give you a different task.

### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/i-dont-know/)

Opens in your browser. Nothing to download. Play with the keyboard, a mouse or a trackpad.

You are a blue square with a **?** on it. Dodge the red enemies, grab the yellow coins, and try to keep up when the game suddenly flips your controls, turns off the lights or makes you giant.

## Play without internet

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click **`I-Dont-Know-Game.html`**. It opens in your web browser.
3. Type a code name, then pick a mode: press **1**, **2** or **3**, or click one.

Nothing needs to be installed. You can also open `i-dont-know/index.html`, but it needs `game.js` in the same folder.

## Languages

The game speaks **English, Русский, العربية and Español**. Click the **Language** button at the top left of the menu, or on the pause screen (or press **L** there). The words change right away and your game carries on.

**Auto** follows the language of IU Arena, or of your browser everywhere else. If you pick a language yourself, the game remembers it separately from your progress.

## Player World

**3. Player World** plays like Endless Chaos, but the world is a 3 × 3 grid of 9 rooms, each with its own name, color and walls. Walk into a glowing green **door** at the edge of the screen to go to the room next door. The name of that room is written beside the door, and a little map in the bottom right shows where you are. Each room starts without enemies or coins, and you get a moment of safety when you walk in.

**The chaos is the same for everyone.** It's worked out from the clock, so every player in Player World gets the same chaos event at the same moment, on any device.

**Seeing other players** is built in, but it needs the game to be online first (a free Firebase database). Until then the game says *"Other players: not online yet"*. Player World scores don't go on the scoreboard.

## Code names and the scoreboard

The game starts by asking for your **code name** (up to 12 letters). Make one up instead of using your real name. To switch players, click your name at the top right of the menu.

Press **4** or click **Scoreboard** on the menu to see the top 10 players. Each mode has its own board:

- **OG (Endless Chaos):** ranked by each player's best points.
- **Levels:** ranked by how many levels you finished without touching a red enemy or purple arrow. A touch counts even if your shield smashes it. If players are tied, the fastest total time wins.

Scores are saved in your browser, so each device has its own scoreboard. (On IU Arena they're saved to your IU account instead.)

## Avatars

On the menu, the **Pick your avatar** panel on the left lets you pick who you play as. There are two pages:

- **Land animals:** the original **?** square, cat, dog, frog, bunny, fox, panda, penguin, turtle and monkey.
- **Sea creatures:** fish, tropical fish, pufferfish, octopus, squid, crab, lobster, whale, dolphin and shark.

**The crab 🦀 has a special power:** press **Space** (or click / tap the game) to **SNAP** its claws. Every red enemy and purple arrow close to the crab gets knocked out, and you get 5 points for each. The claws need about a second to reload between snaps, and they never snap green friends.

Tap the arrow button under the avatars to slide in the other page. Click an avatar to pick it, or use the **←** and **→** arrow keys, which also move on to the next page. Your choice is saved and used in both modes. Every avatar is the same size, so the game plays the same whichever you pick.

## Modes

**1. Endless Chaos** is the original game. Survive as long as you can. Every 10 seconds a random chaos event changes the rules.

**2. Levels** has 30 levels in 6 worlds, and every level is harder than the last: faster enemies, more of them, tighter time limits and fewer lives. The final level is the exception: it's the hardest, so it gives you **10 lives**. Each level gives you a task, and you move on when you finish it. If you run out of lives or time, you can try that level again. The game remembers which level you reached. Next time you pick Levels, it asks whether you want to **Continue** from that level or **Start over** from level 1.

### Strength

The **Strength** meter under your hearts shows how strong you are, up to 10.

- **Coins add strength:** every coin you grab gives you +1.
- **3 strength or more = shield on.** A red enemy or purple arrow that hits you gets smashed. It costs 1 strength, but you keep your life.
- **Less than 3 strength = shield off.** A red enemy or purple arrow costs a life *and* 1 strength.
- **Lasers and spinners** always cost a life.
- A white line on the meter marks the 3-strength point, and the meter says **SHIELD ON** when you have it.
- **Completing levels makes you start stronger:** you start level 2 with 1 strength, and one more every 3 levels after that.
- Strength doesn't refill by itself. Grab coins to build it back up.

Levels mode has things you won't find in Endless Chaos:

- **Gems and portals:** grab every gem to open the green portal, then jump in.
- **Walls:** nobody can go through them. Enemies bounce off.
- **Hunters:** purple arrows that chase you, then give up after a while. **You can confuse them:** press **C** (or **Space**, unless you're the crab), or tap the **Confuse arrows** button at the bottom of the screen. The two arrows closest to you turn pink, wobble, get dizzy stars over their heads, and charge straight at *each other* instead of you. When they crash, **BONK!** Both are knocked out and you get 5 points. It recharges for 4 seconds, and you need at least 2 arrows on screen.
- **Lasers:** dashed lines that flash a warning, then switch on.
- **Spinners:** orange beams that turn around and never switch off.

| World | Levels | What's new |
| --- | --- | --- |
| 1. Coin Meadow | 1–5 | Gems, portals and the basics |
| 2. Block Factory | 6–10 | Walls |
| 3. Hunting Grounds | 11–15 | Hunters |
| 4. Laser Lab | 16–20 | Lasers and spinners |
| 5. Frozen Dark | 21–25 | Ice, darkness, upside down and flipped controls, mixed with everything before |
| 6. Chaos Core | 26–30 | Everything at once, and the rules change every 10 seconds |

## Controls

| Action | Keyboard | Mouse / trackpad |
| --- | --- | --- |
| Move | Arrow keys or W A S D | Move the pointer over the game. Your square sits right under it |
| Choose an avatar (on the menu) | ← or → | Click an avatar |
| Choose a mode | 1, 2 or 3 | Click a mode |
| Player World (on the menu) | 3 | Click **Player World** |
| See the scoreboard (on the menu) | 4 | Click **Scoreboard** |
| Continue or start over (Levels) | 1 or 2 | Click one |
| Start / continue / try again | Space or Enter | Click the game |
| Confuse 2 arrows (levels with arrows) | C, or Space if you're not the crab | Tap the **Confuse arrows** button |
| Snap claws (crab only) | Space | Click or tap the game |
| Pause / continue | P (Space or Enter also continue) | Click the pause button at the top, or **Continue** |
| Back to the menu | Esc | |
| Change the language (menu or pause) | L, then 1 to 5 | Click the **Language** button |
| Sound on / off | M | |

The game also pauses by itself if you switch to another tab or window. After you continue, your avatar waits until you move the mouse, so it doesn't jump to where you clicked.

Pressing a movement key switches back to keyboard control. When **Controls Flipped!** is on, the square goes to the opposite side of the screen from your pointer. On **Ice Floor!** it slides after the pointer instead of jumping to it.

## Rules

- You start with **5 lives**. Touching a red enemy costs one life, and you blink for a moment while you can't be hit again.
- Yellow coins are worth **10 points**. They disappear after a few seconds.
- You also get **1 point per second** you survive.
- Enemies get faster the longer you last.
- Your best Endless Chaos score and your level progress are saved in your browser.

## Chaos events

In Endless Chaos (and some levels in the Chaos Core world), every 10 seconds one of these happens at random and lasts until the next one:

| Event | What it does |
| --- | --- |
| Controls Flipped! | Your movement keys are reversed |
| Gravity Down! / Gravity Up! | You get pulled toward the bottom or top |
| Enemies Are Friends! | Enemies turn green and give 5 points when you touch them |
| Enemies Speed Up! | Enemies move much faster |
| Enemy Party! | Enemies appear four times as often |
| Tiny You! / Giant You! | Your square shrinks or grows |
| Ice Floor! | You slide around |
| Lights Out! | You can only see a small circle around you |
| Upside Down World! | The screen flips upside down |
| Coin Rain! | Coins appear much faster |
| Slow Motion! / Turbo Mode! | The game slows down or speeds up |

## Change the game

Open `i-dont-know/game.js` in any text editor. At the top you'll find:

- **`SETTINGS`**: speed, lives, how often chaos happens, points, strength (how much coins give, how much hits take, and how much you need for a shield), and more.
- **`COLORS`**: the colors of everything on screen.
- **`AVATAR_PAGES`**: the pages of avatars on the menu (land animals and sea creatures). Each page holds 10. Change the name and emoji on a line to swap an avatar, or add a whole new page.
- **`SOUNDS`**: the volume and the beeps for starting, coins, getting hit, hugging a friend, chaos, finishing a level and game over. Each sound is a list of notes (pitch and length), so you can make up your own tunes.
- **`CHAOS_EVENTS`**: the list of chaos events. Copy a line to add your own.
- **`WALLS`**, **`LASERS`** and **`SPINNERS`**: the shapes used by levels. Add your own layouts here.
- **`WORLDS`**: every world and its levels. Each level has a name, the task text, a goal (coins, gems, hugs, survive or points) and extras like a time limit, lives, enemy speed, hunters, walls, lasers and spinners. The comment above the list explains each one. Copy a level to add your own.

- **`TEXTS`**: every word in the game, in all 4 languages. English names, tasks and hints come from the lists above; their translations are found by the English words. If you rename or add something, add its line to `es`, `ru` and `ar` too. The tests tell you which ones are missing.

`I-Dont-Know-Game.html` is a copy of `i-dont-know/index.html` and `i-dont-know/game.js` combined into one file. It's rebuilt by the release command below.

## IU Arena

I Don't Know is also on IU Arena. It's the same game, built from the same `i-dont-know/game.js` into the `arena/` folder (Arena opens `arena/index.html`). On Arena your progress (level, best score, avatar, scoreboard) is saved to your IU account instead of the browser. Your IU nickname is shown, so there's no code name to type. The trailer plan is in [IU-VIDEO.md](IU-VIDEO.md).

**After changing the game, run this before pushing.** It rebuilds `arena/` and `I-Dont-Know-Game.html`, then tests both versions:

```
cd tests
npm install                       # first time only
npx playwright install chromium   # first time only
npm test
```

Then commit the rebuilt files along with your change. If you push without rebuilding, Arena keeps the old version.

## Looking for Foxfire?

Foxfire has its own project now: [play it](https://aroojs12-sketch.github.io/Foxfire/) or see [its repository](https://github.com/aroojs12-sketch/Foxfire). The start page links to it too.
