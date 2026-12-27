"""Clay props and people shared by the "Brand ka Raaz" reels."""
from lib3d import *

# ---------- people ----------
def person(loc=(0, 0, 0), rot=0, shirt="#6D4AFD", pants="#231A4F", skin=P["skin"], hair="short", hair_c=P["hair"], expr="smile",
           lh=None, rh=None, lf=None, rf=None, lean=0.0, head_rot=(0, 0, 0), look=(0, 0), glasses=False, beard=False, apron=None,
           cap=None, scarf=None, shoe="#F4EFE6", scale=1.0, sleeve=None, belly=0.0, parent=None, closed=False, headphones=False):
    """Toy-figure human, about 2.55 units tall, facing -Y. Hands / feet are targets in local space."""
    g = empty(loc, (0, 0, rot), scale, parent, "person")
    sk = mat(skin, rough=.5, sss=.18, coat=.08); sh = mat(shirt, rough=.62, sheen=.3, bump=.12, bump_scale=60)
    pt = mat(pants, rough=.7, sheen=.2); hr = mat(hair_c, rough=.42, coat=.25, bump=.5, bump_scale=14); bk = mat("#0A0710", rough=.12, coat=1.0)
    hip = Vector((0, 0, .86)); L = math.sin(math.radians(lean)); chest = hip + Vector((L * .62, 0, .60))
    b = belly
    torso = lathe([(1e-3, -.10), (.20 + b * .1, -.08), (.27 + b * .2, .02), (.285 + b * .3, .18), (.27 + b * .2, .36), (.265 + b * .05, .50), (.225, .62), (.12, .70), (1e-3, .72)], sh, sub=1, parent=g)
    torso.scale = (1.05, .82, 1); torso.location = hip; torso.rotation_euler = (0, math.radians(lean), 0)
    if apron:
        a = lathe([(.24, -.12), (.305 + b * .3, .05), (.312 + b * .3, .2), (.285, .40), (.18, .46)], mat(apron, rough=.7), seg=40, parent=g)
        a.scale = (1.05, .84, 1); a.location = hip + Vector((0, -.012, 0))
        mod(a, "SOLIDIFY", thickness=.015)
    # legs
    def ik(a, c, l, bend):
        a, c = Vector(a), Vector(c); d = c - a; D = min(d.length, 2 * l * .999); mid = a + d * .5; h = math.sqrt(max(0, l * l - (D / 2) ** 2))
        n = Vector(bend).normalized(); n = (n - d.normalized() * n.dot(d.normalized())); n = n.normalized() if n.length > 1e-4 else Vector((0, -1, 0))
        return mid + n * h
    lf = Vector(lf or (-.15, 0, .07)); rf = Vector(rf or (.15, 0, .07))
    for hx, ft in ((-.13, lf), (.13, rf)):
        top = hip + Vector((hx, 0, -.02)); an = ft + Vector((0, 0, .06)); kn = ik(top, an, .40, (0, -1, .1))
        capsule(top, kn, .125, pt, g, .105); capsule(kn, an, .105, pt, g, .085)
        sphere(.12, ft + Vector((0, -.055, .02)), (.82, 1.32, .62), mat(shoe, rough=.4, coat=.3), g, 32)
    # arms
    lh = Vector(lh or (-.39, -.08, .83)); rh = Vector(rh or (.39, -.08, .83))
    sl = mat(sleeve, rough=.62, sheen=.3) if sleeve else sh
    for sx, ha, bd in ((-.275, lh, (-1, .5, -.4)), (.275, rh, (1, .5, -.4))):
        s0 = chest + Vector((sx * .86, 0, -.05)); el = ik(s0, ha, .315, bd)
        capsule(s0, el, .098, sl, g, .082)
        m1 = el + (ha - el) * .55; capsule(el, m1, .078, sl, g, .074); capsule(m1, ha, .058, sk, g, .055)
        sphere(.082, ha, (1, 1, 1), sk, g, 24)
    # head
    hd = empty(chest + Vector((L * .12, 0, .47)), (head_rot[0], head_rot[1], head_rot[2]), 1, g, "head")
    capsule(chest + Vector((0, 0, .02)), chest + Vector((L * .1, 0, .2)), .085, sk, g)
    sphere(.335, (0, 0, 0), (1, .95, 1.06), sk, hd, 56)
    for x in (-1, 1): sphere(.07, (x * .335, .02, -.02), (.55, .9, 1.1), sk, hd, 20)
    sphere(.05, (0, -.335, -.05), (1, 1, .95), sk, hd, 24)
    ex = .125
    for x in (-1, 1):
        if closed:
            tube([(x * ex - .05, -.303, .015), (x * ex, -.318, -.005), (x * ex + .05, -.303, .015)], .010, bk, hd)
        else:
            e = sphere(.043, (x * ex + look[0], -.305, .03 + look[1]), (.85, .55, 1.12), bk, hd, 28)
            sphere(.012, (x * ex + look[0] - .012, -.334, .048 + look[1]), (1, .5, 1), mat("#FFFFFF", emit=1.2), hd, 12)
    brow = {"smile": (0, 0), "happy": (.02, 4), "sad": (.015, -16), "shock": (.055, 0), "angry": (-.012, 18), "flat": (0, 0), "smug": (.02, 10)}.get(expr, (0, 0))
    for x in (-1, 1):
        r = math.radians(brow[1]) * x; c, s_ = math.cos(r), math.sin(r); z = .125 + brow[0]
        tube([(x * ex - .055 * c, -.292, z - .055 * s_), (x * ex, -.312, z + .012), (x * ex + .055 * c, -.292, z + .055 * s_)], .015, hr, hd)
    mm = mat("#5B1B22", rough=.4)
    if expr in ("smile", "smug"): tube([(-.075, -.312, -.135), (0, -.325, -.165), (.085 if expr == "smile" else .10, -.308, -.13 if expr == "smile" else -.115)], .012, mm, hd)
    elif expr == "happy":
        o = sphere(.075, (0, -.292, -.145), (1.15, .5, .85), mm, hd, 28); sphere(.05, (0, -.318, -.115), (1.2, .35, .35), mat("#FFFFFF", rough=.3), hd, 20)
    elif expr == "sad": tube([(-.07, -.305, -.175), (0, -.322, -.145), (.07, -.305, -.175)], .012, mm, hd)
    elif expr == "shock": sphere(.055, (0, -.302, -.16), (.85, .5, 1.15), mm, hd, 24)
    elif expr in ("flat", "angry"): tube([(-.06, -.312, -.15), (.06, -.312, -.15)], .012, mm, hd, bezier=False)
    for x in (-1, 1): sphere(.06, (x * .2, -.262, -.075), (1, .35, .8), mat("#E2705A", rough=.6, alpha=.35), hd, 20)
    # hair: a shell cut away from the face
    def shell(r, zmin, front, scale_=(1.03, 1.0, 1.08), drop=0.0):
        import bmesh
        me = _shell(r, zmin, front, drop); o = obj(me, "hair", (0, .012, .012), (0, 0, 0), scale_, hr, hd); mod(o, "SOLIDIFY", thickness=.045, offset=1); mod(o, "SUBSURF", levels=1, render_levels=1); return smooth(o)
    if hair == "short": shell(.338, -.02, .14)
    elif hair == "bun":
        shell(.338, -.10, .15); sphere(.15, (0, .16, .38), (1, 1, .9), hr, hd, 32)
    elif hair == "long":
        shell(.342, -.42, .15, (1.06, 1.05, 1.08), .0)
    elif hair == "side":
        shell(.340, -.04, .11); sphere(.17, (.11, -.17, .26), (1.35, .8, .55), hr, hd, 32, rot=(0, 18, 0))
    elif hair == "bald":
        for x in (-1, 1): sphere(.10, (x * .30, .08, .04), (.5, 1.2, 1.1), hr, hd, 24)
    elif hair == "curly":
        random.seed(5)
        for i in range(46):
            a = random.uniform(0, 6.283); u = random.uniform(.25, 1); z = u; rr = math.sqrt(1 - z * z)
            x, y = rr * math.cos(a), rr * math.sin(a)
            if y < -.35 and z < .62: continue
            sphere(.09, (x * .33, y * .33 + .01, z * .35 + .02), (1, 1, 1), hr, hd, 16)
    if cap:
        cm = mat(cap, rough=.5, sheen=.2)
        c_ = lathe([(.352, .02), (.355, .10), (.33, .22), (.23, .325), (.1, .37), (1e-3, .38)], cm, parent=hd, sub=1); c_.location = (0, .01, .03); c_.scale = (1.14, 1.14, 1.14)
        v = sphere(.25, (0, -.335, .085), (1.02, .95, .12), cm, hd, 32); v.rotation_euler = (math.radians(-10), 0, 0)
    if glasses:
        gm = mat("#15101E", rough=.25, coat=.6)
        for x in (-1, 1): torus(.092, .013, (x * .128, -.335, .025), (90, 0, x * 6), gm, hd, 40)
        tube([(-.04, -.345, .035), (0, -.352, .045), (.04, -.345, .035)], .011, gm, hd)
    if beard:
        bm_ = sphere(.262, (0, -.075, -.165), (1.04, .96, .80), hr, hd, 40)
        sphere(.085, (0, -.302, -.142), (1.25, .5, .78), sk, hd, 24)
        if expr in ("smile", "smug", "happy"): tube([(-.06, -.350, -.13), (0, -.358, -.155), (.06, -.350, -.13)], .012, mm, hd)
        tube([(-.10, -.322, -.105), (-.04, -.345, -.088), (0, -.348, -.095), (.04, -.345, -.088), (.10, -.322, -.105)], .024, hr, hd)
    if headphones:
        hm = mat("#FFC24B", rough=.3, coat=.4)
        tube([(-.37, 0, .02), (-.30, 0, .30), (0, 0, .43), (.30, 0, .30), (.37, 0, .02)], .028, hm, hd)
        for x in (-1, 1): cyl(.10, .07, (x * .375, 0, -.02), (0, 90, 0), hm, .02, parent=hd)
    return g

