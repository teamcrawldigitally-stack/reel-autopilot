"""C05 the hidden shop behind 10-minute delivery: night lane, plain front, racks, map, rack slot, one hero product."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)
def road(z=0, y=-1.7, w=1.5):
    box((40, w, .06), (0, y, z + .0), m=mat("#1A1238", rough=.55), bevel=0)
    for i in range(20): box((.55, .06, .02), (-12 + i * 1.25, y, z + .04), m=mat("#D9D0F5", rough=.6), bevel=0)
    for s_ in (-1, 1): box((40, .14, .10), (0, y + s_ * (w / 2 + .07), z + .03), m=mat("#4A3A94", rough=.6), bevel=.02)

if want("c05/city", "c05/hidden", "c05/home"):
    reset(1080, 1920, 36); world("#160B52", .42)
    f = box((60, 60, .1), (0, 20, -.05), m=mat("#170C4A", rough=.7), bevel=0); road()
    rnd = random.Random(11); xs = [(-2.05, .3, 1.15, 1.9, "#3A1F9E"), (-.75, .5, 1.1, 2.9, "#2B1786"), (1.75, .35, 1.2, 2.3, "#33209A"), (3.1, .4, 1.2, 1.6, "#2B1786"), (-3.4, .5, 1.2, 2.6, "#2B1786")]
    for i, (x, y, w, h, c) in enumerate(xs): tower(x, y, w, 1.0, h, c, i + 1, .5)
    for i in range(13): tower(-7 + i * 1.18, 3.0 + (i % 2) * .8, 1.05, 1.0, rnd.uniform(2.6, 4.6), rnd.choice(["#22127A", "#2A1890", "#1C0F66"]), i + 20, .4)
    for i in range(12): tower(-8 + i * 1.5, 6.4, 1.3, 1.0, rnd.uniform(3.6, 6.0), "#1A0E60", i + 50, .28)
    hid = empty((.50, .30, 0)); hm = mat("#2A2450", rough=.8, bump=.15); box((1.15, 1.0, 1.35), (0, 0, .675), m=hm, bevel=.03, parent=hid); box((.62, .05, .82), (0, -.51, .42), m=mat("#3E3A66", rough=.5, metal=.3), bevel=.01, parent=hid); [box((.60, .02, .02), (0, -.545, .15 + i * .13), m=mat("#24204A"), bevel=0, parent=hid) for i in range(6)]
    lit = empty((.50, .30, 0)); box((1.17, 1.02, 1.37), (0, 0, .675), m=mat("#6D4AFD", rough=.5, emit=.55), bevel=.03, parent=lit); box((.64, .06, .84), (0, -.51, .42), m=glow("#E9DCFF", 3.2), bevel=.01, parent=lit); [box((1.2, .03, .035), (0, -.53, z), m=glow("#C9B0FF", 6), bevel=0, parent=lit) for z in (1.36, .02)]; pl_ = point((.5, -.9, .7), 60, "#8F6BFF", .3)
    for x in (-2.7, -.10, 1.12, 2.5): tube([(x, -.72, 0), (x, -.72, 1.25), (x + .16, -.80, 1.36)], .025, mat("#15102E")); sphere(.07, (x + .18, -.82, 1.33), m=glow("#FFD98A", 16), seg=16); point((x + .18, -.86, 1.22), 9, "#FFC36B", .08)
    rig((0, 0, 1), .55, scale=2.2, key="#A9B8FF", rim="#7A4DFF"); sphere(.52, (2.3, 14, 9.4), m=glow("#FFF3D6", 2.0))
    cam((0, -12.5, 5.6), (0, .2, 1.62), 50, dof=(0, -.4, .8), fstop=.30); print("city", px((.5, -.2, .7), (-2.05, -.2, 1.0), (0, -1.7, .05), (-6, -1.7, .05)))
    pl_.hide_render = True; shot("c05/city", hide_=[lit], plate=True); pl_.hide_render = False; shot("c05/hidden", show=[lit], samples=32)

if want("c05/front"):
    reset(1080, 1920, 36); world("#130848", .35); box((60, 30, .1), (0, 8, -.05), m=mat("#1A0F4E", rough=.6), bevel=0)
    w_ = mat("#342C66", rough=.85, bump=.25, bump_scale=9); box((9, .4, 6), (0, 1.2, 3), m=w_, bevel=0); [box((9, .42, .03), (0, 1.19, .6 + i * .62), m=mat("#28215A"), bevel=0) for i in range(9)]
    box((2.7, .25, 2.7), (0, .98, 1.35), m=mat("#231C52", rough=.6), bevel=.04)
    for i in range(20): cyl(.065, 2.4, (0, .84, .12 + i * .125), (0, 90, 0), mat("#7A7FA0", rough=.4, metal=.6), 0, seg=20)
    box((3.0, .14, .70), (0, .95, 3.15), m=mat("#EFEAFF", rough=.6), bevel=.03); [box((.05, .05, .5), (x, .9, 3.75), m=mat("#1B1540"), bevel=0) for x in (-1.1, 1.1)]
    g = empty((1.95, .9, 2.6)); tube([(0, .1, 0), (0, -.25, .12), (0, -.35, 0)], .03, mat("#15102E"), g); sphere(.11, (0, -.36, -.08), m=glow("#FFE0A0", 12), parent=g); point((1.95, .35, 2.3), 55, "#FFC36B", .15)
    box((1.3, .02, .05), (0, .80, .06), m=glow("#8F6BFF", 9), bevel=0); point((0, .35, .12), 26, "#8F6BFF", .4); [parcel((x, .35, 0), (0, 0, r), s_) for x, r, s_ in ((-1.95, 12, .62), (-2.25, -20, .5))]
    rig((0, 1, 1.8), .62, scale=2.0, key="#C9C2FF"); cam((0, -11.5, 2.2), (0, 0, 1.95), 50); print("front", px((0, .85, 3.15), (0, .8, 1.3), (0, 0, 0))); shot("c05/front", plate=True)

def rack(x, y, rot, n=3, L_=4.4, seed=1, full=True):
    g = empty((x, y, 0), (0, 0, rot)); st = mat("#6D4AFD", rough=.35, metal=.35, coat=.4); rnd = random.Random(seed)
    for i in range(3):
        for s_ in (-.26, .26): box((.06, .06, 3.1), (-L_ / 2 + i * L_ / 2, s_, 1.55), m=st, bevel=.01, parent=g)
    for k in range(4):
        z = .28 + k * .80; box((L_, .60, .06), (0, 0, z), m=mat("#B9B4D8", rough=.4, metal=.4), bevel=.01, parent=g); box((L_, .03, .035), (0, -.31, z - .02), m=glow("#E3D6FF", 2.2), bevel=0, parent=g)
        if not full: continue
        xx = -L_ / 2 + .28
        while xx < L_ / 2 - .2:
            f_ = rnd.choice([milk, bread, eggs, chips, cola, "jar", "box"]); 
            if f_ == "jar": jar((xx, 0, z + .03), .62, rnd.choice(["#FF7AA8", "#2FD08A", "#FFC02E"]), parent=g); xx += .56
            elif f_ == "box": box((.36, .3, .5), (xx, 0, z + .28), m=clay(rnd.choice(["#FF4D5E", "#1FB6C9", "#FFC02E", "#8F6BFF"]), .45), bevel=.02, parent=g); xx += .44
            else: f_((xx + (.12 if f_ in (bread, eggs) else 0), 0, z + .03), .58, g, 0) if f_ in (milk, cola, chips) else f_((xx + .12, 0, z + .03), .56, g); xx += {milk: .40, bread: .66, eggs: .68, chips: .52, cola: .32}[f_]
    return g
if want("c05/inside", "c05/w1", "c05/w2", "c05/w3"):
    reset(1080, 1920, 36); world("#1B1160", .5); fl = box((20, 60, .1), (0, 20, -.05), m=mat("#241A66", rough=.28), bevel=0)
    for i in range(4): rack(-1.75, 1.6 + i * 4.6, 90, seed=i + 1); rack(1.75, 1.6 + i * 4.6, -90, seed=i + 11)
    for i in range(6): box((1.4, .12, .05), (0, .5 + i * 3.2, 3.75), m=glow("#EFE6FF", 9), bevel=0)
    for i in range(3): area((0, 2 + i * 5.5, 3.6), (0, 2 + i * 5.5, 0), 260, "#E9DCFF", 1.6)
    box((8, .1, 6), (0, 21, 3), m=glow("#5A35E8", .8), bevel=0)
    def wk(p, v, c): return person(p, 0, c, "#231A4F", hair="short", expr="smile", cap="#FFC93C", apron="#2A1368", scale=.95, **v)
    a = wk((-.35, 1.0, 0), dict(lh=(-.24, -.52, 1.28), rh=(.24, -.52, 1.28), lf=(-.15, -.42, .28), rf=(.15, .34, .12), lean=0), "#FFC93C"); parcel((0, -.60, 1.12), (0, 0, 0), .56, a)
    b = wk((-.35, 1.0, 0), dict(lh=(-.24, -.52, 1.33), rh=(.24, -.52, 1.33), lf=(-.15, .34, .12), rf=(.15, -.42, .28), lean=0), "#FFC93C"); parcel((0, -.60, 1.17), (0, 0, 0), .56, b)
    c = person((.62, 7.2, 0), 60, "#FF7AA8", "#231A4F", hair="bun", expr="smile", cap=None, apron="#2A1368", rh=(.30, -.45, 1.75), scale=.95)
    rig((0, 1, 1.2), .75, scale=1.6, key="#FFF1DC"); cam((0, -7.6, 2.05), (0, 1, 1.42), 40, dof=(0, 1, 1.2), fstop=.5); print("inside", px((-.35, 1, 0), (-.35, 1, 2.45), (0, 1, 0)))
    shot("c05/inside", hide_=[a, b], plate=True); shot("c05/w1", show=[a], catcher=[fl], samples=32); shot("c05/w2", show=[b], catcher=[fl], samples=32)

for nm, fn in (("milk", milk), ("bread", bread), ("eggs", eggs), ("chips", chips), ("cola", cola), ("bag", bag)):
    if want("c05/" + nm): reset(460, 520, 32); rig((0, 0, .5), 1.25); fn(rot=-14); cam((0, -9, 1.7), (0, 0, .55), 118); shot("c05/" + nm)

if want("c05/map"):
    reset(1080, 1920, 36); world("#150A50", .5); box((40, 40, .1), (0, 0, -.05), m=mat("#2B1C86", rough=.7), bevel=0); rnd = random.Random(6)
    for i in range(-9, 10):
        for j in range(-9, 13):
            if i % 3 == 0 or j % 4 == 0: continue
            if abs(i) < 1 and abs(j) < 1: continue
            h = rnd.uniform(.16, .75); lit = rnd.random() < .16; box((.52, .52, h), (i * .62, j * .62, h / 2), m=mat("#FFC36B", rough=.5, emit=.9) if lit else mat(rnd.choice(["#4A32C0", "#3C27A6", "#5A40D6"]), rough=.6), bevel=.03)
    s_ = empty((.62, .62, 0)); 
    rig((0, 0, 0), .9, scale=2.4, key="#FFE9D0"); cam((0, -8.6, 11.6), (0, .35, 0), 50); print("map", px((0, 0, 0), (2.6, 0, 0), (0, 2.6, 0), (0, -2.6, 0), (1.86, 1.24, .3), (-1.24, 1.86, 0))); shot("c05/map", plate=True)

if want("c05/rack", "c05/slow", "c05/hero"):
    f = studio(floor="#190D50", wall="#1D0F62", glow_e=900); st = mat("#6D4AFD", rough=.35, metal=.35, coat=.4)
    for x in (-1.75, 1.75): box((.12, .8, 4.2), (x, .5, 2.1), m=st, bevel=.02)
    for z in (.45, 1.75, 3.05): box((3.6, .9, .10), (0, .5, z), m=mat("#CFC9EE", rough=.35, metal=.3), bevel=.02); box((3.5, .04, .05), (0, .03, z - .01), m=glow("#CDB8FF", 3), bevel=0)
    milk((-1.25, .4, .5), .98); bread((-.35, .4, .5), 1.02); eggs((.72, .4, .5), .92); cola((1.38, .4, .5), .92); chips((-1.25, .4, 1.8), .98); chips((-.62, .4, 1.8), .98, c="#2FD08A", t="NAMKEEN"); cola((.95, .4, 1.8), .92, c="#14532D"); milk((1.38, .4, 1.8), .92)
    bread((-1.15, .4, 3.1), .9); eggs((-.1, .4, 3.1), .85); chips((.75, .4, 3.1), .9, c="#6D4AFD", t="MAKHANA"); milk((1.32, .4, 3.1), .85)
    sl = empty((.18, .25, 1.80)); lathe([(1e-3, 0), (.16, 0), (.18, .04), (.10, .16), (.26, .42), (.27, .62), (.13, .86), (.10, .94), (.17, 1.02)], mat("#8F93A8", rough=.5, coat=.2), parent=sl, sub=1); mod(sl.children[0], "SOLIDIFY", thickness=.02)
    he = empty((.18, .22, 1.80)); jar((0, 0, 0), 1.16, "#FFC02E", "#D7263D", parent=he, t="HIT")
    rig((0, 0, 1.6), 1.15, scale=1.7); cam((0, -11, 2.0), (0, 0, 1.62), 50); print("rack", px((.18, .2, 1.8), (.18, .2, 2.8), (0, .2, .5), (0, 0, 0)))
    shot("c05/rack", hide_=[sl, he], plate=True); shot("c05/slow", show=[sl], samples=32); shot("c05/hero", show=[he], samples=36)

if want("c05/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    person((0, 0, 0), 4, "#1FB6C9", "#231A4F", hair="short", expr="happy", lh=(-.42, -.52, 1.0), rh=(.34, -.55, 1.50), look=(.01, -.01)); bag((-.42, -.62, .22), .62, t="10 MIN"); phone((.36, -.70, 1.66), (-8, 0, -10), .22, emit=2)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c05/friend")
