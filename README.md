# TIDEBORN — Voxel Evolution

A complete playable 3D voxel evolution game built with Three.js and Vite. You begin as a tiny
drifting fry in the Sunlit Shallows and claw your way up the food chain: devour creatures, harvest
their DNA, splice new organs in the Evolution Lab, and claim the Apex Crown by defeating the
Dreadmaw Leviathan in the Abyssal Throne.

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
| `W` `A` `S` `D` / arrows | Swim relative to where you look — look up to climb, look down to dive |
| `Space` / `C` | Optional quick vertical nudge while learning to aim |
| Mouse drag | Aim / orbit camera (pitch and yaw) |
| Scroll | Zoom |
| Left click / `F` | Bite |
| `Shift` | Dash (brief invulnerability) |
| `E` | Open / close the Evolution Lab |
| `V` | Open / close the Ecosystem Field Guide |
| `P` / `Esc` | Pause / resume |

Touch controls (virtual joystick plus dash and bite buttons) appear automatically on small
screens; drag the scene to aim up or down and the joystick follows your look direction.

## What's inside

- **8 biomes** — Sunlit Shallows, Kelp Canopy, Coral Labyrinth, Open Blue, Reef Drop, Twilight
  Rift, Abyssal Throne and Ember Vent Fields, each with its own procedural voxel terrain,
  lighting, fog and fauna.
- **26 voxel species** including prey schools, defensive creatures, hunters and the Dreadmaw
  Leviathan boss.
- **Living ecosystem** — producer pools (plankton, kelp, algae, marine snow, vent bacteria),
  predator–prey food webs, live populations, biome health and timed ecological events such as
  Plankton Blooms, Bait Balls, Feeding Frenzies, Vent Eruptions and Great Migrations.
- **Ecosystem Field Guide (`V`)** — inspect every biome's health, species stocks and diets,
  active events and recent ecological shifts.
- **10 DNA sequences** harvested from devoured creatures and **14 evolvable organs** across
  Predation, Locomotion, Defense and Apex branches.
- **Modular player model** that visibly grafts every spliced organ onto the fish, growing larger
  with Titan Frame and Apex Crown.
- **Procedural Web Audio** sound effects, optional mute toggle, HUD with mission tracker, biome
  health strip, sonar radar, target reticle, boss bar and victory/defeat summaries.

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
- 🧬 [Explore the remix source](https://github.com/patriksuskovic-beep/Evolution).
<!-- omgithub:readme:end -->
