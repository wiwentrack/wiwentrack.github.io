"""Термос-пример для раздела «Три формата»: модель, студия и рендеры в Blender (Cycles).
Нужен модуль Blender для Python:  pip install bpy
Запуск:  python _build/works/flask.py ПАПКА wide,square,tall,card,lid,size,video
В папке должен лежать engrave.png — чёрно-белый знак для гравировки. Готовая папка нужна works.html и video.html под именем r/.
"""
import bpy, bmesh, math, sys, os, time
from mathutils import Vector
HERE = os.path.join(os.path.abspath(sys.argv[1]), "")
os.makedirs(HERE + "fr", exist_ok=True)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    s.render.threads_mode='AUTO'; s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.look='None'; s.view_settings.exposure=-.35; s.render.image_settings.file_format='PNG'
    s.cycles.max_bounces=6; s.cycles.glossy_bounces=4; s.cycles.diffuse_bounces=3; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False; s.render.use_persistent_data=True
    return s
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(name,col,metal=0,rough=.5,bump=0,bscale=400,coat=0,aniso=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(col); b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    if aniso: b.inputs['Anisotropic'].default_value=aniso
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=2
        t=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(t.outputs['Object'],n.inputs['Vector'])
        k=nt.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value=bump; k.inputs['Distance'].default_value=.004; nt.links.new(n.outputs['Fac'],k.inputs['Height']); nt.links.new(k.outputs['Normal'],b.inputs['Normal'])
    return m
def lathe(name,prof,m,parent,seg=160,ridges=0,amp=0,z0=0,z1=0):
    me=bpy.data.meshes.new(name); bm=bmesh.new(); rings=[]
    N=ridges*20 if ridges else seg
    for r,z in prof:
        ring=[]
        for i in range(N):
            a=2*math.pi*i/N; rr=r
            if ridges and z0<=z<=z1:
                t=(math.cos(a*ridges)+1)/2; k=max(0,min(1,(z-z0)/.05))*max(0,min(1,(z1-z)/.05)); rr=r-amp*(1-t**.6)*(k*k*(3-2*k))
            ring.append(bm.verts.new((rr*math.cos(a),rr*math.sin(a),z)))
        rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for i in range(N): bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
    if prof[0][0]>1e-4: bm.faces.new(rings[0][::-1])
    if prof[-1][0]>1e-4: bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,me); me.materials.append(m); bpy.context.collection.objects.link(o); o.parent=parent
    try:
        mod=o.modifiers.new('e','EDGE_SPLIT'); mod.split_angle=math.radians(60)
    except Exception: pass
    return o
