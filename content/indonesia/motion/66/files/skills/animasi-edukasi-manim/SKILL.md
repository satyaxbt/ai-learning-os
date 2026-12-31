---
name: animasi-edukasi-manim
description: Periksa ketepatan geometris scene Manim Juring dan revisi urutan buktinya.
---
# Cara Bikin Animasi Edukasi Matematika dengan Manim

Utamakan klaim yang benar. Bedakan panjang busur tepat dan lebar horizontal berhingga.

## Baca sebelum mengubah

- juring.py
- requirements.txt
- BUKTI.md
- ARAH-GERAK.md
- timeline.csv memakai batas keluar eksklusif. Contoh berdurasi 450 frame pada 30 fps.

## Urutan kerja

1. Periksa arah pengindeksan atas dan bawah untuk jumlah sektor genap.
2. Jangan memakai scale atau pemampatan visual pada sektor selama perpindahan.
3. Render kelas Juring di 30 fps dan cek urutan teks. Laporkan bila simbol Unicode hilang.

## Pengujian

Putar sekali tanpa suara. Tanyakan apa arti busur kuning dan mengapa tinggi hanya mendekati r. Jika jawaban menyebut lebar tepat πr pada 20 juring, tambah waktu pembanding 12 versus 40 sektor sebelum rumus muncul.

Sertakan luas.mp4, source Python serta BUKTI.md. Bila siswa perlu jeda, sediakan frame akhir PNG atau putar ulang bagian penyusunan.

Jangan memublikasikan proyek, mengirim aset atau memakai kredit layanan lain. Laporkan nama file yang diubah, perintah yang benar-benar dijalankan dan bagian yang belum teruji.
