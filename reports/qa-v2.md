# QA NuraiLabs v2

Windows, Node 24.24, Next 15.5.19, Chrome headless lewat Playwright. Baseline 2e7bbc3. Tidak ada perubahan DNS, berkas environment atau konfigurasi deployment. Tidak ada rilis produksi.

| Area | Hasil | Bukti |
| --- | --- | --- |
| Instalasi dan baseline | PASS | npm ci, build awal 91 halaman |
| Validasi dan kompilasi | PASS | npm test, npm run typecheck, npm run lint, npm run build. Build menghasilkan 172 halaman statis. Ada peringatan data Browserslist lama. |
| Data | PASS | 283 entri unik dan enam artikel lama. Pencarian contoh, salah ketik promt, variabel prompt, relasi dan metadata diuji di scripts/check.ts. |
| Navigasi | PASS | npm run audit:build memeriksa 163 URL dengan 92 tujuan tautan internal pada HTML. Sitemap memuat 158 URL. URL tak dikenal memberikan 404. Dua tautan lama dengan slug storyboard yang sama berhasil menuju jenis yang sesuai. |
| Privasi | PASS | Server build memberi 404 untuk /admin dan draf yang diuji, 403 untuk POST /admin/save. Pemeriksaan berkas HTML, JS, RSC dan manifest trace tidak menemukan data draf yang diuji. |
| Interaksi | PASS | npm run browser. Tab beranda, keyboard Ctrl+K dan panah, filter kosong, panel dan Escape, validasi isian, clipboard, simpan dua jenis, muat ulang, hapus dan urungkan, buka tanpa menyelesaikan, gulir hingga selesai, posisi saat reload, batalkan, lanjut, akses langsung modul enam, menu HP, reduced motion dan storage ditolak. Uji tambahan memeriksa fokus setelah Escape, fallback clipboard dan posisi kembali. |
| Review lokal | PASS | 18 URL materi, judul, prompt tersembunyi dan isi setelah dibuka, tampilan 390px, toggle cahaya dan koreksi poster, unduh PDF dan poster. Artikel sementara disimpan sebagai draf, diterbitkan lokal, diperiksa di URL langsung dengan prompt tertutup dan bacaan terkait lalu dihapus. |
| Visual | PASS | npm run screens di 360, 390, 768 dan 1440. Beranda, modul, materi, hasil, prompt tertutup dan terbuka, blog dan artikel. Tidak ada overflow horizontal pada kedua mode. Bukti lokal di reports/screenshots/{review,build}, termasuk pointer kiri dan kanan. |

## Perbandingan visual

Referensi 00 dan 01 menjadi acuan judul, kontrol, meja serta pita. Cahaya dan tanaman menyatu pada latar. Lampu, komputer, robot, kamera dan catatan bergerak terpisah. Bentuk properti, tekstur kertas dan siluet berbeda dari referensi. Mata dan layar tidak dianimasikan sendiri. Ilustrasi kartu memakai bagian gambar yang disediakan pemilik. Tidak ada tangkapan layar halaman sebagai latar.

Referensi 02 memakai panel ringkasan dan urutan modul. Di HP pratinjau mengikuti daftar materi aktif. Referensi 03 memakai header pendek untuk draf dan dua panel bahan serta hasil. Tanpa kuis atau latihan wajib. Referensi 04 menginspirasi galeri bertingkat dengan urutan DOM per baris. Tidak semua ilustrasi unik. Sebagian contoh berupa teks berpasangan dengan sorotan. Gerak kamera berupa simulasi dua frame.

## Sebelum rilis

- Tinjau hak publikasi artwork, akurasi materi lama, resource dan referensi produk. Belum ada persetujuan terbit untuk 18 materi dan contoh artikel. Aset dan draf editorial perlu pemeriksaan pemilik. Beberapa media per materi masih berupa ilustrasi generik atau contoh teks.
- Editor berbasis berkas hanya aktif dalam review lokal. OAuth dan editor daring tidak dikonfigurasi. Artikel lama tetap di sumber TypeScript.
- BELUM DIUJI secara menyeluruh untuk pembaca layar, zoom 200%, kontras semua kondisi, semua tombol pada tiap entri, unggah media di semua format, tautan keluar, Safari dan Firefox. Tidak ada data lapangan. Satu pengukuran lokal Chrome tanpa throttling pada 390px memberi LCP 796 ms dan CLS 0,00009. INP dan p75 perangkat nyata belum diukur.
- Prosedur pemulihan dan inventaris slug tersedia di migration.md. Jangan merilis sebelum peninjauan pemilik.
