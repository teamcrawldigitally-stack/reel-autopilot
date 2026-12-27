"""C04 why ₹999: giant tag and one rupee, a brain that slips, digits read from the left, three tests, a luxury bag, two shops."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def brain(pose="stand", expr="smile", rot=0, loc=(0, 0, 0), s=1.0):
    """Pink clay brain with arms, legs and sneakers."""
    g = empty(loc, (0, 0, rot), s, None, "brain"); pk = mat("#FF8FA8", rough=.36, coat=.45, sss=.2); b = empty((0, 0, 1.35), (0, 0, 0), 1, g)
    import bmesh
    for sx in (-1, 1):   # two folded halves
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=6, radius=1)
        for v in bm.verts:
            n = v.co.normalized(); x, y, z = n
            w = math.sin(x * 7 + 1.7 * math.sin(z * 5 + sx)) + math.sin(z * 8.5 + 2.1 * math.sin(y * 4.5 + sx * 2)) + math.sin(y * 7.5 + 1.8 * math.sin(x * 5.5)); r = 1 + .055 * math.tanh(w * 1.6) - .03
            v.co = Vector((n.x * .60 * r, n.y * .74 * r, n.z * .66 * r))
        me = bpy.data.meshes.new("br"); bm.to_mesh(me); bm.free(); smooth(obj(me, "br", (sx * .33, 0, 0), m=pk, parent=b))
    bk = mat("#0A0710", rough=.12, coat=1.0); wh = mat("#FFFFFF", rough=.25, coat=.6)
    for x in (-1, 1):
        sphere(.20, (x * .26, -.66, .10), (1, .5, 1.12), wh, b, 32); sphere(.10, (x * .24 + (.03 if expr != "dizzy" else .05 * x), -.755, .09 + (0 if expr != "shock" else .03)), (1, .5, 1.1), bk, b, 24); sphere(.03, (x * .24, -.80, .13), (1, .5, 1), mat("#FFFFFF", emit=1), b, 12)
    mm = mat("#6B1524", rough=.4)
    if expr == "smile": tube([(-.17, -.74, -.22), (0, -.79, -.31), (.17, -.74, -.22)], .028, mm, b)
    else: sphere(.12, (0, -.72, -.30), (1, .5, 1.25), mm, b, 28)
    leg = mat("#FF8FA8", rough=.4, coat=.3); sh = clay("#6D4AFD", .35); wh2 = clay("#FFFFFF", .35)
    def foot(p, r=(0, 0, 0)): f = empty(p, r, 1, g); sphere(.19, (0, -.10, .06), (.85, 1.4, .72), sh, f, 28); sphere(.20, (0, -.10, -.02), (.86, 1.42, .30), wh2, f, 28)
    def arm(a, bnd, c): capsule(a, bnd, .068, leg, g); capsule(bnd, c, .068, leg, g); sphere(.115, c, m=leg, parent=g, seg=20)
    if pose == "stand":
        for x in (-1, 1): capsule((x * .28, 0, .85), (x * .30, -.02, .16), .085, leg, g); foot((x * .31, 0, .08))
        arm((-.80, 0, 1.30), (-1.10, -.12, 1.02), (-1.02, -.30, .74)); arm((.80, 0, 1.30), (1.12, -.12, 1.55), (1.22, -.28, 1.92))
    elif pose == "slip":
        capsule((-.28, 0, .85), (-.62, -.10, .52), .085, leg, g); capsule((-.62, -.10, .52), (-1.10, -.14, .62), .085, leg, g); foot((-1.16, -.14, .66), (0, 62, 0))
        capsule((.28, 0, .85), (.70, -.10, .72), .085, leg, g); capsule((.70, -.10, .72), (1.02, -.14, 1.10), .085, leg, g); foot((1.06, -.14, 1.18), (0, -40, 0))
        arm((-.80, 0, 1.40), (-1.18, -.12, 1.72), (-1.26, -.2, 2.12)); arm((.80, 0, 1.40), (1.20, -.12, 1.66), (1.38, -.2, 2.05))
    return g

if want("c04/room", "c04/tag999"):
    f = studio(floor="#170A4C", wall="#2A1280", glow_c="#8A5CFF", glow_e=1500)
    tg = tag((0, 0, 2.52), (0, 0, 0), "₹999", 1.55, string=False, w=2.25, h=1.28, size=1.52); tube([(0, -.02, .02), (-.04, .05, .7), (.02, .05, 1.9)], .022, mat("#EFE3CB", rough=.8), tg)
    rig((0, 0, 1.6), 1.2, scale=1.6); spot((0, -3, 8), (0, 0, 1.4), 1100, "#FFE9C8", 34, .8, .5); cam((0, -11, 2.2), (0, 0, 1.35), 50); print("tag", px((0, 0, 2.52), (0, 0, 1.0), (0, 0, 0)))
    shot("c04/room", hide_=[tg], plate=True); shot("c04/tag999", show=[tg], samples=44)
for nm, ps, ex, rt in (("brain1", "stand", "smile", -10), ("brain2", "slip", "shock", 0), ("brain3", "stand", "shock", 12)):
    if want("c04/" + nm): reset(820, 760, 40); rig((0, 0, 1.2), 1.3, scale=1.25); brain(ps, ex, rt); cam((0, -10, 2.0), (0, 0, 1.18), 105); shot("c04/" + nm)
for i, ch in enumerate(("9", "₹", "1", "0")):
    if want(f"c04/d{i}"): reset(420, 520, 36); rig((0, 0, 0), 1.25); text(ch, 1.9, .42, .05, gold(.28) if ch in "9₹" else clay("#A9AEC4", .4), (0, 0, 0), (90, 0, 0)); cam((0, -9, .5), (0, 0, 0), 125); shot(f"c04/d{i}")

if want("c04/lab"):
    f = studio(floor="#150A48", wall="#1C0E5C", glow_e=1000)
    for i, x in enumerate((-1.42, 0, 1.42)): box((1.22, 1.2, .5), (x, .3, .25), m=mat("#3618B4", rough=.32, coat=.6), bevel=.06); text(str(i + 1), .36, .04, .006, clay("#FFC93C", .35), (x, -.32, .25), (90, 0, 0))
    rig((0, 0, 1.0), 1.2, scale=1.5); cam((0, -11, 2.5), (0, 0, 1.0), 50); print("lab", px(*[(x, .3, .5) for x in (-1.42, 0, 1.42)])); shot("c04/lab", plate=True)
if want("c04/cup"):
    reset(480, 600, 36); rig((0, 0, .7), 1.25); m = gold(.24); lathe([(1e-3, .35), (.12, .36), (.10, .55), (.14, .66), (.34, .80), (.44, 1.05), (.47, 1.38), (.44, 1.38), (.40, 1.08)], m, sub=1); [torus(.17, .045, (s_ * .52, 0, 1.12), (90, 0, 0), m) for s_ in (-1, 1)]
    box((.56, .5, .24), (0, 0, .12), m=clay("#2A1368", .4), bevel=.03); cyl(.20, .12, (0, 0, .30), m=m); text("9", .44, .05, .008, clay("#D7263D", .35), (0, -.47, 1.10), (90, 0, 0)); cam((0, -9, 1.6), (0, 0, .70), 125); shot("c04/cup")

if want("c04/lux", "c04/bag"):
    f = studio(floor="#22103F", wall="#2B0F52", glow_c="#C65BFF", glow_e=900, rough=.24)
    cyl(.95, .95, (0, .2, .475), m=mat("#FFF3E0", rough=.25, coat=.6), bevel=.05); torus(.955, .03, (0, .2, .93), m=gold(.2)); torus(.965, .03, (0, .2, .05), m=gold(.2))
    for x in (-1.85, 1.85):
        for y in (-.9, 1.6): cyl(.05, 1.0, (x, y, .5), m=gold(.2), bevel=.01); sphere(.10, (x, y, 1.06), m=gold(.2)); cyl(.22, .05, (x, y, .025), m=gold(.2))
        tube([(x, -.9, .92), (x * 1.02, .35, .62), (x, 1.6, .92)], .05, clay("#B0123A", .6))
    for i in range(13): cyl(.5, 14, (-6 + i, 9, 5), m=mat("#3A1150", rough=.75, sheen=.5), bevel=0, seg=32)
    bg = empty((0, .15, .95)); bm_ = mat("#B0123A", rough=.30, coat=.5)
    o = box((1.15, .55, .85), (0, 0, .425), m=bm_, bevel=.10, seg=6, parent=bg); mod(o, "SIMPLE_DEFORM", deform_method="TAPER", factor=-.22, deform_axis="Z")
    fl = box((1.10, .10, .50), (0, -.27, .58), m=mat("#C41A47", rough=.28, coat=.6), bevel=.045, seg=6, parent=bg); box((.24, .06, .20), (0, -.345, .40), m=gold(.18), bevel=.02, parent=bg); box((.12, .03, .09), (0, -.38, .40), m=mat("#5B0A20", rough=.4), bevel=.01, parent=bg)
    tube([(-.34, 0, .84), (-.30, 0, 1.18), (0, 0, 1.32), (.30, 0, 1.18), (.34, 0, .84)], .045, mat("#8E0E2E", rough=.35, coat=.5), bg); [torus(.07, .018, (x, 0, .86), (90, 0, 0), gold(.2), bg) for x in (-.34, .34)]
    rig((0, 0, 1.3), 1.15, scale=1.5, key="#FFE9C8", rim="#FF5AC0", rim2="#8F5CFF"); spot((0, -2.5, 8), (0, .1, 1.4), 1400, "#FFF0D8", 22, .7, .4); cam((0, -11, 2.5), (0, 0, 1.22), 50); print("lux", px((0, -.75, .5), (0, .15, .95), (0, .15, 2.3)))
    shot("c04/lux", hide_=[bg], plate=True); shot("c04/bag", show=[bg], samples=44)

if want("c04/shops"):
    f = studio(floor="#150A46", wall="#140A46", glow_e=300)
    shop((-1.22, .8, 0), 14, .86, sign="SASTA", wall="#D7462D", c1="#FFC93C", c2="#FFF6E6", signc="#FFC93C", sign_size=.38)
    g = empty((1.28, .8, 0), (0, 0, -14), .86); w_, h_, d_ = 2.4, 2.3, 1.5; wm = mat("#1B1433", rough=.25, coat=.6); gm = gold(.2)
    box((w_, .1, h_), (0, d_ / 2, h_ / 2), m=wm, parent=g); [box((.16, d_, h_), (x * (w_ / 2 - .08), 0, h_ / 2), m=wm, bevel=.02, parent=g) for x in (-1, 1)]; box((w_ + .1, d_ + .1, .5), (0, 0, h_ + .18), m=wm, bevel=.03, parent=g); box((w_ + .2, d_ + .3, .1), (0, -.05, .05), m=mat("#FFF3E0", rough=.3, coat=.5), bevel=.03, parent=g)
    box((w_ - .3, .05, h_ - .2), (0, d_ / 2 - .08, h_ / 2), m=glow("#FFE3B8", .75), bevel=0, parent=g); text("KHAAS", .34, .03, 0, glow("#FFE3A8", 1.6), (0, -d_ / 2 - .08, h_ + .20), (90, 0, 0), g, spacing=1.25)
    for z in (h_ - .10, .13): box((w_ - .1, .04, .035), (0, -d_ / 2 - .03, z), m=gm, bevel=0, parent=g)
    cyl(.30, .75, (0, -.1, .47), m=mat("#FFF3E0", rough=.3, coat=.5), parent=g); b_ = box((.62, .30, .45), (0, -.1, 1.08), m=mat("#B0123A", rough=.3, coat=.5), bevel=.06, parent=g); tube([(-.18, -.1, 1.28), (0, -.1, 1.58), (.18, -.1, 1.28)], .03, mat("#8E0E2E", rough=.35), g); box((.12, .03, .1), (0, -.27, 1.10), m=gm, bevel=.01, parent=g)
    pt = point((0, -.2, 1.9), 26, "#FFE3B8", .2); pt.parent = g
    rig((0, 0, 1.2), .75, scale=1.7); cam((0, -12, 2.6), (0, 0, 1.12), 50); print("shops", px((-1.22, -.2, 0), (1.28, -.2, 0), (-1.22, .2, 2.2), (1.28, .2, 2.2))); shot("c04/shops", plate=True)

if want("c04/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    person((0, 0, 0), 0, "#FF9F2E", "#231A4F", hair="short", expr="smug", rh=(.40, -.62, 1.42), lh=(-.40, -.62, 1.42), look=(0, -.01)); tag((0, -.78, 1.72), (0, 0, 0), "₹999", .50, string=False, size=1.34)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c04/friend")
