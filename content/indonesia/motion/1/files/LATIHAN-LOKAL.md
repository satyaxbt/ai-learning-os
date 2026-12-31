# Latihan opsional · Film Pendek Anime dengan Karakter yang Konsisten

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Siapkan dua tokoh ciptaanmu dan satu alasan mereka menunggu kereta. Contoh memakai Lara dan Bima. Jangan pakai tokoh serial yang sudah ada.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Kunci identitas dua penumpang

Putar contoh/versi-0.mp4. Tulis masalah kecil yang selesai dengan satu benda. Dalam cerita ini Bima kehilangan kartu dan Lara menyuruhnya membalik karcis bioskop. Buka dialog.srt untuk melihat kapan setiap kalimat muncul.

Buka DATA. bajuA memakai #eda932, bajuB #469ba1 dan tas Lara #28465d. Catat warna jepit, arah tali dan tinggi bahu. Ambil PNG di frame 115.

Lihat fungsi tokoh. Letak tas dihitung dari badan, jadi tas ikut bergeser saat tokoh pindah.


    npm install --prefix . --no-save playwright@1.66.1

Kedua kaki bertumpu pada lantai yang sama di peron.

Hitung posisi kepala dari posisi kaki dikurangi tinggi karakter. Jangan menyamakan koordinat kepala.

## Bagi kejadian jadi tiga ruang baca

Tonton 0–13 detik untuk mengenalkan peron, 13–25 untuk melihat jepit dan tatapan, lalu 25–45 untuk gerbong. Potong langsung. Sisakan delapan detik terakhir untuk kalimat penutup.

Tandai Lara tetap di kiri. Latar jingga datang dari belakang, warna pakaian tetap.

Cari dialog di dalam DATA. Setiap baris berisi detik mulai, detik selesai dan teks pendek. Ubah satu kalimat dulu lalu muat ulang. Sisakan jeda antarkalimat dan gunakan awalan Lara atau Bima untuk menentukan mulut yang bergerak. Salin perubahan ke dialog.srt bila ingin mengirim naskah terpisah.

Perubahan latar terbaca meski teks ditutup.

Perjelas garis jendela dan bangku sebelum menambah efek transisi.

## Tes pose di titik potong

Jeda lalu pakai panah pada penggeser untuk membandingkan frame 311 dan 312, kemudian 599 dan 600. Simpan gambar di setiap sisi. Cek jepit ganda serta warna tas.

Kalau mencoba variasi AI, unggah hanya PNG yang sudah disetujui dan minta satu gambar per sudut. Bandingkan dengan kartu tokoh.

Bandingkan detik 20 dan 24. Karcis krem di tangan Bima harus berganti sisi jadi kartu hijau. Ubah waktu balik lewat E(t,22,23) bila kalimat Lara berubah. Pastikan kartu tidak menutupi muka.

Perubahan skala tidak mengubah urutan tinggi atau menukar warna.

Kembalikan variabel b pada tokoh yang tertukar dan uji lagi hanya potongan itu.

## Jaga gerak sesudah pindah tempat

Periksa kecepatan gedung di belakang jendela. Geser dari detik 28 ke 33. Gedung harus bergeser lebih cepat daripada latar di peron.

Baca kalimat terakhir satu kali sebelum video berakhir. Pastikan pergantian warna kartu di detik 23 sudah terbaca dan senyum terlihat saat mereka masuk gerbong.

Latar bergerak sementara posisi penumpang stabil.

Batasi perubahan koordinat tokoh sebelum gerbong muncul.

## Render 45 detik dan cek hasilnya

Jalankan perintah berikut di folder yang berisi index.html. Biarkan terminal terbuka sampai muncul 1080 frames. Untuk menghasilkan versi kedua, simpan hasil lebih dulu dengan nama berbeda.

Putar MP4 dan bandingkan frame 115 dengan PNG yang kamu simpan lewat tombol Simpan PNG. Periksa tepi objek dan panjang jeda sebelum menyerahkan file.


    node render.mjs 0 hasil.mp4

Video berdurasi 45 detik. Bandingkan penanda kedua tokoh di frame 115 dan 680.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

Hasil dasar berupa MP4 tanpa audio, 1280 × 720 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Lampirkan empat PNG sambungan dan teks penutup. Kalau menambah suara, pakai rekaman suasana milikmu.

Kalimat sudah ada di layar. Jangan menumpuk dialog.srt lagi. Untuk versi bersuara, rekam dialog dan suasana milikmu sepanjang 45 detik ke suara.wav lalu jalankan node suara.mjs hasil.mp4 suara.wav film.mp4.
