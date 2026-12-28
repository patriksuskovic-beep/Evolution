# RAWR & ORDER — Dino Drive-Thru Co-op

A complete, playable 2D cartoon co-op game built with Canvas 2D and Vite. Two dino chefs
run the kitchen of a prehistoric drive-thru: cook burgers, fries and fizzes at three
stations, carry food on your tray, and serve hungry dino customers before their patience
runs out. Earn coins, upgrade the kitchen, unlock new areas, and dress Rexy and Spike in
goofy dino cosmetics across 15 levels in 3 themed areas.

All art and audio are generated procedurally in the browser (no external image or sound
assets); the only bundled assets are the Outfit and Silkscreen web fonts.

## Play

```bash
npm install
npm run dev      # development server on http://localhost:3002
npm run build    # production build in dist/
npm run preview  # serve the production build on http://localhost:3002
```

Open the page, pick **Solo Shift** or **Co-op Chaos**, choose a stop from the **Travel
Map** or spend coins in **Shop & Looks**, then press **Start Level X-Y**.

## How to play

1. Stand at a station and press your action key to start cooking (Grill → Raptor Burger,
   Fryer → Lava Fries, Fizz → Triassic Fizz). Food cooks automatically, then shows
   **PICK UP** when ready.
2. Press action again to pick up the finished item. You start with a two-item tray; the
   **Bigger Tray** upgrade raises it to three or four items.
3. Walk to the order mat, read the customer's bubble and press action to serve. A matching
   item completes that part of the order; the full order pays the item prices plus a tip.
4. Don't leave food sitting after it's ready — it burns and has to be scrapped.
5. Fresh pickups (within the fresh window after becoming ready) earn a **FRESH!** bonus, and
   consecutive completed orders build a combo multiplier. Walkouts and wrong serves reset it.
6. Each level has a served-order target. Customers who leave angry cost a heart; lose all
   hearts and the level fails. Retrying keeps the coins you already earned.
7. Clear a level to get a 1–3 star rating (based on hearts left) plus a clear bonus. Clear
   all five levels of an area to unlock the next area; clear all 15 levels to finish the game.

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` | Move P1 (Rexy the green T-rex) |
| `E` / `Space` / `F` | P1 action: cook, pick up, serve, scrap burnt food |
| Arrow keys | Move P2 (Spike the orange trike) |
| `Enter` / `NumpadEnter` / `Right Shift` / `/` | P2 action |
| `Esc` / `P` | Close an open map/shop, or pause / resume |
| `M` | Mute / unmute (saved with your progress) |

Touch devices also get a virtual joystick and an **ACT** button for P1. Touch devices
start in Solo mode automatically; co-op can still be selected if a keyboard is attached.

## Areas and levels

Five levels per area, 15 total. Clear each level to unlock the next; clear an area's
final level to open the next stop. Your selected level, best stars, wallet and purchases
persist in `localStorage` (`rawr-order-save-v2`).

- **Volcano Drive-Thru** — Soft Launch, Lunch Rush, Grand Opening, Rush Hour Grill,
  Molten Mayhem. Classic menu, standard coins.
- **Jungle Junction** — Canopy Coffee Run, Waterfall Whirl, Jungle Jam, Monsoon Munchies,
  Canopy Chaos. +15% coins.
- **Crystal Cove** — Boardwalk Opening, Moonlight Munchies, Crystal Grand Finale,
  Starlight Supper, Crystal Kingdom. +30% coins.
- **Solo Shift** — one dino runs the whole kitchen (targets rise from 6 orders in area 1
  to 25 in the final level).
- **Co-op Chaos** — two dinos share the kitchen and can split stations and serving
  (targets rise from 8 orders in area 1 to 34 in the final level).

## Economy, upgrades and cosmetics

Coins earned during an attempt stay in your wallet even if the level fails. Spend them
from **Shop & Looks** (title screen or results screen):

- **8 kitchen upgrades** with up to 3 levels each — Turbo Sneakers (move speed), Hotter
  Grill (cook speed), Warm Lamp (ready window), Bigger Tray (carry capacity 3–4), Loyal
  Regulars (+1/+2 hearts), Tip Jar (+15/30/45% tips), Comfy Booths (+10/20/30% patience)
  and Fresh Bell (wider fresh window + larger fresh bonus). Upgrades apply to every level
  and both chefs.
- **10 dino cosmetics** — Classic Toque, Island Bloom, Sunny Visor, Cool Shades, Propeller
  Beanie, Party Cone, Ranger Hat, Fancy Topper, Golden Halo and Cretaceous Crown. Buy once,
  then independently equip them on Rexy (P1) and Spike (P2); the look follows you onto the
  title screen and into every level.
- **Travel Map** — see every area, level, star rating, lock and area bonus, then pick any
  unlocked stop.

## What's inside

- **Procedural Canvas 2D art** (`src/art.js`) — three themed backdrops/floors/counters
  (volcano, jungle waterfall, twilight crystal cove), title scene, three animated stations,
  five expressive dino customer species, order bubbles, the two chef dinos with 10 drawable
  cosmetics, wide trays, particles, floating text and level banners.
- **Progression data & saves** (`src/progression.js`) — areas, levels, upgrades, cosmetics,
  save normalization/persistence, unlock and star logic, and stat computation.
- **Full game loop** (`src/main.js`) — customer spawning and patience, station cooking /
  ready / burnt states, dynamic tray capacity, serving and wrong-item penalties, combo and
  tips, permanent economy, map/shop UI, pause, retry, level results, travel, victory,
  keyboard plus touch controls, and a debug surface at `window.__rawr`.
- **Procedural Web Audio** (`src/audio.js`) — synthesized sound effects for cooking, ready
  bells, pickups, serving, combos, walkouts, burns, purchases, travel, win and fail, plus a
  looping diner tune, with persistent mute support.
- **Responsive HUD and overlays** (`index.html`, `src/style.css`) — DOM HUD for level
  progress, dynamic reputation hearts, wallet, combo, pause/result modals, travel map, shop
  tabs, and a mobile layout that moves the HUD off the game band in portrait and shrinks
  touch controls in landscape.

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
