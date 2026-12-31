# Menjalankan dua agen tanpa akses silang

## Persiapan satu kali

Pada repo yang sudah dipakai tim, telaah AGENTS.md, CLAUDE.md, KONTRAK.md, .codex/config.toml, .claude/settings.json dan .claude/agents terlebih dahulu. Cocokkan panduan organisasi dan instruksi yang berlaku pada subfolder. Tinjau hook dan MCP sebelum membuka proyek. Jangan menimpa konfigurasi lama.

Untuk proyek latihan baru saja, mulai di folder hasil ekstraksi dengan Git dan Node.js 24. Gunakan PowerShell. Pastikan nama proyek belum ada dan identitas Git lokal sudah tersedia. Langkah terakhir membuat satu commit lokal berisi tiga dokumen.

```powershell
New-Item -ItemType Directory -Path proyek
Copy-Item -LiteralPath aturan/AGENTS.md,aturan/CLAUDE.md,aturan/KONTRAK.md -Destination proyek
git -C proyek init
git -C proyek add AGENTS.md CLAUDE.md KONTRAK.md
git -C proyek diff --cached
git -C proyek commit -m "Kontrak awal pencarian menu"
```

## Tiga terminal

1. Terminal kendali di folder ekstraksi menjalankan node ruang.mjs rute lalu node ruang.mjs siapkan. Buka run-menu-17/rute.json. Git membuat dua worktree dan dua brief. Pastikan kedua proses memakai basis sama.
2. Dari terminal kedua, masuk ke run-menu-17/fitur, jalankan claude dan tempel fitur.txt dari folder induk. Catat kapan agen berhenti.
3. Dari terminal ketiga, masuk ke run-menu-17/tes, jalankan codex dan tempel tes.txt dari folder induk. Jika agen berubah, ikuti penugasan rute.json. Kedua sesi boleh berjalan paralel.
4. Tanpa akses model, salin fitur/cari.mjs ke run-menu-17/fitur dan uji/cari.test.mjs ke run-menu-17/tes. Catat bahwa berkas ini contoh buatan manusia, bukan keluaran agen.

## Batas keputusan

- Daftar agen di tugas.json adalah keputusan operator setelah melihat akses, tagihan dan prioritas. Skrip tidak membaca akun. Agen aktif pertama yang punya keahlian dan masih bebas memperoleh tugas. Jika hanya satu aktif, tugas lain menjadi manual.
- Masing-masing berkas punya satu pemilik. Risiko selain rendah atau pemakaian di atas anggaran menghentikan rute. Isi angka sesuai proyek sendiri. Nilai USD adalah pagar perencanaan. Penagihan nyata dikendalikan penyedia.
- Untuk tiket baru gunakan ID unik. Jangan mengganti isi tugas.json di tengah pekerjaan. Bila pengembang mengubah kontrak, ulangi rencana dari basis yang disetujui.

## Buktikan sebelum integrasi

Jalankan node ruang.mjs review. Tinjau usulan.patch dan isi worktree review. Perintah berikut memproses kode kiriman. Jalankan sesudah diperiksa dan tanpa kredensial aktif.

```powershell
node --test --test-reporter=tap --test-reporter-destination=run-menu-17/tes.tap run-menu-17/review/cari.test.mjs
Get-Content run-menu-17/tes.tap
git -C proyek apply --check ../run-menu-17/usulan.patch
```

Minta rekan yang tidak menulis fitur atau tes untuk mengaudit. Sebagai pembacaan kedua, buka sesi baru yang hanya dapat membaca di worktree review. Opsi Claude Code dapat menggunakan aturan/peninjau.md di .claude/agents/peninjau.md setelah diperiksa dan dimasukkan pada basis proyek. Opsi Codex dapat menggunakan codex review --uncommitted. Cek kuota sesi terpisah sebelum memanggil model.

Peninjau harus menemukan kegagalan bila filter di salinan uji sengaja dikembalikan ke logika peka kapital. Verifikasi bahwa array masukan tetap sama dan urutan dipertahankan. Isi serah-terima.md. Patch tidak diterapkan otomatis.

Setelah persetujuan, integrator menerapkan patch pada cabang integrasi bersih, mengulang tes yang relevan, menyimpan log serta keputusan di KONTRAK.md dan membuat perubahan untuk ditinjau sesuai proses tim. Untuk kegagalan, jangan menimpa baseline. Simpan bukti, buat ID baru dan ulangi hanya tugas bermasalah dengan versi berkas lain yang sudah diperiksa. Periksa git worktree list. Bersihkan hanya worktree milikmu setelah bukti terarsip dan status bersih, tanpa opsi paksa.

## Memakai kembali pada tugas nyata

Ubah tujuan, daftar kriteria, agen dan peran, berkas serta anggaran di salinan tiket. Contoh berikutnya bisa memisahkan pemetaan SKU dalam src/normalisasi.mjs dan kasus stok nol di test/normalisasi.test.mjs. Jalankan node ruang.mjs rute sku.json, lalu siapkan dan review dengan nama berkas yang sama. Sesuaikan perintah tes dan kontrak. Skrip menangani penambahan atau perubahan berkas biasa di bawah 2 MB per berkas. Untuk migrasi, rename, penghapusan, symlink, berkas biner besar, risiko produksi atau kepemilikan bersama gunakan review manusia dan mekanisme Git tim.
