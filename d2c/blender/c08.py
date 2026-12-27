"""C08 one person + AI: bedroom at 2 a.m., messy photo vs pretty photo, sunrise desk, the maker's bench."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def window(x, y, z, w=1.7, h=1.9, sky=(("#1B2A8C", 0), ("#0B1050", 1)), parent=None, e=.7):
    g = empty((x, y, z), parent=parent); fr = mat("#E9E2FF", rough=.5); m = grad([(0, sky[0][0]), (1, sky[1][0])], z - h / 2, z + h / 2, .8, 0, e); box((w, .04, h), (0, .06, 0), m=m, bevel=0, parent=g)
    for a, b, s_ in ((0, h / 2, (w + .16, .14, .10)), (0, -h / 2, (w + .24, .22, .12)), (-w / 2, 0, (.10, .14, h)), (w / 2, 0, (.10, .14, h)), (0, 0, (.06, .10, h)), (0, .05, (w, .10, .06))): box(s_, (a, 0, b), m=fr, bevel=.015, parent=g)
    return g

if want("c08/room", "c08/sleep", "c08/sleep2"):
    reset(1080, 1920, 36); world("#101A66", .30); f = box((9, 9, .1), (0, 1, -.05), m=mat("#2B1B72", rough=.6), bevel=0); box((9, .1, 7), (0, 3.4, 3.5), m=mat("#25208A", rough=.85), bevel=0); box((9.0, .06, .22), (0, 3.33, .11), m=mat("#3E37B4", rough=.6), bevel=0)
    cyl(1.7, .03, (.3, -.5, .015), m=mat("#4B2BC9", rough=.95, sheen=.5), bevel=0)
    window(-1.05, 3.32, 3.05); sphere(.24, (-1.42, 3.30, 3.52), (1, .12, 1), glow("#FFF6DC", 2.6)); [sphere(.022, (x, 3.33, z), m=glow("#FFFFFF", 6), seg=10) for x, z in ((-.55, 3.6), (-.80, 3.2), (-.45, 2.75), (-1.55, 2.8), (-1.2, 2.55), (-.62, 3.92))]
    ck = empty((1.25, 3.28, 3.55)); cyl(.42, .10, (0, 0, 0), (90, 0, 0), clay("#FFC93C", .35), .03, parent=ck); cyl(.35, .02, (0, -.055, 0), (90, 0, 0), mat("#FFF6E6", rough=.5), 0, parent=ck)
    for a, l, w in ((-60, .19, .035), (0, .27, .022)): r_ = math.radians(90 - a - (0 if l > .2 else 0)); box((l, .02, w), (l / 2 * math.cos(r_), -.075, l / 2 * math.sin(r_)), (0, -math.degrees(r_), 0), mat("#1B1433"), 0, parent=ck)
    # bed (headboard to the right), sleeper on his back
    bd = empty((.40, .75, 0)); wd = mat("#7A4526", rough=.45, coat=.35); box((3.6, 1.95, .34), (0, 0, .42), m=wd, bevel=.05, parent=bd); [cyl(.07, .3, (x, y, .15), m=wd, parent=bd) for x in (-1.6, 1.6) for y in (-.8, .8)]; box((.16, 2.1, 1.35), (1.84, 0, .85), m=wd, bevel=.07, parent=bd)
    box((3.45, 1.85, .34), (0, 0, .72), m=mat("#F1ECFF", rough=.8), bevel=.12, parent=bd); box((.72, 1.25, .26), (1.36, 0, 1.0), (0, -10, 0), mat("#FFFFFF", rough=.85, sheen=.3), .12, parent=bd)
    def sleeper(k):
        g = empty((.25, 0, 0), name="slp"); h = empty((.15 + 1.18, .75, 1.32), (0, 0, 0), 1.18, g); hd = person((0, 0, 0), 0, "#6D4AFD", hair="short", expr="smile", closed=True); head = next(o for o in hd.children if o.name.startswith("head"))
        for o in [*hd.children]:
            if o is not head: [bpy.data.objects.remove(c, do_unlink=True) for c in [*o.children_recursive]]; bpy.data.objects.remove(o, do_unlink=True)
        head.parent = h; head.location = (0, 0, 0); head.rotation_euler = (math.radians(-74), 0, math.radians(-62)); bpy.data.objects.remove(hd, do_unlink=True)
        bl = mat("#6D4AFD", rough=.85, sheen=.5, bump=.25, bump_scale=5); 
        b_ = sphere(1, (-.42, .75, .90), (1.52, .98, .42 + .035 * k), bl, g, 64); sphere(1, (-1.55, .75, .98), (.34, .52, .36), bl, g, 40); tube([(.98, -.10, .96), (1.10, .3, 1.14 + .03 * k), (1.14, .75, 1.24 + .035 * k), (1.10, 1.2, 1.14 + .03 * k), (.98, 1.6, .96)], .15, mat("#FFF6E6", rough=.85, sheen=.4), g)
        return g
    A, B = sleeper(0), sleeper(1)
    tb = empty((-1.98, -.05, 0)); box((.95, .85, .10), (0, 0, .92), m=wd, bevel=.03, parent=tb); box((.85, .75, .78), (0, .02, .46), m=mat("#8A5230", rough=.5, coat=.3), bevel=.03, parent=tb); sphere(.05, (0, -.40, .55), m=gold(), parent=tb)
    ph = phone((-1.94, -.20, 1.48), (-10, 0, 14), .48, screen="#8F6BFF", emit=3.4); point((-1.75, -.75, 1.5), 34, "#A98BFF", .2); area((-1.05, 2.9, 3.4), (.2, .3, .6), 170, "#BFD2FF", 1.4)
    [parcel((x, y, z), (0, 0, r), s_) for x, y, z, r, s_ in ((1.7, -1.55, 0, 12, .78), (2.35, -1.25, 0, -18, .7), (1.95, -1.45, .57, 34, .56))]
    rig((0, .4, 1.1), .50, scale=1.8, key="#C9D2FF", rim="#6D5CFF", rim2="#4FB0FF"); cam((0, -11.4, 4.9), (0, .55, 1.62), 44); print("bed", px((1.58, .75, 1.35), (-1.94, -.2, 1.48), (1.25, 3.28, 3.55), (-1.05, 3.3, 3.05)))
    shot("c08/room", hide_=[A, B], plate=True); shot("c08/sleep", show=[A], samples=32); shot("c08/sleep2", show=[B], samples=32)

def soap(loc, s=1.0, parent=None):
    g = empty(loc, (0, 0, -14), s, parent); bottle((0, 0, 0), 1.0, "#FF8FB0", "#FFF6E6", parent=g, t="GULAB"); return g
if want("c08/messy"):
    reset(1080, 1920, 36); world("#6A6A78", .55); box((9, 4, .2), (0, .6, -.1), m=mat("#9A8B78", rough=.7, bump=.4, bump_scale=4), bevel=.02); box((14, .1, 8), (0, 3, 3), m=mat("#8F8C86", rough=.9, bump=.3, bump_scale=3), bevel=0); box((14, .1, 5), (0, -1.5, -2.6), m=mat("#6E6357", rough=.8), bevel=0)
    soap((0, 0, 0), 1.45); chips((-1.35, .5, 0), 1.0, None, 24, "#7A8F3A", "NAMKEEN"); [torus(.30, .03, (1.2, -.4, .03 + i * .05), (4 * i, 6, 20 * i), mat("#2B2B2B", rough=.6)) for i in range(3)]; cyl(.28, .5, (1.45, .9, .25), m=mat("#B9B2A6", rough=.5), bevel=.03); [tube([(1.45 + dx, .9, .4), (1.45 + dx * 2.2, .9, 1.15)], .03, mat(c_, rough=.5), bezier=False) for dx, c_ in ((-.1, "#3D6DB5"), (.06, "#B53D3D"), (.12, "#3D8F57"))]
    box((.9, .65, .03), (-.95, -.75, .02), (0, 0, 24), mat("#D8D3C6", rough=.8), .005); cyl(.2, .34, (-1.75, -.1, .17), m=mat("#C7C1B5", rough=.4), bevel=.03); area((1, -3, 5), (0, 0, .6), 260, "#E9EBD9", 2.0); area((-3, -5, 2), (0, 0, .6), 120, "#D9E0E9", 3.0)
    cam((0, -10, 2.5), (0, 0, .95), 50); print("messy", px((0, 0, 0), (0, 0, 1.75))); shot("c08/messy", plate=True)
if want("c08/pretty"):
    reset(1080, 1920, 36); world("#FFB48A", .55); box((40, 20, .2), (0, 6, -.1), m=mat("#F58AA6", rough=.5), bevel=0); box((40, .2, 20), (0, 9, 6), m=grad([(0, "#FF9F7A"), (.5, "#FF7AA0"), (1, "#7A4DFF")], -1, 9, .9, 0, .35), bevel=0); sphere(1.7, (.9, 8.6, 3.0), (1, .05, 1), glow("#FFE9B0", 1.6))
    cyl(1.25, .24, (0, 0, .12), m=mat("#FFD9E2", rough=.3, coat=.5), bevel=.06); cyl(.86, .22, (0, 0, .34), m=mat("#FFF3F0", rough=.3, coat=.5), bevel=.06); g = soap((0, 0, .45), 1.24)
    for x, y, s_, sd in ((-1.45, .3, 1.0, 1), (1.5, .5, 1.1, 2), (-1.05, -1.0, .62, 3), (1.15, -.95, .7, 4)):   # roses
        r_ = empty((x, y, .32 * s_), (0, 0, sd * 40), s_); [sphere(.30 - i * .028, (0.04 * math.cos(i * 2.1), .04 * math.sin(i * 2.1), i * .035), (1, .9 - .02 * i, .82), mat("#FF4D78" if i % 2 else "#FF6F92", rough=.5, sheen=.4), r_, 28) for i in range(6)]; [sphere(.2, (.34 * math.cos(a), .34 * math.sin(a), -.16), (1.4, .6, .2), mat("#3FA35A", rough=.5), r_, 20, rot=(0, 0, math.degrees(a))) for a in (.4, 2.4, 4.3)]
    area((-3, -4, 5), (0, 0, .9), 620, "#FFF1DC", 2.4); area((3.5, 2, 3), (0, 0, .9), 520, "#FFB07A", 1.6, 3); area((0, -6, 1.5), (0, 0, .9), 170, "#FFD9E8", 4); spot((3, 6, 5), (0, 0, .5), 900, "#FFD28A", 40, .7, .4)
    cam((0, -10, 2.5), (0, 0, .95), 50); shot("c08/pretty", plate=True)

if want("c08/dawn", "c08/lap"):
    reset(1080, 1920, 36); world("#5A3AA8", .45); box((9, 9, .1), (0, 1, -.05), m=mat("#5A2F86", rough=.6), bevel=0); box((9, .1, 7), (0, 3.4, 3.5), m=mat("#6A3FA8", rough=.85), bevel=0); window(0, 3.32, 3.05, 3.0, 2.3, (("#FFB05A", 0), ("#7A5CFF", 1)), e=1.1); sphere(.42, (.3, 3.30, 2.55), (1, .10, 1), glow("#FFF0B8", 3.2)); area((0, 2.9, 3.0), (0, -.6, .9), 520, "#FFB46A", 2.4)
    dk = box((5.4, 2.1, .14), (0, .3, 1.12), m=mat("#7A4526", rough=.38, coat=.5), bevel=.04); [box((.14, .14, 1.1), (x, y, .55), m=mat("#5A3018", rough=.5), parent=None) for x in (-2.4, 2.4) for y in (-.5, 1.1)]
    cyl(.17, .34, (1.62, -.10, 1.36), m=clay("#FFC93C", .35), bevel=.03); torus(.11, .03, (1.84, -.10, 1.38), (90, 0, 0), clay("#FFC93C", .35)); cyl(.15, .02, (1.62, -.10, 1.53), m=mat("#5A2A14", rough=.2), bevel=0); g2 = empty((-1.72, .1, 1.19)); lathe([(1e-3, 0), (.20, 0), (.27, .30), (.29, .32), (.22, .32), (1e-3, .28)], clay("#FF7A4A", .5), parent=g2); [sphere(.2, (.12 * math.cos(i * 1.3), .12 * math.sin(i * 1.3), .45 + i * .05), (.36, .12, 1), clay("#2FD08A", .45), g2, 20, rot=(20 * math.sin(i * 1.3), 25 * math.cos(i * 1.3), i * 70)) for i in range(7)]
    lp = empty((0, .1, 1.19), (0, 0, 0), 1.18); box((1.7, 1.15, .08), (0, 0, .04), m=mat("#C9CEDD", rough=.3, metal=.7), bevel=.03, parent=lp); box((1.5, .6, .02), (0, .10, .09), m=mat("#1B1433", rough=.5), bevel=.01, parent=lp); g = empty((0, .55, .08), (-12, 0, 0), 1, lp); box((1.75, .06, 1.16), (0, 0, .58), m=mat("#C9CEDD", rough=.3, metal=.7), bevel=.03, parent=g); box((1.63, .02, 1.04), (0, -.035, .59), m=glow("#1E1463", .9), bevel=.01, parent=g)
    rig((0, 0, 1.4), .75, scale=1.7, key="#FFE3C0", rim="#FF9F5A", rim2="#8F6BFF"); cam((0, -11, 3.3), (0, .3, 1.72), 50); print("lap", px((-.96, .72, 1.40), (.96, .72, 1.40), (-.96, .96, 2.52), (.96, .96, 2.52))); shot("c08/dawn", hide_=[lp], plate=True); shot("c08/lap", show=[lp], samples=36)

if want("c08/bench", "c08/maker", "c08/maker2"):
    reset(1080, 1920, 36); world("#1E0F5A", .35); box((12, 12, .1), (0, 2, -.05), m=mat("#241462", rough=.6), bevel=0); box((14, .1, 8), (0, 4, 4), m=mat("#2E1A7C", rough=.85), bevel=0)
    bn = box((5.0, 1.9, .18), (0, .1, 1.02), m=mat("#8A5230", rough=.42, coat=.4, bump=.15, bump_scale=5), bevel=.05); [box((.18, .18, .95), (x, y, .47), m=mat("#5A3018", rough=.5)) for x in (-2.2, 2.2) for y in (-.6, .8)]
    for z in (2.7, 3.9): box((7, .6, .09), (0, 3.6, z), m=mat("#7A4526", rough=.5), bevel=.02)
    rnd = random.Random(3); [bottle((x, 3.55, z + .05), rnd.uniform(.6, .75), rnd.choice(["#FF8FB0", "#FFC93C", "#7FD6C2", "#B79BFF"]), "#FFF6E6") if (i + int(z)) % 3 else jar((x, 3.55, z + .05), .75, rnd.choice(["#FF8FB0", "#FFC93C", "#7FD6C2"]), "#FFF6E6") for z in (2.7, 3.9) for i, x in enumerate([-2.7 + k * .62 for k in range(10)])]
    bars = [box((.36, .56, .20), (x, -.25, 1.21), (0, 0, 8 * (1 if x > 0 else -1)), mat(c, rough=.4, sss=.3, coat=.3), .05) for x, c in ((-1.75, "#FF8FB0"), (-1.28, "#FFC93C"), (1.35, "#7FD6C2"), (1.82, "#B79BFF"))]
    lamp = empty((0, .3, 4.15)); tube([(0, 0, .1), (0, 0, 3)], .02, mat("#15102E"), lamp, bezier=False); sh_ = lathe([(.08, .12), (.20, .06), (.46, -.22), (.47, -.24)], clay("#FFC93C", .35), parent=lamp); mod(sh_, "SOLIDIFY", thickness=.02); sphere(.13, (0, 0, -.18), m=glow("#FFE9B0", 14), parent=lamp); point((0, .2, 3.6), 150, "#FFC36B", .2)
    def mk(k): 
        p = person((0, 1.25, .12), 0, "#2FD08A", hair="bun", expr="smile", apron="#FFF6E6", lh=(-.24, -.92, 1.14 + .10 * k), rh=(.24, -.92, 1.14 + .10 * (1 - k)), look=(0, -.016), head_rot=(12, 0, 3 * (1 - 2 * k)), scale=1.10); return p
    m1, m2 = mk(0), mk(1); sp_ = box((.52, .40, .26), (0, -.02, 1.25), (0, 0, 6), mat("#FF8FB0", rough=.35, sss=.3, coat=.4), .07)
    rig((0, .5, 1.7), .60, scale=1.7, key="#FFE0B0"); cam((0, -10.2, 3.3), (0, .4, 1.72), 50, dof=(0, .5, 1.6), fstop=.5); print("bench", px((0, 0, 1.2), (0, 1.2, 2.9), (-1.75, -.25, 1.2), (1.82, -.25, 1.2))); shot("c08/bench", hide_=[m1, m2], plate=True); shot("c08/maker", show=[m1], samples=32, cut=[bn, sp_, *bars]); shot("c08/maker2", show=[m2], samples=32, cut=[bn, sp_, *bars])

if want("c08/friend"):
    reset(700, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5); person((0, 0, 0), 0, "#8F6BFF", "#231A4F", hair="short", expr="flat", glasses=True, headphones=True, lh=(-.56, -.50, 1.42), rh=(.56, -.50, 1.42)); phone((-.60, -.66, 1.70), (-8, 0, 12), .30, emit=1.6); parcel((.60, -.66, 1.50), (0, 0, -14), .48)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c08/friend")
