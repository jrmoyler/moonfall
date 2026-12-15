import numpy as np, cv2, os, sys, json
from PIL import Image
sys.path.insert(0,os.path.dirname(__file__))
from key import cells, matte, gbg_of
from rembg import new_session, remove
sess=new_session('isnet-general-use')
def hsv(f):
    h=cv2.cvtColor(f,cv2.COLOR_RGB2HSV).astype(np.float32); return h[...,1]/255,h[...,2]
def process(sid,out):
    os.makedirs(out,exist_ok=True)
    g=gbg_of(sid); cs=list(cells(sid,inset=14))
    H,W=cs[0][1].shape[:2]
    stone=[]
    for i,c in cs:
        s,v=hsv(c); stone.append(((s<0.17)&(v>45)&(v<200)).astype(np.float32))
    freq=np.mean(stone,0); yy=np.arange(H)[:,None]*np.ones((1,W))
    hull=((freq>0.3)&(yy>H*0.55)).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(hull,8)
    big=1+np.argmax(st[1:,4]) if n>1 else 0
    if n>1 and st[big,4]>2500:
        hull=(lab==big).astype(np.uint8); hp=cv2.convexHull(cv2.findNonZero(hull))
    else:
        # snowed-over or hidden plinth: use the usual octagon footprint of the plates
        cx,cy,rx,ry=W*0.5,H*0.8,W*0.22,H*0.17
        hp=np.array([[[int(cx+rx*np.cos(a)),int(cy+ry*np.sin(a))]] for a in np.linspace(0,2*np.pi,8,endpoint=False)+np.pi/8],np.int32)
    hullm=np.zeros((H,W),np.uint8); cv2.fillConvexPoly(hullm,hp,1)
    hullm=cv2.dilate(hullm,np.ones((9,9),np.uint8))
    x,y,w,h=cv2.boundingRect(hp)
    meta={'pedestal':[int(x),int(y),int(w),int(h)],'size':[W,H],'feet':[]}
    # stone colour model sampled from the pedestal's side faces (below the feet) in all frames
    bx,by,bw,bh=cv2.boundingRect(hp)
    side=np.zeros((H,W),bool); side[int(by+bh*0.62):by+bh, bx+int(bw*0.2):bx+int(bw*0.8)]=True
    samp=np.concatenate([cv2.cvtColor(c,cv2.COLOR_RGB2LAB)[side & (hsv(c)[0]<0.25)] for _,c in cs]).astype(np.float32)
    if len(samp)<50:
        samp=np.concatenate([cv2.cvtColor(c,cv2.COLOR_RGB2LAB)[side] for _,c in cs]).astype(np.float32)
    if len(samp)<50:
        samp=np.array([[110,127,127]]*60,np.float32)+np.random.default_rng(1).normal(0,3,(60,3)).astype(np.float32)
    stone_lab=np.median(samp,0); sd=np.hypot(samp[:,1]-np.median(samp[:,1]),samp[:,2]-np.median(samp[:,2])); stone_t=float(np.clip(np.percentile(sd,80)+3,9,20)); stone_L=np.percentile(samp[:,0],[3,99])
    meta['stone']=stone_lab.tolist()
    # Subjects painted in the same grey as the pedestal (golems, stone beetles)
    # keep their stone; only the geometric cut below the feet applies to them.
    c0=cs[0][1]; r0=np.array(remove(Image.fromarray(c0),session=sess,only_mask=True))>128
    above=r0.copy(); above[by:,:]=False
    l0=cv2.cvtColor(c0,cv2.COLOR_RGB2LAB).astype(np.float32); s00,_=hsv(c0)
    greyish=(np.hypot(l0[...,1]-stone_lab[1],l0[...,2]-stone_lab[2])<stone_t+4)&(s00<0.22)
    grey=bool(above.sum()>200 and greyish[above].mean()>0.35) and not sid.startswith('B20')
    meta['grey']=grey
    keepdais=sid.startswith('B21')
    if keepdais: meta['dais']=True
    for i,c in cs:
        s0,v0=hsv(c)
        st1=((s0<0.17)&(v0>45)&(v0<200)&(yy>H*0.5)).astype(np.uint8)
        st1=cv2.morphologyEx(st1,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
        n1,l1,s1,_=cv2.connectedComponentsWithStats(st1,8)
        hm=hullm.copy()
        if n1>1:
            b1=1+np.argmax(s1[1:,4])
            if s1[b1,4]>3000:
                p1=cv2.convexHull(cv2.findNonZero((l1==b1).astype(np.uint8)))
                m1=np.zeros((H,W),np.uint8); cv2.fillConvexPoly(m1,p1,1)
                hm=np.maximum(hm,cv2.dilate(m1,np.ones((9,9),np.uint8)))
        hullm_f=hm
        rgba,bg=matte(c,g)
        a=rgba[...,3].astype(np.float32)/255
        ri=np.array(remove(Image.fromarray(c),session=sess,only_mask=True)).astype(np.float32)/255
        # trust neural matte for the body, but never for the pedestal
        a=np.maximum(a,ri if keepdais else np.where(hullm_f>0,0,ri))
        s,v=hsv(c)
        f=c.astype(np.float32)
        lum=f.mean(2)
        lab=cv2.cvtColor(c,cv2.COLOR_RGB2LAB).astype(np.float32)
        dab=np.hypot(lab[...,1]-stone_lab[1],lab[...,2]-stone_lab[2])
        stoneish=(dab<stone_t)&(lab[...,0]>=stone_L[0]-6)&(lab[...,0]<=stone_L[1]+4)&(hullm_f>0)
        # bright glyphs/effects inside the pedestal survive
        lum=f.mean(2)
        keep=(s>0.32)&(v>110) | (lum>215)
        hb0=cv2.boundingRect(cv2.findNonZero(hullm_f))
        if sid in ('B14_02','B14_09'):
            # frosted stone: cool grey, darker than the pale robes
            stoneish=stoneish|((s<0.3)&(lum<175)&(hullm_f>0))
            if sid=='B14_02':
                # slate snow drifts heaped on the plinth
                stoneish=stoneish|((s<0.46)&(lum<125)&(lum>40)&(hullm_f>0)&(yy>hb0[1]))
        elif grey:
            stoneish=np.zeros_like(stoneish)
        elif sid!='B14_08':
            # lit stone: pale, unsaturated and inside the pedestal outline
            stoneish=stoneish|((s<0.42)&(lum>105)&(lum<235)&(hullm_f>0))
            keep=keep&~((s<0.42)&(lum<235))
        if keepdais: stoneish=np.zeros_like(stoneish)
        kill=stoneish&~keep
        kill=cv2.morphologyEx(kill.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
        a[kill]=0
        # below the pedestal top face only saturated / bright effects remain
        # cast shadows of the pedestal: darker than the floor, grey, not body
        dark=(lum<f.mean(2)*0+bg.mean(2)-4)&(s<0.35)&(ri<0.35)&(yy>H*0.5)
        a[dark]=0
        glow=((s>0.3)&(v>100))|(lum>190)
        a[(ri<0.3)&~glow&(a<0.6)]=0
        # below the feet line only light/effects survive
        hb=cv2.boundingRect(cv2.findNonZero(hullm_f)) if hullm_f.any() else (0,H,W,0)
        feet=hb[1]+hb[3]*0.42
        meta['feet'].append([float(hb[0]+hb[2]/2),float(hb[1]+hb[3]*0.8) if keepdais else float(feet)])
        if keepdais: meta['span']=int(bw)
        below=yy>feet
        strong=((s>0.45)&(v>140))|(lum>232)
        ramp=np.clip((yy-feet)/14,0,1)
        if not keepdais: a=np.where(~strong,a*(1-ramp),a)
        hard=(a>0.3).astype(np.uint8)
        thin=(hard>0)&(cv2.morphologyEx(hard,cv2.MORPH_OPEN,np.ones((4,4),np.uint8))==0)&(ri<0.3)&~glow
        a[thin]=0
        # faint grid lines: thin low-alpha structures
        lowa=np.where(a<0.55,a,0).astype(np.float32)
        op=cv2.morphologyEx(lowa,cv2.MORPH_OPEN,np.ones((4,4),np.uint8))
        a=np.where(a<0.55,op,a)
        # edge fade so panel borders vanish
        e=np.minimum.reduce([np.arange(W)[None,:]*np.ones((H,1)), (W-1-np.arange(W))[None,:]*np.ones((H,1)), np.arange(H)[:,None]*np.ones((1,W)), (H-1-np.arange(H))[:,None]*np.ones((1,W))])
        a*=np.clip((e-4)/14,0,1)
        a[:50,:80]=0
        n,lab,st,_=cv2.connectedComponentsWithStats((a>0.2).astype(np.uint8),8)
        for k in range(1,n):
            if st[k,4]<40: a[lab==k]=0
        # stray low-saturation islands (grid marks) away from the body
        n,lab,st,_=cv2.connectedComponentsWithStats((a>0.05).astype(np.uint8),8)
        if n>1:
            main=1+np.argmax(st[1:,4])
            for k in range(1,n):
                if k==main: continue
                m=lab==k
                if st[k,4]<900 and s[m].mean()<0.3 and lum[m].mean()<200: a[m]=0
        A=np.maximum(a,1e-3)[...,None]
        col=np.clip((f-(1-A)*bg)/A,0,255)
        # where neural matte made it solid, use raw colour
        col=np.where((ri>0.6)[...,None]&(hullm_f==0)[...,None],f,col)
        Image.fromarray(np.dstack([col,a*255]).astype(np.uint8)).save(f'{out}/{i:02d}.png')
    json.dump(meta,open(f'{out}/meta.json','w'))
for sid in sys.argv[1:]:
    if os.path.exists(os.path.join(os.path.dirname(__file__),'frames',sid,'meta.json')) and '--force' not in sys.argv: print('skip',sid); continue
    if sid.startswith('--'): continue
    process(sid,os.path.join(os.path.dirname(__file__),'frames',sid)); print(sid,flush=True)
