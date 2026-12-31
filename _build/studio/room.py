"""Комната: гоночный бокс из бетона, из стены выезжает трасса, как в логотипе; впереди поворотный круг и две тумбы.
python room.py ПАПКА [wide,tall,env] [процент размера] [лучей]"""
import sys; sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from common import *

def node(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items(): n.inputs[k.replace("_", " ")].default_value = v
    return n

def concrete(name, dark, light, scale=1.3, rough=(.55, .8), bump=.12, stains=.5):
    m = mat(name); nt = m.node_tree; b = nt.nodes["Principled BSDF"]; L = nt.links.new
    tc = nt.nodes.new("ShaderNodeTexCoord")
    n1 = node(nt, "ShaderNodeTexNoise", Scale=scale, Detail=9, Roughness=.62); L(tc.outputs["Object"], n1.inputs["Vector"])
    n2 = node(nt, "ShaderNodeTexNoise", Scale=scale * 26, Detail=5, Roughness=.6); L(tc.outputs["Object"], n2.inputs["Vector"])
    mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "FLOAT"; mix.inputs[0].default_value = .28; L(n1.outputs[0], mix.inputs[2]); L(n2.outputs[0], mix.inputs[3])
    r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .34; r.color_ramp.elements[1].position = .68
    r.color_ramp.elements[0].color = srgb(dark); r.color_ramp.elements[1].color = srgb(light); L(mix.outputs[0], r.inputs[0]); L(r.outputs[0], b.inputs["Base Color"])
    mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["To Min"].default_value, mr.inputs["To Max"].default_value = rough; L(n1.outputs[0], mr.inputs[0]); L(mr.outputs[0], b.inputs["Roughness"])
    bp = node(nt, "ShaderNodeBump", Strength=bump, Distance=.02); L(n2.outputs[0], bp.inputs["Height"]); L(bp.outputs[0], b.inputs["Normal"])
    return m

def ribbon(name, pts, prof, m, n=260):
    """Лента вдоль плавной кривой. pts: (точка, нормаль); prof: сечение [(поперёк, вверх)]"""
    P = [Vector(p) for p, _ in pts]; N = [Vector(q).normalized() for _, q in pts]
    def cr(A, t):
        i = min(int(t), len(A) - 2); f = t - i; a, b, c, d = A[max(i - 1, 0)], A[i], A[i + 1], A[min(i + 2, len(A) - 1)]
        return .5 * ((2 * b) + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)
    # равные шаги по длине
    fine = [cr(P, k / 2000 * (len(P) - 1)) for k in range(2001)]; acc = [0]
    for a, b in zip(fine, fine[1:]): acc.append(acc[-1] + (b - a).length)
    total = acc[-1]; ts = []; j = 0
    for k in range(n + 1):
        while acc[j] < total * k / n and j < 2000: j += 1
        ts.append(j / 2000 * (len(P) - 1))
    frames = []
    for t in ts:
        p = cr(P, t); e = .02; d = (cr(P, min(t + e, len(P) - 1)) - cr(P, max(t - e, 0))).normalized(); up = cr(N, t).normalized(); side = d.cross(up).normalized(); up = side.cross(d).normalized(); frames.append((p, side, up))
    def strip(nm, sec, mt, k0=0, k1=n, closed=True):
        me = bpy.data.meshes.new(nm); bm = bmesh.new(); rows = [[bm.verts.new(p + s * x + u * z) for x, z in sec] for p, s, u in frames[k0:k1 + 1]]
        for a, b in zip(rows, rows[1:]):
            for i in range(len(sec) if closed else len(sec) - 1): bm.faces.new((a[i], b[i], b[(i + 1) % len(sec)], a[(i + 1) % len(sec)]))
        if closed: bm.faces.new(rows[0]); bm.faces.new(rows[-1][::-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = link(nm, me, [mt], None, True); e = o.modifiers.new("e", "EDGE_SPLIT"); e.split_angle = math.radians(40); return o
    return strip, total, n

def track(up=0):
    """up — насколько поднять трассу на стене: на высоком экране телефона она уходит за шапку"""
    road = concrete("asphalt", "#0b0b0d", "#17171a", 9, (.42, .62), .25); red = mat("trackred", "#b30a10", 0, .28, 1, .06); white = mat("dash", "#e9e9ea", 0, .45); steel = mat("steel", "#b9bcc1", 1, .28)
    pts = [((-7.4, 4.25, 1.95), (.05, -1, .3)), ((-4.4, 4.3, 2.6), (.05, -1, .35)), ((-1.2, 4.25, 2.92), (0, -1, .4)), ((1.7, 4.0, 2.78), (-.2, -1, .5)),
           ((3.5, 3.2, 2.0), (-.6, -.6, .75)), ((3.95, 1.9, .9), (-.5, -.15, 1)), ((3.6, .3, .2), (-.14, 0, 1)), ((2.85, -1.6, .07), (0, 0, 1)), ((1.95, -3.7, .07), (0, 0, 1)), ((1.2, -7.2, .07), (0, 0, 1))]
    pts = [((x, y, z + up * k), q) for ((x, y, z), q), k in zip(pts, (1, 1, 1, .9, .6, .3, 0, 0, 0, 0))]
    strip, total, n = ribbon("track", pts, None, road)
    w = .5
    strip("road", [(-w, 0), (w, 0), (w, -.07), (-w, -.07)], road)
    for s in (-1, 1):
        x = s * (w + .05); strip("curb", [(x - .06, -.09), (x + .06, -.09), (x + .06, .05), (x + .035, .075), (x - .035, .075), (x - .06, .05)], red)
        strip("line", [(s * (w - .06) - .018, .0025), (s * (w - .06) + .018, .0025)], white, closed=False)
    step = n / total; L = .62; g = .5; d = .15
    while d + L < total:
        strip("dash", [(-.05, .003), (.05, .003)], white, int(d * step), int((d + L) * step), closed=False); d += L + g
    # стойки под подъёмом
    for x, y, h in ((3.45, 3.1, 1.85), (4.0, 1.75, .8)):
        lathe("post", [(.045, 0), (.045, h)], steel, 24).location = (x + .1, y + .35, 0)

def walls():
    wall = concrete("wall", "#7a7977", "#aaa8a6", .55, (.6, .85), .18); floor = concrete("floor", "#3a3a3c", "#5c5c5e", .8, (.1, .34), .05); dark = mat("beam", "#121214", .3, .45)
    # задняя стена: щиты опалубки 2,4 × 1,45 с швами и отверстиями
    pw, ph, gap = 2.4, 1.45, .018
    for i in range(-4, 4):
        for j in range(4):
            box("panel", (pw - gap, .3, ph - gap), (i * pw + pw / 2, 4.95, j * ph + ph / 2), wall, .006, 2)
            for a in (-.8, .8):
                for b in (-.4, .4):
                    o = lathe("tie", [(0, .003), (.03, .003), (.036, 0)], mat("tiehole", "#1b1b1c", 0, .9), 20); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (i * pw + pw / 2 + a, 4.8 - .001, j * ph + ph / 2 + b)
    box("backing", (22, .1, 7), (0, 5.2, 3), dark)
    box("floor", (24, 20, .2), (0, -4, -.1), floor)
    box("right", (.3, 20, 6), (7.4, -4, 3), wall)
    box("ceil", (24, 20, .2), (0, -4, 5.75), mat("ceil", "#1a1a1c", 0, .8))
    for y in (3.4, 1.2, -1.0, -3.2):
        box("ib", (24, .05, .3), (0, y, 5.35), dark); box("ib2", (24, .22, .03), (0, y, 5.2), dark)
    # ворота слева: переплёт, через который падает дневной свет
    for z in (0, 1.25, 2.5, 3.75, 5.0): box("rail", (.09, 9, .09), (-7.0, 0.4, z), dark, .01, 1)
    for y in (-4.1, -2.6, -1.1, .4, 1.9, 3.2): box("mull", (.09, .09, 5), (-7.0, y, 2.5), dark, .01, 1)
    box("leftfront", (.3, 1.75, 6), (-7.1, 4.1, 3), wall)
    box("leftback", (.3, 9, 6), (-7.1, -8.7, 3), wall)
    # тонкие лампы под потолком
    for x in (-2.6, 2.6):
        box("lampbody", (.09, 5.2, .06), (x, .6, 4.62), dark); box("lamp", (.06, 5.1, .02), (x, .6, 4.585), mat("lamp", "#ffffff", 0, .5, emit="#fff4ea", power=9))
        for y in (-1.6, 2.8): lathe("wire", [(.006, 0), (.006, 1.1)], dark, 8).location = (x, y, 4.64)

def stands():
    lac = mat("lacquer", "#08080a", 0, .16, 1, .04); steel = mat("steel", "#b9bcc1", 1, .28); red = mat("trackred", "#b30a10", 0, .28, 1, .06)
    d = CAMS["disc"]; r, z = d["r"], d["z"]
    lathe("base", [(0, 0), (r - .1, 0), (r - .1, z - .085)], mat("socle", "#0c0c0d", 0, .6), 160)
    lathe("glow", [(r - .085, z - .13), (r - .085, z - .1)], mat("glow", "#ff2015", emit="#ff1a10", power=7), 160)
    lathe("disc", [(0, z - .09), (r - .012, z - .09)] + arc(r - .02, z - .07, .02, -90, 0, 5) + arc(r - .02, z - .02, .02, 0, 90, 5) + [(0, z)], lac, 200)
    lathe("rim", [(r - .06, z + .0006), (r - .045, z + .0006)], steel, 200)
    s = CAMS["side"]
    for k in (-1, 1):
        o = lathe("plinth", [(0, 0), (s["r"] - .02, 0), (s["r"] - .02, s["z"] - .03)] + arc(s["r"] - .02, s["z"] - .02, .02, 0, 90, 5) + [(0, s["z"])], lac, 128); o.location = (k * s["x"], s["y"], 0)
        o = lathe("pband", [(s["r"] - .015, .02), (s["r"] - .012, .02), (s["r"] - .012, .05), (s["r"] - .015, .05)], red, 128); o.location = (k * s["x"], s["y"], 0)

def light():
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes["Background"]; b.inputs[0].default_value = (.62, .72, .8, 1); b.inputs[1].default_value = .9
    sun = bpy.data.lights.new("sun", "SUN"); sun.energy = 17; sun.angle = math.radians(1.6); sun.color = (1, .93, .85); o = bpy.data.objects.new("sun", sun); bpy.context.collection.objects.link(o); o.rotation_euler = Vector((1, .3, -.25)).to_track_quat("-Z", "Y").to_euler()
    area((-6.7, .4, 2.6), (0, .5, 1.0), 8.6, 560, (.86, .93, 1), 4.6)     # небо в воротах
    area((3.4, -4.6, 5.0), (0, 0, .8), 2.4, 170, (1, .95, .9), 1.2)       # мягкий верхний справа
    area((1.8, 3.2, 4.9), (0, 0, 1.2), 2.6, 170, (1, .97, .94), .5)       # контур сзади

def softbox():
    """большой мягкий экран за камерой: в кадр не попадает, но от него светится хром"""
    m = mat("softbox", "#000000"); nt = m.node_tree; b = nt.nodes["Principled BSDF"]; tc = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); r = nt.nodes.new("ShaderNodeValToRGB")
    nt.links.new(tc.outputs["Generated"], sx.inputs[0]); nt.links.new(sx.outputs[2], r.inputs[0]); e = r.color_ramp.elements; e[0].position, e[0].color = 0, (.10, .11, .12, 1); e[1].position, e[1].color = 1, (.55, .58, .62, 1)
    for p, c in ((.18, (.95, .97, 1, 1)), (.30, (.42, .44, .47, 1)), (.33, (.9, .93, .97, 1)), (.7, (1, 1, 1, 1))): k = e.new(p); k.color = c
    nt.links.new(r.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 1.9
    o = box("screen", (13, .1, 5.2), (0, -10.4, 2.6), m); o.visible_diffuse = False  # только блики, стену не засвечивает

def build(cam="wide"):
    softbox(); walls(); track(.95 if cam == "tall" else 0); stands(); light()

if __name__ == "__main__":
    out, what, pct, spp = sys.argv[1], sys.argv[2].split(","), int(sys.argv[3]), int(sys.argv[4])
    s = reset(spp); build(what[0])
    for k in what:
        if k == "env":  # отражения для живой 3D-сцены: панорама из центра круга, 8 бит, значение = (свет / 12) ^ (1 / 2.2)
            import numpy as np; from PIL import Image
            c = bpy.data.cameras.new("env"); o = bpy.data.objects.new("env", c); bpy.context.collection.objects.link(o); o.location = (0, 0, 1.05); o.rotation_euler = (math.pi / 2, 0, 0); c.type = "PANO"; c.panorama_type = "EQUIRECTANGULAR"; s.camera = o
            s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 1024, 512, 100; s.render.image_settings.file_format = "OPEN_EXR"; s.render.filepath = os.path.join(out, "env.exr"); bpy.ops.render.render(write_still=True); s.render.image_settings.file_format = "PNG"
            im = bpy.data.images.load(os.path.join(out, "env.exr")); im.colorspace_settings.name = "Non-Color"; a = np.array(im.pixels[:], dtype="f4").reshape(512, 1024, 4)[::-1, :, :3]
            Image.fromarray((np.clip(a / 12, 0, 1) ** (1 / 2.2) * 255 + .5).astype("uint8")).save(os.path.join(out, "env.png")); print("env", a.max(), a.mean()); continue
        camera(k); render(os.path.join(out, f"room-{k}.png"), pct)
