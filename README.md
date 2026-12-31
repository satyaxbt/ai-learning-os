# NuraiLabs

Situs belajar AI berbahasa Indonesia. Aplikasi memakai Next.js App Router, TypeScript, Plus Jakarta Sans lokal dan npm. Tidak perlu akun atau layanan AI untuk membacanya.

## Workflow 2027

Koleksi Indonesia berisi 68 panduan. Buka /pustaka/workflow/2027 dari halaman /pustaka/workflow. Lihat [panduan pemeliharaan](WORKFLOWS.md), [status proyek](PROJECT_STATUS.md), [laporan QA](research/id/QA.md) dan [audit per panduan](research/id/AUDIT.md). Perintah `npm run workflows` membuat ulang indeks, pratinjau dan unduhan dari sumber lokal.

## Navigasi

- /creator-network adalah formulir berbahasa Inggris untuk kreator yang tertarik dengan kampanye berbayar. Ikuti [panduan Google Sheets](CREATOR_NETWORK.md) sebelum membuka pendaftaran.

- Beranda memakai ilustrasi Canvas yang mengikuti gerakan pointer dan preferensi pengurangan gerak. Tiga kartu mengarah ke /belajar/pemula, /contoh-prompt dan /pustaka/tools. Footer memuat tautan Telegram dan X di src/studio/footer.tsx. Jalankan `node scripts/orchard.mjs` saat pratinjau lokal aktif untuk menguji interaksi dan alamat kontak.
- /belajar menampilkan modul. /belajar/pemula menyimpan progres membaca di browser ini.
- /pustaka membuka katalog per jenis. Perbarui tautan penerbit di src/data/directory.json setelah memeriksa sumbernya.
- /prompt-lab membuka isian dan pratinjau lewat dialog. Tautan langsung membuka halaman penuh. Isi form hanya ada dalam memori selama form terbuka. Templat lama ada di src/data/prompts.ts, contoh tambahan di src/data/ideas.json, dan panduan penyusunan di src/studio/prompt-book.ts.
- /blog berisi artikel. /tersimpan membaca ID pilihan dari localStorage tanpa akun dan tanpa sinkronisasi lintas perangkat.

## Menjalankan

Gunakan Node 24 dan jalankan `npm ci`. Jalankan `npm run dev` lalu buka http://localhost:3000 untuk melihat isi publik. Untuk memeriksa build, hentikan dev, jalankan `npm run build` dan `npm run preview -- -H 127.0.0.1 -p 3211`. Kedua mode memakai direktori .next yang sama.

NEXT_PUBLIC_SITE_URL tetap opsional dan menggunakan https://www.nurailabs.xyz jika kosong. Jangan menaruh rahasia pada variabel publik. Analitik tetap memakai integrasi Vercel. Kueri dan fragmen dihapus dari URL peristiwa.

## Review lokal

Jalankan `npm run review -- -p 3210` dan buka http://127.0.0.1:3210. Mode ini mengaktifkan editor di /admin serta pratinjau draf. Jangan meneruskan port ini ke internet.

Untuk meninjau paket pelajaran di klona baru, buat folder .review dan salin modules.json serta first-lesson.md dari folder content paket internal. Salin draf artikel ke content/drafts/. Buat poster dan PDF dengan `node scripts/examples.mjs` sesudah instalasi Chromium untuk Playwright. Mulai ulang server setelah mengganti berkas. Folder lokal tersebut dikecualikan dari Git. Tanpa paket, jalur pemula menampilkan enam modul lama yang sudah terbit. Merilis materi baru memerlukan persetujuan editorial serta pemindahan ke sumber publik, bukan menyalakan mode review di hosting.

## Pemeriksaan

- `npm test`, `npm run lint` dan `npm run typecheck` memeriksa data, kode dan tipe.
- Instal Chromium dengan `npx playwright install chromium` atau gunakan Chrome yang sudah terpasang dengan `$env:CHANNEL="chrome"` di PowerShell.
- Saat server build berjalan di 3211, jalankan `npm run browser` dan `npm run audit:build`.
- `npm run screens` memakai review lokal di 3210. Atur BASE_URL ke http://127.0.0.1:3211 untuk tangkapan build. Hasil berada di reports/screenshots dan tidak dilacak Git.

Lihat [panduan penulis](EDITOR.md), [migrasi dan pemulihan](reports/migration.md), [daftar aset](reports/studio-assets.json) dan [hasil uji](reports/qa-v2.md).
