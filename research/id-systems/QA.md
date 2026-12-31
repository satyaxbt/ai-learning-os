# Audit produksi 13 panduan Nurai

Pada 31 Desember 2026, pengujian lokal memakai Windows, Node.js 24 dan Chrome. Paket disalin ke direktori baru untuk pengujian unduhan dan tampilan halaman latihan pada lebar 320, 768 dan 1280 piksel. Semua 13 panduan lulus skema proyek, pemeriksaan nama alat, kesinambungan keluaran ke masukan dan keberadaan sumber daya pilihan. Semua 83 prompt langkah dan adegan unik setelah pengisian variabel. Pratinjau WebP berasio 16:9. Panduan 38 diaudit terpisah oleh tim video.

## Perubahan dan bukti per panduan

| ID | Kekurangan awal | Yang diuji | Batas pengujian |
| --- | --- | --- | --- |
| 22 | Latihan lama berhenti setelah menggabungkan dua berkas contoh. Belum ada pengaturan akses, routing, worktree review atau memori tim. | Git membuat dua worktree penulis dan satu review terpisah pada clone lokal. Patch lolos git apply --check dan tiga tes Node lulus. Jalur manual, konflik dan batas anggaran diuji. | Berkas penulis saat uji berasal dari paket. Versi dan opsi CLI diperiksa tanpa panggilan model. Tagihan aktual dan persetujuan manusia belum diuji. |
| 23 | Instruksi skill awal terlalu bergantung pada tempelan chat dan belum menguji aktivasi kontrak. | Pemeriksa tiga baris lulus untuk brief B. Dua poster dibuat. Brief tanpa harga menahan unduhan. | Pemicu otomatis dan lima respons model belum dijalankan. Operator perlu memastikan harga dan jadwal. |
| 24 | Versi awal hanya memeriksa satu ID X dan catatan manual. Belum ada pencarian terbaru atau penilaian sumber. | Feed publik mencatat dua URL pada uji pertama dan nol tambahan pada uji kedua. Mode x berhenti sebelum jaringan saat bacaX nonaktif. | X berbayar, jadwal sistem dan inferensi Ollama belum dijalankan. Hasil X dibatasi sepuluh post dari satu halaman. |
| 25 | Pembanding angka tidak menjelaskan cara mengekstrak gaya dan menguji transfer ke topik baru. | Contoh sebelum dan sesudah ditulis manual. Pemeriksa lokal menguji teks yang diubah dan tiga unduhan TXT. | Draf model dan kesesuaian suara penulis asli belum dinilai. Hindari membagikan arsip mentah. |
| 31 | Formulir awal tidak membedakan waktu pemuatan model dari kecepatan menghasilkan token. | Respons tiruan menguji permintaan loopback, dua JSON dan median. Formulir CSV menolak isian kosong. | Belum menjalankan model pada Ollama asli. Tidak ada angka kinerja yang diklaim. Puncak RAM diukur manual. |
| 32 | Dua render tersedia tetapi alur agen belum menjelaskan penyuntingan terbatas dan pemeriksaan scene. | Blender 5.2.3 merender laut dan bata 1080 × 1080. Kedua file BLEND dibuka ulang dan lulus pemeriksaan kamera, daya lampu, resolusi dan sampel. | Sesi Codex dan warna ketiga belum dijalankan. Pemeriksa tidak menilai kualitas visual. |
| 33 | Template bisa mengekspor PNG tetapi agen belum mendapat brief desain dan batas revisi yang dapat diuji. | Sembilan berkas ZIP lulus uji integritas dan dimensi. Judul berlebih memblokir ekspor. | Revisi agen dan unggahan Instagram belum dijalankan. Tujuh kartu merupakan contoh dari templat paket. |
| 34 | Alur sebelumnya membutuhkan waktu yang diisi manual dan dua kalimat. Belum ada transkripsi dari suara. | Whisper small lokal membaca suara sintetis Inggris menjadi enam cue. Empat cue pilihan menghasilkan MP4 H.264 dengan AAC selama delapan detik. Demo tanpa suara menghasilkan enam detik. | Uji suara menggunakan bahan sintetis internal. Akurasi percakapan Indonesia, framing wajah asli dan sesi Codex belum diuji. |
| 35 | Contoh sebelumnya menggeser empat gambar 2D. Tidak ada mesh, material, orbit atau animasi komponen 3D. | Blender 5.2.3 EEVEE merender 150 frame 3D. FFprobe memastikan H.264 1280 × 720, 25 fps dan enam detik. | Produk dirancang untuk demonstrasi visual. Geometri tidak diuji sebagai desain pabrik. Video tanpa audio. |
| 43 | Peran sebelumnya lebih menyerupai daftar centang. Konteks yang diteruskan dan batas keputusan belum terlihat. | Enam brief dibuat, operan model diuji dengan respons tiruan dan perubahan draf membatalkan centang pemeriksaan. | Belum ada inferensi Ollama nyata. Satu model menjalankan beberapa peran. Papan tidak menilai kebenaran otomatis dan tidak menerbitkan konten. |
| 45 | Studi SVG sebelumnya mendominasi tutorial dan belum mengajarkan sesi Live yang sebenarnya. | Dua input 760 × 650 dibuat dari ilustrasi asli. Prosedur instalasi, Live dan Strength diperiksa di dokumentasi pengembang. | Tidak ada inferensi Krita atau layanan cloud yang dijalankan. Pratinjau hanya menampilkan bahan awal. |
| 46 | Pelacakan telah tersedia tetapi kontrol bercampur dengan tampilan siaran. Pemetaan belum dijelaskan. | MediaPipe berhasil dimuat dan memproses video virtual. Data uji mengubah pose dan SVG berhasil diunduh. | Tidak ada wajah atau kamera fisik yang direkam. Pelacakan pengguna nyata, chroma key dan siaran langsung belum diuji. |
| 48 | Penampil OBJ awal hanya memakai proyeksi sederhana dan tiga sudut tetap. | GLB 888 segitiga dimuat di Chrome. Transisi, unduhan tiga posisi dan lebar 360 piksel diuji. | Diorama latihan bukan hasil scan. Pemindaian lokasi nyata, ponsel fisik dan hosting belum diuji. |

