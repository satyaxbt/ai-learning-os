# Uji alur bisnis, materi belajar dan presentasi

Pada 31 Desember 2026, 16 editor diuji dengan contoh dan isian pengganti di Chrome. Skrip menolak isian kosong pada 14 formulir dan memuat ulang data dari contoh-isian.json. Dua editor khusus memakai ZIP gambar atau video sebagai bahan pengujian. Editor ke-17 memakai dua presentasi enam slide. Rincian setiap alur ada di [audit.json](audit.json).

## Cara mengulang

Di folder aplikasi, siapkan Node.js 24, Python 3 dan Chrome. Jalankan npm ci dan npm run workflows. Untuk menguji hasil unduhan tanpa menulis ulang sampul, atur variabel lingkungan KITS menjadi 1 dan jalankan node research/id-studio/verify.mjs. Tanpa variabel itu, skrip membuat ulang preview.webp dari folder sumber. Versi baru disimpan di reports/screenshots untuk inspeksi lokal.

Saat server pratinjau aktif di port 3211 dan port 4179 kosong, jalankan node research/id-studio/terima.mjs. Pengujian memakai data rekaan serta dua kunci lokal yang berlaku selama proses berjalan. Tidak ada pesan eksternal yang dikirim. Untuk mencetak ulang dua PDF contoh dan menguji editor, jalankan node research/id/verify-slides.mjs lalu npm run workflows.

| No. | Bukti yang diperiksa |
|---|---|
| 41 | Isian jasa diubah. Formulir pada halaman hasil ekspor menerima tujuh jawaban dan menulis brief.txt. |
| 42 | Nama pengirim berubah di draf. ID tim berulang menghentikan ekspor. |
| 44 | Dua rasio dan dua bahasa menghasilkan empat baris keluaran senilai Rp1.800.000. |
| 47 | Jadwal sembilan jam dibaca lewat bot.mjs. Enam tes lokal mencakup bentrok, jam negatif, tanggal dan ID chat. |
| 49 | Editor untuk pembeli memuat merek baru. Dua ZIP dibuka, tujuh PNG 1080 × 1350 diperiksa, isian rusak ditolak lalu contoh kedua dimuat. |
| 50 | Catatan di detik kedua diekspor ke TXT dan JSON. Versi kedua menolak JSON pertama. Impor ulang ke video pertama mengembalikan posisi putar. |
| 51 | Tiga unduhan tinjauan terpisah. Berkas pertama bebas dari nama merek ketiga. |
| 52 | Penurunan durasi dari 60 ke 48 detik terbaca 20%. Ekspor berhenti saat sumber belum dibaca. |
| 53 | Ambang kehadiran mengubah rekomendasi dan baris ID ganda memicu peringatan. |
| 54 | Kelas yang diunduh menahan tugas saat jawaban salah dan membukanya setelah tiga jawaban benar. |
| 55 | Perubahan topik terlihat pada seri baru. Teks publik dan bukti editor tersimpan terpisah. |
| 56 | Filter ID mengecilkan panel menjadi satu proyek. Ekspor data lengkap tetap berisi tiga proyek. |
| 57 | Jumlah pesanan berubah. Batas biaya internal tidak muncul pada permintaan vendor. |
| 58 | Terjemahan baru muncul di trek Inggris. Cue bertumpuk menghentikan ekspor. |
| 59 | Dua ukuran antrean diuji. Batas satu menghasilkan A12, lalu C30, lalu tidak ada pekerjaan baru. |
| 60 | Sembilan pengujian HTTP dan percobaan dari Chrome. Tim pertama bisa mengunduh hasil dan tim kedua melihat daftar kosong. |
| 61 | Enam halaman per PDF, impor dan penolakan JSON, perubahan grafik serta pembukaan ulang HTML hasil ekspor di luar editor dan lewat iframe. |

## Batas

Tes membuktikan perilaku aplikasi lokal dengan bahan uji. Bot Telegram langsung, model Ollama, pemicu Windows di waktu mendatang, pendaftaran pelanggan, penagihan, produksi fisik, publikasi, isi transkrip dan respons pembaca perlu diperiksa terpisah. Presentasi menyimpan data secara lokal. Pembaruan CSV perlu diterapkan ke JSON. Gunakan PDF saat catatan presenter harus tetap privat.
