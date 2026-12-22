# Moonfall • The Last Magus

A browser battle royale by Collective AI Inc. Sixteen mages enter a collapsing lunar observatory. Switch elements mid-fight, claim a seal while exposed, or blink past a rival and fire from two directions at once.

![A Frost mage opens a Glacial Crown in Mooncourt](docs/mooncourt.jpg)

[Review all 722 inscriptions](docs/review/README.md) · [Element studies](docs/element-studies.png)

## Grimoire

![Fifteen sorcerers in the three school outfits](docs/roster.webp)

Select **Rotate sorcerer** to inspect the animated outfit. The 15 models keep their Aetherion heads, upper bodies, rigs and clips. New skinned lower bodies, boots, layered robes, school headgear and articulated armor replace the old outfit assemblies. The three Wardens carry new attachments on their existing rigs.

Open **Grimoire** on the title screen to choose any of 15 sorcerers. Choose **Body only** to keep the standard spell kit. For an extra effect in solo play or Hunt, search by name, family or element and select **Equip**. Each inscription fires automatically after the displayed number of primary casts. The RUNE counter shows casts remaining. Daily trials and network rooms use the standard kit.

On a controller, click the left stick to open the Grimoire. Left and right choose the body. Up and down select an inscription. Bumpers move 15 places. A equips both, X applies only the body and B cancels.

The 722 inscriptions adapt Ability Matrix records into 19 arena patterns and 23 elemental shader motifs. The 184 Catalyst, Foundry and Metamorphosis records have explicit pattern assignments. Summons and gates prefer opposite flanks, falling back to the caster if neither side is clear. For example, convergence fires three schools together, counter removes nearby enemy shots, and worldshape places a persistent field. Elemental hits can also move targets, alter cooldowns or transfer charge. Moonfall's simulation decides damage, hits and statuses.

Each move plays its own Ability Matrix animation through the **Ability Matrix spell layer** (`matrix.js`). This is the Matrix's own engine, built into `matrix/` and drawn on a transparent page over the arena. It shares Moonfall's camera, and its caster and target bodies stand where Moonfall's mages stand.

- **Your casts**: all four families (abilities, mechanics, Foundry and Catalyst spells, and mutations, which are cast on their carrier ability) play the matching Matrix animation.
- **Rival casts**: abilities cast by rivals on screen play the matching Matrix animation too.
- **Fallback**: a move that the layer cannot play keeps Moonfall's own effect. This covers three `linear-ext` records with no castable in the Matrix, rivals' mechanic and lab moves, and any cast that fails.

The layer needs a served page (http or https). Opening the single file from disk, online rooms, and `?matrix=0` use Moonfall's own effects.

### Warden studies

These staged close-ups use the game renderer with a perspective camera. The normal camera and HUD are shown above.

| Ashkeeper | Nightweaver | Eclipse Regent |
|---|---|---|
| ![Drake](docs/warden1.jpg) | ![Spider](docs/warden2.jpg) | ![Wraith](docs/warden3.jpg) |

## Eclipse Hunt

Choose **Eclipse Hunt** on the title screen to take your mage through all three arenas, beginning with the selected one. Each round has 15 opponents including a Warden. Watch for the contracting orange ring, then dodge the radial volley or use Nova to return incoming bolts. The last survivor advances. A loss ends the run. Your best total stays on this browser when local storage is available.

After each of the first two wins, select a relic and confirm the next round. Both choices stay active in the final fight. Rivals start fresh each round.

| Relic | Effect |
|---|---|
| Mirror choir | Two side bolts at 48% damage |
| Blood moon | Restore 12 health on a combo and 20 on a kill |
| Afterimage | Two-second Blink cooldown and double echo damage |
| Star eater | Start with a full Crown and earn 35 charge per combo |
| Pearl aegis | Enter each arena behind a full ward. Combos mend 8 of it |
| Silver stride | A Moonstep quickens you for 3 seconds |
| Reaper's toll | Each kill readies Nova and halves your move cooldowns |

## Deploy to Vercel

The repository deploys to Vercel as a static site with no configuration in the dashboard:

1. Import the repo in Vercel (Framework preset: **Other** — `vercel.json` already sets everything).
2. Deploy. `vercel.json` skips `npm install` and runs `node vercel-build.mjs`, which copies the committed build (`index.html` + `models-*.js`) into `dist/`.

After changing any source file, run `npm ci && npm run build` locally and commit the regenerated `index.html` and `models-*.js` — Vercel serves what is committed.

To rebuild the Ability Matrix spell layer:

1. Check out Ability Matrix next to this repository, or set `MATRIX=/path/to/Ability-Matrix`.
2. Run `npm ci` in its `packs/sandbox`.
3. Run `node matrix-build.mjs`.
4. Commit `matrix/`.

`vercel-build.mjs` copies `matrix/` into `dist/`. `matrix/SOURCE.txt` records the Ability Matrix commit that was built. Private rooms need the WebSocket server (`npm start` / Docker) and are hidden automatically on Vercel; every offline mode works.

## The Path of the Magus

