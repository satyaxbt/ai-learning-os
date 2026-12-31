# Latihan opsional · Gerakan Kamera Sinematik untuk Video AI

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Siapkan satu barang yang bergerak dan dua lapis latar. Demo memproyeksikan titik ruang ke layar. Objek digambar datar, jadi sisi belakang gerobak tidak pernah dibuat.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Tandai jarak depan dan belakang

Putar contoh/versi-0.mp4, versi-1.mp4 dan versi-2.mp4. Pilih satu tujuan, misalnya membaca nama gerobak selama enam detik. Ganti DATA.pasar di index.html dengan teks pendek milikmu lalu simpan dan muat ulang.

Lihat fungsi proy. Lampion dekat di z 5, gerobak z 7 dan kios di z 10 sampai 18. Simpan frame pertama dari setiap mode. Cek tulisan pada papan.

Pakai warna biru gelap untuk malam dan aksen merah tetap pada gerobak.


    npm install --prefix . --no-save playwright@1.66.1

Posisi gerobak bisa diikuti tanpa mengandalkan judul.

Kurangi ukuran lampion sebelum mengubah lintasan.

## Uji kamera mendekat

Putar mode Mendekat. Selama enam detik kamera maju dua unit. Fokus visual di papan, horizon tetap. Bandingkan roda pada detik 1 dan 5.

Gunakan satu gerak per uji. Perbesar seluruh gambar hanya bila memang menginginkan zoom digital.

Ukuran gerobak bertambah tanpa menutupi seluruh kios.

Turunkan faktor p dikali 2 menjadi 1,2.

## Bedakan orbit dan mengikuti

Jeda di frame 58, pilih Mengorbit. Sudut bergerak dari sekitar minus 36° ke plus 36°. Amati lampion dekat lebih dulu, lalu garis kios.

Pilih Mengikuti di waktu yang sama. X kamera meniru perpindahan gerobak sebesar 1,7 unit. Pusat gerobak bertahan saat kios melintas.

Di mode Mengikuti papan cenderung tetap di tengah.

Samakan perpindahan kamera dengan subjek dan pertahankan kedalaman 7.

## Pilih satu alasan gerak

Simpan PNG di detik 1, 3 dan 5 dari tiap mode. Tutup keterangannya. Untuk membaca papan pilih Mengikuti. Untuk memperkenalkan pasar coba Mengorbit.

Uji pada lebar layar HP. Cek bagian roda, ruang di depan dan nama gerobak.

Jalankan node render.mjs 0 maju.mp4 lalu node render.mjs 1 orbit.mp4. Bandingkan kedua file pada detik ketiga. Catat di kamera.csv gerak mana yang menjaga papan tetap utuh. Tahap terakhir menghasilkan opsi ketiga.

Nama terbaca tanpa menghentikan video.

Batasi rotasi bila objek depan lewat terlalu cepat.

## Render 6 detik dan cek hasilnya

Simpan index.html lalu jalankan perintah di bawah dari foldernya. Angka setelah render.mjs memilih versi, mulai dari 0. Tiap frame digambar lagi pada 24 fps, jadi hasil ekspor tidak bergantung pada lancarnya pratinjau.

Putar MP4 dan bandingkan frame 58 dengan PNG yang kamu simpan lewat tombol Simpan PNG. Periksa tepi objek dan panjang jeda sebelum menyerahkan file.


    node render.mjs 2 ikuti.mp4

Video berdurasi 6 detik. Periksa papan tetap terbaca saat gerobak bergerak.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

## Uji gerak pilihan di Runway bila ada kredit

Di halaman lokal pilih Mengikuti, klik Ulang, centang Sembunyikan judul lalu Simpan PNG. Bisa juga gunakan contoh/awal.png. Pastikan hak mengunggah gambar dan hapus data pribadi.

Di Runway web pilih Video dan Gen-4.5. Tarik satu PNG ke area prompt untuk Image to Video. Tempel prompt gerak di bawah. Pilih rasio 16:9 dan durasi 6 detik. Cek kredit yang akan dipakai dan tekan Generate hanya bila kamu setuju.

Unduh hasil melalui kontrol klip di akun bila tersedia, lalu simpan sebagai uji-ai.mp4. Bandingkan pada detik 1, 3 dan 5 dengan ikuti.mp4. Tulis perubahan bentuk papan dan jarak layar di kamera.csv. Kalau tak ada akses, simpan PNG dan prompt bersama hasil lokal.

Posisi gerobak konsisten dan papan tidak berubah huruf. Tidak ada potongan tambahan.

Jika gerak melenceng, sederhanakan ke satu instruksi kamera. Periksa biaya sebelum percobaan baru. Gunakan render lokal selama teks belum stabil.

Hasil dasar berupa MP4 tanpa audio, 1280 × 720 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Kirim satu hasil pilihan dari maju.mp4, orbit.mp4 dan ikuti.mp4. Sembilan PNG dan kamera.csv menjadi catatan keputusan.
