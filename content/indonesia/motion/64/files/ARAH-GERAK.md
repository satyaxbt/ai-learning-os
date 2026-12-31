# ARUS, festival desain gerak di Bandung

Bikin identitas bergerak untuk festival ARUS. Mulai dari satu titik, susun 42 bentuk menjadi pusaran, lalu buka nama acara dengan transisi yang mengikuti arah putaran.

## Catatan sutradara

Pusatkan perhatian pada lubang gelap dari 42 keping. Pusaran boleh keluar frame sewaktu terbentuk, tetapi harus mengosongkan separuh kiri sebelum nama muncul. Titik hijau menjadi satu-satunya objek yang memantul pada penutup.

### Delapan titik merapat · f0–25

Kamera terkunci di pusat. Antisipasi f4–16, lepas ke luar. Ketuk f17.

### Pita tumbuh melingkar · f26–74

Skala pusat naik. Stagger 0,68 frame per keping. Sapu f33 lalu hantam f53.

### Pusaran membelok · f75–137

Pusat berayun horizontal. Rotasi bertahap menuju kurva balik. Sapu f76 dan ketuk f102.

### Bidang warna menyapu · f138–178

Geser komposisi ke kanan. Bézier simetris, wipe miring. Sapu f145.

### ARUS dan titik hijau · f179–299

Kunci bingkai akhir. Huruf berjarak 5 frame, damping titik 14. Aksen f179 lalu ketukan bertahap.

## Cek tanpa suara

Putar sekali tanpa suara. Minta penonton menyebut nama acara dan menunjukkan ke mana pusaran pindah. Jika nama luput, kurangi skala Cangkang di akhir dan majukan masuknya wordmark enam frame.

## Jalur render

### Kunci papan gaya dan batas kerja agen

```sh
npm install
npm run studio
```

### Pasang efek pada perubahan arah

```sh
npm run suara
```

### Render, lihat tanpa suara, revisi satu kali

```sh
npm run render
```

## Batas produksi

Render proyek diuji langsung. Sesi Claude Code memakai akun pengguna dan belum dijalankan di sini.


## Uji perubahan

Bandingkan f262. Tracking awal −14 px membuat beberapa huruf menyatu. Versi uji kedua memakai −8 px, ukuran nama 169 px, dan menggeser pusat Cangkang sembilan piksel ke kanan di posisi akhir. Jangan memindahkan titik hijau sebelum memastikan kerning terbaca.

[Buka perbandingan frame](breakdown/CATATAN.md).

## Memakai skill proyek

Baca [instruksi agen](skills/motion-graphics-claude-remotion/SKILL.md) dahulu. Kamu bisa meminta Claude Code membaca file tersebut langsung. Untuk menjadikannya perintah proyek, salin folder skills/motion-graphics-claude-remotion ke .claude/skills/motion-graphics-claude-remotion di dalam satu proyek ini. Periksa kembali isinya, buka Claude Code di direktori proyek, lalu ketik /motion-graphics-claude-remotion. Cek biaya sesi dan tinjau diff sebelum eksekusi. [Dokumentasi skills](https://code.claude.com/docs/en/skills).
