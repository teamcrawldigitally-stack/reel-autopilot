"""Small stand-alone pictures used by many reels → public/cine/common/*.webp.   python -I sprites.py [common/name …]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *

SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(n): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL)

def stage(w, h, target=(0, 0, 0), dist=9, lens=70, up=1.2, k=1.0, scale=1.0, samples=40, side=0.0, key_side=-1, **kw):
    reset(w, h, samples); rig(target, k, scale=scale, key_side=key_side, **kw)
    t = Vector(target); cam(t + Vector((side, -dist, up)), t, lens=lens)

# spinning coins
if want("common/coin_00") or want("common/coin1_00"):
    for nm, tx in (("coin", "₹"), ("coin1", "₹1")):
        stage(300, 300, dist=6, up=.35, lens=140, samples=24)
        c = coin((0, 0, 0), (90, 0, 0), .5, txt=tx)
        for i in range(16):
            c.rotation_euler = (math.radians(90), 0, math.radians(i * 22.5)); shot(f"common/{nm}_{i:02d}")

for nm, n in (("stack3", 3), ("stack6", 6), ("stack12", 12), ("stack20", 20)):
    if want("common/" + nm):
        H = n * .135; stage(420, 300 + n * 45, (0, 0, H / 2), dist=9, up=1.5, lens=90, samples=32)
        coin_stack(n, seed=n); shot("common/" + nm)

if want("common/phone"):
    stage(760, 1400, dist=9, up=0, lens=110, samples=48); phone(); shot("common/phone")

if want("common/parcel"):
    stage(640, 560, (0, 0, .36), dist=9, up=2.2, lens=120, side=-2.2, samples=40); parcel(); shot("common/parcel")
if want("common/parcel_ret"):
    stage(640, 560, (0, 0, .36), dist=9, up=2.2, lens=120, side=-2.2, samples=40); parcel(tape="#FF4D5E", c="#B98350"); shot("common/parcel_ret")

for nm, c in (("tag_gold", "#FFC24B"), ("tag_red", "#FF4D5E"), ("tag_green", "#2FD08A"), ("tag_white", "#FFF6E6")):
    if want("common/" + nm):
        stage(620, 420, (0, 0, -.42), dist=9, up=.2, lens=130, samples=32); tag(t=" ", c=c, string=False); shot("common/" + nm)

def hand(g=None, skin=P["skin"], sleeve="#6D4AFD", pose="point"):
    """Clay hand seen from the front. point = index finger up-left (for taps), open = palm up."""
    g = g or empty(); sk = mat(skin, rough=.5, sss=.18, coat=.08); sl = mat(sleeve, rough=.6, sheen=.3)
    if pose == "point":
        sphere(.36, (0, 0, 0), (1.0, .62, 1.05), sk, g); capsule((-.20, -.02, .22), (-.22, -.05, .92), .118, sk, g, .105)
        for i, (x, z) in enumerate(((.03, .33), (.21, .29), (.35, .19))): capsule((x, -.10, z), (x - .02, -.30, z - .10), .112, sk, g, .105)
        capsule((-.33, -.06, -.02), (-.18, -.30, .16), .11, sk, g, .10)
        capsule((0, .02, -.28), (.04, .05, -.80), .24, sk, g, .23); cyl(.33, .62, (.05, .05, -1.05), (0, 0, 0), sl, .06, parent=g)
    else:
        sphere(.42, (0, 0, 0), (1.25, 1.0, .42), sk, g)
        for i, x in enumerate((-.42, -.17, .10, .35)): capsule((x * .85, -.26, .03), (x * 1.08, -.72 + abs(i - 1.5) * .06, .14), .115, sk, g, .10)
        capsule((.44, -.05, .04), (.72, -.34, .26), .12, sk, g, .10); capsule((0, .25, -.02), (0, .85, -.10), .24, sk, g, .25); cyl(.35, .8, (0, 1.25, -.16), (84, 0, 0), sl, .06, parent=g)
    return g
if want("common/hand"):
    stage(560, 860, (0, 0, -.25), dist=9, up=.5, lens=120, samples=40); hand(); shot("common/hand")

for nm, c in (("pawn_v", "#8E6BFF"), ("pawn_g", "#FFC24B"), ("pawn_s", "#8F93A8"), ("pawn_r", "#FF4D5E")):
    if want("common/" + nm):
        stage(200, 300, (0, 0, .5), dist=9, up=3.4, lens=190, samples=32)
        lathe([(1e-3, 0), (.30, 0), (.31, .06), (.25, .14), (.15, .30), (.12, .52), (.17, .58), (1e-3, .60)], clay(c, .35), sub=1); sphere(.215, (0, 0, .78), m=clay(c, .3)); shot("common/" + nm)

if want("common/gift"):
    stage(520, 560, (0, 0, .45), dist=9, up=1.8, lens=120, side=-1.8, samples=40)
    box((1, 1, .78), (0, 0, .39), m=clay("#6D4AFD", .4), bevel=.04); box((1.1, 1.1, .20), (0, 0, .82), m=clay("#7E5CFF", .4), bevel=.04)
    r = clay("#FFC24B", .3); box((.2, 1.02, .8), (0, 0, .39), m=r, bevel=.02); box((1.02, .2, .8), (0, 0, .39), m=r, bevel=.02); box((.21, 1.12, .21), (0, 0, .82), m=r, bevel=.02); box((1.12, .21, .21), (0, 0, .82), m=r, bevel=.02)
    for a in (35, 145): torus(.2, .06, (.2 * math.cos(math.radians(a)), 0, 1.07), (90, 0, a - 90), r, scale=(1.25, .8, 1))
    sphere(.09, (0, 0, .98), m=r); shot("common/gift")

if want("common/megaphone"):
    stage(760, 620, (0, 0, 0), dist=9, up=.6, lens=95, side=-3.5, samples=40)
    g = empty(rot=(0, -14, 0)); lathe([(.20, -.55), (.24, -.2), (.34, .25), (.62, .85), (.66, .88)], clay("#FF4D5E", .35), (0, 0, 0), (0, -90, 0), parent=g); mod(g.children[0], "SOLIDIFY", thickness=.04)
    torus(.645, .045, (-.88, 0, 0), (0, 90, 0), clay("#FFF6E6", .3), g); cyl(.27, .42, (.55, 0, 0), (0, 90, 0), clay("#FFF6E6", .35), .05, parent=g); cyl(.16, .1, (.80, 0, 0), (0, 90, 0), clay("#2A1368", .4), .02, parent=g)
    capsule((.42, 0, -.25), (.52, 0, -.78), .10, clay("#2A1368", .4), g); shot("common/megaphone")

if want("common/laptop"):
    stage(760, 560, (0, 0, .4), dist=9, up=1.6, lens=95, side=1.6, samples=40)
    box((1.7, 1.15, .08), (0, 0, .04), m=mat("#B9BED0", rough=.3, metal=.8), bevel=.03); box((1.45, .6, .02), (0, .12, .09), m=mat("#1B1433", rough=.5), bevel=.01)
    g = empty((0, .55, .08), (-14, 0, 0)); box((1.7, .06, 1.1), (0, 0, .55), m=mat("#B9BED0", rough=.3, metal=.8), bevel=.03, parent=g); box((1.56, .02, .96), (0, -.035, .56), m=glow("#4B2BC9", 1.0), bevel=.01, parent=g)
    for i, (h_, c) in enumerate(((.25, "#FFC24B"), (.4, "#2FD08A"), (.32, "#FF7AA8"), (.58, "#FFC24B"))): box((.18, .02, h_), (-.42 + i * .28, -.05, .22 + h_ / 2), m=glow(c, 1.2), bevel=.01, parent=g)
    shot("common/laptop")

if want("common/bill"):
    stage(460, 620, (0, 0, 0), dist=9, up=.2, lens=120, side=-1.2, samples=32)
    pts = [(-.55, .8), (-.55, -.7)] + [(-.55 + .11 * i, -.7 - (.09 if i % 2 else 0)) for i in range(1, 10)] + [(.55, -.7), (.55, .8)]
    shape(pts, .03, .006, mat("#FFF6E6", rough=.7), (0, 0, 0), (90, 0, 0)); text("TAX", .42, .03, .004, clay("#FF4D5E"), (0, -.03, .50), (90, 0, 0))
    for i, w in enumerate((.8, .65, .8, .5)): box((w, .02, .06), (-.4 + w / 2, -.025, .14 - i * .2), m=mat("#2A1368", rough=.6), bevel=0)
    shot("common/bill")

if want("common/notebook"):
    stage(700, 860, (0, 0, 0), dist=9, up=.3, lens=105, side=-1.0, samples=40)
    box((1.42, .18, 1.86), (0, .05, 0), m=clay("#3618B4", .45), bevel=.05); box((1.30, .16, 1.74), (.03, -.02, 0), m=mat("#FFF6E6", rough=.7), bevel=.02)
    for i in range(9): torus(.07, .018, (-.66, -.02, .72 - i * .18), (90, 0, 90), steel()); 
    for i in range(6): box((1.0, .01, .014), (.10, -.105, .52 - i * .24), m=mat("#B9B2D8", rough=.7), bevel=0)
    shot("common/notebook")

if want("common/star"):
    stage(360, 360, dist=9, up=.2, lens=150, samples=32)
    pts = []
    for i in range(10): a = math.pi / 2 + i * math.pi / 5; r = .62 if i % 2 == 0 else .29; pts.append((r * math.cos(a), r * math.sin(a)))
    shape(pts, .18, .07, gold(.25), (0, 0, 0), (90, 0, 0)); shot("common/star")

if want("common/plane"):
    stage(460, 380, dist=9, up=.6, lens=130, samples=32)
    m = mat("#FFFFFF", rough=.5, coat=.2); me = bpy.data.meshes.new("pl"); V_ = [(.95, 0, .22), (-.75, -.02, .42), (-.35, -.03, .02), (-.55, .02, -.42), (-.42, -.1, -.16)]
    me.from_pydata(V_, [], [(0, 1, 2), (0, 2, 4), (0, 4, 3)]); me.update(); o = obj(me, "pl", m=m); mod(o, "SOLIDIFY", thickness=.03); shot("common/plane")

if want("common/check"):
    stage(360, 360, dist=9, up=.2, lens=130, samples=32); cyl(.6, .18, (0, 0, 0), (90, 0, 0), clay("#2FD08A", .3), .06)
    tube([(-.28, -.14, -.02), (-.08, -.14, -.22), (.30, -.14, .22)], .075, mat("#FFFFFF", rough=.35), bezier=False); shot("common/check")
if want("common/cross"):
    stage(360, 360, dist=9, up=.2, lens=130, samples=32); cyl(.6, .18, (0, 0, 0), (90, 0, 0), clay("#FF4D5E", .3), .06)
    for s_ in (1, -1): tube([(-.22, -.14, -.22 * s_), (.22, -.14, .22 * s_)], .075, mat("#FFFFFF", rough=.35), bezier=False)
    shot("common/cross")
if want("common/bubble_g"):
    for nm, c in (("bubble_g", "#2FD08A"), ("bubble_v", "#6D4AFD")):
        stage(700, 480, dist=9, up=.2, lens=100, samples=32)
        shape(rrect(2.0, 1.05, .34), .16, .07, clay(c, .32), (0, 0, .06), (90, 0, 0)); shape([(-.62, -.40), (-.92, -.78), (-.20, -.46)], .16, .06, clay(c, .32), (0, 0, 0), (90, 0, 0)); shot("common/" + nm)
if want("common/bell"):
    stage(420, 460, (0, 0, 0), dist=9, up=.2, lens=130, samples=32)
    lathe([(.55, -.45), (.50, -.36), (.38, -.10), (.34, .22), (.24, .42), (.08, .50), (1e-3, .51)], gold(.22), sub=1); mod(bpy.data.objects[-1], "SOLIDIFY", thickness=.03) if False else None
    sphere(.11, (0, 0, -.52), m=gold(.25)); torus(.09, .035, (0, 0, .58), (90, 0, 0), gold(.22)); shot("common/bell")

# delivery scooter seen from the side
if want("common/rider"):
    stage(900, 820, (0, 0, 1.15), dist=11, up=.7, lens=95, samples=40, key_side=-1, scale=1.3, k=1.1)
    sc = scooter(boxt=""); rider(sc); shot("common/rider")
if want("common/endset"):
    studio(floor="#120844", wall="#1E0E66", glow_e=1300)
    torus(2.7, .05, (0, 6, 2.0), (90, 0, 0), glow("#7B5CFF", 5)); torus(3.05, .03, (0, 6.2, 2.0), (90, 0, 0), glow("#FFC93C", 3))
    rig((0, 0, 1.4), .8, scale=1.6); cam((0, -11, 2.4), (0, 0, 1.75), 50); shot("common/endset", plate=True)

# the two people of the daily news reels, in clay: rohit (ro_*) and priya (pr_*)
PEOPLE = {"ro": dict(shirt="#6D4AFD", hair="side"), "pr": dict(shirt="#FF7AA8", hair="bun")}
POSES = {"idle": dict(expr="smile"), "happy": dict(expr="happy", lh=(-.55, -.30, 1.55), rh=(.55, -.30, 1.55)), "shock": dict(expr="shock", lh=(-.36, -.36, 1.55), rh=(.36, -.36, 1.55)), "sad": dict(expr="sad", head_rot=(8, 0, 0)),
         "wave": dict(expr="happy", rh=(.56, -.25, 1.95)), "shrug": dict(expr="flat", lh=(-.62, -.30, 1.25), rh=(.62, -.30, 1.25), head_rot=(0, 7, 0)), "point": dict(expr="smile", lh=(-.70, -.35, 1.62))}
for k, base in PEOPLE.items():
    for ps, v in POSES.items():
        if want(f"common/{k}_{ps}"):
            reset(640, 960, 40); rig((0, 0, 1.3), 1.25, scale=1.5); person((0, 0, 0), 0, base["shirt"], "#231A4F", hair=base["hair"], **v); cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot(f"common/{k}_{ps}")
