"""Produksi iklan soda KALA. Jalankan di Blender 5.2 dalam folder hasil ekstraksi."""
import bpy, math, random
from pathlib import Path
from mathutils import Vector
from math import sin,cos,radians,tau,pi
D=Path(__file__).resolve().parent
# Atur identitas sebelum sebuah adegan dibuat.
BRAND="KALA"
VARIAN="J E R U K    M E R A H"
FPS=24
LAST=216
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='BLENDER_EEVEE'
scene.render.resolution_x=1280
scene.render.resolution_y=720
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGB'
scene.render.image_settings.compression=12
scene.render.fps=FPS
scene.render.filepath="//bingkai/f"
scene.frame_start=1
scene.frame_end=LAST
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
scene.view_settings.exposure=0.1
if hasattr(scene,'eevee'):
    scene.eevee.taa_render_samples=8
world=scene.world=bpy.data.worlds.new("Pantulan studio")
world.use_nodes=True
world.node_tree.nodes.get("Background").inputs[0].default_value=(.28,.13,.19,1)
world.node_tree.nodes.get("Background").inputs[1].default_value=.42
def material(name,col,m=.0,r=.3,coating=0):
    s=bpy.data.materials.new(name); s.use_nodes=True
    p=s.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*col,1)
    p.inputs['Metallic'].default_value=m;p.inputs['Roughness'].default_value=r
    p.inputs['Coat Weight'].default_value=coating
    return s
body=material('Cat delima',(.46,.006,.026),.47,.27,.38)
lip=material('Aluminium',(.67,.68,.64),.80,.26)
deep=material('Bawah ring',(.058,.009,.018),.53,.22)
paper=material('Sablon vanila',(1,.79,.47),.04,.47)
orange=material('Tinta jingga',(1,.21,.014),.18,.28,.33)
salmon=material('Tinta persik',(.88,.142,.018),.07,.5)
pulp=material('Daging buah',(.56,.023,.002),.05,.68,.005)
floor=material('Panggung',(.132,.004,.027),.07,.67,.0)
water=material('Embun',(.49,.12,.12),.78,.115,.54)
def mat(o,m):
    o.data.materials.append(m)
    return o
def smooth(o):
    for p in o.data.polygons:p.use_smooth=True
    return o
def mesh(name,vs,faces,m,parent=None):
    d=bpy.data.meshes.new(name);d.from_pydata(vs,[],faces);d.update()
    o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.parent=parent
    return mat(o,m)
def empty(name,parent=None):
    o=bpy.data.objects.new(name,None);scene.collection.objects.link(o);o.parent=parent
    return o
def bevel(o,w=.012):
    b=o.modifiers.new('Sudut bundar','BEVEL');b.width=w;b.segments=3
    return o
def disc(name,r,z,h,m,parent):
    bpy.ops.mesh.primitive_cylinder_add(vertices=120,radius=r,depth=h,location=(0,0,z))
    o=bpy.context.object;o.name=name;o.parent=parent
    return bevel(mat(o,m),.009)
def ring(name,r,z,t,m,parent):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=128,minor_segments=12,location=(0,0,z))
    o=bpy.context.object;o.name=name;o.parent=parent
    return smooth(mat(o,m))
def pose(o,key,pos,rot):
    o.location=pos;o.rotation_euler=tuple(radians(a) for a in rot)
    o.keyframe_insert(data_path='location',frame=key);o.keyframe_insert(data_path='rotation_euler',frame=key)
rig=empty('01 • Kaleng')
def wrap(x,z,r=.835):
    return (r*sin(x/.83),-r*cos(x/.83),z)
def profile(points):
    vs=[];faces=[]
    for k,(z,r) in enumerate(points):
        for j in range(160):
            x=tau*j/160;vs.append((r*sin(x),-r*cos(x),z))
            if k:
                a=(k-1)*160+j;b=(k-1)*160+(j+1)%160
                faces.append((a,b,b+160,a+160))
    return smooth(mesh("Cangkang",vs,faces,body,rig))
