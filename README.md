# The Last Light of Gullrock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/maningkun805-source/best-point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/maningkun805-source/best-point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure that plays offline in a desktop
browser from static files — no build step, no network requests, no libraries.

## The story

Mira, a letter-carrier, reaches Gullrock Lighthouse at dusk to find the keeper
gone, the lamp dark, and a supply ship coming through the fog. To keep the
light, she must:

1. **Talk to the gull** on her nest — the bird guards a rusty key, and she
   loves shiny things. Offer her the brass button.
2. **Unlock the lighthouse door** with the key, and take the lamp oil and the
   box of matches from the keeper's shelf.
3. **Fill the great lamp with oil**, then **light it with a match** — before
   the ship reaches the rocks.

The gull remembers the trade; the lamp remembers whether it is oiled. One
ending: the light is lit, the ship answers with its horn, and Gullrock is safe.

## How to play

- **Click** a hotspot to walk there and use it; click the ground to walk.
- **Click an inventory item** to hold it, then click a hotspot to use it there.
- **Tab** cycles hotspots, **Enter** uses the focused one, **arrow keys / WASD**
  walk, **1–5** select inventory slots, **Esc** steps back, **M** mutes.
- All sound is synthesised live with WebAudio — there are no audio files.

## Play it

Open `game/index.html` in desktop Chrome (or serve `game/` with any static
server). Everything the game loads lives under `game/`.

## Layout

- `game/index.html` + `game/style.css` — page shell and DOM chrome
- `game/src/main.js` — bootstrap and game loop
- `game/src/state.js` — game state, items, and the objective line
- `game/src/scene.js` — the painted dusk scene and the lighthouse
- `game/src/character.js` — Mira: drawing and walking
- `game/src/npc.js` — the gull: drawing and memory
- `game/src/hotspots.js` — hotspot definitions, hit-testing, cursor labels
- `game/src/dialogue.js` — the dialogue bar and every line in the game
- `game/src/puzzles.js` — the puzzle chain: trade, unlock, fill, light, win
- `game/src/inventory.js` — the inventory strip
- `game/src/input.js` — mouse and keyboard, the cursor that answers back
- `game/src/render.js` — one frame: scene, characters, hotspot markers
- `game/src/audio.js` — synthesised sound effects
- `main.ts` — the hand-in program; copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with `buildDossier`
- `vendor/makefun-game.ts` — the kit's library, unchanged

## License

MIT — see `LICENSE`.
