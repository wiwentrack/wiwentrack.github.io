"""Пять экспонатов показа. Каждый стоит на z = 0, помещается в круг радиусом 1 и смотрит на зрителя (в сторону −y).
python exhibits.py glb ПАПКА            → пять .glb без картинок (картинки по имени материала вешает js/stage.js)
python exhibits.py look ПАПКА имя,имя % лучей → пробный кадр в комнате"""
import sys; sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from common import *
import numpy as np
SH = json.load(open(os.path.join(HERE, "shapes.json")))
PI = math.pi; D_Z = CAMS["disc"]["z"]

def tex(name, file, metal=0, rough=.4, coat=0, emit=0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = mat(name, "#808080", metal, rough, coat); p = os.path.join(HERE, "tex", file)
    if os.path.exists(p):
        nt = m.node_tree; b = nt.nodes["Principled BSDF"]; t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(p, check_existing=True)
        if emit: b.inputs["Base Color"].default_value = (0, 0, 0, 1); nt.links.new(t.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = emit
        else: nt.links.new(t.outputs[0], b.inputs["Base Color"])
    return m
M = dict(
    inkplate=lambda: mat("inkplate", "#070708", 0, .38, .25, .2), chrome=lambda: mat("chrome", "#e3e5ea", 1, .14), red=lambda: mat("red", "#c20a10", 0, .22, 1, .04), redmetal=lambda: mat("redmetal", "#d40d12", .75, .2, 1, .04),
    black=lambda: mat("black", "#0a0a0b", 0, .2, 1, .05), matte=lambda: mat("matte", "#141416", 0, .55), steel=lambda: mat("steel", "#b9bcc1", 1, .26), white=lambda: mat("white", "#ececec", 0, .35, .6, .1),
    rubber=lambda: mat("rubber", "#c4120d", 0, .5), coatblack=lambda: mat("coatblack", "#0f0f11", 0, .42), visor=lambda: mat("visor", "#5a0406", .9, .06, 1, .02), glass=lambda: mat("glass", "#050506", 0, .06, 1, .02))
def root(name): o = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(o); return o
def apply(o):
    """кривые и модификаторы → обычная сетка"""
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n = bpy.data.objects.new(o.name, me); bpy.context.collection.objects.link(n)
    n.matrix_local = o.matrix_local.copy(); n.parent = o.parent; bpy.data.objects.remove(o); return n
def tube(name, pts, r, m, parent=None, res=5, cyc=False):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; cu.materials.append(m)
    sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1); sp.use_cyclic_u = cyc
    for p, c in zip(sp.points, pts): p.co = (*c, 1)
    sp.use_smooth = True; o = bpy.data.objects.new(name, cu); bpy.context.collection.objects.link(o); o.parent = parent; return apply(o)
def rod(name, a, b, r, m, parent=None, seg=32):
    a, b = Vector(a), Vector(b); L = (b - a).length; e = min(r * .25, .008); o = lathe(name, [(0, 0), (r - e, 0), (r, e), (r, L - e), (r - e, L), (0, L)], m, seg, parent); o.location = a; o.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler(); return o

def slab(name, polys, m, y, depth, bev, K, cx, cy, parent, res=2):
    """плоские контуры (x вправо, y вниз, пиксели) → пластина с фасками, лицом к −y"""
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"; cu.extrude = max(depth / 2 - bev, .0005); cu.bevel_depth = bev; cu.bevel_resolution = res; cu.offset = -bev * .55; cu.materials.append(m)
    for p in polys:
        sp = cu.splines.new("POLY"); sp.points.add(len(p) - 1); sp.use_cyclic_u = True
        for q, (x, yy) in zip(sp.points, p): q.co = ((x - cx) * K, (cy - yy) * K, 0, 1)
    o = bpy.data.objects.new(name, cu); bpy.context.collection.objects.link(o); o.parent = parent; o.rotation_euler = (PI / 2, 0, 0); o.location = (0, y - depth / 2, 0); return apply(o)
def emblem(parent, width, z, y=0, thick=1.0):
    """логотип в объёме; y — плоскость, на которой он лежит, рельеф растёт к зрителю"""
    K = width / 1173; a = (586, 652); t = thick * width / 2; g = root("emblem"); g.parent = parent; g.location = (0, y, z); s = lambda n, k, m, y0, d, b: slab(n, SH[k], M[m](), -y0 * t, d * t, b * t, K, *a, g)
    s("back", "back", "red", 0, .075, .012); s("base", "black", "inkplate", .07, .06, .012); s("arc", "arc", "redmetal", .125, .05, .012)
    s("dash", "dash", "chrome", .125, .035, .008); s("word", "word", "chrome", .125, .065, .010); s("w", "w", "chrome", .125, .105, .016); s("wred", "wred", "redmetal", .125, .105, .016); return g

def logo():
    r = root("logo"); g = emblem(r, 2.0, .2, .06); g.rotation_euler = (math.radians(-6), 0, 0)
    o = slab("inlay", SH["w"] + SH["wred"], M["chrome"](), .04, .02, .005, .78 / 700, 640, 262, g); o.rotation_euler = (PI / 2, 0, PI); o.location = (0, .012, .56)
    box("bar", (.92, .26, .05), (0, .02, .025), M["black"](), .014, 3, parent=r)
    for x in (-.3, .3): rod("leg", (x, .035, .05), (x, .035, .36), .017, M["steel"](), r)
    return r

def rrect(w, h, rad, n=8):
    p = []
    for cx, cy, a in ((w / 2 - rad, h / 2 - rad, 0), (-w / 2 + rad, h / 2 - rad, 90), (-w / 2 + rad, -h / 2 + rad, 180), (w / 2 - rad, -h / 2 + rad, 270)): p += arc(cx, cy, rad, a, a + 90, n)
    return p
def plate(name, w, h, rad, d, m, parent, bev=.006, n=8):
    """пластина со скруглёнными углами, лицом к −y, центр в нуле"""
    return slab(name, [[(x, -y) for x, y in rrect(w, h, rad, n)]], m, d / 2, d, bev, 1, 0, 0, parent)
def face(name, w, h, rad, y, m, parent, n=8):
    """плоская картинка с развёрткой 0…1"""
    me = bpy.data.meshes.new(name); bm = bmesh.new(); uv = bm.loops.layers.uv.new("uv"); f = bm.faces.new([bm.verts.new((x, y, z)) for x, z in rrect(w, h, rad, n)]); f.normal_update()
    if f.normal.y > 0: f.normal_flip()
    for l in f.loops: l[uv].uv = (l.vert.co.x / w + .5, l.vert.co.z / h + .5)
    bm.to_mesh(me); bm.free(); return link(name, me, [m], parent)

def site():
    r = root("site"); g = root("screenbox"); g.parent = r; g.location = (0, .1, .86); g.rotation_euler = (math.radians(-4), 0, 0)
    w, h = 1.72, 1.0
    plate("shell", w, h, .045, .05, M["matte"](), g, .012); plate("bezel", w - .012, h - .012, .04, .012, M["glass"](), g, .003).location.y -= .029
    face("screen", w - .05, h - .05, .026, -.0365, tex("screen", "screen.png", 0, .3, 0, 1.0), g)
    o = plate("hump", .62, .42, .06, .07, M["matte"](), g, .02); o.location.y += .05
    emb = slab("inlay", SH["w"] + SH["wred"], M["redmetal"](), .092, .012, .003, .42 / 700, 640, 262, g); emb.rotation_euler = (PI / 2, 0, PI); emb.location.y = .092
    # нога и подставка
    tube("neck", [(0, .19, .74), (0, .25, .6), (0, .27, .4), (0, .24, .2), (0, .19, .05)], .03, M["steel"](), r)
    lathe("foot", [(0, 0), (.33, 0), (.336, .006), (.336, .022), (.33, .028), (0, .034)], M["black"](), 96, r).location = (0, .19, 0)
    # телефон
    p = root("phone"); p.parent = r; p.location = (.6, -.52, .37); p.rotation_euler = (math.radians(-9), 0, math.radians(16))
    plate("pbody", .345, .72, .055, .036, M["steel"](), p, .012, 10); plate("pglass", .335, .71, .05, .008, M["glass"](), p, .002, 10).location.y -= .019
    face("phone_screen", .316, .69, .042, -.0245, tex("phone", "phone.png", 0, .3, 0, 1.0), p, 10)
    rod("prop", (.6, -.5, .3), (.66, -.3, .008), .009, M["steel"](), r, 16)
    return r

def ridged(name, prof, m, parent, ridges, amp, z0, z1, per=8):
    N = ridges * per; me = bpy.data.meshes.new(name); bm = bmesh.new(); rows = []
    for R, z in prof:
        k = max(0, min(1, (z - z0) / .05)) * max(0, min(1, (z1 - z) / .05)); k = k * k * (3 - 2 * k)
        rows.append([bm.verts.new(((R - amp * (1 - ((math.cos(2 * PI * i / per) + 1) / 2) ** .6) * k) * math.cos(2 * PI * i / N), (R - amp * (1 - ((math.cos(2 * PI * i / per) + 1) / 2) ** .6) * k) * math.sin(2 * PI * i / N), z)) for i in range(N)])
    for a, b in zip(rows, rows[1:]):
        for i in range(N): bm.faces.new((a[i], a[(i + 1) % N], b[(i + 1) % N], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return link(name, me, [m], parent, True)
def flask(parent):
    """термос из примера карточек"""
    g = root("flask"); g.parent = parent; R = .385
    lathe("boot", [(0, 0)] + arc(R - .035, .045, .05, -90, 0, 4) + arc(R + .003, .26, .012, 0, 90, 3), M["rubber"](), 72, g)
    lathe("body", [(R, .2), (R, 1.72)] + arc(R - .16, 1.72, .16, 0, 62, 7) + [(.262, 1.93), (.258, 1.99)], M["coatblack"](), 72, g)
    lathe("ring", [(.258, 1.975), (.272, 1.985), (.272, 2.055), (.258, 2.065)], M["steel"](), 72, g)
    ridged("cap", [(.262, 2.06)] + arc(.272, 2.085, .022, -90, 0, 2) + [(.294, z) for z in (2.10, 2.12, 2.135, 2.15, 2.17, 2.45, 2.465, 2.485, 2.5, 2.51)] + arc(.264, 2.52, .03, 0, 90, 4) + [(.2, 2.55)], M["black"](), g, 30, .022, 2.12, 2.50)
    lathe("lid", [(.2, 2.549), (.2, 2.556), (.196, 2.56), (0, 2.56)], M["steel"](), 48, g)
    pts = [(-.31 * math.cos(a) if abs(math.cos(a)) < .92 else -.31 * math.cos(a), 0, 2.32 + .54 * math.sin(a) ** .8) for a in np.linspace(0, PI, 40)]
    tube("strap", pts, .034, M["rubber"](), g, 4).scale = (1, 1.6, 1)
    for s in (-1, 1): rod("pin", (s * .285, 0, 2.32), (s * .355, 0, 2.32), .05, M["steel"](), g, 24)
    # гравировка — логотип по дуге корпуса
    w = .6; h = w * 652 / 1173; n = 28; me = bpy.data.meshes.new("engraving"); bm = bmesh.new(); uv = bm.loops.layers.uv.new("uv"); q = [[bm.verts.new(((R + .0015) * math.cos(-PI / 2 + (i / n - .5) * w / R), (R + .0015) * math.sin(-PI / 2 + (i / n - .5) * w / R), 1.02 + (j - .5) * h)) for i in range(n + 1)] for j in range(2)]
    for i in range(n):
        f = bm.faces.new((q[0][i], q[0][i + 1], q[1][i + 1], q[1][i])); f.smooth = True
        for l, (a, b) in zip(f.loops, ((i, 0), (i + 1, 0), (i + 1, 1), (i, 1))): l[uv].uv = (a / n, b)
    bm.to_mesh(me); bm.free(); m = mat("engraving", "#d9dbe0", 1, .3); p = os.path.join(HERE, "tex", "engrave.png")
    if os.path.exists(p) and len(m.node_tree.nodes) == 2: t = m.node_tree.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(p); t.image.colorspace_settings.name = "Non-Color"; m.node_tree.links.new(t.outputs[0], m.node_tree.nodes["Principled BSDF"].inputs["Alpha"])
    link("engraving", me, [m], g); return g
def cards():
    r = root("cards"); w, h = .78, 1.04
    for i, (x, y, z, a, t) in enumerate(((-.60, .06, .60, 20, -3), (.62, .14, .62, -22, 3), (-.02, .44, .98, 0, 0))):
        c = root(f"card{i + 1}"); c.parent = r; c.location = (x, y, z); c.rotation_euler = (math.radians(-5), math.radians(t), math.radians(a))
        plate("cardbody", w, h, .05, .032, M["red"](), c, .007); face("cardface", w - .012, h - .012, .045, -.0168, tex(f"cardpic{i + 1}", f"work-card-{(3, 2, 1)[i]}.webp", 0, .3, 1), c)
        rod("cardleg", (x, y + .02, z - h * .45), (x, y + .02, .02), .012, M["steel"](), r, 16); lathe("cardfoot", [(0, 0), (.11, 0), (.114, .004), (.114, .016), (.11, .02), (0, .022)], M["black"](), 48, r).location = (x, y + .02, 0)
    f = flask(r); f.scale = (.43,) * 3; f.location = (.16, -.44, 0); f.rotation_euler = (0, 0, math.radians(-8)); return r

def helmet(parent):
    g = root("helmet"); g.parent = parent; U = lambda a: np.asarray(a, float)
    def radius(az, el):
        """az: 0 — вперёд, el: −90…90°. Расстояние от центра до оболочки."""
        d = np.stack([np.cos(el) * np.sin(az), -np.cos(el) * np.cos(az), np.sin(el)], -1)
        front = np.clip(np.cos(az), 0, 1); ax = .465; ay = np.where(d[..., 1] < 0, .56, .6); azz = np.where(d[..., 2] > 0, .52, .62)
        p = 2.25; rr = (np.abs(d[..., 0] / ax) ** p + np.abs(d[..., 1] / ay) ** p + np.abs(d[..., 2] / azz) ** p) ** (-1 / p)
        rr += .115 * front ** 5 * np.exp(-((el + .62) / .30) ** 2)                                  # подбородок
        rr += .030 * np.clip(-np.cos(az), 0, 1) ** 3 * np.exp(-((el - .42) / .16) ** 2)             # спойлер сзади
        rr -= .020 * np.exp(-((el - .02) / .14) ** 2) * np.abs(np.sin(az)) ** 6                      # вмятина у виска
        z = rr * d[..., 2]; zc = -.45; k = 1 / (1 + np.exp(-(zc - z) / .012)); cut = np.where(d[..., 2] < -.05, zc / np.minimum(d[..., 2], -.05), rr); return np.minimum(rr, cut + 0 * k), d
    def grid(name, A, E, off, m, closed, uvf=None):
        rr, d = radius(A, E); P = d * (rr + off)[..., None]; h, w = A.shape; me = bpy.data.meshes.new(name); bm = bmesh.new(); uv = bm.loops.layers.uv.new("uv"); V = [[bm.verts.new(P[i, j]) for j in range(w)] for i in range(h)]
        for i in range(h - 1):
            for j in range(w if closed else w - 1):
                ids = ((i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)); f = bm.faces.new([V[a][b % w] for a, b in ids])
                for l, (a, b) in zip(f.loops, ids): l[uv].uv = (b / (w if closed else w - 1), a / (h - 1)) if uvf is None else uvf(a, b)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = link(name, me, [m], g, True); return o
    n, k = 96, 52; el = np.radians(np.concatenate([[-88, -70, -60], np.linspace(-52, 89.6, k - 3)])); az = np.radians(np.arange(n) / n * 360 - 180); A, E = np.meshgrid(az, el)
    shell = grid("hshell", A, E, 0, tex("livery", "livery.png", 0, .22, 1), True, lambda a, b: (b / n, (math.degrees(el[a]) + 90) / 180)); e = shell.modifiers.new("e", "EDGE_SPLIT"); e.split_angle = math.radians(50)
    # визор: заплатка поверх, края уходят под оболочку
    S, T = np.meshgrid(np.linspace(-1, 1, 49), np.linspace(-1, 1, 15)); az = np.radians(82) * S; lo = np.radians(-17 + 9 * np.abs(S) ** 2.2); hi = np.radians(27 - 13 * np.abs(S) ** 2.6); mid = (lo + hi) / 2; half = (hi - lo) / 2 * (1 - np.abs(S) ** 9 * .35)
    edge = np.minimum(1 - np.abs(T) ** 14, 1 - np.abs(S) ** 30); grid("visor", az, mid + half * T, .02 * np.clip(edge, 0, 1) ** .5 - .008, M["visor"](), False)
    # кант визора и шарниры
    ring = []; path = [(s, -1) for s in np.linspace(-1, 1, 60)] + [(1, t) for t in np.linspace(-1, 1, 14)[1:-1]] + [(s, 1) for s in np.linspace(1, -1, 60)] + [(-1, t) for t in np.linspace(1, -1, 14)[1:-1]]
    for s, t in path:
        l = math.radians(-17 + 9 * abs(s) ** 2.2); q = math.radians(27 - 13 * abs(s) ** 2.6); e = (l + q) / 2 + (q - l) / 2 * (1 - abs(s) ** 9 * .35) * t; rr, d = radius(U(math.radians(82) * s), U(e)); ring.append(tuple(d * (float(rr) + .002)))
    tube("visorseal", ring, .009, M["matte"](), g, 3, True)
    for s in (-1, 1):
        rr, d = radius(U(s * math.radians(88)), U(math.radians(4))); p = Vector(d * float(rr)); rod("hinge", p * .97, p * 1.055, .052, M["steel"](), g, 40); rod("hingecap", p * 1.05, p * 1.062, .03, M["redmetal"](), g, 32)
    tube("rim", [(.0 + .37 * math.sin(a), .02 - .45 * math.cos(a) * (1.0 if math.cos(a) < 0 else 1.02), -.45) for a in np.linspace(0, 2 * PI, 72)[:-1]], .02, M["matte"](), g, 3, True)
    for x in (-.11, 0, .11): rr, d = radius(U(x * 1.2), U(-.60)); p = Vector(d * (float(rr) + .001)); o = box("vent", (.075, .02, .035), p, M["matte"](), .008, 2, (math.radians(24), 0, x * 1.2), g)
    return g
def avatar():
    r = root("avatar"); z = .92; R = .78
    c = root("coin"); c.parent = r; c.location = (0, .16, z); c.rotation_euler = (PI / 2, 0, 0)
    lathe("coinback", [(0, -.05), (R - .02, -.05)] + arc(R - .02, -.03, .02, -90, 0, 3) + [(R, .02)], M["black"](), 128, c)
    lathe("coinface", [(R - .06, .0), (.0, .0)], M["red"](), 128, c)
    lathe("coinring", [(R - .075, .0), (R - .07, .035)] + arc(R - .045, .035, .025, 180, 0, 8) + [(R + .0, .035), (R + .012, .02), (R + .012, -.03), (R, -.04)], M["chrome"](), 160, c)
    o = slab("inlay", SH["w"] + SH["wred"], M["chrome"](), .215, .03, .006, .86 / 700, 640, 262, r); o.rotation_euler = (PI / 2, 0, PI); o.location = (0, .205, z)
    h = helmet(r); h.location = (0, -.2, z - .02); h.rotation_euler = (math.radians(3), 0, math.radians(-20)); h.scale = (1.06,) * 3
    rod("axle", (0, .16, z), (0, -.1, z), .09, M["matte"](), r)
    rod("post", (0, .16, .03), (0, .16, z - R + .02), .03, M["steel"](), r); lathe("foot", [(0, 0), (.3, 0), (.306, .006), (.306, .024), (.3, .03), (0, .036)], M["black"](), 96, r).location = (0, .16, 0)
    return r

def montage():
    r = root("montage"); b = root("board"); b.parent = r; b.location = (0, .08, .06); b.rotation_euler = (math.radians(-7), 0, 0); w, h = 1.56, .98
    o = plate("slate", w, h, .03, .06, M["matte"](), b, .01); o.location = (0, 0, h / 2); f = face("slateface", w - .04, h - .04, .02, -.0305, tex("slatepic", "slate.png", 0, .5, 0), b); f.location.z = h / 2
    def stick(name, z, par, flip):
        o = plate(name, w, .15, .012, .07, M["matte"](), par, .008); o.location = (w / 2 if par.name.startswith("arm") else 0, 0, z)
        f = face(name + "face", w - .02, .13, .006, -.0355, tex("stripes" + flip, f"stripes{flip}.png", 0, .3, .8), par); f.location = o.location
    stick("sticklow", h + .08, b, "")
    a = root("arm"); a.parent = b; a.location = (-w / 2, 0, h + .16); a.rotation_euler = (0, math.radians(-17), 0); stick("sticktop", .078, a, "2")
    rod("bolt", (-w / 2 + .06, -.05, h + .1), (-w / 2 + .06, .05, h + .1), .032, M["steel"](), b, 32)
    # дорожки монтажа: клипы — отдельные объёмные плашки
    L = -w / 2 + .1; W = w - .2; rows = {0: ("red", [(0, .30), (.31, .52), (.53, .66), (.67, 1.0)]), 1: ("chrome", [(.06, .24), (.36, .60), (.72, .88)]), 2: ("white", [(0, .44), (.45, .82), (.83, 1.0)])}
    for i, (m, seg) in rows.items():
        for j, (s, e) in enumerate(seg):
            o = plate(f"clip{i}{j}", (e - s) * W - .008, .105, .014, .035, M["redmetal" if m == "red" else m](), b, .006); o.location = (L + (s + e) / 2 * W, -.03, .40 - i * .125)
    p = root("playhead"); p.parent = b; p.location = (L + .42 * W, -.062, 0); box("needle", (.01, .012, .47), (0, 0, .30), M["red"](), .003, 2, parent=p); o = slab("needlecap", [[(-.035, 0), (.035, 0), (.035, -.03), (0, -.065), (-.035, -.03)][::-1]], M["red"](), .012, .024, .004, 1, 0, 0, p); o.location = (0, 0, .56); o.scale = (1, 1, 1); o.rotation_euler = (PI / 2, 0, 0)
    rod("support", (.0, .10, .62), (.0, .42, .02), .014, M["steel"](), r, 20); box("rail", (1.2, .22, .05), (0, .06, .025), M["black"](), .012, 3, parent=r); rod("supfoot", (-.12, .42, .014), (.12, .42, .014), .014, M["steel"](), r, 20)
    return r

PICT = {"screen", "phone", "cardpic1", "cardpic2", "cardpic3", "livery", "engraving", "slatepic", "stripes", "stripes2"}  # материалы с картинкой
def merge(r):
    """всё неподвижное относительно узла — в одну сетку на материал: меньше работы для телефона"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); move = {"arm", "playhead"}; packs = {}; old = []
    def walk(o, base):
        if o == r or o.name in move: base = o
        if o.type == "MESH":
            me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(base.matrix_world.inverted() @ o.matrix_world)
            if (base.matrix_world.inverted() @ o.matrix_world).determinant() < 0: me.flip_normals()
            packs.setdefault((base, o.data.materials[0]), []).append(me); old.append(o)
        for c in list(o.children): walk(c, base)
    walk(r, r)
    keep = {n: bpy.data.objects[n] for n in move if n in bpy.data.objects}; world = {n: r.matrix_world.inverted() @ o.matrix_world for n, o in keep.items()}
    for (base, m), ms in packs.items():
        me = bpy.data.meshes.new(m.name); bm = bmesh.new()
        for q in ms:
            if m.name not in PICT:
                while q.uv_layers: q.uv_layers.remove(q.uv_layers[0])
            bm.from_mesh(q)
        bm.to_mesh(me); bm.free(); link(m.name, me, [m], base)
        for p in me.polygons: p.material_index = 0
    for n, o in keep.items(): o.parent = r; o.matrix_parent_inverse.identity(); o.matrix_local = world[n]
    for o in old: bpy.data.objects.remove(o)
    for o in list(bpy.data.objects):
        if o.type == "EMPTY" and o != r and o.name not in move: bpy.data.objects.remove(o)

def bake(r):
    """мягкие тени в щелях — в цвет вершин"""
    p = box("ground", (2.2, 2.2, .02), (0, 0, -.012), mat("ground")); s = bpy.context.scene; w = bpy.data.worlds.new("w"); s.world = w; w.light_settings.distance = .22
    for o in [o for o in bpy.data.objects if o.type == "MESH" and o != p]:
        a = o.data.color_attributes.new("ao", "FLOAT_COLOR", "POINT"); o.data.color_attributes.active_color = a; o.data.color_attributes.render_color_index = 0
        bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type="AO", target="VERTEX_COLORS")
        n = len(a.data); c = np.zeros(n * 4, "f4"); a.data.foreach_get("color", c); c = c.reshape(n, 4); v = np.clip(c[:, 0], 0, 1) ** .8; c[:, :3] = (.22 + .78 * v)[:, None]; c[:, 3] = 1; a.data.foreach_set("color", c.ravel())
    bpy.data.objects.remove(p)

def shadow(r, N=256, half=1.15):
    """тень под предметом: вид сверху, чем выше деталь, тем шире и слабее пятно"""
    from PIL import Image, ImageDraw
    from scipy import ndimage as nd
    bpy.context.view_layer.update(); tri = []
    for o in bpy.data.objects:
        if o.type != "MESH": continue
        M_ = np.array(o.matrix_world); v = np.zeros(len(o.data.vertices) * 3, "f4"); o.data.vertices.foreach_get("co", v); v = v.reshape(-1, 3) @ M_[:3, :3].T + M_[:3, 3]
        for p in o.data.polygons: q = v[list(p.vertices)]; tri.append((q[:, 2].min(), q[:, :2]))
    acc = np.zeros((N, N))
    for lo, hi, blur, k in ((-.1, .05, 2.2, .95), (.05, .3, 7, .55), (.3, .8, 15, .45), (.8, 3, 26, .35)):
        im = Image.new("L", (N * 2, N * 2)); d = ImageDraw.Draw(im)
        for z, q in tri:
            if lo <= z < hi: d.polygon([((x / half + 1) * N, (1 - y / half) * N) for x, y in q], fill=255)
        a = nd.gaussian_filter(np.asarray(im.resize((N, N), Image.BOX), float) / 255, blur); acc = 1 - (1 - acc) * (1 - k * a)
    return (np.clip(acc, 0, 1) * 255).astype("uint8")

ALL = dict(logo=logo, site=site, cards=cards, avatar=avatar, montage=montage)
if __name__ == "__main__":
    mode, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
    if mode == "glb":
        strip = []
        for k, f in ALL.items():
            reset(24); r = f(); merge(r); bake(r); strip.append(shadow(r))
            bpy.ops.object.select_all(action="SELECT"); p = os.path.join(out, k + ".glb")
            bpy.ops.export_scene.gltf(filepath=p, export_format="GLB", export_yup=True, export_animations=False, export_image_format="NONE", export_cameras=False, export_lights=False, export_vertex_color="ACTIVE", export_all_vertex_colors=False)
            print(k, sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == "MESH" for p in o.data.polygons), "треугольников", len([o for o in bpy.data.objects if o.type == "MESH"]), "сеток", os.path.getsize(p) // 1024, "КБ")
        from PIL import Image
        Image.fromarray(np.concatenate(strip, 1)).save(os.path.join(out, "shadows.png"))
    elif mode == "scene":  # python exhibits.py scene ПАПКА wide центр,слева,справа % лучей
        import room
        cam, names, pct, spp = sys.argv[3], sys.argv[4].split(","), int(sys.argv[5]), int(sys.argv[6]); s = reset(spp); room.build(cam); camera(cam); q = CAMS["side"]
        for k, (x, y, z, a, c) in zip(names, ((0, 0, CAMS["disc"]["z"], -16, 1), (-q["x"], q["y"], q["z"], 14, q["scale"]), (q["x"], q["y"], q["z"], -14, q["scale"]))): o = ALL[k](); o.location = (x, y, z); o.rotation_euler.z = math.radians(a); o.scale = (c,) * 3
        render(os.path.join(out, f"scene-{cam}.png"), pct)
    elif mode == "cut":  # python exhibits.py cut ПАПКА имя,имя % лучей → предмет на прозрачном фоне, свет комнаты
        import room
        names, pct, spp = sys.argv[3].split(","), int(sys.argv[4]), int(sys.argv[5]); s = reset(spp); room.build()
        for o in bpy.data.objects: o.visible_camera = False
        camera("wide"); s.camera.data.shift_x = 0; s.render.resolution_x = s.render.resolution_y = 1280; s.camera.data.angle_y = math.radians(19.5); look(s.camera, (0, 0, D_Z + {"logo": .72, "site": .74, "cards": .78, "avatar": .86, "montage": .82}.get(names[0], .8)))
        for k in names:
            before = set(bpy.data.objects); o = ALL[k](); o.location.z = D_Z; o.rotation_euler.z = math.radians({"logo": -20, "site": -22, "cards": -10, "avatar": -4, "montage": 22}[k]); look(s.camera, (0, 0, D_Z + {"logo": .72, "site": .74, "cards": .78, "avatar": .86, "montage": .82}[k]))
            render(os.path.join(out, f"ex-{k}.png"), pct, True)
            for q in set(bpy.data.objects) - before: bpy.data.objects.remove(q)
    else:
        import room
        names, pct, spp = sys.argv[3].split(","), int(sys.argv[4]), int(sys.argv[5]); s = reset(spp); room.build(); camera("wide"); s.render.resolution_x, s.render.resolution_y = 1500, 1500; s.camera.data.angle_y = math.radians(22); look(s.camera, (0, 0, 1.0))
        for k in names:
            before = set(bpy.data.objects); o = ALL[k](); o.location.z = CAMS["disc"]["z"]
            for i, a in enumerate((-24, 158) if k == "logo" else (-26, 24)): o.rotation_euler.z = math.radians(a); render(os.path.join(out, f"x-{k}-{i}.png"), pct)
            for q in set(bpy.data.objects) - before: bpy.data.objects.remove(q)