def arc(cx,cz,r,a0,a1,n=8): return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cz+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def flask(body='#0d0d0f',accent='#d5130e',engr='#d9dbe0'):
    root=bpy.data.objects.new('flask',None); bpy.context.collection.objects.link(root)
    coat=mat('coat'+body,body,0,.42,.35,520); acc=mat('acc'+accent,accent,0,.55,.15,300); steel=mat('steel','#c9ccd2',1,.22,0,0,0,.6); cap=mat('cap','#101012',0,.36,.12,600)
    R=.385
    lathe('boot',[(0.0001,0)]+arc(R-.035,.045,.05,-90,0)+arc(R+.003,.26,.012,0,90),acc,root)
    lathe('body',[(R,.2),(R,1.72)]+arc(R-.16,1.72,.16,0,62,14)+[(.262,1.93),(.258,1.99)],coat,root,seg=200)
    lathe('ring',[(.258,1.975),(.272,1.985),(.272,2.055),(.258,2.065)],steel,root)
    lathe('cap',[(.262,2.06)]+arc(.272,2.085,.022,-90,0,4)+[(.294,2.10+.01*i) for i in range(42)]+arc(.264,2.52,.03,0,90,6)+[(.2,2.55)],cap,root,ridges=36,amp=.02,z0=2.12,z1=2.50)
    lathe('disc',[(.2,2.549),(.2,2.556),(.196,2.56),(.0001,2.56)],steel,root)
    # петля-ручка
    cu=bpy.data.curves.new('loop','CURVE'); cu.dimensions='3D'; cu.bevel_mode='PROFILE'if False else 'ROUND'; cu.bevel_depth=.03; cu.bevel_resolution=6; cu.resolution_u=24
    sp=cu.splines.new('BEZIER'); pts=[((-.285,0,2.32),(-.33,0,2.2),(-.33,0,2.5)),((0,0,2.86),(-.2,0,2.86),(.2,0,2.86)),((.285,0,2.32),(.33,0,2.5),(.33,0,2.2))]
    sp.bezier_points.add(2)
    for p,(c,l,r) in zip(sp.bezier_points,pts): p.co=c; p.handle_left=l; p.handle_right=r
    lo=bpy.data.objects.new('loop',cu); cu.materials.append(acc); bpy.context.collection.objects.link(lo); lo.parent=root; lo.scale=(1,1.7,1)
    for s in (-1,1):
        bpy.ops.mesh.primitive_cylinder_add(radius=.05,depth=.07,location=(s*.292,0,2.32),rotation=(0,math.pi/2,0),vertices=48); q=bpy.context.object; q.data.materials.append(steel); q.parent=root
        for f in q.data.polygons: f.use_smooth=len(f.vertices)==4
    # гравировка: дуга чуть выше поверхности
    w=.60; h=w*923/1648; zc=1.02; n=60; me=bpy.data.meshes.new('eng'); bm=bmesh.new(); uv=bm.loops.layers.uv.new('u'); g=[]
    for j in range(2):
        g.append([bm.verts.new(((R+.0012)*math.cos(-math.pi/2+(i/n-.5)*w/R),(R+.0012)*math.sin(-math.pi/2+(i/n-.5)*w/R),zc+(j-.5)*h)) for i in range(n+1)])
    for i in range(n):
        f=bm.faces.new((g[0][i],g[0][i+1],g[1][i+1],g[1][i])); f.smooth=True
        for lp,(a,b) in zip(f.loops,[(i,0),(i+1,0),(i+1,1),(i,1)]): lp[uv].uv=(a/n,b)
    bm.to_mesh(me); bm.free(); em=mat('eng',engr,1,.28); nt=em.node_tree; im=nt.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(HERE+'engrave.png',check_existing=True); im.image.colorspace_settings.name='Non-Color'
    nt.links.new(im.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Alpha']); me.materials.append(em); e=bpy.data.objects.new('eng',me); bpy.context.collection.objects.link(e); e.parent=root; e.visible_shadow=False
    return root
def cyc(col,rough=.6,depth=5,w=30,h=14,front=14,r=3):
    """бесшовный фон-циклорама"""
    me=bpy.data.meshes.new('cyc'); bm=bmesh.new(); prof=[(-front,0),(depth,0)]+[(depth+r*math.sin(math.radians(a)),r-r*math.cos(math.radians(a))) for a in range(6,91,6)]+[(depth+r,h)]
    rows=[[bm.verts.new((x,y,z)) for y,z in prof] for x in (-w/2,w/2)]
    for i in range(len(prof)-1): bm.faces.new((rows[0][i],rows[1][i],rows[1][i+1],rows[0][i+1])).smooth=True
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); m=mat('cyc',col,0,rough); me.materials.append(m); o=bpy.data.objects.new('cyc',me); bpy.context.collection.objects.link(o); return o
def area(loc,target,size,power,col=(1,1,1),sy=None,cam=False):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=size; l.size_y=sy or size; l.energy=power; l.color=col
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=cam; return o
def world(col='#000000',s=1):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=srgb(col); b.inputs[1].default_value=s
def camera(loc,target,lens=70,shift=(0,0),fstop=None,ortho=None):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens; c.shift_x,c.shift_y=shift
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    if fstop: c.dof.use_dof=True; c.dof.focus_distance=(Vector(target)-Vector(loc)).length; c.dof.aperture_fstop=fstop
    bpy.context.scene.camera=o; return o
def render(path,w,h,spp):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.cycles.samples=spp; s.render.filepath=path; bpy.ops.render.render(write_still=True)

def red_set():
    """красная студия для баннера"""
    s=reset(); c=cyc('#c90f12',.55); world('#1a0102',.5)
    area((-3.4,-2.4,3.0),(0,0,1.3),1.0,460,sy=4.4); area((3.6,-1.0,2.6),(0,0,1.3),.7,380,sy=4.2); area((.4,-1.8,6),(0,0,.6),2.2,230); area((0,1.5,6),(0,7,2.6),5,420,(1,.25,.22))
    return s,c
