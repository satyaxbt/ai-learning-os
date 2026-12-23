---
slug: "landing-page-umkm-pakai-ai"
judul: "Bikin landing page UMKM pakai AI yang nggak berasa template"
deskripsi: "Gue mau pesen 30 nasi box buat acara besok. Udah scroll sampe bawah, gue tau visi misi katering lu. Harga ayam bakarnya masih misteri."
kategori: "Tutorial"
penulis: "Satya"
status: "published"
tanggal: "2026-12-23"
sumber: ["https://x.com/satyaXBT/status/2027281295827452263","https://x.com/satyaXBT/status/2078086040691318850","https://x.com/satyaXBT/status/2077627059434905973"]
---
“Bang, bikinin gue website yang clean, modern, premium, ada animasinya dikit.”

Oke. Tempel logo katering, jadi website katering. Ganti logo sama foto orang megang laptop, jadi website software akuntansi.

Lu pernah dapet hasil kayak gini pas vibecoding? Gue sampe pernah ngoceh di X soal website AI yang isinya gradasi ungu, teks di tengah semua, terus tiga kotak fitur berjajar rapi. Padahal yang pengen gue lakuin cuma pesen makan siang.

Coba kita bikin ulang dari awal. Kali ini ambil satu usaha fiktif, namanya **Dapur Bu Rini**.

## Buka chat pelanggan dulu

Kalau lu bantuin usaha keluarga, coba tanya orang yang tiap hari balesin WhatsApp. Pertanyaan apa yang tiap minggu muncul sampe dia udah hafal jawabannya di luar kepala?

Misalnya jawabannya begini.

- “Bu, kalau 30 kotak kena berapa?”
- “Kalau buat Jumat siang, paling telat pesen kapan?”
- “Bisa kirim ke kampus nggak?”

Tuh, lu udah dapet bahan buat bagian paling atas halaman. Tinggal minta harga terkini, foto isi satu kotak yang beneran dijual, minimal order, aturan pemesanan, sama area kirim. Catet polanya aja, nggak perlu masukin chat pribadi pelanggan ke AI.

## Lihat bedanya pas detailnya masuk

Versi awal yang sering banget muncul kurang lebih gini.

**“Nikmati cita rasa autentik dalam setiap suapan.”**

Sekarang kita isi pake data contoh.

**“Nasi ayam bakar buat rapat kampus, Rp25.000 per kotak”**

“Minimal 20 kotak. Pesan paling lambat dua hari sebelum acara. Antar ke area kampus dan sekitarnya. Ongkir dikonfirmasi lewat WhatsApp.”

Di sebelahnya kasih foto nasi, ayam, sambal, sama lalapan dari sudut pandang orang yang baru buka kotaknya. Tombolnya bisa lu tulis **Cek jadwal pengiriman**.

Kenapa nggak langsung “Pesan sekarang”? Karena di contoh ini, Bu Rini masih perlu ngecek dapurnya sanggup nerima 30 pesanan lagi apa nggak.

## Kasih brief ini ke coding agent

```prompt
Lu desainer web dan frontend developer. Bantu gue bikin satu landing page yang nyaman dibuka dari HP untuk usaha [NAMA USAHA].

Orang yang datang ke halaman ini pengen [TUJUAN]. Pertanyaan yang paling sering mereka tanyakan adalah [PERTANYAAN]. Bahan yang tersedia berupa [DAFTAR ASET]. Ini informasi yang sudah dikonfirmasi pemilik usaha [DATA USAHA].

Sebelum menulis kode, tunjukkan susunan layar pertama beserta teksnya. Tandai informasi yang masih kosong dan tanya gue. Jangan mengarang harga, kontak, testimoni, stok, sertifikasi, atau jumlah pelanggan.

Setelah gue setuju, buat halaman dengan satu tindakan utama, foto produk yang gue sediakan, pilihan paket, aturan pemesanan dan jawaban singkat untuk pertanyaan pelanggan. Gunakan warna dari identitas usaha dan jaga kontras tulisan.

Siapkan tombol WhatsApp berisi draf pertanyaan tentang jumlah, tanggal dan area kirim. Pengunjung harus bisa mengecek pesan sebelum mengirimnya. Jika nomor belum tersedia, jangan buat tautan aktif.

Uji di layar 360 dan 1440 piksel. Laporkan kalau ada teks terpotong, gambar rusak, tombol salah tujuan, atau informasi penting yang susah ditemukan.
```

## Pinjem HP temen lu sebentar

Buka halamannya, terus kasih tugas ini. “Lu mau pesen 30 kotak buat Jumat. Budget makan Rp800 ribu. Cukup nggak?”

Kalau dia bisa jawab “Makanannya Rp750 ribu, sisa Rp50 ribu, tapi ongkirnya mesti gue tanya dulu”, berarti informasi pentingnya kebaca.

Kalau dia masih nyari harga sementara animasi ayamnya udah muter tiga kali, lu tau mana yang perlu dibenerin duluan.
