# QA NuraiLabs v2

Pengujian lokal memakai Windows, Node 24, Next 15.5.19 dan Chrome headless melalui Playwright. Build lokal memakai konten publik. Pengujian ini tidak memerlukan login atau rilis produksi.

## Hasil

| Area | Pemeriksaan | Hasil |
| --- | --- | --- |
| Data | npm test | Lolos untuk 396 entri unik dan 176 URL kanonis. Setiap prompt memiliki peran, instruksi dan kolom yang cocok dengan template. |
| Kompilasi | npm run typecheck, npm run lint, npm run build | Lolos. Next menghasilkan 190 halaman statis. Ada peringatan data Browserslist lama. |
| Rute | npm run audit:build | Lolos untuk 181 rute dan 94 tujuan tautan internal di HTML. Admin dan draf yang diuji mengembalikan 404, POST admin ditolak. Draf lokal tidak muncul di berkas atau manifest yang diuji. |
| Interaksi | npm run browser | Lolos untuk interaksi slide, rumus, simulasi kamera, isian contoh, filter Belajar dan Tools, delapan bagian Pustaka, artikel, prompt, salin, pencarian, kembali, bookmark setelah muat ulang, urungkan hapus, progres baca, navigasi seluler dan penyimpanan yang diblokir. |
| Tata letak | npm run screens | Dua belas tampilan pada lebar 360, 390, 768 dan 1440 piksel tanpa luapan horizontal. Bukti lokal di reports/screenshots/build. |
| Simulasi kedai | node scripts/bazar.mjs | Materi pertama Belajar dari nol. Lolos untuk enam tugas, petunjuk saat jawaban kurang pas, perubahan poster, hitungan kasir, jeda, pengurangan gerak, lanjut setelah muat ulang, penyimpanan yang diblokir, baca materi asli dan pindah materi. |
| Footer | node scripts/orchard.mjs | Pemeriksaan kredit Built by Satya tanpa ikon hati, alamat Telegram dan X, area klik, gerakan robot, reaksi pohon dan pengurangan gerak pada lebar 320, 390, 768, 1024 dan 1440 piksel. Tes ini tidak mengirim pesan. |
| Cek tambahan | Dua tab di profil Chrome yang sama | Penghapusan bookmark muncul di tab lain. Contoh teks yang dimasukkan ke prompt slide tidak muncul di status penyimpanan Playwright. Tautan lama dengan fragmen prompt dan workflow menuju artikel atau formulir yang sesuai. |

## Cakupan

- Katalog memuat 16 modul, 56 tutorial dari materi yang sudah terbit, 52 prompt, 80 tools, 16 skill termasuk satu contoh lokal, 11 MCP, 24 workflow, 6 artikel blog, dan 135 istilah.
- Beranda digambar oleh Canvas. Sampul modul memakai SVG dan kontrol pemilihan materi memakai HTML. Aset editorial lama tetap tersedia untuk artikel dan contoh.
- Direktori berisi tautan penerbit. Tidak ada skill atau server MCP yang dipasang. Pencantuman tautan tidak menjamin keamanan versi yang diunduh.
- Bookmark memakai localStorage per origin. Halaman yang dibuka di alamat berbeda, termasuk pratinjau HTML terpisah, tidak berbagi data ini.
- Editor hanya aktif untuk review lokal. Paket 18 materi baru dan draf blog lokal tetap terpisah dari konten terbit. Tinjau materi dan hak penggunaan aset sebelum publikasi.
- Pengujian belum mencakup Safari, Firefox, semua pembaca layar, perubahan layanan eksternal, atau mutu jawaban setiap model AI. Prompt disalin pengguna untuk dipakai di aplikasi pilihan mereka.

Lihat [migrasi dan pemulihan](migration.md) untuk detail rute dan konfigurasi.