# Pemeriksaan aset Si Lentera

## Jalur kaku

Pada sketsa 500 piksel, lebar profil badan dari atas adalah 116, 131, 147 dan 162. Posisi tiap sisi dibagi 240 untuk menghasilkan jarak dari garis pusat. Mulai dari kedalaman 105 lalu bandingkan dengan 90. Jangan mengubah lebar dan kedalaman sekaligus jika sedang mencari sumber tabrakan lengan.

## Jalur Meshy ke Blender

1. Siapkan model uji dari A-pose tanpa dudukan. Simpan link tugas, lisensi, biaya dan berkas sumber. Hindari mengunggah gambar klien tanpa izin.
2. Lihat dari bawah. Jika sepatu menyatu dengan tanah, hapus bidang ekstra dan tutup lubang sebelum rig.
3. Pastikan sendi panggul, bahu dan leher mengikuti pusat rotasi sebenarnya. Uji lengan terangkat dan lutut menekuk.
4. Untuk mesh lentur, bandingkan weight kiri dan kanan. Gerak lengan tidak boleh menarik badan. Hindari deformasi visor.
5. Simpan Idle, Walk dan Run sebagai klip terpisah. Untuk controller yang memindahkan karakter, ekspor gerak di tempat. Periksa nama klip sesudah impor GLB.

## Tanda lulus

| Pose | Dilihat dari | Kriteria |
| --- | --- | --- |
| Diam | Depan | Kaki sejajar dan mata terlihat |
| Jalan | Samping | Lengan dan kaki berlawanan fase |
| Lari | Belakang | Tangan tidak menembus pinggang |
| Berhenti | Samping | Tidak ada gerak maju sesudah tombol dilepas |
