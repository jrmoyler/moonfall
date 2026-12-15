import numpy as np, cv2, json, os, sys
from PIL import Image
import os
REPO=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))
sheets={e['id']:e for f in ('sheets.json','sheets-arena.json') for e in json.load(open(f'{REPO}/{f}'))}
def cells(sid, inset=10):
    e=sheets[sid]; im=np.array(Image.open(f"{REPO}/{e['src']}").convert('RGB'))
    x,y,dx,dy,w,h=e['grid']
    for r in range(4):
        for c in range(4):
            X,Y=x+c*dx,y+r*dy
            yield r*4+c, im[Y+inset:Y+h-inset, X+inset:X+w-inset].copy()
def local_bg(img, gbg):
    f=img.astype(np.float32)
    d=np.linalg.norm(f-gbg,axis=2)
    cand=(d<28).astype(np.float32)
    cand=cv2.erode(cand,np.ones((5,5)))
    k=61
    num=cv2.blur(f*cand[...,None],(k,k)); den=cv2.blur(cand,(k,k))
    bg=num/np.maximum(den,1e-3)[...,None]
    bg[den<0.02]=gbg
    return bg
def matte(img, gbg, d0=20, d1=48):
    f=img.astype(np.float32)
    bg=local_bg(img,gbg)
    d=np.linalg.norm(f-bg,axis=2)
    # brightness gain also counts strongly (glows), darkening counts too
    a=np.clip((d-d0)/(d1-d0),0,1)
    a=a*a*(3-2*a)
    # label box top-left
    a[:48,:75]=0
    # fill small holes inside solid regions
    hard=(a>0.5).astype(np.uint8)
    inv=1-hard
    n,lab,st,_=cv2.connectedComponentsWithStats(inv,8)
    for i in range(1,n):
        if st[i,4]<400 and st[i,0]>0 and st[i,1]>0: a[lab==i]=1
    # drop specks
    n,lab,st,_=cv2.connectedComponentsWithStats((a>0.15).astype(np.uint8),8)
    for i in range(1,n):
        if st[i,4]<30: a[lab==i]=0
    # unmix colour against bg
    A=np.maximum(a,1e-3)[...,None]
    col=np.clip((f-(1-A)*bg)/A,0,255)
    col=np.where(a[...,None]>0.02,col,0)
    return np.dstack([col,a*255]).astype(np.uint8), bg
def gbg_of(sid):
    px=[]
    for i,c in cells(sid):
        px.append(c[60:90,8:40].reshape(-1,3)); px.append(c[8:30,-60:-8].reshape(-1,3))
    return np.median(np.concatenate(px),0)
if __name__=='__main__':
    for sid in sys.argv[1:]:
        g=gbg_of(sid); print(sid,g)
        os.makedirs(f'key/{sid}',exist_ok=True)
        for i,c in cells(sid):
            rgba,_=matte(c,g); Image.fromarray(rgba).save(f'key/{sid}/{i:02d}.png')
