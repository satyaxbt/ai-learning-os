# Latihan opsional · Dokumenter Pendek Sejarah Indonesia dengan AI

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Baca sumber A dari Pemkot Semarang dan B dari tulisan Irfanuddin Wahid Marzuki. Paket menyertakan naskah.txt dengan penanda waktu dan tautan. Tidak ada foto arsip yang disalin.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Catat yang betul-betul tertulis

Buka halaman A lalu cari 1753 dan 1894. Di B cari frasa rumah panggung dan rentang pemugaran. Buat empat kolom berisi pernyataan, sumber, letak kutipan dan tingkat kepastian.

Jangan menganggap dua teks otomatis independen. Kalau keduanya mengutip catatan yang sama, tulis hubungan itu. Jangan menebak tanggal lain dari bentuk atap.


    npm install --prefix . --no-save playwright@1.66.1

Tahun awal dan pemugaran menempati dua baris berbeda.

Kalau sumber tidak memuat klaim, hapus klaim dari narasi.

## Baca naskah pakai stopwatch

Untuk jalur tanpa mikrofon, baca DATA.teks di index.html. Setiap pasangan berisi detik masuk dan keterangan ringkas. Ikuti sembilan keterangan dari awal sampai dua rujukan penutup. Ubah hanya sesudah bahan sumbermu cek.

Buka naskah.txt. Bila perlu narasi, rekam suara sendiri dalam satu menit. Baca tahun dengan kata lengkap. Sisakan napas ketika kartu berganti pada detik 12, 26, 42 dan 53.

Dengarkan lagi tanpa gambar. Bedakan narasi dengan instruksi produksi. Jangan membacakan label sumber seperti A dan B sebagai bagian cerita.

Istilah pemugaran muncul jelas setelah cerita bangunan awal.

Pendekkan pertanyaan pembuka sebelum memotong penjelasan tahun.

## Bedakan ilustrasi dan bukti

Bandingkan frame 360 dan 755. Label ILUSTRASI SKEMATIS harus terbaca. Jangan gunakan sketsa ini untuk menentukan ukuran menara atau detail fasad.

Kalau menambahkan gambar buatan AI, tulis Rekonstruksi AI di sepanjang shot terkait. Jika menggunakan foto arsip dengan izin, sebutkan pemilik, tanggal dan kode koleksi pada shot tersebut.

Orang yang melihat satu frame tahu jenis gambarnya.

Tahan label pada satu posisi dengan kontras lebih tinggi.

## Cocokkan klaim dengan waktu

Putar dari awal. Pada detik 12 lihat sumber A dan B untuk bentuk awal. Pada detik 26 periksa sumber rentang pemugaran. Simpan PNG tiap kartu dan tautkan dengan paragraf naskah.

Cek nama kota dan gedung secara manual. Buka kedua tautan sebelum mengirim draf. Simpan status belum terkonfirmasi untuk rincian yang tak bisa diverifikasi.

Setiap pernyataan sejarah punya rujukan yang bisa dibaca.

Ganti detail lemah dengan pertanyaan yang jelas sebagai pertanyaan.

## Render 60 detik dan cek hasilnya

Buka naskah.txt dan pastikan kedua tautan tetap menyertai video. Jalankan perintah ini untuk menghasilkan video tanpa suara. Bila perlu narasi tambahan, gunakan langkah penggabungan di bagian pengiriman.

Periksa label ILUSTRASI SKEMATIS dan rentang 1894–1895 di frame 755. Lihat apakah teks bawah masih terbaca sesudah kompresi.

Periksa detik 18, 34 dan 48 saat audio dimatikan. Teks harus menjawab perbedaan dua tahun. Video utuh tanpa narasi tersedia di contoh/versi-0.mp4.


    node render.mjs 0 hasil.mp4

Video berdurasi 60 detik. Pastikan kartu 1894–1895 tidak disebut sebagai tahun awal.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

Hasil dasar berupa MP4 tanpa audio, 1280 × 720 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Sertakan naskah.txt dan dua tautan sumber. Jika suaramu sendiri berdurasi 60 detik dan disimpan sebagai suara.wav, gabungkan lalu periksa kembali suara terakhir.

node suara.mjs hasil.mp4 suara.wav dokumenter.mp4
