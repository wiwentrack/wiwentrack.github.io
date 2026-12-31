"""Общее для студии Wiwentrack в Blender: материалы, свет, камера, рендер.
Нужен модуль Blender для Python (Python 3.13):  pip install bpy==5.3.1 numpy scipy scikit-image pillow
Оси Blender: x — вправо, y — вглубь, z — вверх. Единица — метр."""
import bpy, bmesh, json, math, os
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
CAMS = json.load(open(os.path.join(HERE, "cams.json")))  # те же камеры использует js/stage.js

def reset(samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = "CYCLES"; c = s.cycles
    c.device = "CPU"; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
    c.max_bounces = 7; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.transmission_bounces = 6; c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.view_settings.view_transform = "Khronos PBR Neutral"; s.view_settings.look = "None"; s.render.threads_mode = "AUTO"
    s.render.image_settings.file_format = "PNG"; s.render.use_persistent_data = True
    return s

def srgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)

def mat(name, col="#808080", metal=0, rough=.5, coat=0, coat_rough=.05, emit=None, power=1):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = srgb(col); b.inputs["Metallic"].default_value = metal; b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = coat_rough
    if emit: b.inputs["Emission Color"].default_value = srgb(emit); b.inputs["Emission Strength"].default_value = power
    return m

def link(name, me, mats=(), parent=None, smooth=False):
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    for m in mats: me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o.parent = parent; return o

def box(name, size, loc, m, bevel=0, seg=3, rot=(0, 0, 0), parent=None):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, profile=.5, affect="EDGES")
    bm.to_mesh(me); bm.free(); o = link(name, me, [m], parent, bool(bevel)); o.location = loc; o.rotation_euler = rot; return o

def lathe(name, prof, m, seg=128, parent=None, split=35):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); rings = []
    for r, z in prof:
        rings.append([bm.verts.new((max(r, 1e-5) * math.cos(2 * math.pi * i / seg), max(r, 1e-5) * math.sin(2 * math.pi * i / seg), z)) for i in range(seg)])
    for a, b in zip(rings, rings[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = link(name, me, [m], parent, True); e = o.modifiers.new("e", "EDGE_SPLIT"); e.split_angle = math.radians(split); return o

def arc(cx, cz, r, a0, a1, n=8):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cz + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]

def look(o, target): o.rotation_euler = (Vector(target) - o.location).to_track_quat("-Z", "Y").to_euler()

def area(loc, target, size, power, col=(1, 1, 1), sy=None, spread=180):
    l = bpy.data.lights.new("a", "AREA"); l.shape = "RECTANGLE"; l.size = size; l.size_y = sy or size; l.energy = power; l.color = col; l.spread = math.radians(spread)
    o = bpy.data.objects.new("a", l); bpy.context.collection.objects.link(o); o.location = loc; look(o, target); o.visible_camera = False; return o

def camera(name):
    k = CAMS[name]; c = bpy.data.cameras.new(name); o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o)
    o.location = k["pos"]; look(o, k["at"]); c.sensor_fit = "VERTICAL"; c.angle_y = math.radians(k["fov"]); c.clip_end = 100
    c.shift_x = -k["shift"]; s = bpy.context.scene; s.camera = o; s.render.resolution_x, s.render.resolution_y = k["size"]; return o

def render(path, scale=100, alpha=False):
    s = bpy.context.scene; s.render.resolution_percentage = scale; s.render.film_transparent = alpha
    s.render.image_settings.color_mode = "RGBA" if alpha else "RGB"; s.render.filepath = path; bpy.ops.render.render(write_still=True)
