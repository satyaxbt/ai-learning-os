---
slug: "cek-isi-pdf-yang-dibaca-ai"
judul: "AI salah baca PDF? Cek dulu baris yang dia baca"
deskripsi: "Lu nanya biaya kirim, AI jawab Rp350 ribu. Di PDF angkanya emang ada. Cuma itu harga sewa proyektor."
kategori: "Tutorial"
penulis: "Satya"
status: "published"
tanggal: "2026-12-23"
sumber: ["https://x.com/satyaXBT/status/2075057352865370524"]
---
Hal paling ngeselin pas ngecek jawaban AI dari PDF tuh kadang lu udah pake fitur cari, angkanya ketemu, halamannya juga bener, terus lu ngerasa aman.

Padahal yang perlu lu cek masih ada satu lagi. **Angka itu punya siapa?**

Gue pernah bahas di X soal ngubah dokumen ke Markdown sebelum dipake buat kerja bareng AI. Biar keliatan kapan cara ini ngebantu, kita pake satu contoh kecil.

## Coba baca tabel ini

Anggap ini potongan proposal acara kampus, halaman empat. Semua angka di sini contoh.

| Keperluan | Biaya |
| --- | --- |
| Cetak poster | Rp120.000 |
| Kirim perlengkapan | Rp50.000 |
| Sewa proyektor | Rp350.000 |

Sekarang bayangin pas teksnya diambil dari PDF, yang keluar malah kayak gini.

“Cetak poster. Kirim perlengkapan. Sewa proyektor. Rp120.000. Rp50.000. Rp350.000.”

Semua kata dan angka masih lengkap. Tapi posisi yang tadinya nunjukin hubungan antara keperluan dan biaya udah ilang. Di dokumen yang punya dua kolom, judul berulang, atau catatan kaki, urutan baca kayak gini gampang kelewat.

Makanya kalau jawabannya aneh, gue bakal minta lihat potongan yang dipake dulu sebelum nambah kalimat “PASTIKAN JAWABAN ANDA AKURAT” di prompt. Caps lock nggak bakal balikin garis tabel lu.

## Tes satu halaman sebelum masukin seratus halaman

Pilih satu halaman yang jawabannya udah lu tau. Ambil yang ada tabel atau layout lumayan ribet sekalian.

1. Buka PDF asli. Catet pertanyaan tesnya, jawaban yang bener, dan posisi buktinya.
2. Kasih PDF ke AI dan minta dia tunjukin label beserta nilai di baris yang sama.
3. Kalau hasilnya kacau, coba ubah halaman itu ke Markdown. Lu bisa pelajari [MarkItDown](https://github.com/microsoft/markitdown) atau [Docling](https://github.com/docling-project/docling).
4. Buka file hasil konversi. Cek sendiri apakah “Kirim perlengkapan” masih satu baris sama “Rp50.000”. Baru ulangi pertanyaan tadi di chat baru.

Kalau file hasil konversi udah salah, ya jangan lu jadiin bahan utama. Untuk tiga baris kayak contoh tadi, jujur lebih cepet bikin ulang tabelnya sendiri.

## Pakai prompt yang bikin buktinya gampang dicek

```prompt
Lu asisten pemeriksa dokumen. Jawab pertanyaan gue hanya dari bahan yang tersedia di percakapan ini.

Pertanyaan gue
[PERTANYAAN]

Buat tabel ringkas dengan kolom jawaban, label asli, nilai beserta satuan, lokasi bukti, dan potongan teks pendukung. Untuk tabel, cocokkan label baris dengan judul kolom yang benar. Periksa apakah ada catatan kaki yang mengubah artinya.

Kalau nomor halaman hilang saat konversi, sebut judul bagian atau nama tabel yang masih terlihat. Jangan membuat nomor halaman sendiri. Kalau posisi label dan nilai terpisah dan hubungan keduanya tidak jelas, tulis “perlu cek visual” dan sebut bagian yang harus gue buka.

Kalau ada perhitungan, tampilkan nilai asal dan operasi hitungnya secara terpisah. Bedakan nilai dari dokumen dan hasil hitung lu.
```

## Kapan gue tetep buka PDF aslinya?

Misal lu lagi baca grafik. Ada dua garis, satu biru dan satu jingga. Keterangan mana yang mewakili penjualan dan mana yang mewakili target ada di pojok kanan atas. Kalau hasil konversinya cuma berisi bulan dan angka, warna garisnya mau lu cari di mana?

Untuk kasus begitu, buka grafik aslinya. Cek legenda, sumbu, sama satuannya. Kalau perlu, ambil potongan grafik lengkap dengan keterangannya.

Terakhir, balik ke contoh proposal tadi. Coba tanya total biaya cetak dan kirim. Jawabannya Rp170.000. Kalau AI bisa nunjukin dua baris sumbernya dan lu udah cocokkan sendiri, baru lanjut ke halaman berikutnya.
