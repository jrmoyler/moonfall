# Ordered frame comparison

This audit pairs each of the 154 original illustrations with its corresponding Three.js model. Each sequence has 16 ordered samples, giving 2,464 comparisons per revision. The renderer calls the game’s model factory and pose function in an isolated, lit WebGL scene. These are controlled model captures. The current guide pose includes presentation plinths, training targets and hero projectiles for the relevant illustrations. These contribute to the measured silhouette, color and motion. Live arena lighting, camera movement, collisions, particles and HUD compositing fall outside this test.

[Current measurements](frame-audit.csv) · [Baseline measurements](frame-audit-baseline.csv)

| Measurement | Baseline b7f484d | Current |
| --- | ---: | ---: |
| Distinct mesh images summed over sequences | 2253 | 2464 |
| Sequences with 16 distinct images | 139 | 154 |
| Static sequences | 13 | 0 |
| Frames with empty mesh masks | 0 | 0 |
| Median foreground overlap (IoU) | 0.44113 | 0.45734 |
| Median foreground color gap | 0.11993 | 0.09250 |
| Median change from preceding mesh frame | 0.01120 | 0.01671 |

Median change between adjacent illustration frames is 0.05930. Changes can reflect lighting, effects, camera differences in the artwork or a subtle movement. Distinct pixel hashes alone cannot establish pose fidelity or perceptible animation.

## Results by subject

Each row gives the count of supported subjects, how many produced 16 distinct images, and current medians across their frames.

| Subject | Models | All distinct | Overlap | Color gap | Art change | Mesh change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Structures | 1 | 1 | 0.44583 | 0.12141 | 0.04650 | 0.00290 |
| Hazards | 9 | 9 | 0.49474 | 0.16604 | 0.05578 | 0.01407 |
| Bosses and storms | 9 | 9 | 0.41204 | 0.08578 | 0.06921 | 0.01613 |
| Wildlife | 9 | 9 | 0.31573 | 0.06836 | 0.06020 | 0.02224 |
| Familiars | 9 | 9 | 0.50392 | 0.07761 | 0.06766 | 0.01992 |
| Gliders | 9 | 9 | 0.41877 | 0.06626 | 0.07502 | 0.03633 |
| Fortifications | 9 | 9 | 0.50639 | 0.11428 | 0.05068 | 0.01960 |
| Conditions | 9 | 9 | 0.32119 | 0.06840 | 0.05521 | 0.02110 |
| Projectiles | 9 | 9 | 0.61455 | 0.08370 | 0.04944 | 0.01565 |
| Loot | 9 | 9 | 0.41592 | 0.08126 | 0.05766 | 0.01381 |
| Movement | 9 | 9 | 0.53656 | 0.13720 | 0.05233 | 0.00983 |
| Area spells | 9 | 9 | 0.29995 | 0.07142 | 0.07462 | 0.02060 |
| Focus items | 9 | 9 | 0.40090 | 0.07384 | 0.05334 | 0.01641 |
| Wizards | 9 | 9 | 0.38353 | 0.10482 | 0.06172 | 0.02005 |
| Wards | 9 | 9 | 0.60716 | 0.08429 | 0.05329 | 0.02376 |
| Totems | 9 | 9 | 0.50709 | 0.09689 | 0.05965 | 0.01252 |
| Objectives | 9 | 9 | 0.54605 | 0.08439 | 0.06288 | 0.00701 |
| Workshops | 9 | 9 | 0.50995 | 0.16156 | 0.05645 | 0.00890 |

## Inspect first

These five sequences have the lowest median overlap. Check the missing or extra parts of the silhouette, viewpoint and ground treatment against the source before drawing conclusions.

- B13_01 · Archmage's Arcane Staff · 0.20153
- B12_08 · Bramble Overgrowth · 0.25202
- B10_04 · Meteor Supply Shard · 0.25271
- B04_02 · Thornwood Sproutling · 0.25514
- B12_05 · Abyssal Singularity · 0.25780

## Method and limits

- Each source uses the measured row-major crops from `sheets.json` with the same 16-pixel horizontal and 15-pixel vertical insets as the guide. Lanczos resizing brings each crop to 160 × 100. The frame column starts at 1. The pose sampler uses indices 0 through 15.
- A fixed orthographic view fits the union of each model’s 16 poses to 92% of the limiting dimension. Elevation is 0.53 radians and yaw is 0.28 radians by default. Groups B03, B04, B05 and B14 use −0.85, B09 uses −1.12 and B13 uses −0.80 except B13_01 and B13_02 at −0.22. The fit stays fixed within a sequence and is recomputed per revision.
- The reference mask selects pixels whose brightest channel reaches 90/255. Rendered coverage uses alpha of at least 64/255. Both masks omit printed corners. The reference mask can include bright stands, shadows, effects and background lines or miss dark clothing. Mask overlap is intersection divided by union, where 1 means identical masks.
- Color gap is the average absolute difference between the two foreground mean RGB triplets divided by 255. Lower values mean closer average colors. Matching averages can conceal different materials and local details. Empty masks leave this value blank.
- Change is mean absolute RGB change across the full frame divided by 255, with mesh transparency composited on black. The first frame of each sequence has no preceding sample. Source numbers and scenery can also contribute to this metric.
- Hashes are the first 16 hex digits of SHA-256 over the resized source RGB and the rendered RGBA bytes. Browser, driver or library changes may affect rasterization. No visual approval threshold is inferred from any of these measures.

## Reproduction

Use the repository’s Node dependencies, Python 3, Pillow and NumPy. The recorded renderer ran Chromium 158.0.8127.0 with SwiftShader. Keep the intermediate PNG strips outside the served game.

```sh
node frame-audit.js /tmp/moonfall-poses
python frame-audit.py /tmp/moonfall-poses docs/frame-audit.csv
python frame-audit-report.py
```

For the baseline, use the models at commit `b7f484d` with the same audit scripts and the original fallback in `reference-pose.js`. At frame index f this calls tick with time f/10, movement sin(πf/15) and cast intensity equal to movement squared. The baseline measurements remain in the separate CSV. To repeat the baseline capture from the repository root, use this temporary directory.

```sh
base=$(mktemp -d)
git archive b7f484d | tar -x -C "$base"
ln -s "$PWD/node_modules" "$base/node_modules"
cp frame-audit*.js "$base/"
cat > "$base/reference-pose.js" <<'JS'
export function poseReference(root,id,f) {
  const move = Math.sin(Math.PI*(f/15))
  root.userData.tick(f/10,move,move**2)
}
JS
(cd "$base" && node frame-audit.js "$base/poses")
python frame-audit.py "$base/poses" "$base/results.csv"
```
