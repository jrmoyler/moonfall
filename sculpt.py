"""Run with path to MakeHuman Community makehuman/data (a8bc2d54)."""
import sys, numpy as np
from pathlib import Path
root=Path(sys.argv[1])
verts=[]; uv=[]; faces=[]; eyes=set()
for line in (root/'3dobjs/base.obj').read_text().splitlines():
    if line.startswith('v '): verts.append(list(map(float,line.split()[1:])))
    if line.startswith('vt '): uv.append(list(map(float,line.split()[1:3])))
    if line.startswith('g '): group=line.split()[1]
    if line.startswith('f '):
        f=[tuple(int(j)-1 for j in i.split('/')[:2]) for i in line.split()[1:]]
        if group=='body': faces.append(f)
        if group=='helper-l-eye': eyes.update(i for i,j in f)
base=np.array(verts)
def morph(v,name,weight):
    d=np.loadtxt(root/'targets'/(name+'.target'))
    v[d[:,0].astype(int)]+=weight*d[:,1:]
import base64,json
from PIL import Image
# primary and secondary profiles, age blend, skull, jaw width, nasal bridge
profiles=[
('african','caucasian','male',.35,'square',.38,.35),
('caucasian','asian','male',.95,'rectangular',-.16,.62),
('asian','african','female',.1,'diamond',-.28,-.2),
('african','asian','male',.12,'oval',-.2,-.16),
('asian','caucasian','male',.86,'square',.52,.14),
('caucasian','african','female',.28,'triangular',-.22,.34),
('african','caucasian','female',.56,'rectangular',.22,.25),
('asian','caucasian','female',.42,'oval',-.38,.1),
('african','asian','male',.92,'diamond',.32,.31),
('caucasian','asian','male',.12,'round',.25,-.21),
('asian','african','male',.5,'triangular',-.33,.46),
('african','asian','female',.04,'round',.13,-.17),
('caucasian','asian','female',.8,'invertedtriangular',-.28,.54),
('asian','caucasian','male',.09,'rectangular',.19,.24),
('caucasian','african','male',.52,'square',.5,.55)]
def pack(a,dtype):
    return base64.b64encode(np.asarray(a,dtype=dtype).tobytes()).decode()
keys={}; tris=[]
for f in faces:
    if min(base[i,1] for i,j in f)<5.92: continue
    a,b,c,d=[keys.setdefault(pair,len(keys)) for pair in f]
    tris.extend([a,b,c,c,d,a])
ids,tex=np.asarray(list(keys)).T
coords=np.array(uv)[tex]
print(len(ids),coords.min(0),coords.max(0))
data=dict(index=pack(tris,'<u2'),uv=pack(coords,'<f4'),heads=[])
# Rasterize the fitted surface into the UV crop. Work in anatomical
# coordinates so the hairline and brow arch track each individual skull.
import cv2
size=2
pix=(coords*[1024,-1024]+[-640,864])*size
canvas=np.zeros((736*size,384*size),np.int32)
tri=np.array(tris).reshape(-1,3)
for i,t in enumerate(tri):
    cv2.fillConvexPoly(canvas,np.rint(pix[t]).astype('int32'),i+1)