def _shell(r, zmin, front, drop):
    """Part of a sphere: everything above zmin, but the face opening (y<0) only above `front`."""
    import bmesh
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=32, radius=r)
    kill = []
    for v in bm.verts:
        x, y, z = v.co; lim = front + .05 * math.cos(x * 9) if y < -.10 else (zmin if y > .02 else zmin + (front - zmin) * (.02 - y) / .12)
        if z < lim: kill.append(v)
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    me = bpy.data.meshes.new("hair"); bm.to_mesh(me); bm.free(); return me

# ---------- money ----------
def coin(loc=(0, 0, 0), rot=(90, 0, 0), r=.5, sym="₹", parent=None, m=None, txt=None):
    g = empty(loc, rot, 1, parent, "coin"); gm = m or gold(.24)
    cyl(r, r * .16, m=gm, bevel=r * .03, parent=g)
    for s in (1, -1):
        torus(r * .88, r * .035, (0, 0, s * r * .08), m=gm, parent=g)
        t = text(txt or sym, r * 1.75 if not txt or len(txt) < 2 else r * 1.25, r * .10, r * .016, mat("#FFE07A", rough=.28, metal=.3, coat=.6), (0, 0, s * r * .085), (0, 0, 0) if s > 0 else (180, 0, 180), g)
    return g

