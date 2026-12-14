"""Pick one consistent guide viewpoint for each 16-frame action. Do not change live aim."""
import json,sys,runpy,shutil
from pathlib import Path
from statistics import mean
from PIL import Image
from functools import lru_cache
audit=runpy.run_path("frame-audit.py")
load=Image.open
@lru_cache(1)
def source(p):return load(p).convert('RGB')
Image.open=lambda p:source(p).copy() if str(p).endswith('.webp') else load(p)
angles={}
base=Path(sys.argv[1])
for sheet in audit['sheets']:
    name=sheet['id']+'.png'
    paths=[base]+[Path(path) for path in sys.argv[2:] if (Path(path)/name).is_file()]
    if len(paths)==1:continue
    def quality(path):
        rows=list(audit['compare'](path,sheet))
        return mean(r['mask_iou']-.15*(r['mean_rgb_gap'] or 1) for r in rows)
    best=max(paths,key=quality)
    if best!=base:angles[sheet['id']]=float(best.name.removeprefix('yaw'))
Path('forge-angles.json').write_text(json.dumps(angles,indent=2)+'\n')
print("Updated guide angles",len(angles))
