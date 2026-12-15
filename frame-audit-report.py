"""Generate the audit report from measured frame records."""
import csv
import json
from pathlib import Path
from statistics import median

sheets=json.loads(Path("sheets.json").read_text())
def read(name):
    with open("docs/"+name+".csv") as file:
        rows=list(csv.DictReader(file))
    assert [(r['id'],int(r['frame'])) for r in rows]==[(s['id'],f) for s in sheets for f in range(1,17)]
    return rows

before=read("frame-audit-baseline")
after=read("frame-audit")
assert all(a["ref_hash"]==b["ref_hash"] for a,b in zip(before,after))

def mid(rows,field):
    values=[float(r[field]) for r in rows if r[field]]
    return f"{median(values):.5f}" if values else "n/a"

def counts(rows):
    hashes={}
    for r in rows:
        hashes.setdefault(r['id'],set()).add(r['mesh_hash'])
    return [len(h) for h in hashes.values()]

def metric(rows):
    n=counts(rows)
    return [sum(n), n.count(16), n.count(1), sum(int(r["mesh_pixels"])==0 for r in rows),
            mid(rows,"mask_iou"),mid(rows,"mean_rgb_gap"),mid(rows,"mesh_change")]

lines=["""# Ordered frame comparison

This audit pairs each of the 154 original illustrations with its corresponding Three.js model. Each sequence has 16 ordered samples, giving 2,464 comparisons per revision. The renderer calls the game’s model factory and pose function in an isolated, lit WebGL scene. These are controlled model captures. The current guide pose includes presentation plinths, training targets and hero projectiles for the relevant illustrations. These contribute to the measured silhouette, color and motion. Live arena lighting, camera movement, collisions, particles and HUD compositing fall outside this test.

[Current measurements](frame-audit.csv) · [Baseline measurements](frame-audit-baseline.csv)

| Measurement | Baseline b7f484d | Current |
| --- | ---: | ---: |"""]
labels=["Distinct mesh images summed over sequences","Sequences with 16 distinct images","Static sequences","Frames with empty mesh masks","Median foreground overlap (IoU)","Median foreground color gap","Median change from preceding mesh frame"]
for label,b,a in zip(labels,metric(before),metric(after)):
    lines.append(f"| {label} | {b} | {a} |")
lines.append(f"""
Median change between adjacent illustration frames is {mid(after,"ref_change")}. Changes can reflect lighting, effects, camera differences in the artwork or a subtle movement. Distinct pixel hashes alone cannot establish pose fidelity or perceptible animation.

## Results by subject

Each row gives the count of supported subjects, how many produced 16 distinct images, and current medians across their frames.

| Subject | Models | All distinct | Overlap | Color gap | Art change | Mesh change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |""")
for category in dict.fromkeys(s['category'] for s in sheets):
    ids={s['id'] for s in sheets if s['category']==category}
    subset=[r for r in after if r['id'] in ids]
    values=" | ".join(mid(subset,k) for k in ("mask_iou","mean_rgb_gap","ref_change","mesh_change"))
    lines.append(f"| {category} | {len(ids)} | {counts(subset).count(16)} | {values} |")
lines.append("""
## Inspect first

These five sequences have the lowest median overlap. Check the missing or extra parts of the silhouette, viewpoint and ground treatment against the source before drawing conclusions.
""")
def overlap(s):
    return float(mid([r for r in after if r["id"]==s["id"]],"mask_iou"))
for s in sorted(sheets,key=overlap)[:5]:
    lines.append(f'- {s["id"]} · {s["title"]} · {overlap(s):.5f}')
lines.append("""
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
""")
Path("docs/frame-audit.md").write_text("\n".join(lines))