def coin_stack(n, loc=(0, 0, 0), r=.42, seed=1, parent=None, dh=.135):
    g = empty(loc, parent=parent); random.seed(seed)
    for i in range(n):
        c = coin((random.uniform(-.03, .03) * r * 2, random.uniform(-.03, .03) * r * 2, dh * (i + .5)), (0, 0, random.uniform(0, 360)), r, parent=g)
    return g

def note(loc=(0, 0, 0), rot=(90, 0, 0), t="₹500", c="#8E8FA8", parent=None, w=1.5):
    g = empty(loc, rot, 1, parent)
    h = w * .46
    n = shape(rrect(w, h, .04), .012, .004, mat(c, rough=.7), (0, 0, 0), (0, 0, 0), g)
    shape(rrect(w * .92, h * .84, .03), .004, .002, mat("#D9DAE8", rough=.7), (0, 0, .010), (0, 0, 0), g)
    text(t, h * .55, .006, .002, mat("#3A3566", rough=.6), (0, 0, .018), (0, 0, 0), g)
    return g

# ---------- shop things ----------
def parcel(loc=(0, 0, 0), rot=(0, 0, 0), s=1.0, parent=None, tape="#F1D9B0", c="#C08B52", label=True, logo=None, size=(1, .8, .72)):
    g = empty(loc, rot, s, parent, "parcel"); x, y, z = size
    box((x, y, z), (0, 0, z / 2), m=mat(c, rough=.78, bump=.18, bump_scale=30), bevel=.025, parent=g)
    tm = mat(tape, rough=.35, coat=.3)
    box((x * .18, y + .012, z + .012), (0, 0, z / 2), m=tm, bevel=.025, parent=g)
    if label:
        box((x * .34, .012, z * .34), (x * .27, -y / 2 - .004, z * .62), m=mat("#FFF7EA", rough=.6), bevel=.004, parent=g)
        for i in range(3): box((x * .24, .008, z * .03), (x * .27, -y / 2 - .012, z * (.70 - i * .08)), m=mat("#2B2350", rough=.6), bevel=0, parent=g)
    if logo: text(logo, z * .5, .012, .003, mat("#3618B4", rough=.5), (-x * .22, -y / 2 - .008, z * .45), (90, 0, 0), g)
    return g

