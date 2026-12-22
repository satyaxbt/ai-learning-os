# Panduan penulis

1. Jalankan mode review lokal sesuai README. Buka /admin, pilih artikel Markdown atau Artikel baru. Artikel lama di src/data/blog.ts tetap tersedia untuk dibaca dan belum dimigrasikan ke editor.
2. Tulis slug tetap dengan huruf kecil, angka dan tanda hubung. Isi judul, deskripsi, kategori dan isi. Periksa pratinjau di sebelah formulir. Gunakan nama penulis yang menyetujui naskah.
3. Gunakan heading tingkat dua (##) untuk bagian artikel. Tabel Markdown dapat digeser di HP. Tempatkan prompt dalam blok berpagar tiga backtick dengan nama bahasa prompt. Gunakan satu pagar per baris. Pembaca memilih membuka dan menyalin sendiri.
4. Unggah sampul PNG, JPG atau WebP maksimal 4 MB dan beri alt. Gunakan gambar yang izinnya jelas. Simpan tautan sumber lengkap dan slug resource terkait (misalnya kucing atau jurnal) dipisahkan koma. Isi tanggal pemeriksaan untuk klaim produk. Untuk video, letakkan MP4 dan VTT berizin di public/media setelah disetujui, lalu tulis blok video dengan baris pertama /media/nama.mp4, baris kedua /media/nama.vtt dan transkrip pada baris berikutnya.
5. Simpan draf menulis ke content/drafts. Versi draf menutupi artikel dengan slug sama hanya saat review. Terbitkan lokal mensyaratkan penulis dan tanggal valid. Ini menulis Markdown di content/blog dan menyalin sampul ke public/media, lalu menghapus salinan Markdown draf. Muat ulang atau mulai ulang server untuk menyegarkan indeks.
6. Tinjau diff, hak aset dan sumber. Jalankan pemeriksaan README. Commit hanya artikel serta media yang disetujui di branch kerja dan buka PR. Editor tidak mendorong Git atau mengubah produksi.

Untuk perbandingan, cantumkan tugas, kondisi uji yang sama, hasil per skenario dan keterbatasan. Jelaskan harga hanya dengan sumber resmi dan tanggal. Tutorial perlu prasyarat, langkah, hasil dan penanganan kesalahan. Pengalaman pribadi harus berasal dari penulis.

Editor daring dinonaktifkan. Integrasi berikutnya memerlukan otorisasi OAuth sisi server, daftar editor, izin berkas terbatas, repositori dan cabang editorial, serta peninjauan PR sebelum publikasi. Jangan memasukkan token ke browser.