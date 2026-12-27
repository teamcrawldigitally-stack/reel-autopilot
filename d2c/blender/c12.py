"""C12 case study boAt: the cable that always breaks at the same place, a cable that bends 10,000 times, savings pots, products."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def braid(name="braid", a="#D7263D", b="#16101F", n=46):
    """Two-colour woven cable cover."""
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = mat(a, rough=.62, name=name, bump=.5, bump_scale=70); nt = m.node_tree; bs = next(x for x in nt.nodes if x.type == "BSDF_PRINCIPLED")
    tc = nt.nodes.new("ShaderNodeTexCoord"); w1 = nt.nodes.new("ShaderNodeTexChecker"); w1.inputs["Scale"].default_value = n; w1.inputs["Color1"].default_value = lin(a); w1.inputs["Color2"].default_value = lin(b)
    nt.links.new(tc.outputs["UV"] if False else tc.outputs["Object"], w1.inputs["Vector"]); nt.links.new(w1.outputs["Color"], bs.inputs["Base Color"]); return m

# ---------- 1. the break: phone on a desk, white cable torn right behind the plug ----------
if want("c12/desk", "c12/cable"):
    reset(1080, 1920, 40); world("#1B0F5C", .30)
    box((40, 30, .2), (0, 8, -.1), m=mat("#2A1768", rough=.38, coat=.3), bevel=0); box((40, .2, 24), (0, 16, 8), m=mat("#1C0F58", rough=.9), bevel=0); spot((0, 6, 9), (0, 16, 5), 7000, "#6D4AFD", 80, 1.0, 2.0)
    for x, y, z, r, c, e in ((-3.8, 12, 3.6, .32, "#FFB65A", 7), (-2.2, 14, 5.0, .24, "#FF7AA8", 6), (3.4, 13, 4.4, .34, "#7FB8FF", 6), (1.6, 14, 6.0, .22, "#FFC93C", 6), (4.9, 12, 2.8, .26, "#B79BFF", 6), (-5.2, 13, 5.6, .3, "#8F6BFF", 6)): sphere(r, (x, y, z), m=glow(c, e))
    # phone lies on the desk, its bottom edge towards us
    ph = empty((.72, 2.05, .13), (0, 0, -24), 1.0, name="ph"); shape(rrect(2.0, 4.1, .30), .16, .05, mat("#15101E", rough=.25, metal=.6), (0, 0, 0), (0, 0, 0), ph); shape(rrect(1.86, 3.94, .24), .02, .006, mat("#2A1B86", rough=.12, emit=.8, coat=.8), (0, 0, .13), (0, 0, 0), ph)
    bt = empty((0, .25, .155), parent=ph); shape(rrect(.92, .46, .10), .01, .004, mat("#FFFFFF", emit=.5), (0, 0, 0), (0, 0, 0), bt); shape(rrect(.86, .40, .08), .012, .004, mat("#2A1B86", rough=.3), (0, 0, .004), (0, 0, 0), bt); box((.12, .34, .012), (-.33, 0, .012), m=mat("#FF4D5E", emit=2.2), bevel=.01, parent=bt); box((.05, .18, .012), (.49, 0, 0), m=mat("#FFFFFF", emit=.6), bevel=.005, parent=bt)
    # cable group: plug, torn sleeve, copper, tape, long tail that leaves the frame at the bottom left
    cb = empty((.72, 2.05, .13), (0, 0, -24), 1.0, name="cb"); wh = mat("#F4F1FA", rough=.42, coat=.3, sss=.1); gy = mat("#CFCBDD", rough=.5)
    box((.30, .16, .13), (0, -2.14, 0), m=steel(), bevel=.03, parent=cb); box((.44, .62, .26), (0, -2.52, 0), m=wh, bevel=.10, parent=cb); [box((.012, .30, .02), (x, -2.52, .13), m=gy, bevel=.004, parent=cb) for x in (-.06, 0, .06)]
    lathe([(.115, 0), (.105, .16), (.098, .22), (.112, .235), (.096, .25), (1e-3, .24)], wh, (0, -2.80, 0), (90, 0, 0), parent=cb)
    rnd = random.Random(5); cp = mat("#E08A3C", rough=.25, metal=.9)
    for i in range(9): tube([(rnd.uniform(-.05, .05), -3.00, rnd.uniform(-.05, .05)), (rnd.uniform(-.16, .16), -3.22, rnd.uniform(-.04, .16)), (rnd.uniform(-.10, .10) - .03, -3.46, rnd.uniform(-.04, .06))], .013, cp, cb)
    [tube([(rnd.uniform(-.05, .05), -3.02, .02), (x, -3.20, z), (x * 1.7, -3.26 + .1 * z, z * 1.5)], .012, cp, cb) for x, z in ((-.24, .22), (.26, .20), (.10, .34))]
    for k, c_ in ((-.045, "#D7263D"), (.045, "#2FD08A")): tube([(k, -2.98, 0), (k * 2.6, -3.22, .05), (k, -3.50, 0)], .030, mat(c_, rough=.5), cb)
    # torn edge of the white sleeve
    for i in range(8): a = i * .785; ico(.05, 1, (.085 * math.cos(a), -3.03 - .05 * (i % 3), .085 * math.sin(a)), wh, cb, (.8, 1.5, .6), (0, 0, i * 40), True); ico(.05, 1, (.085 * math.cos(a), -3.50 + .05 * (i % 3), .085 * math.sin(a)), wh, cb, (.8, 1.5, .6), (0, 0, i * 50), True)
    tube([(0, -3.50, 0), (-.05, -3.95, .02), (-.55, -4.75, -.02), (-1.6, -5.2, -.02), (-2.9, -5.0, -.02), (-4.4, -5.6, -.02)], .105, wh, cb)
    tp = mat("#B98A4A", rough=.35, coat=.5, alpha=.92); [cyl(.135 + .006 * i, .16, (0, -3.68 - i * .10, .0), (90 + 5 * (-1) ** i, 0, 4 * (-1) ** i), tp, .012, parent=cb, cap=False) for i in range(3)]; box((.22, .30, .012), (.13, -3.74, .10), (14, 28, 12), tp, .004, parent=cb)
    rig((0, -1, .2), .62, scale=2.2, key="#FFE2B8"); area((-1.5, -4.5, 3.4), (-.4, -1.1, .1), 240, "#FFF1D6", 1.4)
    for o in bpy.data.objects:   # no square lamp reflections on the desk
        if o.type == "LIGHT" and o.data.type == "AREA": o.visible_glossy = False
    cam((-.42, -7.2, 7.2), (-.42, .15, -.35), 58); R_ = Matrix.Translation((.72, 2.05, .13)) @ Matrix.Rotation(math.radians(-24), 4, "Z"); print("desk", px(R_ @ Vector((0, -3.25, 0)), R_ @ Vector((0, -2.52, 0)), R_ @ Vector((0, -2.05, 0)), R_ @ Vector((0, -3.75, 0)), R_ @ Vector((0, 1.9, 0))))
    fl = next(o for o in bpy.data.objects if o.name.startswith("box")); shot("c12/desk", hide_=[cb], plate=True); shot("c12/cable", show=[cb], catcher=[fl])

# ---------- 2. bending test: the braided cable in a clamp ----------
if want("c12/bend*", "c12/bend0", "c12/bend1", "c12/bend2", "c12/bend3", "c12/bend4", "c12/bend5", "c12/bend6", "c12/bend7", "c12/bend8", "c12/base"):
    for i in range(9):
        if not want(f"c12/bend{i}"): continue
        reset(1080, 900, 30); rig((0, 0, 1.7), .95, scale=1.7); th = math.radians(-78 + i * 19.5); Lc = 1.80; n = 14; pts = []; x = z = 0
        for k in range(n + 1):   # constant curvature: straight at the clamp, turned by th at the end
            pts.append((x, 0, z)); a = th * (k + .5) / n; x += Lc / n * math.sin(a); z += Lc / n * math.cos(a)
        x, _, z = pts[-1]
        g = empty((0, 0, .62), name="cbl"); tube(pts, .15, braid(), g, bezier=False)
        e = empty((x, 0, .62 + z), (0, math.degrees(th), 0)); lathe([(.15, -.02), (.19, .02), (.19, .30), (.15, .36)], mat("#16101F", rough=.4, coat=.4), parent=e); box((.44, .26, .50), (0, 0, .58), m=mat("#D7263D", rough=.32, coat=.6), bevel=.09, parent=e); box((.26, .12, .26), (0, 0, .94), m=steel(), bevel=.025, parent=e)
        cam((0, -12, 2.4), (0, 0, 1.55), 88); print("bend", i, px((0, 0, .62), (x, 0, .62 + z))); shot(f"c12/bend{i}")
    if want("c12/base"):
        reset(1080, 900, 36); rig((0, 0, 1.0), .95, scale=1.7); st = steel(.32); box((3.6, 1.7, .26), (0, 0, .13), m=mat("#2B2350", rough=.4, coat=.5), bevel=.07); box((1.06, .95, .50), (0, 0, .46), m=mat("#FFC93C", rough=.35, coat=.5), bevel=.08); lathe([(.22, 0), (.26, .02), (.26, .16), (.17, .20)], st, (0, 0, .62)); [cyl(.075, .06, (x, -.49, .46), (90, 0, 0), st, .01) for x in (-.36, .36)]; box((1.5, .06, .44), (0, -.86, .20), (-14, 0, 0), mat("#0C0820", rough=.2, coat=.8), .03)
        cam((0, -12, 2.4), (0, 0, 1.55), 88); print("base", px((0, -.9, .20), (-.75, -.9, .20), (.75, -.9, .20))); shot("c12/base")

# ---------- 3. savings pots, the two friends, the name ----------
def gullak(parent=None, c="#C8622E"):
    g = empty(parent=parent); m = mat(c, rough=.6, bump=.2, bump_scale=9); lathe([(1e-3, 0), (.34, .01), (.56, .22), (.66, .50), (.58, .80), (.36, 1.02), (.15, 1.12), (.12, 1.20), (.17, 1.26), (.10, 1.31), (1e-3, 1.32)], m, parent=g, sub=1); box((.36, .16, .06), (0, -.33, 1.00), (-52, 0, 0), mat("#2A0F08", rough=.8), .02, parent=g)
    for zz, rr in ((.36, .632), (.62, .652)): torus(rr, .022, (0, 0, zz), m=mat("#FFE2B0", rough=.6), parent=g)
    return g
if want("c12/gullak"): reset(560, 560, 44); rig((0, 0, .65), 1.2, scale=1.1); gullak(); cam((0, -9, 1.9), (0, 0, .66), 125); shot("c12/gullak")
if want("c12/p1", "c12/p2"):
    for n_, kw in (("p1", dict(shirt="#FFC93C", pants="#2A1F5E", hair="short", beard=True, expr="happy", lh=(-.52, -.10, 1.02), rh=(.36, -.52, 1.62))), ("p2", dict(shirt="#6D4AFD", pants="#231A4F", hair="side", expr="happy", glasses=True, lh=(-.36, -.52, 1.62), rh=(.52, -.10, 1.02)))):
        if not want("c12/" + n_): continue
        reset(700, 960, 40); rig((0, 0, 1.3), 1.2, scale=1.5); person(**kw); cn = (.38, -.62, 1.80) if n_ == "p1" else (-.38, -.62, 1.80); coin(cn, (90, 0, 12), .17); cam((0, -11, 1.7), (0, 0, 1.27), 105); shot("c12/" + n_)
if want("c12/name"):
    reset(1080, 520, 48); rig((0, 0, 0), .80, scale=1.7, key="#FFF1D6"); text("boAt", 2.25, .26, .016, mat("#FFF1D6", rough=.34, coat=.5), (0, 0, 0), spacing=1.08); text("boAt", 2.25, .34, .06, mat("#D7263D", rough=.38, coat=.5), (.04, .28, -.08), spacing=1.08); cam((0, -10, -.6), (0, 0, 0), 58); shot("c12/name")

# ---------- 4. products (made-up designs) ----------
if want("c12/ear"):
    reset(640, 640, 44); rig((0, 0, .8), 1.15, scale=1.2); bk = mat("#1C1530", rough=.38, coat=.5); rd = mat("#D7263D", rough=.35, coat=.5); g = empty((0, 0, 0), (0, 0, -22)); tube([(-.86, 0, .55), (-.90, 0, 1.15), (0, 0, 1.92), (.90, 0, 1.15), (.86, 0, .55)], .085, bk, g); tube([(-.62, 0, 1.50), (0, 0, 1.80), (.62, 0, 1.50)], .11, mat("#2B2350", rough=.85, sheen=.4), g)
    for x in (-1, 1): e = empty((x * .84, 0, .52), (0, x * 8, 0), 1, g); cyl(.40, .22, (x * .08, 0, 0), (0, 90, 0), bk, .06, parent=e); torus(.33, .105, (-x * .08, 0, 0), (0, 90, 0), mat("#2B2350", rough=.9, sheen=.4), e); cyl(.25, .03, (x * .205, 0, 0), (0, 90, 0), rd, .01, parent=e)
    cam((0, -8, 1.8), (0, 0, .98), 105); shot("c12/ear")
if want("c12/spk"):
    reset(640, 640, 44); rig((0, 0, .6), 1.15, scale=1.2); g = empty((0, 0, .62), (0, 0, 16)); cyl(.56, 1.9, m=mat("#2B2350", rough=.85, bump=.9, bump_scale=90), rot=(0, 90, 0), bevel=.10, parent=g); [cyl(.57, .10, (x * .92, 0, 0), (0, 90, 0), mat("#D7263D", rough=.35, coat=.5), .03, parent=g) for x in (-1, 1)]; [cyl(.40, .04, (x * .985, 0, 0), (0, 90, 0), mat("#16101F", rough=.3, coat=.6), .015, parent=g) for x in (-1, 1)]; tube([(-.80, -.28, .50), (-.4, -.32, .86), (.4, -.32, .86), (.80, -.28, .50)], .05, mat("#FFC93C", rough=.7), g); [sphere(.05, (-.2 + i * .2, -.10, .565), (1.3, 1.3, .4), mat("#FFF1D6", rough=.5), g, 16) for i in range(3)]
    cam((0, -8, 2.0), (0, 0, .70), 105); shot("c12/spk")
if want("c12/watch"):
    reset(640, 640, 44); rig((0, 0, .9), 1.15, scale=1.2); g = empty((0, 0, .95), (0, 0, -18)); st = mat("#D7263D", rough=.7, sheen=.2)
    for s_ in (-1, 1): b_ = shape(rrect(.72, 1.0, .20), .10, .03, st, (0, .06, s_ * .92), (90 - s_ * 16, 0, 0), g)
    shape(rrect(1.12, 1.30, .32), .26, .05, mat("#1C1530", rough=.28, metal=.5, coat=.5), (0, 0, 0), (90, 0, 0), g); shape(rrect(.98, 1.16, .26), .02, .004, mat("#140C46", rough=.12, emit=.7, coat=.8), (0, -.185, 0), (90, 0, 0), g); cyl(.075, .10, (.62, 0, .12), (0, 90, 0), steel(), .02, parent=g); text("10:10", .36, .008, .002, mat("#FFFFFF", emit=2.0), (0, -.205, .16), parent=g); [box((.10, .008, .10 + .07 * k), (-.27 + k * .135, -.203, -.36 + .035 * k), m=mat(("#2FD08A", "#FFC93C", "#FF7AA8", "#7FB8FF", "#B79BFF")[k], emit=1.4), bevel=.006, parent=g) for k in range(5)]
    cam((0, -8, 1.6), (0, 0, .95), 105); shot("c12/watch")

# ---------- 5. what breaks every day ----------
if want("c12/bulb", "c12/bulbx"):
    for n_, on in (("bulb", 1), ("bulbx", 0)):
        if not want("c12/" + n_): continue
        reset(640, 800, 44); rig((0, 0, 1.2), 1.0 if on else .7, scale=1.3); lathe([(1e-3, 2.35), (.42, 2.24), (.70, 1.92), (.76, 1.56), (.64, 1.20), (.42, .92), (.34, .66), (1e-3, .64)], mat("#FFD75A" if on else "#8E88A8", rough=.12, coat=.8, emit=1.1 if on else 0), sub=1); [torus(.32 - .012 * i, .055, (0, 0, .58 - i * .13), m=steel()) for i in range(4)]; lathe([(.26, .16), (.14, .02), (1e-3, 0)], mat("#1C1530", rough=.5)); tube([(-.18, -.60, 1.10), (-.24, -.70, 1.56), (0, -.76, 1.40), (.24, -.70, 1.56), (.18, -.60, 1.10)], .03, mat("#FFF6E0" if on else "#4B465E", emit=5 if on else 0), None)
        cam((0, -9, 1.5), (0, 0, 1.18), 108); shot("c12/" + n_)
if want("c12/chappal"):
    reset(700, 640, 44); rig((0, 0, .3), 1.15, scale=1.3); g = empty((0, 0, .1), (0, 0, -34)); pts = [(-.34, -1.0), (.30, -1.02), (.50, -.62), (.40, .05), (.52, .62), (.30, 1.12), (-.12, 1.20), (-.46, .82), (-.42, .10), (-.50, -.55)]
    def smoothp(p_, it=3):
        for _ in range(it): p_ = [q for i in range(len(p_)) for q in ((.75 * p_[i][0] + .25 * p_[(i + 1) % len(p_)][0], .75 * p_[i][1] + .25 * p_[(i + 1) % len(p_)][1]), (.25 * p_[i][0] + .75 * p_[(i + 1) % len(p_)][0], .25 * p_[i][1] + .75 * p_[(i + 1) % len(p_)][1]))]
        return p_
    sp_ = smoothp(pts); shape(sp_, .15, .03, mat("#2F7FE0", rough=.6), (0, 0, 0), (0, 0, 0), g); shape([(x * .985, y * .985) for x, y in sp_], .06, .02, mat("#F6F7FF", rough=.65), (0, 0, .10), (0, 0, 0), g); bl = mat("#2F7FE0", rough=.45, coat=.2)
    tube([(-.02, .72, .14), (-.03, .66, .40), (-.26, .26, .50), (-.44, -.22, .30), (-.45, -.34, .12)], .055, bl, g); tube([(-.03, .66, .40), (.24, .34, .52), (.52, .10, .66), (.74, -.12, .90)], .055, bl, g); [torus(.05, .02, (x, y, .14), m=mat("#1D4F96", rough=.6), parent=g) for x, y in ((.42, -.30), (-.02, .72))]; sphere(.075, (.76, -.14, .92), m=bl, parent=g)
    cam((0, -7, 5.2), (0, 0, .22), 96); shot("c12/chappal")
if want("c12/chhata"):
    reset(760, 760, 44); rig((0, 0, 1.4), 1.1, scale=1.4); g = empty((0, 0, 0), (0, 22, 0)); n = 8; cs = ("#FF5C8A", "#FFC93C"); import bmesh
    for i in range(n):   # turned inside out by the wind
        a0, a1 = i / n * 6.2832, (i + 1) / n * 6.2832; bm = bmesh.new(); rows = []
        for k in range(9):
            t = k / 8; r = 1.35 * t; z = 1.55 + .78 * t ** 1.8; rows.append([bm.verts.new((r * math.cos(a0 + (a1 - a0) * j / 6), r * math.sin(a0 + (a1 - a0) * j / 6), z - .10 * math.sin(math.pi * j / 6) * t)) for j in range(7)])
        for k in range(8):
            for j in range(6): bm.faces.new((rows[k][j], rows[k + 1][j], rows[k + 1][j + 1], rows[k][j + 1])) if k else bm.faces.new((rows[1][j], rows[1][j + 1], rows[0][0])) if False else None
        for k in range(1, 8):
            pass
        me = bpy.data.meshes.new("seg"); bm.to_mesh(me); bm.free(); o = obj(me, "seg", m=mat(cs[i % 2], rough=.6, sheen=.3), parent=g); mod(o, "SOLIDIFY", thickness=.02); smooth(o); tube([(0, 0, 1.55), (.62 * math.cos(a0), .62 * math.sin(a0), 1.72), (1.38 * math.cos(a0), 1.38 * math.sin(a0), 2.36)], .018, steel(), g)
    cyl(.035, 2.3, (0, 0, .95), m=steel(), parent=g); tube([(0, 0, -.18), (0, 0, -.42), (.16, 0, -.58), (.32, 0, -.42), (.32, 0, -.30)], .06, mat("#7A4526", rough=.4, coat=.4), g)
    cam((0, -9, 1.7), (.42, 0, 1.02), 70); shot("c12/chhata")
if want("c12/friend"):
    reset(700, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5); person((0, 0, 0), 0, "#2FD08A", "#231A4F", hair="short", expr="sad", lh=(-.50, -.12, 1.0), rh=(.48, -.46, 1.62), head_rot=(4, 8, 0)); phone((.54, -.58, 1.92), (-8, 0, -12), .34, emit=1.4)
    wh = mat("#F4F1FA", rough=.42, coat=.3); tp = mat("#B98A4A", rough=.35, coat=.5); box((.10, .07, .16), (.50, -.58, 1.50), (0, 6, 0), wh, .02); tube([(.50, -.58, 1.42), (.56, -.62, 1.16), (.86, -.60, .80), (.70, -.62, .36), (1.02, -.5, .06)], .035, wh); [cyl(.062 + .004 * i, .07, (.505 + .018 * i, -.585 - .006 * i, 1.33 - .06 * i), (0, 8, 0), tp, .008, cap=False) for i in range(4)]; box((.12, .02, .10), (.61, -.61, 1.26), (0, 30, 10), tp, .004)
    cam((0, -11, 1.7), (.12, 0, 1.27), 105); shot("c12/friend")