def phone(loc=(0, 0, 0), rot=(0, 0, 0), s=1.0, parent=None, screen="#1B1450", emit=1.2, body="#15101E"):
    """Phone standing upright, screen to -Y, 1.0 wide × 2.05 tall, origin at its centre."""
    g = empty(loc, rot, s, parent, "phone")
    shape(rrect(1.0, 2.05, .15), .07, .025, mat(body, rough=.25, metal=.6), (0, 0, 0), (90, 0, 0), g)
    shape(rrect(.93, 1.97, .12), .01, .003, mat(screen, rough=.15, emit=emit), (0, -.062, 0), (90, 0, 0), g)
    cyl(.028, .01, (0, -.072, .90), (90, 0, 0), mat("#05040A", rough=.2), 0, parent=g)
    return g

def tag(loc=(0, 0, 0), rot=(0, 0, 0), t="₹999", s=1.0, parent=None, c="#FFC24B", tc="#2A1368", string=True, w=2.0, h=1.15, size=.86):
    """Swing tag facing -Y; the hole is at the top; origin = hole."""
    g = empty(loc, rot, s, parent, "tag")
    k = .30; pts = [(-w / 2, -h), (w / 2, -h), (w / 2, -k), (w / 2 - k * 1.1, 0), (-w / 2 + k * 1.1, 0), (-w / 2, -k)]
    pts = [(x, y + .16) for x, y in pts]
    hole = [(.075 * math.cos(a * math.pi / 12), .075 * math.sin(a * math.pi / 12)) for a in range(24)]
    shape(pts, .07, .03, mat(c, rough=.38, coat=.45), (0, 0, 0), (90, 0, 0), g, holes=[hole])
    torus(.095, .025, (0, -.055, 0), (90, 0, 0), steel(), g)
    text(t, size, .05, .010, mat(tc, rough=.35, coat=.3), (0, -.085, -h / 2 + .04), (90, 0, 0), g)
    if string: tube([(0, -.02, .02), (-.05, 0, .5), (.03, 0, 1.1), (0, 0, 2.4)], .018, mat("#EFE3CB", rough=.8), g)
    return g

def bulb_row(n, a, b, r=.07, on="#FFD27A", e=14, parent=None):
    a, b = Vector(a), Vector(b); m = glow(on, e)
    return [sphere(r, a + (b - a) * (i / (n - 1)), m=m, seg=16, parent=parent) for i in range(n)]

def awning(w=2.2, d=.55, loc=(0, 0, 0), c1="#D7263D", c2="#FFF6E6", n=8, parent=None):
    g = empty(loc, parent=parent); sw = w / n
    for i in range(n):
        m = mat(c1 if i % 2 == 0 else c2, rough=.5, coat=.15); x = -w / 2 + sw * (i + .5)
        vs = []; fs = []
        prof = [(0, 0), (-d * .5, -.13), (-d * .95, -.32), (-d, -.46)]
        for y, z in prof: vs += [(x - sw / 2, y, z), (x + sw / 2, y, z)]
        for k in range(len(prof) - 1): fs.append((k * 2, k * 2 + 1, k * 2 + 3, k * 2 + 2))
        me = bpy.data.meshes.new("aw"); me.from_pydata(vs, [], fs); me.update(); o = obj(me, "aw", m=m, parent=g); mod(o, "SOLIDIFY", thickness=.03); smooth(o)
        cyl(sw / 2, .03, (x, -d, -.46), (90, 0, 0), m, 0, parent=g, seg=32)
    return g

