# Moonfall • The Last Magus

[Store, bonds, ranked formats and Blender studies](docs/forge.md)

A browser battle royale by Collective AI Inc. Sixteen combatants enter a collapsing lunar observatory. Switch elements mid-fight, claim a seal while exposed, or blink past a rival and fire from two directions at once.

![Eclipse Hunt gameplay with a Frost Lance in flight](docs/hunt.jpg)

[Review all 722 inscriptions](docs/review/README.md) · [Element studies](docs/element-studies.png)

## Choose a hero and travel

[Android and iOS build instructions](mobile/README.md)

Play royale starts a three-part trial for each hero. Defeat a rival, claim a seal and cast Crown, then win a royale. Each feat pays once per hero at match end. You can finish multiple feats in one run. Earn 6, 12 and 24 moonstones to spend at the Observatory. Switch between the original painted sequence and the rotatable model with 3D view. Saved gear overrides each hero’s default companion, focus and glider.

[All nine heroes in combat](docs/painted/README.md)

![Hero selection and equipment](docs/hero-selection.jpg)

All nine B14 heroes are playable immediately. Select a thumbnail, choose a name or drag the hero to rotate. The previous 15 mages appear as rivals. Three schools are open initially. Five more unlock by finishing solo matches. **Creatures** opens all 24 playable forms. **Equipment** has 63 items across seven slots. **How to play** opens illustrated shortcuts and the complete controls.

