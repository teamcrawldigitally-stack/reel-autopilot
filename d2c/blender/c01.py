"""C01 popcorn: cinema counter, three tubs, a trap, the fake medium, the professor's test, three packs."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

_k = {}
def kernel(seed):
    import bmesh
    if seed in _k and _k[seed].name in bpy.data.meshes: return _k[seed]
    rnd = random.Random(seed); bm = bmesh.new()
    for i in range(rnd.randint(5, 7)):
        a = rnd.random() * 6.28; b = rnd.uniform(-1, 1)
        d = Vector((math.cos(a) * math.sqrt(1 - b * b), math.sin(a) * math.sqrt(1 - b * b), b)) * rnd.uniform(.38, .6); r = rnd.uniform(.38, .6)
        g = bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r)
        for v in g["verts"]:
            k = v.co.normalized(); v.co *= 1 + .10 * math.sin(k.x * 9 + seed) * math.cos(k.y * 8 + i) + .05 * math.sin(k.z * 15); v.co += d
    me = bpy.data.meshes.new("k"); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    _k[seed] = me; return me

def tub(x=0, y=0, h=1.35, r1=.5, r2=.66, letter="M", c1=P["crimson"], c2="#FFF6E6", seed=1, parent=None, fill=True):
    g = empty((x, y, 0), parent=parent, name="tub" + letter); n = 20; seg = n * 6; vs, fs, mi = [], [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, z in ((r1, 0), (r2, h)): vs.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(seg): j = (i + 1) % seg; fs.append((i * 2, j * 2, j * 2 + 1, i * 2 + 1)); mi.append(((i + 3) // 6) % 2)
    me = bpy.data.meshes.new("tub"); me.from_pydata(vs, [], fs); me.update()
    o = obj(me, "tub", m=[mat(c1, rough=.38, coat=.4), mat(c2, rough=.38, coat=.4)], parent=g)
    for p, k in zip(me.polygons, mi): p.material_index = k; p.use_smooth = True
    mod(o, "SOLIDIFY", thickness=.03); torus(r2, .035, (0, 0, h), m=mat(c2, rough=.35, coat=.4), parent=g)
    rnd = random.Random(seed); pop = [mat("#FFF3CF", rough=.62, sss=.2), mat("#FFE08C", rough=.6, sss=.2)]
    if fill:
        for i in range(int(100 * (r2 / .7) ** 2)):
            a = rnd.random() * 6.283; rr = r2 * .93 * math.sqrt(rnd.random()); z = h - .05 + (1 - (rr / r2) ** 2) * r2 * .66 * rnd.uniform(.55, 1)
            obj(kernel(rnd.randint(0, 7)), "k", (rr * math.cos(a), rr * math.sin(a), z), [rnd.random() * 360 for _ in range(3)], .135 * rnd.uniform(.85, 1.15), pop[int(rnd.random() < .35)], g)
    t = math.degrees(math.atan((r2 - r1) / h)); R = r1 + (r2 - r1) * .47
    # badge follows the curve of the tub
    b = cyl(r2 * .60, .30, (0, -R + .10, h * .47), (90 + t, 0, 0), mat("#FFC93C", rough=.35, coat=.4), .03, parent=g)
    text(letter, r2 * .92, .05, .008, mat(P["crimson"], rough=.4), (0, -R - .085, h * .47), (90 + t, 0, 0), g)
    return g

CAM = dict(loc=(0, -11, 2.5), target=(0, 0, .92), lens=50)
def hall():
    """Counter with a light strip, bulbs and a warm popcorn machine far behind (out of focus)."""
    reset(1080, 1920, 36); world("#1A0838", .26)
    top = box((14, 3.4, .28), (0, .5, -.14), m=mat("#3A0B2E", rough=.14, coat=1.0), bevel=.05, name="counter")
    box((14, .3, 5), (0, -.95, -2.7), m=mat("#1C0836", rough=.4, coat=.3), bevel=.02)
    for i in range(15): box((.05, .05, 4.6), (-7 + i, -1.12, -2.85), m=mat("#3C1560", rough=.3, coat=.4), bevel=.01)
    box((14, .05, .05), (0, -1.12, -.42), m=glow("#FFB347", 3.2), bevel=0)
    box((30, .2, 20), (0, 9, 4), m=mat("#12041C", rough=.9), bevel=0)
    for i in range(20): cyl(.44, 16, (-7.6 + i * .8, 8.7 + .12 * (i % 2), 4), m=mat("#4A0A24", rough=.8, sheen=.3), bevel=0, seg=32)
    g = empty((-3.1, 5.4, -.2)); box((2.5, 1.6, .5), (0, 0, .2), m=mat("#A3172B", rough=.35, coat=.4), parent=g); box((2.6, 1.7, .5), (0, 0, 3.6), m=mat("#A3172B", rough=.35, coat=.4), parent=g)
    for x in (-1.15, 1.15): cyl(.05, 2.9, (x, -.75, 1.9), m=gold(), parent=g)
    box((2.3, .1, 2.9), (0, .7, 1.9), m=glow("#FF9A3D", .55), bevel=0, parent=g); sphere(1.0, (0, 0, .5), (1.1, .6, .9), mat("#FFE3A8", rough=.7, bump=1, bump_scale=6), g)
    point((-3.1, 4.3, 2.2), 90, "#FFB65A", .5)
    for z, y in ((5.75, 6.5), (6.6, 7.4)): bulb_row(14, (-6.5, y, z), (6.5, y, z), .10, "#FFB851", 9)
    bulb_row(9, (3.0, 6.0, .6), (3.0, 6.0, 5.0), .09, "#FF5A86", 7); bulb_row(7, (4.1, 7.0, .6), (4.1, 7.0, 4.8), .09, "#8F6BFF", 8)
    rig((0, 0, .9), 1.1, scale=1.35, key="#FFE9C8", rim="#FF3D7F", rim2="#7A5CFF")
    cam(CAM["loc"], CAM["target"], CAM["lens"], dof=(0, 0, .9), fstop=.22)
    return top

if want("c01/hall", "c01/tubS", "c01/tubM", "c01/tubL", "c01/jawF", "c01/jawB"):
    top = hall()
    S, M_, L_ = tub(-1.45, 0, 1.0, .40, .53, "S", seed=3), tub(-.14, .05, 1.36, .50, .66, "M", seed=5), tub(1.26, 0, 1.78, .60, .80, "L", seed=8)
    # steel trap: two toothed arcs that close around the large tub
    def jaw(y, tilt):
        j = empty((1.22, y, .02), (tilt, 0, 0)); m = mat("#D5D9E6", rough=.22, metal=.75, coat=.4); R = .96
        pts = [(R * math.cos(math.radians(a)), 0, R * 1.02 * math.sin(math.radians(a))) for a in range(0, 181, 12)]
        tube(pts, .055, m, j)
        for a in range(18, 170, 18):
            c, s_ = math.cos(math.radians(a)), math.sin(math.radians(a))
            t_ = cyl(.085, .26, (c * (R - .15), 0, s_ * (R * 1.02 - .15)), m=m, r2=.004, bevel=0, seg=20, parent=j); t_.rotation_euler = (0, math.radians(-90 - a), 0)
        return j
    jf, jb = jaw(-.86, 8), jaw(.80, -8)
    print("feet", px((-1.45, 0, 0), (-.14, 0, 0), (1.26, 0, 0)), "tops", px((-1.45, 0, 1.0), (-.14, 0, 1.36), (1.26, 0, 1.78)))
    shot("c01/hall", hide_=[S, M_, L_, jf, jb], plate=True)
    for g, n in ((S, "S"), (M_, "M"), (L_, "L")): shot("c01/tub" + n, show=[g], catcher=[top], samples=32)
    shot("c01/jawF", show=[jf], samples=32); shot("c01/jawB", show=[jb], samples=32)

if want("c01/lab", "c01/plan3", "c01/prof"):
    f = studio(floor="#150A46", glow_e=700)
    def disc(x, c, e=2.2):
        g = empty((x, 0, 0)); cyl(1.18, .10, (0, 0, .05), m=mat("#22135E", rough=.35, coat=.5), bevel=.03, parent=g); torus(1.18, .035, (0, 0, .10), m=glow(c, e), parent=g); return g
    def mag(x, y, c, parent, s=1.0):
        g = empty((x, y, .1), (0, 0, 8), s, parent); box((.95, .12, 1.25), (0, 0, .63), m=mat("#FFF6E6", rough=.6), bevel=.02, parent=g); box((.97, .05, 1.27), (0, -.06, .635), m=mat(c, rough=.35, coat=.5), bevel=.015, parent=g)
        box((.70, .02, .16), (0, -.095, 1.06), m=mat("#FFF6E6", rough=.5), bevel=.005, parent=g); sphere(.24, (0, -.09, .60), (1, .2, 1), mat("#FFC93C", rough=.4), g); box((.7, .02, .05), (0, -.095, .24), m=mat("#FFF6E6", rough=.5), bevel=0, parent=g); return g
    def dev(x, y, parent, s=.62): return phone((x, y, .1 + 1.03 * s), (0, 0, -6), s, parent, screen="#7B5CFF", emit=1.6)
    A, B, Z = disc(-1.45, "#9A7BFF"), disc(1.45, "#FFC93C"), disc(0, "#A9AEC4", 1.4)
    A.location.y = B.location.y = 0; Z.location.y = 1.55; Z.scale = (.70,) * 3
    dev(-.02, .62, A); mag(-.34, .70, "#FF4D5E", B); dev(.46, .58, B); mag(0, .35, "#8F93A8", Z, .95)
    prof = person((0, 3.0, 0), 0, "#F3EEFF", "#2A1368", hair="bald", hair_c="#DAD6E6", expr="smile", glasses=True, beard=True, rh=(.60, -.35, 1.72), scale=1.0)
    rig((0, 0, .8), 1.5, scale=1.7); spot((0, -1, 9), (0, .4, 0), 1500, "#FFE9C8", 44, .8, .6)
    cam((0, -11.6, 7.4), (0, .95, 1.10), 50)
    print("discA", px((-1.45, 0, .1), (-2.63, 0, .1), (-1.45, -1.18, .1)), "discB", px((1.45, 0, .1), (2.63, 0, .1), (1.45, -1.18, .1)), "discZ", px((0, 1.55, .1), (.83, 1.55, .1), (0, .72, .1)), "prof", px((0, 3, 0), (0, 3, 3.55)), "cards", px((-1.45, .62, 1.4), (1.45, .62, 1.4), (0, 1.8, 1.1)))
    shot("c01/lab", hide_=[Z, prof], plate=True); shot("c01/plan3", show=[Z], catcher=[f], samples=32); shot("c01/prof", show=[prof], catcher=[f], samples=36)

if want("c01/podium", "c01/packS", "c01/packM", "c01/packL"):
    f = studio(floor="#170A4C", wall="#23106E", glow_e=1100)
    for x, w_, h_ in ((-1.42, 1.25, .30), (0, 1.35, .55), (1.48, 1.55, .85)): box((w_, 1.5, h_), (x, .2, h_ / 2), m=mat("#3618B4", rough=.32, coat=.6), bevel=.06)
    a = jar((-1.42, 0, .30), .86, "#FF7AA8", "#FFF1D6", t="100g"); b = jar((0, 0, .55), 1.12, "#1FB6C9", "#FFF1D6", t="240g"); c = jar((1.48, 0, .85), 1.42, "#FFC02E", "#FFF1D6", t="300g")
    rig((0, 0, 1.0), 1.35, scale=1.45); spot((1.5, -3, 8), (1.48, 0, 1.4), 900, "#FFE9C8", 26, .8, .5)
    cam((0, -11, 2.6), (0, 0, 1.05), 50); print("packs", px((-1.42, 0, .3), (0, 0, .55), (1.48, 0, .85)))
    shot("c01/podium", hide_=[a, b, c], plate=True)
    for g, n in ((a, "S"), (b, "M"), (c, "L")): shot("c01/pack" + n, show=[g], samples=32)

if want("c01/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    p = person((0, 0, 0), 0, "#2FD08A", "#231A4F", hair="curly", expr="happy", lh=(-.52, -.50, 1.02), rh=(.52, -.50, 1.02)); t = tub(0, -.52, 1.1, .36, .50, "L", seed=11); t.location = (0, -.56, .52)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c01/friend")

if want("c01/kern0", "c01/kern1", "c01/kern2", "c01/kern3"):
    for i in range(4):
        reset(220, 220, 24); rig((0, 0, 0), 1.0); obj(kernel(i), "k", (0, 0, 0), (20 * i, 40, 70 * i), .62, mat("#FFF3CF" if i % 2 == 0 else "#FFE08C", rough=.6, sss=.2)); cam((0, -9, .5), (0, 0, 0), 130); shot(f"c01/kern{i}")
