# Audit praktik 61 workflow NuraiLabs

Setiap bagian mencatat kekurangan versi sebelumnya, cara memulai dari ZIP yang sudah diekstrak, hasil yang dapat diperiksa dan bagian yang masih membutuhkan akses terpisah.

## 1. Bikin film pendek anime dengan karakter yang konsisten

**Sebelum audit** Cerita berhenti pada perpindahan tempat dan cuplikan pendek.

**Langkah awal** Putar contoh/versi-0.mp4, baca dialog.srt lalu ubah DATA.dialog dan warna dua jaket di index.html. Setelah instalasi tahap pertama, jalankan node render.mjs 0 hasil.mp4.

**Hasil** hasil.mp4 memuat 1.080 frame. Karcis berbalik di detik 22–23 dan dua penumpang masuk gerbong di detik 25.

**Pengujian** Render ulang lengkap menghasilkan H.264 1280 × 720 selama 45 detik. Empat tepi shot dicek dari video.

**Batas** Film pendek bergaya animatik dua dimensi dengan dialog tertulis. Suara direkam sendiri bila perlu.

## 2. Jaga wajah karakter tetap sama dari berbagai sudut kamera

**Sebelum audit** Lima wajah bawaan hanya bisa dilihat dan disimpan.

**Langkah awal** Buka index.html dan pilih PNG dari contoh/0.png sampai contoh/90.png di lima slot. Ganti satu per satu dengan potret karakter milik lo.

**Hasil** Simpan versi Lima sudut dan Garis ukur sebagai bersih.png dan ukur.png. Lima wajah harus terlihat tanpa tulisan Belum diisi.

**Pengujian** Lima PNG terpisah dimuat, posisi satu wajah digeser dan dua PNG 1280 × 720 diunduh dari Chrome.

**Batas** Lo perlu menyiapkan lima sudut. Alat ini menyusun gambar dan membantu pengecekan visual, tanpa membuat sudut baru otomatis.

## 3. Bikin lembar referensi karakter untuk produksi video AI

**Sebelum audit** Lembar Lara belum menerima aset produksi karakter lain.

**Langkah awal** Buka index.html. Masukkan depan.png, serong.png, tiga ekspresi dan halte.png dari contoh atau siapkan enam gambar lo. Isi nama, palet dan catatan.

**Hasil** Unduh acuan.png dan tes-halte.png. Cocokkan tinggi tas, syal dan jepit di kedua hasil.

**Pengujian** Enam PNG transparan dimuat. Lembar dua badan, tiga kepala dan satu adegan halte tersimpan sebagai dua PNG terpisah.

**Batas** Gambar pose, ekspresi dan adegan uji disiapkan sendiri. Palet pada kartu mencatat warna tanpa mengecat ulang foto.

## 4. Perbaiki satu adegan AI yang rusak tanpa mengulang seluruh video

**Sebelum audit** Ekspor terakhir menggambar versi bersih dari awal. Sambungan file belum teruji.

**Langkah awal** Pakai Node.js, FFmpeg dan ffprobe. Jalankan node tambal.mjs contoh/versi-0.mp4 contoh/isi.mp4 72 120 sambungan.mp4.

**Hasil** sambungan.mp4 tetap 192 frame. Gagang gelas stabil di batas 71/72 dan 119/120.

**Pengujian** Tambalan 48 frame berhasil pada MP4 bisu dan MP4 dengan audio. Salah panjang 49 frame ditolak.

**Batas** Siapkan take pengganti yang cocok. Kedua video perlu ukuran dan fps tetap yang sama. Video dikodekan ulang, jalur suara pertama asal dipertahankan.

## 5. Bedah video referensi jadi rencana syuting

**Sebelum audit** Catatan shot belum terhubung ke file referensi pilihan pengguna.

**Langkah awal** Dengan Node.js, FFmpeg dan ffprobe, jalankan node bedah.mjs contoh/versi-0.mp4 shot.csv bedah. Cocokkan batas potongan dengan delapan PNG.

**Hasil** bedah/durasi.csv berisi empat durasi 3, 5, 4 dan 3 detik. Bandingkan rencana jam di shot.csv dengan contoh/versi-1.mp4.

**Pengujian** Dua video 360 frame dirender. Delapan gambar tepi diambil dari MP4 kincir memakai indeks CSV.

**Batas** Batas shot ditandai manual. Skrip mengekstrak gambar dan durasi. Video jam adalah animatik rencana syuting.

## 6. Animasikan logo tanpa merusak bentuk aslinya

**Sebelum audit** Logo bawaan disalin ke kode. Mengubah SVG saja belum mengubah video.

**Langkah awal** Buka index.html dan muat simpul.svg. Periksa Uji selisih di f119. Setelah instalasi, jalankan node render.mjs 0 hasil.mp4.

**Hasil** hasil.mp4 memuat tujuh bukaan selama 5 detik. Dua lubang pada simbol tetap terbuka.

**Pengujian** SVG benar-benar diimpor. Uji f119 mendapati nol piksel merah di atas 180 pada gambar selisih. Render menghasilkan 120 frame.

**Batas** Menerima satu path SVG tertutup dengan aturan evenodd dalam viewBox contoh. Warna dan nama diatur di HTML.

## 7. Atur gerak kamera sinematik di video AI

**Sebelum audit** Tiga gerak kamera tersedia di pemutar, dengan satu ekspor sebagai contoh.

**Langkah awal** Bandingkan tiga MP4 di contoh. Pilih mode di index.html. Setelah instalasi, gunakan node render.mjs 2 ikuti.mp4 untuk gerak mengikuti.

**Hasil** ikuti.mp4 berdurasi 6 detik. Gerobak tetap di sekitar pusat gambar saat kios bergeser.

**Pengujian** Tiga versi 1280 × 720 masing-masing 144 frame dirender dan diperiksa dengan ffprobe.

**Batas** Ilustrasi lokal memakai proyeksi berlapis. Opsi Runway Gen-4.5 perlu paket dan kredit. Generasi AI belum dijalankan.

## 8. Bikin portofolio interaktif pakai AI

**Sebelum audit** Kamera dan buku membuka animasi contoh. Pemilik portofolio harus menyunting skrip untuk memasang karya.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi nama meja. Pilih film dan ilustrasi sendiri, lalu tulis judul serta kredit tiap karya.

**Hasil** Buka meja-karya.html. Putar film sampai selesai, tutup, lalu periksa gambar dan kredit di buku.

