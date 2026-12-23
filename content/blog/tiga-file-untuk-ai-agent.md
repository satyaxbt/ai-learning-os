---
slug: "tiga-file-untuk-ai-agent"
judul: "Tiga file biar AI agent lu nggak mulai dari nol tiap buka chat"
deskripsi: "Kemarin udah sepakat judul, format, sama jadwal terbit. Pagi ini lu ketik “lanjut”, dia malah ngajak brainstorming nama project lagi."
kategori: "Tutorial"
penulis: "Satya"
status: "published"
tanggal: "2026-12-23"
sumber: ["https://x.com/satyaXBT/status/2071553156727853122","https://x.com/satyaXBT/status/2030627622712189198"]
---
Salah satu hal yang bikin males kalau kerja bareng AI agent tuh pas lu udah ngobrol panjang banget, besoknya harus ngenalin diri lagi.

“Halo, jadi kemarin kita udah…”

Capek juga kalau tiap pagi lu harus bikin episode *previously on* buat agent sendiri.

Di X gue pernah share tiga file yang bisa lu pake buat misahin aturan kerja, keputusan project, sama kerjaan yang belum beres. Namanya **SOUL.md, MEMORY.md, dan TASKS.md**.

Kalau lu baru pertama kali lihat ekstensi .md, isinya bisa sesederhana catatan teks yang dikasih judul dan daftar.

## Coba bayangin lu bikin buletin tiap Jumat

Kita kasih nama buletinnya Jumat Sore. Pembacanya mahasiswa yang pengen nyobain AI tanpa harus ngikutin semua berita teknologi.

Sekarang lu punya tiga catatan.

1. Pakai bahasa sehari-hari. Kalau ada istilah teknis, kasih contoh.
2. Tiap edisi isinya tiga rekomendasi. Tim udah sepakat nggak masukin link afiliasi.
3. Dua rekomendasi minggu ini udah dicek. Satu lagi masih nunggu contoh hasil.

Kalau semuanya lu taruh di satu file terus tiap minggu ditambah, lama-lama agent lu bisa nemu catatan “nunggu contoh hasil” dari tiga bulan lalu. Hasil yang mana dulu nih, bang?

## Isi file-nya pendek aja dulu

**SOUL.md** buat cara kerja agent.

“Tugas lu bantu edit buletin Jumat Sore. Gunakan bahasa sehari-hari dan satu contoh konkret per istilah teknis. Kalau klaim belum punya sumber, tandai. Tunggu persetujuan gue sebelum menerbitkan apa pun.”

**MEMORY.md** buat keputusan yang masih berlaku di edisi berikutnya.

“Pembaca utama kita mahasiswa. Satu edisi berisi tiga rekomendasi. Setiap rekomendasi punya tautan sumber dan contoh yang bisa dicoba. Link afiliasi nggak dipakai.”

**TASKS.md** buat posisi terakhir pekerjaan.

“Edisi 08. Dua rekomendasi sudah dicek. Artikel ketiga tentang konversi PDF masih butuh contoh tabel. Langkah berikutnya, bandingkan satu halaman PDF dengan hasil Markdown. Selesai kalau angka dan labelnya sudah dicocokkan.”

Kalau minggu depan edisinya ganti, lu udah tau catatan mana yang perlu dibersihin.

## Bang, file-nya tinggal ditaruh di folder?

Tergantung agent yang lu pake. Tiga nama tadi contoh cara gue ngebagi konteks. Ada aplikasi yang perlu dikasih instruksi buat baca file tertentu. Ada juga yang cuma bisa baca bahan yang lu lampirin.

Biar gampang ngetesnya, coba buka sesi baru. Lampirin tiga file contoh tadi atau kasih akses baca ke folder project yang sesuai, terus kirim ini.

```prompt
Lu asisten editor yang baru masuk ke proyek buletin gue. Sebelum mulai kerja, baca SOUL.md, MEMORY.md, dan TASKS.md yang gue sediakan.

Pertama, sebutkan file mana yang bisa lu baca. Kalau ada yang tidak tersedia, minta gue menyediakannya. Jangan menebak isinya dari nama file.

Ringkas dalam empat baris apa peran lu, keputusan yang masih berlaku, pekerjaan yang belum selesai, dan satu tindakan berikutnya. Cantumkan nama file pendukung di tiap baris.

Kalau ada dua catatan yang bertentangan, kutip keduanya dan tanyakan mana yang berlaku. Jangan mengubah file atau mengirim apa pun. Tunggu gue mengonfirmasi ringkasan lu.
```

## Tes pake satu perubahan kecil

Ganti isi TASKS.md. Sekarang contoh tabelnya udah beres, tinggal nunggu persetujuan editor.

Buka sesi baru lagi. Kalau dia masih nyuruh lu nyari contoh tabel, minta dia kutip baris yang dipake. Dari situ lu bisa ngecek apakah file yang kebaca versi lama, isinya masih bentrok, atau filenya emang belum kebaca sama sekali.

Oh iya, contoh-contoh tadi sengaja nggak perlu password, API key, atau data pribadi. Simpen yang perlu diingat buat kerjaannya aja.
