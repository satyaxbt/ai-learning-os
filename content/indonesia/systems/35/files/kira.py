"""KIRA 04 | sumber produk asli, Blender 5.2. Jalankan dari terminal dalam salinan baru."""
from pathlib import Path
from math import radians, pi, sin, cos
import bpy
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError("Pakai blender --background --factory-startup --python kira.py")
keluar=Path(__file__).resolve().with_name('kira.blend')
if keluar.exists():
    raise FileExistsError("Pakai folder baru agar proyek sebelumnya tetap aman.")
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
S.render.engine='BLENDER_EEVEE'
S.render.resolution_x=1280
S.render.resolution_y=720
S.render.resolution_percentage=100
S.render.image_settings.file_format='PNG'
S.render.image_settings.color_mode='RGB'
S.render.fps=25
S.frame_start=1
S.frame_end=150
S.render.filepath='//frames/kira-'
S.render.use_overwrite=False
S.render.use_file_extension=True
S.view_settings.view_transform='AgX'
S.view_settings.look='AgX - Medium High Contrast'
if hasattr(S,'eevee') and hasattr(S.eevee,'taa_render_samples'):
    S.eevee.taa_render_samples=24
S.world=bpy.data.worlds.new('Studio')
S.world.color=(0.32,0.31,0.29)

def bahan(nama,warna,kasar,logam=0):
    m=bpy.data.materials.new(nama)
    m.use_nodes=True
    shader=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    shader.inputs['Base Color'].default_value=(*warna,1)
    shader.inputs['Roughness'].default_value=kasar
    shader.inputs['Metallic'].default_value=logam
    return m

teal=bahan('Keramik | malam',(.014,.115,.12),.34,.08)
deep=bahan('Label | hijau gelap',(.005,.035,.039),.42)
karet=bahan('Silikon | merah bata',(.86,.058,.012),.54)
tutup=bahan('Lapis enamel | jingga',(.92,.145,.016),.29,.09)
metal=bahan('Baja | satin',(.60,.63,.66),.27,.84)
kuning=bahan('Kuningan | brushed',(.84,.445,.11),.35,.72)
putih=bahan('Cetak | gading',(.97,.87,.64),.45)
lantai=bahan('Cyclorama | pasir',(.73,.62,.45),.84)
def grup(nama,z):
    obj=bpy.data.objects.new(nama,None)
    S.collection.objects.link(obj)
    obj.empty_display_type='CIRCLE'
    obj.empty_display_size=.42
    obj.location.z=z
    return obj

A=grup('01 | WADAH',0)
B=grup('02 | CAKRAM SARINGAN',2.21)
C=grup('03 | CINCIN PERAPAT',2.335)
D=grup('04 | TUTUP',2.45)
def mesh(nama,v,f,mat,induk,smooth=True):
    data=bpy.data.meshes.new(nama)
    data.from_pydata(v,[],f)
    data.update()
    obj=bpy.data.objects.new(nama,data)
    S.collection.objects.link(obj)
    obj.parent=induk
    obj.data.materials.append(mat)
    for p in data.polygons:p.use_smooth=smooth
    return obj

def bubut(nama,profil,mat,induk,n=144,gelombang=0):
    v=[];f=[]
    for r,z in profil:
        for j in range(n):
            t=2*pi*j/n
            R=r+(gelombang*(.5+.5*cos(64*t)) if r>1.135 else 0)
            v.append((R*cos(t),R*sin(t),z))
    for i in range(len(profil)):
        k=(i+1)%len(profil)
        for j in range(n):
            a=(j+1)%n
            f.append((i*n+j,i*n+a,k*n+a,k*n+j))
    return mesh(nama,v,f,mat,induk)
def bulat(nama,r,z,d,mat,induk):
    return bubut(nama,[(r+d*cos(i*pi/10),z+d*sin(i*pi/10)) for i in range(20)],mat,induk)
def cakram(nama,r,z,h,mat,induk):
    bpy.ops.mesh.primitive_cylinder_add(vertices=144,radius=r,depth=h,location=(0,0,z))
    ob=bpy.context.object
    ob.name=nama;ob.parent=induk;ob.data.materials.append(mat)
    for p in ob.data.polygons:p.use_smooth=len(p.vertices)==4
    return ob