**Pengujian** Di Chrome, satu MP4 uji dan satu gambar lokal ditanam di HTML. Video diputar, dilepas saat dialog ditutup dan gambar dibuka lewat buku.

**Batas** Gunakan satu klip MP4 atau WebM hingga 10 MB dan satu gambar hingga 4 MB. Kodek perlu didukung perangkat penerima.

## 9. Bikin website sinematik yang ceritanya bergerak saat di-scroll

**Sebelum audit** Cerita bawaan terikat ke array dan tidak ada ekspor pembaca.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Ganti judul cerita, warna air dan tiga pasang judul serta kalimat bab.

**Hasil** Buka selam.html. Turun dua kali sampai bab terakhir, lalu naik lagi dan bandingkan urutan ketiga judul.

**Pengujian** Dari salinan baru di Chrome, judul bab pertama diganti dan terbaca di file baru. Navigasi dua bab serta Mode ringan diuji juga pada contoh.

**Batas** Tiga bab memakai ilustrasi laut yang sama. Mode ringan mengganti animasi kontinu dengan perpindahan antarpose.

## 10. Ubah screenshot jadi website yang benar-benar berfungsi

**Sebelum audit** Halaman latihan berhenti di pesan simulasi. Nama dan kelas tidak menghasilkan berkas.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Bandingkan acuan.png dengan tampilan. Masukkan jadwal tiga kelas akhir pekan, jam, warna dan cara menghubungi penyelenggara.

**Hasil** Buka katalog-kelas.html. Pilih kelas, isi nama dan tekan Unduh pilihan TXT. Periksa jadwal serta kontak di pilihan-kelas.txt.

**Pengujian** Dari salinan baru di Chrome, satu gambar acuan dimuat lokal dan nama kelas diubah. Permintaan baru tersimpan di TXT. Filter hari dan kondisi kosong juga diuji.

**Batas** Acuan dibaca manual untuk templat katalog tiga kelas Sabtu atau Minggu. TXT harus diteruskan sendiri. Tidak ada pemesanan kursi atau server.

## 11. Bikin website 3D interaktif dengan Three.js

**Sebelum audit** Tur awal cuma memperlihatkan ilustrasi. Memasukkan foto menuntut penyuntingan JavaScript dan pengiriman banyak file.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi nama tur, warna badan dan sudut. Pasangkan foto dan keterangan dengan Lensa, Rana dan Lampu.

**Hasil** Buka tur-kamera.html. Putar model, pilih ketiga bagian dan cocokkan setiap foto dengan keterangannya.

**Pengujian** Dari salinan baru di Chrome, tiga gambar uji berbeda dimasukkan dan dilihat ulang di HTML mandiri. Setiap tombol menampilkan gambar dan label yang tepat. Klik lensa pada kanvas juga diuji.

**Batas** Modelnya kamera saku bawaan. Foto pilihan tertanam utuh di HTML. Efek optik tidak dihitung dari adegan 3D. Browser penerima perlu WebGL 2.

## 12. Bikin sistem operasi retro di dalam browser

**Sebelum audit** Pemutar menerima audio untuk sekali pakai. Tidak ada cara membagikan desktop dengan catatan awal dan rekaman.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi judul dan catatan awal. Untuk menyertakan rekaman, pilih audio di editor sebelum mengunduh.

**Hasil** Buka warnet.html. Putar rekaman, tulis catatan, tekan Unduh TXT dan bandingkan catatan.txt dengan isian terakhir.

**Pengujian** Dari salinan baru di Chrome, catatan awal diubah dan WAV uji tanpa suara berdurasi satu detik terbaca di HTML baru. Simpan lokal, muat ulang dan unduhan TXT diuji terpisah.

**Batas** Ini desktop dalam browser. Audio sesi tidak disimpan. File HTML berisi rekaman yang dimasukkan lewat editor. Penyimpanan lokal bisa ditolak browser.

## 13. Bikin landing page SaaS dengan animasi khusus

**Sebelum audit** Perhitungan terpaku pada lima hari berisi empat jam. Pengunjung tidak bisa membawa jadwal keluar.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Ganti merek dan satuan pekerjaan. Isi jam tersedia per hari, jumlah hasil dan jam per hasil.

**Hasil** Buka kapasitas.html, geser beban kerja lalu tekan Unduh rencana TXT. Cocokkan lima hari, total dan selisih di rencana.txt.

**Pengujian** Dari salinan baru di Chrome, kapasitas diubah ke dua jam sehari. Beban 15 jam menghasilkan kelebihan lima jam di TXT. Contoh bawaan juga dicek pada batas persis.

**Batas** Perhitungan memakai lima hari berkapasitas sama dan membagi jam secara berurutan. Belum menangani hari libur, antrean atau banyak pekerja.

## 14. Ubah desain statis jadi pengalaman interaktif

**Sebelum audit** Poster bisa dicoba tapi daftar panggung dan jam hanya bisa diganti di dalam skrip.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi judul acara, tanggal, lokasi, zona waktu dan satu baris untuk tiap sesi. Pisahkan kolom dengan tanda |.

**Hasil** Buka jadwal-acara.html. Pilih dua sesi yang tidak bentrok, tekan Simpan jadwal dan cek isi rute.txt.

**Pengujian** Dari salinan baru di Chrome, jam terbalik ditolak. Dua sesi buatan yang bertumpang tindih mengunci tombol simpan. Setelah salah satunya dilepas, rute TXT berhasil diunduh.

**Batas** Satu tanggal dan zona waktu per poster. Waktu berjalan antarpanggung belum diperhitungkan. Tidak ada reservasi tiket.

## 15. Bikin game browser sampai bisa dimainkan bareng teman bergantian

**Sebelum audit** Kedua pemain hanya punya nama A dan B. Mengubah tempo memerlukan penyuntingan JavaScript.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi dua nama panggilan, pilih warna helm dan atur kecepatan permainan.

**Hasil** Buka kurir.html, tekan Mulai dan biarkan terjadi tabrakan. Pastikan giliran dan helm berpindah ke pemain kedua saat dimulai lagi.

**Pengujian** Di Chrome, nama pemain baru muncul di HTML mandiri. Lima lompatan dengan tombol layar menghasilkan status Terkirim. Tabrakan, pergantian giliran dan spasi juga diuji.

**Batas** Dua orang bermain bergantian di satu perangkat. Rekor hilang saat tab dimuat ulang. Tidak ada permainan daring.

## 16. Bangun dunia 3D yang santai di Three.js

