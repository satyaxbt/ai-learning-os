# Merawat koleksi workflow NuraiLabs

## Menjalankan situs

Gunakan Node.js 24 dengan lockfile proyek. Di folder yang memuat package.json jalankan perintah berikut.

```sh
npm ci
npm run dev
```

Buka /pustaka/workflow dan pilih edisi 2027. Alamat langsungnya /pustaka/workflow/2027. Hentikan server pengembangan sebelum membuat build karena keduanya memakai .next.

## Gaya bahasa Pustaka

Gunakan sapaan “kamu” bila perlu dan utamakan instruksi langsung. Misalnya, “Pilih alat yang kamu gunakan” atau “Buka folder hasil unduhan”. Gunakan judul berorientasi hasil seperti “Cara Bikin Website Portofolio Interaktif dengan AI”. Pertahankan istilah teknis yang lazim dipakai pembaca Indonesia. Dalam prompt, gunakan “saya” untuk pemilik proyek. Samakan nama tombol dengan tulisan yang muncul di editor. Periksa juga takarir, gambar pratinjau, dan teks di dalam contoh video saat mengubah naskah.

## Mengubah panduan

1. Edit guide.json di content/indonesia/{kelompok}/{nomor}. Ikuti src/workflows/schema.ts atau research/workflow-schema.json. Pertahankan nomor dan slug jika topiknya tetap sama. Perubahan slug perlu diperiksa bersama research/id/previous.json, tautan lama dan bookmark.
2. Masukkan bahan produksi di files/. Latihan interaktif bersifat opsional. Buka dari salinan baru. Demo di situs memuat index.html dalam iframe yang mengizinkan skrip dan unduhan. Jangan bergantung pada akses ke jaringan, penyimpanan browser, halaman induk atau file tetangga dari dalam demo. Untuk alat yang memerlukan terminal, jelaskan perintah lokal dan batas demo.
3. Tambahkan preview.webp dari hasil sebenarnya. Bila belum ada hasil generatif, gunakan storyboard atau ilustrasi berlabel dan nyatakan keterbatasan di halaman serta ZIP. Bila tersedia, gunakan preview.mp4 H.264 yuv420p untuk cuplikan. Simpan media sumber dan pemberitahuan lisensi yang diperlukan di files/. Jangan memasukkan rahasia akun, node_modules, arsip tambahan, atau data klien.
4. Untuk setiap tahap tulis tindakan, hasil, cara memeriksa, perbaikan dan prompt spesifik. Nilai input tahap lanjutan sama dengan output tahap sebelumnya. Cek angka yang berubah saat materi diganti. Semua variabel prompt harus punya nilai contoh.
5. Perbarui satu entri di research/id-{kelompok}/audit.json. Field before menjelaskan kekurangan versi lama untuk laporan internal. Field start, finish, proof dan limit muncul di halaman, Markdown, README paket dan metadata. Tuliskan dengan jelas tes lokal, data pengganti, kebutuhan perangkat, biaya serta tindakan eksternal yang belum dilakukan.
6. Periksa nama alat dan sumber. scripts/workflows/tools-id.mjs menggabungkan research/tool-verification.json dan tools.json di research/id-systems, id-motion, id-motion-design dan id-creative dengan data alat dalam skrip. Pilih status sesuai apa yang sudah diuji. Terbitkan hasil lengkap untuk jalur yang bisa direproduksi.
7. Jalankan npm run workflows. Hasil berupa src/workflows/index.json, src/workflows/results.json, laporan di research/id, skema dan public/workflow-kits. Folder publik diabaikan Git dan dibangun ulang melalui predev, pretest, prereview dan prebuild. Jangan edit ZIP atau laporan turunan langsung.
8. Untuk edisi baru, sesuaikan jumlah ID di scripts/workflows/export.ts dan scripts/workflows/check-kits.py, asal topik, dokumen, tautan koleksi dan pemeriksaan antarmuka. Edisi ini memvalidasi ID 1–68.

## Materi produksi

Entri production.json di masing-masing kelompok memakai ID yang sama dengan audit.json. Kelompok motion-design menangani 36, 38, 40 dan 64–68. Pilih kind sesuai cara membaca proyek, heading spesifik, 2–4 columns dan minimal tiga rows. Pilih 2–6 resources relatif terhadap files/. Exporter memeriksa keberadaan setiap file dan menyiapkan ZIP kecil per bahan. research/id/illustrations.json memetakan ID ke judul, lalu pasangan nama file dan keterangan untuk gambar pembanding.

Gunakan models hanya untuk platform yang dibahas di panduan. Pisahkan access untuk jalur gratis, kuota gratis terbatas, langganan, kredit generasi dan biaya API. Nilai phone berlaku untuk alur yang bisa dikerjakan di HP. noGPU berarti tanpa GPU diskret. Pilih skill hanya bila ada contoh skill khusus yang bisa disunting.

## Pengujian

```sh
npm test
npm run typecheck
npm run lint
npm run build
python scripts/workflows/check-kits.py
npm run preview -- -H 127.0.0.1 -p 3211
```

Saat pratinjau berjalan, gunakan terminal kedua dengan Chrome terpasang. Skrip ZIP memerlukan Python 3 dan ffprobe. Pengujian browser situs utama menerima variabel CHANNEL=chrome. Bila port situs berbeda, sesuaikan BASE_URL.

```sh
npm run audit:build
npm run browser
npm run test:workflows
node research/id-studio/terima.mjs
```

Lihat [catatan uji](research/id/QA.md) beserta tautan ke prosedur tiap kelompok. Gunakan salinan kerja terpisah untuk pengujian yang membuat ulang media. Generator research/id-studio/kit.mjs menulis ulang 14 editor formulir. Nomor 49 dan 50 memakai HTML khusus yang diedit langsung. Nomor 61 memakai research/id/slides.mjs untuk menulis ulang templat, JSON dan CSV. Setelah mengubah sumber, jalankan node research/id/verify-slides.mjs untuk memeriksa dua versi dan mencetak PDF. Ulangi npm run workflows setelah mengubah bahan.

## Asal topik

Basis awal [100 kandidat](research/candidate-workflows.json) dan [50 pilihan awal](research/selected-workflows.json) memakai [rubrik riset](research/demand-research.md). Simpan sebagai riwayat keputusan editorial. Daftar aktif [68 topik Indonesia](research/id/selection.json) mengikuti pilihan pengguna dan revisi bisnis solo. Skor kandidat lama tidak berlaku otomatis pada edisi aktif. Referensi teknis tidak menyatakan besarnya permintaan pasar.

Perintah node scripts/workflows/research.mjs menggabungkan catatan kandidat dan alat dari empat folder riset awal dengan rujukan panduan aktif. Jalankan hanya saat memperbarui basis riset, lalu jalankan npm run workflows. Periksa tanggal, ketentuan dan biaya produk sebelum publikasi.