def shop(loc=(0, 0, 0), rot=0, s=1.0, parent=None, wall="#4B2BC9", sign="SHOP", lit=1.0, shutter=0.0, c1="#D7263D", c2="#FFF6E6", signc="#FFC24B", w=2.4, h=2.3, d=1.5, goods=True, sign_size=.36):
    """Small toy shop facing -Y. lit 0…1 = lights, shutter 0…1 = how far the shutter is down."""
    g = empty(loc, (0, 0, rot), s, parent, "shop")
    wm = mat(wall, rough=.6, bump=.1); dk = mat("#1A1038", rough=.7)
    box((w, .10, h), (0, d / 2, h / 2), m=wm, bevel=.03, parent=g)
    for x in (-1, 1): box((.14, d, h), (x * (w / 2 - .07), 0, h / 2), m=wm, bevel=.03, parent=g)
    box((w + .12, d + .12, .14), (0, 0, h), m=wm, bevel=.05, parent=g)
    box((w + .2, d + .3, .10), (0, -.05, .05), m=mat("#2C2160", rough=.6), bevel=.03, parent=g)
    box((w - .28, .06, h - .3), (0, d / 2 - .08, h / 2), m=glow("#FFCB73", 1.1 * lit) if lit > .02 else dk, bevel=0, parent=g)
    if goods and shutter < .95:
        random.seed(4); cs = ["#FF7AA8", "#2FD08A", "#6D4AFD", "#FFC24B", "#1FB6C9", "#FFF1D6"]
        for r in range(3):
            z = .55 + r * .46; box((w - .34, .36, .05), (0, d / 2 - .28, z), m=mat("#7A4E2C", rough=.6), bevel=.01, parent=g)
            x = -w / 2 + .32
            while x < w / 2 - .3:
                ww = random.uniform(.12, .2); hh = random.uniform(.2, .33); c = random.choice(cs)
                if random.random() < .5: cyl(ww / 2, hh, (x, d / 2 - .32, z + .03 + hh / 2), m=mat(c, rough=.4, coat=.3), bevel=.02, parent=g, seg=24)
                else: box((ww, .16, hh), (x, d / 2 - .32, z + .03 + hh / 2), m=mat(c, rough=.45, coat=.2), bevel=.02, parent=g)
                x += ww + random.uniform(.05, .09)
    if shutter < .95: box((w - .5, .30, .62), (0, -d / 2 + .25, .40), m=mat("#8A5A34", rough=.5, coat=.2), bevel=.04, parent=g)
    awning(w + .16, .6, (0, -d / 2 + .02, h - .12), c1, c2, parent=g)
    sb = box((w * .86, .12, .52), (0, -d / 2 + .06, h + .32), m=mat("#1B0F4A", rough=.4, coat=.4), bevel=.05, parent=g)
    text(sign, sign_size, .03, .0, glow(signc, 1.6 * lit) if lit > .02 else mat("#5B5470", rough=.6), (0, -d / 2 - .03, h + .32), (90, 0, 0), g, spacing=1.06)
    if shutter > 0:
        H = (h - .55) * shutter; n = max(1, int(H / .11)); sm = mat("#8F93A8", rough=.35, metal=.8)
        for i in range(n): cyl(.062, w - .3, (0, -d / 2 + .02, h - .5 - i * .11), (0, 90, 0), sm, 0, parent=g, seg=20)
        box((w - .28, .10, .08), (0, -d / 2 + .02, h - .5 - n * .11), m=mat("#5A5E72", rough=.4, metal=.8), bevel=.01, parent=g)
    if lit > .02:
        p = point((0, 0, h * .62), 26 * lit * s * s, "#FFC878", .25); p.parent = g
        p2 = point((0, -d / 2 - .55, h * .55), 14 * lit * s * s, "#FFB45A", .2); p2.parent = g
    return g

