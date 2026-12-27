"""C07 iceberg: small tip with a flag, a huge body below, a tiny chest on the sea floor, a screenshot and a sheet."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def berg(seed, layers, m, parent=None):
    """Chunky faceted ice from stacked, jittered rings: layers = [(z, radius), …]."""
    rnd = random.Random(seed); n = 13; vs, fs = [], []
    for k, (z, r) in enumerate(layers):
        for i in range(n): a = 2 * math.pi * (i + .5 * (k % 2)) / n; q = r * rnd.uniform(.80, 1.16); vs.append((q * math.cos(a), q * math.sin(a) * .8, z + rnd.uniform(-.12, .12) * min(1, r)))
    for k in range(len(layers) - 1):
        for i in range(n):
            a, b, c, d = k * n + i, k * n + (i + 1) % n, (k + 1) * n + i, (k + 1) * n + (i + 1) % n
            fs += [(a, b, c), (b, d, c)] if k % 2 == 0 else [(a, b, d), (a, d, c)]
    vs += [(0, 0, layers[0][0] - .15), (0, 0, layers[-1][0] + .12)]; L0, L1 = len(vs) - 2, len(vs) - 1; K = (len(layers) - 1) * n
    for i in range(n): fs += [(L0, (i + 1) % n, i), (L1, K + i, K + (i + 1) % n)]
    me = bpy.data.meshes.new("berg"); me.from_pydata(vs, [], fs); me.update(); o = obj(me, "berg", m=m, parent=parent); mod(o, "BEVEL", width=.035, segments=2); smooth(o, False); return o

if want("c07/ice"):
    # orthographic: 1080 px = 4.5 units wide, 3300 px tall → 240 px per unit, water line at z = 0
    s = reset(1080, 3300, 32); world("#1B5CA8", .55)
    ice = berg(4, [(-9.0, .35), (-8.2, .95), (-6.9, 1.35), (-5.4, 1.62), (-3.9, 1.86), (-2.5, 1.98), (-1.2, 1.90), (-.35, 1.62), (.12, 1.18), (.75, .92), (1.45, .58), (1.95, .28)], grad([(0, "#0F2E86"), (.35, "#1C62B8"), (.70, "#3FA6DC"), (.80, "#9FE4F7"), (.86, "#FFFFFF"), (1, "#FFFFFF")], -9.2, 2.1, rough=.28, coat=.6))
    fl = empty((.05, -.2, 1.95)); cyl(.035, 1.25, (0, 0, .62), m=clay("#FFF6E6"), bevel=.01, parent=fl)
    area((-4, -5, 5), (0, 0, .5), 900, "#FFF3DC", 3); area((4, 3, 3), (0, 0, 0), 900, "#7A6BFF", 2, 4); area((-5, -4, -3), (0, 0, -4), 900, "#7FE3FF", 3, 7); area((5, -2, -5), (0, 0, -5), 700, "#5B6BFF", 2, 8); area((0, -7, -5), (0, 0, -5), 380, "#6FC6FF", 4, 9)
    cam((0, -14, -3.85), (0, 0, -3.85), ortho=13.75); print("ice", px((0, 0, 0), (0, 0, 1.95), (.05, -.2, 3.2), (0, 0, -9))); shot("c07/ice")
if want("c07/flag"):
    reset(620, 380, 36); rig((0, 0, 0), 1.3); import bmesh
    n = 40; vs, fs = [], []
    for i in range(n + 1):
        for z in (-.55, .55): x = i / n * 2.2; vs.append((x - 1.1, .16 * math.sin(x * 2.9) * (x / 2.2), z + .05 * math.sin(x * 2.6)))
    for i in range(n): fs.append((i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1))
    me = bpy.data.meshes.new("fl"); me.from_pydata(vs, [], fs); me.update(); o = smooth(obj(me, "fl", m=mat("#FFC93C", rough=.55, sheen=.4))); mod(o, "SOLIDIFY", thickness=.03); cam((0, -9, .3), (0, 0, 0), 112); shot("c07/flag")
if want("c07/boat"):
    reset(760, 560, 36); rig((0, 0, .8), 1.25, scale=1.2); g = empty(rot=(0, 0, -10)); lathe([(1e-3, 0), (.62, .02), (.92, .22), (1.05, .52), (1.10, .55), (1.0, .55), (.88, .28), (1e-3, .12)], mat("#D7462D", rough=.4, coat=.5), parent=g, sub=1, scale=(1.35, .62, 1)); torus(1.06, .045, (0, 0, .54), m=clay("#FFF6E6"), parent=g, scale=(1.35, .62, 1))
    for i, (x, c, h, e) in enumerate(((-.72, "#FFC93C", "short", "happy"), (0, "#FF7AA8", "bun", "happy"), (.72, "#2FD08A", "curly", "happy"))): person((x, 0, -.30), 8 * (1 - i), c, "#231A4F", hair=h, expr=e, lh=(-.40, -.15, 2.15 if i != 1 else 1.5), rh=(.40, -.15, 2.2), scale=.62, parent=g, head_rot=(-8, 0, 0))
    cam((0, -10, 1.4), (0, 0, .68), 118); shot("c07/boat")
if want("c07/floor", "c07/chest"):
    reset(1080, 1920, 36); world("#0B2A78", .45); f = box((60, 60, .2), (0, 14, -.1), m=mat("#1A4C9A", rough=.95, bump=.8, bump_scale=1.6), bevel=0); rnd = random.Random(5)
    for i in range(26): x = rnd.uniform(-6, 6); y = rnd.uniform(1.5, 10); (abs(x) > 1.3 or y > 4) and ico(rnd.uniform(.25, .95), 1, (x, y, 0), mat(rnd.choice(["#17408A", "#1F56A6", "#123270"]), rough=.8), scale=(1.2, 1, rnd.uniform(.6, 1.1)), rot=(rnd.uniform(0, 90), 0, rnd.uniform(0, 90)), flat=True)
    for i in range(16):
        x = rnd.choice([-1, 1]) * rnd.uniform(1.2, 3.6); y = rnd.uniform(-1, 4); h = rnd.uniform(.7, 2.0); tube([(x, y, 0), (x + .14, y, h * .4), (x - .10, y, h * .75), (x + .06, y, h)], rnd.uniform(.03, .06), clay(rnd.choice(["#1FA68A", "#2FD08A", "#7B5CFF", "#FF7AA8"]), .6))
    c = empty((0, -.1, 0), (0, 0, -16), .92); w = mat("#8A4B22", rough=.5, coat=.3, bump=.3, bump_scale=6); gm = gold(.22); box((1.5, .95, .62), (0, 0, .31), m=w, bevel=.04, parent=c); [box((.12, .99, .66), (x, 0, .32), m=gm, bevel=.015, parent=c) for x in (-.62, 0, .62)]
    ld = empty((0, .46, .62), (-62, 0, 0), 1, c); lid = cyl(.49, 1.5, (0, -.46, 0), (0, 90, 0), w, .03, parent=ld); [cyl(.51, .12, (x, -.46, 0), (0, 90, 0), gm, .01, parent=ld) for x in (-.62, 0, .62)]
    random.seed(2); [coin((random.uniform(-.55, .55), random.uniform(-.30, .30), .62 + random.uniform(0, .16)), (random.uniform(-30, 30), random.uniform(-30, 30), 0), .19, parent=c) for i in range(16)]; p_ = point((0, -.35, 1.1), 70, "#FFC24B", .25)
    rig((0, 0, .7), .85, scale=1.5, key="#CFEFFF", rim="#3FA9FF"); spot((0, -.5, 8), (0, 0, .2), 1600, "#BFEFFF", 26, .9, .6); cam((0, -10.5, 2.9), (0, 0, 1.25), 50); print("chest", px((0, 0, 0), (0, 0, 1.2), (0, 0, .6))); shot("c07/floor", hide_=[c], plate=True); shot("c07/chest", show=[c], catcher=[f], samples=36)
if want("c07/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5); person((0, 0, 0), 0, "#FFC93C", "#231A4F", hair="curly", expr="smug", rh=(.38, -.62, 1.66), lh=(-.40, -.10, .84)); g = phone((.36, -.80, 1.92), (-4, 0, 6), .34, emit=.9, screen="#4B2BC9"); text("₹5L", .40, .02, 0, glow("#FFC93C", 1.6), (0, -.09, .25), (90, 0, 0), g); [box((.13, .02, h), (-.28 + i * .19, -.08, -.70 + h / 2), m=glow("#2FD08A", 1.4), bevel=.01, parent=g) for i, h in enumerate((.18, .30, .42, .62))]
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c07/friend")
