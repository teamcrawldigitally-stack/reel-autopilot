"""Small Blender (bpy) toolkit for the D2C "Brand ka Raaz" reels: clay-like 3D props lit for a dark violet night.
Runs head-less with Cycles on the CPU:  /tmp/b3d/venv/bin/python -I props_c01.py [name ...]
Every picture is saved as a transparent PNG (or a full plate) in d2c/public/cine/.
"""
import math, os, random, sys, time
import bpy
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("CINE_OUT", os.path.join(os.path.dirname(HERE), "public", "cine"))
FONT_TTF = "/tmp/b3d/AntonRupee.ttf"
os.makedirs(OUT, exist_ok=True)

# ---------- colours (sRGB hex → linear) ----------
def lin(h, a=1.0):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*c, a)

P = dict(night="#0B0630", navy="#12044B", violet="#3618B4", purple="#6D4AFD", lav="#DFC8FD", gold="#FFC24B", amber="#FF9F2E",
         red="#FF4D5E", crimson="#D7263D", green="#2FD08A", cream="#FFF1D6", white="#FFFFFF", skin="#C98A5E", skin2="#A86B43", hair="#1B1020",
         wood="#8A5A34", steel="#B9BED0", kraft="#C79A63", teal="#1FB6C9", pink="#FF7AA8", black="#0A0814")

# ---------- scene ----------
def reset(w=1080, h=1920, samples=64, transparent=True, exposure=0.0, bounces=6):
    global _font
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _m.clear(); _font = None
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    c = s.cycles
    c.device = "CPU"
    c.samples = samples
    c.use_adaptive_sampling = True
    c.adaptive_threshold = 0.03
    c.use_denoising = True
    try: c.denoiser = "OPENIMAGEDENOISE"
    except Exception: pass
    c.max_bounces = bounces; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 8; c.transparent_max_bounces = 8
    c.caustics_reflective = False; c.caustics_refractive = False
    c.sample_clamp_indirect = 6
    s.render.film_transparent = transparent
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = 100
    if os.environ.get("PREVIEW"): s.render.resolution_percentage = 40; c.samples = 10   # quick look: CINE_OUT=/tmp/x PREVIEW=1 python c11.py …
    s.render.image_settings.file_format = "PNG"
    s.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    s.render.image_settings.compression = 30
    s.view_settings.view_transform = "Standard"      # keeps the brand gold and violet bright
    s.view_settings.exposure = exposure - 0.25
    s.render.use_persistent_data = True
    w_ = bpy.data.worlds.new("W"); s.world = w_
    bg = world_bg()
    bg.inputs[0].default_value = lin(P["navy"]); bg.inputs[1].default_value = 0.35
    return s

def world_bg():
    w = bpy.context.scene.world
    try: w.use_nodes = True
    except Exception: pass
    nt = w.node_tree
    n = next((x for x in nt.nodes if x.type == "BACKGROUND"), None)
    if n is None:
        n = nt.nodes.new("ShaderNodeBackground"); o = nt.nodes.new("ShaderNodeOutputWorld"); nt.links.new(n.outputs[0], o.inputs[0])
    return n

def world(color="#12044B", strength=0.35):
    bg = world_bg(); bg.inputs[0].default_value = lin(color); bg.inputs[1].default_value = strength

