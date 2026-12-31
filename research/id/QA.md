# Pengujian koleksi Indonesia 2027

Pemeriksaan lokal pada 31 Desember 2026 memakai Windows, Node.js 24, Next.js 15, Chrome, Python, FFmpeg dan Blender untuk proyek yang memerlukannya. [Audit per panduan](AUDIT.md) mencatat kekurangan yang ditemukan, langkah mulai, hasil yang bisa diperiksa, pengujian dan batasnya.

## Cakupan

- 61 panduan dalam 9 kategori, 288 tahap, 50 baris rencana adegan, 399 prompt termasuk instruksi agen, dan 184 kasus kendala. Setiap tahap sesudah tahap pertama memakai keluaran tahap sebelumnya sebagai bahan. Tidak ada dua prompt terisi yang identik. Pemeriksaan ini tidak mengukur kemiripan dengan seluruh internet.
- 24 alur lokal diuji hingga keluaran yang disebut dalam panduan. 36 diuji sebagian. Nomor 30 memerlukan akses ElevenLabs untuk membuat klon suara sendiri. Lihat [inventaris paket](package-audit.json).
- 119 URL unik dari rujukan panduan dan 19 catatan alat. [Sumber per topik](selection.json) dan [kebutuhan alat](tools.json) disertakan. Rujukan menjelaskan teknik, kebutuhan atau ketentuan. Periksa kembali harga, ketersediaan dan hak penggunaan aset saat membuat versi baru.

## Hasil

| Pemeriksaan | Temuan |
|---|---|
| Konten | Seluruh ID 1–61 punya catatan audit, variabel prompt, jalur kerja, contoh HTML, petunjuk Markdown, instruksi agen, metadata, bahan dan gambar WebP. |
| Arsip | Python memeriksa CRC dan kesamaan isi 61 ZIP dengan ZIP gabungan yang berisi 654 berkas termasuk indeks. Sembilan pratinjau H.264 lulus pemeriksaan ffprobe. Media proyek tambahan ada di folder masing-masing. |
| Aplikasi | npm test, typecheck, lint dan build lulus. Build memberi peringatan umur data kompatibilitas Browserslist. Pemeriksaan situs utama mencakup 323 keadaan interaktif, 484 item, 265 rute dan 294 tujuan tautan lokal. |
| Situs | Chrome membuka 61 halaman pada lebar 320, 768 dan 1440 piksel, 61 demo, sembilan kategori dan galeri pada delapan lebar. Pencarian, tujuh filter, pengurutan, penyimpanan, progres, clipboard, pengunduhan, pemutaran dan tombol Escape lulus. 24 panduan Pustaka lama tetap tersedia. |

## Bukti praktik

- [Film dan gerak](../id-motion/QA.md) memuat uji 26 berkas MP4 dan dua WAV, penggantian bagian video, pengujian sumber berdurasi salah dan perubahan latar.
- [Web, gim, desain dan patungan](../id-creative/QA.md) memuat hasil ekspor 15 proyek dan uji dalam iframe. Proyek berisi Three.js mempertahankan lisensi MIT.
- [Agen, data dan alat produksi](../id-systems/QA.md) mencakup dua render Blender, feed publik, video lokal dan pengujian dengan masukan sintetis.
- [Bisnis dan presentasi](../id-studio/QA.md) mencakup 16 editor, layanan dua tim dan dua presentasi. Ilustrasi studio berasal dari aset proyek sendiri.

## Hal yang belum diuji langsung

Sesi agen eksternal, inferensi lokal Ollama, kamera fisik, API X, Kling AI, Runway, kloning suara ElevenLabs, bot Telegram aktif, pemicu Windows terjadwal, transaksi pelanggan, penerbitan dan produksi barang memerlukan akun, perangkat atau tindakan tambahan sesuai panduan. Cakupan Chrome desktop dengan lebar sempit belum membuktikan dukungan Safari, Firefox dan HP fisik. File uji dapat dipakai untuk memeriksa alurnya sebelum mengganti bahan.

Lihat [cara mengulang pengujian](../../WORKFLOWS.md).