**Sebelum audit** Desa hanya menjalankan tiga tugas bawaan. Membuat versi tema lain menuntut penyuntingan kode.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi nama desa, tiga tugas rumah dan pesan akhir. Pilih warna atap serta kondisi awal dari sore ke malam.

**Hasil** Buka desa.html. Selesaikan misi di tengah, kiri lalu kanan. Baca pesan akhir dan tekan Mulai ulang untuk memadamkan ketiga lampu.

**Pengujian** Dari salinan baru di Chrome, tugas tengah diubah dan terlihat di HTML baru. Mulai ulang mengembalikan progres ke nol. Rute tiga rumah dan cahaya malam juga diuji.

**Batas** Dunia mengikuti jalur lima titik dengan tiga rumah. Pemain tidak bisa berjalan bebas. Kemajuan hanya berlaku untuk satu sesi.

## 17. Ubah karakter 2D jadi karakter 3D yang bisa dimainkan

**Sebelum audit** Robot bisa dimainkan tapi sketsa baru tidak mengubah geometri. Perlu cara menerjemahkan ukuran gambar menjadi volume.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Ukur bahu, dada, pinggang dan panggul dari sketsa tampak depan. Masukkan keempat lebar, ketebalan, warna dan skala kepala.

**Hasil** Buka tokoh.html. Putar badan sampai samping, cek siluet baru, lalu uji Diam, Jalan, Lari serta Shift dan panah.

**Pengujian** Dari salinan baru di Chrome, lebar dada diubah menjadi 150. Badan hasil ekspor memuat geometri ekstrusi. Tombol Lari serta perpindahan dengan Shift dan panah diuji.

**Batas** Sketsa ditafsirkan manual. Empat lebar mengubah tubuh simetris robot dengan rangka tetap. Tidak ada pemindaian otomatis, kulit lentur atau ekspor GLB.

## 18. Bikin satu set aset 3D untuk satu dunia game

**Sebelum audit** Ukuran set dan lima material terkunci. Data ekspor masih membawa pergeseran panggung.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Tetapkan tinggi bangku dalam sentimeter. Pilih warna kayu, permukaan, aksen dan keramik untuk seluruh set.

**Hasil** Buka aset-warung.html, tekan Unduh set 3D dan buka warung.json. Periksa sepuluh grup anak serta nama set pilihan lo.

**Pengujian** Di Chrome, tinggi bangku 50 cm cocok dengan skala grup 50/45. JSON hasil unduhan memuat nama baru, sepuluh grup anak dan pergeseran Y induk nol.

**Batas** Ekspor berupa grup Three.js JSON dengan posisi antarobjek relatif. Format ini bukan GLB dan belum diuji di mesin game lain.

## 19. Gabungkan beberapa referensi jadi satu gaya visual baru

**Sebelum audit** Seri hanya bisa dicoba dengan warna dan benda bawaan. Mengganti satu bentuk berarti menyunting HTML.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Pilih warna langit, tanah dan siluet dari pengamatan acuan. Ganti tiga nama benda dan data bentuk yang diperlukan.

**Hasil** Buka seri-ilustrasi.html. Atur arsiran dan cahaya, tekan Unduh SVG lalu periksa tiga panel di seri.svg berukuran 1080 × 465.

**Pengujian** Dari salinan baru di Chrome, satu nama objek berisi tanda & berhasil diekspor sebagai teks SVG. Palet alternatif dan ukuran 1080 piksel diperiksa.

**Batas** Acuan dipakai untuk perbandingan visual manual. Bentuk khusus memakai data path SVG 360 × 465. Tidak ada penyalinan otomatis gambar.

## 20. Eksplorasi satu logo dalam 20 gaya visual

**Sebelum audit** Satu tanda Pijar tertanam di kode. Mengunduh papan penuh memerlukan penggabungan kartu satu per satu.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Beri nama papan lalu tempel isi atribut d dari satu path logo tertutup di bidang 100 × 100. Pilih warna garis.

**Hasil** Buka papan-logo.html dan tekan Unduh papan SVG. Periksa 20 versi pada papan-logo.svg. Klik satu petak untuk mengunduh SVG tersendiri.

**Pengujian** Dari salinan baru di Chrome, tag SVG mentah ditolak. Logo wajik baru muncul pada 20 petak ekspor dengan bayangannya. Lebar papan SVG 1000 piksel.

**Batas** Sumber harus berupa data path yang sudah diskalakan. Kaca dan bordir adalah interpretasi grafis. Belum ada uji produksi fisik.

## 21. Bikin satu paket ikon yang konsisten

**Sebelum audit** Papan ikon tersedia, tetapi pengguna perlu mencari dan menyunting objek JavaScript untuk mengganti simbol.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Pilih warna dan tebal garis. Ganti baris yang diperlukan di daftar Nama | nilai d. Pertahankan 24 nama unik.

**Hasil** Buka paket-ikon.html. Klik satu ikon pada ukuran 16 untuk SVG tunggal. Tekan Unduh semua simbol lalu periksa 24 elemen symbol di simbol.svg.

**Pengujian** Dari salinan baru di Chrome, ikon pertama diganti Rumah dan ID baru muncul di ekspor. Jumlah 24 simbol dan lebar 16 pada SVG tunggal juga diuji.

**Batas** Panjang daftar tetap 24. Bentuk memakai path SVG 24 × 24. File simbol.svg berisi definisi sehingga bisa tampak kosong saat dibuka langsung.

## 22. Bikin Claude Code dan Codex kerja bareng tanpa saling menimpa

**Sebelum audit** Dua berkas harus disalin manual dan hasil tes tidak tersimpan.

**Langkah awal** Pasang Node.js 24. Di terminal folder ekstraksi, baca fitur/cari.mjs dan uji/cari.test.mjs lalu jalankan node gabung.mjs.

**Hasil** Buka hasil/tes.txt dan cari tiga tes lulus. Jalankan node hasil/menu.mjs " ES " untuk melihat Es kopi dan Es jeruk.

**Pengujian** Tiga tes Node lulus. Pencarian ES, soda dan teks kosong menghasilkan 2, 0 dan 3 menu.

**Batas** Penggabungan lokal diuji dengan contoh. Sesi Claude Code dan Codex terpisah perlu akses pengguna.

## 23. Ubah pekerjaan berulang jadi skill AI sendiri

**Sebelum audit** Pengguna harus menyalin tiga bidang dan belum punya jalur memasang skill.

**Langkah awal** Buka index.html dari hasil ekstraksi. Klik Pakai brief untuk memuat tiga baris Teh melati, lalu klik Simpan poster.

