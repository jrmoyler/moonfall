"""Compare all ordered WebGL poses with their source artwork. Python, Pillow, NumPy."""
import csv
import hashlib
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

W, H = 160, 100
sheets = json.loads(Path("sheets.json").read_text())
yy, xx = np.indices((H, W))
# Ignore printed corner labels. The background contains dark blue perspective lines.
area = ~((xx < 24) & (yy < 22))
area &= ~(((xx < 6) | (xx >= W-6)) & ((yy < 6) | (yy >= H-6)))

def reference(img, grid, frame):
    x,y,dx,dy,w,h = grid
    x += (frame % 4) * dx
    y += (frame // 4) * dy
    crop = img.crop((x+16,y+15,x+w-16,y+h-15))
    pixels = np.asarray(crop.resize((W,H),Image.Resampling.LANCZOS))
    return pixels, (pixels.max(axis=2) >= 90) & area

def fingerprint(a):
    return hashlib.sha256(a.tobytes()).hexdigest()[:16]

def motion(rgb, previous):
    if previous is None:
        return ""
    return round(np.abs(rgb-previous).mean() / 255, 6)

def compare(directory, plate):
    with Image.open(plate["src"]) as source:
        img = source.convert("RGB")
    with Image.open(directory/(plate["id"]+".png")) as render:
        strip = np.asarray(render.convert("RGBA"))
    assert strip.shape == (H, W*16, 4)
    prev_src = prev_mesh = None
    for f in range(16):
        ref, a = reference(img, plate["grid"], f)
        sample = strip[:,f*W:(f+1)*W]
        mesh = sample[:,:,:3]
        b = (sample[:,:,3] >= 64) & area
        # Composite onto black to exclude transparent RGB from temporal distance.
        rgb = mesh.astype(np.int16)*(sample[:,:,3,None].astype(np.float32)/255)
        src = ref.astype(np.int16)
        union = a|b
        row = dict(id=plate["id"],frame=f+1,ref_pixels=int(a.sum()),mesh_pixels=int(b.sum()),
                   mask_iou=round((a&b).sum()/max(1,union.sum()),5),
                   mean_rgb_gap=round(np.abs(ref[a].mean(axis=0)-mesh[b].mean(axis=0)).mean()/255,5) if a.any() and b.any() else "",
                   ref_change=motion(src,prev_src),mesh_change=motion(rgb,prev_mesh),
                   ref_hash=fingerprint(ref),mesh_hash=fingerprint(sample))
        prev_src,prev_mesh = src,rgb
        yield row

if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Usage: python frame-audit.py RENDER_DIRECTORY OUTPUT.csv")
    rows = [r for s in sheets for r in compare(Path(sys.argv[1]),s)]
    assert len(rows) == 2464 and len({(r["id"],r["frame"]) for r in rows}) == 2464
    with open(sys.argv[2],"w",newline="") as out:
        writer = csv.DictWriter(out,fieldnames=rows[0].keys(),lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    for field in ("mask_iou","mean_rgb_gap","ref_change","mesh_change"):
        values=[r[field] for r in rows if r[field]!=""]
        print(field, "median",np.median(values),"mean",np.mean(values))
    for prefix in ("ref","mesh"):
        print(prefix,"empty",sum(r[prefix+"_pixels"]==0 for r in rows))
        counts = {s["id"]:len({r[prefix+"_hash"] for r in rows if r["id"]==s["id"]}) for s in sheets}
        print(prefix,"distinct within each sequence",sum(counts.values()),"incomplete", {k:n for k,n in counts.items() if n<16})
