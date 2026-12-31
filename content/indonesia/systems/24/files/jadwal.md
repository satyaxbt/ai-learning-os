# Satu pemeriksaan per pagi

1. Uji node riset.mjs web dari folder ekstraksi dua kali. Buka temuan-*.json dan cocokkan kode dengan indeks.jsonl. Arsipkan indeks bersama konfigurasi per topik.
2. Di Windows Task Scheduler pilih Create Basic Task. Gunakan jadwal harian 08.00 pada zona waktu komputer. Pilih Start a program, isi jalur node.exe dari Get-Command node. Pada Arguments isi riset.mjs web. Pada Start in isi alamat lengkap folder ekstraksi, tanpa tanda kutip.
3. Setelah jadwal pertama, periksa Last Run Result, waktu temuan dan apakah jumlah baru sesuai. Jangan menjalankan dua instance bersamaan. Tinjau 403, 429 atau respons tak lengkap sebelum mencoba ulang. Gunakan hak pengguna biasa.
4. Mode x tetap manual agar anggaran terkontrol. Indeks hanya menyimpan ID melalui URL dan tanggal. Satu halaman hanya mencakup maksimal sepuluh hasil terkini. Baca isi melalui tautan resmi. Jangan mengirim teks post mentah ke layanan AI atau menyimpannya untuk pelatihan.
5. Mode olah membuat pertanyaan dari judul web di model lokal. Isi verifikasi.csv setelah membaca artikel. Jika ada dua klaim yang saling bertentangan, pertahankan dua catatan dan jelaskan apa yang belum diketahui.