**Hasil** Buka poster.png 1080 × 1350 dan cek Rp12.500 serta 09.30. Simpan folder poster-kopi untuk dipakai lagi.

**Pengujian** PNG diperiksa ukurannya. Brief Susu kurma tanpa harga memblokir unduhan.

**Batas** Impor skill di Codex belum dicoba. Isian diperiksa lokal dan angka harus dibandingkan dengan brief.

## 24. Bikin agen riset yang memantau X dan web

**Sebelum audit** Papan hanya membandingkan catatan yang sudah diketik.

**Langkah awal** Pasang Node.js 24. Dari folder ekstraksi jalankan node pantau.mjs dua kali. Saat siap membaca feed publik, gunakan node pantau.mjs --web.

**Hasil** Buka laporan bertanggal. Dua contoh berubah dari Baru ke Sama. Tempel riwayat.txt hasil mode web di index.html lalu simpan kabar.txt.

**Pengujian** Dua entri JSON Feed publik terbaca. Mode lokal membedakan Baru, Sama dan Berubah. Laporan TXT berhasil diunduh.

**Batas** Mode web mengambil hingga 10 entri per eksekusi. X memerlukan ID, token baca dan potensi biaya. API X belum diuji.

## 25. Bikin AI menulis seperti lo dari postingan lama

**Sebelum audit** Tulisan pembanding harus diganti di kode HTML dan tidak ada berkas panduan gaya.

**Langkah awal** Buka index.html dari hasil ekstraksi. Isi tiga tulisan di kotak arsip dan satu fakta baru. Klik Unduh pedoman.

**Hasil** Pakai pedoman.txt untuk menulis dua versi. Tempel pilihan dan tulisan uji, lalu simpan draf.txt serta banding.txt.

**Pengujian** Tiga unduhan diperiksa dengan teks yang diubah. Tiga contoh awal sama-sama ditutup dengan pertanyaan.

**Batas** Pedoman menghitung ciri teks. Penilaian gaya dan kebenaran isi tetap di tangan penulis.

## 26. Bikin video affiliate Shopee dari foto produk tanpa beli barangnya

**Sebelum audit** Video latihan memakai botol ilustrasi. Foto, potongan dan ekspor iklan utuh belum tersedia bersama.

**Langkah awal** Buka produk.jpg, naskah.txt dan potongan.csv. Ganti foto dengan satu produk.jpg atau produk.png berizin. Edit iklan.json lalu jalankan node render.mjs 0 hasil.mp4 setelah instalasi.

**Hasil** hasil.mp4 menampilkan foto asli, satu detail dan ajakan mengecek etalase pada tiga bagian. Periksa label afiliasi sepanjang 20 detik.

**Pengujian** Foto CC0 Douglas Perkins diuji di browser dan lewat berkas lokal. Render 480 frame berhasil dengan latar diam dan MP4 gradasi buatan lokal.

**Batas** Belum ada generasi Kling AI, listing atau unggahan. Perlu foto varian yang benar, izin dan akses program untuk publikasi.

## 27. Bikin dokumenter pendek sejarah Indonesia dengan AI

**Sebelum audit** Kartu tanggal belum menjelaskan alur penuh untuk penonton tanpa audio.

**Langkah awal** Baca dua sumber di naskah.txt. Putar contoh/versi-0.mp4 lalu ubah DATA.teks di index.html bila perlu. Setelah instalasi jalankan node render.mjs 0 hasil.mp4.

**Hasil** hasil.mp4 berdurasi satu menit. Tahun awal 1753 dan pemugaran 1894–1895 terbaca tanpa narasi.

**Pengujian** Render 1.440 frame pada 24 fps dan penggabungan dengan audio uji 60 detik berhasil.

**Batas** Gedung digambar secara skematis. Tidak ada arsip visual maupun rekaman narator. Gunakan suara sendiri untuk versi bernarasi.

## 28. Bikin video undangan pernikahan sinematik

**Sebelum audit** Mengganti nama pasangan dan persetujuan mengharuskan penyuntingan kode.

**Langkah awal** Salin rincian dari konfirmasi.txt ke acara.json. Buka index.html, muat JSON dan simpan PNG pada frame 300. Setelah persetujuan jalankan node render.mjs 0 undangan.mp4.

**Hasil** undangan.mp4 vertikal 18 detik dan PNG memuat nama, jadwal, tempat dan alamat yang disetujui.

**Pengujian** JSON dimuat di Chrome, perubahan nama dan status persetujuan diuji. Render contoh 432 frame selesai.

**Batas** Contoh memakai data fiktif. Pasangan harus meninjau teks. Tidak ada pengiriman otomatis.

## 29. Bikin aplikasi patungan dari foto struk

**Sebelum audit** Pengguna harus menyunting JSON dan tidak bisa mengganti empat nama. Belum ada tagihan teks yang mudah dibaca.

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Buat versi lo. Isi nama panggilan empat orang. Unduh hasil lalu buka patungan.html. Pilih foto struk dan isi menu melalui Masukkan menu tanpa JSON.

**Hasil** Tekan Gunakan dan hitung. Setelah muncul Cocok, simpan tagihan.txt dan patungan.json. Pastikan empat nilai bayar berjumlah sama dengan total struk.

**Pengujian** Dari salinan baru di Chrome, nama pertama diganti, foto lokal dimuat dan dua menu dimasukkan tanpa JSON. Total 12000 ditolak, 12001 diterima. Porsi pertama Rp5.501 tersimpan di TXT.

**Batas** Foto adalah acuan baca manual. Empat pemesan, maksimal 60 baris dan Rp10 juta per nilai termasuk total. Tidak ada OCR lokal, transfer atau pengiriman otomatis.

## 30. Bikin klon suara sendiri dengan ElevenLabs

**Sebelum audit** Pembanding audio memerlukan dua hasil siap pakai dan belum membantu menyiapkan sampel.

**Langkah awal** Rekam suara lo sendiri mengikuti skrip.txt. Untuk rekaman minimal 75 detik, jalankan node siapkan.mjs rekaman.wav 0 75 dengan Node.js dan FFmpeg. Dengarkan sampel.mp3 sebelum mengunggah.

**Hasil** Setelah membuat klon privat sendiri di ElevenLabs, unduh klon-a.mp3. Bandingkan dengan asli.mp3 di index.html lalu simpan catatan-ucapan.txt.

**Pengujian** Potongan MP3 75 detik dan ekspor catatan perbandingan diuji dengan efek nonvokal lokal.

**Batas** Klon dan sintesis belum dijalankan. Butuh suara sendiri, persetujuan pemilik akun, akses fitur berbayar dan kredit. Alat lokal tidak membuat klon.

