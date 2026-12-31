# Produksi motion design · 31 Desember 2026

Delapan proyek menghasilkan video penuh 1280 × 720, H.264 dan AAC. Total 41 tahap serta 38 shot. ID 38 tetap di content/indonesia/systems/38. Tujuh lainnya berada di content/indonesia/motion. Ringkasan untuk antarmuka ada di audit.json dan production.json.

## Yang dijalankan

| ID | Proyek | Pengujian | Revisi setelah melihat hasil |
|---|---|---|---|
| 36 | Prompt Lab | Tiga tangkapan aplikasi asli, 450 frame 30 fps | Ukuran judul diperbaiki dan panel akhir digeser agar hasil tidak menutupi teks. |
| 38 | Lima menu | 60 angka CSV, 420 frame 30 fps | Angka kategori yang berpapasan diredupkan. Sel Januari yang dikosongkan sebagai uji negatif ditolak. Dua menu pada Mei bernilai 92. |
| 40 | Enam kata | 450 frame 30 fps, enam cue dari CSV | Matahari dan pantulannya digeser supaya kata senja lebih kontras. Penggantian audio diperbaiki agar metadata tambahan FFprobe terbaca lewat JSON. Diuji memakai WAV efek lokal. |
| 64 | ARUS | 300 frame 30 fps, 42 elemen SVG di React | Tracking dan posisi pusaran diperbaiki di penutup. Sesi Claude Code berbayar tidak dijalankan. |
| 65 | Kipas aksial | Three.js WebGL 2 lewat Chrome dan Playwright, 240 frame 24 fps | Radius kamera 11,35 dan baseline y654 menghilangkan tabrakan nama pelindung. Panah mengilustrasikan arah saja. |
| 66 | Juring | Manim Community 0.22.1 Cairo, 450 frame 30 fps | Indeks sektor atas dibalik dan lintasan diberi pemisahan agar bentuk tidak bertumpuk. Rumus limit dijelaskan di BUKTI.md. |
| 67 | KALA | Blender 5.2.3 EEVEE, 216 PNG, 24 fps, render sekitar 201 detik pada GTX 1650 | Model dan lampu dibangun dengan script, empat uji still setiap revisi. Pantulan lantai, lebar label, pemetaan sinar dan lensa tengah diubah. |
| 68 | Jejak | Acuan buatan sendiri dibaca lagi sesudah encoding. 144 frame 24 fps | Posisi X minimum f20, titik tengah f42, overshoot 7,16% di f67. Perbandingan kedua memakai profil linear. |

Di setiap proyek, buka breakdown/CATATAN.md untuk gambar perbandingan. Gambar berasal dari frame kerja, bukan ilustrasi yang menggantikan render.

## Batas pengujian dan biaya

Komposisi React memakai Node.js 24.24, Remotion 4.0.553 dan React 19.2.3. Instalasi pengujian dipisah dari dependensi situs, dengan executable Chrome lokal untuk render CLI. Python 3.11.9 dipakai dalam virtual environment. FFmpeg dan ffprobe 8.1.2 dipakai untuk penyandian dan pemeriksaan. Tidak ada unggahan, transaksi, pemakaian kredit agen, pembuatan musik atau penggandaan suara. Efek klik, sapuan, desis dan benturan dibuat lokal dengan generator nonmusik. Perangkat, persetujuan klien, tanggapan penonton nyata dan akses organisasi lain belum diuji.

## Mengulang validasi

Dari site jalankan `node node_modules/tsx/dist/cli.mjs research/id-motion-design/uji.ts`. Dari research/id-motion-design jalankan `node links.mjs`, `node browser.mjs` dan `node cek-media.mjs`. Uji tautan membaca halaman sumber resmi, bukan menilai hak akun. Delapan video berhasil dibuka dan dicari ke sekitar 75% durasi di Chrome. Latihan HTML 36, 38 dan 40 diperiksa pada viewport 360 piksel. Pengukuran audio memperlihatkan puncak sampel di bawah 0 dBFS dan audio tidak kosong.

Berkas hasil-validasi.json, hasil-browser.json, hasil-audio.json dan hasil-link.json menyimpan hasil. ESLint terarah dan pemeriksaan TypeScript uji.ts lulus. Skrip terbit-lokal.mjs dan banding.mjs merupakan alat produksi internal yang membaca render perantara dalam qa/. Untuk membuat video dari ZIP, gunakan perintah khusus pada guide dan ARAH-GERAK.md. Tidak ada perubahan atau langkah build global situs di bagian kerja ini.