def scooter(loc=(0, 0, 0), rot=0, s=1.0, parent=None, c="#6D4AFD", boxc="#FFC24B", boxt="", light=True):
    """Toy delivery scooter seen from the side, front towards -X."""
    g = empty(loc, (0, 0, rot), s, parent, "scooter"); b = mat(c, rough=.3, coat=.6); k = mat("#15101E", rough=.55); st = steel()
    for x in (-.95, .80):
        torus(.27, .095, (x, 0, .36), (90, 0, 0), k, g); cyl(.17, .12, (x, 0, .36), (90, 0, 0), st, .02, parent=g)
    # floor board + leg shield + seat body
    tube([(-.78, 0, 1.18), (-.70, 0, .72), (-.48, 0, .44), (.0, 0, .40), (.35, 0, .44)], .10, b, g, scale=(1, 2.2, 1))
    sphere(.5, (.55, 0, .66), (1.05, .46, .52), b, g, 40); sphere(.24, (-.95, 0, .60), (1.25, .55, .55), b, g, 32)
    box((.86, .36, .13), (.45, 0, .97), m=k, bevel=.06, parent=g)
    tube([(-.93, 0, .42), (-.86, 0, .9), (-.76, 0, 1.36)], .045, st, g); tube([(-.70, -.34, 1.40), (-.78, 0, 1.38), (-.70, .34, 1.40)], .035, k, g)
    sphere(.16, (-.86, 0, 1.26), (.9, 1, .95), b, g, 28)
    if light: sphere(.10, (-.985, 0, 1.26), (.5, 1, 1), glow("#FFF0C0", 18), g, 20)
    sphere(.05, (1.05, 0, .72), (.6, 1.3, 1), glow("#FF3040", 6), g, 16)
    box((.66, .62, .62), (.86, 0, 1.36), m=mat(boxc, rough=.4, coat=.3), bevel=.05, parent=g)
    box((.68, .64, .08), (.86, 0, 1.60), m=mat("#2A1368", rough=.4), bevel=.02, parent=g)
    if boxt: text(boxt, .30, .02, .004, mat("#2A1368", rough=.4), (.86, -.325, 1.32), (90, 0, 0), g)
    return g

def rider(sc, shirt="#FFC24B", helmet="#D7263D", s=1.0):
    p = person((.32, 0, .30), -90, shirt, "#1C1540", lh=(-.30, -.90, .98), rh=(.30, -.90, .98), lf=(-.17, -.62, .20), rf=(.17, -.62, .20), hair="none", parent=sc, scale=.86 * s, lean=0)
    h = next(o for o in p.children if o.name.startswith("head"))
    hm = mat(helmet, rough=.2, coat=.8)
    lathe([(.375, -.12), (.392, .02), (.375, .18), (.28, .32), (.12, .385), (1e-3, .395)], hm, parent=h, sub=1)
    return p

def cart(loc=(0, 0, 0), rot=0, s=1.0, parent=None, c="#C9CEDD", handle="#FFC24B"):
    """Shopping cart, handle on +X side, opening up."""
    g = empty(loc, (0, 0, rot), s, parent, "cart"); m = mat(c, rough=.25, metal=.9); h = mat(handle, rough=.35, coat=.4)
    def P_(u, v, z):  # u along x 0..1, v across -1..1, z height 0..1  (tapered basket)
        x0, x1 = -.95 + .12 * (1 - z), .85; y = .52 * (.78 + .22 * z)
        return (x0 + (x1 - x0) * u, v * y, .78 + z * .72)
    for z in (0, .2, .4, .6, .8, 1):
        r = .034 if z == 1 else .016
        tube([P_(0, -1, z), P_(1, -1, z), P_(1, 1, z), P_(0, 1, z)], r, h if z == 1 else m, g, bezier=False, cyclic=True)
    for i in range(12):
        u = i / 11
        for v in (-1, 1): tube([P_(u, v, 0), P_(u, v, 1)], .012, m, g, bezier=False)
        tube([P_(u, -1, 0), P_(u, 1, 0)], .012, m, g, bezier=False)
    for i in range(7):
        v = -1 + i / 3
        for u in (0, 1): tube([P_(u, v, 0), P_(u, v, 1)], .012, m, g, bezier=False)
    tube([(.88, -.5, 1.5), (1.18, -.5, 1.72), (1.18, .5, 1.72), (.88, .5, 1.5)], .03, m, g, bezier=False)
    tube([(1.18, -.5, 1.72), (1.18, .5, 1.72)], .05, h, g, bezier=False)
    for v in (-.42, .42):
        tube([(.80, v, .80), (.62, v, .34), (-.70, v, .28)], .028, m, g, bezier=False)
        for x in (-.66, .60): torus(.085, .04, (x, v, .125), (90, 0, 0), mat("#15101E", rough=.5), g, 32); cyl(.05, .07, (x, v, .125), (90, 0, 0), steel(), .01, parent=g, seg=24)
    return g

