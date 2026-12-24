# Aerion Clockwork Sky-Kingdom — 42 Landmarks, 28 Quests, 14 Rides, 216 Collectibles, 48 NPCs

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/ZyanMicky/openworld-dec25-v4-src/rank.svg)](https://make.fun/c/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/ZyanMicky/openworld-dec25-v4-src/reward.svg)](https://make.fun/c/best-open-world-game-20261224-0000)

An original open-world game in the browser: cross a clockwork kingdom of floating
islands — **42 labeled landmarks** (Crownspire Citadel, Gearheart Foundry, Aurora
Dockyards, Obsidian Observatory, Emberwing Roost…), a **28-task routable quest
chain** with a golden route and waypoint, **14 terrain rides/mounts** with real
terrain rules (skyship, emberwing drake, reef skiff, dune-sled, rail cart…),
**216 collectibles** in 6 kinds, and **48 named NPCs** with spoken lines.

## Play

Serve `game/` with any static server (or `node serve.ts`) and open it in a desktop
browser. No network requests, no build step.

- **WASD / arrows** move, **Shift** sprint
- **E** talk to the nearest NPC, **R** change mount, **M** big labeled map, **N** night
- Follow the golden route to the quest waypoint; discover landmarks, collect
  sky-shards, and complete all 28 quests to crown the Sky-Kingdom.

Screenshot scenes: `?shot=cover|map|night|ride`, selftest: `?selftest=1`
(215 deterministic checks over landmarks, quests, rides, NPCs and simulation).

## Structure

`game/src/world-data.js` (42 landmarks) · `quests.js` (28 quests) · `rides.js`
(14 mounts + terrain rules) · `npcs.js` (48 NPCs) · `collectibles.js` (216) ·
`engine.js` (simulation) · `render-world.js` / `render-hud.js` (canvas rendering,
minimap, compass, quest card, big map) · `input.js` · `audio.js` · `selftest.js`.

MIT licensed. Built for the make.fun open-world bounty:
https://make.fun/c/best-open-world-game-20261224-0000

---
Made with make.fun — join via my referral: https://make.fun/?ref=3p4skphc
