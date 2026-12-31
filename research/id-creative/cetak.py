# Render dua warna kemasan. Blender 5.2 --background --factory-startup --python cetak.py
import bpy, os, math, random
from mathutils import Vector
from math import sin,cos,pi
R = random.Random(407)
base = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=24
scene.cycles.max_bounces=4
scene.cycles.use_denoising=True
scene.render.resolution_x=1250
scene.render.resolution_y=1250
scene.render.resolution_percentage=100
scene.render.threads_mode='FIXED'
scene.render.threads=6
scene.view_settings.view_transform='AgX'
try:scene.view_settings.look='AgX - Medium High Contrast'
except:pass
scene.world=bpy.data.worlds.new('langit')
scene.world.color=(.5,.54,.66)
def mat(n,color,metal,rough,pic=None):
 m=bpy.data.materials.new(n)
 m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*color,1)
 bs.inputs['Metallic'].default_value=metal
 bs.inputs['Roughness'].default_value=rough
 if pic:
  teks=m.node_tree.nodes.new('ShaderNodeTexImage')
  teks.image=bpy.data.images.load(os.path.join(base,pic+'.png'))
  m.node_tree.links.new(teks.outputs['Color'],bs.inputs['Base Color'])
 return m
chrome=mat('aluminium',(.82,.87,.94),.91,.27)
dark=mat('recess',(.1,.13,.16),.95,.23)
floor=mat('lantai',(1,.185,.055),0,.54)
drop=mat('embun',(.925,.945,.985),0,.09)
drop.node_tree.nodes.get('Principled BSDF').inputs['Transmission Weight'].default_value=1.0
def place(o,parent,m):
 if parent:o.parent=parent
 o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def tor(parent,z,r,t,m,x=0,y=0):
 bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=128,minor_segments=12,location=(x,y,z))
 return place(bpy.context.object,parent,m)
def disk(p,z,r,t,m):
 bpy.ops.mesh.primitive_cylinder_add(vertices=128,radius=r,depth=t,location=(0,0,z))
 o=place(bpy.context.object,p,m)
 bevel=o.modifiers.new('Lembut','BEVEL');bevel.width=.016;bevel.segments=3
 return o
def tin(key,x,y,z,angle,rot):
 m=mat(key,(1,1,1),.15,.37,key)
 root=bpy.data.objects.new(key,None);scene.collection.objects.link(root)
 root.location=(x,y,z);root.rotation_euler=(.10,angle,rot)
 profile=[(.82,-1.81),(.86,-1.79),(.89,-1.73),(.99,-1.65),(1,-1.60),(1,1.46),(.99,1.55),(.96,1.61),(.88,1.74),(.87,1.8)]
 n=160
 pts=[(r*sin(i/n*2*pi-pi),-r*cos(i/n*2*pi-pi),h)for r,h in profile for i in range(n+1)]
 faces=[(i,i+1,i+n+2,i+n+1)for i in range((len(profile)-1)*(n+1))if i%(n+1)!=n]
 mesh=bpy.data.meshes.new('label');mesh.from_pydata(pts,[],faces);mesh.update()
 uv=mesh.uv_layers.new()
 for loop in mesh.loops:
  k=loop.vertex_index; uv.data[loop.index].uv=(k%(n+1)/n,(pts[k][2]+1.81)/3.61)
 o=bpy.data.objects.new('kemasan',mesh);scene.collection.objects.link(o);place(o,root,m)
 disk(root,1.795,.86,.048,chrome);tor(root,1.84,.875,.051,chrome);tor(root,1.823,.78,.019,dark)
 disk(root,-1.8,.83,.04,chrome);tor(root,-1.8,.83,.032,chrome)
 t=tor(root,1.833,.27,.035,dark,0,-.31);t.scale.x=.81
 t=tor(root,1.874,.19,.068,chrome,0,.21);t.scale.y=1.49; t.scale.z=.5
 disk(root,1.868,.092,.06,chrome)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1)
 a=place(bpy.context.object,root,drop)
 for i in range(135):
  obj=a if i==0 else a.copy()
  if i:scene.collection.objects.link(obj)
  q=R.uniform(-1.52,1.5);h=R.uniform(-1.55,1.46);r=R.uniform(.009,.033)
  obj.scale=(r,r,r*1.08);obj.location=(1.003*sin(q),-1.003*cos(q),h)
tin('nipis',-1.21,-.62,2.34,-.2,.08)
tin('beri',1.24,.67,2.57,.195,-.06)
bpy.ops.mesh.primitive_plane_add(size=100)
place(bpy.context.object,None,floor)
target=Vector((0,0,2.22))
def aim(o):o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
def lamp(x,y,z,w,size,c,sy):
 bpy.ops.object.light_add(type='AREA',location=(x,y,z));o=bpy.context.object
 o.data.energy=w;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=sy;o.data.color=c;aim(o)
lamp(-5,-3,8,920,2.2,(1,.96,.83),4.8)
lamp(4,-2,4,260,1.4,(.91,.94,1),5.5)
lamp(0,3,7,840,3,(1,.76,.57),2.4)
bpy.ops.object.camera_add(location=(0,-10,6.7));cam=bpy.context.object;aim(cam);cam.data.type='ORTHO';cam.data.ortho_scale=6.20;scene.camera=cam
scene.render.filepath=os.path.join(base,'produk.png')
bpy.ops.render.render(write_still=True)