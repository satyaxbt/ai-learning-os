# Latihan opsional · Dari Video Referensi ke Rencana Produksi

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Pakai latihan kincir dan jam orisinal dalam paket. Untuk referensi lain, pastikan kamu memiliki hak melihat dan memproses klip. Jangan menyalin adegan, karakter atau desain khas.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Hitung dulu tanpa suara

Mulai dari contoh/versi-0.mp4 berisi kincir. Untuk klip lain gunakan MP4 berkecepatan frame tetap yang boleh kamu proses. Catat potongan di kolom masuk dan keluar_eksklusif. Mulai dari 0. Akhir shot sebelumnya sama dengan awal shot berikutnya. Kolom subjek dan kamera dipakai untuk rencana syuting baru.

Pilih Referensi latihan. Mulai dari Ulang. Perhatikan angka shot di pojok. Catat frame pertama tiap shot di shot.csv. Hitung selisih indeks dibagi 24.

Untuk klip sendiri jangan anggap semua gerakan cepat sebagai potongan. Periksa perubahan latar dan jarak kamera pada dua frame berurutan.


    npm install --prefix . --no-save playwright@1.66.1

Total 3 + 5 + 4 + 3 tepat 15 detik.

Gunakan batas keluar eksklusif agar tidak ada frame ganda.

## Cari unsur yang mengikat

Jeda di frame 71, 72, 191 dan 192. Tandai pusat kincir. Catat ukuran relatif dan arah putar. Lihat bagaimana detail baling-baling menggantikan latar di shot ketiga.

Jalankan perintah di bawah. bedah/durasi.csv dihitung dari fps file asli. Bandingkan 1-akhir-f71.png dengan 2-awal-f72.png. Cek enam PNG lainnya untuk menguji batas berikutnya. Kalau mengulang, pilih folder keluaran baru.


    node bedah.mjs contoh/versi-0.mp4 shot.csv bedah

Semua shot punya alasan masuk dan keluar.

Kalau arah meragukan, lacak satu ujung baling-baling selama enam frame.

## Ganti seluruh subjek

Klik Konsep baru. Kincir berganti jam dan bilah menjadi jarum. Ganti deskripsi lokasi dengan meja hangat. Simpan PNG di tengah setiap rentang.

Tambahkan sketsa posisi tripod, arah sumber cahaya dan jarak perpindahan jarum pada tiap baris daftar syuting.

Konsep bisa dikenali meski judul disembunyikan.

Perbesar petunjuk khas jam seperti angka atau jarum.

## Siapkan urutan pengambilan

Rekam posisi lebar dan penutup dalam setelan yang sama. Setelah itu dekati jam untuk dua insert. Sisakan satu detik sebelum dan sesudah tiap gerak sebagai bahan potong.

Urutkan kembali hasil dengan shot.csv. Periksa arah jarum sebelum mengganti ukuran.

Jika batas waktu berubah, ganti empat rentang pada DATA.batas di index.html. Untuk contoh jam 15 detik gunakan [0,3,8,12,15]. Cocokkan titik dorong kamera pada E(t,3,8) dan ubah DATA.detik jika durasinya berbeda. Contoh gambar mengasumsikan empat shot.

Nomor shot bisa ditelusuri ke tiap PNG.

Tambah kolom nama file jika kru sulit mencari potongan.

## Render 15 detik dan cek hasilnya

Render indeks 1 agar hasil menampilkan jam. Bila kamu ingin membuat ulang referensi kincir, gunakan node render.mjs 0 kincir.mp4 pada folder yang sama.

Putar MP4 dan bandingkan frame 128 dengan PNG yang kamu simpan lewat tombol Simpan PNG. Periksa tepi objek dan panjang jeda sebelum menyerahkan file.


    node render.mjs 1 hasil.mp4

Video berdurasi 15 detik. Cek jam tampil di empat potongan.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

Hasil dasar berupa MP4 tanpa audio, 1280 × 720 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Kirim shot.csv, empat sketsa PNG dan hasil.mp4 sebagai rancangan. Pisahkan hasil syuting nyata dari animatik.

Hasil bawaan lengkap ada di contoh/bedah dan contoh/versi-1.mp4. Bila hanya perlu bedah klip, tahap dua cukup dengan Node.js dan FFmpeg beserta ffprobe.
