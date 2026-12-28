# RAWR & ORDER — Dino Drive-Thru Co-op

A complete, playable 2D cartoon co-op game built with Canvas 2D and Vite. Two dino chefs
run the kitchen of a prehistoric drive-thru: cook burgers, fries and fizzes at three
stations, carry up to two items each, and serve hungry dino customers before their
patience runs out. Lose all three hearts and the shift goes extinct.

All art and audio are generated procedurally in the browser (no external image or sound
assets); the only bundled assets are the Outfit and Silkscreen web fonts.

## Play

```bash
npm install
npm run dev      # development server on http://localhost:3002
npm run build    # production build in dist/
npm run preview  # serve the production build on http://localhost:3002
```

Open the page, pick **Solo Shift** or **Co-op Chaos**, and press **Start the Lunch Rush**.

## How to play

1. Stand at a station and press your action key to start cooking (Grill → Raptor Burger,
   Fryer → Lava Fries, Fizz → Triassic Fizz). Food cooks automatically, then shows
   **PICK UP** when ready.
2. Press action again to pick up the finished item. You can carry up to two items.
3. Walk to the order mat, read the customer's bubble and press action to serve. A matching
   item completes that part of the order; the full order pays the item prices plus a tip.
4. Don't leave food sitting after it's ready — it burns and has to be scrapped.
5. Fresh pickups (within about a second of becoming ready) earn a **FRESH!** bonus, and
   consecutive completed orders build a combo multiplier. Walkouts and wrong serves reset it.
6. Each shift has a served-order target. Customers who leave angry cost a heart; lose all
   three hearts and the shift fails. Clear all three shifts to win.

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` | Move P1 (Rexy the green T-rex) |
| `E` / `Space` / `F` | P1 action: cook, pick up, serve, scrap burnt food |
| Arrow keys | Move P2 (Spike the orange trike) |
| `Enter` / `NumpadEnter` / `Right Shift` / `/` | P2 action |
| `Esc` / `P` | Pause / resume |
| `M` | Mute / unmute |

Touch devices also get a virtual joystick and an **ACT** button for P1. Touch devices
start in Solo mode automatically; co-op can still be selected if a keyboard is attached.

## Modes and shifts

- **Solo Shift** — one dino runs the whole kitchen (targets 6 / 9 / 12 orders).
- **Co-op Chaos** — two dinos share the kitchen and can split stations and serving
  (targets 8 / 12 / 16 orders).
- **Three shifts** — Soft Launch, Lunch Rush and Grand Opening, each faster and busier
  than the last, with up to four simultaneous customers and five customer species.

## What's inside

- **Procedural Canvas 2D art** (`src/art.js`) — title scene, mountain-and-volcano drive-thru
  backdrop, checkered kitchen, three animated stations, five expressive dino customer
  species, order bubbles, the two chef dinos, particles, floating text and shift banners.
- **Full game loop** (`src/main.js`) — customer spawning and patience, station cooking /
  ready / burnt states, two-item carrying, serving and wrong-item penalties, combo and tips,
  pause, retry, per-shift results, victory and replay, keyboard plus touch controls, and
  a debug surface at `window.__rawr`.
- **Procedural Web Audio** (`src/audio.js`) — synthesized sound effects for cooking, ready
  bells, pickups, serving, combos, walkouts, burns, win and fail, plus a looping diner tune,
  with mute support.
- **Responsive HUD and overlays** (`index.html`, `src/style.css`) — DOM HUD for shift
  progress, reputation hearts, coins, combo, pause and result modals, and a mobile layout
  that moves the HUD off the game band in portrait and shrinks touch controls in landscape.

## Notes

- The game uses a fixed 1280×720 logical canvas scaled uniformly to fit the viewport, so
  desktop, tablet and phone layouts share the same playfield.
- The original **TIDEBORN** Three.js modules (`src/world.js`, `src/fauna*.js`,
  `src/models.js`, `src/playerModel.js`, `src/voxel.js`, `src/data.js`) and the `three`
  dependency are no longer imported by the game and are kept only as legacy files.

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Remixed using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/patriksuskovic-beep/Evolution)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/patriksuskovic-beep/Evolution)

- 🎮 [Open the project](https://go.ondev.store/patriksuskovic-beep/Evolution).
- ✨ [Remix this project](https://go.ondev.store/patriksuskovic-beep/Evolution?remix=1).
- 💻 [Explore the source](https://github.com/patriksuskovic-beep/Evolution).
- 🛠️ [Check build runs](https://github.com/patriksuskovic-beep/Evolution/actions).
- 🐛 [Report an issue](https://github.com/patriksuskovic-beep/Evolution/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/patriksuskovic-beep).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
- 🧬 [Explore the remix source](https://github.com/patriksuskovic-beep/Evolution/tree/40cebc58744b56c522b62be30d45ba0885cc8b85).
<!-- omgithub:readme:end -->
