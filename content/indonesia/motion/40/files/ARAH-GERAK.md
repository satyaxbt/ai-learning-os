# Puisi perjalanan enam kata

Susun enam kata menjadi animasi huruf 15 detik. Lengkung kata jembatan mengikuti bentuk jembatan, kecil menyusut dan senja menutup adegan dengan matahari turun.

## Catatan sutradara

Jembatan menjadi kata paling panjang dan paling lama dipertahankan di tengah. Putar sedikit kata lewat, lengkungkan tiap huruf jembatan pada baseline bersama, kecilkan kata kecil, kemudian turunkan matahari tanpa menutup huruf senja.

### Pulang · f0–59

Masuk dari baseline. Tunggu f15 lalu huruf memantul. Ketuk f15.

### Lewat · f60–101

Miring ke kanan. Rotasi mendekati nol. Sapu f60.

### Jembatan · f102–203

Bentuk lengkung di tengah. Stagger per huruf lalu tahan. Hantam f102.

### Kecil lalu saat · f204–308

Perkecil pusat kata. Skala turun lalu wipe singkat. Ketuk f204 dan sapu f252.

### Senja · f309–449

Pertahankan posisi baca. Matahari turun setelah judul masuk. Aksen f309 lalu sapuan akhir.

## Cek tanpa suara

Tanyakan kata mana yang membentuk jembatan dan mana yang menyusut. Jika penonton hanya ingat warna, hilangkan efek pada kata sebelum jembatan dan tambah waktu baca sesudahnya.

## Jalur render

### Ubah detik menjadi frame yang bisa diperiksa

```sh
npm install
node siapkan.mjs
```

### Beri makna pada lintasan tiap huruf

```sh
npm run studio
```

### Render dan pasangkan suara milikmu

```sh
npm run render
```

## Batas produksi

Contoh berisi efek nonmusik. Rekaman manusia dan pemeriksaan pengucapan perlu dilakukan dengan suara kamu sendiri.


## Uji perubahan

Pada f403 lingkaran terang mengganggu kata senja. Pusat matahari dipindah ke kanan. Pantulan air ikut dipindah sehingga penonton tidak memerlukan bayangan teks yang berat.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/lirik-ikuti-vokal/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/lirik-ikuti-vokal ke .claude/skills/lirik-ikuti-vokal di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /lirik-ikuti-vokal. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
