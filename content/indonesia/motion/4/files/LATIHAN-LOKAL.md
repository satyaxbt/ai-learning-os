# Latihan opsional · Perbaikan Satu Adegan Tanpa Mengulang Seluruh Video AI

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Untuk latihan pakai simulasi gelas. Untuk footage sendiri siapkan dua file 1280 × 720 pada 24 fps. asal.mp4 harus delapan detik. isi.mp4 harus tepat dua detik, tanpa suara, dengan framing sama.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Cari dua tepi yang aman

Untuk hasil cepat, pakai contoh/versi-0.mp4 sebagai asal dan contoh/isi.mp4 sebagai pengganti. Langsung jalankan perintah tahap lima dengan dua nama itu sebagai argumen pertama dan kedua. Jalur ini cukup dengan Node.js, FFmpeg dan ffprobe. Gunakan pemasangan Playwright untuk membuat ulang kedua sumber dari gambar.

Klik Rusak. Geser dari frame 70 ke 74 lalu 118 ke 121. Catat interval penggantian 72 sampai 119. Frame 120 sudah berada di luar interval. Simpan dua tepi sebelum mengubah apa pun.


    npm install --prefix . --no-save playwright@1.66.1

Terdapat tepat 48 frame di tengah.

Kalikan detik dengan 24 dan jangan menghitung frame 120 dua kali.

## Cocokkan gambar pengganti

Klik Tambalan di frame 98. Cek posisi gagang dan bayangan terhadap meja. Untuk bahan nyata, pilih pengambilan kedua yang mempertahankan latar. Potong bagian yang menghubungkan posisi awal dan akhir.

Kalau memakai gambar acuan AI, kirim kedua tepi dan minta deskripsi pengganti. Pakai hanya take yang sudah diperiksa.

Untuk footage sendiri, pilih klip berfps tetap yang menyisakan sekurangnya satu frame di masing-masing sisi. Periksa kedua file dengan ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,avg_frame_rate,sample_aspect_ratio asal.mp4 dan ulangi untuk take kedua. Samakan ukuran, rasio piksel dan fps sebelum memotong.

Objek tidak meloncat ketika dilihat bergantian.

Coba take dengan gerak lebih lambat dan sesuaikan titik masuknya.

## Cari perbedaan yang menyebar

Klik Tumpuk pada frame 98. Warna ungu memperlihatkan gambar kedua. Tepi yang menjauh di tengah menandai distorsi. Cek lagi 71 dan 120. Kedua kontur harus kembali berimpit.

Pada kedua batas tidak ada loncatan posisi.

Jika latar bergeser, cari titik masuk baru sebelum membuat transisi.

## Siapkan sambungan di footage sendiri

Untuk mencoba langkah ini dengan contoh lokal, buat asal.mp4 memakai node render.mjs 0 asal.mp4 dan buat bersih.mp4 memakai node render.mjs 1 bersih.mp4. Jalankan perintah berikut untuk menyiapkan isi.mp4.

Contoh dimulai pada detik 3 dan membutuhkan 120 − 72 = 48 frame. Untuk bahan sendiri ganti nilai -ss dengan waktu awal yang pas di take bersih dan -frames:v dengan jumlah frame pengganti. Pastikan isi.mp4 tidak mengandung bagian di luar rentang.


    ffmpeg -n -ss 3 -i bersih.mp4 -frames:v 48 -an -c:v libx264 -pix_fmt yuv420p isi.mp4

isi.mp4 berdurasi dua detik.

Hentikan jika resolusi atau laju frame tak cocok.

## Sambungkan dua video tanpa mengubah durasi

Pakai nama file yang dibuat tahap empat. Angka 72 termasuk penggantian, angka 120 menjadi frame pertama dari klip lama yang dipakai lagi. Skrip menolak hitungan yang salah. Jalur audio pertama dari video asal dipakai jika tersedia.

Buka sambungan.mp4. Periksa frame 71, 72, 119 dan 120. Bandingkan bibir gelas, gagang dan pantulan di setiap batas. Cek dengan ffprobe -v error -select_streams v:0 -show_entries stream=duration,nb_frames sambungan.mp4.


    node tambal.mjs asal.mp4 isi.mp4 72 120 sambungan.mp4

Contoh tetap 8 detik dan 192 frame. Label mode hanya muncul di halaman latihan.

Jika jumlah frame tidak pas, potong ulang isi.mp4. Jika warna meloncat, samakan cahaya dan keseimbangan putih kedua take.

Kirim sambungan.mp4 dan catatan rentang. Bandingkan dengan contoh/sambungan.mp4. Skrip mengodekan ulang video H.264 dan mempertahankan jalur suara pertama sebagai AAC bila tersedia.

Kalau batas berkedip, cek kembali arah gerak gagang sebelum mengubah panjang tambalan. Jangan mengganti suara asli dengan suara take pengganti.
