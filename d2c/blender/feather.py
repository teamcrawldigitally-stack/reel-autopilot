"""Softens the outer edge of the floor shadow in a layer, so no rectangle can be seen around it."""
import numpy as np
from PIL import Image
def feather(im, m=70):
    a = np.asarray(im.getchannel("A")).astype(np.float32); h, w = a.shape; m = min(m, w // 5, h // 5)
    x = np.minimum(np.arange(w), np.arange(w)[::-1]) / m; y = np.minimum(np.arange(h), np.arange(h)[::-1]) / m
    r = np.clip(np.minimum(x[None], y[:, None]), 0, 1); r = r * r * (3 - 2 * r); a = np.where(a < 226, np.maximum(0, a - 3) * r, a); im.putalpha(Image.fromarray(a.astype(np.uint8))); return im
if __name__ == "__main__":
    import sys, os
    C = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/cine")
    for n in sys.argv[1:]: f = f"{C}/{n}.webp"; feather(Image.open(f).convert("RGBA")).save(f, "WEBP", quality=92); print("soft", n)