# Rongga dan sisi dalam dimodelkan agar mulut wadah terlihat saat terbuka.
bubut('Badan berongga',[(.001,.04),(1.06,.04),(1.13,.055),(1.19,.1),(1.215,.17),(1.22,.25),
 (1.22,1.925),(1.21,1.99),(1.17,2.06),(1.095,2.11),(1.08,2.14),(1.08,2.205),
 (1.07,2.21),(1.015,2.21),(1,2.2),(1,2.14),(1.035,2.08),(1.1,1.99),(1.1,.3),(1.06,.23),(.001,.23)],teal,A)
bulat('Kaki pelindung',1.061,.063,.061,deep,A)
bulat('Aksen bawah',1.217,.265,.012,kuning,A)
bulat('Aksen atas',1.215,1.901,.011,kuning,A)
bubut('Tekstur badan',[(1.214,.35),(1.222,.355),(1.222,.376),(1.222,.657),(1.220,.672),(1.215,.673)],teal,A,512,.016)
bulat('Leher baja',1.074,2.165,.021,metal,A)
# Potong lubang tembus pada satu cakram dengan satu Boolean.
plate=cakram('Saringan | 37 lubang',1.09,.046,.084,metal,B)
v=[];f=[];n=16
for radius,count in [(0,1),(.24,6),(.49,12),(.74,18)]:
    for j in range(count):
        t=2*pi*j/count
        x=radius*cos(t);y=radius*sin(t);start=len(v)
        for z in [-.05,.14]:
            v.extend([(x+.074*cos(2*pi*k/n),y+.074*sin(2*pi*k/n),z) for k in range(n)])
        f.append(tuple(start+k for k in reversed(range(n))))
        f.append(tuple(start+n+k for k in range(n)))
        for k in range(n):
            a=(k+1)%n
            f.append((start+k,start+a,start+n+a,start+n+k))
potong=mesh('Pemotong sementara',v,f,metal,B,False)
mod=plate.modifiers.new('Lubang','BOOLEAN')
mod.operation='DIFFERENCE';mod.object=potong;mod.solver='EXACT'
bpy.context.view_layer.objects.active=plate
bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.data.objects.remove(potong,do_unlink=True)
bev=plate.modifiers.new('Tepi aman','BEVEL');bev.width=.007;bev.segments=3
bulat('Lis saringan',1.056,.075,.034,kuning,B)
bulat('Cincin perapat',1.002,.046,.056,karet,C)
bubut('Enamel tutup',[(.001,0),(1.116,0),(1.151,.015),(1.159,.035),(1.159,.373),(1.152,.405),(1.128,.432),(1.092,.446),(.001,.446)],tutup,D)
bubut('Grip 64 alur',[(1.154,.08),(1.16,.087),(1.16,.102),(1.16,.30),(1.16,.316),(1.154,.322)],tutup,D,512,.027)
bulat('Aksen tutup',1.143,.023,.012,kuning,D)
bulat('Embos atas',.884,.445,.012,tutup,D)
cakram('Emblem atas',.215,.449,.018,kuning,D)

def teks(nama,isi,pos,tinggi,mat,induk,sudut,tebal=.001):
    data=bpy.data.curves.new(nama,'FONT')
    data.body=isi;data.align_x='CENTER';data.align_y='CENTER';data.size=tinggi
    data.extrude=tebal;data.bevel_depth=.001
    ob=bpy.data.objects.new(nama,data);S.collection.objects.link(ob)
    ob.parent=induk;ob.location=pos;ob.rotation_euler=sudut
    data.materials.append(mat)
    return ob
for i,char in enumerate("KIRA"):
    t=(i-1.5)*.26+.16
    teks('Huruf '+char,char,(1.225*sin(t),-1.225*cos(t),1.37),.464,putih,A,(pi/2,0,t))
for i,char in enumerate("04 / SPICE"):
    t=(i-4.5)*.069+.16
    teks('Seri '+str(i),char,(1.224*sin(t),-1.224*cos(t),1.044),.11,putih,A,(pi/2,0,t))
for i in range(3):
    t=(i-1)*.09+.16
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.034,location=(1.217*sin(t),-1.217*cos(t),1.718))
    pin=bpy.context.object;pin.parent=A;pin.data.materials.append(kuning)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0))