## 31. Jalankan AI lokal di laptop spek rendah

**Sebelum audit** Setiap percobaan harus diulang manual dan respons hanya dicetak di terminal.

**Langkah awal** Pasang Node.js 24 dan Ollama. Di folder ekstraksi, buka tugas.txt, jalankan ollama pull qwen2.5:0.5b lalu node ukur.mjs qwen2.5:0.5b.

**Hasil** Cari tiga respons dan median di uji-0.5b-*.json. Bila RAM cukup, ulangi untuk 1.5b dan ekspor uji-model.csv dari index.html.

**Pengujian** Respons tiruan menguji enam permintaan, dua JSON dan median. Formulir CSV menolak kolom kosong.

**Batas** Belum menjalankan inferensi Ollama. RAM puncak dan skor fakta perlu dicatat sendiri. Angka uji tiruan bukan tolok ukur.

## 32. Kendalikan Blender lewat agen AI

**Sebelum audit** Hanya ada sketsa dan pemeriksaan sintaks Python.

**Langkah awal** Pasang Blender 5.2, buka terminal di folder ekstraksi dan jalankan blender --background --factory-startup --python-exit-code 1 --python studio.py -- laut.

**Hasil** Buka studio-laut/hasil.png dan studio-laut/studio.blend. Ganti argumen laut dengan bata untuk folder kedua.

**Pengujian** Blender 5.2.3 merender dua PNG 1080 × 1080 dan menyimpan dua proyek BLEND. Hasil warna dibandingkan langsung.

**Batas** Render dilakukan lewat skrip lokal. Revisi melalui Codex belum diuji. Pakai folder baru tiap pengulangan.

## 33. Bikin carousel Instagram pakai Claude Code atau Codex

**Sebelum audit** Ketujuh slide harus diunduh satu per satu tanpa salinan naskah akhir.

**Langkah awal** Buka index.html dari hasil ekstraksi. Tempel tujuh baris naskah.txt, ganti judul lalu klik Unduh 7 PNG + naskah.

**Hasil** Ekstrak carousel.zip. Cek slide-01.png sampai slide-07.png, judul.txt dan naskah.txt.

**Pengujian** Integritas sembilan berkas ZIP lulus. Semua PNG berukuran 1080 × 1350. Judul kepanjangan menahan ekspor.

**Batas** Belum mengunggah ke Instagram atau menjalankan agen. Tinjau isi dan keterbacaan di HP.

## 34. Bikin mesin pemotong klip sendiri dengan agen AI

**Sebelum audit** Pemilih klip hanya menerima dua rentang bawaan.

**Langkah awal** Buka index.html dari hasil ekstraksi. Pilih 02 dan Simpan subtitle. Taruh pilihan.srt di samping sumber.mp4 lalu jalankan perintah FFmpeg yang tampil.

**Hasil** Putar hasil-2.mp4 selama enam detik. Untuk potongan lain, masukkan tiga waktu beserta dua kalimat lalu ekspor hasil-sendiri.mp4.

**Pengujian** Klip bawaan berisi 180 bingkai. Rentang khusus 2,25–7,25 detik menghasilkan 150 bingkai dengan pergantian teks di detik 2,25.

**Batas** Sumber latihan berupa video sintetis tanpa suara. Tinjau sinkronisasi dan area wajah saat memakai wawancara berizin.

## 35. Bikin animasi produk terurai lapis demi lapis

**Sebelum audit** Nama bagian ditanam dalam kode dan rekaman ulang perlu perekam layar.

**Langkah awal** Buka index.html dari hasil ekstraksi. Isi empat nama dari bawah ke atas, misalnya Botol,Ring,Karet,Tutup. Klik Rekam WebM.

**Hasil** Buka lapisan.webm. Pastikan tutup mencapai posisi atas di tengah video lalu seluruh bagian kembali rapat.

**Pengujian** Keempat label diganti dan rekaman 720 × 840 diperiksa dengan FFprobe. Contoh MP4 berisi 150 bingkai.

**Batas** Diagram 2D tanpa audio. Jaga tab aktif selama enam detik dan pakai browser yang mendukung perekaman WebM.

## 36. Ubah website yang sudah jadi ke video peluncuran 15 detik

**Sebelum audit** Pengambilan otomatis terikat ke satu alamat Prompt Lab lokal.

**Langkah awal** Taruh tiga PNG situs lo sebagai kosong.png, terisi.png dan hasil.png. Jalankan node pasang.mjs. Sesuaikan layar.json, muat di index.html dan render dua format.

**Hasil** hasil.mp4 1280 × 720 dan vertikal.mp4 720 × 1280 masing-masing menunjukkan satu klik dan hasilnya selama 15 detik.

**Pengujian** Tiga layar Prompt Lab ditangkap ulang, dipasang dari PNG dan dirender menjadi dua MP4 masing-masing 360 frame.

**Batas** Kursor dianimasikan di atas tangkapan asli. Untuk situs lain lo perlu menentukan posisi klik dan mengambil tiga PNG sendiri.

## 37. Bikin tiga versi motion graphics dari satu naskah

**Sebelum audit** Panduan membandingkan tiga gaya dengan satu ekspor utama dan teks tertanam.

**Langkah awal** Ubah empat teks pendek di pesan.json. Muat di index.html lalu jalankan tiga perintah render di tahap terakhir setelah memasang Playwright.

**Hasil** hasil.mp4, diagram.mp4 dan kertas.mp4 memiliki narasi layar yang sama, dengan bola di kanan dan kursi di kiri pada frame 120.

**Pengujian** Tiga MP4 vertikal masing-masing 288 frame berhasil dirender dari satu JSON. Pemasangan audio uji 12 detik berhasil.

**Batas** Animasi ini khusus analogi kursi dan roket. Mengganti teks tidak mengganti gambar. Gunakan suara sendiri bila ingin narasi.

## 38. Ubah spreadsheet jadi video grafik balapan

**Sebelum audit** Video tetap menampilkan tahun dan sumber contoh ketika data diganti.

**Langkah awal** Buka index.html dari hasil ekstraksi dan tempel menu.csv. Isi judul, tahun, unit dan sumber. Klik Simpan CSV lalu Rekam WebM.

**Hasil** Periksa menu-final.csv dan menu.webm. Pada data contoh, Mei menampilkan dua angka 92 dan Kopi mencapai 139 pada Desember.

**Pengujian** Judul dan unit diganti. CSV serta video vertikal 1080 piksel berhasil diunduh. Data tidak lengkap menahan pemutaran.