First launch opens an interactive **training** (move, cast, switch, combo, Blink, Nova, shards, Crown, a real fight) that can be skipped. After that the main button continues the campaign: twelve stages over three acts (one per arena), each with its own objective — defeat N rivals, survive, chain combos, claim seals, slay a Warden, or be the last mage standing — and up to three stars. Clearing stages earns XP and levels and unlocks the rest of the game: the Grimoire (1-2), Eclipse Hunt (1-4), Rime Gardens and Caldera for skirmish (act finales) and the Daily trial (after training). Progress is saved in the browser.

## Moves and the Arcanum

All 722 grimoire entries are active moves. Equip up to four (keys **1–4**, D-pad **up/right/down/left**, or the numbered touch buttons) and cast them on demand alongside your primary, Blink, Nova and Crown. Each move has a pattern (lances, fans, rings, meteor rain, fault lines, fields, shields, echo summons and more), a tier from I to V that adds projectiles, fields, size and power, an element whose on-hit effect matches it (gravity pulls, crystal encases, time slows cooldowns…), a cooldown, a cast animation and its own spell effect.

Every match, stage and the training pay **Moonshards ◈**. Spend them in the **Arcanum** (title screen): 23 elemental constellations in three schools, five tiers each. Higher tiers need a player level and two moves from the tier below in the same element. The Talents tab buys passive growth: health, move cooldown and damage, speed, Crown charge, faster Blink and Nova, and *Fourfold mind*, which opens slots 3 and 4 early (they otherwise open at levels 4 and 8). Rivals learn moves too from Act 2, in Eclipse Hunt and in Skirmish. The Daily trial and private rooms keep the standard kit.

## Play

**Solo and daily trials** — Download the repository ZIP, extract it and open Moonfall.html in a WebGL 2 browser. Keep the three models-*.js files alongside it. For a single file, run `npm ci` and `npm run build`, then open Moonfall-Eclipse.html. No account or network is required. On Steam Deck, use a browser in Desktop Mode, a standard gamepad layout and the Deck graphics preset. The preset caps rendering at 960 pixels wide and disables dynamic shadows and the player light. Hardware testing remains outstanding.

**Private rooms** — Use Node 24 or newer. Run the following commands from the project directory.

```sh
npm ci --omit=dev
npm start
```

