---
name: lirik-ikuti-vokal
description: Ubah animasi huruf berdasarkan timing enam kata orisinal.
---
# Cara Bikin Kinetic Typography yang Mengikuti Suara

Baca CSV dan source. Jangan menulis kata atau nada baru.

## Baca sebelum mengubah

- waktu.csv
- src/index.jsx
- siapkan.mjs
- suara.mjs
- timeline.csv memakai batas keluar eksklusif. Contoh berdurasi 450 frame pada 30 fps.

## Urutan kerja

1. Verifikasi urutan frame pada 30 fps dan pertahankan jeda alami.
2. Bandingkan baseline kata ketiga serta kontras kata terakhir sebelum mengubah palet.
3. Uji node siapkan.mjs lalu npm run render. Jangan melaporkan hasil uji audio bila hanya mendapat gambar.

## Pengujian

Tanyakan kata mana yang membentuk jembatan dan mana yang menyusut. Jika penonton hanya ingat warna, hilangkan efek pada kata sebelum jembatan dan tambah waktu baca sesudahnya.

Simpan waktu.csv dan MP4 final. Sertakan teks dalam file terpisah. Jangan menyertakan rekaman mentah di paket publik tanpa izin.

Jangan memublikasikan proyek, mengirim aset atau memakai kredit layanan lain. Laporkan nama file yang diubah, perintah yang benar-benar dijalankan dan bagian yang belum teruji.
