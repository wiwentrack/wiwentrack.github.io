"""Картинка страницы 404: ночная трасса, цифры краской и шлагбаум поперёк дороги.
python lost.py ФАЙЛ.png ШРИФТ.ttf [процент] [лучей]"""
import sys; sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from common import *
from room import concrete, node

out, font, pct, spp = sys.argv[1], sys.argv[2], int((sys.argv + [0] * 5)[3] or 100), int((sys.argv + [0] * 5)[4] or 64); s = reset(spp)
road = concrete("asphalt", "#0c0c0e", "#1d1d20", 5, (.34, .6), .35); wall = concrete("wall", "#6f6e6c", "#a3a19f", .55, (.6, .85), .18)
red = mat("red", "#b30a10", 0, .35, .6, .1); white = mat("white", "#dededc", 0, .5); dark = mat("dark", "#0b0b0d", .2, .4); steel = mat("steel", "#b9bcc1", 1, .3)
box("road", (60, 60, .2), (0, 10, -.1), road)
# краска: белая, стёртая колёсами
paint = mat("paint", "#d9d9d6", 0, .55); nt = paint.node_tree; b = nt.nodes["Principled BSDF"]; tc = nt.nodes.new("ShaderNodeTexCoord"); n = node(nt, "ShaderNodeTexNoise", Scale=5, Detail=12, Roughness=.72); r = nt.nodes.new("ShaderNodeValToRGB")
nt.links.new(tc.outputs["Object"], n.inputs["Vector"]); nt.links.new(n.outputs[0], r.inputs[0]); r.color_ramp.elements[0].position = .4; r.color_ramp.elements[1].position = .47; r.color_ramp.elements[0].color = (0, 0, 0, 1); r.color_ramp.elements[1].color = (1, 1, 1, 1); nt.links.new(r.outputs[0], b.inputs["Alpha"])
c = bpy.data.curves.new("404", "FONT"); c.body = "404"; c.font = bpy.data.fonts.load(font); c.align_x = "CENTER"; c.align_y = "CENTER"; c.size = 2.7; c.space_character = 1.02; c.materials.append(paint)
t = bpy.data.objects.new("404", c); bpy.context.collection.objects.link(t); t.location = (0, 1.0, .004); t.scale = (1, 1.55, 1)
for x in (-4.6, 4.6): box("edge", (.12, 60, .004), (x, 10, .003), paint)
for y in range(9, 40, 4): box("dash", (.14, 2.2, .004), (0, y, .003), paint)
# поребрики
for i in range(44):
    for x in (-5.15, 5.15): box("kerb", (.8, .98, .13), (x, -6 + i, .02), red if i % 2 else white, .04, 3)
# шлагбаум: штанга с наклонными полосами, стойка, опора, фонари
bar = mat("bar", "#d9d9d6", 0, .32, .8, .06); nt = bar.node_tree; b = nt.nodes["Principled BSDF"]; tc = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); m1 = nt.nodes.new("ShaderNodeMath"); m2 = nt.nodes.new("ShaderNodeMath"); m2.operation = "PINGPONG"; m2.inputs[1].default_value = .42; m3 = nt.nodes.new("ShaderNodeMath"); m3.operation = "GREATER_THAN"; m3.inputs[1].default_value = .21; mx = nt.nodes.new("ShaderNodeMix"); mx.data_type = "RGBA"
nt.links.new(tc.outputs["Object"], sx.inputs[0]); nt.links.new(sx.outputs[0], m1.inputs[0]); nt.links.new(sx.outputs[2], m1.inputs[1]); nt.links.new(m1.outputs[0], m2.inputs[0]); nt.links.new(m2.outputs[0], m3.inputs[0]); nt.links.new(m3.outputs[0], mx.inputs[0]); mx.inputs[6].default_value = srgb("#dcdcda"); mx.inputs[7].default_value = srgb("#c00d14"); nt.links.new(mx.outputs[2], b.inputs["Base Color"])
box("bar", (9.6, .09, .34), (-.1, 4.4, 1.16), bar, .03, 4); box("body", (.62, .56, 1.5), (5.0, 4.5, .75), dark, .05, 4); box("cap", (.7, .64, .07), (5.0, 4.5, 1.53), red, .025, 3); box("plate", (.12, .2, .5), (4.62, 4.42, 1.16), steel, .02, 2); lathe("rest", [(.05, 0), (.05, 1.0)], steel, 24).location = (-4.75, 4.4, 0); box("fork", (.34, .16, .05), (-4.75, 4.4, 1.0), steel, .01, 2)
for x in (-3.6, -1.2, 1.2, 3.6): o = lathe("lamp", [(0, .05), (.06, .04), (.075, 0), (.075, -.02), (0, -.02)], mat("lamp", "#ff2a1c", emit="#ff1a10", power=16), 32); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (x, 4.34, 1.44)
for x in (-3.6, -1.2, 1.2, 3.6): box("lb", (.17, .08, .2), (x, 4.41, 1.43), dark, .02, 2)
# стена вдалеке со щитами
for i in range(-6, 6): box("w", (2.38, .3, 2.6), (i * 2.4 + 1.2, 17, 1.3), wall, .01, 2)
box("wtop", (30, .5, .1), (0, 17, 2.65), red, .02, 2)
area((-7, -3, 7), (0, 3, 0), 2.2, 1900, (1, .95, .88), 1.2, 95); area((7, 9, 6), (0, 9, 0), 2, 900, (.92, .95, 1), 2, 110); area((-6, 12, 5), (0, 17, 1), 2, 520, (1, .95, .9), 1, 120)
w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.012, .013, .017, 1)
cd = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", cd); bpy.context.collection.objects.link(o); o.location = (.7, -6.6, 3.7); look(o, (0, 2.35, -.5)); cd.sensor_fit = "VERTICAL"; cd.angle_y = math.radians(40); s.camera = o; s.render.resolution_x, s.render.resolution_y = 1920, 1200
render(out, pct)