# ---------- materials ----------
_m = {}
def mat(color="#FFFFFF", rough=0.45, metal=0.0, coat=0.0, sss=0.0, emit=0.0, trans=0.0, ior=1.45, alpha=1.0, bump=0.0, bump_scale=40.0, sheen=0.0, name=None):
    key = (color, rough, metal, coat, sss, emit, trans, ior, alpha, bump, bump_scale, sheen)
    if key in _m and _m[key].name in bpy.data.materials: return _m[key]
    m = bpy.data.materials.new(name or "m")
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree
    b = next((x for x in nt.nodes if x.type == "BSDF_PRINCIPLED"), None)
    if b is None:
        b = nt.nodes.new("ShaderNodeBsdfPrincipled"); o = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(b.outputs[0], o.inputs[0])
    I = b.inputs
    col = lin(color) if isinstance(color, str) else color
    I["Base Color"].default_value = col
    I["Roughness"].default_value = rough
    I["Metallic"].default_value = metal
    I["IOR"].default_value = ior
    I["Alpha"].default_value = alpha
    if coat: I["Coat Weight"].default_value = coat; I["Coat Roughness"].default_value = 0.12
    if sss:
        I["Subsurface Weight"].default_value = sss
        I["Subsurface Radius"].default_value = (0.5, 0.25, 0.15); I["Subsurface Scale"].default_value = 0.12
    if trans: I["Transmission Weight"].default_value = trans
    if sheen: I["Sheen Weight"].default_value = sheen
    if emit: I["Emission Color"].default_value = col; I["Emission Strength"].default_value = emit
    if bump:
        tex = nt.nodes.new("ShaderNodeTexNoise"); tex.inputs["Scale"].default_value = bump_scale
        bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = 0.02
        nt.links.new(tex.outputs[0], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], I["Normal"])
    _m[key] = m
    return m

def grad(stops, z0, z1, rough=.3, coat=.4, emit=0.0):
    """Colour that changes with height: stops = [(0…1, "#hex"), …] between world heights z0 and z1."""
    m = bpy.data.materials.new("grad"); 
    try: m.use_nodes = True
    except Exception: pass
    nt = m.node_tree; b = next(x for x in nt.nodes if x.type == "BSDF_PRINCIPLED"); b.inputs["Roughness"].default_value = rough; b.inputs["Coat Weight"].default_value = coat
    ge = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); mr = nt.nodes.new("ShaderNodeMapRange"); cr = nt.nodes.new("ShaderNodeValToRGB")
    mr.inputs["From Min"].default_value = z0; mr.inputs["From Max"].default_value = z1
    el = cr.color_ramp.elements; el[0].position = stops[0][0]; el[0].color = lin(stops[0][1]); el[1].position = stops[-1][0]; el[1].color = lin(stops[-1][1])
    for p_, c_ in stops[1:-1]: e = el.new(p_); e.color = lin(c_)
    nt.links.new(ge.outputs["Position"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], mr.inputs["Value"]); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], b.inputs["Base Color"])
    if emit: nt.links.new(cr.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = emit
    return m

def gold(rough=0.26): return mat("#FFC02E", rough=rough, metal=0.42, coat=0.7, name="gold")
def steel(rough=0.28): return mat("#C9CEDD", rough=rough, metal=1.0, name="steel")
def clay(c, rough=0.5): return mat(c, rough=rough, coat=0.15)
def glass(c="#FFFFFF", rough=0.02): return mat(c, rough=rough, trans=1.0, ior=1.45)
def glow(c, e=6.0): return mat(c, rough=0.5, emit=e)

# ---------- meshes ----------
def link(o):
    bpy.context.scene.collection.objects.link(o); return o

def obj(mesh, name="o", loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), m=None, parent=None):
    o = bpy.data.objects.new(name, mesh); link(o)
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = scale if hasattr(scale, "__len__") else (scale,) * 3
    if m is not None: setmat(o, m)
    if parent is not None: o.parent = parent
    return o

def setmat(o, m):
    ms = m if isinstance(m, (list, tuple)) else [m]
    o.data.materials.clear()
    for x in ms: o.data.materials.append(x)
    return o

def smooth(o, on=True):
    for p in o.data.polygons: p.use_smooth = on
    return o

def mod(o, kind, **kw):
    x = o.modifiers.new(kind.lower(), kind)
    for k, v in kw.items(): setattr(x, k, v)
    return x

def empty(loc=(0, 0, 0), rot=(0, 0, 0), scale=1, parent=None, name="grp"):
    o = bpy.data.objects.new(name, None); link(o)
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = scale if hasattr(scale, "__len__") else (scale,) * 3
    if parent is not None: o.parent = parent
    return o

