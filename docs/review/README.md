# Moonfall combat review

## Scope and verdict

The compact solo readability review covers all 722 inscriptions. The [results](results.json) list the combat readings and sheet for each entry. The [judgments](judgments.json) record the first and last visual decisions, keyed by Ability Matrix ID and tied to the last world-frame digest.

The original [84 inscriptions](../../review-baseline.json) were grouped by identical captures. Their early frame pairs now separate within each group. The full set has 722 distinct three-frame sequences. Distinct pixels alone cannot establish distinct art. Damage, timing and movement in the fight can also change a frame.

Six reviewers inspected the initial captures. They flagged 150 repeated treatments, 64 weak effects and 53 overlaps. We revised those 267 designs, replayed them and had a different reviewer inspect each affected group. Follow-up corrections covered thin projectile wakes, echo visibility and overlapping convergence shots.

**AAA sign-off remains open.** This review evaluates readability on a compact solo camera. It does not measure continuous animation quality, frame pacing on target hardware, every combination of combat effects or art direction across the full game. The [sorcerers](../roster.webp) share their original upper bodies and rigs. The [Warden close-ups](../../README.md#warden-studies) use a separate camera.

## Reading the sheets

Each row is a single activation in a seeded 16-mage Mooncourt match. The mage starts at the ordinary spawn, charges the equipped inscription by firing primary shots, then aims at a moving opponent. The test checks the shot count, activation event and reset counter. Enemies and collisions remain active. The simulation advances at 60 Hz and renders three samples with the gameplay camera, 150, 267 and 517 milliseconds after firing. Each 384 × 216 sample includes the HUD on the sheet. Frame hashes use unlabelled world pixels. A no-inscription replay checks for drift. Changed pixel counts include any difference from that control, including earlier shots used to charge the cast.

CLEAR means the reviewer could locate and follow the effect across the samples. WEAK means it faded into the scene, OVERLAP means competing visuals obscured it and REPEATED means another entry looked too similar. These are visual judgments by agents, without a numerical quality score.

[000–009](000.webp) · [010–019](010.webp) · [020–029](020.webp) · [030–039](030.webp) · [040–049](040.webp) · [050–059](050.webp) · [060–069](060.webp) · [070–079](070.webp) · [080–089](080.webp) · [090–099](090.webp)

[100–109](100.webp) · [110–119](110.webp) · [120–129](120.webp) · [130–139](130.webp) · [140–149](140.webp) · [150–159](150.webp) · [160–169](160.webp) · [170–179](170.webp) · [180–189](180.webp) · [190–199](190.webp)

[200–209](200.webp) · [210–219](210.webp) · [220–229](220.webp) · [230–239](230.webp) · [240–249](240.webp) · [250–259](250.webp) · [260–269](260.webp) · [270–279](270.webp) · [280–289](280.webp) · [290–299](290.webp)

[300–309](300.webp) · [310–319](310.webp) · [320–329](320.webp) · [330–339](330.webp) · [340–349](340.webp) · [350–359](350.webp) · [360–369](360.webp) · [370–379](370.webp) · [380–389](380.webp) · [390–399](390.webp)

[400–409](400.webp) · [410–419](410.webp) · [420–429](420.webp) · [430–439](430.webp) · [440–449](440.webp) · [450–459](450.webp) · [460–469](460.webp) · [470–479](470.webp) · [480–489](480.webp) · [490–499](490.webp)

[500–509](500.webp) · [510–519](510.webp) · [520–529](520.webp) · [530–539](530.webp) · [540–549](540.webp) · [550–559](550.webp) · [560–569](560.webp) · [570–579](570.webp) · [580–589](580.webp) · [590–599](590.webp)

[600–609](600.webp) · [610–619](610.webp) · [620–629](620.webp) · [630–639](630.webp) · [640–649](640.webp) · [650–659](650.webp) · [660–669](660.webp) · [670–679](670.webp) · [680–689](680.webp) · [690–699](690.webp)

[700–709](700.webp) · [710–719](710.webp) · [720–721](720.webp)

## Reproduce

Use Node 24 on Linux with the locked dependencies and Chromium software WebGL. Run the following from the repository root.

```sh
npm ci
node build.js test
node visual-test.js
node review-sheets.js
node build.js
```

The test build exposes the review controls. Restore the production build even if a test fails. For a smaller rerun, pass a zero-based start and exclusive end to visual-test.js. The sheet builder rejects changed frame digests until the affected rows have been reviewed again. GPU and browser differences can change pixel hashes.