def bottle(loc=(0, 0, 0), s=1.0, c="#FF7AA8", cap="#FFF1D6", label="#FFF6E6", parent=None, t=None, rot=(0, 0, 0)):
    g = empty(loc, rot, s, parent, "bottle")
    lathe([(1e-3, 0), (.27, 0), (.30, .03), (.30, .78), (.27, .90), (.12, .99), (.11, 1.06), (1e-3, 1.06)], mat(c, rough=.25, coat=.6), parent=g)
    cyl(.135, .20, (0, 0, 1.13), m=mat(cap, rough=.35, coat=.4), bevel=.02, parent=g, seg=40)
    lathe([(.303, .22), (.303, .66)], mat(label, rough=.5), parent=g)
    if t: text(t, .16, .006, .002, mat("#2A1368", rough=.5), (0, -.309, .45), (90, 0, 0), g)
    return g

def jar(loc=(0, 0, 0), s=1.0, c="#FFC24B", lid="#2A1368", label="#FFF6E6", parent=None, t=None):
    g = empty(loc, (0, 0, 0), s, parent, "jar")
    lathe([(1e-3, 0), (.34, 0), (.38, .04), (.38, .56), (.33, .64), (1e-3, .64)], mat(c, rough=.2, coat=.7), parent=g)
    cyl(.36, .20, (0, 0, .73), m=mat(lid, rough=.35, coat=.4), bevel=.03, parent=g)
    lathe([(.383, .14), (.383, .46)], mat(label, rough=.5), parent=g)
    if t: text(t, .2, .006, .002, mat("#2A1368", rough=.5), (0, -.39, .30), (90, 0, 0), g)
    return g

# ---------- groceries ----------
def milk(loc=(0, 0, 0), s=1.0, parent=None, rot=0):
    g = empty(loc, (0, 0, rot), s, parent, "milk"); w = mat("#F7FAFF", rough=.35, coat=.4); b = clay("#3FA9FF", .4)
    box((.5, .5, .85), (0, 0, .425), m=w, bevel=.03, parent=g); me = bpy.data.meshes.new("rf"); h = .25
    me.from_pydata([(-.25, -.25, .85), (.25, -.25, .85), (.25, .25, .85), (-.25, .25, .85), (-.25, 0, .85 + h), (.25, 0, .85 + h)], [], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)]); me.update(); o = obj(me, "rf", m=w, parent=g); mod(o, "SOLIDIFY", thickness=.02)
    box((.5, .04, .13), (0, 0, .85 + h + .05), m=w, bevel=.01, parent=g); box((.505, .505, .30), (0, 0, .28), m=b, bevel=.03, parent=g); text("DOODH", .165, .01, .002, clay("#3618B4", .4), (0, -.258, .62), (90, 0, 0), g); return g
def bread(loc=(0, 0, 0), s=1.0, parent=None, rot=0):
    g = empty(loc, (0, 0, rot), s, parent, "bread"); c = mat("#D98E3F", rough=.6, sss=.1); box((.95, .5, .42), (0, 0, .21), m=c, bevel=.08, parent=g)
    for i in range(5): sphere(.16, (-.36 + i * .18, 0, .42), (.62, 1.5, .8), c, g, 28)
    box((.55, .53, .36), (0, 0, .24), m=clay("#FF4D5E", .35), bevel=.05, parent=g); text("BREAD", .17, .01, .002, mat("#FFF6E6", rough=.4), (0, -.272, .25), (90, 0, 0), g); return g
def eggs(loc=(0, 0, 0), s=1.0, parent=None, rot=0):
    g = empty(loc, (0, 0, rot), s, parent, "eggs"); box((1.0, .55, .20), (0, 0, .10), m=mat("#8E93AB", rough=.8, bump=.2), bevel=.05, parent=g)
    for i in range(4):
        for j in range(2): sphere(.115, (-.36 + i * .24, -.12 + j * .24, .25), (1, 1, 1.28), mat("#FFF3E4", rough=.4, sss=.2), g, 28)
    return g
