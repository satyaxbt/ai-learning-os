# KALA, soda jeruk merah

Buat iklan soda KALA dari model kaleng, label melengkung, embun dan dua irisan jeruk. Atur pantulan, arah kamera dan bunyi saat kaleng menyentuh meja.

## Catatan sutradara

Ketegangan dibangun lewat jarak kamera, bukan kecepatan putar. Shot A memperlihatkan pantulan dan embun tanpa seluruh siluet. Shot B memisahkan kaleng dari irisan. Shot C mengunci nama rasa ketika kaleng tiba di lantai.

### Detail embun dan nama · f1–48

A, 68 mm dari kiri. Putar −54° menuju −8° dengan perlambatan. Desis ringan di awal.

### Kaleng berputar di udara · f49–95

B, 45 mm lebih lebar. Ancang-ancang f54, jeruk kedua tertinggal 5 frame. Benturan f49 dan desis.

### Jeruk turun di dua sisi · f96–136

Kamera B mendekat pelan. Kurva Bézier menahan akhir putaran. Sapuan menjelang cut.

### Tiba di meja · f137–185

C, 48 mm dekat garis produk. Pantulan pendek f165–172–185. Kontak pada f165 Blender.

### Packshot akhir · f186–216

Kunci sumbu tengah. Tidak ada rotasi logo, tahan 31 frame. Biarkan desis mereda.

## Cek tanpa suara

Putar 9 detik tanpa suara. Minta orang menyebut merek dan rasa. Jika mereka hanya menyebut kaleng merah, kurangi sorotan di atas logo dan tahan kamera C paling sedikit 24 frame setelah pantulan selesai.

## Jalur render

### Mulai dari packshot akhir

```sh
blender --background --factory-startup --python-exit-code 1 --python iklan.py
```

### Sinkronkan tiga kamera dan satu rig

```sh
blender -b kala.blend -f 1,43,96,193
```

### Uji bahan frame demi frame

```sh
blender -b kala.blend -s 1 -e 216 -a
```

### Kunci benturan ke suara dan lakukan uji ingatan

```sh
ffmpeg -n -framerate 24 -start_number 1 -i bingkai/f%04d.png -i efek.wav -map 0:v -map 1:a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart kala.mp4
```

## Batas produksi

Model dan merek fiktif. Contoh tidak mewakili formula, dimensi pabrik, simulasi cairan atau persetujuan iklan komersial.


## Uji perubahan

Frame Blender dihitung mulai 1. Bandingkan f43 dan f180. Lantai licin pada uji pertama memantulkan kotak lampu dan garis logo menempel. Versi final memakai roughness Panggung 0,67 dengan coat nol serta spasi logo 1,08. Lensa B berubah dari 52 ke 45 mm untuk memberi ruang pada gerak jeruk.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/iklan-produk-cinematic-blender/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/iklan-produk-cinematic-blender ke .claude/skills/iklan-produk-cinematic-blender di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /iklan-produk-cinematic-blender. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
