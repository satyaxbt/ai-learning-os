# Verifikasi edisi produksi · 31 Desember 2026

## Cakupan

Acuan awal adalah 61 halaman publik pada main 90d2076. Pemeriksaan URL, judul dan tautan dari galeri disimpan di [catatan sebelum revisi](live-61.json). Baca [audit setiap workflow](AUDIT.md) untuk masalah awal, perubahan, cara memulai, bukti dan batas tes. Nomor 62–68 mengisi kebutuhan baru. Semua slug lama tetap.

| Pemeriksaan | Hasil |
| --- | --- |
| Konten | 68 panduan, 380 tahap, 543 prompt termasuk adegan dan instruksi lengkap. Pemeriksa menolak parameter kosong, prompt hasil pengisian yang sama, alat tidak dikenal, referensi file yang hilang serta lompatan input antar tahap. |
| Paket | 68 arsip proyek, 280 ZIP bahan pilihan, 996 entri di ZIP koleksi. Nama file, CRC, isi per berkas, metadata, Markdown dan 30 gambar pembanding diperiksa. |
| Video | 16 preview H.264 yuv420p. FFprobe memeriksa durasi dan format. Batas shot sembilan render lengkap cocok dengan hitungan frame. Storyboard 1 dan 62 memuat tepat 45 dan 60 detik. |
| Situs | TypeScript, ESLint, tes katalog dan build produksi lulus. Audit mencakup 272 rute dan 625 tujuan internal. Chrome menguji 68 halaman, 62 contoh interaktif dan sembilan kategori, termasuk detail pada 320, 768 dan 1440 piksel. |
| Referensi | 37 alat dan 246 URL unik. 234 memberikan HTTP 200 langsung. Delapan halaman yang membatasi permintaan otomatis dibaca melalui akses web. Tiga halaman Blender dan artikel Garuda terkonfirmasi lewat indeks web. Keterjangkauan keempatnya dari jaringan pembaca perlu diperiksa kembali. |

## Keputusan editorial

- Film anime dan video panjang memakai jalur referensi, generasi serta editing. Animatik lama dan ilustrasi diberi label. Dialog Indonesia masuk di produksi film, sedangkan host virtual dan foto produk asli dibahas dalam latihan iklan afiliasi.
- Alur desain portofolio membahas penghindaran desain generik. Tutorial web 3D tetap berdiri sendiri. Panduan multi-agent mencakup penugasan dinamis. Motion graphics memiliki delapan proyek terpisah.
- Pelatihan LoRA memerlukan dataset berizin serta validasi hasil training. Penerbitan Android memerlukan pengujian perangkat dan akses distribusi. Keduanya ditunda. Server MCP dan konversi video tutorial menjadi skill belum memiliki proyek teruji yang cukup berbeda untuk diterbitkan sebagai panduan baru.

## Bukti per kelompok

- [Film dan audio](../id-motion/QA.md)
- [Motion design](../id-motion-design/QA.md)
- [Web, game, desain dan aplikasi](../id-creative/QA.md)
- [Agen, data dan alat produksi](../id-systems/QA.md)
- [Bisnis, kelas dan presentasi](../id-studio/QA.md)

## Batas pengujian

Tidak ada kredit generasi berbayar yang digunakan. Film generatif, dubbing AI, lip sync, kloning suara, model lokal Ollama, pengiriman Telegram, X berbayar, penjadwalan akun pengguna, data pelanggan, transaksi dan produksi fisik memerlukan pengujian lanjutan sesuai halaman. Tes viewport Chrome tidak mewakili uji pada HP fisik. Lihat [prosedur pengujian](../../WORKFLOWS.md).
