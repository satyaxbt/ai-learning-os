# Dari blok biru ke pusaran panah

Ukur ancang-ancang, kecepatan dan pantulan dari satu objek di video. Pakai kurva yang terukur untuk menggerakkan desain baru dengan warna, bentuk dan arah berbeda.

## Catatan sutradara

Perhatikan jeda sebelum gerak utama. Selisih minimum dari posisi awal menghasilkan ancang-ancang, sementara nilai di atas satu mempertahankan pantulan. Gunakan hanya progres horizontal dan beri fungsi baru pada perubahan nilainya. Bentuk, palet, detail dan alur komposisi dibuat dari awal.

### Gerak mundur · f0–20

Kunci kamera. Progres negatif, minimum f20. Ketuk f6.

### Laju meningkat · f21–42

Posisi X menjadi sudut. Progres melewati 0,5 pada f42. Sapu f22.

### Melewati target · f43–67

Perbesar radius tanpa zoom kamera. Puncak f67 mencapai sekitar 1,0716. Aksen f51 dan f63.

### Pantulan mengecil · f68–143

Frame stabil. Panah menyusul tiap dua indeks. Ketuk f78 lalu sapu f99.

## Cek tanpa suara

Putar versi perbandingan tanpa suara. Minta penonton menunjukkan kapan kedua objek mundur dan kapan melewati akhir. Jika hubungan waktunya lemah, kurangi jeda antarpanah sebelum mengubah kurva.

## Jalur render

### Ambil satu shot yang bisa diukur

```sh
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### Ukur pusat warna dari frame hasil encoding

```sh
.venv\Scripts\python.exe bedah.py acuan.mp4
```

### Tunjukkan hubungan waktu kepada penonton

```sh
.venv\Scripts\python.exe banding.py
ffmpeg -n -i perbandingan.mp4 -i efek.wav -map 0:v -map 1:a -c:v copy -c:a aac analisis.mp4
```

## Batas produksi

Mengukur pusat piksel berdasarkan warna. Benda harus terisolasi dan bergerak mendatar. Pan kamera, perubahan skala atau occlusion dapat mengacaukan hasil. Tidak mengidentifikasi preset asli.


## Uji perubahan

Kontrol linear dibuat oleh pembanding.py. F20–62 memakai garis lurus tanpa mundur atau melewati titik akhir. Versi terukur mengambil kurva dari kurva.csv. Bandingkan luas cincin saat f20 dan posisi panah saat f67. Semua bentuk, warna dan jumlah elemen tetap sama.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/bedah-kurva-motion-design/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/bedah-kurva-motion-design ke .claude/skills/bedah-kurva-motion-design di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /bedah-kurva-motion-design. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
