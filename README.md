# CLUCK & DASH — Escape the Colonel

A complete, playable sunset-farm runner built with Canvas 2D, Vite, and procedural Web Audio. You are
Cluck, and the KFC owner wants you for dinner. You have other plans.

Sprint down the farm road, jump and double-jump the hay bales, fences, crates, churns, and barrels,
grab corn for points, snatch golden eggs to shove the Colonel back, and collect teal feathers for a
one-hit shield. Reach **1,500 m** to earn freedom, then keep going in an endless victory lap.

## Play

```bash
npm install
npm run dev      # development server on http://localhost:3002
npm run build    # production build in dist/
npm run preview  # serve the production build on http://localhost:3002
```

## Controls

| Input | Action |
| --- | --- |
| `Space`, `↑`, `W`, `K`, click/tap canvas | Jump (tap again in mid-air to double-jump) |
| `Shift`, `↓`, `S`, `J` | Dash — smash obstacles, magnetise pickups, and push the Colonel back |
| `P`, `Esc` | Pause / resume |
| `Enter` | Start from title; resume from pause; retry from end screen |
| `H`, or the bucket button | Open How to Play from the title |

Touch controls (JUMP and DASH buttons) appear automatically on phones and tablets. Dash charges
refill over time, and the DASH card shows readiness.

## What's inside

- **One-tap runner gameplay** with jump, double jump, coyote time, jump buffering, dash charges,
  lives, invulnerability frames, and a chase gap that tightens as you run.
- **Hand-drawn sunset farm** rendered in chunky vector art: retro sun, drifting clouds, rolling
  hills, farm silhouettes, fence line, sunflowers, Cluck, and the Colonel himself.
- **Collectibles and hazards**: corn (+50), golden eggs (+500 and a chase-gap boost), feather
  shields (block one hit), and five smashable obstacle types.
- **Complete game flow**: animated title screen, How to Play, live HUD, pause/resume/restart,
  caught and freedom endings, new-best celebration, and an endless victory lap.
- **Procedural soundtrack and SFX** built with the Web Audio API, with mute controls and persisted
  preferences. Best score and mute state are stored in `localStorage`.
- **Responsive layout** for desktop, portrait mobile, and short landscape screens.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html` | Title, HUD, How to Play, pause, and end-screen markup |
| `src/main.js` | Canvas bootstrapping, rendering, input, UI sync, and game lifecycle |
| `src/engine.js` | Runner simulation, spawning, collisions, pickups, scoring, and endings |
| `src/style.css` | Responsive full-screen presentation and UI styling |
| `src/audio.js` | Procedural music and sound effects |
| `src/art/` | Environment, character, item, and canvas utility artwork |