**Grimoire** starts in catalog order. Search by number (for example, #722) or change sorting. Each inscription drives a timed arm gesture on the mage and a linked arena effect. These procedural motions combine 12 paths, six gestures, stroke counts and cadence with the existing combat shapes. The illustrated previews play one frame at a time in row order.

After a solo match, travel from Mooncourt through Rime Gardens and Caldera or replay the current realm. Your selected hero, bound inscriptions, saved gear and any explicit field encounter carry forward. Health and opponents reset each round. Hunt, Forty Nights, daily trials and private rooms keep their own rules.

On a controller, use LB/RB for heroes, left stick click for Grimoire and right stick click for equipment. Use the D-pad to select a slot and item, A to equip, Y to inspect and B to close. In the field guide use left/right to browse, A to enter solo, X to bind and Y to take a playable form.

## Painted heroes in the arena

Everything that fights now fights as its own illustration. Each 16-frame plate is cut into transparent frames (pedestal, backdrop and grid removed) and packed into `assets/sprite-*.webp`, 60 sheets in all:

- **Nine heroes.** Each hero is a camera-facing card standing on its boots. It idles on the calm frames and strides while running (the legs scissor and the cloak sways). On every cast it plays the plate's wind-up, release and follow-through, and Nova and Crown sweep the whole sequence. Hits flash it red, guard glows gold and defeat fades it out. It turns toward the aim with a quick card flip, and up or down aims skip the sideways beam frames.
- **Rivals.** Rivals without a hero of their own fight as the painted hero of their school, with a red ring (allies get a pale ring).
- **24 living forms.** Bosses, wildlife and familiars draw the exact attack and defeat frames the simulation asks for, at the size of the model they replace.
- **Arcane siege engines (B19).** Mana Mortar, Catapult, Trebuchet, Ballista, Siege Ram, Light Cannon, Bramble Golem, Chrono Mortar and Bastion Breaker. One engine is deployed in every field (matched to the realm in Hunt). Stand at it to crew it: it fires at the nearest rival within 15 units with its own after-effect, then reloads.
- **Traversal (B20).** Each blink plays the dash plate of the hero's element where the hero lands: Flame Dash, Frost Skate, Lightning Dash, Shadow Slip, Earth Slide or Bramble Grapple, Temporal Rewind, Celestial Leap and Arcane Blink.
- **Arena disasters (B21).** Every telegraphed strike in the simulation draws a disaster plate under the fighters, building to the strike and settling into its aftermath. Storms use the Lightning Typhoon, Caldera meteors the Meteor Shower or Volcanic Fissure, Warden strikes the Void Eclipse, and other strikes use the realm's disaster or the caster's school. This is render-only, so rooms and replays are unchanged.

![Painted heroes in combat](docs/painted-arena.jpg)
![Rivals, a crewed siege engine, a blink and disasters](docs/painted-field.jpg)

The 27 arena plates are registered in `sheets-arena.json`, apart from the 154 Field Guide sheets. Add `?art=3d` to the URL, or set `localStorage["moonfall.heroArt"] = "3d"`, to use the 3D reconstructions instead. The hero picker keeps its 3D view.

Regenerate the cut-outs with `python tools/painted-sprites/build_frames.py <sheet ids>` and then `python tools/painted-sprites/pack.py`. The tools need `rembg`, OpenCV and Pillow. `node sprite-browser.js` captures every hero idling, running and casting. `node painted-arena-browser.js` captures rivals, a siege engine, a blink and the disasters.

## Field Guide encounters

Open **Field kit** and select **Enter solo** to bring a specific subject into the arena. Search by name or sheet ID. A chosen boss or wild rival starts ahead of you. A selected site or pickup appears a few steps forward. Walk into range to use it. Familiar, glider and focus selections take effect on entry. Blink deploys the glider again. Focus items float beside the caster and modify combat stats.

**Play as** gives direct control of any of the 24 living forms in scored solo matches. Move, aim and cast as usual. Boss Nova calls a stronger version of that boss’s illustrated attack. Creature attacks lock their direction during wind-up and resolve on the contact pose. Cover, movement or a stun can interrupt them. Escape or the pause control suspends combat. Replay and travel keep the same form. A finish records placement, mastery and earned moonstones.

| Sheet groups | Independent models | Function |
| --- | ---: | --- |
| B03–B05 | 24 | Six bosses, nine wild rivals and nine allied familiars |
| B06, B10, B13 | 27 | Gliders, pickups and focus items |
| B01, B02, last three B03, B07, B11, B15–B18 | 67 | Traps, storms, cover, travel, wards, totems, objectives and workshops |

Use **Equip** to save a familiar, glider, focus, condition, bolt, Nova effect and mantle locally. Select the kit count in the guide to inspect or remove saved items. Enter solo overrides a matching slot for one encounter and its replays. Eclipse Hunt and Forty Nights use the saved kit and field encounters while keeping their own Wardens. Daily trials, private rooms and optional rune practice exclude the kit.

In a battle, move, cast, blink, use Nova and switch channels in any order. The five actions grant up to 25 Crown and one second of guard once per match. Conditions trigger every fourth successful nonlethal projectile hit, the equipped bolt appears on every primary cast and applies its secondary effect every fourth cast, Nova effects on Nova, and mantles at deployment.

Each of the 154 entries has a Three.js model or effect. **Compare** in the Field Guide shows the original frame beside the corresponding 3D pose. Drag the model to rotate and move the slider to inspect frames 1–16. The guide includes presentation bases and training targets. The arena uses live terrain and opponents. See the [frame comparison and full measurements](docs/frame-audit.md). The meshes are stylized reconstructions. Each uses a pigment ramp and relief sample from its own reference. Run `python patina.py` to regenerate those samples.

The nine heroes have default conditions, projectiles, Novas and mantle passives in solo, Hunt and Forty Nights. The school controls your three inscription bindings. Selecting a hero with a locked affinity keeps your active school. Gear overrides the matching technique without changing your hero. The 27 spell models appear on their actual combat triggers. Daily trials and private rooms retain the chosen appearance with their standardized rules.

| Hero | Condition | Signature cast | Nova |
| --- | --- | --- | --- |
| Pyromancer | Burn | Fireball | Meteor Cataclysm |
| Cryomancer | Freeze | Glacial Ice Spear | Glacial Tempest |
| Stormweaver | Shock | Lightning Bolt | Thunderstorm Tempest |
| Voidwalker | Silence | Abyssal Rift | Abyssal Singularity |
| Earthshaper | Venom | Bramble Spike | Bramble Overgrowth |
| Chronomancer | Enrage | Temporal Beam | Temporal Stasis |
| Necromancer | Drain | Spectral Death | Toxic Miasma |
| Lightbringer | Shield | Celestial Light | Divine Sanctuary |
| Windrunner | Stun | Cyclone Blast | Arcane Nova |

![Forest Elder Ent encounter](docs/field-battle.jpg)
![Frost Wyrm in scored solo](docs/live-wyrm.jpg) ![Equipped kit](docs/live-kit.jpg)

Run `npm test` for model, simulation and regression checks. To replay the two browser encounters run `node build.js test && node expedition-browser.js`, then restore the release with `npm run build`.

## Eight schools

![School selection and starter spells](docs/schools.jpg)

Choose a school on the title screen. The highlighted binding is your opening spell. Hold Cast, F or RT to advance its counter. Each time it fires you also trigger your wizard’s school passive. Switch channels to use the other two bindings. Tap any binding on the title screen to change it.

| School | Solo finishes | Inscription trigger |
| --- | ---: | --- |
| Frost | 0 | Slow nearby enemies for one second |
| Ember | 0 | Burn nearby enemies for one second |
| Storm | 0 | Recover 0.4 seconds of Blink |
| Tide | 1 | Remove slow and burn |
| Earth | 3 | Guard for 0.16 seconds |
| Nature | 5 | Heal 2 HP |
| Light | 8 | Gain 3 Crown charge |
| Void | 12 | Steal up to 5 charge from the nearest enemy within 10 metres |

Each school remembers its three bindings. Switching schools preserves your selected hero. Unlocks and ranks carry across schools. A completed solo battle counts even on defeat. Practice, private rooms and abandoned matches do not count. Previous solo finishes count automatically.

All 722 inscriptions can go in any channel. Match all three elements for 10% more inscription power. A pair plus a different element recovers 0.3 seconds of Nova cooldown per trigger. Three different elements earn 2 Crown charge per trigger. Empty slots disable this bonus. The Grimoire previews the change before you equip.

## Convergence and Echo Nova

- Land all three channels on the same rival. Each new channel gives you three seconds to land the next. Repeating one does not reset the timer. Convergence adds 18 damage, deals 12 to other rivals within four metres and refunds 1.5 seconds of Blink cooldown.
- Blink, then use Nova within 2.1 seconds to spend the echo. Its mint footprint covers 3.5 metres and deals 22 base damage. The main Nova takes priority in the overlap. Keep the echo instead if you want more mirrored shots.
- Three gold pips mean the next primary cast is empowered. Watch incoming arcs for a gold Nova return window or a mint perfect Blink window. Mint takes priority when both are available.
- Run `node build.js test && node vfx-browser.js /tmp/weave --weave` for the controlled gameplay captures. Run `npm run build` afterward to restore the production bundle.

## Feel pass: VFX, gameplay and impact

![A kill streak: soul pillars, shockwaves and scorch marks](docs/vfx-streak.jpg)

Every fight now reads louder without changing how the arena looks at rest.

**New VFX (render-only, `vfx.js`).** GPU particles solved in the vertex shader (14,000 light sparks and 3,000 smoke puffs, two draw calls). Bolt trails and muzzle flashes, impact sparks, Nova and meteor shockwaves, soul pillars on every death, scorch marks that glow and cool, chain lightning ribbons, burning meteors over pulsing telegraph discs, Crown openings, Warden wind-up implosions, Crown-ready and guard auras, low-vitality embers and a pool of flash lights. A post pass adds bloom, shockwave distortion, a light chromatic hit, school-coloured flashes, a hurt vignette and grain. The frame underneath is rendered exactly as before, so the authored colours stay intact.

**Impact.** Camera trauma shake and a zoom punch scale with distance to the hit. Solo play adds hitstop on your kills and slow motion on a perfect blink, second wind, a Warden kill and the final kill. Rooms never stretch the clock. _Reduce motion_ turns off shake, distortion and slow motion and softens flashes. Performance mode keeps particles at half rate and skips the post pass.

| Mechanic       | How it works                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Empowered cast | Every fourth primary cast is 50% stronger, 15% faster and pierces one rival                                              |
| Perfect blink  | Blink while an enemy bolt is closing within 2.1 m: 60% of the cooldown back, +20 Crown charge, a longer guard            |
| Clash          | Your bolts shoot rival bolts out of the air, +3 charge each. Empowered bolts keep going. Warden barrages can be cut open |
| Kill streak    | Kills within 5 s chain into Double eclipse, Triple eclipse, Moonfall and Godslayer, +10 charge per step                  |
| Second wind    | Once per match, dropping through 22% vitality grants 1.1 s of guard and clears slow and burn                             |

These apply to human mages only, so bots fight exactly as before. Like the rest of the simulation they run on the server in private rooms, and every effect has an id so solo and rooms draw the same moments.

![Perfect blink through an incoming bolt](docs/vfx-perfect-blink.jpg)
![Caldera meteors over their telegraphs](docs/vfx-meteors.jpg)

## Forty Nights

![Choosing a path on night one](docs/nights-map.jpg)

Choose **Forty Nights** on the title screen, or press N (Menu on a controller), to start a five-act odyssey. Each act ends with its Warden. Before every night, choose one of two or three paths:

| Path     | What happens                                                                                                            | Reward                               |
| -------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Skirmish | A full royale with one goal: reach the final few, defeat rivals, trigger reactions, claim seals, survive or deal damage | Embers                               |
| Trial    | The same, with two mutators                                                                                             | Embers and a relic from two          |
| Elite    | Two lesser Wardens share the arena. Slay both                                                                           | Embers and a relic from three        |
| Shrine   | No fight. Mend a moon, take a random relic, gain embers or trade a moon for a legendary choice                          | One gift                             |
| Vault    | No fight. Spend embers on relics, a spare moon or a new stock                                                           | Purchases                            |
| Warden   | The act's Warden, with four to seven techniques                                                                         | Embers and a rare or legendary relic |

The night ends as soon as you finish its goal. Falling before then costs a moon, and the same night returns with the same paths. Losing every moon ends the odyssey. Each new act restores one moon. The run is saved after every night, so **Continue** resumes it later.

![The Ashkeeper winding up at night eight](docs/nights-warden.jpg)

- **8 Wardens.** Ashkeeper, Hoarfrost Oracle, Cinder Matriarch, Gloam Sovereign and Selene Unbound guard the five acts. Nightweaver, Eclipse Regent and The Hollow Moon join them as Elites. Their techniques are radial volleys, spirals, barrages, fans, starbursts, meteor rings, eclipse rings, Crown fields and lunges. The HUD names each one during its wind-up.
- **40 relics.** 18 common, 14 rare and 8 legendary. They cover damage, cast speed, vitality, criticals, piercing bolts, lifesteal, thorns, extra Storm chains, longer Crowns, a bigger Nova, dodging, eclipse resistance and the four Eclipse Hunt relics.
- **20 mutators.** Glass Moon, Starfall, Stormfront, Drought, Bloodlust, Meteor Tempest, rival buffs and handicaps. Act four always adds Starfall. Act five adds Stormfront and one more.
- **Ascension 0 to 10.** Finishing Forty Nights unlocks the next level. Each one adds a rule, such as tougher rivals, one fewer moon, a faster circle or a mutator on every fight. At Ascension 10, Selene calls lightning.

## Observatory and feats

![Observatory talents](docs/nights-observatory.jpg)

Every solo match earns **moonstones** for kills, reactions, placement, wins and cleared goals. Wardens, acts and feats pay more. Spend them in the **Observatory** (O) across 12 talents with 41 ranks. Eight change combat in quick play, Eclipse Hunt and Forty Nights. Four improve Forty Nights runs only. Daily trials and private rooms ignore talents, so scores stay comparable.

**Feats** (K) lists 40 achievements with lifetime totals for matches, kills, reactions, damage, nights and Wardens slain.

## Grimoire

[Browse all 722 spell icons by element](docs/icons/README.md)

Choose a tile to inspect its artwork, rank and trigger. Use arrow keys to move between tiles or Page Up and Page Down to turn pages. Bumpers move a page on a controller. The name selector jumps directly to any entry in the current filter. A corner badge shows the rank of each unlocked inscription.

![The nine playable B14 heroes](docs/roster.webp)

The Grimoire and arena share the same hero model. Rotate the figure or switch to a close-up to inspect its hood, headpiece, shoulder armor and catalyst. Your hero selection persists across reloads and travel.

Open **Grimoire** on the title screen. Search all 722 entries by name or ID, or filter by school, family, element and ownership. Choose **Practice** to try a locked entry with full Crown charge in an unscored match. Esc, Menu or the touch pause button returns to the same entry. Practice does not change keys, ranks, scores or match history.

1. Start with three keys. **Unlock** spends one key, or four moonstones when out of keys. Each completed solo fight grants another key, including losses and individual Hunt or Forty Nights fights.
2. Pick Frost, Ember or Storm and select **Equip**. Each channel can hold any entry. **Clear slot** restores its standard kit. Your sorcerer, bindings and collection save in this browser with your existing Observatory progress.
3. Switch channels with Q, RB or Switch. Each slot retains its own primary cast countdown. Press **G**, **Y** or **Rune** to cast immediately for 25 Crown charge, resetting that countdown. Manual casts share a two-second cooldown.
4. Finish a solo fight to bank activations. Ranks 2 through 5 require 4, 12, 24 and 40 cumulative activations. Alternatively spend 4, 8, 12 or 16 moonstones to reach the next threshold. Each rank adds eight percentage points to base damage, healing, guard or echo duration as applicable. Rank 5 also removes one cast from the trigger interval.

**Daily trials** lend three rank-one entries on a UTC rotation. The Daily loan filter lists their channels. Trials keep your hero and use the starting channel’s default school. Activate a loan and finish the trial to keep it. This scoring format has its own personal best. **Private rooms** accept equipped catalog IDs and resolve their effects at rank one on the server. They do not award progression. Ownership is local and cannot be verified by the room host.

**Controller** Click the left stick to open the Grimoire. Change sorcerer with left or right, entries with up or down, pages with bumpers and slots with triggers. Y unlocks or upgrades, A equips, X clears, Menu starts practice and B closes.

The 722 inscriptions adapt Ability Matrix records into 19 arena patterns and 23 elemental shader motifs. The 184 Catalyst, Foundry and Metamorphosis records have explicit pattern assignments. Summons and gates prefer opposite flanks, falling back to the caster if neither side is clear. For example, convergence fires three schools together, counter removes nearby enemy shots, and worldshape places a persistent field. Elemental hits can also move targets, alter cooldowns or transfer charge. The source simulation and individual VFX graphs are not embedded. Different entries can play alike.

### Warden studies

These staged close-ups use the game renderer with a perspective camera. The normal camera and HUD are shown above.

| Ashkeeper                  | Nightweaver                 | Eclipse Regent              |
| -------------------------- | --------------------------- | --------------------------- |
| ![Drake](docs/warden1.jpg) | ![Spider](docs/warden2.jpg) | ![Wraith](docs/warden3.jpg) |

## Eclipse Hunt

Choose **Eclipse Hunt** on the title screen to take your mage through all three arenas, beginning with the selected one. Each round has 15 opponents including a Warden. Watch for the contracting orange ring, then dodge the radial volley or use Nova to return incoming bolts. The last survivor advances. A loss ends the run. Your best total stays on this browser when local storage is available.

After each of the first two wins, select a relic and confirm the next round. Both choices stay active in the final fight. Rivals start fresh each round.

| Relic        | Effect                                               |
| ------------ | ---------------------------------------------------- |
| Mirror choir | Two side bolts at 48% damage                         |
| Blood moon   | Restore 12 health on a combo and 20 on a kill        |
| Afterimage   | Two-second Blink cooldown and double echo damage     |
| Star eater   | Start with a full Crown and earn 35 charge per combo |

## Play

**Solo and daily trials** — Download the repository ZIP, extract it and open Moonfall.html in a WebGL 2 browser. Keep all five models-*.js files and the plates directory alongside it. For a single file, run `npm ci` and `npm run build`, then open Moonfall-Eclipse.html. No account or network is required. On Steam Deck, use a browser in Desktop Mode, a standard gamepad layout and the Deck graphics preset. The preset caps rendering at 960 pixels wide and disables dynamic shadows and the player light. Hardware testing remains outstanding.

**Private rooms** — Use Node 24 or newer. Run the following commands from the project directory.

```sh
npm ci --omit=dev
npm start
```

Open [localhost:8080](http://localhost:8080) and choose **Private room**. Leave the code blank to host. Use **Copy invite link** on a reachable server. Friends open the link, select a school and confirm the prefilled code. A localhost link works only on the host machine. The host starts the match and AI fills empty slots. For remote browser gamepad access, use HTTPS with WebSocket upgrades enabled at /arena. Static hosting or opening the file directly supports offline modes only.

A Dockerfile is also included. Build with `docker build -t moonfall .` and run with `docker run --rm -p 8080:8080 moonfall`. The server reads PORT, defaults to 8080 and exposes GET /health. The container serves the committed build.

![Storm mage in Mooncourt](docs/storm.jpg)

## Combat

Hold fire for repeated casts. Each primary hit marks an opponent for three seconds. Hit that target with another element before the mark fades. The order is up to you.

| Pair          | Reaction       | Effect                                             |
| ------------- | -------------- | -------------------------------------------------- |
| Frost + Ember | Thermal shock  | 14 extra damage                                    |
| Frost + Storm | Conductive ice | Brief stun and 6 extra damage                      |
| Ember + Storm | Plasma flare   | 8 extra damage and a blast that hits nearby rivals |

Blink leaves a double for 2.1 seconds. It echoes your primary casts at reduced strength. Nova pushes opponents away and grants a brief shield. Within five metres it clears hostile bolts. Incoming bolts within 2.8 metres are sent back toward the original caster for 26 damage in your current school. It deals extra damage against burning, slowed or electrically charged-ground targets.

Gold shards increase damage up to rank five. Green shards restore 34 health. Deal damage or hold a gold seal uncontested for 1.25 seconds to fill your Crown meter. Your current school determines which three-second field you unleash.

| School | Primary                            | Crown                                             |
| ------ | ---------------------------------- | ------------------------------------------------- |
| Frost  | Frost Lance slows movement         | Glacial Crown slows and intercepts incoming bolts |
| Ember  | Solar Lash burns                   | Pyre Crown deals intense repeated damage          |
| Storm  | Storm Lance chains between enemies | Tempest Crown pulses lightning through groups     |

## Arenas and modes

- **Mooncourt** has concentric stone cover and four contested seals.
- **Rime Gardens** rotates the cover layout. Frozen pools accelerate movement and amplify Storm.
- **Caldera** opens lanes through weaker cover. Red warning circles mark incoming meteor strikes.
- **Daily trial** seeds the arena and opposition from the UTC date. Score combines placement, damage, eliminations and combos. Best scores and victory totals are saved locally when storage is permitted.

## Controls

| Action                    | Keyboard and mouse   | Standard gamepad                  |
| ------------------------- | -------------------- | --------------------------------- |
| Choose school             | Left / right         | LB / RB or D-pad left / right     |
| Choose arena              | Up / down            | D-pad up / down                   |
| Play / confirm            | Enter                | A                                 |
| Eclipse Hunt              | H                    | RT on title                       |
| Choose relic              | Up/down then Enter   | D-pad up/down then A              |
| Forty Nights              | N                    | Menu on title                     |
| Observatory / Feats       | O / K                | Pointer                           |
| Daily trial               | T                    | X on title                        |
| Private room on server    | P                    | LT on title                       |
| Guide                     | How to play          | Y on title                        |
| Move                      | WASD                 | Left stick                        |
| Aim and cast              | Mouse and left click | Right stick and RT                |
| Auto-target               | Hold F               | Hold RT with centered right stick |
| Switch channel            | Q / Shift+Q          | RB / LB                           |
| Blink                     | Space                | B                                 |
| Nova                      | E                    | X                                 |
| Crown                     | R                    | LT                                |
| Pause solo / leave online | Esc                  | Menu                              |
| Change quality            | Title button         | View on title                     |
| Toggle sound              | M                    | Title button with pointer         |

On touch, drag on the left and hold Cast to auto-target. Landscape is recommended. In the lobby, X adds a digit, up/down changes it and Y removes it. A confirms. In a live room the match continues while the leave prompt is open. A disconnected mage passes to AI control. Before a match, hosting transfers to the next connected player.

## Engineering

```sh
npm ci
npm run build
npm test
npm run browser
```

The build combines template.html, JavaScript and embedded assets into identical index.html and Moonfall.html files. Both pages use local model scripts. The build also writes a portable Moonfall-Eclipse.html with all scripts inline. Run `node capacity-test.js` for the full-room scripted round. Browser tests use Linux Chromium with software WebGL. The test build exposes scripted controls only during local testing. Run npm run build again after an interrupted test.

The server owns the 60 Hz simulation, combat outcomes and placement. Clients send controls. The server broadcasts state at 20 Hz and the renderer interpolates player and spell positions. Rooms are held in memory on one server. There is no account system, global matchmaking, persistence across restarts or reconnect guarantee. Private codes are intended for friend groups. Public deployment still needs infrastructure, traffic testing and operational monitoring.

See [verification](VERIFICATION.txt), [the resource ledger](RESOURCES.md) and [credits](NOTICE). The game does not require neural models. The production experiments include inputs for ten external model projects. None has been run through model inference. Two Three.js asset catalogs remain reference-only. Steamworks integration and Steam Deck certification have not been completed.

## Optional production rebuilds

Run `node pack-mages.mjs /path/to/Aetherion/game/public/assets/characters` to rebuild the 15 sorcerers and three Wardens using Aetherion revision `43fcba61c7129601c3ac16d287016af95cbee4be`. The GLBs use Meshopt and WebP. Each sorcerer has nine clips and each Warden has seven. The game embeds the models and decoder for offline use.

After packing fresh models, run `node tailor.mjs assets assets` once. The committed models already include this step. Run `blender -b -t 4 --python forge.py` and `blender -b -t 4 --python forge-armor.py` to regenerate school headgear and armor. Run `node import-matrix.mjs /path/to/Ability-Matrix` against `cc2b508a51de1cf6ebcbc84c21962bcf24fb9f5d` to regenerate grimoire.json. Run `npm run build` after regenerating inputs.

The precomputed catalog, physics, navigation, noise and meshes are committed. Running node bake.js regenerates Jolt debris and Recast routes. The FastNoise2 C++ utility emits raw floats. fern.js expects a sibling repos/rootcause checkout in the parent directory. seal.py uses Sand3D with Python 3.11. stone.mjs is a recipe for the extracted Polyspoon toolkit with Three.js installed.

Run npm run capture for a 49-frame perspective take. Run python prepare.py with NumPy and FFmpeg to regenerate production/. The take uses a separate camera without the HUD. The offline experiments do not affect the game simulation.

### Character production

[Nine hero close-ups](docs/faces.webp) · [Full roster](docs/roster.webp)

To regenerate rival head data, use the MakeHuman revision in NOTICE and unpack ara3d-data 1.3.0. With Python, NumPy, OpenCV and Pillow installed, run
`python sculpt.py /path/to/makehuman/data /path/to/package/assets/web/textures`.
The script crops the face textures, paints anatomical details in UV space, and packs a common index buffer with individual vertex positions. The resulting heads follow the head joint. They have separate eyes but no expression rig. The four long fingers share a control on the inherited hands.

Run `node build.js test`, then `node portrait-test.js --faces` and `node portrait-test.js` for the two sheets. Restore the standalone release with `node build.js`.

Production references

- [Epic's digital humans](https://dev.epicgames.com/documentation/en-us/unreal-engine/digital-humans?application_version=4.27) informed the separate skin and eye materials.
- [Two-bone IK](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-blueprint-two-bone-ik-in-unreal-engine) informed cast reach and elbow placement.
- [Riot's gameplay clarity guidance](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) informed local particle attenuation. The mask approximates the player with an ellipse and may soften adjacent particles.
