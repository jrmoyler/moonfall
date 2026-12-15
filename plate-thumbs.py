"""Rebuild the single-frame WebP portraits from the middle of each action."""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw

for plate in json.loads(Path("sheets.json").read_text()):
    x, y, dx, dy, w, h = plate["grid"]
    x += 2 * dx
    y += dy
    with Image.open(plate["src"]) as image:
        frame = image.crop((x + 16, y + 15, x + w - 16, y + h - 15)).convert("RGB")
    # Match the guide and equipment canvas color-burn and lighten pass.
    yy, xx = np.indices((frame.height, frame.width))
    radius = np.hypot(xx/frame.width - .5, yy/frame.height - .48)
    rgb = np.asarray(frame).astype(float)
    for channel, stops in enumerate([(244,214,185), (240,199,170), (235,183,153)]):
        tone = np.interp(radius, [.14,.371,.56], stops)
        rgb[:,:,channel] = 255 - (255 - rgb[:,:,channel])*255/tone
    frame = Image.fromarray(np.maximum(rgb, [7,16,31]).astype(np.uint8))
    # Fade out the printed frame number and the corner marks.
    mask = Image.new("L", frame.size)
    draw = ImageDraw.Draw(mask)
    for cx, cy, r in [(0, 0, 72), (frame.width, 0, 24),
                      (0, frame.height, 24), (frame.width, frame.height, 24)]:
        for step in range(44, -1, -1):
            d = r + step
            draw.ellipse((cx-d, cy-d, cx+d, cy+d), fill=round(255*(1-step/44)))
    frame.paste((7,16,31), mask=mask)
    frame.thumbnail((320, 240), Image.Resampling.LANCZOS)
    frame.save(plate["thumb"], quality=86)
