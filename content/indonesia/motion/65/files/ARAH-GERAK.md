# Cara kerja kipas aksial

Bongkar kipas aksial dalam satu gerakan kamera. Perlihatkan hubungan motor, poros dan bilah, lalu uji apakah arah udara bisa dipahami tanpa narasi.

## Catatan sutradara

Penonton melihat bentuk utuh sebelum memahami komponen. Orbit menyelesaikan geraknya saat sumbu dan koneksi mulai jelas. Bilah berwarna jingga menjadi fokus. Panah hijau hanya muncul setelah pelindung terbuka.

### Kipas utuh · f0–47

Orbit dari arah depan. Pelindung sedikit mundur pada f39. Sapuan awal.

### Empat bagian terpisah · f48–107

Kamera menuju samping. Motor lebih dulu, pelindung f54 dan f58. Aksen f53 dan f85.

### Bilah dan panah udara · f108–179

Orbit ditahan. Label bertahap dan panah bergerak ke kanan. Sapuan f101 lalu f172.

### Perakitan kembali · f180–239

Kembali tiga perempat. Smoothstep hingga f221, tanpa spring poros. Sapu f198.

## Cek tanpa suara

Putar tanpa suara dan minta penonton menunjukkan komponen yang berputar serta arah aliran. Jika jawabannya hanya pelindung, tunda panah dan kurangi sudut kamera agar tepi bilah terlihat.

## Jalur render

### Rumuskan satu hubungan sebab-akibat

```sh
npm install
npm run studio
```

### Render frame pasti dan uji pemahaman

```sh
npm run render
ffmpeg -n -i kipas.mp4 -i efek.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k aliran.mp4
```

## Batas produksi

Ilustrasi edukasi dengan bentuk sederhana. Panah tidak mengukur debit udara dan bukan hasil simulasi fluida.


## Uji perubahan

Label Pelindung pada f136 semula menimpa kisi. Radius kamera horizontal diubah dari 10,2 ke 11,35 dan baseline label dari y632 ke y654. Komponen sekarang tetap terhubung ke teksnya lewat garis.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/explainer-3d-threejs/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/explainer-3d-threejs ke .claude/skills/explainer-3d-threejs di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /explainer-3d-threejs. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
