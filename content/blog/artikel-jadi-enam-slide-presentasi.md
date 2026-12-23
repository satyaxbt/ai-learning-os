---
slug: "artikel-jadi-enam-slide-presentasi"
judul: "Cara bikin enam slide dari satu artikel pakai AI"
deskripsi: "Artikel lu udah bagus. Begitu dijadiin PPT, kok malah kayak enam screenshot Word yang dikasih background biru?"
kategori: "Tutorial"
penulis: "Satya"
status: "published"
tanggal: "2026-12-23"
sumber: ["https://x.com/satyaXBT/status/2053415750900256900"]
---
Pernah nggak, lu lagi presentasi, baru mau jelasin poin pertama, temen lu yang duduk di depan udah selesai baca sampe kesimpulan?

Ya gimana, semua yang mau lu omongin udah lu taruh di layar. Lu tinggal berdiri di samping proyektor jadi narator WKWK.

Gue pernah share di X cara gue bikin slide pake ChatGPT. Di reply-nya gue taruh prompt lumayan panjang, sampe warna dan layout juga gue atur. Tapi ada satu bagian dari prompt itu yang menurut gue paling ngaruh.

**Satu slide cukup punya satu kerjaan.**

Biar kebayang, kita pake [artikel teknik Feynman](https://www.nurailabs.xyz/blog/teknik-feynman-buat-belajar-pakai-ai) yang ada di sini. Anggap lu dapet giliran presentasi tiga menit di kelas dan pengen temen lu langsung nyobain cara belajarnya.

## Mulai dari apa yang mau lu omongin

Di artikel ada contoh AI agent yang tiap pagi ngirim rangkuman berita. Kalau semua detail itu lu masukin ke slide, kurang lebih jadinya gini.

**Cara kerja penjadwalan AI agent**

“Program pengatur jadwal di laptop akan memicu agen setiap pukul tujuh untuk mencari berita, merangkum informasi, kemudian mengirim hasilnya melalui bot Telegram selama komputer menyala.”

Gue aja capek bacanya.

Sekarang coba ganti isi layar tadi jadi satu pertanyaan besar.

**Laptop lu mati. Jam 7 pagi, beritanya masih masuk?**

Visualnya cukup laptop tertutup, jam 07.00, sama layar HP yang kosong. Lu kasih jeda sebentar. Biar temen lu nebak dulu.

Penjelasan panjang tadi tetep kepake. Pindahin ke catatan pembicara.

## Begini urutan enam slide gue

| Slide | Yang muncul di layar | Yang lu lakuin |
| --- | --- | --- |
| 1 | Lu paham atau cuma inget jawaban AI? | Minta satu orang jelasin hal terakhir yang dia pelajari. |
| 2 | Coba tutup chat-nya | Kasih waktu sepuluh detik buat mikir. |
| 3 | Kok malah gue yang ngajar? | Kenalin teknik Feynman. Terangkan kenapa kita perlu menjelaskan balik. |
| 4 | Laptop mati. Berita masih masuk? | Ceritain contoh agent, lalu minta mereka nebak. |
| 5 | Jadwalnya jalan di mana? | Gambar dua kemungkinan. Di laptop yang mati atau di server yang masih jalan. |
| 6 | Sekarang giliran lu | Ajak mereka rekam penjelasan sendiri tanpa baca catatan. |

Perhatiin slide 4 dan 5. Kalau digabung, jawabannya udah bocor duluan. Kadang alesan lu perlu slide baru sesimpel itu.

## Prompt yang bisa lu pake

Gue rapihin versi yang pernah gue taruh di X biar bisa lu sesuaikan sama kelas, rapat, atau presentasi ke klien.

```prompt
Lu adalah editor presentasi yang membantu gue mengubah artikel jadi bahan presentasi lisan.

Audiens gue [AUDIENS]. Durasi gue [DURASI]. Setelah presentasi, gue ingin mereka bisa [TUJUAN].

Baca artikel di bagian akhir. Identifikasi satu gagasan utama dan pilih satu contoh yang paling mudah dibayangkan. Kalau tujuannya belum didukung isi artikel, jelaskan bagian yang perlu gue lengkapi dulu.

Susun tepat enam slide. Untuk setiap slide, tulis judul yang bisa langsung dipasang, teks layar maksimal 20 kata, arahan visual yang spesifik, dan catatan pembicara dua kalimat. Pastikan setiap slide punya satu fungsi dan catatan pembicara menambah informasi.

Gunakan latar terang, judul hitam tebal, dan satu aksen biru. Pakai diagram hanya saat ada hubungan yang perlu dijelaskan. Jangan mengarang statistik, kutipan, atau sumber.

Tutup dengan satu aktivitas yang sesuai tujuan. Setelah itu, daftar fakta yang perlu gue cek ke artikel asli.

Artikel gue
[ARTIKEL]
```

## Tes terakhir sebelum buka PowerPoint

Baca judul slide 1 sampe 6 tanpa lihat isinya. Kalau yang kebaca cuma “Pendahuluan, Pengertian, Manfaat, Implementasi, Kesimpulan, Terima Kasih”, coba ganti topiknya dari AI ke budidaya lele.

Masih cocok semua kan? Nah, itu yang perlu lu revisi dulu.

Kalau bahan lu masih berbentuk catatan acak, coba mulai dari [template slide di Prompt Lab](https://www.nurailabs.xyz/prompt-lab/slide).
