"""Export a self-contained viewer from the measured WebGL samples."""
import json, csv, base64, io, sys, runpy
from pathlib import Path
from PIL import Image
audit=runpy.run_path("frame-audit.py")
def pack(image):
    out=io.BytesIO()
    image.save(out,"PNG")
    return 'data:image/png;base64,'+base64.b64encode(out.getvalue()).decode()
rows=list(csv.DictReader(open('docs/forge-view-audit.csv')))
items=[]
for s in audit['sheets']:
    art=Image.new("RGB",(2560,100))
    with Image.open(s['src']) as im:
        im=im.convert("RGB")
        for f in range(16):
            arr,_=audit['reference'](im,s['grid'],f)
            art.paste(Image.fromarray(arr),(160*f,0))
    scores=[round(float(r["mask_iou"])*100,1) for r in rows if r["id"]==s["id"]]
    assert len(scores)==16
    items.append([s["id"]+" · "+s["title"],pack(art),pack(Image.open(Path(sys.argv[1])/(s["id"]+".png"))),scores])
html="""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Moonfall • Frame review</title>
<style>body{margin:6vh auto;padding:0 4vw;max-width:1040px;background:#071221;color:#f7edd6;font:16px/1.5 system-ui}small{color:#70e1d4;font:14px monospace}h1{font:clamp(26px,5vw,52px) Georgia;margin:12px 0}main{display:grid;grid-template-columns:1fr 1fr;gap:1vw}figure{margin:1em 0;color:#edcd92}div{background-size:1600% 100%;background-color:#0f1c2b;aspect-ratio:1.6}button,select{padding:12px;background:#11283a;color:white;border:1px solid #647487;max-width:100%;font:inherit}input{width:100%;accent-color:#f1c570}p{color:#aac4d5}output{display:block;margin:12px auto} @media(max-width:570px){main{grid-template-columns:1fr}figure{margin:.25em 0}body{margin:2vh auto}}</style>
<small>MOONFALL / 154 SUBJECTS / 2,464 PAIRS</small><h1>Frame review</h1>
<select aria-label="Subject"></select> <button id=prev>Previous</button> <button id=next>Next</button>
<main><figure>Reference<div id=art></div></figure><figure>3D guide render<div id=mesh></div></figure></main>
<input aria-label="Frame" type=range min=0 max=15 value=0><output></output><button id=play>Play</button>
<p>Both columns use the 160 × 100 audit samples. Foreground overlap measures the shared area of two silhouettes divided by their union. The positioning of bases, effects and targets contributes to this number. This comparison uses the guide camera. Live gameplay has different lighting, framing and timing.</p>
<script>const data=PAYLOAD;
const sel=document.querySelector("select"),range=document.querySelector("input"),out=document.querySelector("output");
data.forEach(([name],i)=>sel.add(new Option(name,i)));
function frame(){const n=+range.value;for(const el of [art,mesh])el.style.backgroundPosition=(100*n/15)+"% 0";out.textContent="Frame "+(n+1)+" / 16 · Foreground overlap "+data[sel.value][3][n]+"%"}
function show(){const d=data[sel.value];art.style.backgroundImage='url('+d[1]+')';mesh.style.backgroundImage='url('+d[2]+')';frame()}
sel.onchange=show;prev.onclick=()=>{sel.selectedIndex=(sel.selectedIndex+data.length-1)%data.length;show()};next.onclick=()=>{sel.selectedIndex=(sel.selectedIndex+1)%data.length;show()};range.oninput=frame;let timer;
play.onclick=()=>{if(timer){clearInterval(timer);timer=null;play.textContent="Play"}else{play.textContent="Pause";timer=setInterval(()=>{range.value=(+range.value+1)%16;frame()},150)}};
show()</script>"""
Path(sys.argv[2]).write_text(html.replace("PAYLOAD",json.dumps(items).replace('</','<\\/')))
