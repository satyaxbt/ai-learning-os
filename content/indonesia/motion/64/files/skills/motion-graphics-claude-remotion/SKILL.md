---
name: motion-graphics-claude-remotion
description: Gunakan saat mengubah identitas ARUS atau membuat varian logo melalui Remotion.
---
# Cara Bikin Motion Graphics dengan Claude Code dan Remotion

Bekerjalah dalam tiga putaran. Pertahankan hitungan frame dan nama komposisi Arus.

## Baca sebelum mengubah

- src/index.jsx
- bunyi.mjs
- package.json
- ARAH-GERAK.md
- timeline.csv memakai batas keluar eksklusif. Contoh berdurasi 300 frame pada 30 fps.

## Urutan kerja

1. Gambar titik, keping dan label sebagai lapisan terpisah. Dilarang memakai jam dinding untuk posisi.
2. Ubah satu dari amplitudo, stagger atau damping. Bandingkan f16, f92 dan f256.
3. Jalankan npm run suara bila cue berubah, lalu npm run render. Periksa jumlah frame dan titik saat merek terbaca.

## Pengujian

Putar sekali tanpa suara. Minta penonton menyebut nama acara dan menunjukkan ke mana pusaran pindah. Jika nama luput, kurangi skala Cangkang di akhir dan majukan masuknya wordmark enam frame.

Sertakan film.mp4, timeline.csv, public/efek.wav dan source. Simpan hasil sebelum meminta variasi baru.
Gunakan npm run still untuk mengambil f225. Lihat apakah jeda baca cukup di HP.

Jangan memublikasikan proyek, mengirim aset atau memakai kredit layanan lain. Laporkan nama file yang diubah, perintah yang benar-benar dijalankan dan bagian yang belum teruji.
