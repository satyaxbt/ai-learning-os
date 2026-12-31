# Pemeriksaan sebelum tayang

- [ ] Tinjau studio/index.html dan studio/karya.js. Cari Rana, Luma, Muara, Riuh, example.com dan 2026. Ganti seluruh contoh yang bukan milikmu, termasuk title, description, nama tombol, alt, kredit dan mailto.
- [ ] Samakan daftar dalam karya.js dengan urutan kartu di HTML. Buat nama proyek baru bermakna, bukan sekadar nomor.
- [ ] Ganti gambar utama dan kedua varian srcset. Periksa ukuran yang benar-benar dimuat dengan DevTools Network. Gambar pertama jangan lazy. Pasang poster, controls, playsinline dan preload="none" pada video tambahan. Beri caption WebVTT jika ada ucapan.
- [ ] Periksa lebar 320, 390, 768 dan 1440. Tab ke tombol, Enter, Escape, lalu pastikan fokus kembali ke pemicu. Uji pengaturan gerak dikurangi dan zoom 200%.
- [ ] Minta orang baru membuka karya paling meyakinkan lalu menemukan kontak tanpa arahan dalam 30 detik. Catat waktu, salah tekan dan alasan berhenti. Jika bingung, perjelas label di atas karya atau pindahkan Kontak ke navigasi yang terlihat. Ulangi dengan pembaca berbeda.
- [ ] Jalankan Lighthouse mobile tiga kali di HTTPS dan catat median. Sasaran data lapangan persentil ke-75 adalah LCP ≤ 2,5 detik, INP ≤ 200 ms dan CLS ≤ 0,1. Uji lab tidak membuktikan INP lapangan.
- [ ] Simpan salinan rilis terakhir. Pastikan folder publik hanya berisi isi studio/, font dan lisensinya. Jangan ikut mengunggah referensi, file proyek, catatan internal, atau kredensial.
- [ ] Setelah disetujui pemilik, unggah ke Pages, cek alamat pages.dev, buka Custom domains di proyek lalu tambahkan nama domain. Jika DNS eksternal dipakai untuk subdomain, ikuti target CNAME yang disediakan. Periksa HTTPS, tautan, email dan fallback 404. Catat cara kembali ke deployment sebelumnya.
