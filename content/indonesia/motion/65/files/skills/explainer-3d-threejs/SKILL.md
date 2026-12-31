---
name: explainer-3d-threejs
description: Perbaiki scene eksplanasi kipas Three.js dan label yang diproyeksikan.
---
# Cara Bikin Video Explainer 3D dengan Three.js

Jangan mengubah kamera dan posisi model dalam revisi yang sama.

## Baca sebelum mengubah

- kipas.mjs
- studio.mjs
- render.mjs
- ARAH-GERAK.md
- timeline.csv memakai batas keluar eksklusif. Contoh berdurasi 240 frame pada 24 fps.

## Urutan kerja

1. Buktikan poros dan bilah menggunakan sumbu putar sama dalam kondisi terakit.
2. Uji f48, f139 dan f220. Pastikan garis penunjuk sesuai posisi dunia.
3. Lakukan ekspor hanya setelah uji bingkai dan laporkan durasi melalui ffprobe.

## Pengujian

Putar tanpa suara dan minta penonton menunjukkan komponen yang berputar serta arah aliran. Jika jawabannya hanya pelindung, tunda panah dan kurangi sudut kamera agar tepi bilah terlihat.

Sertakan aliran.mp4 dan scene sumber. Cantumkan penjelasan bahwa gerak udara bersifat ilustratif. Untuk revisi suara, ubah bunyi.mjs lalu jalankan node bunyi.mjs.

Jangan memublikasikan proyek, mengirim aset atau memakai kredit layanan lain. Laporkan nama file yang diubah, perintah yang benar-benar dijalankan dan bagian yang belum teruji.
