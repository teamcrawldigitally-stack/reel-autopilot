"""C10 the leaking bucket: new vs old customer, runners, bucket with holes, yard with a tap, two shops."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)
def std(name, fn, w=640, h=960, tz=1.27, lens=105):
    if want("c10/" + name): reset(w, h, 40); rig((0, 0, 1.3), 1.25, scale=1.5); fn(); cam((0, -11, 1.7), (0, -.1, tz), lens); shot("c10/" + name)

if want("c10/floor"): f = studio(floor="#160B4A", wall="#1E0F66", glow_e=1100); rig((0, 0, 1), .8, scale=1.6); cam((0, -11, 2.4), (0, 0, 1.45), 50); print("floor", px((0, 0, 0), (-1.2, 0, 0), (1.2, 0, 0))); shot("c10/floor", plate=True)
std("newc", lambda: person((0, 0, 0), -6, "#5CC8FF", "#231A4F", hair="curly", expr="smug", rh=(.60, -.25, 1.80), look=(.01, 0)))
std("oldc", lambda: person((0, 0, 0), 8, "#2FD08A", "#231A4F", hair="bun", expr="happy", rh=(.46, -.30, 1.90), lh=(-.40, -.10, .84)))
def run(k, c="#FFC93C", h="short"):
    a, b = ((-.05, -.62, .42), (.05, .55, .30)) if k == 0 else ((-.05, .55, .30), (.05, -.62, .42)); return person((0, 0, 0), 62, c, "#231A4F", hair=h, expr="happy", lf=a, rf=b, lh=(-.32, -.62 if k else .30, 1.42 if k else 1.02), rh=(.32, .30 if k else -.62, 1.02 if k else 1.42), lean=0)
for i, (c, h) in enumerate((("#FFC93C", "short"), ("#FF7AA8", "bun"), ("#8F6BFF", "side"))): std(f"run{i}a", lambda c=c, h=h: run(0, c, h)); std(f"run{i}b", lambda c=c, h=h: run(1, c, h))
std("walk1", lambda: person((0, 0, 0), 74, "#5CC8FF", "#231A4F", hair="curly", expr="flat", lf=(-.12, -.34, .10), rf=(.12, .36, .16), lh=(-.34, .22, .92), rh=(.34, -.26, .95)))
std("walk2", lambda: person((0, 0, 0), 74, "#5CC8FF", "#231A4F", hair="curly", expr="flat", lf=(-.12, .36, .16), rf=(.12, -.34, .10), lh=(-.34, -.26, .95), rh=(.34, .22, .92)))
std("friend", lambda: person((0, 0, 0), 0, "#FFC93C", "#231A4F", hair="short", expr="happy", cap="#FF4D5E", lh=(-.40, -.45, 1.60), rh=(.40, -.45, 1.60), headphones=False) and (cyl(.13, .5, (-.30, -.72, 1.98), (70, 0, 24), clay("#2A1368", .4), .03), cyl(.13, .5, (.30, -.72, 1.98), (70, 0, -24), clay("#2A1368", .4), .03), [cyl(.17, .10, (s_ * .20, -.95, 2.06), (70, 0, -s_ * 24), clay("#8F6BFF", .3), .02) for s_ in (-1, 1)]))

HOLES = ((-.44, .58), (.10, .36), (.52, .66))
if want("c10/yard", "c10/bucket", "c10/bucketB", "c10/tap"):
    reset(1080, 1920, 36); world("#160B52", .42); f = box((14, 12, .2), (0, 2, -.1), m=mat("#3A2A8C", rough=.55, bump=.15, bump_scale=3), bevel=0); box((14, .3, 9), (0, 2.6, 4), m=mat("#2B1C86", rough=.85, bump=.3, bump_scale=4), bevel=0); rnd = random.Random(2)
    for r in range(14):
        for i in range(12): box((1.12, .10, .50), (-6.6 + i * 1.18 + (r % 2) * .59, 2.42, .30 + r * .56), m=mat(rnd.choice(["#3A28A8", "#33229A", "#4230B8"]), rough=.8, bump=.2, bump_scale=8), bevel=.04)
    lp = empty((1.9, 2.2, 5.0)); tube([(0, .1, 0), (0, -.35, .15), (0, -.5, 0)], .035, mat("#15102E"), lp); sphere(.14, (0, -.52, -.10), m=glow("#FFE0A0", 13), parent=lp); point((1.9, 1.4, 4.7), 120, "#FFC36B", .2)
    tp = empty((0, 2.3, 3.55), name="tap"); st = mat("#D5D9E6", rough=.2, metal=.7, coat=.4); cyl(.22, .10, (0, .02, 0), (90, 0, 0), st, .02, parent=tp); tube([(0, 0, 0), (0, -1.45, .06), (0, -1.95, .02), (0, -2.12, -.20), (0, -2.12, -.42)], .13, st, tp); cyl(.17, .14, (0, -2.12, -.44), m=st, bevel=.02, parent=tp); cyl(.09, .32, (0, -1.30, .22), m=st, parent=tp); [capsule((0, -1.30, .42), (.30 * math.cos(a), -1.30 + .30 * math.sin(a), .42), .055, clay("#FF4D5E", .35), tp) for a in (0, math.pi / 2, math.pi, 3 * math.pi / 2)]
    def bucket(holes):
        g = empty((0, .15, 0), name="bucket"); m = mat("#3FA9FF", rough=.32, coat=.5); lathe([(1e-3, .02), (.72, .02), (.76, .08), (1.02, 1.42), (1.10, 1.46), (1.10, 1.54), (1.00, 1.54), (.97, 1.44), (.70, .14), (1e-3, .12)], m, parent=g, sub=1); [torus(.80 + .175 * z, .018, (0, 0, z), m=mat("#7CC6FF", rough=.3, coat=.5), parent=g) for z in (.18, 1.12)]
        hd = tube([(-1.06, 0, 1.40), (-1.12, -.42, .92), (-.55, -.98, .62), (.55, -.98, .62), (1.12, -.42, .92), (1.06, 0, 1.40)], .03, steel(), g); hd.hide_render = True
        if holes:
            for x, z in HOLES: R = .76 + .26 * (z - .08) / 1.34; y = -math.sqrt(R * R - x * x); a = math.degrees(math.atan2(x, -y)); h_ = empty((x, y - .005, z), (0, 0, a), 1, g); cyl(.085, .03, (0, 0, 0), (100, 0, 0), mat("#04102E", rough=.6), 0, parent=h_); torus(.088, .020, (0, -.012, 0), (100, 0, 0), mat("#2B86D8", rough=.4), h_, 24)
        return g
    bk = bucket(True); rig((0, 0, 1.2), .95, scale=1.6, key="#FFE9C8"); cam((0, -11.2, 3.0), (0, .3, 1.75), 50); print("bucket", px((0, .15, 0), (0, .15, 1.5), (-1.05, .15, 1.5), (1.05, .15, 1.5), (0, .18, 3.0)), "holes", px(*[(x, .15 - math.sqrt((.76 + .26 * (z - .08) / 1.34) ** 2 - x * x), z) for x, z in HOLES]))
    shot("c10/yard", hide_=[tp, bk], plate=True); shot("c10/tap", show=[tp], samples=32); shot("c10/bucket", show=[bk], catcher=[f], samples=36)
if want("c10/shops"):
    f = studio(floor="#170C4C", wall="#140A46", glow_e=300); shop((-1.25, .9, 0), 10, .84, sign="AAPKI", wall="#4B2BC9", sign_size=.38, lit=.55); shop((1.28, .9, 0), -10, .84, sign="DOOSRI", wall="#1F8F63", c1="#2FD08A", sign_size=.36, lit=1.0, signc="#FFC93C"); rig((0, 0, 1.2), .75, scale=1.7); cam((0, -12, 2.8), (0, 0, 1.30), 50); print("shops", px((-1.25, -.4, 0), (1.28, -.4, 0), (0, -.8, 0), (-1.25, 0, 2.6))); shot("c10/shops", plate=True)
if want("c10/cork"):
    reset(360, 360, 32); rig((0, 0, 0), 1.2); cyl(.42, .5, (0, 0, 0), (90, 0, 0), mat("#C79A63", rough=.85, bump=.5, bump_scale=20), .06, r2=.50); cam((0, -9, .6), (0, 0, 0), 140); shot("c10/cork")
