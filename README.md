# Foxfire and I Don't Know

Two browser games in one place. Your link opens a page where you pick which one to play.

### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/)

| Game | What it is | Play it directly | Play without internet |
| --- | --- | --- | --- |
| **Foxfire** | A 3D walk through the halls of Foxfire: coins, missions and 6 levels | [foxfire/](https://aroojs12-sketch.github.io/I-don-t-know/foxfire/) | `Foxfire.html` |
| **I Don't Know: Random Chaos** | Dodge enemies while the rules keep changing: Endless Chaos, 30 levels, Player World and a scoreboard | [i-dont-know/](https://aroojs12-sketch.github.io/I-don-t-know/i-dont-know/) | `I-Dont-Know-Game.html` |

To play without internet, download this repository (green **Code** button → **Download ZIP**), unzip it, and double-click the game's file.

## Foxfire

A 3D game where you walk the halls of Foxfire, seeing everything through your own eyes. Collect the coins floating in the halls for points, finish each level's mission, then take the stairs to the next level. After the six school levels you head outside to the Elite towers and the glass pyramid, where the principal's office is waiting at the very top...

#### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/foxfire/)

Opens in your browser, on a computer, tablet or phone. Nothing to download.

*A fan game. Foxfire and its levels come from the Keeper of the Lost Cities books by Shannon Messenger.*

### The levels

Each level has its own colors and its own mission. The way on stays **locked** until you finish the mission.

| Level | Colors | Mission |
| --- | --- | --- |
| 1. Gremlin | Black / Onyx | Find the 5 leaping crystals (green, red, orange, purple and pink) |
| 2. Halcyon | Blue / Sapphire | Collect 20 coins |
| 3. Mastodon | Orange / Amber | Find the 4 amber keys |
| 4. Dragon | Green / Emerald | Find the 6 dragon eggs |
| 5. Saber-Toothed Tiger | Red / Ruby | Find the 5 ruby stars and collect 15 coins |
| 6. Yeti | White / Diamond | Find the 5 leaping crystals and collect 25 coins, then go outside |
| Outside | A sunny day | Walk to the Gold Tower |
| **Elite 7. Flareadon** (Gold Tower) | Gold | Find the 6 golden flames and collect 30 coins, past the laser traps |
| **Elite 8. Unicorn** (Silver Tower) | Silver | Find the 6 silver horseshoes and collect 35 coins, past even more lasers |
| Outside | | Walk to the Glass Pyramid |
| The Glass Pyramid, floors 1–3 | Glass & gold | Find the stairs up, past lasers and holes |
| The Principal's Office | Very fancy | Drop the stinkbomb on the desk, then get outside! |

The school halls get bigger the deeper you go. Getting outside from the principal's office completes **all levels**.

### Outside, the Elite towers and the glass pyramid

- **Outside:** a sunny courtyard with grass, hedges, trees, benches, lamp posts and a fountain. To the north, the **Gold and Silver Towers** twist around each other. To the east stands the **giant glass pyramid**. Its door stays locked until you've beaten the Elite levels.
- **The Elite levels** are hard: big golden and silver mazes with **laser traps**. Each tower also has 2 classrooms and a cozy **Common Room** with a crackling fireplace, bookshelves, sofas, beanbags and a coffee table. A laser flashes before it switches on. If it zaps you, you go back to the start of that level.
- **The glass pyramid** is brightly lit, with glass walls you can look outside through. Each floor is smaller than the one below, like a real pyramid. Watch out for **lasers**, and for **holes** in the floor (yellow rings): fall in one and you drop all the way down to **floor 1**!
- **The principal's office** at the top is very fancy: a huge desk with papers and a golden lamp, sofas, plants, bookshelves, paintings, chandeliers and a trophy. Walk up to the desk and press **Space** (or tap **DROP**) to drop the stinkbomb. Then get to the **way outside**!

### Stairs you walk down

The stairs are at the end of a hallway, with railings and a sign. Step onto them and you're in a **dark stairwell** lit by lamps, with a handrail along the wall. **You walk down it yourself** (about 7½ seconds of steps; up, in the towers and the pyramid), looking down at the steps as you go. At the bottom there's a **hallway** (about 5 seconds), and at the end a **door** with the next level's name glowing above it. It slides open with light shining through, and you walk through into the next level. Locked stairs have a red rope across them and you can't step on until you finish the mission. (Change how long the stairs and hallway are in `STAIRWELL` in game.js.)

**The way outside** (from the Yeti level, the Silver Tower and the principal's office) is a hallway you walk along for about 5 seconds, with **gold double doors** at the end and OUTSIDE glowing above them. They slide apart from the middle, daylight shines through, and you walk out.

### Classrooms, the cafeteria, the library and lockers

- **The Cafeteria:** on the Gremlin level, with a long lunch counter full of food and a menu board, long lunch tables with benches and trays of food, and trash cans.

- **Classrooms:** every level has 2 or 3, with wooden **doors** that slide open by themselves when you walk up (and close again after). Each has a chalkboard, rows of desks, a teacher's desk and something for its subject: a bubbling cauldron in **Alchemy**, a turning globe in **Elvin History**, a glowing model of the stars in **Universe Studies**, a tank with fish, seaweed and bubbles in **Multispeciesial Studies**, piles of books in **Linguistics** and a floating crystal in **Metaphysics**. The room's name pops up when you walk in.
- **The Library:** on the Yeti level, a big room lined with bookshelves, with rows of shelves to walk between, reading tables and lamps.
- **Lockers:** along the hall walls, in each level's colors. Walk up to one and press **Space** (or tap **OPEN**). Every locker is full of books, and you might find coins tucked between them (they count for coin missions), bonus points, or something silly.
- **Details:** lamps hanging from the ceiling, banners in the level's colors, and plants at the ends of halls. You can't walk through furniture.

On the map, classrooms glow a little, bookshelves are brown and chalkboards are green.

### Points

| What | Points |
| --- | --- |
| A coin | 10 |
| A mission item (crystal, key, egg, star, flame or horseshoe) | 50 |
| Finishing a mission | 200 |

Your best score is saved in your browser.

### Continue and restart

The game saves how far you got. Next time, the title screen shows **Continue** (pick up at the level you reached, with the points you had) and **Start over** (back to level 1). Press **Space** to continue or **N** to start over.

When you pause, you can **Continue** playing or **Restart level** to try the level you're on again from its start.

### Music and sounds

Soft music plays in the background, and every level has its own tune: mysterious on Gremlin, calm on Halcyon, warm on Mastodon, adventurous on Dragon, bold and fast on Saber-Toothed Tiger, and slow and snowy on Yeti. You'll also hear footsteps as you walk, a bell for each coin, a sparkle for mission items, a fanfare when a mission is done, and a whoosh down the stairs.

The music starts when you first click, tap or press a key (browsers don't allow sound before that). It gets quieter while you're paused. Press **M** to turn all sound on or off.

### The map

The map in the top right corner shows the halls from above:

- **Red arrow:** you, pointing the way you're facing
- **Colored dots:** the mission items still to find
- **Yellow dots:** coins
- **Squares:** the stairs and doors to the next level (grey while locked, white once they're open)
- **Black dots with yellow rings:** holes. **Red dots:** lasers (bright red while they're on)

### Controls

| Action | Keyboard | Mouse | Phone or tablet |
| --- | --- | --- | --- |
| Walk forward / back | W / S or ↑ / ↓ | Hold the ▲ ▼ buttons | Hold the ▲ ▼ buttons |
| Turn | ← / → (or Q / E) | Drag, or hold ◀ ▶ | Drag your finger, or hold ◀ ▶ |
| Step sideways | A / D | | |
| Open a locker | Space | Click **OPEN** | Tap **OPEN** |
| Drop the stinkbomb (at the principal's desk) | Space | Click **DROP** | Tap **DROP** |
| Pause | P | Pause button at the top | Pause button at the top |
| Restart the level (while paused) | R | Click **Restart level** | Tap **Restart level** |
| Sound on / off | M | | |
| Full screen on / off | F | Full screen button (next to pause) | Full screen button (not on iPhone) |
| Back to the title screen | Esc | | |

The game pauses by itself if you switch to another tab or window.

### Play without internet

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click **`Foxfire.html`**. It opens in your web browser.

Nothing needs to be installed.

### Change the game

Open `foxfire/game.js` in any text editor. At the top you'll find:

- **`SETTINGS`**: walking speed, turning speed, how far you can see, how many points things are worth, and how long the lasers stay on and off.
- **`LEVELS`**: every level's name, colors and mission, plus how many lasers and holes the Elite levels and pyramid floors have.
- **`CLASSROOMS`**, **`SCHOOL`** and **`LOCKER_SURPRISES`**: the classroom subjects, how many classrooms each level has, which level has the library, how many lockers there are, and the funny things you find in lockers.
- **`SOUNDS`**: the sounds for footsteps, coins, mission items, finishing a mission, locked stairs and going down the stairs.
- **`MUSIC`**: the music volume, and each level's tune (its speed and the chords it plays).

`Foxfire.html` is a copy of `foxfire/index.html` and `foxfire/game.js` combined into one file, so changes to `foxfire/game.js` don't show up in it automatically.

## I Don't Know: Random Chaos

A small browser game with two modes: survive as long as you can while the rules change every 10 seconds, or work your way through levels that each give you a different task.

#### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/i-dont-know/)

Opens in your browser. Nothing to download. Play with the keyboard, a mouse or a trackpad.

You are a blue square with a **?** on it. Dodge the red enemies, grab the yellow coins, and try to keep up when the game suddenly flips your controls, turns off the lights or makes you giant.

### Play without internet

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click **`I-Dont-Know-Game.html`**. It opens in your web browser.
3. Type a code name, then pick a mode: press **1**, **2** or **3**, or click one.

Nothing needs to be installed. You can also open `i-dont-know/index.html`, but it needs `game.js` in the same folder.

### Player World

**3. Player World** plays like Endless Chaos, but the world is a 3 × 3 grid of 9 rooms, each with its own name, color and walls. Walk into a glowing green **door** at the edge of the screen to go to the room next door. The name of that room is written beside the door, and a little map in the bottom right shows where you are. Each room starts without enemies or coins, and you get a moment of safety when you walk in.

**The chaos is the same for everyone.** It's worked out from the clock, so every player in Player World gets the same chaos event at the same moment, on any device.

**Seeing other players** is built in, but it needs the game to be online first (a free Firebase database). Until then the game says *"Other players: not online yet"*. Player World scores don't go on the scoreboard.

### Code names and the scoreboard

The game starts by asking for your **code name** (up to 12 letters). Make one up instead of using your real name. To switch players, click your name at the top right of the menu.

Press **4** or click **Scoreboard** on the menu to see the top 10 players. Each mode has its own board:

- **OG (Endless Chaos):** ranked by each player's best points.
- **Levels:** ranked by how many levels you finished without touching a red enemy or purple arrow. A touch counts even if your shield smashes it. If players are tied, the fastest total time wins.

Scores are saved in your browser, so each device has its own scoreboard. (On IU Arena they're saved to your IU account instead.)

### Avatars

On the menu, the **Pick your avatar** panel on the left lets you pick who you play as. There are two pages:

- **Land animals:** the original **?** square, cat, dog, frog, bunny, fox, panda, penguin, turtle and monkey.
- **Sea creatures:** fish, tropical fish, pufferfish, octopus, squid, crab, lobster, whale, dolphin and shark.

**The crab 🦀 has a special power:** press **Space** (or click / tap the game) to **SNAP** its claws. Every red enemy and purple arrow close to the crab gets knocked out, and you get 5 points for each. The claws need about a second to reload between snaps, and they never snap green friends.

Tap the arrow button under the avatars to slide in the other page. Click an avatar to pick it, or use the **←** and **→** arrow keys, which also move on to the next page. Your choice is saved and used in both modes. Every avatar is the same size, so the game plays the same whichever you pick.

### Modes

**1. Endless Chaos** is the original game. Survive as long as you can. Every 10 seconds a random chaos event changes the rules.

**2. Levels** has 30 levels in 6 worlds, and every level is harder than the last: faster enemies, more of them, tighter time limits and fewer lives. The final level is the exception: it's the hardest, so it gives you **10 lives**. Each level gives you a task, and you move on when you finish it. If you run out of lives or time, you can try that level again. The game remembers which level you reached. Next time you pick Levels, it asks whether you want to **Continue** from that level or **Start over** from level 1.

#### Strength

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

### Controls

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
| Sound on / off | M | |

The game also pauses by itself if you switch to another tab or window. After you continue, your avatar waits until you move the mouse, so it doesn't jump to where you clicked.

Pressing a movement key switches back to keyboard control. When **Controls Flipped!** is on, the square goes to the opposite side of the screen from your pointer. On **Ice Floor!** it slides after the pointer instead of jumping to it.

### Rules

- You start with **5 lives**. Touching a red enemy costs one life, and you blink for a moment while you can't be hit again.
- Yellow coins are worth **10 points**. They disappear after a few seconds.
- You also get **1 point per second** you survive.
- Enemies get faster the longer you last.
- Your best Endless Chaos score and your level progress are saved in your browser.

### Chaos events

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

### Change the game

Open `i-dont-know/game.js` in any text editor. At the top you'll find:

- **`SETTINGS`**: speed, lives, how often chaos happens, points, strength (how much coins give, how much hits take, and how much you need for a shield), and more.
- **`COLORS`**: the colors of everything on screen.
- **`AVATAR_PAGES`**: the pages of avatars on the menu (land animals and sea creatures). Each page holds 10. Change the name and emoji on a line to swap an avatar, or add a whole new page.
- **`SOUNDS`**: the volume and the beeps for starting, coins, getting hit, hugging a friend, chaos, finishing a level and game over. Each sound is a list of notes (pitch and length), so you can make up your own tunes.
- **`CHAOS_EVENTS`**: the list of chaos events. Copy a line to add your own.
- **`WALLS`**, **`LASERS`** and **`SPINNERS`**: the shapes used by levels. Add your own layouts here.
- **`WORLDS`**: every world and its levels. Each level has a name, the task text, a goal (coins, gems, hugs, survive or points) and extras like a time limit, lives, enemy speed, hunters, walls, lasers and spinners. The comment above the list explains each one. Copy a level to add your own.

`I-Dont-Know-Game.html` is a copy of `i-dont-know/index.html` and `i-dont-know/game.js` combined into one file. It's rebuilt by the release command below.

### IU Arena

I Don't Know is also on IU Arena. It's the same game, built from the same `i-dont-know/game.js` into the `arena/` folder (Arena opens `arena/index.html`). On Arena your progress (level, best score, avatar, code name, scoreboard) is saved to your IU account instead of the browser. The trailer plan is in [IU-VIDEO.md](IU-VIDEO.md).

**After changing the game, run this before pushing.** It rebuilds `arena/` and `I-Dont-Know-Game.html`, then tests both versions:

```
cd tests
npm install                       # first time only
npx playwright install chromium   # first time only
npm test
```

Then commit the rebuilt files along with your change. If you push without rebuilding, Arena keeps the old version.