## Menjalankan pemeriksaan dari direktori site

```sh
node --import tsx research/id-systems/valider.mjs
node research/id-systems/cek.mjs
node research/id-systems/audit.mjs
node research/id-systems/kontrak.mjs research/id-systems/NAMA-FOLDER
node research/id-systems/test46.mjs research/id-systems/NAMA-FOLDER/46
```

Ganti NAMA-FOLDER dengan nama folder baru yang dicetak audit.mjs. Contoh sesi ini menggunakan check-FnXZ1g. Skrip memakai Playwright, Chrome, Sharp, Python, FFmpeg dan FFprobe. Skrip cek.mjs merakit lembar tinjauan di hasil-tinjau.webp dari gambar yang sudah disetujui. Pengujian kamera virtual memuat kode dari jsDelivr dan model dari Google.

- Pada 22, tes-rute.mjs membuat clone lokal dengan sparse checkout dan tiga worktree di direktori kerja sementara. Tidak ada commit atau perubahan pada repo sumber selama tes Git. Pengujian memakai Git 2.49.0.windows.1, memeriksa versi serta bantuan Codex CLI 0.177.4 dan Claude Code 2.1.220. Hasil ringkas disimpan sebagai bukti.json. Menjalankan tes ini kembali akan memperbarui bukti.json sesuai commit dasar saat itu.
- Pada 23, perintah node poster-kopi/cek.mjs 1 jawaban-contoh.txt memeriksa struktur keluaran brief contoh. Kebenaran harga diperiksa terhadap brief secara manual.
- Pada 24, pengambilan https://www.jsonfeed.org/feed.json dengan node riset.mjs web dilakukan dua kali untuk menguji deduplikasi. Pembacaan X dinonaktifkan dan tidak memakai token.
- Pada 31 dan 43, kontrak.mjs memberikan respons tiruan hanya dalam proses uji terpisah. Enam permintaan pengukuran menguji konversi satuan, laju token dan median. Enam peran tim diuji lewat operan jawaban. Angka dari uji ini tidak menggambarkan kinerja model.
- Pada 32, Blender 5.2.3 dipanggil dengan --background --factory-startup --threads 4 --python-exit-code 1 --python studio.py -- laut lalu bata. Render CPU menghasilkan studio.blend dan hasil.png. Skrip cek-studio.py memeriksa kedua scene setelah dibuka ulang.
- Pada 34, faster-whisper 1.2.1 memakai model small multibahasa di CPU int8. Pengujian memilih segmen 3–6 dari suara sintetis internal. Bahan suara tersebut tidak disertakan dalam paket.
- Pada 35, kira.py membuat kira.blend dengan 37 lubang hasil Boolean, animasi komponen dan kamera. Render EEVEE pada GTX 1650 4 GB menggunakan 24 sampel dan 150 frame. Skrip Blender menargetkan seri 5.2. Atribut Material.use_nodes memberi peringatan kompatibilitas untuk Blender 6.
- Pada 45, PNG garis dan warna adalah bahan masukan untuk latihan Krita. Keduanya dibuat dari ilustrasi orisinal. Pilihan model, server dan biaya inferensi bergantung pada pengguna.
- Pada 46, aliran kamera virtual menguji kondisi tanpa wajah dan penghentian kamera. Nilai ekspresi terkontrol memeriksa indikator miring, kedip dan mulut. Mode panggung serta Esc diuji. Tidak ada webcam fisik atau mikrofon yang dibuka.
- Pada 48, tes-tur.mjs menggunakan Three.js melalui jsDelivr untuk memuat GLB latihan dari diorama orisinal. Skrip ini juga memperbarui preview.webp melalui tangkapan Chrome.

Folder kerja sementara dikecualikan melalui .gitignore. Pengujian ini tidak memerlukan panggilan model berbayar, pengunggahan konten atau publikasi.