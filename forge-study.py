"""Fit shadow, midtone and highlight dye to the subject across every source frame."""
import json,sys,runpy
from pathlib import Path
import numpy as np
from PIL import Image
audit=runpy.run_path("frame-audit.py")
folder=Path(sys.argv[1])
for sheet in audit['sheets']:
    ref=[];mesh=[]
    with Image.open(sheet['src']) as im, Image.open(Path(sys.argv[2])/(sheet['id']+'.png')) as render:
        im=im.convert('RGB')
        for f in range(16):
            pixels,mask=audit['reference'](im,sheet['grid'],f)
            ref.append(pixels[mask])
            frame=np.asarray(render)[:,160*f:160*(f+1)]
            mesh.append(frame[frame[:,:,3]>100,:3])
    def ramp(values):
        a=np.concatenate(values).astype(float)
        a=a[np.argsort(a.mean(axis=1))]
        return np.asarray([v.mean(axis=0) for v in np.array_split(a,3)])
    target=ramp(ref); source=ramp(mesh)
    ratio=np.clip((target+15)/(source+15),.76,1.27)
    (folder/(sheet['id']+'.dye')).write_text(json.dumps(ratio.tolist()))