row,col=np.where(canvas>0)
a,b,c=tri[canvas[row,col]-1].T
p,q,s=pix[a],pix[b],pix[c]
def det(a,b):return a[:,0]*b[:,1]-a[:,1]*b[:,0]
div=det(q-p,s-p)
div[abs(div)<1e-9]=1
delta=np.stack([col,row],1)-p
u=np.clip(det(delta,s-p)/div,0,1)
bary=np.clip(det(q-p,delta)/div,0,1)
def paint(img,xyz,n,sex):
    points=xyz[a]+u[:,None]*(xyz[b]-xyz[a])+bary[:,None]*(xyz[c]-xyz[a])
    X,y,z=points.T
    x=abs(X)
    rng=np.random.default_rng(919+n)
    speck=rng.random(len(x))
    female=sex=='female'
    t=np.clip((x-.115)/.49,0,1)
    arch=[.09,.055,.1,.072,.044,.105,.08,.082,.072,.077,.055,.11,.11,.073,.045][n]
    path=1.292+arch*np.sin(t*2.6)+.043*t-.11*t**6+.009*np.sign(X)
    thick=(.031 if female else .042)*(1.25-.83*t)
    def ramp(a):return np.clip(a,0,1)
    brow=ramp(1.66-abs(y-path)/thick+speck-.6)*ramp((x-.09)*24)*ramp((.61-x)*24)*(z>.58)
    hairline=1.87+.13*np.sin(x*6)-.34*(x/.7)**5+.055*np.sin(10*X+n)
    hair=ramp((y-hairline)*18+speck)*(y>1.12)*(z>.4)
    hair=np.maximum(hair,ramp((.56-z)*12)*ramp((y-.63)*6)*ramp((.81-x)*14))
    if n in [1,4,8]:hair*=.48
    if n in [0,1,3,4,8,10,14]:
        edge=.265+.92*x**2+.065*np.cos(x*10)
        beard=ramp((edge-y)*19+speck)*ramp((z-.22)*4)*ramp((.74-x)*16)
        moustache=ramp(1.4-abs(y-.515+.9*x*x)*16)*ramp((.31-x)*24)*ramp((z-.92)*10)
        hair=np.maximum(hair,np.maximum(moustache,beard)*(.48 if n in [3,10] else .94))
    amount=np.maximum(hair,brow)*.92
    colors=['281510','c1b4a6','211724','211619','615954','71351d','181317','251b22','948779','442519','272327','171418','63545b','231820','482018']
    pigment=np.array(list(bytes.fromhex(colors[n])))
    shade=pigment*(.56+speck[:,None]*.58)+speck[:,None]**4*26
    out=np.array(img.resize((384*size,736*size),Image.Resampling.BICUBIC)).astype(float)
    # Add warmth over the cheek and darken the socket under the brow.
    socket=np.exp(-((x-.32)/.205)**2-((y-1.17)/.11)**2)*(z>.68)
    skin=out[row,col]*(1-.38*socket[:,None])
    out[row,col]=skin*(1-amount[:,None]) + shade*amount[:,None]
    return Image.fromarray(np.uint8(np.clip(out,0,255))).resize((576,1104),Image.Resampling.LANCZOS)

for n,(primary,secondary,sex,age,shape,jaw,nose) in enumerate(profiles):
    v=base.copy()
    for race,w in [(primary,.78),(secondary,.22)]:
        for generation,t in [('young',1-age),('old',age)]:
            morph(v,f'macrodetails/{race}-{sex}-{generation}',w*t)
    morph(v,'head/head-'+shape,.48)
    for name,value in [('chin/chin-width',jaw),('nose/nose-curve',nose)]:
        end=('convex' if value>0 else 'concave') if 'nose' in name else ('incr' if value>0 else 'decr')
        morph(v,name+'-'+end,abs(value))
    eye=v[list(eyes)]
    center=(eye.max(0)+eye.min(0))/2
    scale=1.22/(v[ids,1].max()-center[1])
    xyz=(v[ids]-[0,center[1],center[2]])*scale+[0,1.16,.81]
    neck=(base[ids,1]<6.39) & (base[ids,2]<.92)
    xyz[neck,1]-=np.clip((6.39-base[ids[neck],1])*4,0,1.3)
    data['heads'].append(dict(pos=pack(np.round(xyz*10000),'<i2'),eye=round(center[0]*scale*.1,6),radii=((eye.max(0)-eye.min(0))*scale*.05).round(6).tolist()))
    label='old' if age>.72 else 'middleage' if age>.29 else 'young'
    skin=Image.open(Path(sys.argv[2])/f'skin_{label}_{primary}_{sex}.jpg')
    paint(skin.crop((640,160,1024,896)),xyz,n,sex).save(f'assets/face{n}.jpg',quality=85)
Path('heads.json').write_text(json.dumps(data,indent=2)+'\n')