def chips(loc=(0, 0, 0), s=1.0, parent=None, rot=0, c="#FF9F2E", t="CHIPS"):
    g = empty(loc, (0, 0, rot), s, parent, "chips"); m = mat(c, rough=.25, metal=.2, coat=.6); sphere(.5, (0, 0, .5), (.80, .36, 1.0), m, g, 40)
    for z in (.02, .98): box((.66, .05, .09), (0, 0, z), m=m, bevel=.015, parent=g)
    cyl(.235, .05, (0, -.165, .52), (90, 0, 0), clay("#FFF6E6", .4), .015, parent=g); text(t, .15, .015, .002, clay("#D7263D", .4), (0, -.20, .52), (90, 0, 0), g); return g
def cola(loc=(0, 0, 0), s=1.0, parent=None, rot=0, c="#5A1420"):
    g = empty(loc, (0, 0, rot), s, parent, "cola"); lathe([(1e-3, 0), (.19, 0), (.21, .03), (.21, .40), (.18, .50), (.21, .60), (.20, .74), (.08, .96), (.075, 1.04), (1e-3, 1.04)], mat(c, rough=.12, coat=1.0), parent=g, sub=1); cyl(.095, .09, (0, 0, 1.08), m=clay("#FF4D5E", .35), bevel=.01, parent=g); lathe([(.214, .20), (.214, .42)], clay("#FF4D5E", .4), parent=g); return g
def bag(loc=(0, 0, 0), s=1.0, parent=None, rot=0, t="10 MIN"):
    """Kraft delivery bag, open at the top."""
    g = empty(loc, (0, 0, rot), s, parent, "bag"); m = mat("#C99A5E", rough=.8, bump=.15, bump_scale=24); w, d, h = 1.0, .62, 1.12
    vs = [(-w / 2, -d / 2, 0), (w / 2, -d / 2, 0), (w / 2, d / 2, 0), (-w / 2, d / 2, 0), (-w * .53, -d * .54, h), (w * .53, -d * .54, h), (w * .53, d * .54, h), (-w * .53, d * .54, h)]
    me = bpy.data.meshes.new("bag"); me.from_pydata(vs, [], [(0, 1, 2, 3), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); me.update(); o = obj(me, "bag", m=m, parent=g); mod(o, "SOLIDIFY", thickness=.025); mod(o, "BEVEL", width=.02, segments=3)
    for y in (-d * .54, d * .54): tube([(-.17, y, h - .06), (-.14, y, h + .20), (.14, y, h + .20), (.17, y, h - .06)], .022, mat("#8A5A34", rough=.8), g)
    if t: cyl(.30, .02, (0, -d / 2 - .025, .58), (91, 0, 0), clay("#6D4AFD", .4), .005, parent=g); text(t, .20, .01, .002, mat("#FFFFFF", rough=.4), (0, -d / 2 - .045, .58), (91, 0, 0), g)
    return g

def tower(x, y, w, d, h, c="#2A1684", seed=1, lit=.45, warm="#FFC66B", parent=None, roof=True, z=0):
    """Toy building with rows of windows; a random share of them is lit."""
    g = empty((x, y, z), parent=parent, name="tower"); rnd = random.Random(seed); box((w, d, h), (0, 0, h / 2), m=mat(c, rough=.65), bevel=.03, parent=g)
    if roof: box((w + .07, d + .07, .08), (0, 0, h), m=mat(c, rough=.5), bevel=.02, parent=g)
    on = [glow(warm, 2.4), glow("#FFE3A8", 1.8), glow("#FF9F5A", 2.0)]; off = mat("#150A46", rough=.25, coat=.5); nx = max(2, int(w / .30)); nz = max(2, int(h / .38))
    for i in range(nx):
        for k in range(nz):
            zz = .30 + (h - .5) * (k + .5) / nz; xx = -w / 2 + w * (i + .5) / nx
            box((w / nx * .52, .03, (h - .5) / nz * .56), (xx, -d / 2 - .008, zz), m=rnd.choice(on) if rnd.random() < lit else off, bevel=0, parent=g)
    return g
