# I Don't Know: Random Chaos

A small browser game with two modes: survive as long as you can while the rules change every 10 seconds, or work your way through levels that each give you a different task.

### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/)

Opens in your browser. Nothing to download. Play with the keyboard, a mouse or a trackpad.

You are a blue square with a **?** on it. Dodge the red enemies, grab the yellow coins, and try to keep up when the game suddenly flips your controls, turns off the lights or makes you giant.

## Play without internet

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click **`I-Dont-Know-Game.html`**. It opens in your web browser.
3. Pick a mode: press **1** or **2**, or click one.

Nothing needs to be installed. You can also open `index.html`, but it needs `game.js` in the same folder.

## Modes

**1. Endless Chaos** is the original game. Survive as long as you can. Every 10 seconds a random chaos event changes the rules.

**2. Levels** has 8 levels. Each one gives you a task, and you move on when you finish it. You get 5 lives in every level. If you run out of lives or time, you can try that level again. The game remembers which level you reached, and the menu lets you restart from level 1.

| Level | Task | Twist |
| --- | --- | --- |
| 1. Coin Collector | Collect 5 coins | Fewer enemies, to warm up |
| 2. Hold On | Survive for 20 seconds | |
| 3. Group Hug | Hug 8 green friends | All enemies are friendly, 25 second time limit |
| 4. Lights Out | Collect 6 coins | It's dark, 45 second time limit |
| 5. Ice Rink | Collect 8 coins | Slippery ice, 50 second time limit |
| 6. Enemy Party | Survive for 25 seconds | Enemies appear three times as often |
| 7. Topsy Turvy | Collect 6 coins | The screen is upside down, 45 second time limit |
| 8. Total Chaos | Score 150 points | The rules change every 10 seconds |

## Controls

| Action | Keyboard | Mouse / trackpad |
| --- | --- | --- |
| Move | Arrow keys or W A S D | Move the pointer over the game. Your square sits right under it |
| Choose a mode | 1 or 2 (3 restarts levels from level 1) | Click a mode |
| Start / continue / try again | Space or Enter | Click the game |
| Back to the menu | Esc | |
| Sound on / off | M | |

Pressing a movement key switches back to keyboard control. When **Controls Flipped!** is on, the square goes to the opposite side of the screen from your pointer. On **Ice Floor!** it slides after the pointer instead of jumping to it.

## Rules

- You start with **5 lives**. Touching a red enemy costs one life, and you blink for a moment while you can't be hit again.
- Yellow coins are worth **10 points**. They disappear after a few seconds.
- You also get **1 point per second** you survive.
- Enemies get faster the longer you last.
- Your best Endless Chaos score and your level progress are saved in your browser.

## Chaos events

In Endless Chaos (and level 8), every 10 seconds one of these happens at random and lasts until the next one:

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

Open `game.js` in any text editor. At the top you'll find:

- **`SETTINGS`**: speed, lives, how often chaos happens, points and more.
- **`COLORS`**: the colors of everything on screen.
- **`SOUNDS`**: the volume and the beeps for starting, coins, getting hit, hugging a friend, chaos, finishing a level and game over. Each sound is a list of notes (pitch and length), so you can make up your own tunes.
- **`CHAOS_EVENTS`**: the list of chaos events. Copy a line to add your own.
- **`LEVELS`**: the list of levels. Each one has a name, the task text, a goal (coins, hugs, survive or points), an optional time limit, and a `setup` that changes the rules for that level. Copy one to add your own.

`I-Dont-Know-Game.html` is a copy of `index.html` and `game.js` combined into one file, so changes to `game.js` don't show up in it automatically.
