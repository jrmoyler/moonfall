# Moonfall Forge

## Build a wizard

Select a hero, open Store and choose a category. The existing Field kit remains available. Buying a forged edition equips it immediately. Each of the 63 equipment entries has three paid steps. The first costs 6 moonstones. At 12 more, choose Sun for critical chance or Moon for armour. The last 24 moonstones double the branch bonus. The branch choice persists per item. All three steps increase the slot bonus. Use Moves to unlock, improve and bind any of the 722 inscriptions to Frost, Ember or Storm. The store shares keys, mastery and moonstones with the Grimoire and Observatory.

A familiar contributes its own passive, in addition to its existing attack. Four affinities count separately. Match the hero, a glider or focus, a condition or Nova, and a move element. Two matches unlock a combo assist. Trigger a reaction to bring the next familiar attack forward and empower it by 50% for 2.8 seconds. Bond level increases after three and ten completed fights with that familiar. Solo equipment bonuses do not apply to daily trials or network rooms.

## Team formats

Ladder offers local AI competition. Each format starts at 1,000 with independent rating, best rating, history and record. A win adds 24, a loss or forfeit costs 18. A completed win pays 10 moonstones and a completed loss pays 2. The enemy vitality adjustment is bounded. Eliminated players can spectate a surviving teammate until the last member of one side falls.

On a hosted browser server, start a Private room and select the format. The host sets the size. Seats alternate sides in join order. Empty seats use AI, and a departing player hands control to AI. Results come from the server. These rooms are unranked. A public matchmaking service and shared global leaderboard are outside this build.

## Art measurements

| Capture | Median foreground overlap | Median foreground RGB gap |
| --- | ---: | ---: |
| [Previous branch](frame-audit.csv) | 45.73% | 0.09250 |
| [Revised models, original camera](forge-audit.csv) | 48.10% | 0.07281 |
| [Revised guide angles](forge-view-audit.csv) | 49.89% | 0.07523 |

Each set contains 154 subjects and 16 ordered poses per subject. All guide captures were distinct and nonempty. Figures include display bases, targets and effects. Overlap is mask intersection divided by union. The RGB statistic compares mean foreground colors. These figures measure the authored views used to fit the assets. They do not establish fidelity from other angles. The same-camera pass changed 134 height profiles and retained Blender pigment corrections for 148 subjects. B15_04 retained its original proportions and paint. A separate pass adjusted 49 guide camera angles. The main combat camera remains player controlled by the existing follow system.

## Rebuilding the studies

The Blender file has a collection per subject. Enable one collection at a time in the Outliner, switch to material preview and scrub frames 1–16. The study contains animated rigid components sampled from the gameplay meshes before the final height and dye selection. It does not contain the complete arena shaders, particle emitters, guide targets or a production skeletal rig. The game consumes the baked paint indices on its native Three.js geometry.

For a new sheet, register the source, thumbnail, grid and stable ID in sheets.json. Add the corresponding 3D builder, pose sampler and gameplay mapping. Author the missing surfaces and occluded poses using turnarounds or the original 3D files when available. A single viewing direction cannot establish hidden geometry. Keep a clean copy of previous JSON files and run from the repository root with Node 24, Python with NumPy and Pillow, and Blender 4.3.2.

1. For a fresh calibration, start with empty JSON objects in forge-shapes.json and forge-angles.json. Capture the baseline with `node frame-audit.js work/base`.
2. Run `node sculpt-data.js work/parts`, `python forge-study.py work/parts work/base` and `blender -b -t 4 -P forge-roster.py -- work/parts`. Blender writes forge-paint.json and the editable studies.
3. Use `bash forge-calibrate.sh work` to compare the three height variants, update the guide viewpoints and produce the final measurements. Calibration overwrites the working profiles and audit CSVs. Run this on a separate branch.
4. Run `npm test`, `node build.js test`, `node ladder-browser.js`, `node journey-browser.js` and finally `npm run build`. Follow the [mobile instructions](../mobile/README.md) to synchronize clients.
