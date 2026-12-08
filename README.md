# Foxfire

A 3D game where you walk the halls of Foxfire, seeing everything through your own eyes. Collect the coins floating in the halls for points, finish each level's mission, then take the stairs down to the next level.

### ▶ [Play online](https://aroojs12-sketch.github.io/I-don-t-know/)

Opens in your browser, on a computer, tablet or phone. Nothing to download.

*A fan game. Foxfire and its six levels come from the Keeper of the Lost Cities books by Shannon Messenger.*

## The levels

Each level has its own colors and its own mission. The stairs down stay **locked** until you finish the mission.

| Level | Colors | Mission |
| --- | --- | --- |
| 1. Gremlin | Black / Onyx | Find the 5 leaping crystals (green, red, orange, purple and pink) |
| 2. Halcyon | Blue / Sapphire | Collect 20 coins |
| 3. Mastodon | Orange / Amber | Find the 4 amber keys |
| 4. Dragon | Green / Emerald | Find the 6 dragon eggs |
| 5. Saber-Toothed Tiger | Red / Ruby | Find the 5 ruby stars and collect 15 coins |
| 6. Yeti | White / Diamond | Find the 5 leaping crystals and collect 25 coins |

The halls get bigger the deeper you go. Take the stairs on the Yeti level to finish the game.

## Points

| What | Points |
| --- | --- |
| A coin | 10 |
| A mission item (crystal, key, egg or star) | 50 |
| Finishing a mission | 200 |

Your best score is saved in your browser.

## Music and sounds

Soft music plays in the background, and every level has its own tune: mysterious on Gremlin, calm on Halcyon, warm on Mastodon, adventurous on Dragon, bold and fast on Saber-Toothed Tiger, and slow and snowy on Yeti. You'll also hear footsteps as you walk, a bell for each coin, a sparkle for mission items, a fanfare when a mission is done, and a whoosh down the stairs.

The music starts when you first click, tap or press a key (browsers don't allow sound before that). It gets quieter while you're paused. Press **M** to turn all sound on or off.

## The map

The map in the top right corner shows the halls from above:

- **Red arrow:** you, pointing the way you're facing
- **Colored dots:** the mission items still to find
- **Yellow dots:** coins
- **Square:** the stairs (grey while locked, white once they're open)

## Controls

| Action | Keyboard | Mouse | Phone or tablet |
| --- | --- | --- | --- |
| Walk forward / back | W / S or ↑ / ↓ | Hold the ▲ ▼ buttons | Hold the ▲ ▼ buttons |
| Turn | ← / → (or Q / E) | Drag, or hold ◀ ▶ | Drag your finger, or hold ◀ ▶ |
| Step sideways | A / D | | |
| Pause | P | Pause button at the top | Pause button at the top |
| Sound on / off | M | | |
| Back to the title screen | Esc | | |

The game pauses by itself if you switch to another tab or window.

## Play without internet

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click **`Foxfire.html`**. It opens in your web browser.

Nothing needs to be installed.

## Change the game

Open `game.js` in any text editor. At the top you'll find:

- **`SETTINGS`**: walking speed, turning speed, how far you can see, and how many points things are worth.
- **`LEVELS`**: every level's name, colors and mission. Change a mission, or the colors of the leaping crystals.
- **`SOUNDS`**: the sounds for footsteps, coins, mission items, finishing a mission, locked stairs and going down the stairs.
- **`MUSIC`**: the music volume, and each level's tune (its speed and the chords it plays).

`Foxfire.html` is a copy of `index.html` and `game.js` combined into one file, so changes to `game.js` don't show up in it automatically.
