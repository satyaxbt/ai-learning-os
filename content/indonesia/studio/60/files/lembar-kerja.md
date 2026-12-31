# Uji ide layanan berbayar dari proyek open source dengan dua akun lokal

## Bahan

CSV sederhana, identitas proyek dasar, catatan izin dan kebutuhan tim

## 1. Inventarisasi kode dasar

- [ ] Setiap dependensi yang ingin didistribusikan punya rujukan sumber.
- Bukti atau lokasi hasil Catatan asal dan izin komponen — ____
- Kalau gagal — Jika izin belum jelas, sisihkan komponen dan lanjutkan hanya dengan contoh lokal.

## 2. Bandingkan utilitas dan layanan tim

- [ ] Tas memiliki jumlah berupa teks 17. Baris dengan terlalu banyak kolom memblokir unduhan.
- Bukti atau lokasi hasil Konversi acuan dan satu fitur yang akan diuji — ____
- Kalau gagal — CSV latihan tidak menerima kutip atau koma di dalam nilai. Pakai input sederhana atau parser khusus untuk data kompleks.

## 3. Jalankan layanan dua akun

- [ ] Tim 1 bisa membuka JSON, sementara daftar Tim 2 kosong.
- Bukti atau lokasi hasil Dua sesi dengan daftar pekerjaan terpisah — ____
- Kalau gagal — Jika port 4179 dipakai, tutup salinan layanan sendiri yang lama. Gunakan kunci dari proses saat ini.

## 4. Uji batas sebelum menawarkan paket

- [ ] Habisnya kuota satu tim tidak menghalangi tim lain. Kunci dan daftar lama berakhir saat server dimatikan.
- Bukti atau lokasi hasil Layanan uji lokal dengan laporan kelayakan — ____
- Kalau gagal — Jika uji pemisahan gagal, hentikan server dan gunakan data fiktif sampai semua pengujian kembali lulus.

Prototipe internal menyimpan data di memori. Belum ada transaksi, akun permanen, sertifikasi lisensi atau layanan publik.