Open [localhost:8080](http://localhost:8080) and choose **Private room**. Leave the code blank to host. Use **Copy invite link** on a reachable server. Friends open the link, select a school and confirm the prefilled code. A localhost link works only on the host machine. The host starts the match and AI fills empty slots. For remote browser gamepad access, use HTTPS with WebSocket upgrades enabled at /arena. Static hosting or opening the file directly supports offline modes only.

A Dockerfile is also included. Build with `docker build -t moonfall .` and run with `docker run --rm -p 8080:8080 moonfall`. The server reads PORT, defaults to 8080 and exposes GET /health. The container serves the committed build.

![Meteor warnings in Caldera](docs/caldera.jpg)

## Presentation

- **The eclipse** — when the circle starts to close, a gong sounds and the light flares red. As the circle shrinks the arena slowly darkens toward blood-red dusk.
- **Final duel** — when only you and one rival are left in a full royale, a banner names your opponent and the music doubles its pulse.
- **Last Magus** — a won match ends in slow motion. Letterbox bars close in and the camera leans toward you as a shaft of moonlight falls on you. A loss gets the same pause and says who felled you.
- **Feel** — kills land with a brief hit-stop and a light burst on the victim. Damage numbers pop in, and heavy hits show larger and gold. Lost health leaves a pale trail on the vitality bar. Below 30% health the bar turns red and a heartbeat plays, quickening as health drains.
- **Sound** — every cast, hit, Nova, Blink, Crown and pickup is synthesised (`audio.js`) and runs through one compressed bus with a stone-hall reverb. Each arena has its own ambience (wind and bells, frost chimes, a breathing caldera), and the title screen has a quiet held chord.
- **Title** — motes drift up in the selected school's colour and stars sometimes fall behind the castle (`titlefx.js`). Menu items stagger in, and result cards take the tone of the outcome.
- **Rendering** — the High preset adds half-resolution bloom with hardware MSAA. Deck renders straight to the screen as before. Reduced-motion settings turn off camera shake, the outro lean and the menu animation.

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

### Shards, streaks and Moonsteps

Pale ward shards add a barrier of up to 40 that soaks damage. Swift shards quicken your steps. Kills within 12 seconds of each other build a streak. Combos in quick succession build a chain, and each link hits harder and charges the Crown faster. Blink just as a hostile bolt arrives for a Moonstep, which readies Blink again.

### Falling stars

Partway through a match a star falls on open ground, announced four seconds ahead. It hurts anyone under it and leaves a hoard of shards. Online rooms keep the original rules, without the new shards, stars, omens, elites, streaks, chains or Moonsteps.

### Omens

Skirmishes, hunts and trials can carry one omen. It binds every mage alike.

| Omen | Rule |
|---|---|
| Crimson Tide | Wounds you deal restore a fifth of the harm. Green shards heal half |
| The Hush | Learned moves return half as fast. Crowns charge twice as fast |
| Comet Night | Comets strike where magi linger, and stars fall more often |
| Mirror Sky | Bolts rebound once from pillars and the arena's edge |
| Turning Gale | A turning wind bends bolts and hurries those who walk with it |
| Harvest Moon | Shards grow all match long, and every fallen mage leaves two |

### Elite rivals

| Elite | Strength | Counter |
|---|---|---|
| Gilded | 35% more vitality and a richer hoard | Casts slowly |
| Frenzied | Faster casts and steps | 15% less vitality, and any slow calms it |
| Warded | A 40-point ward that returns after 7 seconds unharmed | Any elemental combo shatters it |

### Expert rivals

Turn on **Settings → Expert rivals** before starting a Skirmish or Eclipse Hunt. The setting stays on this device. You can finish a Hunt on its original rules even if you change the setting while paused. Expert Hunts have a separate high score. Training, the campaign, Daily trials and private rooms keep their own rules.

In standard solo fights, rivals pay closer attention to mages who land combos, dodge with Moonsteps and rack up kills. In Expert they start fast and bring talent bonuses to match yours. Watch for the expanding warning ring before a Worldshape cast. Get behind cover or leave the circle to interrupt the attack.

Expert rules apply to every mage. Healing restores half as much health and shields from defensive moves and runes last half as long. Guard still stops bolts, but fields and defensive pulses deal half damage through it. Save Blink to escape a dangerous field.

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

The phone HUD uses at least 16 CSS pixels for text. On narrow screens, move buttons and messages shift to leave the vitality bar and touch controls clear.

![Eclipse Hunt on a phone in landscape](docs/upgrade/phone-844.webp)

[Portrait view](docs/upgrade/phone-360.webp) · [Character texture comparisons](docs/character-standards.md#texture-review)

## Engineering

```sh
npm ci
npm run build
npm test
npm run browser
```

The build combines template.html, JavaScript and embedded assets into identical index.html and Moonfall.html files. Both pages use local model scripts. The build also writes a portable Moonfall-Eclipse.html with all scripts inline. Run `node capacity-test.js` for the full-room scripted round. Browser tests use Linux Chromium with software WebGL. The test build exposes scripted controls only during local testing. Run npm run build again after an interrupted test.

Run `node phone-test.js` to check phone layouts. Run `node tactician.mjs --build veteran --difficulty expert --games 12` for 12 simulated Skirmishes in each arena. Repeat with `--difficulty baseline` and `--difficulty standard` to compare the same seeds. Use `--help` for the other builds and individual Hunt rounds. The simulation reacts to attacks at 60 Hz. Treat the results as a stress test. Human win rates need playtesting.

The server owns the 60 Hz simulation, combat outcomes and placement. Clients send controls. The server broadcasts state at 20 Hz and the renderer interpolates player and spell positions. Rooms are held in memory on one server. There is no account system, global matchmaking, persistence across restarts or reconnect guarantee. Private codes are intended for friend groups. Public deployment still needs infrastructure, traffic testing and operational monitoring.

See [verification](VERIFICATION.txt), [the resource ledger](RESOURCES.md) and [credits](NOTICE). The game does not require neural models. The production experiments include inputs for ten external model projects. None has been run through model inference. Two Three.js asset catalogs remain reference-only. Steamworks integration and Steam Deck certification have not been completed.

## Optional production rebuilds

Run `node pack-mages.mjs /path/to/Aetherion/game/public/assets/characters` to rebuild the 15 sorcerers and three Wardens using Aetherion revision `43fcba61c7129601c3ac16d287016af95cbee4be`. The GLBs use Meshopt and WebP. Each sorcerer has nine clips and each Warden has seven. The game embeds the models and decoder for offline use.

After packing fresh models, run Blender 5.3.1 in this order: `blender -b -t 4 --python forge.py`, `blender -b -t 4 --python forge-armor.py` and `blender -b -t 4 --python forge-sheet.py`. Then run `node dress.mjs`, `node tailor.mjs` and `node brood.mjs`. The committed models already include these steps. [Character standards](docs/character-standards.md) lists the limits that character-standards-test.js checks. Run `node import-matrix.mjs /path/to/Ability-Matrix` against `cc2b508a51de1cf6ebcbc84c21962bcf24fb9f5d` to regenerate grimoire.json. Run `npm run build` after regenerating inputs.

The precomputed catalog, physics, navigation, noise and meshes are committed. Running node bake.js regenerates Jolt debris and Recast routes. The FastNoise2 C++ utility emits raw floats. fern.js expects a sibling repos/rootcause checkout in the parent directory. seal.py uses Sand3D with Python 3.11. stone.mjs is a recipe for the extracted Polyspoon toolkit with Three.js installed.

Run npm run capture for a 49-frame perspective take. Run python prepare.py with NumPy and FFmpeg to regenerate production/. The take uses a separate camera without the HUD. The offline experiments do not affect the game simulation.