profile([(-1.77,.683),(-1.735,.72),(-1.67,.774),(-1.61,.813),(-1.54,.83),(1.39,.83),(1.45,.82),(1.5,.798),(1.57,.753),(1.63,.71),(1.69,.70),(1.74,.703)])
for z in [-1.76,1.73]:
    ring("Bibir",.703,z,.038,lip,rig)
    disc('Pelat',.704,z-.008,.026,lip if z>0 else deep,rig)
ring('Kanal tutup',.61,1.745,.018,deep,rig)
ring('Garis tutup',.564,1.74,.012,lip,rig)
for z in [-1.48,-1.435,1.25]:
    ring('Lis label',.832,z,.005,paper,rig)
tab=ring('Pembuka',.151,1.789,.048,lip,rig);tab.scale=(.85,1.52,.55);tab.location.y=.105
disc('Paku',.06,1.779,.066,lip,rig)
def letter(text,z,sz,limit=1.85,heavy=False):
    bpy.ops.object.text_add()
    o=bpy.context.object;o.name="Label "+text
    d=o.data;d.body=text;d.size=sz;d.align_x='CENTER';d.align_y='CENTER'
    d.extrude=.001;d.resolution_u=14
    if heavy:d.offset=.003;d.space_character=1.08
    bpy.context.view_layer.update()
    f=min(1,limit/max(.001,o.dimensions.x))
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.subdivide(number_cuts=3)
    bpy.ops.object.mode_set(mode='OBJECT')
    for v in o.data.vertices:
        x,y,k=v.co
        v.co=wrap(x*f,z+y,.838+k)
    o.parent=rig;mat(o,paper)
letter(BRAND,.57,.68,1.62,True)
letter("S P A R K L I N G",1.02,.118)
letter(VARIAN,-1.13,.142,1.58)
letter("S O D A    •    3 3 0   m l",-1.335,.092,1.18)
# Lambang matahari tercetak langsung di permukaan melengkung.
for i in range(30):
    a=tau*i/30
    vs=[]
    for r,b in [(.115,a-.055),(.4+.12*(i%2),a-.085),(.4+.12*(i%2),a+.045),(.115,a+.065)]:
        vs.append(wrap(r*cos(b),-.373+r*sin(b),.852))
    o=mesh("Sinar",vs,[(0,1,2,3)],paper if i%3==0 else orange,rig)
    sub=o.modifiers.new('Pita','SUBSURF');sub.subdivision_type='SIMPLE';sub.levels=1
# Titik embun memakai satu mesh bersama.
rng=random.Random(33)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1)
dot=smooth(mat(bpy.context.object,water));dot.name="Titik studio";dot.hide_render=True;dot.hide_viewport=True
for j in range(245):
    a=rng.uniform(-2.2,2.2);z=rng.uniform(-1.43,1.36)
    if abs(a)<1.21 and .1<z<1.17 or (abs(a)<.9 and z<-.95):continue
    o=bpy.data.objects.new('Embun',dot.data);scene.collection.objects.link(o);o.parent=rig
    r=.006+.030*rng.random()**3;o.scale=(r,r,r*1.27)
    o.location=wrap(a*.83,z,.832)