**Batas** Format menerima lima seri dan 12 bulan. Animasi nilai antarbulan hanya transisi visual. Jaga tab aktif 12 detik.

## 39. Bikin penonton tegang lewat suara dari satu adegan yang sama

**Sebelum audit** Keluaran utama sebelumnya MP4 bisu. Penggabungan suara dan perbandingan dua file belum diuji.

**Langkah awal** Dengar contoh/jeda.mp4 dan contoh/utuh.mp4. Buka index.html, atur lapisan dan simpan mix.wav. Dengan Node.js dan FFmpeg jalankan node suara.mjs contoh/versi-0.mp4 mix.wav sektor.mp4.

**Hasil** sektor.mp4 memuat gambar dan suara 20 detik. Pada versi jeda, bunyi ruang mereda lalu sonar membalas di detik 16.

**Pengujian** Dua WAV 48 kHz diekspor dari Chrome. Keduanya dipasangkan dengan video identik dan diperiksa sebagai MP4 H.264 dengan audio AAC.

**Batas** Efek sintetis nonmusik. Batang visual menunjukkan rancangan adegan dan tidak mengukur level audio.

## 40. Bikin video lirik yang gerak hurufnya mengikuti vokal

**Sebelum audit** Waktu kata perlu disalin manual dari CSV. Video berbunyi belum punya jalur uji tersendiri.

**Langkah awal** Isi waktu.csv untuk rekaman vokal.wav milik lo sepanjang 15 detik. Muat keduanya di index.html. Setelah instalasi jalankan node render.mjs 0 hasil.mp4 lalu node suara.mjs hasil.mp4 vokal.wav vokal-final.mp4.

**Hasil** vokal-final.mp4 berisi 360 frame dan suara 15 detik. Cek awal kata pertama, tengah dan terakhir dengan rekaman asli.

**Pengujian** Dua pola gerak dirender dari CSV. Waktu terbalik ditolak. Pemutaran dan gabung audio diuji dengan efek nonvokal.

**Batas** Contoh MP4 bisu dengan teks latihan. Tidak ada vokal atau musik bawaan. Sinkronisasi suku kata perlu dicek dengan audio lo.

## 41. Bangun bisnis satu orang dengan AI sampai siap terima order

**Sebelum audit** Kalkulator kapasitas berhenti di ringkasan teks.

**Langkah awal** Buka index.html. Coba jual satu video 15 detik dengan 24 jam kerja bersih, delapan jam per video, dan empat permintaan.

**Hasil** Pelanggan dapat mengisi penawaran.html dan mengunduh brief.txt. Kapasitas internal tetap di kapasitas.txt.

**Pengujian** Tiga slot tersedia untuk empat pesanan. Formulir hasil ekspor dibuka ulang, tujuh kolom diisi dan isi brief diperiksa.

**Batas** Klien perlu mengirim brief sendiri. Halaman tidak mengunci jadwal, memproses pembayaran atau mendirikan badan usaha.

## 42. Cari calon klien pertama meski followers masih sedikit

**Sebelum audit** Contoh mencampur catatan pencarian dan draf yang siap dikirim.

**Langkah awal** Buka index.html. Pisahkan lima bagian dengan tanda | seperti tiga baris contoh. Tulis uji hanya untuk fitur yang pernah dicoba.

**Hasil** Dua draf personal dan satu calon yang ditahan muncul di draf-pesan.txt. Bukti dan urutan gambar ada di bukti-dan-sketsa.md.

**Pengujian** Nama pengirim baru masuk ke berkas. Baris duplikat ditolak dan status tunggu menahan draf.

**Batas** Riset, izin menghubungi dan reaksi calon klien perlu diperiksa sendiri. Aplikasi tidak mencari atau mengirim pesan.

## 43. Bikin tim konten enam bot buat satu kreator

**Sebelum audit** Persetujuan hanya menyalin satu contoh tetap tanpa menjalankan peran.

**Langkah awal** Pasang Node.js 24. Dari folder ekstraksi jalankan node tim.mjs ide.json dan buka folder redaksi yang tercetak.

**Hasil** Gunakan enam brief untuk menyusun konten. Tempel draf bertanda [R1] di index.html, isi peninjau dan periksa bukti sebelum menyimpan persetujuan.txt.

**Pengujian** Enam brief dan rute empat peran dibuat. Perubahan draf membatalkan centang. Respons tiruan menguji operan enam peran.

**Batas** Jawaban otomatis perlu Ollama dan model lokal. Belum ada inferensi nyata. Persetujuan tidak mengirim atau menerbitkan konten.

## 44. Ubah voice note klien jadi proposal dan rincian harga

**Sebelum audit** Perubahan jumlah rasio dan bahasa belum masuk ke dokumen klien yang bisa dicetak.

**Langkah awal** Buka index.html. Tempel transkrip atau muat TXT. Coba ganti Bahasa dari Belum jelas ke Indonesia dan Inggris.

**Hasil** proposal.html memuat empat keluaran MP4 dan rincian Rp1.800.000 pada contoh dua bahasa. catatan-brief.txt menyimpan bahan internal.

**Pengujian** Pilihan dua bahasa menggandakan baris keluaran menjadi empat dan menambah biaya adaptasi satu kali.

**Batas** Transkripsi dan keputusan lingkup dilakukan manusia. Tanggal, tarif dan asumsi hari kerja harus disetujui sendiri.

## 45. Ubah coretan jadi concept art sambil menggambar

**Sebelum audit** Hanya posisi gerobak dan cahaya yang bisa digeser, tanpa alat menggambar.

**Langkah awal** Buka index.html dari hasil ekstraksi. Atur gerobak, pilih kuas Cahaya, lalu tarik garis pantulan di permukaan jalan.

**Hasil** Matikan Garis perspektif, klik Simpan SVG dan Simpan PNG. Buka gang.svg serta gang.png 1520 × 1300.

**Pengujian** Goresan baru masuk ke ilustrasi. Ekspor SVG dan PNG serta pembatalan goresan berhasil diuji.

**Batas** Editor browser menggambar vektor manual. Inferensi gambar memakai Krita AI Diffusion memerlukan versi yang sesuai dan belum diuji.

## 46. Bikin avatar VTuber yang mengikuti ekspresi lo lewat webcam

**Sebelum audit** Penggeser manual belum terhubung ke webcam dan memerlukan proyek VRM lain.

