# Resource ledger

All 41 requested entries are tracked here. A port means selected math or data was adapted to JavaScript. The native application or model is not running in the browser. NOTICE contains credits and license texts.

## Five supplied repositories

| Repository and revision | Shipped scope |
|---|---|
| [Ability Matrix](https://github.com/jrmoyler/Ability-Matrix) cc2b508 | The 722 Ascendant records supply the Grimoire, with labels and cast parameters from the four preset catalogs where available. Six catalog records in catalog.json supply primary spell data and Crown labels and radii. Spell simulation and effects are local implementations. |
| [Character Forge](https://github.com/jrmoyler/charcater-forge) 1da1a15 | Names and heights for all 15 sorcerers. Aetherion 43fcba61 supplies all 15 sorcerer rigs, drake-oath-01, spider and wraith-oath-09. Moonfall adds joint-following Blender hats, animated brocade cloaks and GLSL effects. |
| [Combat Dynamics](https://github.com/jrmoyler/combat-dynamics) 3e82488 | combat.js supplies swept segment collision, clamping and casting pose interpolation. |
| [Arsenal Forge](https://github.com/jrmoyler/Aresenal-Forge) 651e380 | Crystal staff LOD2 GLB on animated casting arm. |
| [Biome Triad](https://github.com/jrmoyler/biome-triad) 6ef756e | surface/ simulates terrain impacts. Ice affects speed and charge affects Nova. |

## Production assets and code

| Resource | Result |
|---|---|
| [MotionBricks](https://github.com/NVlabs/motionbricks) | Critical spring port in adapt.js drives follow camera. No learned inference or evaluation motion data. |
| [Scenario](https://huggingface.co/datasets/scenario-labs/3d-collection) | Crystalline phoenix circling the arena, reduced from 8.29 MB to 85 KB. |
| [wrong.systems](https://wrong.systems/) | Rootcause WASM 3c993c5 generated the seed-42 fern. |
| [Ultra Water](https://github.com/Humpalumps/Ultra-Water) 30ea65e | JONSWAP peak frequency drives original shoreline shader. No FFT ocean. |
| [Codevember](https://github.com/acher249/codevember-2026) | Day 5 Moss, cliff_diff_1k.jpg composited into stone. |
| [Crucible](https://github.com/codepawl/crucible) | CC0 teal-orange lookup table sampled for arena tiles. |
| [Kenney](https://kenney.nl/assets) | UI SFX click2.wav from Calinou/kenney-ui-audio 8c3d81b. |
| [Aquarium](https://cda-social.github.io/aquarium/models-gallery.html) | CC0 red bee shrimp circles the shoreline. |
| [Sakuga](https://github.com/kanaworksai-hue/kanaworks-sakuga-vfx) | MIT frameAt code clocks Jolt debris. No restricted art sheets. |
| [Sand3D](https://github.com/Sandflow-ai/sand3d) | Custom drilled gold seal plates exported with Blender via seal.py. |
| [ABO GLB](https://huggingface.co/datasets/codepawl/abo-glb) | Stone & Beam lantern B07JXZRQHL around the rim. |
| [3DAssets](https://3dassets.dev/assets) | Goat willow 3793. |
| [Polyspoon](https://polyspoon.com/) | Woodland Workshop toolkit, customized boulder recipe seed 226. |
| [Polyfork](https://polyfork.dev/) | Stone Moon Gate, four arches. |
| [Edo Village](https://threejsassets.com/packs/edo-village) | **Reference only.** No licensed pack download available. Tiered roofs are original meshes. |
| [Three.js Assets free](https://threejsassets.com/assets/free) | **Catalog only.** No authenticated asset download. No files from this service are bundled. |

## Engineering tools

| Source | Actual contribution |
|---|---|
| [Jolt](https://github.com/jrouwe/JoltPhysics) | jolt-physics WASM in bake.js simulated 16 colliding fragments for 54 frames. |
| [Terrain3D](https://github.com/TokisanGames/Terrain3D) | Adapted two-scale macro variation for floor tint. |
| [Material Maker](https://github.com/RodZill4/material-maker) | Bricks node default bevel, offset and mortar in bricks.json drive radial paving. |
| [Effekseer](https://github.com/effekseer/Effekseer) | Cubic-out easing port for expanding spell effects. |
| [Voxel Tools](https://github.com/Zylann/godot_voxel) | Smooth union SDF port for leaf litter mask. No voxel terrain engine. |
| [Recast](https://github.com/recastnavigation/recastnavigation) | WASM bake of spawn paths around initial cover. Steering and avoidance are local. |
| [ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | Scalar rest-pose threshold blending port for torso lean. |
| [The Forge](https://github.com/ConfettiFX/The-Forge) | Particle size envelope adapted from ParticlePacking.h.fsl. |
| [meshoptimizer](https://github.com/zeux/meshoptimizer) | GLTF Transform simplification of imported meshes. |
| [FastNoise2](https://github.com/Auburn/FastNoise2) c35d604 | Compiled Perlin field, seed 726, used for stone coloration. |

## Neural production experiments

These are prepared inputs and schema references only. No inference or compatibility with a live model was verified. All ten remain outstanding as model integrations. The machine had no NVIDIA device. No private gameplay has been sent to a service.

| Project | production/ output and open work |
|---|---|
| [Matrix-Game 4](https://github.com/SkyworkAI/Matrix-Game/tree/main/Matrix-Game-4) | matrix-game/lowpoly.mp4 for offline rendering. Castle checkpoint is scene-specific. |
| [LingBot-World v2](https://github.com/Robbyant/lingbot-world-v2) | lingbot-v2/ example image, camera poses, intrinsics, forward WASD and neutral auxiliary arrays. Verify timing and action semantics with inference code. |
| [WorldPlay](https://github.com/Tencent-Hunyuan/HY-WorldPlay) | worldplay/pose.txt uses forward pose string over 12 latent steps. |
| [HunyuanWorld](https://github.com/Tencent-Hunyuan/HunyuanWorld-1.0) | hunyuanworld/panogen.txt and shared starting image for panorama generation. |
| [DIAMOND](https://github.com/eloialonso/diamond/tree/csgo) | diamond/episode.npz is a custom episode log with forward, cast, blink, nova, HP and kills. Requires a custom environment, loader and training. Existing pretrained game weights cannot simulate Moonfall. |
| [Helios](https://github.com/PKU-YuanGroup/Helios) | helios/input.mp4 is a 24 fps transcode for video conditioning. |
| [Yume](https://github.com/stdstu12/YUME) | yume/jpg, caption and camera-local movement labels calculated from consecutive poses. |
| [LongLive](https://github.com/NVlabs/LongLive) | longlive/prompts.txt supplies three sequential scene prompts. |
| [Lyra 2](https://github.com/nv-tlabs/lyra/tree/main/Lyra-2) | lyra2/first_frame.png, captions.json and trajectory.npz. Camera transform inversion verified for all frames. |
| [GameCraft](https://github.com/Tencent-Hunyuan/Hunyuan-GameCraft-1.0) | gamecraft/args.txt supplies reference image, prompt and forward control arguments for the external runner. |

## Moonfall artwork and multiplayer

The title painting and astrolabe floor are original generated artwork. The floor is blended into the procedural paving. WebSocket rooms use the ws package under its MIT license. All game rendering runs in the browser. Online matches run the same simulation on the Node host.

## Illustrated field guide

The final 154 image entries in the supplied [AI Wizard Asset Sheet conversation](https://share.gemini.google/DTQMcGJceGJK) run from Bio-Healing Sanctuary through Aetheric Workbench. The originals in plates/ are unchanged 2336 × 1752 WebP files. Each has a smaller -t.webp browser thumbnail. Ship the plates directory beside the HTML and model scripts. The Node server and container include these paths.

sheets.json stores each plate's title, category, paths and grid in source pixels [left, top, column stride, row stride, cell width, cell height]. The guide reads 16 frames in row-major order. The spellbook links each rune by shape and element to related art. Invoking a rune briefly animates its HUD slot. This is reference and HUD artwork. It does not alter simulation stats, replace 3D rigs or grant new powers.

Run node plates-test.js to check the files, crop bounds and spell coverage.
