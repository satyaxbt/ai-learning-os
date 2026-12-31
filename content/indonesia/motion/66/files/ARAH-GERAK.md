# Kenapa luas lingkaran πr²?

Jelaskan asal rumus luas lingkaran dengan memindahkan 20 juring satu per satu. Warna, busur dan garis tinggi membantu penonton mengikuti perubahan bentuk.

## Catatan sutradara

Warna merah dan hijau membagi lingkaran menjadi dua setengah keliling. Pertahankan setiap sektor sebagai benda kaku. Mata mengikuti susunan bergantian, lalu busur atas diberi warna kuning ketika penonton perlu mengingat πr.

### Lingkaran dan jari-jari · f0–59

Tahan skala tetap. Tulis pertanyaan, munculkan radius. Ketuk f23.

### Dua kelompok warna · f60–149

Bidang pandang tetap. Ganti radius dengan 20 juring. Aksen f73.

### Juring tersusun bergantian · f150–254

Pusat bergeser melalui objek. Stagger 20 persen dan kurva kubik. Sapuan f150.

### Busur dan tinggi · f255–359

Garis ukur di kanan. Sorotan muncul sesudah bentuk diam. Aksen f253 lalu sapu f305.

### Persamaan akhir · f360–449

Tidak ada zoom. Tulisan terakhir masuk selama 1,2 detik. Ketuk f394 lalu jeda.

## Cek tanpa suara

Putar sekali tanpa suara. Tanyakan apa arti busur kuning dan mengapa tinggi hanya mendekati r. Jika jawaban menyebut lebar tepat πr pada 20 juring, tambah waktu pembanding 12 versus 40 sektor sebelum rumus muncul.

## Jalur render

### Tentukan kesimpulan dan batas ilustrasinya

```sh
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe -m manim --version
```

### Bangun bentuk sebelum membuat transisi

```sh
.venv\Scripts\python.exe -m manim -ql juring.py Juring
```

### Buka rumus ketika bentuknya siap

```sh
.venv\Scripts\python.exe -m manim -qm --fps 30 --format mp4 -o juring.mp4 juring.py Juring
```

### Tempatkan efek sebagai isyarat belajar

```sh
ffmpeg -n -i media/videos/juring/720p30/juring.mp4 -i efek.wav -map 0:v -map 1:a -c:v copy -c:a aac luas.mp4
```

## Batas produksi

Susunan berhingga merupakan pendekatan ke persegi panjang. Video mengajarkan intuisi geometri. Bukti limit ringkas tersedia di paket.


## Uji perubahan

Di f210 semua juring semula bertumpuk karena lintasan dari dua sisi saling silang. Pemetaan j sekarang membalik urutan kelompok atas dan mengangkat dua baris ke sisi berlawanan. Luas sektor tetap sama.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/animasi-edukasi-manim/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/animasi-edukasi-manim ke .claude/skills/animasi-edukasi-manim di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /animasi-edukasi-manim. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
