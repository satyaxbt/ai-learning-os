# Audit produksi film dan gerak, 31 Desember 2026

## Revisi jalur produksi

Panduan 1–5, 7 dan 26–28 memisahkan produksi nyata dari latihan. Kode lama tetap dapat dicoba lewat LATIHAN-LOKAL.md. Nomor 1 memuat ilustrasi peron, animatik lokal 45 detik dan daftar produksi sembilan shot. Nomor 62 menggunakan storyboard ilustratif, sepuluh shot dan sembilan sambungan. Tidak ada kredit generasi yang dibelanjakan. Nomor 36, 38 dan 40 sekarang diuji di [motion design](../id-motion-design/QA.md).

## Catatan uji latihan sebelum revisi

Lima belas panduan dengan 73 tahap dan 15 aplikasi HTML lokal diperiksa ulang. Nomor 1–6, 26–28, 36, 37 dan 39 menyelesaikan jalur lokal. Nomor 7 dan 40 melewati uji teknis sebagian. Nomor 30 tetap memerlukan akses eksternal. Tidak ada pembelian, publikasi, pembuatan klon suara, generasi musik atau pengiriman foto dan audio ke model.

## Cara mengulang

Dari folder site jalankan `node node_modules/tsx/dist/cli.mjs research/id-motion/validasi.ts` untuk mengecek skema, variabel dan keunikan prompt. Dari research/id-motion jalankan `node cek-hasil.mjs` untuk membaca seluruh berkas MP4 serta WAV di paket dan memeriksa urutan masukan antartahap. Berkas hasil.json menyimpan metadata 26 MP4 dan dua WAV. Keterangan yang dipakai di situs dan unduhan berada di audit.json.

Pengujian memakai Node.js 24.24, Chrome lokal melalui Playwright 1.66.1 yang sudah tersedia dan FFmpeg dengan ffprobe. Pengujian dimulai dari salinan berkas proyek di direktori terpisah. Instalasi npm dari internet tidak dijalankan. Skrip uji produksi berikut menulis ulang contoh. Gunakan salinan repositori yang bersih bila ingin mengulang.

- `node render-audit.mjs 1-0 4-0-1 5-0-1 6-0 7-0-1-2 26-0 27-0 28-0 36-0-1 37-0-1-2 39-0 40-0-1` menghasilkan 20 render utama. Nomor 1 dan 4 dirender ulang setelah memperbaiki posisi kartu dan menghilangkan judul latihan dari keluaran MP4.
- `node qa-visual.mjs` menguji impor gambar karakter, JSON, SVG, foto, CSV, pemutar audio, pemasangan tangkapan dan penyimpanan hasil. Dua WAV di nomor 39 berbeda. Impor rentang kata terbalik ditolak. Untuk nomor 30 audio yang dipakai berupa efek nonvokal.
- `node qa-files.mjs` menguji penggantian video dengan dan tanpa suara, penolakan panjang salah, pembuatan delapan PNG tepi, sampel MP3 uji 75 detik, dan delapan jalur penggabungan gambar dengan audio. Tes penolakan sengaja memicu pesan Panjang tambalan harus 49 frame. Skrip memastikan tidak ada keluaran salah.
- `node uji.mjs 1 2 3 4 5 6 7 26 27 28 30 36 37 39 40` menghasilkan 15 WebP dan sembilan cuplikan pendek bisu dari pemutar. Pemeriksaan memakai lebar 360 piksel, penggeser waktu, tombol keyboard, jeda dan mode. Sepuluh editor tambahan diuji pada lebar 320 piksel. Lihat cek-1.png, cerita-final.jpg dan batas-final.jpg.
- Untuk nomor 26 salin contoh/latar.mp4 ke samping render.mjs lalu jalankan `node render.mjs 0 latar-final.mp4` di salinan proyek. Latar gradasi empat detik dibuat lokal dengan FFmpeg, diulang dan dipotong menjadi 480 frame di belakang foto. Versi pertama memperlihatkan masalah kontras keterangan bawah. Penambahan bidang krem sudah dicek di cek-latar-final.jpg. Foto Douglas Perkins berasal dari [Coffee and white saucer](https://commons.wikimedia.org/wiki/File:Coffee_and_white_saucer.jpg), CC0.

## Batas pengujian

Aplikasi eksternal tidak dijalankan. Instruksi Runway Gen-4.5, Kling AI dan ElevenLabs berasal dari sumber pada masing-masing panduan. Foto latihan tidak membuktikan relasi afiliasi. Pemeriksaan nomor 27 memakai sumber Pemkot Semarang dan Marzuki untuk keterangan waktu, dengan ilustrasi grafis. Nomor 28 memakai data fiktif. Tiga tangkapan nomor 36 diambil dari salinan Prompt Lab lokal di 127.0.0.1 port 3211 lalu dipasang ulang lewat tiga PNG. Nomor 39 memakai efek suara sintetis. Nomor 40 memerlukan vokal orisinal pengguna untuk memeriksa kecocokan pendengaran.
