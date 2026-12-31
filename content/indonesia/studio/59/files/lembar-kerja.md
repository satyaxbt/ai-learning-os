# Jadwalkan agen malam yang menyiapkan draf saat lo tidur

## Bahan

ID sumber, catatan teks, batas draf dan satu folder yang bisa ditulis

## 1. Siapkan antrean malam

- [ ] A12 dan C30 berbeda. Batas pada properti max adalah 1.
- Bukti atau lokasi hasil tugas.json dengan dua pekerjaan — ____
- Kalau gagal — Gunakan ID baru untuk revisi sumber. Dua ID yang hanya berbeda kapital dianggap sama.

## 2. Jalankan satu putaran

- [ ] Keluaran awal berlabel Ekstraksi aturan lokal dan memuat kalimat tentang judul yang terpotong.
- Bukti atau lokasi hasil Satu draf dan catatan eksekusi — ____
- Kalau gagal — Jika folder tidak bisa ditulis, pindahkan salinan ke folder dokumen sendiri dan buka terminal di sana.

## 3. Periksa deduplikasi dan opsi model

- [ ] Dua sumber lama tetap memiliki dua file. Jalur model yang berhasil berlabel Draf model lokal.
- Bukti atau lokasi hasil Arsip draf unik dan riwayat pengulangan — ____
- Kalau gagal — Jika layanan belum siap, jalankan tanpa --ollama. Jika aktif.lock tertinggal, pastikan proses lama benar-benar berhenti sebelum memindahkan kuncinya.

## 4. Pasang jadwal Windows

- [ ] Ada satu entri Selesai untuk ID baru pada waktu uji. Tanggal log menggunakan UTC.
- Bukti atau lokasi hasil Pemicu harian yang bisa dihentikan — ____
- Kalau gagal — Jika tidak muncul, klik Run di Task Scheduler dan periksa lokasi, izin tulis serta kondisi daya. Jalur terjadwal awal menggunakan mode aturan.

Jalur bawaan mengekstrak kalimat dengan aturan lokal. Ollama dan pemicu terjadwal Windows perlu diuji di perangkat pengguna.
