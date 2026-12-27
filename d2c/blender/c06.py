"""C06 the free-delivery line: cart on a night road, a gate, a balance, the happy shopkeeper, three people under a glowing line."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

if want("c06/road", "c06/gate", "c06/bar", "c06/cart", "c06/goods"):
    reset(1080, 1920, 36); world("#170B56", .40)
    f = box((80, 80, .1), (0, 20, -.05), m=mat("#1B0F56", rough=.7), bevel=0); rd = box((4.3, 60, .04), (0, 20, .0), m=mat("#20184A", rough=.42), bevel=0)
    for s_ in (-1, 1): box((.07, 60, .03), (s_ * 2.0, 20, .02), m=glow("#8F6BFF", 2.6), bevel=0)
    for i in range(14): box((.10, .9, .03), (0, -3 + i * 2.1, .02), m=mat("#E9E2FF", rough=.6), bevel=0) if i > 4 else None
    rnd = random.Random(3)
    for i in range(26): s_ = 1 if i % 2 else -1; tower(s_ * rnd.uniform(3.4, 7.5), 5 + i * .62, 1.3, 1.2, rnd.uniform(1.6, 4.6), rnd.choice(["#22127A", "#2A1890", "#1C0F66"]), i + 5, .38)
    for y in (3.0, 6.5, 10):
        for s_ in (-1, 1): tube([(s_ * 2.35, y, 0), (s_ * 2.35, y, 2.5), (s_ * 1.95, y, 2.75)], .04, mat("#120D2A")); sphere(.09, (s_ * 1.92, y, 2.72), m=glow("#FFD98A", 14), seg=16); point((s_ * 1.9, y, 2.5), 22, "#FFC36B", .1)
    g = empty((0, 2.3, 0), name="gate"); pm = mat("#6D4AFD", rough=.32, coat=.6)
    for s_ in (-1, 1): box((.42, .5, 3.1), (s_ * 1.72, 0, 1.55), m=pm, bevel=.07, parent=g); box((.06, .03, 2.8), (s_ * 1.72, -.27, 1.55), m=glow("#FFC93C", 4), bevel=0, parent=g)
    box((4.1, .55, .95), (0, 0, 3.35), m=mat("#1B0F4A", rough=.35, coat=.5), bevel=.08, parent=g); box((4.0, .03, .05), (0, -.29, 3.78), m=glow("#FFC93C", 4), bevel=0, parent=g); box((4.0, .03, .05), (0, -.29, 2.92), m=glow("#FFC93C", 4), bevel=0, parent=g); text("FREE DELIVERY", .58, .04, 0, glow("#FFF1C2", 1.9), (0, -.30, 3.35), (90, 0, 0), g, spacing=1.05)
    b = empty((-1.72, 1.95, 1.05), name="bar"); cyl(.16, .30, (0, 0, 0), (90, 0, 0), clay("#FFC93C", .35), parent=b)
    for i in range(8): box((.42, .09, .16), (.32 + i * .42, 0, 0), m=clay("#FF4D5E" if i % 2 == 0 else "#FFF6E6", .35), bevel=.01, parent=b)
    c = cart((-.05, -.55, 0), 24, 1.06); gd = empty((-.05, -.55, 0), (0, 0, 24), 1.06, name="goods"); chips((-.45, -.12, .84), .80, gd, -20); jar((.12, .12, .84), .82, "#FF7AA8", "#FFF1D6", parent=gd); milk((.52, -.10, .84), .78, gd, -24); bread((-.30, .28, .84), .7, gd)
    rig((0, -.5, 1.0), 1.0, scale=1.5, key="#FFE9C8"); cam((0, -11.5, 2.9), (0, 0, 1.62), 50, dof=(0, -.5, 1.0), fstop=.6); print("road", px((0, -.55, 0), (-.05, -.55, 1.6), (-1.72, 1.95, 1.05), (1.72, 1.95, 1.05), (0, 2, 3.35), (0, 2, 2.9)))
    shot("c06/road", hide_=[g, b, c, gd], plate=True); shot("c06/gate", show=[g], samples=32); shot("c06/bar", show=[b], samples=32); shot("c06/cart", show=[c, gd], catcher=[rd], samples=36)

if want("c06/box"):
    reset(460, 460, 32); rig((0, 0, .4), 1.25); box((.8, .55, .95), (0, 0, .475), (0, 0, -16), clay("#2FD08A", .4), .06); text("₹150", .36, .03, .005, clay("#FFF6E6", .35), (-.08, -.285, .50), (90, 0, -16)); cam((0, -9, 1.9), (0, 0, .5), 125); shot("c06/box")

if want("c06/studio", "c06/stand", "c06/beam", "c06/pan"):
    f = studio(floor="#160B4A", wall="#20106A", glow_e=1100); gm = gold(.22); st = empty(name="stand"); cyl(.75, .16, (0, 0, .08), m=gm, bevel=.05, parent=st); lathe([(.16, .16), (.10, .3), (.07, 1.6), (.09, 2.35), (.05, 2.5), (1e-3, 2.52)], gm, parent=st, sub=1); sphere(.13, (0, 0, 2.62), m=gm, parent=st)
    be = empty((0, 0, 2.42), name="beam"); tube([(-1.42, 0, -.02), (-.7, 0, .10), (0, 0, .04), (.7, 0, .10), (1.42, 0, -.02)], .055, gm, be); [sphere(.09, (s_ * 1.42, 0, -.02), m=gm, parent=be) for s_ in (-1, 1)]
    pa = empty((0, 0, 0), name="pan"); lathe([(1e-3, -.98), (.40, -.96), (.60, -.84), (.62, -.82), (.40, -.92), (1e-3, -.94)], gm, parent=pa, sub=1); [tube([(0, 0, 0), (.58 * math.cos(a), .58 * math.sin(a), -.84)], .012, steel(), pa, bezier=False) for a in (.5, 2.6, 4.7)]
    rig((0, 0, 1.5), 1.2, scale=1.6); cam((0, -11, 2.2), (0, 0, 1.45), 50); print("scale", px((0, 0, 2.42), (-1.42, 0, 2.40), (1.42, 0, 2.40), (0, 0, 0), (0, 0, 1.44)))
    shot("c06/studio", hide_=[st, be, pa], plate=True); shot("c06/stand", show=[st], samples=32); shot("c06/beam", show=[be], samples=32); pa.location = (0, 0, 1.4); shot("c06/pan", show=[pa], samples=32)

if want("c06/shop", "c06/keeper"):
    f = studio(floor="#180C4C", wall="#140A46", glow_e=300); shop((0, 1.0, 0), 0, 1.42, sign="DUKAAN", wall="#4B2BC9", sign_size=.40)
    k = person((0, .15, .28), 0, "#2FD08A", "#231A4F", hair="side", expr="happy", lh=(-.60, -.40, 1.62), rh=(.60, -.40, 1.62), belly=.35, apron="#FFF6E6", scale=1.02); 
    rig((0, 0, 1.4), .85, scale=1.7); cam((0, -12, 2.6), (0, 0, 1.62), 50); print("keeper", px((0, .1, .3), (0, .1, 2.8))); shot("c06/shop", hide_=[k], plate=True); shot("c06/keeper", show=[k], samples=36)

if want("c06/stage", *[f"c06/{n}{k}" for n in "abc" for k in (1, 2, 3)], "c06/cartB"):
    f = studio(floor="#160B4A", wall="#1E0F66", glow_e=1000)
    def trio(kind):
        out = []
        for i, (x, sh, hr, s_) in enumerate(((-1.42, "#FFC93C", "short", .92), (0, "#FF7AA8", "bun", .80), (1.42, "#5CC8FF", "curly", 1.0))):
            v = dict(up=dict(lh=(-.34, -.10, 2.42), rh=(.34, -.10, 2.42), lf=(-.17, .16, .26), rf=(.17, -.10, .20), expr="happy", look=(0, .02), head_rot=(-14, 0, 0)), idle=dict(expr="smile", look=(0, .02), head_rot=(-10, 0, 0)), sad=dict(expr="sad", lh=(-.36, -.06, .84), rh=(.36, -.06, .84), look=(0, .02), head_rot=(-12, 0, 0)))[kind]
            out.append(person((x, 0, 0), 0, sh, "#231A4F", hair=hr, scale=s_, **v))
        return out
    I, U, S_ = trio("idle"), trio("up"), trio("sad"); ct = cart((.35, .3, 0), 26, .95)
    rig((0, 0, 1.2), 1.1, scale=1.6); cam((0, -11.5, 2.3), (0, 0, 1.45), 50); print("trio", px((-1.42, 0, 0), (0, 0, 0), (1.42, 0, 0), (-1.42, 0, 2.35), (0, 0, 2.04), (1.42, 0, 2.55), (1.42, 0, 2.9)))
    shot("c06/stage", hide_=[*I, *U, *S_, ct], plate=True)
    for i, n in enumerate("abc"): shot(f"c06/{n}1", show=[I[i]], catcher=[f], samples=32); shot(f"c06/{n}2", show=[U[i]], samples=32); shot(f"c06/{n}3", show=[S_[i]], catcher=[f], samples=32)
    shot("c06/cartB", show=[ct], catcher=[f], samples=32)

if want("c06/friend"):
    reset(700, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    person((0, .1, 0), 0, "#6D4AFD", "#231A4F", hair="long", expr="happy", lh=(-.50, -.55, 1.35), rh=(.50, -.55, 1.35)); [f_ for f_ in (parcel((-.30, -.72, 1.02), (0, 0, 8), .52), parcel((.24, -.74, 1.02), (0, 0, -14), .48, tape="#FF4D5E"), parcel((-.02, -.72, 1.38), (0, 0, 4), .44, tape="#2FD08A"))]
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c06/friend")
