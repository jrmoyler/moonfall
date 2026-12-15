"""Run from mobile after forge-moon.py. Preserve platform pixel dimensions."""
from PIL import Image
from pathlib import Path
moon=Image.open("luna.png").convert("RGBA")
for root in ("android/app/src/main/res","ios/App/App/Assets.xcassets"):
 for path in Path(root).rglob("*.png"):
    with Image.open(path) as old: w,h=old.size
    fg="foreground" in path.name
    splash="splash" in path.name.lower()
    size=round(min(w,h)*(.31 if splash else .7 if fg else 1))
    im=Image.new("RGBA" if fg else "RGB",(w,h),(0,0,0,0) if fg else "#07101f")
    logo=moon.resize((size,size),Image.Resampling.LANCZOS)
    im.paste(logo,((w-size)//2,(h-size)//2),logo)
    im.save(path)
