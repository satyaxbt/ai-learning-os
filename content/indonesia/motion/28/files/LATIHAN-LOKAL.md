# Latihan opsional · Video Undangan Pernikahan Sinematik

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Nama, alamat dan acara di demo fiktif. Minta pasangan mengonfirmasi penulisan nama, zona waktu, hari dan lokasi lewat satu catatan. Jangan kirim data asli ke layanan eksternal tanpa izin.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Buat satu sumber kebenaran

Isi konfirmasi.txt dengan ejaan resmi. Cocokkan tanggal dengan hari pada kalender, jam dengan zona waktu lokasi dan gedung dengan jalan lengkap. Jangan menyalin tautan peta yang belum dibuka.

Masukkan nilai ke nama, hari, jam, gedung dan alamat dalam DATA. Pertahankan teks CONTOH sampai draf disetujui.


    npm install --prefix . --no-save playwright@1.66.1

Setiap baris bisa dibandingkan dengan pesan pasangan.

Tampilkan tanda belum pasti pada catatan internal dan hentikan pengiriman.

## Bangun urutan baca

Buka index.html lalu pilih Muat acara.json. Pastikan muncul Data siap. Perhatikan nama di posisi y 504. Waktu masuk antara detik 3 dan 4. Alamat muncul pada detik 7–8. Sisakan sepuluh detik untuk membaca semua data.

Cek nama terpanjang pada lebar 360 piksel. Batas lebar nama 625 px pada video. Turunkan ukuran huruf dari 97 ke 84 jika terlalu rapat.

Jam dan tanggal bisa dibaca sekaligus.

Pisahkan gedung dari alamat jalan agar baris pendek.

## Batasi gerak ke tepi

Lihat kelompok tangkai di sudut atas dan bawah. Keduanya bergeser tipis. Nama, hari dan jam diam. Simpan PNG pada frame 300.

Tutup suara. Minta pembaca kedua menyalin kembali rincian dari layar HP tanpa melihat naskah asal.

Pindah ke f300 dengan penggeser dan tombol panah. Klik Simpan PNG. Namai kartu-draf.png. Bandingkan setiap baris dengan konfirmasi.txt.

Tidak ada daun menutup teks saat gerak mencapai puncak.

Kurangi panjang tangkai atau jarak antardaun.

## Minta dua persetujuan

Bandingkan hasil salinan pembaca kedua dengan konfirmasi.txt. Cek nama satu per satu lalu alamat dan jam. Setelah pasangan menyetujui, ubah disetujui dari false menjadi true tanpa tanda kutip di acara.json. Muat ulang file itu dan cek judul UNDANGAN PERNIKAHAN. Ambil PNG final pada f300.

Simpan versi final secara terpisah. Jangan menaruh nomor pribadi atau lokasi rumah di pratinjau publik.

Kedua persetujuan merujuk nomor file yang sama.

Setiap perubahan jam atau alamat perlu pemeriksaan ulang.

## Render 18 detik dan cek hasilnya

Simpan acara.json di samping render.mjs. Jalankan perintah berikut. Pastikan terminal menulis Memakai acara.json. Putar dari nol untuk memeriksa apakah nama dan tanggal sesuai draf yang disetujui.

Berhenti di detik 12,5. Cocokkan dengan kartu PNG final. Jika teks terpotong, singkat hanya rincian yang sudah disetujui. Ulangi konfirmasi sebelum membagikan hasil.


    node render.mjs 0 undangan.mp4

Video berdurasi 18 detik. Baca semua data pada detik 12 tanpa audio.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

Hasil dasar berupa MP4 tanpa audio, 720 × 1280 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Sertakan PNG lengkap dan teks acara untuk aksesibilitas. Cek berkas di HP penerima uji. Minta izin sebelum membagikan.

Untuk versi dengan suara pasangan yang direkam sendiri, simpan suara.wav sepanjang 18 detik lalu jalankan node suara.mjs undangan.mp4 suara.wav undangan-suara.mp4.
