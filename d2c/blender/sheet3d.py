#!/usr/bin/env python3
"""Contact sheet of 3D pictures on the dark brand colour.  sheet3d.py out.png cols name [name …]  (names under public/cine)"""
import sys, os, glob
from PIL import Image, ImageDraw
OUT = os.environ.get("CINE_OUT", os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/cine"))
out, cols, names = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
files = []
for n in names: files += sorted(glob.glob(os.path.join(OUT, n + ".webp")))
S = 1500 // cols; H = int(S * float(os.environ.get("AR", "1"))); rows = (len(files) + cols - 1) // cols
sh = Image.new("RGB", (cols * S, rows * H), (18, 8, 64)); d = ImageDraw.Draw(sh)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGBA"); im.thumbnail((S - 12, H - 12)); x, y = (i % cols) * S + (S - im.width) // 2, (i // cols) * H + (H - im.height) // 2
    sh.paste(im, (x, y), im); d.text(((i % cols) * S + 4, (i // cols) * H + 2), os.path.relpath(f, OUT)[:-5], fill=(255, 255, 255))
sh.save(out)
