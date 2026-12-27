"""C02 T-shirt: a white tee under a spotlight (its colour bands are filled in Remotion), and the owner's desk at night."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props3d import *
import numpy as np
SEL = [x for x in sys.argv[1:] if not x.startswith("-")]
def want(*ns): return not SEL or any(n == x or (x.endswith("*") and n.startswith(x[:-1])) for x in SEL for n in ns)

def bez(p0, p1, p2, p3, n=14):
    t = np.linspace(0, 1, n, endpoint=False)[:, None]; p0, p1, p2, p3 = map(np.array, (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3

def outline(neck):
    """Right half from the collar to the hem, then mirrored."""
    r = [bez((.40, 1.36), (.60, 1.33), (.80, 1.26), (.98, 1.15)), bez((.98, 1.15), (1.25, .98), (1.42, .78), (1.60, .52)), bez((1.60, .52), (1.62, .46), (1.40, .27), (1.24, .22), 8),
         bez((1.24, .22), (1.15, .30), (1.02, .46), (.90, .56), 10), bez((.90, .56), (.885, .2), (.90, -.7), (.93, -1.40), 26), bez((.93, -1.40), (.93, -1.50), (.4, -1.53), (0, -1.53), 18)]
    R_ = np.concatenate(r); Lh = R_[::-1] * [-1, 1]; nk = bez((-.40, 1.36), (-.33, neck), (.33, neck), (.40, 1.36), 30)
    return np.concatenate([R_, Lh, nk])

def puffy(poly, T, y0, m, wr=1.0, step=.035):
    """Closed soft panel: thickness grows with the distance from the edge; folds are pressed into the front."""
    from mathutils.geometry import delaunay_2d_cdt
    A, B = poly, np.roll(poly, -1, 0); D = B - A; LL = (D ** 2).sum(1) + 1e-12
    gx, gz = np.meshgrid(np.arange(-1.7, 1.7, step), np.arange(-1.6, 1.45, step)); P_ = np.stack([gx.ravel(), gz.ravel()], 1); P_ += np.random.default_rng(1).uniform(-.006, .006, P_.shape)
    def dist(p):
        t = np.clip(((p[:, None] - A) * D).sum(2) / LL, 0, 1); q = A + D * t[..., None]; return np.sqrt(((p[:, None] - q) ** 2).sum(2)).min(1)
    x, z = P_[:, 0][:, None], P_[:, 1][:, None]; c = ((A[:, 1] > z) != (B[:, 1] > z)) & (x < (B[:, 0] - A[:, 0]) * (z - A[:, 1]) / (B[:, 1] - A[:, 1] + 1e-12) + A[:, 0])
    inside = c.sum(1) % 2 == 1; P_ = P_[inside]; P_ = P_[dist(P_) > step * .45]
    allp = np.concatenate([poly, P_]); n = len(poly)
    vs, _, fs, *_r = delaunay_2d_cdt([Vector(p) for p in allp], [], [list(range(n))], 1, 1e-5)
    V = np.array([[v.x, v.y] for v in vs]); d = np.clip(dist(V) / .30, 0, 1); h = T * np.sqrt(d * (2 - d))
    X, Z = V[:, 0], V[:, 1]; ax = np.abs(X)
    def fold(x0, z0, ang, w, ln, a): c_, s_ = np.cos(np.radians(ang)), np.sin(np.radians(ang)); u = (ax - x0) * c_ + (Z - z0) * s_; v = -(ax - x0) * s_ + (Z - z0) * c_; return a * np.exp(-(v / w) ** 2) * np.exp(-(u / ln) ** 2)
    hem = np.clip((-.35 - Z) / 1.1, 0, 1)
    w = -fold(.93, .85, 72, .030, .36, .085) - fold(.70, .42, 205, .035, .30, .030) - fold(.66, .20, 215, .035, .34, .024) + fold(.72, .32, 208, .035, .30, .018)
    w += hem * .030 * np.sin(X * 6.3 + 1.1 + .6 * Z) + .012 * np.sin(X * 3.1 - Z * 2.2 + .7) + .010 * np.sin(X * 9 + Z * 5) * hem
    w -= np.where(np.abs(Z + 1.40) < .02, .010, 0) * (ax < .92); w *= d * wr
    verts = [(X[i], y0 - h[i] - w[i], Z[i]) for i in range(len(V))] + [(X[i], y0 + h[i] * .55, Z[i]) for i in range(len(V))]; k = len(V)
    faces = [tuple(f) for f in fs] + [tuple(a + k for a in reversed(f)) for f in fs]
    me = bpy.data.meshes.new("tee"); me.from_pydata(verts, [], faces); me.update(); o = obj(me, "tee", m=m)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    mod(o, "SMOOTH", factor=.5, iterations=4); mod(o, "SUBSURF", levels=1, render_levels=1); return smooth(o)

def tee(c="#ECECF4", loc=(0, 0, 0), s=1.0, rot=0, parent=None, wr=1.7, step=.035):
    g = empty(loc, (0, 0, rot), s, parent, "teeG"); m = mat(c, rough=.75, sheen=.35, bump=.10, bump_scale=160)
    f = puffy(outline(1.02), .20, -.02, m, wr, step); f.parent = g
    b = puffy(outline(1.30), .10, .16, mat("#8D8AA8" if c == "#ECECF4" else c, rough=.9), 0, step * 1.4); b.parent = g; b.location = (0, .05, 0)
    nk = bez((-.40, 1.36), (-.33, 1.02), (.33, 1.02), (.40, 1.36), 30); rib = tube([(p[0], -.07 - .05 * (1 - abs(p[0]) / .4), p[1]) for p in nk[::3]] + [(.40, -.05, 1.36)], .050, m, g); rib.name = "rib"
    return g

def hanger(loc=(0, 0, 0), s=1.0, parent=None):
    g = empty(loc, (0, 0, 0), s, parent, "hanger"); w = mat("#B9793F", rough=.4, coat=.5)
    tube([(-1.0, .08, 1.10), (-.5, .08, 1.36), (0, .08, 1.52), (.5, .08, 1.36), (1.0, .08, 1.10)], .06, w, g)
    tube([(0, .08, 1.50), (0, .08, 1.72), (.10, .08, 1.84), (.02, .08, 1.97), (-.11, .08, 1.90)], .026, steel(), g); return g

if want("c02/room", "c02/shirt", "c02/hanger", "c02/tag"):
    f = studio(floor="#120742", wall="#1C0D5E", glow_e=900); f.location.z = -2.5
    rail = tube([(-9, .08, 1.94), (9, .08, 1.94)], .045, steel(), bezier=False)
    others = []
    for x, y, c in ((-2.35, 2.6, "#6D4AFD"), (-1.0, 3.4, "#D7266B"), (1.15, 3.2, "#FFB62E"), (2.45, 2.7, "#1FA6B9"), (3.9, 3.0, "#6D4AFD"), (-3.8, 3.2, "#2FD08A")):
        t = tee(c, (x, y, -.05), .98, 24 if x < 0 else -24, wr=1.2, step=.085); h = hanger((x, y, -.05), .98); others += [t, h]
    tube([(-9, 3.1, 1.88), (9, 3.1, 1.88)], .04, steel(), bezier=False)
    T_ = tee(); Hg = hanger()
    rig((0, 0, .1), .50, scale=1.6, key="#FFF1DC"); spot((0, -1.6, 6.5), (0, .2, -.3), 420, "#FFF0D8", 34, .8, .5)
    cam((0, -11, .55), (0, 0, .20), 50, dof=(0, -.1, 0), fstop=.30)
    print("tee px", px((0, 0, -1.53), (0, 0, 1.36), (-.9, 0, 0), (.9, 0, 0), (-1.6, 0, .5), (0, 0, 1.94)))
    shot("c02/room", hide_=[T_, Hg], plate=True)
    shot("c02/shirt", show=[T_], samples=48); shot("c02/hanger", show=[Hg], samples=32)
    tg = tag((.0, -.35, 1.02), (0, 0, 0), "₹999", .62, string=False, size=1.34); tube([(0, -.02, .02), (.16, .05, .38), (.30, .22, .62)], .02, mat("#EFE3CB", rough=.8), tg); shot("c02/tag", show=[tg], samples=40)

if want("c02/desk", "c02/owner", "c02/owner2"):
    f = studio(floor="#1B0C4F", wall="#1A0C56", glow_e=600); world("#12044B", .22)
    box((60, .2, .5), (0, 12.6, .1), m=mat("#2A1470"), bevel=0)
    desk = box((6.4, 2.3, .16), (0, .1, .92), m=mat("#6A3F24", rough=.35, coat=.5), bevel=.04)
    # shelves with parcels at the back
    for z in (1.9, 3.3, 4.7): box((9, .8, .1), (0, 4.2, z), m=mat("#3A2280", rough=.5), bevel=.02)
    rnd = random.Random(2)
    for z in (1.95, 3.35):
        x = -3.6
        while x < 3.6:
            s_ = rnd.uniform(.55, .95); parcel((x, 4.1, z), (0, 0, rnd.uniform(-10, 10)), s_, c=rnd.choice(["#C08B52", "#B07C48", "#CF9C63"])); x += s_ * 1.18
    # lamp
    lx = 1.72; cyl(.26, .06, (lx, .2, 1.03), m=clay("#FFC02E", .35)); tube([(lx, .2, 1.05), (lx + .28, .2, 1.75), (lx - .22, .15, 2.35)], .035, steel()); sh_ = lathe([(.10, .28), (.16, .22), (.36, -.12), (.37, -.14)], clay("#FFC02E", .35), (lx - .36, .08, 2.30), (0, 28, 0)); mod(sh_, "SOLIDIFY", thickness=.02)
    sphere(.12, (lx - .44, .06, 2.18), m=glow("#FFE3A0", 14)); point((lx - .56, -.10, 1.98), 60, "#FFC36B", .12)
    own = person((0, 1.55, .10), 0, "#6D4AFD", hair="side", expr="sad", lh=(-.46, -.95, 1.02), rh=(.46, -.95, 1.02), look=(0, -.012), head_rot=(9, 0, 0), scale=1.12)
    own2 = person((0, 1.55, .10), 0, "#6D4AFD", hair="side", expr="smile", lh=(-.46, -.95, 1.02), rh=(.46, -.95, 1.02), look=(0, -.012), head_rot=(4, 0, 0), scale=1.12)
    rig((0, .8, 1.7), .55, scale=1.6, key="#FFE0B0"); cam((0, -9.6, 3.5), (0, .4, 1.62), 50, dof=(0, .9, 1.8), fstop=.42)
    print("desk px", px((0, -.2, 1.0), (-1.4, -.4, 1.0), (1.4, -.4, 1.0), (0, 1.4, 2.6)))
    own_all = [own, own2]
    shot("c02/desk", hide_=own_all, plate=True)
    front = [desk]
    for g, n in ((own, "owner"), (own2, "owner2")): shot("c02/" + n, show=[g], samples=32, cut=[desk])

if want("c02/friend"):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5)
    p = person((0, 0, 0), -8, "#FF7AA8", "#231A4F", hair="bun", expr="shock", rh=(.38, -.62, 1.55), lh=(-.40, -.10, .84), look=(.018, .0)); tag((.46, -.72, 1.86), (0, 0, -8), "₹999", .42, string=False, size=1.34)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c02/friend")

for nm, bx in (("cust", True), ("cust2", False)):
  if want("c02/" + nm):
    reset(640, 960, 44); rig((0, 0, 1.3), 1.25, scale=1.5, key_side=1)
    person((0, 0, 0), 26, "#5CC8FF", "#231A4F", hair="curly", expr="flat", lh=(-.30, -.78, 1.22), rh=(.30, -.78, 1.22), look=(.012, 0)); g = empty((0, 0, 0), (0, 0, 26)); bx and parcel((0, -.92, 1.02), (0, 0, 0), .66, g, tape="#FF4D5E", label=False)
    cam((0, -11, 1.7), (0, -.1, 1.27), 105); shot("c02/" + nm)
