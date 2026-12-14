# Moonfall • The Last Magus

A browser battle royale by Collective AI Inc. Sixteen mages enter a collapsing lunar observatory. Switch elements mid-fight, claim a seal while exposed, or blink past a rival and fire from two directions at once.

![Moonfall title screen](docs/title.jpg)

## Eclipse Hunt

Choose **Eclipse Hunt** on the title screen to take your mage through all three arenas, beginning with the selected one. Each round has 15 opponents including a Warden. Watch for the contracting orange ring, then dodge the radial volley or use Nova to return incoming bolts. The last survivor advances. A loss ends the run. Your best total stays on this browser when local storage is available.

After each of the first two wins, select a relic and confirm the next round. Both choices stay active in the final fight. Rivals start fresh each round.

| Relic | Effect |
|---|---|
| Mirror choir | Two side bolts at 48% damage |
| Blood moon | Restore 12 health on a combo and 20 on a kill |
| Afterimage | Two-second Blink cooldown and double echo damage |
| Star eater | Start with a full Crown and earn 35 charge per combo |

## Play

**Solo and daily trials** — [Download Moonfall.html](https://github.com/jrmoyler/moonfall/raw/refs/heads/main/Moonfall.html) and open the downloaded file in a WebGL 2 browser. No account or network is required. On Steam Deck, use a browser in Desktop Mode, a standard gamepad layout and the Deck graphics preset. The preset caps rendering at 960 pixels wide and disables dynamic shadows and the player light. Hardware testing remains outstanding.

**Private rooms** — Use Node 24 or newer. Run the following commands from the project directory.

```sh
npm ci --omit=dev
npm start
```

Open [localhost:8080](http://localhost:8080) and choose **Private room**. Leave the code blank to host. Use **Copy invite link** on a reachable server. Friends open the link, select a school and confirm the prefilled code. A localhost link works only on the host machine. The host starts the match and AI fills empty slots. For remote browser gamepad access, use HTTPS with WebSocket upgrades enabled at /arena. Static hosting or opening the file directly supports offline modes only.

A Dockerfile is also included. Build with `docker build -t moonfall .` and run with `docker run --rm -p 8080:8080 moonfall`. The server reads PORT, defaults to 8080 and exposes GET /health. The container serves the committed build.

![Storm mage in Mooncourt](docs/mooncourt.jpg)

## Combat

Hold fire for repeated casts. Each primary hit marks an opponent for three seconds. Hit that target with another element before the mark fades. The order is up to you.

| Pair | Reaction | Effect |
|---|---|---|
| Frost + Ember | Thermal shock | 14 extra damage |
| Frost + Storm | Conductive ice | Brief stun and 6 extra damage |
| Ember + Storm | Plasma flare | 8 extra damage and a blast that hits nearby rivals |

Blink leaves a double for 2.1 seconds. It echoes your primary casts at reduced strength. Nova pushes opponents away and grants a brief shield. Within five metres it clears hostile bolts. Incoming bolts within 2.8 metres are sent back toward the original caster for 26 damage in your current school. It deals extra damage against burning, slowed or electrically charged-ground targets.

Gold shards increase damage up to rank five. Green shards restore 34 health. Deal damage or hold a gold seal uncontested for 1.25 seconds to fill your Crown meter. Your current school determines which three-second field you unleash.

| School | Primary | Crown |
|---|---|---|
| Frost | Frost Lance slows movement | Glacial Crown slows and intercepts incoming bolts |
| Ember | Solar Lash burns | Pyre Crown deals intense repeated damage |
| Storm | Storm Lance chains between enemies | Tempest Crown pulses lightning through groups |

## Arenas and modes

- **Mooncourt** has concentric stone cover and four contested seals.
- **Rime Gardens** rotates the cover layout. Frozen pools accelerate movement and amplify Storm.
- **Caldera** opens lanes through weaker cover. Red warning circles mark incoming meteor strikes.
- **Daily trial** seeds the arena and opposition from the UTC date. Score combines placement, damage, eliminations and combos. Best scores and victory totals are saved locally when storage is permitted.

## Controls

| Action | Keyboard and mouse | Standard gamepad |
|---|---|---|
| Choose school | Left / right | LB / RB or D-pad left / right |
| Choose arena | Up / down | D-pad up / down |
| Play / confirm | Enter | A |
| Eclipse Hunt | H | RT on title |
| Choose relic | Up/down then Enter | D-pad up/down then A |
| Daily trial | T | X on title |
| Private room on server | P | LT on title |
| Guide | How to play | Y on title |
| Move | WASD | Left stick |
| Aim and cast | Mouse and left click | Right stick and RT |
| Auto-target | Hold F | Hold RT with centered right stick |
| Switch school | Q / Shift+Q | RB / LB |
| Blink | Space | B |
| Nova | E | X |
| Crown | R | LT |
| Pause solo / leave online | Esc | Menu |
| Change quality | Title button | View on title |
| Toggle sound | M | Title button with pointer |

On touch, drag on the left and hold Cast to auto-target. Landscape is recommended. In the lobby, X adds a digit, up/down changes it and Y removes it. A confirms. In a live room the match continues while the leave prompt is open. A disconnected mage passes to AI control. Before a match, hosting transfers to the next connected player.

## Engineering

```sh
npm ci
npm run build
npm test
npm run browser
```

The build combines template.html, JavaScript and embedded assets into identical index.html and Moonfall.html files. The latter is portable. The former is the entry point for a static server or the included Node server. Run `node capacity-test.js` for the full-room scripted round. Browser tests use Linux Chromium with software WebGL. The test build exposes scripted controls only during local testing. Run npm run build again after an interrupted test.

The server owns the 60 Hz simulation, combat outcomes and placement. Clients send controls. The server broadcasts state at 20 Hz and the renderer interpolates player and spell positions. Rooms are held in memory on one server. There is no account system, global matchmaking, persistence across restarts or reconnect guarantee. Private codes are intended for friend groups. Public deployment still needs infrastructure, traffic testing and operational monitoring.

See [verification](VERIFICATION.txt), [the resource ledger](RESOURCES.md) and [credits](NOTICE). The game does not require neural models. The production experiments include inputs for ten external model projects. None has been run through model inference. Two Three.js asset catalogs remain reference-only. Steamworks integration and Steam Deck certification have not been completed.

## Optional production rebuilds

Run `node pack-mages.mjs /path/to/Aetherion/game/public/assets/characters` to rebuild the six sorcerers using Aetherion revision `43fcba61c7129601c3ac16d287016af95cbee4be`. The GLBs include nine animation clips each and use Meshopt and WebP. The game embeds the models and decoder for offline use.

The precomputed catalog, physics, navigation, noise and meshes are committed. Running node bake.js regenerates Jolt debris and Recast routes. The FastNoise2 C++ utility emits raw floats. fern.js expects a sibling repos/rootcause checkout in the parent directory. seal.py uses Sand3D with Python 3.11. stone.mjs is a recipe for the extracted Polyspoon toolkit with Three.js installed.

Run npm run capture for a 49-frame perspective take. Run python prepare.py with NumPy and FFmpeg to regenerate production/. The take uses a separate camera without the HUD. The offline experiments do not affect the game simulation.
