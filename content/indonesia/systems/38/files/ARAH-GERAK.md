# Laporan pesanan Kedai Merapi

Ubah 60 angka pesanan menjadi bar chart race 14 detik. Pisahkan nilai yang benar-benar tercatat dari nilai peralihan dan tangani posisi seri tanpa mengarang selisih.

## Catatan sutradara

Gerakkan peringkat pada sumbu vertikal, pertahankan skala horizontal sepanjang tahun. Angka bulanan hanya dianggap resmi saat tulisan Nilai bulanan muncul. Pada akhir film kurangi kontras menu lain untuk menahan perhatian pada hasil Desember.

### Lima menu dan skala · f0–29

Kamera tetap. Stagger tiga frame per baris. Sapuan f12.

### Kopi dan Teh berganti posisi · f30–149

Bulan di kanan. Hold empat frame, lalu Bézier simetris. Ketukan saat Maret.

### Nilai seri lalu Jus naik · f150–239

Pertahankan titik nol. Baris meredup ketika berpotongan. Penanda Mei dan Agustus.

### Akhir tahun · f240–359

Skala tidak berubah. Gerak lanjut tiap 30 frame. Aksen sebelum Oktober.

### Simpulan Desember · f360–419

Tahan kamera. Spring hanya pada kartu hasil. Hantam ringan f362.

## Cek tanpa suara

Setelah satu kali menonton tanpa suara, tanyakan kapan Kopi dan Teh seri serta menu mana memimpin Desember. Bila penonton menjawab dari frame Transisi, perpanjang hold atau ubah judul transisi menjadi Perkiraan visual.

## Jalur render

### Buktikan siapa yang memimpin

```sh
npm install
node siapkan.mjs
```

### Buat dua gerak dari satu waktu

```sh
npm run studio
```

### Uji jawaban penonton dan ekspor

```sh
npm run render
```

## Batas produksi

Lima menu, dua belas bulan, CSV sederhana tanpa koma dalam nama. Perubahan di antara dua bulan merupakan interpolasi, bukan data transaksi harian.


## Uji perubahan

Pada f163 dan f320 nama menu yang berpapasan sulit dipisahkan. Versi kedua meredupkan label ketika jarak kurang dari 0,56 slot. Cek angka persis pada f150 dan f360, bukan dari interpolasi di antara dua bulan.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/balapan-grafik-penjualan/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/balapan-grafik-penjualan ke .claude/skills/balapan-grafik-penjualan di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /balapan-grafik-penjualan. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