for f,p,r in [(1,(0,0,2.18),(4,12,-54)),(46,(0,0,2.19),(-7,-9,-8)),(54,(0,.08,2.16),(-9,-12,-14)),(95,(0,0,2.44),(5,18,13)),(137,(0,0,2.09),(3,-7,-6)),(165,(0,0,1.80),(0,0,0)),(172,(0,0,1.86),(0,0,0)),(185,(0,0,1.80),(0,0,0)),(216,(0,0,1.80),(0,0,0))]:pose(rig,f,p,r)
# Jeruk berbentuk irisan, dengan daging bertekstur geometris.
def slice_rig(index,side):
    pivot=empty('02 • Irisan '+str(index))
    disc("Kulit",.84,0,.20,orange,pivot)
    disc("Daging putih",.794,.008,.204,paper,pivot)
    for n in range(10):
        a=n*tau/10;angles=[a+.018+(tau/10-.036)*j/12 for j in range(13)]
        vs=[(.09*cos(a+.28),.09*sin(a+.28),.116)]+[(.732*cos(q),.732*sin(q),.116) for q in angles]
        mesh("Segmen",vs,[tuple(range(14))],salmon if n%2 else pulp,pivot)
        for k in range(9):
            b=a+.05+.06*k
            mesh("Serat",[(r*cos(q),r*sin(q),.118) for r,q in [(.23+.092*(k%3),b),(.686,b+.018),(.60,b+.04)]],[(0,1,2)],orange,pivot)
    f=index*5
    for key,loc,rot in [(1,(side*6,2,1),(45,0,-30)),(55+f,(side*4,.9,1),(48,5,-22)),(90+f,(side*1.82,.35,2.28+side*.65),(58,12,31*side)),(127+f,(side*2.32,.55,1.58),(41,10,18*side)),(166+f,(side*1.49,.41,.54),(32,5,13*side)),(216,(side*1.49,.41,.54),(32,5,13*side))]:pose(pivot,key,loc,rot)
slice_rig(0,1);slice_rig(1,-1)
# Panggung melengkung tanpa garis horizon.
path=[(-45,0),(0,0),(2.1,0)]+[(2.1+3*sin(pi*k/40),3-3*cos(pi*k/40)) for k in range(1,21)]+[(5.1,18)]
vs=[(x,y,z) for y,z in path for x in [-40,40]]
back=smooth(mesh('Cyclorama',vs,[(2*k,2*k+1,2*k+3,2*k+2) for k in range(len(path)-1)],floor))
def aim(o,point):
    o.rotation_euler=(Vector(point)-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(name,p,color,power,w,h,target):
    d=bpy.data.lights.new(name,'AREA');o=bpy.data.objects.new(name,d);scene.collection.objects.link(o)
    o.location=p;d.color=color;d.energy=power;d.shape='RECTANGLE';d.size=w;d.size_y=h
    aim(o,target)
    return o
lamp('Softbox',(-4.2,-2.8,6.7),(1,.86,.74),630,2.5,4.3,(0,0,2))
lamp('Strip kiri',(-3.8,.9,3),(1,.34,.12),470,.65,5,(0,0,2))
lamp('Strip kanan',(4,1.35,3.8),(1,.7,.53),870,.74,5,(0,0,2))
lamp('Rim',(0,2.8,5.2),(1,.48,.09),950,3.5,1,(0,0,2))
lamp('Pantulan belakang',(0,1.7,3.3),(1,.17,.09),850,3,3,(0,5.1,3.3))
lamp('Atas',(0,-1.6,8.2),(1,.82,.63),430,3,3,(0,0,0))
def camera(name,start,end,k1,k2,lens):
    d=bpy.data.cameras.new(name);o=bpy.data.objects.new(name,d);scene.collection.objects.link(o)
    d.lens=lens;d.clip_start=.03
    for f,(pos,target) in [(start,k1),(end,k2)]:
        o.location=pos;aim(o,target)
        o.keyframe_insert(data_path='location',frame=f);o.keyframe_insert(data_path='rotation_euler',frame=f)
    mark=scene.timeline_markers.new(name,frame=start);mark.camera=o
    return o
scene.camera=camera('A • Cahaya',1,48,((-1.22,-4.8,3.62),(0,0,2.68)),((-.18,-5.6,3.28),(0,0,2.52)),68)
camera('B • Putar',49,136,((-.42,-10.9,4.73),(0,0,2.35)),((.22,-10.2,2.9),(0,0,2.12)),45)
camera('C • Tiba',137,216,((.19,-10.74,2.15),(0,0,1.99)),((0,-10.14,2.31),(0,0,1.80)),48)
lamp('Isi muka',(.2,-6.8,3),(1,.8,.68),145,4.8,3,(0,0,2))
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(D/"kala.blend"),compress=True)