def _bm(fn):
    import bmesh
    bm = bmesh.new(); fn(bmesh, bm)
    me = bpy.data.meshes.new("me"); bm.to_mesh(me); bm.free(); return me

def box(size=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0), m=None, bevel=0.04, seg=4, parent=None, name="box"):
    me = _bm(lambda b, bm: b.ops.create_cube(bm, size=1.0))
    for v in me.vertices: v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
    o = obj(me, name, loc, rot, 1, m, parent)
    if bevel: mod(o, "BEVEL", width=bevel, segments=seg, limit_method="ANGLE")
    return smooth(o)

def sphere(r=1, loc=(0, 0, 0), scale=(1, 1, 1), m=None, parent=None, seg=48, name="sph", rot=(0, 0, 0)):
    me = _bm(lambda b, bm: b.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r))
    return smooth(obj(me, name, loc, rot, scale, m, parent))

def ico(r=1, sub=2, loc=(0, 0, 0), m=None, parent=None, scale=(1, 1, 1), rot=(0, 0, 0), flat=False):
    me = _bm(lambda b, bm: b.ops.create_icosphere(bm, subdivisions=sub, radius=r))
    o = obj(me, "ico", loc, rot, scale, m, parent)
    return o if flat else smooth(o)

def cyl(r=1, h=1, loc=(0, 0, 0), rot=(0, 0, 0), m=None, bevel=0.03, seg=64, r2=None, parent=None, name="cyl", cap=True):
    me = _bm(lambda b, bm: b.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h))
    o = obj(me, name, loc, rot, 1, m, parent)
    if bevel: mod(o, "BEVEL", width=bevel, segments=4, limit_method="ANGLE", angle_limit=math.radians(40))
    return smooth(o)

def lathe(profile, m=None, loc=(0, 0, 0), rot=(0, 0, 0), seg=72, parent=None, scale=1, sub=0, name="lathe"):
    """profile = [(radius, z), …] from bottom to top."""
    verts, faces = [], []
    n = len(profile)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, z in profile: verts.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(seg):
        j = (i + 1) % seg
        for k in range(n - 1): faces.append((i * n + k, j * n + k, j * n + k + 1, i * n + k + 1))
    me = bpy.data.meshes.new("lathe"); me.from_pydata(verts, [], faces); me.update()
    o = obj(me, name, loc, rot, scale, m, parent)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    if sub: mod(o, "SUBSURF", levels=sub, render_levels=sub)
    return smooth(o)

def torus(R=1, r=0.2, loc=(0, 0, 0), rot=(0, 0, 0), m=None, parent=None, seg=64, scale=1):
    vs, fs = [], []; k = 20
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j in range(k):
            b = 2 * math.pi * j / k
            vs.append(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)))
    for i in range(seg):
        for j in range(k):
            fs.append((i * k + j, ((i + 1) % seg) * k + j, ((i + 1) % seg) * k + (j + 1) % k, i * k + (j + 1) % k))
    me = bpy.data.meshes.new("tor"); me.from_pydata(vs, [], fs); me.update()
    return smooth(obj(me, "tor", loc, rot, scale, m, parent))

