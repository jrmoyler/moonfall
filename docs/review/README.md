# Moonfall visual review

**AAA approval withheld.** Six reviewers split the 722 entries into consecutive groups and inspected controlled stills. They could see repeated silhouettes, bright overlapping bolts and effects that disappeared between launch and impact. Corrective work added contact bursts, changed dark ink levels, separated shield designs and moved echoes to an open flank. The sheets below show the revised output. The follow-up review covered selected cases only.

[Live Hunt capture](../hunt.jpg) · [Element studies](../element-studies.png) · [Per-entry results](results.json)

## Results

All 722 triggers produced a visible difference from the baseline. The smallest difference was 47 pixels for Apsis Needle at contact. The 722 samples produced 676 distinct RGB frames. In 38 groups, 84 inscriptions shared a frame with another entry. These matches are leads for further art review. Different timing or damage can produce identical stills.

## Reading the sheets

Each number is the zero-based position in grimoire.json. The results file maps it to a stable UID. A primary frost shot is present by design. The inscription augments that shot. The camera, player, target and simulation time stay fixed so similar effects can be compared. Text and health overlays are omitted from these captures.

A seeded Mooncourt match runs for 14 simulation ticks at 60 Hz with the inscription primed. The renderer samples the scene at 384 × 216 in Deck quality using Chromium software WebGL. The rig and camera are settled before sampling. Each needle gets a second frame at tick 9 to catch it before it hits.

| Flight and contact | Entries |
| --- | --- |
| [Needles 1–10](needles-1.webp) | First ten in catalog order |
| [Needles 11–20](needles-2.webp) | Next ten |
| [Needles 21–29](needles-3.webp) | Remaining nine |

## All inscriptions

- [000–029](000.webp)
- [030–059](030.webp)
- [060–089](060.webp)
- [090–119](090.webp)
- [120–149](120.webp)
- [150–179](150.webp)
- [180–209](180.webp)
- [210–239](210.webp)
- [240–269](240.webp)
- [270–299](270.webp)
- [300–329](300.webp)
- [330–359](330.webp)
- [360–389](360.webp)
- [390–419](390.webp)
- [420–449](420.webp)
- [450–479](450.webp)
- [480–509](480.webp)
- [510–539](510.webp)
- [540–569](540.webp)
- [570–599](570.webp)
- [600–629](600.webp)
- [630–659](630.webp)
- [660–689](660.webp)
- [690–719](690.webp)
- [720–721](720.webp)

## Validation scope

The changed count compares RGB pixels with the same shot without an inscription. Each pixel counts if the sum of the absolute differences across the channels exceeds 45. Fewer than 10 pixels triggers an investigation. The SHA-256 value covers the uncompressed RGB frame before WebP conversion. The identicalTo list reports exact matches only. Different hashes can still look alike.

No frame count, pixel threshold or shader compilation result awards a visual grade. Full approval still needs motion review through windup, impact and decay, multi-cast readability and sustained frame times on physical target devices.

## Reproduction

Run from the repository root after installing dependencies with Node 24.

```sh
npm test
node element-test.js
node build.js test
node art-check.js
node visual-test.js
node review-sheets.js
npm run build
```

## Matching frames

- 27 Arc Relay, 387 Neural Thunder Grid
- 31 Ash Shutter, 41 Backdraft Reprisal
- 50 Bellwether Seam, 173 Echo Bridge
- 59 Blight Territory, 656 Twelvefold Blight
- 73 Briar Retribution, 499 Root Sieve
- 82 Camera Obscura, 253 Heliograph Relay, 331 Luxweaver
- 85 Capillary Chain, 381 Nautilus Wake
- 88 Carrier Current, 291 Jetstream Loom
- 89 Cartwheel Galaxy, 254 Heliopause Sail
- 103 Chimney Swift, 559 Skipping Brand
- 136 Counterweight Court, 625 The Inverted Expanse
- 137 Court Of Eaves, 622 The Endless Dusk
- 139 Crimson Archon, 516 Sanguine Apotheosis
- 156 Dissonance Break, 397 Null Beat, 466 Quarter Rest
- 165 Drone Fabrication, 534 Service Swarm
- 185 Eternal Second, 489 Rewind Loop
- 203 Feedback Execution, 241 Grounding Comb
- 215 Fuel Draft, 283 Infernal Circuit
- 218 Fulgur Kite, 597 Stormstitch
- 279 Impossible Stair, 418 Painted Ladies
- 292 Jetstream Province, 511 Sailing Cathedral
- 297 Kinetic Bulwark, 388 Newtonian Judgment, 447 Pressure Door
- 310 Late Bolt, 526 Second Self
- 315 Lee Notch, 522 Scent Shear, 673 Vacuum Riposte
- 327 Living Rubric, 438 Pilgrim Stair
- 341 Marrow Lamprey, 476 Red Seamstress
- 352 Matchbook Requiem, 562 Slag Ladle
- 354 Mercy Seat, 532 Seraphic Judgment
- 368 Missing Carriage, 385 Negative Keel
- 373 Monolith Cascade, 498 Roche Limit, 641 Tidal Terrace
- 399 Null Verdict, 507 Rune Erasure
- 427 Penumbra Sheet, 660 Umbral Guillotine
- 461 Pulsar Lash, 478 Redshift Lance
- 509 Runic Compiler, 576 Spell Weave
- 518 Sap Splint, 608 Symbiosis, 621 The Elderwild Avatar, 654 Triage Moss
- 549 Sigil Interception, 663 Unbinding
- 567 Sluice Return, 665 Undertow Recall, 666 Undertow Reversal
- 612 Talus Zipper, 710 Walking Trilithon
