# Pengujian dunia 3D

## Jalur penerimaan

- [ ] Dari spawn berjalan ke kebun barat, ke timur dan kembali melalui pintu. Ulangi urutan sebaliknya. Pastikan setiap bunga hanya bisa diambil sekali.
- [ ] Masuk sebelum misi lengkap. Dekati meja dan tekan E. Lampu harus tetap mati.
- [ ] Dengan dua bunga, nyalakan lampu. Putar kamera penuh di ambang dan tepat di depan meja. Pemain harus tetap terlihat dan dinding tetap menghalangi gerak saat disembunyikan.
- [ ] Lari diagonal ke sudut, pintu dan batang pohon. Periksa apakah pemain meluncur di tepi, berhenti di pantai dan tidak tersangkut setelah melepas tombol.
- [ ] Di HP fisik, gerakkan stik sambil menggeser kamera dengan jari lain. Buka peta, pindah tab dan putar orientasi. Input harus lepas saat jari terangkat.
- [ ] Buka alamat staging dengan cache kosong. Catat ukuran aset, error konsol dan waktu sampai frame pertama. Matikan model tambahan dan pastikan placeholder serta tabrakan masih tersedia.

## Ukur, jangan menebak

Rekam rute 30 detik melalui kebun ramai, pondok dan tepi laut. Ukur frame time median dan persentil 95 di Performance, serta renderer.info.render.calls dan renderer.info.render.triangles setelah render. Angka berubah mengikuti sudut. Mulai dengan target proyek 33,3 ms per frame pada perangkat sasaran untuk 30 fps. Ini sasaran, bukan hasil tes semua perangkat.

| Perangkat, resolusi | Cache | P95 ms | Draw calls | Segitiga | Kompromi | Lulus |
| --- | --- | --- | --- | --- | --- | --- |
| Contoh pencatatan | dingin | isi | isi | isi | catat | belum |

Jika draw call tinggi, kelompokkan prop statis yang sama tanpa kehilangan posisi collision. Jika GPU berat, uji shadow map 512 dan batas piksel lebih rendah satu per satu. Jika memori meningkat, buang tekstur dan geometri sektor yang benar-benar tidak dipakai. Uji ulang kembali ke sektor awal lima kali.

## Risiko yang perlu dicatat saat serah terima

Dunia ini kecil, lantai datar, tanpa combat, save permanen, jaringan atau streaming level. Pencahayaan, angin dan animasi adalah bagian dari contoh visual. Cek hak setiap aset, catat atribusi dan lisensi. Jangan menyebut kompatibilitas HP fisik tanpa tes di perangkatnya.
