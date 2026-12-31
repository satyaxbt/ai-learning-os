# Audit proyek web, gim, desain dan patungan

Pemeriksaan 31 Desember 2026 mencakup nomor 8–21 dan 29. Setiap panduan menghubungkan enam tahap dari bahan contoh, penyesuaian milik pengguna, sampai hasil yang dibuka di lokasi baru. Status tetap diuji sebagian. Aset, ilustrasi, karakter dan data contoh dibuat untuk latihan. Estimasi nol rupiah berlaku untuk jalur lokal dengan perangkat dan bahan sendiri. Tidak ada akun, API, pembelian atau pengiriman data saat contoh lokal dijalankan.

## Alur yang diuji

Buka index.html dari hasil ekstraksi. Tekan Buat versi lo, ganti parameter, periksa Lihat hasil lalu pilih Simpan proyek dan Unduh hasil. Proyek menyertakan editor dan parameter terbaru. Hasil akhir berupa HTML mandiri tanpa editor. File media yang sengaja dimasukkan sebagai bagian karya ikut tertanam. Gambar acuan perbandingan untuk 10, 17 dan 19 dikeluarkan saat ekspor. Bukti khusus setiap nomor dan batas fungsi tersedia di audit.json.

- 8–10. Kamera memutar klip uji MP4 satu detik dan buku menampilkan gambar lokal. Dialog melepaskan media ketika ditutup. Cerita berganti bab mengikuti tombol dan guliran. Katalog menolak kombinasi filter kosong, menghapus pilihan lama dan menulis permintaan ke TXT. Acuan PNG katalog diambil dari contoh akhir.
- 11–14. Tiga gambar lokal berbeda dan keterangan diuji lewat tombol bagian kamera. Titik klik di pusat lensa memanggil pasangan pertama. Desktop memuat WAV uji senyap satu detik dan menulis TXT. Kalkulator kapasitas kustom menghasilkan TXT dengan kelebihan lima jam. Agenda menolak jam terbalik serta bentrokan dan mengizinkan jadwal bersambung.
- 15–18. Pergantian giliran dan lima lompatan lewat tombol layar mencapai akhir permainan. Desa menyimpan tiga kegiatan per putaran dan bisa dimulai ulang. Lebar dada robot mengubah profil ekstrusi. Mode diam, jalan dan lari memakai sendi kaku. JSON aset warung diperiksa untuk nama, sepuluh objek, skala dan posisi Y tanpa panggung. Impor mesin pihak ketiga belum diuji.
- 19–21. SVG tiga panel diperiksa untuk lebar dan teks dengan tanda &. Logo wajik menghasilkan 20 gambar dan bayangan pada papan SVG. Nilai yang mengandung tag ditolak. Ikon Rumah mengganti simbol pertama, file gabungan memuat 24 simbol dan versi 16 piksel bisa diunduh terpisah.
- 29. Struk rekaan dimuat lokal. Nilai bawaan Rp116.726 direkonsiliasi dengan empat pemesan. Uji menu manual dua baris menolak selisih Rp1 dan menerima Rp12.001. Tagihan TXT mencantumkan nama baru serta bagian pertama Rp5.501. Pengambilan teks otomatis, transfer dan pesan tidak dijalankan.

## Pemeriksaan dari direktori site

- `node node_modules/tsx/dist/cli.mjs research/id-creative/validasi.ts` memeriksa skema, URL, ID terkait, slug, variabel dan 105 prompt unik termasuk instruksi agen.
- `node research/id-creative/tes.mjs` menguji interaksi awal dengan Chrome melalui Playwright di 1280 × 720 serta lebar 360. Hasil dirangkum di contoh.webp. Gunakan PREVIEW=1 hanya untuk memperbarui pratinjau dan acuan katalog.
- `node research/id-creative/hasil.mjs` memakai salinan baru per nomor. HTML hasil mandiri disimpan di luar folder sumber kemudian dibuka pada lebar 360 bersama uji proyek yang bisa diedit. Hasil tercatat di uji-ekspor.json. FFmpeg hanya dibutuhkan oleh tes 8 untuk membuat sinyal uji MP4.
- `node research/id-creative/bingkai.mjs` meniru penampil pada halaman HTTPS uji lokal lewat intersepsi Playwright dengan CSP dari reader.tsx. Di lebar 350, pratinjau dan unduhan diuji dari iframe dengan allow-scripts dan allow-downloads. Uji mencakup tombol formulir pada 10 dan 29. Bukti di uji-iframe.json. Percobaan dengan halaman kosong tanpa origin sempat menghentikan Chrome sehingga tes menggunakan halaman beralamat.
- `node node_modules/eslint/bin/eslint.js research/id-creative` memeriksa skrip.

Empat proyek WebGL menggunakan Three.js 0.188.0 dari distribusi resmi via jsDelivr. engine.mjs menggabungkan pustaka saat perakitan awal dan mempertahankan lisensi MIT di HTML serta THREE-LICENSE.txt. Menjalankan proyek tidak memerlukan perakitan ulang. Pemeriksaan memakai akselerasi WebGL perangkat lunak. Perangkat fisik lain, browser selain Chrome, teknologi bantu, layanan AI dan penggunaan produksi belum diuji.
