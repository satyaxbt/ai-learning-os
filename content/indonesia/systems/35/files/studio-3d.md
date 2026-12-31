# KIRA 04 · animasi produk 3D

## Berkas kerja

- kira.blend adalah proyek asli untuk Blender 5.2. Buka salinan, arahkan tampilan ke kamera aktif dan scrubbing frame 1, 35, 75 dan 150.
- kira.py membangun ulang geometri dan seluruh keyframe. Salin skrip saja ke direktori kosong untuk regenerasi karena skrip menolak menimpa kira.blend.
- timing.csv mencatat transform grup induk. Ubah keyframe induk melalui Graph Editor. Menyunting CSV sendiri tidak memperbarui scene.
- preview.mp4 di akar ZIP adalah hasil render 3D. index.html, lapisan.csv dan contoh.mp4 adalah latihan diagram dua dimensi untuk menentukan urutan awal.

## Render dari terminal

Buka terminal di folder salinan yang berisi kira.blend. Gunakan alamat aplikasi Blender yang terpasang jika nama perintah belum dikenali. Pastikan direktori frames kosong untuk revisi baru. Proyek melewati frame yang sudah ada.

```sh
blender -b kira.blend -f 1,35,75,150
blender -b kira.blend -s 1 -e 150 -a
ffmpeg -n -framerate 25 -start_number 1 -i "frames/kira-%04d.png" -frames:v 150 -an -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart kira.mp4
ffprobe -v error -show_entries stream=width,height,duration,nb_frames -of json kira.mp4
```

Jalankan baris FFmpeg langsung di terminal. Jika menggunakan berkas batch Windows, karakter persen dalam pola penomoran perlu digandakan.

## Bangun ulang dari skrip

Hanya jika membuat varian. Gunakan salinan kira.py dalam direktori baru. Baca skrip sebelum menjalankan.

```sh
blender -b --factory-startup --python-exit-code 1 --python kira.py
```

## Ulasan visual

1. Tutup harus tetap masuk bingkai saat kamera mulai menjauh. Untuk perubahan dimensi, uji frame 28–45 dan 106–123.
2. Tiga grup bergerak mengikuti sumbu Z. Periksa jarak aktual pada tampak samping. Pada kamera miring, proyeksi cincin dapat melintasi tepi saringan selama transisi.
3. Label menjadi anak kamera dan diatur untuk pose ini. Sesuaikan posisi pin dan ukuran teks jika dimensi atau kamera berubah. Pastikan nomor 02 tetap merujuk saringan.
4. Untuk produk komersial, cocokkan geometri dan urutan dengan CAD atau foto bongkar berizin. Minta persetujuan teknis. Contoh ini wadah fiktif, tanpa klaim tahan bocor.
5. Putar awal dan akhir berulang. Bila menambahkan suara berizin di editor, tempatkan klik lembut pada frame 125, 132 dan 139. Turunkan volumenya bila ketiganya terdengar seperti satu benturan keras.
