# Audit 14 panduan Nurai

Diuji 31 Desember 2026 di Windows, Node.js 24 dan Chrome. Setiap direktori bahan disalin utuh ke folder kerja baru. Pembukaan index.html, lebar 320, 768 dan 1280 piksel, galat browser, perilaku masukan dan unduhan diuji melalui audit.mjs. Keempat belas panduan lulus skema proyek. Semua 64 prompt langkah dan adegan unik dan setiap variabel memiliki isian contoh. Nama alat cocok dengan registri Indonesia.

## Hasil

| ID | Bukti | Batas |
| --- | --- | --- |
| 22 | Tiga tes Node lulus. Pencarian ES, soda dan teks kosong menghasilkan 2, 0 dan 3 menu. | Penggabungan lokal diuji dengan contoh. Sesi Claude Code dan Codex terpisah perlu akses pengguna. |
| 23 | PNG diperiksa ukurannya. Brief Susu kurma tanpa harga memblokir unduhan. | Impor skill di Codex belum dicoba. Isian diperiksa lokal dan angka harus dibandingkan dengan brief. |
| 24 | Dua entri JSON Feed publik terbaca. Mode lokal membedakan Baru, Sama dan Berubah. Laporan TXT berhasil diunduh. | Mode web mengambil hingga 10 entri per eksekusi. X memerlukan ID, token baca dan potensi biaya. API X belum diuji. |
| 25 | Tiga unduhan diperiksa dengan teks yang diubah. Tiga contoh awal sama-sama ditutup dengan pertanyaan. | Pedoman menghitung ciri teks. Penilaian gaya dan kebenaran isi tetap di tangan penulis. |
| 31 | Respons tiruan menguji enam permintaan, dua JSON dan median. Formulir CSV menolak kolom kosong. | Belum menjalankan inferensi Ollama. RAM puncak dan skor fakta perlu dicatat sendiri. Angka uji tiruan bukan tolok ukur. |
| 32 | Blender 5.2.3 merender dua PNG 1080 × 1080 dan menyimpan dua proyek BLEND. Hasil warna dibandingkan langsung. | Render dilakukan lewat skrip lokal. Revisi melalui Codex belum diuji. Pakai folder baru tiap pengulangan. |
| 33 | Integritas sembilan berkas ZIP lulus. Semua PNG berukuran 1080 × 1350. Judul kepanjangan menahan ekspor. | Belum mengunggah ke Instagram atau menjalankan agen. Tinjau isi dan keterbacaan di HP. |
| 34 | Klip bawaan berisi 180 bingkai. Rentang khusus 2,25–7,25 detik menghasilkan 150 bingkai dengan pergantian teks di detik 2,25. | Sumber latihan berupa video sintetis tanpa suara. Tinjau sinkronisasi dan area wajah saat memakai wawancara berizin. |
| 35 | Keempat label diganti dan rekaman 720 × 840 diperiksa dengan FFprobe. Contoh MP4 berisi 150 bingkai. | Diagram 2D tanpa audio. Jaga tab aktif selama enam detik dan pakai browser yang mendukung perekaman WebM. |
| 38 | Judul dan unit diganti. CSV serta video vertikal 1080 piksel berhasil diunduh. Data tidak lengkap menahan pemutaran. | Format menerima lima seri dan 12 bulan. Animasi nilai antarbulan hanya transisi visual. Jaga tab aktif 12 detik. |
| 43 | Enam brief dan rute empat peran dibuat. Perubahan draf membatalkan centang. Respons tiruan menguji operan enam peran. | Jawaban otomatis perlu Ollama dan model lokal. Belum ada inferensi nyata. Persetujuan tidak mengirim atau menerbitkan konten. |
| 45 | Goresan baru masuk ke ilustrasi. Ekspor SVG dan PNG serta pembatalan goresan berhasil diuji. | Editor browser menggambar vektor manual. Inferensi gambar memakai Krita AI Diffusion memerlukan versi yang sesuai dan belum diuji. |
| 46 | MediaPipe berjalan di Chrome dengan video sintetis tanpa wajah. Data ekspresi tiruan mengubah pose dan ekspor SVG berhasil. | Webcam fisik dan wajah manusia belum diuji. Pelacak 2D mengunduh kode dan model saat dimuat. Tidak merekam audio. |
| 48 | OBJ latihan diimpor. Sesudah ekspor dan buka ulang, nilai Putar 97 pada Meja tetap tersimpan. | Penampil geometri ringan tanpa tekstur. Belum memindai lokasi fisik. Batas 6 MB, 50.000 titik dan 20.000 bidang. |

## Ulangi pemeriksaan

Jalankan dari direktori site. Perintah pertama membuat salinan baru dan mencetak nama folder kerja. Ganti NAMA-FOLDER dengan nama tersebut pada dua perintah berikutnya. Pemeriksaan nomor 46 memuat kode dari jsDelivr serta model dari Google. Chrome memakai kamera virtual berisi pola sintetis.

```sh
node research/id-systems/audit.mjs
node research/id-systems/kontrak.mjs research/id-systems/NAMA-FOLDER
node research/id-systems/test46.mjs research/id-systems/NAMA-FOLDER/46
```

- audit.mjs memakai Playwright, Chrome, Sharp, Python, FFmpeg serta FFprobe. Pemeriksaan CSV dan video menguji berkas hasil unduhan. Rekaman WebM masing-masing 720 × 840 dan 1080 × 1920. Perintah node research/id-systems/cek.mjs memperbarui tangkapan layar serta hasil-tinjau.webp.
- kontrak.mjs membatasi jawaban tiruan ke proses pengujian yang terpisah. Tidak ada permintaan ke Ollama sewaktu uji tersebut. Waktu yang tercetak tidak boleh dipakai sebagai hasil pengukuran model.
- Untuk pengujian jaringan terpisah pada nomor 24, node pantau.mjs --web menerima dua judul dari https://www.jsonfeed.org/feed.json. Tidak memakai token atau API X. Uji lokal mengubah satu judul setelah dua kali pembacaan.
- Untuk nomor 32, Blender 5.2.3 LTS dipanggil dengan --background --factory-startup --threads 4 --python-exit-code 1 --python studio.py -- laut lalu bata. Render CPU masing-masing selesai dalam kisaran 38–43 detik. Kedua folder menghasilkan studio.blend dan hasil.png. Halaman editor dan preview.webp memakai render tersebut. Blender 5.2 memberi peringatan penghentian Material.use_nodes yang perlu diperiksa lagi untuk Blender 6.
- Untuk nomor 46, tes aliran kamera buatan memeriksa kondisi tanpa wajah dan penghentian kamera. Uji kedua memberi nilai ekspresi terkontrol sehingga indikator miring −1°, kedip 90% dan mulut 80% muncul. robot.svg berhasil dibuat. Tidak ada webcam fisik atau mikrofon yang dibuka.

Folder hasil kerja lokal tertentu dikecualikan dari Git melalui .gitignore di direktori ini. Data uji hanya berada di direktori riset dan tidak termasuk bahan distribusi.