def tube(pts, r=0.05, m=None, parent=None, bezier=True, loc=(0, 0, 0), cyclic=False, caps=True, rot=(0, 0, 0), scale=1):
    cu = bpy.data.curves.new("tube", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = 6; cu.resolution_u = 16
    cu.use_fill_caps = caps
    if bezier:
        sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
        for bp, p in zip(sp.bezier_points, pts):
            bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
    else:
        sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
        for bp, p in zip(sp.points, pts): bp.co = (*p, 1)
    sp.use_cyclic_u = cyclic
    o = bpy.data.objects.new("tube", cu); link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = (scale,) * 3 if not hasattr(scale, "__len__") else scale
    if m: cu.materials.append(m)
    if parent: o.parent = parent
    return o

def capsule(a, b, r, m=None, parent=None, r2=None):
    """Rounded limb from point a to b."""
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; r2 = r if r2 is None else r2
    prof = []
    for i in range(9): t = -math.pi / 2 + i * math.pi / 16; prof.append((max(1e-4, r * math.cos(t)), r * math.sin(t)))
    for i in range(9): t = i * math.pi / 16; prof.append((max(1e-4, r2 * math.cos(t)), L + r2 * math.sin(t)))
    o = lathe(prof, m, seg=32, parent=None)
    o.matrix_world = Matrix.Translation(a) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()
    if parent is not None:
        mw = o.matrix_world.copy(); o.parent = parent; o.matrix_parent_inverse = Matrix.Identity(4); o.matrix_basis = mw
    return o

def shape(points, depth=0.1, bevel=0.02, m=None, loc=(0, 0, 0), rot=(90, 0, 0), parent=None, holes=(), scale=1, res=12):
    """Flat outline (list of (x,y) or bezier dicts) extruded into a plate. rot 90 → faces the camera (-Y)."""
    cu = bpy.data.curves.new("shape", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"; cu.extrude = depth / 2; cu.bevel_depth = bevel; cu.bevel_resolution = 4; cu.resolution_u = res
    for pts in (points, *holes):
        curved = isinstance(pts[0], dict) or len(pts[0]) == 6
        if curved:
            sp = cu.splines.new("BEZIER"); sp.bezier_points.add(len(pts) - 1)
            for bp, p in zip(sp.bezier_points, pts):
                x, y, lx, ly, rx, ry = p; bp.co = (x, y, 0); bp.handle_left = (lx, ly, 0); bp.handle_right = (rx, ry, 0)
        else:
            sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
            for bp, p in zip(sp.points, pts): bp.co = (p[0], p[1], 0, 1)
        sp.use_cyclic_u = True
    o = bpy.data.objects.new("shape", cu); link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.scale = (scale,) * 3
    if m: cu.materials.append(m)
    if parent: o.parent = parent
    return o

_font = None
def text(t, size=1, depth=0.08, bevel=0.012, m=None, loc=(0, 0, 0), rot=(90, 0, 0), parent=None, align="CENTER", spacing=1.0):
    global _font
    if _font is None or _font.name not in bpy.data.fonts: _font = bpy.data.fonts.load(FONT_TTF)
    cu = bpy.data.curves.new("txt", "FONT"); cu.body = t; cu.font = _font; cu.size = size; cu.extrude = depth / 2; cu.bevel_depth = bevel; cu.bevel_resolution = 3
    cu.align_x = align; cu.align_y = "CENTER"; cu.space_character = spacing; cu.resolution_u = 6
    o = bpy.data.objects.new("txt", cu); link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    if m: cu.materials.append(m)
    if parent: o.parent = parent
    return o

def rrect(w, h, r, n=8):
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts

# ---------- lights + camera ----------
def area(loc, target=(0, 0, 0), power=300, color="#FFFFFF", size=2.0, size_y=None, name="area", spread=None):
    l = bpy.data.lights.new(name, "AREA"); l.energy = power; l.color = lin(color)[:3]; l.size = size
    if size_y: l.shape = "RECTANGLE"; l.size_y = size_y
    if spread is not None: l.spread = math.radians(spread)
    o = bpy.data.objects.new(name, l); link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o

def spot(loc, target, power=1000, color="#FFFFFF", angle=40, blend=0.6, radius=0.3):
    l = bpy.data.lights.new("spot", "SPOT"); l.energy = power; l.color = lin(color)[:3]; l.spot_size = math.radians(angle); l.spot_blend = blend; l.shadow_soft_size = radius
    o = bpy.data.objects.new("spot", l); link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o

def point(loc, power=50, color="#FFC24B", radius=0.1):
    l = bpy.data.lights.new("pt", "POINT"); l.energy = power; l.color = lin(color)[:3]; l.shadow_soft_size = radius
    o = bpy.data.objects.new("pt", l); link(o); o.location = loc; return o

def rig(target=(0, 0, 1), k=1.0, key="#FFE2B8", rim="#7A4DFF", rim2="#3FA9FF", fill="#D9CCFF", key_side=-1, scale=1.0):
    """Night-product rig: warm soft key, strong violet rim behind, blue rim on the other side, weak violet fill."""
    t = Vector(target); s = scale
    area(t + Vector((key_side * 3.0, -3.6, 3.4)) * s, t, 520 * k * s * s, key, 2.4 * s)
    area(t + Vector((-key_side * 3.4, 2.6, 2.2)) * s, t, 900 * k * s * s, rim, 1.6 * s, 3.0 * s)
    area(t + Vector((key_side * 3.2, 3.0, 1.4)) * s, t, 480 * k * s * s, rim2, 1.2 * s, 3.0 * s)
    area(t + Vector((0.6, -5.0, 0.8)) * s, t, 210 * k * s * s, fill, 4.5 * s)

def cam(loc=(0, -8, 2), target=(0, 0, 1), lens=60, dof=None, fstop=2.8, shift=(0, 0), ortho=None):
    c = bpy.data.cameras.new("cam"); c.lens = lens; c.sensor_width = 36; c.sensor_fit = "AUTO"
    c.shift_x, c.shift_y = shift
    if ortho: c.type = "ORTHO"; c.ortho_scale = ortho
    o = bpy.data.objects.new("cam", c); link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    if dof is not None:
        c.dof.use_dof = True; c.dof.focus_distance = dof if not hasattr(dof, "__len__") else (Vector(dof) - Vector(loc)).length; c.dof.aperture_fstop = fstop
    bpy.context.scene.camera = o
    return o

def render(name, w=None, h=None, samples=None):
    s = bpy.context.scene
    if w: s.render.resolution_x = w
    if h: s.render.resolution_y = h
    if samples: s.cycles.samples = samples
    f = os.path.join(OUT, name + ".png")
    s.render.filepath = f
    t = time.time(); bpy.ops.render.render(write_still=True)
    print(f"[3d] {name} {s.render.resolution_x}x{s.render.resolution_y} {time.time() - t:.1f}s", flush=True)
    return f

LAYERS = os.path.join(OUT, "layers.json")
def _finish(png, name, crop, q=92, soft=False):
    """PNG → WebP, cropped to what is visible; the crop box goes to layers.json so Remotion can put it back in place."""
    import json, fcntl
    from PIL import Image
    im = Image.open(png); W, H = im.size
    box_ = [0, 0, W, H]
    if crop:
        bb = im.getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox() or (0, 0, W, H)
        box_ = [max(0, bb[0] - 2), max(0, bb[1] - 2), min(W, bb[2] + 2), min(H, bb[3] + 2)]
        im = im.crop(box_)
        if soft: from feather import feather; im = feather(im)
    dst = os.path.join(OUT, name + ".webp"); os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=q, method=4)
    if png != dst: os.remove(png)
    with open(LAYERS + ".lock", "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        d = json.load(open(LAYERS)) if os.path.exists(LAYERS) else {}
        d[name] = dict(x=box_[0], y=box_[1], w=box_[2] - box_[0], h=box_[3] - box_[1], W=W, H=H)
        json.dump(dict(sorted(d.items())), open(LAYERS, "w"), indent=0)

def _border(names, shadow):
    """Only the part of the frame that holds the visible things is rendered (3-6x faster)."""
    from bpy_extras.object_utils import world_to_camera_view as w2c
    s = bpy.context.scene; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); xs, ys = [], []
    for n in names:
        o = bpy.data.objects[n]
        if o.type in ("EMPTY", "LIGHT", "CAMERA"): continue
        e = o.evaluated_get(dg)
        for c in e.bound_box: v = w2c(s, s.camera, e.matrix_world @ Vector(c)); xs.append(v.x); ys.append(v.y)
    if not xs: return
    m, w = .03, (max(xs) - min(xs)) * (.28 if shadow else 0)
    r = s.render; r.use_border = True; r.use_crop_to_border = False
    r.border_min_x = max(0, min(xs) - m - w); r.border_max_x = min(1, max(xs) + m + w)
    r.border_min_y = max(0, min(ys) - m - (.05 if shadow else 0)); r.border_max_y = min(1, max(ys) + m)

def shot(name, show=None, hide_=None, w=None, h=None, samples=None, plate=False, catcher=None, cut=None):
    """Render one layer. show = only these objects (with children) are visible; plate = opaque full frame;
    catcher = floor objects that only keep the shadow; cut = things in front that hide a part of the layer (a desk, a counter)."""
    if os.environ.get("NORENDER"): return
    s = bpy.context.scene
    sel = [x for x in sys.argv[1:] if not x.startswith("-")]
    if sel and not any(name == x or name.startswith(x.rstrip("*")) and x.endswith("*") for x in sel): return
    if w: s.render.resolution_x = w
    if h: s.render.resolution_y = h
    if samples and not os.environ.get("PREVIEW"): s.cycles.samples = samples
    s.render.film_transparent = not plate
    s.render.image_settings.color_mode = "RGB" if plate else "RGBA"
    allo = [o for o in bpy.data.objects if o.type not in ("LIGHT", "CAMERA")]
    keep = None
    if show is not None:
        keep = set()
        for o in show: keep.add(o.name); keep.update(c.name for c in o.children_recursive)
        for c in (catcher or []): keep.add(c.name)
        for c in (cut or []): keep.add(c.name); keep.update(x.name for x in c.children_recursive)
    gone = set()
    for o in (hide_ or []): gone.add(o.name); gone.update(c.name for c in o.children_recursive)
    prev = {o.name: o.hide_render for o in allo}
    for o in allo: o.hide_render = prev[o.name] or (keep is not None and o.name not in keep) or o.name in gone
    for c in (catcher or []): c.is_shadow_catcher = True
    cuts = [x for c in (cut or []) for x in (c, *c.children_recursive)]
    for c in cuts: c.is_holdout = True
    s.render.use_border = False
    if not plate:
        cn = {c.name for c in (catcher or [])} | {c.name for c in cuts}
        _border([o.name for o in allo if not o.hide_render and o.name not in cn], bool(catcher))
    tmp = os.path.join(OUT, "_" + name.replace("/", "_") + ".png")
    s.render.filepath = tmp; t = time.time(); bpy.ops.render.render(write_still=True)
    for c in (catcher or []): c.is_shadow_catcher = False
    for c in cuts: c.is_holdout = False
    for o in allo: o.hide_render = prev[o.name]
    _finish(tmp, name, not plate, soft=bool(catcher))
    print(f"[3d] {name} {s.render.resolution_x}x{s.render.resolution_y} {time.time() - t:.1f}s", flush=True)

def px(*pts):
    """Where world points land in the picture (pixels)."""
    from bpy_extras.object_utils import world_to_camera_view as w2c
    s = bpy.context.scene; bpy.context.view_layer.update(); out = []
    for p_ in pts:
        v = w2c(s, s.camera, Vector(p_)); out.append((round(v.x * s.render.resolution_x), round((1 - v.y) * s.render.resolution_y)))
    return out

def studio(floor="#140A45", wall="#1A0C58", w=1080, h=1920, samples=36, rough=.34, glow_c="#5A35E8", glow_e=900, wl="#12044B", ws=.30, ring=None):
    """Dark violet studio: glossy floor, curved wall with a soft pool of light. Returns the floor."""
    reset(w, h, samples); world(wl, ws)
    f = box((60, 40, .2), (0, 8, -.1), m=mat(floor, rough=rough), bevel=0, name="floor")
    box((60, .3, 40), (0, 13, 12), m=mat(wall, rough=.85), bevel=0, name="wall")
    if glow_e: spot((0, 4, 9), (0, 13, 3.2), glow_e * 8, glow_c, 70, 1.0, 2.0)
    return f

def hide(o, on=True):
    for x in [o, *o.children_recursive]: x.hide_render = on

def only(names=None):
    """Which pictures to render: args on the command line, or all."""
    a = [x for x in sys.argv[1:] if not x.startswith("-")]
    return (lambda n: not a or n in a)
