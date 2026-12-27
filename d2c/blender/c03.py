"""C03 what India ordered in 2026: biryani handi, Dubai chocolate stack, three rising products, crowded vs empty market, 2027."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
from lib3d import _bm
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def rice(parent, n, R, h, z, seed=1, k=1.0):
    """Heap of long grains, mint, fried onion and lemon."""
    rnd = random.Random(seed); g = _bm(lambda b, bm: b.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=1))
    for p in g.polygons: p.use_smooth = True
    ms = [mat("#FFF7E3", rough=.5, sss=.1), mat("#FFF7E3", rough=.5, sss=.1), mat("#FFC53A", rough=.5), mat("#FF9A2E", rough=.5)]
    sphere(1, (0, 0, z - .02), (R * .97, R * .97, h * .93), mat("#F6C25A", rough=.8), parent)
    for i in range(n):
        a = rnd.random() * 6.283; u = math.sqrt(rnd.random()); r = R * u; zz = z + h * math.sqrt(max(0, 1 - u * u)) + rnd.uniform(-.01, .03) * k
        obj(g, "r", (r * math.cos(a), r * math.sin(a), zz), (rnd.uniform(-35, 35), rnd.uniform(-35, 35), rnd.uniform(0, 360)), (.105 * k, .026 * k, .026 * k), ms[rnd.randint(0, 3)], parent)
    for i in range(int(n * .03)):
        a = rnd.random() * 6.283; u = rnd.random() * .8; r = R * u; zz = z + h * math.sqrt(1 - u * u) + .03 * k
        sphere(.09 * k, (r * math.cos(a), r * math.sin(a), zz), (1.2, .7, .14), mat("#2FA84F", rough=.45), parent, 12, rot=(rnd.uniform(-30, 30), rnd.uniform(-30, 30), rnd.uniform(0, 360)))
    for i in range(int(n * .03)):
        a = rnd.random() * 6.283; u = rnd.random() * .85; r = R * u; zz = z + h * math.sqrt(1 - u * u) + .03 * k
        tube([(0, 0, 0), (.06 * k, .03 * k, .02 * k), (.12 * k, 0, 0)], .014 * k, mat("#7A3A14", rough=.45), parent, loc=(r * math.cos(a), r * math.sin(a), zz), rot=(0, 0, rnd.uniform(0, 360)))

def handi():
    g = empty(name="handi"); cop = mat("#D2702E", rough=.26, metal=.55, coat=.5)
    lathe([(1e-3, 0), (.62, .02), (1.02, .22), (1.26, .62), (1.27, .95), (1.10, 1.28), (1.02, 1.40), (1.05, 1.50), (1.22, 1.58), (1.24, 1.62), (1.18, 1.62), (1.0, 1.52)], cop, parent=g, sub=1)
    for z, r in ((.62, 1.275), (.95, 1.285)): torus(r, .022, (0, 0, z), m=gold(), parent=g)
    for s_ in (-1, 1): torus(.20, .045, (s_ * 1.28, 0, 1.12), (90, 0, 0), gold(), g)
    rice(g, 900, 1.02, .50, 1.50, 3)
    for a, r, rz in ((-70, .55, 20), (-20, .62, 60), (-120, .60, -20)):  # lemon + egg
        x, y = r * math.cos(math.radians(a)), r * math.sin(math.radians(a)); z = 1.52 + .5 * math.sqrt(1 - (r / 1.02) ** 2) + .06
        e = empty((x, y, z), (62, 0, rz), 1, g)
        if a == -20: cyl(.17, .06, (0, 0, 0), m=mat("#FFE04A", rough=.35, coat=.4), bevel=.015, parent=e); cyl(.14, .065, (0, 0, .002), m=mat("#FFF3A0", rough=.4), bevel=.01, parent=e)
        else: sphere(.19, (0, 0, 0), (1.2, .92, .45), mat("#FFFFFF", rough=.3, sss=.2), e, 28); sphere(.10, (0, 0, .06), (1, 1, .5), mat("#FFB31F", rough=.4), e, 24)
    return g

if want("c03/street", "c03/handi"):
    reset(1080, 1920, 36); world("#160A3E", .28)
    t = box((9, 3.4, .22), (0, .6, -.11), m=mat("#5A2F1C", rough=.4, coat=.35, bump=.2, bump_scale=6), bevel=.05); box((9, .2, 4), (0, -.95, -2.2), m=mat("#1E0C48", rough=.6), bevel=0)
    for i in range(12): box((.06, .06, 3.8), (-4.4 + i * .8, -1.08, -2.2), m=mat("#2F1668", rough=.5), bevel=0)
    box((60, .2, 40), (0, 24, 8), m=mat("#0E0636", rough=.9), bevel=0)
    rnd = random.Random(9)   # far city as soft lights
    for i in range(70): sphere(rnd.uniform(.07, .16), (rnd.uniform(-9, 9), rnd.uniform(12, 22), rnd.uniform(-.5, 7.5)), m=glow(rnd.choice(["#FFC24B", "#FF7AA8", "#7B5CFF", "#FFE3A8", "#3FC7E8"]), rnd.uniform(3, 9)), seg=12)
    for y, z, n in ((4.5, 5.1, 9), (6.5, 5.9, 11)):
        pts = [(-5 + i * 10 / (n - 1), y, z - .55 * math.sin(math.pi * ((i * 4 / (n - 1)) % 1))) for i in range(n)]; tube(pts, .015, mat("#0A0520")); [sphere(.10, (p[0], p[1], p[2] - .12), m=glow("#FFBE55", 12), seg=14) for p in pts]
    H_ = handi(); rig((0, 0, 1.1), 1.15, scale=1.5, key="#FFDCA6", rim="#FF5A3D", rim2="#7A5CFF"); point((0, .2, 3.2), 120, "#FFC070", .4)
    cam((0, -11, 3.5), (0, 0, .98), 50, dof=(0, -.6, 1.2), fstop=.22); print("handi", px((0, 0, 0), (0, 0, 1.6), (-1.24, 0, 1.6), (1.24, 0, 1.6)))
    shot("c03/street", hide_=[H_], plate=True); shot("c03/handi", show=[H_], catcher=[t], samples=36)

if want("c03/bowl"):
    reset(560, 480, 32); rig((0, 0, .4), 1.2); g = empty()
    lathe([(1e-3, 0), (.50, 0), (.56, .03), (.78, .52), (.84, .55), (.84, .58), (.76, .57), (.70, .45)], mat("#FFF6E6", rough=.35, coat=.4), parent=g, sub=1); rice(g, 260, .72, .34, .50, 5, 1.25)
    cam((0, -9, 4.2), (0, 0, .42), 130); shot("c03/bowl")

if want("c03/choco", "c03/chocoL"):
    def bar(broken):
        g = empty(); m = mat("#5A2A14", rough=.32, coat=.45); W_, D_, H_ = 2.3, 1.15, .40
        box((W_, D_, H_), (0, 0, H_ / 2), m=m, bevel=.05, parent=g)
        for i in range(5):
            for j in range(3): box((W_ / 5 - .05, D_ / 3 - .05, .10), (-W_ / 2 + W_ / 5 * (i + .5), -D_ / 2 + D_ / 3 * (j + .5), H_ + .02), m=m, bevel=.03, parent=g)
        if broken:
            rnd = random.Random(1); box((.02, D_ - .14, H_ - .13), (W_ / 2 + .012, 0, H_ / 2), m=mat("#7FB53A", rough=.6, bump=.6, bump_scale=24), bevel=.01, parent=g)
            box((W_ - .1, .02, H_ - .15), (0, -D_ / 2 - .006, H_ / 2 - .005), m=mat("#86BD3F", rough=.6, bump=.6, bump_scale=24), bevel=.01, parent=g)
            for i in range(90): tube([(0, 0, 0), (.05, .01, .02), (.11, 0, -.01)], .012, mat(rnd.choice(["#A8D45C", "#E0B45A", "#7FB53A"]), rough=.5), g, loc=(rnd.uniform(-W_ / 2 + .08, W_ / 2 - .15), -D_ / 2 - .02, rnd.uniform(.08, H_ - .12)), rot=(rnd.uniform(0, 360), rnd.uniform(0, 360), rnd.uniform(0, 360)))
        return g
    for nm, br in (("choco", True),):
        reset(820, 420, 36); rig((0, 0, .2), 1.35); bar(br); cam((0, -9, 2.6), (0, 0, .22), 118); shot("c03/" + nm)

if want("c03/ped3", "c03/matcha", "c03/protein", "c03/coconut", "c03/ped1"):
    f = studio(floor="#150A48", wall="#1C0E5C", glow_e=900); cs = ("#5BE08C", "#5CC8FF", "#FFC93C"); xs = (-1.42, 0, 1.42)
    for x, c in zip(xs, cs): cyl(.62, .62, (x, 0, .31), m=mat("#2A1684", rough=.35, coat=.5), bevel=.05); torus(.62, .03, (x, 0, .62), m=glow(c, 4)); torus(.64, .03, (x, 0, .03), m=glow(c, 3))
    a = empty((xs[0], 0, .66), (0, 0, 0), 1.12)
    lathe([(1e-3, .03), (.255, .03), (.36, 1.10), (1e-3, 1.10)], grad([(0, "#FFFDF4"), (.30, "#F6F8E2"), (.52, "#A9D06A"), (1, "#4E9A35")], .72, 1.88), parent=a)
    lathe([(1e-3, 0), (.29, 0), (.30, .03), (.41, 1.32), (.39, 1.32), (.28, .05)], mat("#DFF6FF", rough=.05, alpha=.16, coat=1.0), parent=a)
    for i, (x, y, z, r) in enumerate(((-.10, -.12, 1.10, 20), (.14, -.05, 1.14, 50), (0, .12, 1.12, 5), (-.02, -.18, .98, 70))): box((.2, .2, .2), (x, y, z), (15 * i, 20, r), mat("#F2FFF6", rough=.08, alpha=.55, coat=1), .035, parent=a)
    tube([(.10, 0, .5), (.24, 0, 1.75)], .035, clay("#2FD08A", .35), a, bezier=False)
    b = empty((xs[1], 0, .66), (0, 0, 0), 1.1); lathe([(1e-3, 0), (.44, 0), (.47, .04), (.47, 1.02), (.40, 1.12), (1e-3, 1.12)], mat("#1B1433", rough=.3, coat=.6), parent=b); cyl(.42, .22, (0, 0, 1.22), m=clay("#5CC8FF", .35), bevel=.03, parent=b); lathe([(.475, .22), (.475, .86)], clay("#5CC8FF", .4), parent=b)
    text("PROTEIN", .235, .02, .003, mat("#1B1433", rough=.4), (0, -.485, .62), (90, 0, 0), b); text("24g", .19, .02, .003, mat("#FFFFFF", rough=.4), (0, -.485, .38), (90, 0, 0), b)
    c = empty((xs[2], 0, .66), (0, 0, 0), 1.12)
    lathe([(1e-3, 0), (.26, .02), (.46, .20), (.55, .50), (.52, .78), (.38, .98), (.26, 1.03), (.24, 1.0), (.20, .92), (1e-3, .90)], mat("#5FB548", rough=.42, coat=.35, bump=.15, bump_scale=8), parent=c, sub=1); torus(.30, .055, (0, 0, 1.0), m=mat("#FFF9E8", rough=.5), parent=c); cyl(.25, .02, (0, 0, .96), m=mat("#EAF7FF", rough=.1, coat=1), bevel=0, parent=c)
    tube([(.02, 0, .9), (.16, -.04, 1.30), (.34, -.06, 1.42)], .038, clay("#FF4D5E", .35), c)
    u = empty((-.16, 0, 1.42), (0, -24, 0), 1, c)
    for i in range(8):
        a0, a1 = 2 * math.pi * i / 8, 2 * math.pi * (i + 1) / 8; me = bpy.data.meshes.new("um"); me.from_pydata([(0, 0, .14), (.36 * math.cos(a0), .36 * math.sin(a0), 0), (.36 * math.cos(a1), .36 * math.sin(a1), 0)], [], [(0, 1, 2)]); me.update(); o = obj(me, "um", m=clay(("#FF7AA8", "#FFF6E6")[i % 2], .5), parent=u); mod(o, "SOLIDIFY", thickness=.012)
    tube([(0, 0, .15), (0, 0, -.55)], .014, mat("#C79A63"), u, bezier=False)
    rig((0, 0, 1.2), 1.25, scale=1.5); cam((0, -11, 2.7), (0, 0, 1.12), 50); print("ped", px(*[(x, 0, .66) for x in xs], *[(x, 0, 2.1) for x in xs]))
    shot("c03/ped3", hide_=[a, b, c], plate=True)
    for g, n in ((a, "matcha"), (b, "protein"), (c, "coconut")): shot("c03/" + n, show=[g], samples=40)

if want("c03/bheed", "c03/khaali"):
    def ground(): 
        f = studio(floor="#170B4E", wall="#170B4E", glow_e=0); return f
    if want("c03/bheed"):
        ground(); rnd = random.Random(4)
        for r in range(4):
            for i in range(4):
                x = -3.0 + i * 2.0 + (r % 2) * .55; y = 1.0 + r * 2.35
                shop((x, y, 0), rnd.uniform(-8, 8), .78, sign="BIRYANI", wall=rnd.choice(["#7A2A3C", "#5B2A8C", "#8A3B1E"]), c1=rnd.choice(["#D7263D", "#FF9F2E", "#C2185B"]), goods=False, sign_size=.34, lit=.75)
        cl_ = ["#FFC24B", "#FF7AA8", "#6D4AFD", "#2FD08A", "#FFF1D6", "#1FB6C9"]
        for i in range(44):
            x, y = rnd.uniform(-3.3, 3.3), rnd.choice([-1.6, -1.0, -.4, 2.35, 4.7]) + rnd.uniform(-.25, .25)
            g = empty((x, y, 0), (0, 0, rnd.uniform(130, 230)), .55); lathe([(1e-3, 0), (.24, .02), (.30, .3), (.26, .85), (.12, 1.05), (1e-3, 1.06)], clay(rnd.choice(cl_), .6), parent=g, seg=24); sphere(.27, (0, 0, 1.30), m=mat(P["skin"], rough=.5), parent=g, seg=20); sphere(.285, (0, .04, 1.35), m=mat(P["hair"], rough=.5), parent=g, seg=20)
        rig((0, 2, 0), 1.0, scale=2.6, key="#FFD9A0"); cam((0, -12.5, 9.2), (0, 2.1, .4), 50); shot("c03/bheed", plate=True)
    if want("c03/khaali"):
        ground(); shop((0, 1.2, 0), -12, 1.15, sign="NAYA", wall="#1F8F63", c1="#2FD08A", goods=True, sign_size=.36, lit=1.0, signc="#FFC93C")
        for i in range(3): torus(2.3 + i * 1.5, .02, (0, 1.2, .02), m=glow("#6D4AFD", 1.6 - .4 * i))
        g = person((1.9, -.5, 0), -28, "#FFC24B", hair="side", expr="happy", rh=(.60, -.30, 1.75), scale=.72)
        rig((0, 1, .6), 1.0, scale=2.2, key="#FFE9C8"); spot((0, -1, 10), (0, 1.0, .5), 2600, "#FFE9C8", 34, .8, .6); cam((0, -12.5, 7.4), (0, 1.6, .35), 50); shot("c03/khaali", plate=True)

if want("c03/2027", "c03/block", "c03/plant0", "c03/plant1", "c03/plant2", "c03/plant3"):
    f = studio(floor="#1A0C55", wall="#2B1377", glow_c="#FF8A3D", glow_e=0); sun = sphere(2.3, (0, 11.5, 1.2), (1, .1, 1), glow("#FFB347", 2.2)); spot((0, 9.5, 1.5), (0, 13, 2.4), 9000, "#FF7A3D", 120, 1, 1.5)
    for i in range(9): sphere(rnd_ := 1.6 + .5 * math.sin(i * 2.1), (-9 + i * 2.3, 12.2, -.9), (1.5, .3, 1.2), mat("#1D0D5E", rough=.9))
    t = text("2027", 1.75, .55, .05, gold(.3), (0, 2.4, .72), (90, 0, 0), spacing=1.04)
    bl = box((1.35, 1.2, 2.35), (-1.15, -.2, 1.175), m=mat("#8F93A8", rough=.7, bump=.4, bump_scale=5), bevel=.10); 
    pots = []
    def plant(n):
        g = empty((1.18, -.2, 0), name=f"plant{n}"); lathe([(1e-3, 0), (.36, 0), (.46, .50), (.52, .52), (.52, .64), (.44, .64), (.42, .56), (1e-3, .55)], clay("#FF7A4A", .5), parent=g); cyl(.42, .03, (0, 0, .57), m=mat("#3A2418", rough=.9, bump=.6), bevel=0, parent=g)
        H_ = (.55, 1.25, 2.15, 3.15)[n]; st = clay("#3FBF5F", .45); tube([(0, 0, .55), (.05 * (n + 1), 0, .55 + H_ * .5), (0, 0, .55 + H_)], .035 + .018 * n, st, g)
        leaf = [(0, 0, -.05, -.1, .12, .04), (.30, .16, .16, .10, .44, .22), (.62, .10, .52, .22, .52, 0), (.28, -.14, .44, -.10, .10, -.16)]
        k = (3, 5, 8, 12)[n]
        for i in range(k):
            zf = .30 + .70 * (i + 1) / k; o = shape(leaf, .02, .012, clay("#2FD08A" if i % 2 else "#58D97A", .42), (0.03, 0, .55 + H_ * zf), (70 - 20 * (i % 2), 0, i * 137), g, scale=(.55, .75, .95, 1.1)[n] * (1.1 - .35 * zf)); 
        if n == 3:
            for i in range(5): coin((.34 * math.cos(i * 1.3), -.30 - .05 * i % .2, 1.7 + i * .42), (90, 0, 20 * (i - 2)), .17, parent=g)
        return g
    pl = [plant(n) for n in range(4)]
    rig((0, 0, 1.2), 1.15, scale=1.6, rim="#FF7A3D", key="#FFE3B8"); cam((0, -11, 2.4), (0, 0, 1.25), 50); print("2027", px((-1.15, -.2, 0), (-1.15, -.2, 2.35), (1.18, -.2, 0), (1.18, -.2, 3.7), (0, 2.4, .2), (0, 2.4, 1.5)))
    shot("c03/2027", hide_=[bl, *pl], plate=True); shot("c03/block", show=[bl], catcher=[f], samples=32)
    for i, g in enumerate(pl): shot(f"c03/plant{i}", show=[g], catcher=[f], samples=32)

if want("c03/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    person((0, 0, 0), 6, "#FFC93C", "#231A4F", hair="side", expr="happy", rh=(.52, -.45, 1.95), lh=(-.42, -.40, 1.15), look=(.012, .012)); g = empty((.56, -.52, 2.18), (0, 0, 0), .9); sphere(.20, (0, 0, .20), (1, 1, 1.05), glow("#FFE08A", 3.2), g); cyl(.09, .14, (0, 0, -.04), m=steel(), bevel=.01, parent=g)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c03/friend")
