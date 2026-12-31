"""Jalankan melalui Blender dalam mode background setelah membuka salinan proyek."""
import bpy
from math import isclose

s = bpy.context.scene
assert bpy.app.background, "Buka sebagai proses terpisah"
assert s.camera and isclose(s.camera.data.lens,57,abs_tol=.01), "Lensa berubah"
assert max(abs(a-b) for a,b in zip(s.camera.location,(0,-6.4,3.4)))<.001, "Posisi kamera berubah"
lamps = sorted(round(o.data.energy) for o in s.objects if o.type=='LIGHT' and not o.hide_render)
assert lamps==[250,580], "Lampu berbeda"
assert (s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage)==(1080,1080,100)
assert s.render.engine=='CYCLES' and s.cycles.samples==32
for nama,z in [('Badan',.95),('Tutup',2.05)]:
    assert abs(s.objects[nama].location.z-z)<.0001
    assert len(s.objects[nama].data.materials)==1
print("LULUS | kamera 57 mm | lampu 250 dan 580 | 1080 persegi | 32 sampel")
