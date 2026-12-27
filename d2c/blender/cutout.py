#!/usr/bin/env python3
"""Makes a cardboard cut-out (front with a paper edge, and the plain back with a wooden stand) from a 3D layer.
python3 cutout.py c01/tubM "NAKLI"  →  c01/tubMflat, c01/tubMback"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
CINE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/cine")
name, word = sys.argv[1], sys.argv[2]
L = json.load(open(CINE + "/layers.json")); b = L[name]
im = Image.open(f"{CINE}/{name}.webp").convert("RGBA"); PAD = 26
W, H = im.width + PAD * 2, im.height + PAD * 2
base = Image.new("RGBA", (W, H)); base.paste(im, (PAD, PAD))
# keep only the object (the floor shadow in the layer is weak alpha)
a = np.asarray(base.getchannel("A")).astype(np.float32); solid = Image.fromarray(((a > 235) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
edge = solid.filter(ImageFilter.MaxFilter(23)).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: 255 if v > 120 else int(v * 2.1))
rng = np.random.default_rng(3)
def kraft(shade=1.0):
    n = rng.normal(0, 7, (H, W)); g = np.asarray(Image.fromarray((rng.random((H // 6 + 1, W // 40 + 1)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255 - .5
    x = np.linspace(-1, 1, W)[None]; lum = (1.05 - .28 * (x - .1) ** 2) * shade; c = np.stack([199 * lum + n + g * 16, 154 * lum + n + g * 14, 99 * lum + n + g * 11], -1); return Image.fromarray(np.clip(c, 0, 255).astype(np.uint8))
front = kraft(1.12).convert("RGBA"); front.putalpha(edge)
flat = base.copy(); flat.putalpha(solid); front.alpha_composite(flat)
back = kraft(.92).convert("RGBA"); d = ImageDraw.Draw(back)
for y in range(0, H, 11): d.line([(0, y), (W, y)], fill=(120, 84, 44, 26), width=2)
bb = solid.getbbox(); cx = (bb[0] + bb[2]) // 2; bw = bb[2] - bb[0]; bh = bb[3] - bb[1]
d.polygon([(cx - bw * .07, bb[1] + bh * .52), (cx + bw * .07, bb[1] + bh * .52), (cx + bw * .15, bb[3] + 6), (cx - bw * .15, bb[3] + 6)], fill=(140, 94, 52, 255), outline=(96, 60, 28, 255)); d.rectangle([cx - bw * .2, bb[1] + bh * .50, cx + bw * .2, bb[1] + bh * .565], fill=(158, 108, 60, 255), outline=(96, 60, 28, 255))
f = ImageFont.truetype("/tmp/b3d/AntonRupee.ttf", 10); s = bw * .60 / (f.getlength(word) / 10); f = ImageFont.truetype("/tmp/b3d/AntonRupee.ttf", int(s)); t = Image.new("RGBA", (W, H)); td = ImageDraw.Draw(t); td.text((cx, bb[1] + bh * .34), word, font=f, fill=(196, 34, 52, 255), anchor="mm"); t = t.rotate(6, center=(cx, bb[1] + bh * .34), resample=Image.BICUBIC); back.alpha_composite(t); back.putalpha(edge)
for n, p in (("flat", front), ("back", back)):
    p.save(f"{CINE}/{name}{n}.webp", "WEBP", quality=92); L[name + n] = dict(x=b["x"] - PAD, y=b["y"] - PAD, w=W, h=H, W=b["W"], H=b["H"])
json.dump(dict(sorted(L.items())), open(CINE + "/layers.json", "w"), indent=0); print("cutouts", name)
