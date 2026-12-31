# Verifikasi produksi web, desain, gim dan patungan

Pemeriksaan 31 Desember 2026. Audit langsung 15 URL lama disimpan di live-before.json, termasuk judul dan urutan bagian sebelum revisi. Nomor 63 adalah panduan baru. Masalah, cara memulai, hasil yang diharapkan, bukti dan batas per nomor ada di audit.json. Tabel praktik, sumber langsung dan label akses ada di production.json. Semua status tetap diuji sebagian untuk membedakan uji proyek dari produksi pihak ketiga dan uji lapangan.

## Bukti yang dapat diulang

Semua perintah berikut dijalankan dari site. Kode uji tidak dibutuhkan pengguna untuk membuka proyek. Tidak ada kredit berbayar, pesan eksternal, aktivitas DNS, deployment publik atau unggahan karya ke layanan AI.

| Nomor | Pengujian yang diamati | Bukti dan batas |
| --- | --- | --- |
| 8 | Situs studio dan versi portabel diperiksa pada lebar 320, 390, 768, 1280 atau 1440. Ketiga kasus, tombol berikutnya, Escape, mode minim gerak dan kontak diuji. Gambar kaleng dirender lokal dengan Blender 5.2.3. | portfolio-tests.json, folio-*.webp, perbandingan.webp. Otomasi membuka Luma, kembali dan melihat alamat email di HP dalam kurang dari 1 detik. Tugas manusia 30 detik belum diuji. Email masih berupa contoh. |
| 9 | GSAP 3.15.1 dan ScrollTrigger memuat tiga pose. Mode offline beralih ke native. Tombol naik, turun dan mode ringan diuji. | bab-1.webp sampai bab-3.webp, build9.mjs. Tidak ada pengukuran trafik. |
| 10–16 | Katalog menghasilkan TXT, tiga gambar kamera benar-benar ditanam, catatan menerima WAV senyap, kalkulator memeriksa batas beban dan jadwal mengunci konflik. Game menang setelah lima lompatan. Lampu desa dan reset berjalan. | uji-ekspor.json, uji-iframe.json, contoh.webp. Nomor 8 di kumpulan lama merujuk ke latihan dua benda yang dipertahankan. |
| 17–21 | Geometri badan robot berubah dari empat ukuran dan aset warung mengekspor 10 grup. Papan pembanding 19 diekspor 1800 × 864 dari tiga PNG acuan. Logo menghasilkan papan 20 petak dan paket ikon berisi 24 simbol. | tes19.mjs dan final-qa.json. Perbandingan memakai masukan berlabel, tanpa mengklaim gambar hasil AI. Tidak ada job Meshy, fabrikasi atau impor mesin game eksternal. |
| 29 | Foto lokal memicu reset masukan. Jumlah Rp12.000 ditolak, Rp12.001 diterima. Tagihan pertama Rp5.501. Contoh empat teman berjumlah Rp116.726. | hasil.mjs. Pembacaan gambar ChatGPT dan transfer uang tidak dijalankan. |
| 63 | Pemain berjalan dari spawn, memetik bunga barat dan timur, masuk lewat pintu, menyalakan lentera, memutar kamera melalui 35 sampel, keluar, tertahan dinding dan mencapai pantai. Pusat 45 penghalang menolak badan. Stik dan seret kamera diuji di iframe sentuh 390 piksel. | uji-utama.json, uji-pondok.webp dan game-*.webp. Sampel tidak membuktikan semua kemungkinan sudut. Kamera di dalam dibuat lebih tinggi setelah topi menutupi lentera di versi pertama. |

## Menjalankan pemeriksaan

- `node node_modules/tsx/dist/cli.mjs research/id-creative/validasi.ts` memeriksa 16 skema, variabel, rantai tahap dan 127 prompt unik termasuk instruksi agen.
- `node research/id-creative/final-qa.mjs` memeriksa 111 tahap, 16 tabel, 63 tautan berkas, format gambar dan beberapa interaksi tambahan. Pengujian menyegarkan perbandingan visual.
- `node research/id-creative/portfolio.mjs` dan `node research/id-creative/QA-game.mjs` memeriksa dua unggulan. Jalur desktop game memakai langkah waktu terkendali serta tombol nyata. Uji sentuh memakai peristiwa CDP. Tidak ada klaim frame rate dari tes tersebut.
- `node research/id-creative/build9.mjs` menyusun ulang HTML turunan, mengekspor tiga acuan PNG dan memeriksa GSAP melalui CDN serta fallback tanpa jaringan. `node research/id-creative/tes19.mjs` menguji berkas PNG pembanding pada lebar 390.
- `node research/id-creative/tes.mjs`, `node research/id-creative/hasil.mjs` dan `node research/id-creative/bingkai.mjs` memeriksa 15 latihan, editor, ekspor bersih dan sandbox. Uji 8 memerlukan FFmpeg untuk pola MP4. Buka hasil unggulan dari direktori studio dan pulau, terpisah dari kumpulan latihan tersebut.
- `node node_modules/eslint/bin/eslint.js research/id-creative` menguji skrip dalam cakupan ini.

## Batas pemeriksaan gim

Pemeriksaan khusus OpenGame dilakukan berdasarkan panduan kontrol, collision, mobile dan tinjauan kualitas yang relevan. Starter berdiri sendiri. SDK, login OpenGame, ranking, publishing, senjata dan pertempuran tidak berlaku. Audio tidak menjadi bagian proyek. Tidak ada playtest peserta independen, perangkat ponsel fisik, diagnosis memori berkepanjangan, jaminan kompatibilitas semua browser, atau penilaian manusia atas tugas 30 detik. WebGL diperiksa di Chrome dengan software rendering. Untuk produksi, ulangi jalur penerimaan pada perangkat target.
