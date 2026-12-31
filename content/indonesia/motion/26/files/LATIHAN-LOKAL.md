# Latihan opsional · Video Afiliasi Shopee dari Foto Produk Tanpa Membeli Barang

Gunakan contoh ini untuk menguji satu aspek teknis. Ikuti WORKFLOW.md untuk alur produksi lengkap.

Baca bukti.csv dan naskah.txt. Foto cangkir CC0 hanya untuk latihan. Untuk produk lain minta izin pemilik untuk foto, merek dan pemakaian promosi. Cek varian serta program afiliasi terkait sebelum menerbitkan.

Ekstrak ZIP ke folder baru. Buka index.html di Chrome. Simpan salinan sebelum mengubah blok DATA di editor teks. Muat ulang setelah menyimpan.

Untuk bantuan AI, salin prompt sesuai tahap. Sertakan potongan DATA, catatan atau PNG yang boleh dibagikan. Jangan kirim identitas, bahan privat atau akses akun. Contoh bisa dijalankan tanpa layanan AI.

Untuk render, pasang Google Chrome desktop dan Node.js 24 dengan npm. Pasang FFmpeg beserta ffprobe di PATH. Buka terminal di folder yang berisi index.html. Uji node --version, npm --version, ffprobe -version dan ffmpeg -encoders. Pastikan libx264 tersedia. Jalankan perintah pemasangan di tahap pertama sekali dengan internet. Setelah itu render berjalan lokal.

Buka folder contoh untuk melihat hasil akhirnya. Simpan keluaran baru di samping index.html. Kalau namanya sudah ada, pakai nama lain. Hindari menjalankan perintah di dalam ZIP.

## Pisahkan bukti dari asumsi

Buka bukti.csv. Catat pemilik gambar, batas izin, sumber perincian dan waktu pemeriksaan. Pakai satu fitur yang bisa ditunjuk di foto. Hapus klaim daya tahan, rasa dan hasil pakai tanpa bukti.

Isi naskah.txt dengan tiga kalimat untuk detik 0, 5 dan 13. Pakai potongan.csv untuk batas frame 0, 120, 312 dan 480. Ringkas kalimat menjadi nama, detail dan catatan di iklan.json. Teks label menjelaskan jenis visual. Isi FOTO PRODUK untuk foto asli. Jika latar dibuat AI, isi LATAR AI • FOTO PRODUK.


    npm install --prefix . --no-save playwright@1.66.1

Fitur yang disebut benar-benar terlihat atau tertulis di materi penjual.

Ganti klaim yang belum jelas dengan ajakan memeriksa varian di etalase.

## Siapkan latar tanpa produk

Gunakan produk.jpg bawaan untuk latihan. Bila kamu punya foto lain, ganti dengan JPG bernama produk.jpg. Bila file PNG, pindahkan JPG contoh ke tempat lain lalu taruh produk.png sebagai satu-satunya foto. Gunakan nama ekstensi yang sesuai format.

Latar bawaan berupa bidang warna dari kode. Untuk alternatif, buat latar kosong memakai prompt berikut di ChatGPT Images. Simpan PNG 720 × 1280 sebagai latar.png di folder yang sama. Bila memakai produk potongan, cek tepi transparan terhadap latar terang dan gelap.

Untuk latar bergerak, opsi Kling ada di tips lanjutan. Uji tanpa akun dengan menyalin contoh/latar.mp4 ke samping render.mjs. Gunakan satu latar saja. Latar bergerak baru terlihat pada MP4 hasil render. Tenangkan gerak di sekitar label.

Hanya foto produk yang membawa tulisan merek.

Bila latar AI memunculkan barang atau label tambahan, pakai latar bawaan.

## Atur gerak tanpa mengubah label

Buka index.html. Pilih Produk, pilih Latar jika ada dan klik Muat iklan.json. Cek teks Data siap. Foto maju dari skala 1 ke 1,16 selama lima detik. Gambar ditahan hingga detik 13 lalu mundur. Cek kontur di frame 0 dan 175.

Saat render, skrip membaca satu produk.jpg atau produk.png, iklan.json dan latar.png atau latar.mp4 jika ada. Taruh semua di samping render.mjs. Jika memakai latar.mp4, skrip mengulang gambar hingga 20 detik tanpa suara latar dan menyimpan 480 JPEG perantara di folder bingkai-hasil.

Tulisan merek masih berasal dari foto awal.

Gunakan PNG beresolusi lebih tinggi bila huruf pecah.

## Baca sebagai calon pembeli

Periksa KONTEN AFILIASI dan label asal visual di bagian atas serta Bukan ulasan pemakaian di bawah. Baca ketiga teks pada layar HP. Cocokkan ukuran dan varian dengan etalase terbaru. Jangan menyatakan aksesori di foto ikut dijual tanpa bukti.

Periksa aturan program di sumber resmi dan persetujuan pemilik foto. Jangan mengirim atau menerbitkan dari skrip ini.

Kalau memakai latar atau karakter AI, ubah label di iklan.json menjadi VISUALISASI AI. Pastikan tulisan KONTEN AFILIASI tetap terlihat. Jangan gunakan foto stok untuk mengiklankan varian yang berbeda.

Teks pengungkapan terlihat sepanjang klip.

Geser tulisan ke area aman bila tertutup kontrol aplikasi.

## Render 20 detik dan cek hasilnya

Simpan index.html lalu jalankan perintah di bawah dari foldernya. Angka setelah render.mjs memilih versi, mulai dari 0. Tiap frame digambar lagi pada 24 fps, jadi hasil ekspor tidak bergantung pada lancarnya pratinjau.

Putar MP4 dan bandingkan frame 175 dengan PNG yang kamu simpan lewat tombol Simpan PNG. Periksa tepi objek dan panjang jeda sebelum menyerahkan file.


    node render.mjs 0 hasil.mp4

480 frame selama 20 detik. Foto dan teks iklan sesuai varian yang diminta.

Kalau file sudah ada, ganti nama tujuan jadi revisi.mp4. Untuk layar kosong, buka index.html lagi dan cek perubahan terakhir di DATA sebelum mengulang render.

Hasil dasar berupa MP4 tanpa audio, 720 × 1280 piksel, H.264, 24 fps, yuv420p dan CRF 16. Simpan salinan sumber bersama PNG pembanding.

Kirim MP4 untuk pemeriksaan internal beserta bukti.csv. Jangan menyertakan izin privat dalam unduhan publik atau menerbitkan tanpa persetujuan.

Untuk menambah narasi sendiri, rekam naskah 20 detik ke suara.wav lalu jalankan node suara.mjs hasil.mp4 suara.wav promosi.mp4. Dengarkan sambil memeriksa apakah fitur yang disebut sedang terlihat.
