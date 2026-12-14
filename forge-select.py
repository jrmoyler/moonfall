"""Compare 16 poses for each geometry variant. Prefer silhouettes and avoid dye regressions."""
from pathlib import Path
import runpy,json,sys,csv
import numpy as np
audit=runpy.run_path("frame-audit.py")
from functools import lru_cache
from PIL import Image
load=Image.open
@lru_cache(1)
def cached(path):return load(path).convert("RGB")
Image.open=lambda p:cached(p).copy() if str(p).endswith(".webp") else load(p)
profiles={}
report=[]
for sheet in audit['sheets']:
    scores=[]
    for folder in sys.argv[1:]:
        rows=list(audit['compare'](Path(folder),sheet))
        score=np.mean([r['mask_iou'] for r in rows])
        gap=np.mean([r['mean_rgb_gap'] or 1 for r in rows])
        scores.append((score,gap))
    base=scores[0]
    index=max(range(len(scores)),key=lambda i:scores[i][0]-max(0,scores[i][1]-base[1])*.3 if scores[i][0]>=base[0] else -1)
    # Apply paint-only change if it improves the color match at identical scale.
    if index==0 and scores[1][1]<base[1] and scores[1][0]>=base[0]:index=1
    profiles[sheet['id']]={'height':[1,1,.83,1.2][index],'paint':bool(scores[1][1]<base[1])}
    report.append([sheet['id'],*base,*scores[index]])
Path('forge-shapes.json').write_text(json.dumps(profiles,indent=2)+'\n')
print('shapes',sum(s['height']!=1 for s in profiles.values()),'paint',sum(s['paint'] for s in profiles.values()))