bpy.context.object.data.materials.append(lantai)
def arah(ob,pos):
    ob.rotation_euler=(Vector(pos)-ob.location).to_track_quat('-Z','Y').to_euler()
for nama,pos,daya,lebar,tinggi,warna in [
    ('Key kiri',(-4,-4,7.7),940,4.7,5.7,(1,.89,.73)),
    ('Refleksi tepi',(3.4,2.6,6.4),1240,1.1,5,(1,.95,.81)),
    ('Isi kanan',(4,-4,3.9),430,3,4,(.64,.82,1))]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    obj=bpy.context.object;obj.name=nama
    obj.data.energy=daya;obj.data.shape='RECTANGLE';obj.data.size=lebar;obj.data.size_y=tinggi
    obj.data.color=warna;arah(obj,(0,0,1.8))

def kunci(ob,prop,frame):ob.keyframe_insert(data_path=prop,frame=frame)
for ob,awal,akhir,jarak,putaran in [(D,12,47,2.81,58),(C,19,54,1.86,0),(B,26,61,.96,0)]:
    z=ob.location.z
    for f,skala in [(1,0),(awal,0),(akhir,1),(151-akhir,1),(151-awal,0),(150,0)]:
        ob.location.z=z+jarak*skala;ob.rotation_euler.z=radians(putaran*skala)
        kunci(ob,'location',f);kunci(ob,'rotation_euler',f)
bpy.ops.object.camera_add()
cam=bpy.context.object;cam.name='Kamera | orbit';cam.data.type='ORTHO';S.camera=cam
for f,angle,target,scale in [(1,-12,1.52,7.20),(12,-10,1.52,7.20),(29,0,2.09,9.8),(51,9,2.88,12.44),(75,15,2.88,12.44),(99,20,2.88,12.44),(122,12,2.09,9.8),(139,-7,1.52,7.20),(150,-12,1.52,7.20)]:
    t=radians(angle);cam.location=(15*sin(t),-15*cos(t),target+5.1)
    arah(cam,(0,0,target));cam.data.ortho_scale=scale
    kunci(cam,'location',f);kunci(cam,'rotation_euler',f);kunci(cam.data,'ortho_scale',f)
for n,f in [('Produk',1),('Tutup',12),('Perapat',19),('Saringan',26),('Baca label',62),('Rakit ulang',90),('Akhir',150)]:
    S.timeline_markers.new(n,frame=f)
# Label menjadi anak kamera. Animasi skala per grup memberi jeda baca.
def tinta(nama,warna):
    m=bpy.data.materials.new(nama)
    m.use_nodes=True
    nodes=m.node_tree.nodes
    s=nodes.new('ShaderNodeEmission');s.inputs['Color'].default_value=(*warna,1)
    out=next(n for n in nodes if n.type=='OUTPUT_MATERIAL')
    m.node_tree.links.new(s.outputs[0],out.inputs[0])
    return m
gelap=tinta('Tinta | gelap',(.006,.039,.045))
terang=tinta('Tinta | putih',(2.15,2.09,1.76))
for nama,i,side,z,p in [('04   TUTUP',0,-1,5.48,1.39),('03   PERAPAT',1,1,4.251,1.26),('02   SARINGAN',2,-1,3.22,1.29),('01   WADAH',3,1,1.26,1.42)]:
    g=grup('Label '+nama,0);g.parent=cam;g.location=(side*p,(z-2.88)*.947,-2)
    mat=terang if i<=1 else gelap
    judul=teks(nama,nama,(side*1.22,0,0),.294,mat,g,(0,0,0),0)
    judul.data.align_x='LEFT' if side>0 else 'RIGHT'
    mesh('Garis '+nama,[(.01*side,-.009,0),(.99*side,-.009,0),(.99*side,.009,0),(.01*side,.009,0)],[(0,1,2,3)],mat,g,False)
    cakram('Pin '+nama,.04,0,.002,mat,g)
    for f,a in [(1,0),(52+3*i,0),(58+3*i,1),(93-3*i,1),(99-3*i,0),(150,0)]:
        g.scale=(a,a,a);kunci(g,'scale',f)
S.frame_set(75)
bpy.ops.wm.save_as_mainfile(filepath=str(keluar))
