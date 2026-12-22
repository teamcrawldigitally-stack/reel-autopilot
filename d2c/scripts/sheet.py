import sys
from PIL import Image
files = sys.argv[2:]
out = sys.argv[1]
w, h = 360, 640
cols = min(4, len(files))
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w + (cols - 1) * 8, rows * h + (rows - 1) * 8), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB").resize((w, h))
    sheet.paste(im, ((i % cols) * (w + 8), (i // cols) * (h + 8)))
sheet.save(out)
