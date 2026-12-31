# Jalankan sebagai proses baru dari terminal. Jangan jalankan dalam berkas kerja.
import sys
from pathlib import Path
import bpy
from mathutils import Vector
if not bpy.app.background:
    raise RuntimeError("Gunakan proses terpisah dengan --background.")
pilihan=sys.argv[-1]
warna={"laut":(0.018,0.15,0.125,1),"bata":(0.48,0.07,0.025,1)}
if pilihan not in warna:
    raise ValueError("Pilih laut atau bata")
folder=Path(__file__).resolve().parent / ("studio-"+pilihan)
folder.mkdir()
scene=bpy.context.scene
for obj in scene.objects:
    obj.hide_render=True
def bahan(nama,rgba):
    m=bpy.data.materials.new(nama)
    m.use_nodes=True
    node=next(n for n in m.node_tree.nodes if n.type=="BSDF_PRINCIPLED")
    node.inputs["Base Color"].default_value=rgba
    node.inputs["Roughness"].default_value=0.38
    bpy.context.object.data.materials.append(m)
for nama,r,h,z,c in [("Badan",.72,1.9,.95,warna[pilihan]),("Tutup",.68,.32,2.05,(.06,.045,.04,1))]:
    bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=h,location=(0,0,z))
    obj=bpy.context.object
    obj.name=nama
    bev=obj.modifiers.new("Tepi","BEVEL")
    bev.width=.05
    bev.segments=5
    bahan(nama,c)
bpy.ops.mesh.primitive_plane_add(size=100)
bahan("Lantai",(.55,.36,.24,1))
def arah(obj):
    obj.rotation_euler=(Vector((0,0,1.1))-obj.location).to_track_quat("-Z","Y").to_euler()
for posisi,daya in [((-3,-4,5),580),((3,2,4),250)]:
    bpy.ops.object.light_add(type="AREA",location=posisi)
    l=bpy.context.object
    l.data.energy=daya
    l.data.size=3.5
    arah(l)
bpy.ops.object.camera_add(location=(0,-6.4,3.4))
scene.camera=bpy.context.object
scene.camera.data.lens=57
arah(scene.camera)
scene.render.engine="CYCLES"
scene.cycles.samples=32
scene.render.resolution_x=scene.render.resolution_y=1080
scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.filepath=str(folder/"hasil.png")
bpy.ops.wm.save_as_mainfile(filepath=str(folder/"studio.blend"))
bpy.ops.render.render(write_still=True)
