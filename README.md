# Moonfall • The Last Magus

A solo browser battle royale for one player and fifteen local AI opponents. All resources for play are embedded in Moonfall.html. Open the downloaded HTML in a WebGL 2 browser with hardware acceleration. The title screen loads once the 3D assets are ready. On Steam Deck, use a browser in Desktop Mode and a standard gamepad layout. For Gaming Mode, add your browser as a non-Steam game with the HTML as its launch URL. A physical Deck and Steam integration remain untested.

## How to win

Select Frost to slow rivals, Ember for lingering damage, or Storm to chain lightning between nearby targets. Gold raises your spell rank up to five. Green restores up to 34 HP. The ring contracts after nine seconds. Follow the gold pointer inward when caught outside. Destroy stone pylons to break lines of cover. A blink leaves a double for 2.1 seconds. Cast again to fire a weaker second shot from your old position. Nova clears nearby enemy shots, knocks enemies away and briefly shields you. A burning, slowed or charged-ground target takes 18 extra damage from your nova.

| Action | Keyboard and mouse | Standard gamepad |
|---|---|---|
| Select school | Left / right | LB / RB or D-pad |
| Play / confirm | Enter | A |
| Guide on title | How to play | Y |
| Move | WASD | Left stick |
| Aim and cast | Mouse and left click | Right stick and RT |
| Auto-target | Hold F | Hold RT with right stick centered |
| Blink | Space | B |
| Nova | E | X |
| Pause / resume | Esc | Menu |
| Quit paused match | Title screen | B |
| Sound | M | Use title sound button with pointer |

On touch, drag the left side and hold Cast to auto-target. Landscape is recommended. Victory totals are local to the browser when storage is permitted. No account, server, payments or tracking.

## Build and verify

Use Node 24 and npm. Run npm ci, npm run build, then open Moonfall.html. The source template index.html is compiled with embedded assets by build.js. Run npm test for deterministic simulation checks. On Linux x64, npm run browser builds the instrumented version, runs browser-test.js, rebuilds production and verifies offline mode with smoke.js. If interrupted, run npm run build to remove the test interface. No production build exposes the QA controls.

The checked-in baked.json, catalog.json, noise.bin and assets allow rebuilding without external source repositories. Optional regeneration uses node bake.js for physics and paths. The FastNoise2 C++ utility writes raw floats to standard output. fern.js expects a sibling repos/rootcause checkout in the parent directory. seal.py uses Sand3D 1.7 with Python 3.11. stone.mjs is a recipe for the Polyspoon toolkit and should be bundled in its extracted source tree with Three.js installed. The main build uses the exported models directly.

## Production experiments

npm run capture generates a 49-frame scripted take at 15 fps from a perspective camera, distinct from the live orthographic view. It excludes the canvas HUD and canvas effects. Run python prepare.py with NumPy and FFmpeg available to regenerate production/. Those files are example inputs for separate experiments. No neural model weights or outputs are included. See RESOURCES.md for coverage and limitations.

## Release status

Playable prototype. One map, three primary spells, two shared abilities, procedural characters, local bots. It has no online matchmaking, authoritative network server, Steamworks services or verified Deck performance. Before distribution, verify the rights to the supplied repositories and their dependencies, clear the title, complete device and accessibility testing, balance against human players, and review the credits in NOTICE. The production experiments need separate infrastructure and model-specific license checks.
