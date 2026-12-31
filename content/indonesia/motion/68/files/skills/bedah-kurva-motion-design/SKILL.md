---
name: bedah-kurva-motion-design
description: Analisis kurva dari file hasil pengukuran gerak satu objek.
---
# Cara Bedah Gerak Video Referensi dan Bikin Versi Sendiri

Pekerjaan ini memindahkan dinamika waktu ke komposisi baru. Jangan meniru desain, merek, audio atau aset referensi.

## Baca sebelum mengubah

- acuan.mp4
- bedah.py
- banding.py
- hasil/kurva.csv
- timeline.csv memakai batas keluar eksklusif. Contoh berdurasi 144 frame pada 24 fps.

## Urutan kerja

1. Verifikasi satu shot enam detik dengan warna terisolasi. Tolak hasil bila kamera bergerak atau warna target tertutup.
2. Hitung f minimum, 50 persen dan maksimum. Pisahkan observasi dari dugaan tentang spring.
3. Ubah fungsi baru saja untuk eksplorasi desain. Uji kurva tanpa clamping. Pastikan bahan asli tidak masuk hasil komersial.

## Pengujian

Putar versi perbandingan tanpa suara. Minta penonton menunjukkan kapan kedua objek mundur dan kapan melewati akhir. Jika hubungan waktunya lemah, kurangi jeda antarpanah sebelum mengubah kurva.

Untuk presentasi yang diizinkan, serahkan analisis.mp4 dan kurva.csv. Jika izin referensi hanya untuk studi internal, kirim arah-baru.mp4 saja.
Data latihan dihasilkan dari video orisinal. Jika ingin membangun ulang acuan, jalankan bedah.py di folder baru tanpa acuan.mp4.

Jangan memublikasikan proyek, mengirim aset atau memakai kredit layanan lain. Laporkan nama file yang diubah, perintah yang benar-benar dijalankan dan bagian yang belum teruji.
