"""C09 seven steps down: step blocks with numbers, a little shop in four moods, a gift and a combo."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)
CAMK = dict(loc=(-3.2, -14, 5.4), target=(0, 0, 0))
for i in range(1, 8):
    if want(f"c09/step{i}"):
        reset(760, 1500, 32); red = i == 3; c = "#C41A38" if red else ("#4B2BC9", "#4327B8", "#C41A38", "#36209A", "#2C1A82", "#22146A", "#190F52")[i - 1]
        box((2.05, 2.0, 5.2), (0, 0, -2.6), m=mat(c, rough=.55, bump=.06), bevel=.05); box((2.11, 2.06, .14), (0, 0, -.05), m=mat("#FF5C70" if red else "#7B5CFF" if i < 3 else "#5A40C8" if i < 5 else "#43309C", rough=.4, coat=.4), bevel=.04)
        text(str(i), 1.15, .10, .012, clay("#FFF6E6" if red else "#FFC93C" if i < 5 else "#9A8BD8", .35), (0, -1.02, -.80), (90, 0, 0))
        rig((0, 0, -.8), (1.2, 1.1, 1.25, .85, .7, .55, .42)[i - 1], scale=1.7); cam((-1.4, -14, 4.6), (0, 0, -1.55), 85); print(f"step{i}", px((-1.02, -1, 0), (1.02, -1, 0), (0, 0, 0), (0, -1, -.8))); shot(f"c09/step{i}")
def sh(name, **kw):
    if want("c09/" + name):
        reset(760, 900, 40); g = shop((0, 0, 0), 0, 1.0, **kw); k = kw.get("lit", 1.0); rig((0, 0, 1.4), .35 + .85 * k, scale=1.5); cam((-1.6, -13, 4.4), (0, 0, 1.32), 100); print(name, px((-1.25, -.8, 0), (1.25, -.8, 0), (0, 0, 2.9))); shot("c09/" + name)
sh("shopA", sign="MERA BRAND", sign_size=.33); sh("shopB", sign="50% OFF", signc="#FF5C70", sign_size=.42, wall="#5B2BC9"); sh("shopC", sign="50% OFF", signc="#FF5C70", sign_size=.42, lit=.32); sh("shopD", sign="MERA BRAND", sign_size=.33, lit=0.0, shutter=1.0, goods=False)
if want("c09/bg"):
    reset(1080, 1920, 36); world("#0F0740", .35); box((60, .2, 60), (0, 14, 0), m=mat("#1C0E5C", rough=.9), bevel=0); rnd = random.Random(8)
    for i in range(16): x = -8 + i * 1.1; h = rnd.uniform(5, 13); box((.85, .6, h), (x, 10 + rnd.uniform(-1, 1), -7 + h / 2), m=mat(rnd.choice(["#1E1066", "#241478", "#180C54"]), rough=.8), bevel=.05)
    area((-6, 2, 9), (0, 12, 0), 5200, "#7A5CFF", 5); area((7, 3, -5), (0, 12, -4), 1500, "#FF3D6B", 5); cam((0, -10, 0), (0, 12, 0), 50, dof=6.0, fstop=.4); shot("c09/bg", plate=True)
if want("c09/combo"):
    reset(620, 560, 36); rig((0, 0, .5), 1.25); jar((-.42, .1, 0), .95, "#FF7AA8", "#FFF6E6"); bottle((.40, .12, 0), .92, "#FFC93C", "#FFF6E6"); torus(.86, .045, (0, .1, .46), (0, 0, 0), clay("#6D4AFD", .35), scale=(1, .55, 1.6)); [torus(.16, .05, (s_ * .16, -.42, .52), (90, 0, s_ * 24), clay("#6D4AFD", .35), scale=(1.2, .8, 1)) for s_ in (-1, 1)]; cam((0, -9, 2.0), (0, 0, .55), 112); shot("c09/combo")
if want("c09/friend"):
    reset(700, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5); person((0, 0, 0), 0, "#FF4D5E", "#231A4F", hair="side", expr="happy", lh=(-.44, -.55, 1.70), rh=(.44, -.55, 1.70)); g = empty((0, -.72, 1.98), (0, 0, 0)); 
    p = shape(rrect(1.9, .72, .10), .06, .02, clay("#FFC93C", .4), (0, 0, .22), (90, 0, 0), g); text("SALE!", .58, .04, .006, clay("#D7263D", .35), (0, -.055, .22), (90, 0, 0), g); cam((0, -11, 1.7), (0, -.1, 1.36), 100); shot("c09/friend")