**Langkah awal** Pasang Node.js 24. Di folder ekstraksi jalankan node kamera.mjs dan buka http://127.0.0.1:4176/. Klik Muat pelacak, lalu Aktifkan kamera saat siap.

**Hasil** Miringkan kepala, kedip dan buka mulut. Klik Hentikan lalu Unduh pose SVG. Buka robot.svg dan bandingkan dengan pose terakhir.

**Pengujian** MediaPipe berjalan di Chrome dengan video sintetis tanpa wajah. Data ekspresi tiruan mengubah pose dan ekspor SVG berhasil.

**Batas** Webcam fisik dan wajah manusia belum diuji. Pelacak 2D mengunduh kode dan model saat dimuat. Tidak merekam audio.

## 47. Bikin asisten bisnis di Telegram yang tahu kapan lo penuh

**Sebelum audit** Tombol perintah memakai balasan tiruan dan belum punya koneksi Telegram.

**Langkah awal** Buka index.html lalu unduh jadwal.json. Letakkan di samping bot.mjs dalam salinan folder dan jalankan node bot.mjs.

**Hasil** Terminal membaca jadwal pilihan. Setelah koneksi diaktifkan sendiri, /pagi ditujukan hanya untuk chat pribadi yang terdaftar.

**Pengujian** Enam pemeriksaan lokal lulus. Uji jam tersedia dari tujuh ke sembilan mengubah bentrok dua jam menjadi sisa nol.

**Batas** Bot API langsung dan token pengguna belum dicoba. Kalender dan pembayaran tidak diubah.

## 48. Ubah warkop asli jadi tur 3D di browser

**Sebelum audit** Penerima harus memilih berkas OBJ lagi dan mengedit kode untuk mengubah sudut.

**Langkah awal** Buka index.html dari hasil ekstraksi. Pilih warkop.obj atau hasil pindai berizin. Atur sudut Pintu, Kasir dan Meja lalu klik Simpan tur HTML.

**Hasil** Buka tur.html di folder lain. Ketiga sudut tersimpan dan model langsung tampil tanpa memilih berkas ulang.

**Pengujian** OBJ latihan diimpor. Sesudah ekspor dan buka ulang, nilai Putar 97 pada Meja tetap tersimpan.

**Batas** Penampil geometri ringan tanpa tekstur. Belum memindai lokasi fisik. Batas 6 MB, 50.000 titik dan 20.000 bidang.

## 49. Kemas workflow carousel jadi produk digital yang bisa dijual

**Sebelum audit** Pemeriksaan nama file belum membuktikan pembeli bisa menghasilkan gambar.

**Langkah awal** Buka index.html, ganti Nama merek, pilih warna dan tulis tujuh baris judul | isi. Cek tombol angka satu sampai tujuh.

**Hasil** tujuh-slide.zip berisi tujuh PNG 1080 × 1350. paket-carousel.zip berisi editor yang bisa dipakai pembeli beserta dua contoh JSON dan panduan.

**Pengujian** Kedua ZIP diekstrak. Dimensi tujuh PNG, nama merek saat dibuka ulang dan pemuatan contoh kedua diperiksa.

**Batas** Distribusi, harga jual dan uji oleh pembeli sungguhan belum dilakukan.

## 50. Bikin prototipe micro-SaaS untuk revisi video bertanda waktu

**Sebelum audit** Komentar ditulis di kolom angka tanpa video atau perpindahan posisi putar.

**Langkah awal** Buka index.html, pilih Versi 1 dan muat v1.mp4. Putar sampai detik kedua, lalu klik Jeda dan catat.

**Hasil** Klik catatan untuk kembali ke adegan. catatan-v1.json bisa diimpor pada video yang cocok, sedangkan v2 menyimpan daftar terpisah.

**Pengujian** Pemutar melompat ke detik 2 setelah impor ulang. v2 menolak JSON v1 dan daftar tetap kosong.

**Batas** Prototipe berjalan lokal. Belum ada penyimpanan daring, akun, penagihan atau tautan bersama.

## 51. Kelola tiga klien agensi kreatif seorang diri

**Sebelum audit** Ringkasan gabungan sulit dibagikan tanpa membocorkan brief klien lain.

**Langkah awal** Buka index.html. Coba tujuh jam tersedia, dua jam revisi dan daftar tiga order sesuai urutan masuk.

**Hasil** jadwal-studio.html berisi antrean internal. Tiap review-N.txt hanya memuat satu klien.

**Pengujian** Jam kerja diubah menjadi sepuluh dan tiga file tinjauan diekspor. Nama klien ketiga tidak muncul di file pertama.

**Batas** Alat menghitung jatah jam secara berurutan tanpa menghubungkan kalender, mengirim berkas atau mengonfirmasi persetujuan.

## 52. Jalankan media teknologi sendiri dengan bantuan AI

**Sebelum audit** Contoh berita bisa selesai tanpa pembanding atau bukti yang sudah dibaca.

**Langkah awal** Buka index.html. Pertahankan hasil 48 detik. Bandingkan tampilan saat kolom waktu lama berisi tanda - dan saat berisi 60.

**Hasil** edisi.html membedakan klaim penerbit dari hasil uji. log-koreksi.txt menyimpan revisi untuk arsip.

**Pengujian** Waktu 60 ke 48 detik menghasilkan penurunan durasi 20%. Status Belum dibaca menonaktifkan ekspor.

**Batas** Status bukti diisi penulis. Alat tidak memverifikasi situs sumber atau mengirim buletin.

## 53. Uji ide startup sebelum nulis kode

**Sebelum audit** Hitungan minat tidak memeriksa apakah orang yang sama dicatat dua kali.

**Langkah awal** Buka index.html dan pilih wawancara.csv lewat Muat berkas teks. Tetapkan target tiga kehadiran sebelum melihat keputusan.

**Hasil** memo-validasi.html menampilkan hasil dari delapan responden. tindak-lanjut.txt hanya mencantumkan pemberi contoh yang belum hadir.

**Pengujian** Uji perubahan ambang dan penolakan ID ganda lulus. Data awal berisi lima masalah, tiga contoh dan satu kehadiran.

**Batas** Respons contoh fiktif. Kesediaan datang perlu dibuktikan di lapangan dan belum menunjukkan kesediaan membayar.

## 54. Ubah keahlian lo jadi kelas interaktif yang bisa dicoba di HP

**Sebelum audit** Kuis contoh belum bisa diisi materi sendiri lalu dikirim sebagai kelas terpisah.

**Langkah awal** Buka index.html dan coba materi foto produk. Ubah judul, satu kondisi pemotretan serta penjelasan untuk pilihan yang tepat.

