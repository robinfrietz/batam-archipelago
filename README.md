# batam-archipelago

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/robinfrietz/batam-archipelago/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/robinfrietz/batam-archipelago/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Batam Archipelago — Harbor of a Thousand Lights**: a single-file open-world
browser game. Explore five procedurally drawn islands — Harbor Island, the
Floating Market, Lighthouse Rock, Mangrove Hollow and Coral Cay — on foot and
by sailboat, talk to six islanders, run a three-quest chain (deliver Mara's
parcel, carry lantern oil to the lighthouse, light the lamp), then gather the
twelve festival lanterns scattered across the archipelago before the festival
begins. A full day/night cycle, rolling rain squalls, fireflies, a sweeping
lighthouse beam, a live minimap with quest markers, shell collecting, touch
controls and tiny synth sound effects are all in one HTML file with no
external assets.

## Run it

Open the game directly in a desktop browser:

```sh
# any static server, or just open the file
open game/index.html
```

Or run the entrypoint the way the grader does (Node 22.18+), which copies
`game/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
node main.ts
```

**Controls:** WASD / arrow keys move · Shift sprint · E talk / interact ·
M toggle minimap · P pause · on-screen joystick + Talk button on touch
devices. Step into the water and your boat takes over; step ashore to walk.

**The quest:** Mara at Harbor Hall → Jun at the Floating Market → Sari at
Lighthouse Rock → light the lighthouse → collect 12 festival lanterns →
return to Mara for the Harbor of a Thousand Lights.

Deep links for screenshots and demos: `?at=market|lighthouse|mangrove|coral|sail`,
`?clock=21` (hour), `?rain=1`, `?lit=1`, `?festival=1`, `?demo=1` (auto-play).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
