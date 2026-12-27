"""C11 case study Wakefit: a bed on the clouds, an alarm clock, a hill of forms, the mattress, a newspaper."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def cloud(blobs, c="#EFE7FF", parent=None, name="cloud"):
    """blobs = (x, y, z, r). Soft clay cloud: one mesh made of balls, melted together."""
    g = empty(parent=parent, name=name); m = mat(c, rough=.95, sheen=.6, sss=.25)
    os_ = [sphere(r, (x, y, z), (1, .9, .86), m, g, 40) for x, y, z, r in blobs]
    return g
def lying_head(g, loc, shirt="#FF7AA8", hair="long", mask="#2FD0C0", skin=P["skin"]):
    h = empty(loc, (0, 0, 0), 1.18, g); hd = person((0, 0, 0), 0, shirt, hair=hair, expr="smile", closed=True, skin=skin); head = next(o for o in hd.children if o.name.startswith("head"))
    for o in [*hd.children]:
        if o is not head: [bpy.data.objects.remove(c, do_unlink=True) for c in [*o.children_recursive]]; bpy.data.objects.remove(o, do_unlink=True)
    head.parent = h; head.location = (0, 0, 0); head.rotation_euler = (math.radians(-74), 0, math.radians(-62)); bpy.data.objects.remove(hd, do_unlink=True)
    if mask:   # sleep mask + strap
        mm = mat(mask, rough=.7, sheen=.5); sphere(.30, (0, -.226, -.004), (1.06, .50, .40), mm, head, 48); torus(.374, .024, (0, .0, .02), (4, 0, 0), mm, head)
        for x in (-1, 1): tube([(x * .125 - .055, -.366, .012), (x * .125, -.378, -.014), (x * .125 + .055, -.366, .012)], .012, mat("#0C4A4A", rough=.6), head)
    return head
def quilt(g, c="#FF6FA5", cuff="#FFF6E6"):
    bl = mat(c, rough=.88, sheen=.6, bump=.25, bump_scale=5)
    sphere(1, (-.42, .75, .92), (1.52, .98, .44), bl, g, 64); sphere(1, (-1.55, .75, .98), (.34, .52, .36), bl, g, 40)
    tube([(.98, -.10, .96), (1.10, .3, 1.15), (1.14, .75, 1.26), (1.10, 1.2, 1.15), (.98, 1.6, .96)], .15, mat(cuff, rough=.85, sheen=.4), g)

# ---------- 1. the bed in the sky ----------
if want("c11/sky", "c11/bed", "c11/cloudF", "c11/cloud1"):
    reset(1080, 1920, 40); world("#2A1C96", .55)
    # sky: far wall with a gradient, moon, stars and far clouds
    box((60, .1, 40), (0, 16, 0), m=grad([(0, "#7A4DE8"), (.38, "#3B22B0"), (1, "#0B0740")], -9, 9, .9, 0, .75), bevel=0)
    mo = empty((-2.75, 13.5, -.05)); sphere(1.55, (0, 0, 0), m=mat("#FFF0B8", rough=.8, emit=1.25), parent=mo); [sphere(r, (x, -1.42, z), (1, .2, 1), mat("#F1D68C", rough=.9, emit=.9), mo, 24) for x, z, r in ((-.5, .4, .26), (.35, -.35, .20), (.45, .55, .13), (-.35, -.55, .15))]
    rnd = random.Random(4); [sphere(rnd.uniform(.022, .055), (rnd.uniform(-7, 7), 15, rnd.uniform(-2.5, 8)), m=glow("#FFFFFF", 7), seg=8) for _ in range(90)]
    far = cloud([(x, y, z, r) for x, y, z, r in ((-5.2, 11, -2.4, 1.5), (-3.6, 11, -2.7, 1.8), (-1.9, 11.5, -3.0, 1.4), (4.6, 11, -2.7, 1.9), (6.2, 11, -2.2, 1.5), (2.8, 11.5, -3.1, 1.3), (0.4, 12, -3.6, 1.7), (-6.4, 12, .9, .62), (-5.6, 12, .8, .8), (-4.7, 12, .95, .58))], "#B7A2FF")
    # bed (headboard to the right; the reel can mirror it)
    bd = empty((0, 0, 0), name="bed"); wd = mat("#FFC24B", rough=.4, coat=.4)
    box((3.6, 1.95, .34), (0, .75, .42), m=wd, bevel=.08, parent=bd); hb = box((.20, 2.1, 1.45), (1.86, .75, .92), m=wd, bevel=.10, parent=bd); box((.14, 2.0, .62), (-1.86, .75, .55), m=wd, bevel=.07, parent=bd)
    box((3.45, 1.85, .36), (0, .75, .74), m=mat("#F6F2FF", rough=.85, sheen=.3), bevel=.13, parent=bd); box((.74, 1.30, .28), (1.34, .75, 1.03), (0, -10, 0), mat("#FFFFFF", rough=.85, sheen=.3), .13, parent=bd)
    sl = empty((0, 0, 0), name="slp", parent=bd); lying_head(sl, (1.33, .75, 1.36)); quilt(sl)
    cl = cloud([(-2.5, .2, -.30, .78), (-1.7, -.35, -.38, .92), (-.7, -.65, -.42, 1.02), (.45, -.70, -.45, 1.08), (1.55, -.45, -.40, .96), (2.5, .1, -.32, .80), (-2.9, 1.1, -.35, .72), (2.95, 1.0, -.38, .74), (0, 1.4, -.6, 1.3), (-1.4, 1.5, -.5, 1.1), (1.5, 1.5, -.5, 1.1)], "#EFE7FF", bd)
    [coin(l, r, .27, parent=bd) for l, r in (((-1.25, -1.05, .42), (70, 10, 20)), ((-.15, -1.45, .40), (64, -20, -30)), ((1.02, -1.35, .44), (76, 16, 40)), ((2.05, -.72, .40), (60, -8, -14)), ((-2.15, -.62, .30), (66, 24, 8)))]
    # clouds in front of everything
    fr = cloud([(-3.0, -2.9, -1.35, .95), (-1.9, -3.1, -1.55, .85), (-.8, -3.2, -1.72, .80), (.5, -3.2, -1.74, .84), (1.7, -3.1, -1.55, .90), (2.9, -2.9, -1.30, 1.0)], "#D9CBFF", name="front")
    one = cloud([(-.75, 0, 40, .42), (-.25, -.05, 40.12, .58), (.38, 0, 40.05, .50), (.85, .05, 39.94, .34)], "#D9CBFF", name="one")
    area((-3.5, -5, 6), (0, .5, .8), 620, "#FFE2C0", 2.6); area((4, 5, 4), (0, .5, .8), 900, "#8F6BFF", 2, 4); area((-4.5, 4, 3), (0, .5, .8), 520, "#4FB0FF", 1.6, 3.5); area((0, -7, 1.5), (0, 0, .4), 200, "#E3D6FF", 5); area((-3.05, 9, 2.4), (0, 2, 0), 700, "#FFE9A8", 3)
    cam((0, -12.4, 4.3), (0, .4, 1.02), 52); print("sky", px((1.33, .75, 1.36), (-.4, .75, 1.36), (0, -.2, .4), (3.05, 13.5, 2.25), (0, -3.2, -1)))
    shot("c11/sky", hide_=[bd, fr, one], plate=True); shot("c11/bed", show=[bd]); shot("c11/cloudF", show=[fr], samples=32)
    for o in [*one.children]: o.location.z -= 39.3; o.location.x *= 1.0
    shot("c11/cloud1", show=[one], samples=32)

# ---------- 2. alarm clock ----------
if want("c11/clock"):
    reset(900, 1000, 44); rig((0, 0, 1.3), 1.15, scale=1.5); bdy = clay("#FF6FA5", .32)
    torus(1.0, .15, (0, 0, 1.30), (90, 0, 0), bdy); cyl(1.0, .42, (0, .12, 1.30), (90, 0, 0), bdy, .08); cyl(.93, .04, (0, -.12, 1.30), (90, 0, 0), mat("#FFF6E6", rough=.5), 0)
    for i in range(12):
        a = math.radians(i * 30); big = i % 3 == 0; box((.07 if big else .04, .03, .16 if big else .09), (.76 * math.sin(a), -.155, 1.30 + .76 * math.cos(a)), (0, i * 30, 0), mat("#2A1368", rough=.5), .008)
    for x in (-1, 1):
        b = empty((x * .62, .05, 2.42), (0, x * 32, 0)); lathe([(1e-3, .30), (.20, .26), (.33, .12), (.37, 0), (.33, -.01), (1e-3, .02)], gold(.22), parent=b, sub=1); cyl(.035, .22, (0, 0, -.10), m=steel(), parent=b); tube([(x * .50, .05, .30), (x * .74, .0, .02)], .085, bdy, bezier=False)
    cyl(.03, .26, (0, .05, 2.52), m=steel()); sphere(.075, (0, .05, 2.68), m=gold())
    cam((0, -10, 1.6), (0, 0, 1.36), 92); print("clock", px((0, -.14, 1.30), (.93, -.14, 1.30))); shot("c11/clock")

# ---------- 3. forms ----------
def sheet_mesh(places, seed=2):
    """Many paper forms in three meshes (paper, ink, photo). places = list of matrices."""
    import bmesh
    parts = {"paper": [((0, 0, 0), (.80, 1.06, .012))], "ink": [((.02, .40, .009), (.52, .07, .006)), ((.14, .22, .009), (.36, .035, .006)), ((.14, .13, .009), (.36, .035, .006)), *[((0, -.05 - i * .10, .009), (.62, .035, .006)) for i in range(4)]], "pic": [((-.22, .17, .009), (.22, .22, .006))]}
    ms = {"paper": mat("#FFFFFF", rough=.75), "ink": mat("#7C74B8", rough=.7), "pic": mat("#FF7AA8", rough=.6)}; g = empty(name="forms")
    for k, bx in parts.items():
        bm = bmesh.new()
        for M in places:
            for (c, s_) in bx:
                r = bmesh.ops.create_cube(bm, size=1); bmesh.ops.transform(bm, matrix=M @ Matrix.Translation(c) @ Matrix.Diagonal((*s_, 1)), verts=r["verts"])
        me = bpy.data.meshes.new(k); bm.to_mesh(me); bm.free(); obj(me, k, m=ms[k], parent=g)
    return g
def E(l, r, s_=1.0): return Matrix.Translation(l) @ (Matrix.Rotation(math.radians(r[2]), 4, "Z") @ Matrix.Rotation(math.radians(r[1]), 4, "Y") @ Matrix.Rotation(math.radians(r[0]), 4, "X")) @ Matrix.Scale(s_, 4)
if want("c11/form0", "c11/form1", "c11/form2"):
    for i, r in enumerate(((90, 0, 0), (62, 22, 28), (104, -26, -34))):
        if not want(f"c11/form{i}"): continue
        reset(420, 460, 44); rig((0, 0, 0), 1.5, scale=1.0); sheet_mesh([E((0, 0, 0), r)]); cam((0, -7, .5), (0, 0, 0), 150); shot(f"c11/form{i}")
if want("c11/pile"):
    reset(1080, 1100, 40); rig((0, 0, .9), 1.05, scale=1.7); rnd = random.Random(11); pl = []
    for i in range(330):
        t = rnd.random() ** .62; R_ = 2.55 * t; a = rnd.uniform(0, 6.283); h = 2.05 * (1 - t) ** 1.15 + rnd.uniform(-.05, .10)
        pl.append(E((R_ * math.cos(a), R_ * math.sin(a) * .8, max(.02, h)), (rnd.uniform(-26, 26) - 20 * math.sin(a) * t, rnd.uniform(-26, 26) + 22 * math.cos(a) * t, rnd.uniform(0, 360)), rnd.uniform(.70, .86)))
    pl += [E((rnd.uniform(-2.3, 2.3), -1.5 - rnd.random() * .5, .30 + rnd.random() * .35), (60 + rnd.uniform(-14, 14), rnd.uniform(-20, 20), rnd.uniform(-30, 30)), .8) for _ in range(16)]
    sheet_mesh(pl); cam((0, -12, 3.4), (0, 0, .95), 62); print("pile", px((0, 0, 0), (0, 0, 2.1), (-2.5, 0, 0), (2.5, 0, 0))); shot("c11/pile")

# ---------- 4. name, mattresses, newspaper ----------
if want("c11/name"):
    reset(1080, 420, 48); rig((0, 0, 0), .85, scale=1.6, key="#FFF1D6"); text("WAKEFIT", 1.56, .22, .014, mat("#FFF1D6", rough=.34, coat=.5), (0, 0, 0), spacing=1.10); text("WAKEFIT", 1.56, .30, .050, mat("#6D4AFD", rough=.4, coat=.5), (.03, .24, -.06), spacing=1.10); cam((0, -10, -.6), (0, 0, 0), 60); shot("c11/name")
def mattress(c, z=0, parent=None):
    g = empty((0, 0, z), parent=parent, name="mat"); w = mat("#FBF8FF", rough=.8, sheen=.35, bump=.12, bump_scale=8); b_ = mat(c, rough=.7, sheen=.4)
    box((3.5, 1.9, .50), (0, 0, .25), m=w, bevel=.17, parent=g); box((3.53, 1.93, .20), (0, 0, .25), m=b_, bevel=.07, parent=g)
    for zz in (.07, .43): shp = [(x * 1.70, y * .90) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; tube([(-1.62, -.955, zz), (1.62, -.955, zz)], .022, b_, g, bezier=False)
    [sphere(.035, (x, -.05 + y, .505), (1.4, 1.4, .4), b_, g, 14) for x in (-1.2, -.6, 0, .6, 1.2) for y in (-.45, .15, .7)]
    box((.42, .03, .16), (1.15, -.972, .25), m=mat("#FFC24B", rough=.4), bevel=.01, parent=g); return g
if want("c11/mat1", "c11/mat2", "c11/mat3", "c11/top"):
    for i, c in enumerate(("#6D4AFD", "#FF6FA5", "#2FD0C0")):
        if not want(f"c11/mat{i + 1}"): continue
        reset(1080, 700, 44); rig((0, 0, .3), 1.0, scale=1.6); mattress(c); cam((0, -12, 3.1), (0, 0, .30), ortho=4.55); print("mat", px((0, 0, 0), (0, 0, .5), (-1.75, -.95, 0), (1.75, -.95, 0))); shot(f"c11/mat{i + 1}", samples=36)
    if want("c11/top"):
        reset(1080, 900, 44); rig((0, 0, .6), 1.0, scale=1.6); mattress("#FFC24B"); g = empty((0, -.75, -.36)); box((.74, 1.30, .28), (1.24, .75, 1.03), (0, -8, 0), mat("#FFFFFF", rough=.85, sheen=.3), .13, parent=g); lying_head(g, (1.24, .75, 1.36)); quilt(g)
        cam((0, -12, 3.1), (0, 0, .30), ortho=4.55); print("top", px((0, 0, 0), (0, 0, .5))); shot("c11/top")
if want("c11/news"):
    reset(700, 860, 48); rig((0, 0, 0), 1.5, scale=1.3, key="#FFF1D6"); ink = mat("#241A3C", rough=.6); g = empty((0, 0, 0), (0, 0, 0)); box((1.9, .05, 2.5), (0, 0, 0), m=mat("#F7F0DC", rough=.85), bevel=.012, parent=g); box((1.9, .05, 2.48), (.03, .055, -.03), m=mat("#E4DAC0", rough=.85), bevel=.012, parent=g)
    text("KHABAR", .40, .012, .002, ink, (0, -.034, 1.00), parent=g, spacing=1.12); box((1.72, .012, .022), (0, -.030, .79), m=ink, bevel=0, parent=g); text("SONE KE", .40, .012, .002, ink, (0, -.034, .56), parent=g); text("₹9.6 LAKH!", .47, .014, .003, mat("#D7263D", rough=.5), (0, -.036, .17), parent=g)
    box((1.05, .012, .82), (-.33, -.030, -.60), m=mat("#5B3FD6", rough=.6), bevel=.004, parent=g); sphere(.17, (-.62, -.036, -.42), (1, .06, 1), mat("#FFE9A8", rough=.6, emit=.4), g, 32); box((.78, .02, .14), (-.30, -.040, -.84), m=mat("#F6F2FF", rough=.7), bevel=.01, parent=g); sphere(.20, (-.36, -.042, -.76), (1.6, .06, .6), mat("#FF6FA5", rough=.7), g, 32); sphere(.085, (.02, -.046, -.71), (1, .1, 1), mat(P["skin"], rough=.6), g, 24)
    [box((.52, .010, .032), (.58, -.030, -.26 - i * .10), m=mat("#8D849F", rough=.7), bevel=0, parent=g) for i in range(8)]; [box((1.68, .010, .030), (0, -.030, -1.10 - i * .075), m=mat("#8D849F", rough=.7), bevel=0, parent=g) for i in range(2)]
    cam((0, -9, 0), (0, 0, 0), 108); shot("c11/news")

# ---------- 5. friend who sleeps all day ----------
if want("c11/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5); p = person((0, 0, 0), 0, "#7FD6FF", "#4B6FD6", hair="curly", expr="smile", closed=True, lh=(-.20, -.52, 1.22), rh=(.22, -.52, 1.10), head_rot=(6, 15, 0), shoe="#FF7AA8")
    box((.98, .34, .74), (.02, -.40, 1.20), (0, 8, 0), mat("#FFFFFF", rough=.85, sheen=.4), .15); [sphere(.082, l, m=mat(P["skin"], rough=.5, sss=.18)) for l in ((-.24, -.62, 1.24), (.26, -.62, 1.10))]
    hd = next(o for o in p.children if o.name.startswith("head")); mm = mat("#2FD0C0", rough=.7, sheen=.5); sphere(.30, (0, -.20, .215), (.92, .46, .30), mm, hd, 48); torus(.330, .020, (0, .0, .20), (-6, 0, 0), mm, hd)
    cam((0, -11, 1.7), (0, 0, 1.27), 105); shot("c11/friend")
