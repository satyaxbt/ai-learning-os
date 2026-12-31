# Robot 2D untuk tangkapan jendela

1. Aktifkan kamera pribadi di 127.0.0.1 setelah membaca izin. Cek ekspresi netral dengan tes-kamera.csv.
2. Klik Mode panggung. Frame menyisakan robot dan latar hijau. Gunakan tangkapan jendela aplikasi siaran milikmu untuk mengambil hanya area robot. Jangan pilih seluruh desktop.
3. Jika memakai chroma key, sampel latar #19ee61. Naikkan toleransi bertahap sambil memeriksa warna mata. Perekaman mikrofon terpisah dan tidak dibutuhkan oleh pelacak.
4. Uji lima belas detik secara lokal sebelum siaran. Periksa kedipan, mulut, latensi, garis hijau di tepi dan perilaku saat wajah hilang. Jangan anggap uji ini sebagai izin publikasi.
5. Tekan Esc atau klik ganda avatar untuk kembali. Pilih Hentikan. Indikator kamera harus padam sebelum menutup server.

## Pemetaan yang bisa diganti

Mulut menggunakan jawOpen × 160 yang dibatasi slider hingga 100. Kedipan memakai rata-rata eyeBlinkLeft dan eyeBlinkRight pada kedua mata. Kemiringan dibaca dari koordinat mata nomor 33 dan 263. Pemetaan ini tidak mendukung kedipan sebelah atau rotasi kepala penuh. Ubah satu pengali pada salinan index.html, bandingkan sepuluh ulangan lalu kembalikan jika ekspresi netral ikut berubah.
