# Asisten Telegram untuk Memeriksa Jadwal dan Kapasitas Kerja

## Bahan

Jadwal, jam terkunci tiap proyek, bahan, permintaan baru dan kode tagihan

## 1. Isi jadwal operasional

- [ ] Tiga jam Rintik ditambah dua jam Sela tetap terpesan meski bahan Rintik belum lengkap.
- Bukti atau lokasi hasil jadwal.json untuk satu hari — ____
- Kalau gagal — Periksa ekstensi tersembunyi atau akhiran (1) pada unduhan.

## 2. Uji tanpa token

- [ ] Bentrok 2 jam berubah menjadi Sisa 0 jam dan invoice S-08 masih tercantum.
- Bukti atau lokasi hasil Ringkasan terminal dan enam uji lokal — ____
- Kalau gagal — Jika berkas tidak terbaca, kembalikan jadwal contoh dan pastikan terminal berada di folder yang benar.

## 3. Kenali percakapan sendiri

- [ ] Hanya satu percakapan yang cocok dengan kode yang baru dikirim.
- Bukti atau lokasi hasil ID pribadi dan token di lingkungan proses — ____
- Kalau gagal — Gunakan kode baru dan satu pembaca untuk bot khusus uji. Jika token bocor, cabut di BotFather.

## 4. Minta agenda lewat chat

- [ ] Pesan biasa diabaikan. Menjalankan ulang tidak menghapus proyek.
- Bukti atau lokasi hasil Agenda lokal atau balasan pribadi /pagi — ____
- Kalau gagal — Jika tidak dibalas, periksa koneksi, ID, dan apakah bot sudah memakai webhook. Gunakan bot baru untuk mode polling.

Bot API langsung dan token pengguna belum dicoba. Kalender dan pembayaran tidak diubah.