**Hasil** kelas.html dapat dibuka sendiri di HP. Tugas akhir baru muncul setelah seluruh soal benar. kunci.txt disimpan pengajar.

**Pengujian** Kelas hasil ekspor dibuka ulang di Chrome. Jawaban salah menahan tugas dan tiga jawaban benar membukanya.

**Batas** Kuis lokal untuk latihan mandiri. Jawaban ada di dalam HTML dan nilai siswa tidak dikirim ke pengajar.

## 55. Bangun personal brand dari eksperimen yang lo kerjakan sendiri

**Sebelum audit** Draf memakai contoh bawaan tanpa pasangan bukti yang bisa ditelusuri per tulisan.

**Langkah awal** Buka index.html. Masukkan satu proses, satu kegagalan dan satu perbaikan. Pisahkan pengamatan dari nama rekaman dan detiknya dengan tanda |.

**Hasil** seri-konten.md memuat tiga tulisan. bukti-editor.txt menghubungkan setiap tulisan dengan potongan sumber.

**Pengujian** Percobaan baru tampil dalam ekspor Markdown. Berkas penelusuran bukti diunduh terpisah.

**Batas** Kerangka teks lokal perlu disunting dengan gaya sendiri. Respons pembaca dan performa unggahan belum diukur.

## 56. Satukan order, revisi dan bukti pembayaran dalam satu dashboard

**Sebelum audit** Panel contoh belum menggabungkan order, keputusan dan bukti dari daftar terpisah.

**Langkah awal** Buka index.html. Cari S-08 pada tiga kotak pertama, lalu ganti filter * menjadi S-08.

**Hasil** panel.html hanya menampilkan hasil pencarian. semua-proyek.json menyimpan seluruh proyek untuk pemeriksaan pemilik.

**Pengujian** Filter satu ID diuji. Dua proyek lain hilang dari tampilan HTML tetapi ketiga proyek tetap ada di ekspor JSON.

**Batas** Status berasal dari isian pemilik. Referensi pembayaran perlu dicocokkan sendiri dengan transaksi asli.

## 57. Rancang brand produk fisik sampai siap menguji sampel

**Sebelum audit** Perhitungan minimum cetak belum memisahkan spesifikasi vendor dari batas biaya pemilik.

**Langkah awal** Buka index.html. Pakai 17 pesanan dan minimum vendor 24 unit. Masukkan ongkir sebelum memutuskan berapa yang bisa dicetak.

**Hasil** permintaan-vendor.html berisi permintaan sampel dan spesifikasi. biaya-internal.txt menyimpan kebutuhan dana serta sisa stok.

**Pengujian** Angka pesanan diubah dari 17 ke 30. Dokumen vendor diekspor terpisah dan diperiksa agar batas biaya internal tidak muncul.

**Batas** Harga contoh fiktif. Produksi fisik, permintaan ke vendor dan pemeriksaan sampel perlu dilakukan sendiri.

## 58. Bikin subtitle Indonesia dan Inggris untuk satu video YouTube

**Sebelum audit** Contoh dua bahasa belum bisa mengekspor pasangan subtitle dari waktu milik pengguna.

**Langkah awal** Buka index.html. Mulai dari tiga baris contoh delapan detik. Ganti terjemahan pada satu baris dan cek laju bacanya.

**Hasil** id.vtt dan en.vtt memiliki batas waktu yang sama. metadata.txt berisi dua judul dan catatan kepadatan tiap cue.

**Pengujian** Dua cue baru diekspor dan terjemahan dibaca ulang. Waktu tumpang tindih ditolak sebelum unduh.

**Batas** Terjemahan ditulis atau diperiksa pengguna. Pengunggahan ke YouTube serta publikasi belum dilakukan.

## 59. Jadwalkan agen malam yang menyiapkan draf saat lo tidur

**Sebelum audit** Tombol jadwal hanya menampilkan ID tanpa membaca isi atau menulis draf.

**Langkah awal** Buka terminal di folder hasil ekstraksi. Jalankan node malam.mjs tiga kali dengan tugas.json bawaan. Lihat folder draf dan riwayat.txt setelah setiap putaran.

**Hasil** Dua catatan menghasilkan post-A12.md dan post-C30.md. Putaran berikutnya melewati keduanya tanpa menimpa hasil editor.

**Pengujian** Skrip dijalankan ulang dengan data ekspor. Berkas yang sudah ada dilewati dan log menyatakan tidak ada bahan baru.

**Batas** Jalur bawaan mengekstrak kalimat dengan aturan lokal. Ollama dan pemicu terjadwal Windows perlu diuji di perangkat pengguna.

## 60. Uji ide layanan berbayar dari proyek open source dengan dua akun lokal

**Sebelum audit** Kuota dan pemisahan akun sebelumnya hanya berupa angka yang bisa diubah di halaman.

**Langkah awal** Buka index.html untuk mencoba konversi satu berkas. Jalankan node layanan.mjs --test di folder yang sama untuk memeriksa layanan dua tim.

**Hasil** Dua kunci sesi membuka daftar hasil berbeda di http://127.0.0.1:4179. Setiap tim bisa mengunduh hingga tiga hasil konversi per sesi.

**Pengujian** Sembilan pemeriksaan HTTP lulus, termasuk kunci salah, data rusak, akses antar-tim dan batas tiga pekerjaan.

**Batas** Prototipe internal menyimpan data di memori. Belum ada transaksi, akun permanen, sertifikasi lisensi atau layanan publik.

## 61. Bikin presentasi profesional pakai Codex untuk bisnis atau tugas kelas

**Sebelum audit** Editor hanya menyunting teks. JSON hasil unduh belum bisa diimpor kembali dan tabel harus diedit dalam kode.

**Langkah awal** Buka index.html. Pilih Bisnis atau Pelajar sebelum membuka Edit slide ini. Bandingkan angka dengan bahan.csv dan minta Codex menyusun enam slide mengikuti JSON jalur pilihan.

**Hasil** JSON bisa dimuat ulang ke editor. HTML tersimpan hanya memuat jalur pilihan. PDF berisi enam halaman tanpa catatan pembicara.

**Pengujian** Dua PDF enam halaman dibuat di Chrome. Judul tersimpan saat dibuka ulang. Impor JSON valid, penolakan data rusak dan perubahan grafik diuji untuk kedua jalur.

**Batas** Contoh memakai data latihan. CSV tidak tertaut otomatis. Hitung ulang grafik, judul dan catatan saat bahan berubah. HTML menyimpan catatan pembicara.
