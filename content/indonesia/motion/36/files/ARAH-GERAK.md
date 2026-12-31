# Trailer Prompt Lab

Ubah satu klik di Prompt Lab menjadi trailer 15 detik. Rancang gerak kamera, sorotan dan perpindahan panel dari tiga tangkapan layar yang benar-benar diambil dari aplikasi.

## Catatan sutradara

Bangun urutan sebab-akibat. Arah pandang dimulai di catatan kosong, bertemu kursor di kiri atas, mengarah ke paragraf yang terisi lalu ke kriteria prompt. Satu kilat menandai perpindahan dari input ke hasil.

### Masalah dan formulir · f0–55

Perspektif awal −23°. Judul masuk 12 frame setelah panel. Sapuan f16.

### Tombol contoh · f56–109

Dekati kiri atas. Kursor melambat, tekan f99. Ketuk f99.

### Catatan terisi · f110–221

Pan ke isi kolom. Sorotan memanjang f157–206. Aksen f160.

### Kriteria prompt · f222–339

Panel hasil masuk kanan. Wipe f222–269 diikuti judul. Sapu f237, aksen f266.

### Janji penutup · f340–449

Panel keluar ke bawah. Nama muncul dulu, baris kedua menyusul. Ketuk f383.

## Cek tanpa suara

Setelah sekali menonton tanpa suara, tanyakan tombol apa yang ditekan dan apa hasilnya. Jika penonton menyangka presentasinya sudah jadi, ganti penutup menjadi Prompt siap disalin dan tambah waktu baca hasil.

## Jalur render

### Tandai titik klik dan rute pandangan

```sh
npm install
node siapkan.mjs
npm run studio
```

### Uji janji dengan suara dimatikan

```sh
npm run render
```

## Batas produksi

Kursor merupakan ilustrasi interaksi. Aplikasi menyiapkan prompt, sehingga video tidak menjanjikan file presentasi.


## Uji perubahan

Pada f320 panel lama memotong ujung kata hasil. Ukuran judul kini 70 px. Label kiri masuk lagi sesudah panel selesai menyapu layar. Angka 70 perlu diuji ulang bila panjang kata berubah.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/rekam-prompt-lab-peluncuran/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/rekam-prompt-lab-peluncuran ke .claude/skills/rekam-prompt-lab-peluncuran di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /rekam-prompt-lab-peluncuran. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