def light_set(bg='#d9dade'):
    s=reset(); c=cyc(bg,.5); world('#ffffff',.35)
    area((-3.4,-2.2,3.0),(0,0,1.3),1.2,330,sy=4.4); area((3.4,-1.2,2.6),(0,0,1.3),.8,260,sy=4.2); area((0,-1.5,6),(0,0,.5),3,220)
    return s,c
def cut(name,w,h,spp,c):
    """полный кадр + товар с прозрачным фоном (для текста за товаром)"""
    render(HERE+name+'.png',w,h,spp); s=bpy.context.scene; c.visible_camera=False; s.render.film_transparent=True; s.render.image_settings.color_mode='RGBA'
    render(HERE+name+'-cut.png',w,h,spp); s.render.film_transparent=False; c.visible_camera=True
K=1; SPP=80  # масштаб и число лучей: для пробы поставьте .3 и 20
r=lambda v:int(v*K)
def go(n):
    t=time.time()
    if n=='wide':   # 1,91:1, товар справа, наклон
        s,c=red_set(); f=flask(); f.location=(1.42,0,.06); f.rotation_euler=(0,math.radians(9),math.radians(-14)); camera((0,-9.8,1.6),(0,0,1.5),56); cut(n,r(1600),r(838),SPP,c)
    if n=='square':
        s,c=red_set(); f=flask(); f.location=(.8,0,.06); f.rotation_euler=(0,math.radians(9),math.radians(-14)); camera((0,-9.8,1.7),(0,0,1.62),92); cut(n,r(1080),r(1080),SPP,c)
    if n=='tall':
        s,c=red_set(); f=flask(); f.location=(.16,0,.06); f.rotation_euler=(0,math.radians(9),math.radians(-14)); camera((0,-11,2.4),(0,0,2.56),97); cut(n,r(810),r(1440),SPP,c)
    if n=='card':
        s,c=light_set(); f=flask(); f.location=(.3,0,.05); f.rotation_euler=(0,math.radians(7),math.radians(-10)); camera((0,-9.8,1.5),(0,0,1.52),104); cut(n,r(1080),r(1440),SPP,c)
    if n=='lid':
        s,c=red_set(); f=flask(); f.rotation_euler=(0,0,math.radians(24)); camera((-.9,-3.6,3.55),(0,0,2.22),88,fstop=1.4); render(HERE+n+'.png',r(1080),r(1440),SPP)
    if n=='size':
        s,c=light_set('#e6e7ea'); f=flask(); camera((0,-9,2.5),(0,0,1.76),ortho=4.2); render(HERE+n+'.png',r(1080),r(1440),SPP)
    print(n,round(time.time()-t,1),'с',flush=True)

def video():
    W,H,S=594,1056,26
    s,c=red_set(); f=flask(); ease=lambda t:1-(1-t)**3
    def cam(loc,tar,lens,fs=None):
        o=bpy.context.scene.camera
        if o: bpy.data.objects.remove(o)
        return camera(loc,tar,lens,fstop=fs)
    for i in range(36):       # крупный план крышки, камера плывёт
        p=HERE+f'fr/a{i:03}.png'
        if os.path.exists(p): continue
        t=i/35; f.location=(0,0,0); f.rotation_euler=(0,0,math.radians(8+26*t)); cam((-1.5+1.1*t,-3.3-.3*t,3.75-.35*t),(0,0,2.25-.06*t),76,1.4); render(p,W,H,S)
    for i in range(48):       # поворот и наклон
        p=HERE+f'fr/b{i:03}.png'
        if os.path.exists(p): continue
        t=ease(i/47); f.location=(-.12*t,0,.06*t); f.rotation_euler=(0,math.radians(9*t),math.radians(-14-250*(1-t))); cam((0,-11,1.9),(0,0,2.1),92); render(p,W,H,S)
    print('ВИДЕО ГОТОВО',flush=True)

for n in sys.argv[2].split(","):
    video() if n == "video" else go(n)
