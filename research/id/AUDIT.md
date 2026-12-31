# Audit produksi NuraiLabs · 61 revisi dan 7 panduan baru

Setiap bagian mencatat kekurangan versi sebelumnya, cara memulai dari ZIP yang sudah diekstrak, hasil yang dapat diperiksa dan bagian yang masih membutuhkan akses terpisah.

## 1. Cara Bikin Film Pendek Anime dengan Karakter AI yang Konsisten

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/anime-krl-terakhir) · Ilustrasi & animatik

**Temuan** Contoh kode menggambar ulang tokoh identik. Pembaca tidak belajar mempertahankan identitas pada generasi baru.

**Revisi** Ikuti Lara dan Bima mengejar KRL terakhir. Siapkan acuan wajah, arahkan sembilan shot, lalu sinkronkan dialog Indonesia untuk film 45 detik. Character bible · Kereta Terakhir · character-bible.md, prompt-produksi.md, environment.txt, storyboard.csv, shot-list.csv, continuity.csv

**Langkah awal** Baca dialog.srt, lalu siapkan master Lara dan Bima. Uji tempo dengan sembilan still, tes bibir pada “Balik karcisnya, Bim” dan periksa S02, S06 serta S07 sebelum membeli putaran penuh.

**Hasil** Sembilan shot tersambung selama 45 detik, kartu terbaca dan tujuh dialog sesuai timecode.

**Pengujian** Animatik lokal 1.080 frame, dialog dan daftar shot dapat diperiksa. Mode generasi dan persyaratan akun dicocokkan dengan dokumentasi.

**Batas** Belum ada render AI atau suara sintetis untuk film ini. Uji identitas, lip sync, hak suara dan biaya aktual memerlukan akun produksi.

## 2. Cara Bikin Wajah Karakter AI Tetap Sama dari Berbagai Angle

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/uji-lima-sudut-wajah) · Studi sudut

**Temuan** Alat hanya menyusun potret yang sudah ada tanpa membahas cara membuat sudut yang hilang.

**Revisi** Buat lima potret Lara dari satu master. Bedakan perubahan perspektif yang wajar dari wajah yang berganti, lalu perbaiki sudut yang gagal. Bagian wajah yang perlu dibandingkan · sudut.txt, cek-angle.csv, contoh/ukur.png, contoh/bersih.png

**Langkah awal** Uji profil dari M0 sebelum membuat tiga sudut perantara.

**Hasil** Lima PNG lolos inspeksi identitas dan sisi penanda.

**Pengujian** Lima PNG terpisah dimuat, posisi satu wajah digeser dan dua PNG 1280 × 720 diunduh dari Chrome. Kamu perlu menyiapkan lima sudut. Alat ini menyusun gambar dan membantu pengecekan visual, tanpa membuat sudut baru otomatis.

**Batas** Gambar latihan hanya memperlihatkan geometri. Generasi sudut perlu diuji pada akun sendiri.

## 3. Cara Bikin Character Sheet untuk Video AI

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/lembar-tokoh-produksi) · Lembar acuan

**Temuan** Pengguna harus menyiapkan enam PNG sendiri. Identitas tidak diuji pada gambar generatif.

**Revisi** Susun tampak badan, ekspresi dan kartu warna Lara. Uji apakah desainnya masih terbaca saat berpindah dari studio ke halte. Isi folder referensi Lara · inventaris.csv, log-halte.csv, contoh/acuan.png, contoh/tes-halte.png

**Langkah awal** Bandingkan contoh/acuan.png dan tes halte, lalu buat MASTER milikmu.

**Hasil** Empat tampak badan dan tiga ekspresi bisa dipakai terpisah dan sudah dicoba di lokasi baru.

**Pengujian** Enam PNG transparan dimuat. Lembar dua badan, tiga kepala dan satu adegan halte tersimpan sebagai dua PNG terpisah. Gambar pose, ekspresi dan adegan uji disiapkan sendiri. Palet pada kartu mencatat warna tanpa mengecat ulang foto.

**Batas** Uji lokal mencakup penyusunan lembar. Kestabilan hasil generasi bergantung pada model.

## 4. Cara Memperbaiki Scene Video AI Tanpa Generate Ulang dari Awal

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/tambal-dua-detik-video) · Latihan tambalan

**Temuan** Skrip butuh pengganti sempurna dan belum menunjukkan cara memperolehnya.

**Revisi** Pulihkan bentuk gelas yang berubah selama dua detik. Pilih bagian yang harus diedit, lindungi logo dan pertahankan audio dari take asli. Batas potongan · 24 fps · rentang.csv, contoh/isi.mp4, contoh/sambungan.mp4, tambal.mjs

**Langkah awal** Tandai dua batas di video latihan. Buat konteks empat detik untuk Edit Studio.

**Hasil** Dua detik tengah diperbaiki dan audio tidak ikut berubah.

**Pengujian** Tambalan 48 frame berhasil pada MP4 bisu dan MP4 dengan audio. Salah panjang 49 frame ditolak. Siapkan take pengganti yang cocok. Kedua video perlu ukuran dan fps tetap yang sama. Video dikodekan ulang, jalur suara pertama asal dipertahankan.

**Batas** Contoh lokal menguji pemasangan. Edit Studio belum dijalankan.

## 5. Cara Bedah Video Referensi Jadi Rencana Produksi

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/bedah-ritme-video) · Animatik perbandingan

**Temuan** Contoh mengganti subjek tanpa menguji dugaan gerak kamera pada footage nyata.

**Revisi** Ukur ritme video kincir, pisahkan gerak kamera dari subjek, lalu rancang empat shot orisinal untuk video jam. Dari bukti visual ke keputusan syuting · take-plan.csv, shot.csv, bedah.mjs, contoh/versi-1.mp4

**Langkah awal** Gunakan contoh/bedah dan ambil satu still tambahan di titik tengah.

**Hasil** Empat shot punya fungsi, posisi kamera, durasi cadangan dan urutan rekam.

**Pengujian** Dua video 360 frame dirender. Delapan gambar tepi diambil dari MP4 kincir memakai indeks CSV. Batas shot ditandai manual. Skrip mengekstrak gambar dan durasi. Video jam adalah animatik rencana syuting.

**Batas** Ekstraksi frame dan animatik tersedia. Pengambilan gambar jam nyata dilakukan pembaca.

## 6. Cara Bikin Animasi Logo Tanpa Mengubah Bentuk Asli

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/logo-simpul-tanpa-distorsi) · Render SVG

**Temuan** Mask SVG menjaga identitas. Pemeriksaan sebelumnya hanya menyentuh frame penuh.

**Revisi** Buka logo lewat tujuh potongan cahaya. Bandingkan siluet terakhir dengan jalur SVG asli sebelum menyetujui ekspor. Timing logo Simpul · serah-terima.csv, simpul.svg, index.html

**Langkah awal** Muat simpul.svg dan periksa jalur tertutup sebelum membuat variasi timing.

**Hasil** Gambar akhir cocok dengan sumber dan lubang tetap terbaca pada ukuran kecil.

**Pengujian** SVG benar-benar diimpor. Uji f119 mendapati nol piksel merah di atas 180 pada gambar selisih. Render menghasilkan 120 frame. Menerima satu path SVG tertutup dengan aturan evenodd dalam viewBox contoh. Warna dan nama diatur di HTML.

**Batas** Input contoh satu path tertutup. Logo bertumpuk butuh pemisahan layer.

## 7. Cara Bikin Gerakan Kamera Cinematic di Video AI

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/kamera-pasar-malam) · Simulasi lintasan

**Temuan** Kamera proyeksi lokal menjadi jalur utama. Runway hanya tambahan opsional.

**Revisi** Bandingkan dolly, orbit dan tracking pada gerobak pasar sore. Pilih lintasan yang membuat mata tetap tertuju pada gerobak. Tiga lintasan untuk satu gerobak · gerak.txt, kamera.csv, contoh/awal.png

**Langkah awal** Buka gambar awal dan tandai roda serta garis horizon. Uji satu lintasan dulu.

**Hasil** Tracking stabil dan bisa dibedakan dari zoom pada tiga still.

**Pengujian** Tiga versi 1280 × 720 masing-masing 144 frame dirender dan diperiksa dengan ffprobe. Metode lokal memproyeksikan ilustrasi datar pada beberapa kedalaman. Membuat video AI dari prompt tetap memerlukan generator pilihanmu.

**Batas** Simulasi proyeksi tersedia. Hasil generator belum diuji dengan kredit.

## 8. Cara Bikin Website Portofolio Interaktif dengan AI

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/portofolio-meja-karya) · Portofolio responsif

**Temuan** Dua objek interaktif belum mengajarkan arahan desain, studi kasus, kinerja HP atau publikasi.

**Revisi** Bangun portofolio yang menunjukkan cara kamu bekerja. Bedah situs pemenang, arahkan agen kode, susun studi kasus, uji di HP, lalu pasang domain sendiri. Dari draft pertama ke situs yang siap diuji · BRIEF-DESAIN.md, REFERENSI.md, sistem-desain.csv, PROMPT-UTAMA.md, perbandingan.webp, RILIS.md

**Langkah awal** Setelah mengekstrak ZIP, bandingkan latihan/awal.html dan studio/index.html. Isi BRIEF-DESAIN.md. Pakai PROMPT-UTAMA.md di agen pilihan untuk mengubah salinan studio/.

**Hasil** Buka hasil di HP. Karya terkuat harus bisa dibuka dan alamat kontak ditemukan tanpa bantuan. Setelah data asli dan izin lengkap, unggah isi folder situs dan cek HTTPS.

**Pengujian** Chrome membuka versi portabel dan starter pada lebar 320–1440 px. Rute otomatis Luma → Tutup → Kontak menampilkan email dalam kurang dari satu detik. Tiga dialog dan mode minim gerak diuji.

**Batas** Proyek Rana bersifat fiktif. Belum ada uji pengunjung baru, publikasi, pengubahan DNS, atau pengukuran data pengguna sebenarnya.

## 9. Cara Bikin Website Cinematic dengan Scroll Animation

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/cerita-gulir-bawah-laut) · Cerita interaktif

**Temuan** Versi awal hanya mengganti teks tiga bab dan belum mengajarkan penyusunan timeline produksi.

**Revisi** Bangun cerita tiga bab dengan SVG berlapis, timeline GSAP dan ScrollTrigger. Atur arah gerak, jeda baca dan versi ringan untuk HP. Urutan gerak Selat Sunyi · produksi/index.html, produksi/timeline.js, alur.txt, bab-1.webp, bab-2.webp, bab-3.webp

**Langkah awal** Setelah ekstraksi, buka produksi/index.html dan bandingkan tiga posisi dengan bab-1.webp sampai bab-3.webp. Buat salinan produksi/ sebelum mengubah timeline.js.

**Hasil** Serahkan folder produksi/ dengan narasi sendiri. Uji gulir maju dan balik, tombol bab, mode ringan dan navigasi saat CDN diblokir.

**Pengujian** Chrome mencapai tiga bab melalui timeline GSAP, kembali dari akhir dan mengaktifkan mode ringan. Versi tanpa GSAP juga diuji.

**Batas** Produksi memuat GSAP dan ScrollTrigger dari CDN. Jika tidak tersedia, skrip memakai pengendali native. Demo utama memakai jalur native dan editor terpisah.

## 10. Cara Bikin Website Katalog Kelas dari Screenshot

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/screenshot-jadi-situs) · Katalog + unduhan TXT

**Temuan** Tangkapan layar hanya menjadi acuan visual templat. Belum ada cara menurunkan interaksi tersembunyi atau membandingkan build mandiri.

**Revisi** Urai screenshot berizin menjadi komponen, data dan aturan formulir. Gunakan AI untuk menyusun versi awal lalu buktikan filter serta alur unduhan di HP. Dari screenshot ke tindakan · ANALISIS-LAYAR.md, acuan.png, perilaku.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Bandingkan acuan.png dengan tampilan. Masukkan jadwal tiga kelas akhir pekan, jam, warna dan cara menghubungi penyelenggara.

**Hasil** Buka katalog-kelas.html. Pilih kelas, isi nama dan tekan Unduh pilihan TXT. Periksa jadwal serta kontak di pilihan-kelas.txt.

**Pengujian** Dari salinan baru di Chrome, satu gambar acuan dimuat lokal dan nama kelas diubah. Permintaan baru tersimpan di TXT. Filter hari dan kondisi kosong juga diuji.

**Batas** Acuan dibaca manual untuk templat katalog tiga kelas Sabtu atau Minggu. TXT harus diteruskan sendiri. Tidak ada pemesanan kursi atau server.

## 11. Cara Bikin Website Kamera 3D Interaktif dengan Three.js

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/kamera-analog-threejs) · Tur produk 3D

**Temuan** Pemasangan foto sudah berjalan, tetapi pemetaan klik dari aset produksi ke keterangan belum dijelaskan.

**Revisi** Bangun tur kamera yang bisa diputar dan diklik. Pelajari raycasting, cara memasang foto sendiri dan kapan perlu mengganti bentuk dasar dengan model GLB. Peta klik kamera · HOTSPOT.md, komponen.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi nama tur, warna badan dan sudut. Pasangkan foto dan keterangan dengan Lensa, Rana dan Lampu.

**Hasil** Buka tur-kamera.html. Putar model, pilih ketiga bagian dan cocokkan setiap foto dengan keterangannya.

**Pengujian** Dari salinan baru di Chrome, tiga gambar uji berbeda dimasukkan dan dilihat ulang di HTML mandiri. Setiap tombol menampilkan gambar dan label yang tepat. Klik lensa pada kanvas juga diuji.

**Batas** Modelnya kamera saku bawaan. Foto pilihan tertanam utuh di HTML. Efek optik tidak dihitung dari adegan 3D. Browser penerima perlu WebGL 2.

## 12. Cara Bikin Desktop Retro di Browser

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/desktop-warnet-retro) · Desktop web

**Temuan** Tumpukan jendela bekerja, tetapi batas fokus, perilaku resize dan penyimpanan per sesi mudah tertukar.

**Revisi** Buat desktop retro dengan catatan yang bisa diunduh dan rekaman sendiri yang ikut terbawa dalam satu HTML. Tiga jenis penyimpanan · sesi-uji.csv, latihan.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi judul dan catatan awal. Untuk menyertakan rekaman, pilih audio di editor sebelum mengunduh.

**Hasil** Buka warnet.html. Putar rekaman, tulis catatan, tekan Unduh TXT dan bandingkan catatan.txt dengan isian terakhir.

**Pengujian** Dari salinan baru di Chrome, catatan awal diubah dan WAV uji tanpa suara berdurasi satu detik terbaca di HTML baru. Simpan lokal, muat ulang dan unduhan TXT diuji terpisah.

**Batas** Ini desktop dalam browser. Audio sesi tidak disimpan. File HTML berisi rekaman yang dimasukkan lewat editor. Penyimpanan lokal bisa ditolak browser.

## 13. Cara Bikin Landing Page SaaS dengan Kalkulator Interaktif

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/landing-page-saas-interaktif) · Kalkulator langsung

**Temuan** Grafik menunjukkan lima batang, namun belum ada uji input berturut-turut atau spesifikasi serah terima komponen produk.

**Revisi** Tunjukkan manfaat produk lewat perhitungan kapasitas kerja. Sambungkan input dan animasi grafik ke satu rumus yang bisa diverifikasi. Keadaan kalkulator BagiHari · spesifikasi-interaksi.md, uji.csv, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Ganti merek dan satuan pekerjaan. Isi jam tersedia per hari, jumlah hasil dan jam per hasil.

**Hasil** Buka kapasitas.html, geser beban kerja lalu tekan Unduh rencana TXT. Cocokkan lima hari, total dan selisih di rencana.txt.

**Pengujian** Dari salinan baru di Chrome, kapasitas diubah ke dua jam sehari. Beban 15 jam menghasilkan kelebihan lima jam di TXT. Contoh bawaan juga dicek pada batas persis.

**Batas** Perhitungan memakai lima hari berkapasitas sama dan membagi jam secara berurutan. Belum menangani hari libur, antrean atau banyak pekerja.

## 14. Cara Bikin Jadwal Festival Interaktif dari Poster

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/poster-jadi-jadwal-festival) · Jadwal dan rute

**Temuan** Contoh menguji bentrok waktu, tetapi belum membedakan fakta poster dari jam yang hilang dan waktu jalan kaki.

**Revisi** Ubah jadwal festival satu hari menjadi poster interaktif. Pengunjung memilih rute bebas bentrok dan membawa berkas jadwal sendiri. Kapan sesi boleh dipilih bersama? · pemeriksaan-sesi.csv, jadwal.csv, poster.svg, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi judul acara, tanggal, lokasi, zona waktu dan satu baris untuk tiap sesi. Pisahkan kolom dengan tanda |.

**Hasil** Buka jadwal-acara.html. Pilih dua sesi yang tidak bentrok, tekan Simpan jadwal dan cek isi rute.txt.

**Pengujian** Dari salinan baru di Chrome, jam terbalik ditolak. Dua sesi buatan yang bertumpang tindih mengunci tombol simpan. Setelah salah satunya dilepas, rute TXT berhasil diunduh.

**Batas** Satu tanggal dan zona waktu per poster. Waktu berjalan antarpanggung belum diperhitungkan. Tidak ada reservasi tiket.

## 15. Cara Bikin Game Browser Dua Pemain dengan Satu Tombol

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/game-kurir-satu-tombol) · Game bergiliran

**Temuan** Gim bisa dimainkan, tetapi perubahan kecepatan belum dibarengi alat hitung titik tekan dan pembuktian bahwa level dapat diselesaikan.

**Revisi** Buat gim kurir dua pemain dengan nama, warna dan tempo pilihan. Main bergantian lewat tombol, sentuhan atau spasi. Mengatur tempo lima rintangan · uji-lompatan.html, level.json, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi dua nama panggilan, pilih warna helm dan atur kecepatan permainan.

**Hasil** Buka kurir.html, tekan Mulai dan biarkan terjadi tabrakan. Pastikan giliran dan helm berpindah ke pemain kedua saat dimulai lagi.

**Pengujian** Di Chrome, nama pemain baru muncul di HTML mandiri. Lima lompatan dengan tombol layar menghasilkan status Terkirim. Tabrakan, pergantian giliran dan spasi juga diuji.

**Batas** Dua orang bermain bergantian di satu perangkat. Rekor hilang saat tab dimuat ulang. Tidak ada permainan daring.

## 16. Cara Bikin Desa 3D Sederhana dengan Three.js

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/desa-pohon-threejs) · Latihan 3D pemula

**Temuan** Desa lima titik berguna sebagai pengantar, tetapi tidak sesuai janji pengembangan dunia dengan gerak bebas.

**Revisi** Bangun desa pohon 3D dengan tiga misi sendiri. Tentukan suasana awal, atur warna rumah dan tampilkan pesan penutup setelah semua lampu menyala. Membaca status lima titik · jalur-uji.csv, peta.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi nama desa, tiga tugas rumah dan pesan akhir. Pilih warna atap serta kondisi awal dari sore ke malam.

**Hasil** Buka desa.html. Selesaikan misi di tengah, kiri lalu kanan. Baca pesan akhir dan tekan Mulai ulang untuk memadamkan ketiga lampu.

**Pengujian** Dari salinan baru di Chrome, tugas tengah diubah dan terlihat di HTML baru. Mulai ulang mengembalikan progres ke nol. Rute tiga rumah dan cahaya malam juga diuji.

**Batas** Dunia mengikuti jalur lima titik dengan tiga rumah. Pemain tidak bisa berjalan bebas. Kemajuan hanya berlaku untuk satu sesi.

## 17. Cara Bikin Karakter Robot 3D dari Sketsa 2D

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/karakter-2d-ke-3d) · Robot 3D yang bisa dimainkan

**Temuan** Tutorial robot berparameter belum membedakan penafsiran siluet, pembuatan mesh generatif dan rig kulit.

**Revisi** Pindahkan ukuran sketsa ke badan robot, hubungkan sendi dan uji jalan serta lari. Lanjutkan ke Meshy dan Blender kalau desainmu perlu bentuk yang lebih bebas. Kapan perlu skinning? · rig-karakter.md, sketsa.svg, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Ukur bahu, dada, pinggang dan panggul dari sketsa tampak depan. Masukkan keempat lebar, ketebalan, warna dan skala kepala.

**Hasil** Buka tokoh.html. Putar badan sampai samping, cek siluet baru, lalu uji Diam, Jalan, Lari serta Shift dan panah.

**Pengujian** Dari salinan baru di Chrome, lebar dada diubah menjadi 150. Badan hasil ekspor memuat geometri ekstrusi. Tombol Lari serta perpindahan dengan Shift dan panah diuji.

**Batas** Sketsa ditafsirkan manual. Empat lebar mengubah tubuh simetris robot dengan rangka tetap. Tidak ada pemindaian otomatis, kulit lentur atau ekspor GLB.

## 18. Cara Bikin Satu Set Aset 3D untuk Game di Three.js

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/sepuluh-aset-warung) · 10 model 3D

**Temuan** Ekspor JSON sudah bekerja, tetapi pemakaian kembali, inventaris dan kejelasan format impor masih terbatas.

**Revisi** Buat satu set 10 model warung. Gunakan bangku nyata sebagai patokan skala dan ekspor grup Three.js JSON dengan warna pilihan. Skala dari satu patokan · inventaris.csv, acuan.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Tetapkan tinggi bangku dalam sentimeter. Pilih warna kayu, permukaan, aksen dan keramik untuk seluruh set.

**Hasil** Buka aset-warung.html, tekan Unduh set 3D dan buka warung.json. Periksa sepuluh grup anak serta nama set yang kamu pilih.

**Pengujian** Di Chrome, tinggi bangku 50 cm cocok dengan skala grup 50/45. JSON hasil unduhan memuat nama baru, sepuluh grup anak dan pergeseran Y induk nol.

**Batas** Ekspor berupa grup Three.js JSON dengan posisi antarobjek relatif. Format ini bukan GLB dan belum diuji di mesin game lain.

## 19. Cara Bikin Style Gambar AI dari Beberapa Referensi

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/racik-gaya-visual) · Studi referensi manual

**Temuan** Latihan SVG membantu memisahkan aturan visual, tetapi tidak melatih penggunaan beberapa acuan saat membuat gambar generatif.

**Revisi** Beri setiap acuan satu tugas, generate gambar kontrol, lalu uji apakah gayanya bertahan saat lampu diganti botol dan mangkuk. Resep visual Jam Pulang · A-palet.png, B-cahaya.png, C-tekstur.png, log-generasi.csv, bandingkan.html, acuan.svg

**Langkah awal** Ekstrak ZIP, buka A-palet.png, B-cahaya.png dan C-tekstur.png. Lampirkan ketiga acuan berizin ke ChatGPT Images dan gunakan prompt kontrol untuk satu gambar.

**Hasil** Unduh gambar pilihan, revisi dan uji subjek baru. Di bandingkan.html pilih tiga hasil lalu simpan papan-seleksi.png. Simpan file resolusi asli secara terpisah.

**Pengujian** Ketiga acuan dibuat dari ilustrasi orisinal. Pembanding lokal diuji dengan PNG acuan untuk memeriksa tata letak dan ekspor. Generasi gambar di akun eksternal belum dijalankan.

**Batas** Pratinjau merupakan studi manual SVG. Hasil AI bisa bergeser antargenerasi. Akses, model dan batas pembuatan gambar mengikuti akun.

## 20. Cara Bikin 20 Variasi Visual dari Satu Logo

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/dua-puluh-gaya-logo) · Papan SVG

**Temuan** Papan variasi belum memberi teknik memilih desain yang bisa digunakan dan menjaga kontur saat memanfaatkan mockup AI.

**Revisi** Pakai kontur logo sendiri di 20 versi grafis. Simpan seluruh papan sebagai SVG atau ambil petak yang dipilih. Tiga keputusan sebelum produksi · matriks-logo.csv, pijar.svg, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Beri nama papan lalu tempel isi atribut d dari satu path logo tertutup di bidang 100 × 100. Pilih warna garis.

**Hasil** Buka papan-logo.html dan tekan Unduh papan SVG. Periksa 20 versi pada papan-logo.svg. Klik satu petak untuk mengunduh SVG tersendiri.

**Pengujian** Dari salinan baru di Chrome, tag SVG mentah ditolak. Logo wajik baru muncul pada 20 petak ekspor dengan bayangannya. Lebar papan SVG 1000 piksel.

**Batas** Sumber harus berupa data path yang sudah diskalakan. Kaca dan bordir adalah interpretasi grafis. Belum ada uji produksi fisik.

## 21. Cara Bikin 24 Ikon SVG yang Konsisten

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/ikon-transit-kota) · Paket ikon SVG

**Temuan** Paket SVG tersedia tetapi belum menunjukkan pemakaian symbol di komponen nyata dengan label dan ukuran berbeda.

**Revisi** Buat paket 24 ikon aplikasi. Sesuaikan nama, jalur, tebal serta warna, lalu unduh SVG tunggal atau pustaka simbol. Tiga ukuran yang perlu diperiksa · contoh-pasang.html, aturan.txt, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Pilih warna dan tebal garis. Ganti baris yang diperlukan di daftar Nama | nilai d. Pertahankan 24 nama unik.

**Hasil** Buka paket-ikon.html. Klik satu ikon pada ukuran 16 untuk SVG tunggal. Tekan Unduh semua simbol lalu periksa 24 elemen symbol di simbol.svg.

**Pengujian** Dari salinan baru di Chrome, ikon pertama diganti Rumah dan ID baru muncul di ekspor. Jumlah 24 simbol dan lebar 16 pada SVG tunggal juga diuji.

**Batas** Panjang daftar tetap 24. Bentuk memakai path SVG 24 × 24. File simbol.svg berisi definisi sehingga bisa tampak kosong saat dibuka langsung.

## 22. Cara Bikin Claude Code dan Codex Kerja Bareng di Satu Proyek

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/claude-code-dan-codex) · Uji Git dan Node.js

**Temuan** Latihan lama berhenti setelah menggabungkan dua berkas contoh. Belum ada pengaturan akses, routing, worktree review atau memori tim.

**Revisi** Claude Code menulis fitur, Codex menguji kontraknya, dan peninjau lain memeriksa patch. Ubah satu berkas konfigurasi untuk membagi tugas berikutnya. Siapa yang mengerjakan tiket ini? · operasi.md, ruang.mjs, tugas.json, aturan/KONTRAK.md, aturan/peninjau.md, bukti.json

**Langkah awal** Dari folder ekstraksi baca operasi.md, siapkan repo proyek dan jalankan node ruang.mjs rute. Periksa jatah sebelum membuka CLI.

**Hasil** run-menu-17 berisi rute.json, usulan.patch, tes.tap dan serah-terima.md. Pemilik meninjau perubahan sebelum integrasi.

**Pengujian** Git membuat dua worktree penulis dan satu review terpisah pada clone lokal. Patch lolos git apply --check dan tiga tes Node lulus. Jalur manual, konflik dan batas anggaran diuji.

**Batas** Berkas penulis saat uji berasal dari paket. Versi dan opsi CLI diperiksa tanpa panggilan model. Tagihan aktual dan persetujuan manusia belum diuji.

## 23. Cara Bikin Skill AI untuk Tugas yang Sering Kamu Ulang

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/skill-poster-kedai) · Hasil poster dari dua brief

**Temuan** Instruksi skill awal terlalu bergantung pada tempelan chat dan belum menguji aktivasi kontrak.

**Revisi** Ubah brief minuman menjadi skill Codex atau Claude Code. Uji kapan agen harus memberi tiga baris siap desain dan kapan harus berhenti menanyakan harga. Kapan skill boleh melanjutkan? · poster-kopi/SKILL.md, poster-kopi/regresi.json, poster-kopi/cek.mjs, poster-kopi/uji.txt, index.html

**Langkah awal** Dari folder ekstraksi baca poster-kopi/SKILL.md dan regresi.json. Pasang folder ke .agents/skills proyek Codex atau .claude/skills proyek Claude Code.

**Hasil** Panggil skill dan uji lima kasus. Untuk jawaban positif buka index.html dan ekspor poster.png 1080 × 1350.

**Pengujian** Pemeriksa tiga baris lulus untuk brief B. Dua poster dibuat. Brief tanpa harga menahan unduhan.

**Batas** Pemicu otomatis dan lima respons model belum dijalankan. Operator perlu memastikan harga dan jadwal.

## 24. Cara Bikin Agen Riset yang Memantau X dan Web

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/agen-riset-x-dan-web) · Feed publik · X belum diuji

**Temuan** Versi awal hanya memeriksa satu ID X dan catatan manual. Belum ada pencarian terbaru atau penilaian sumber.

**Revisi** Cari post tujuh hari terakhir lewat API X, pantau penerbit lewat JSON Feed, dan minta model lokal menandai pertanyaan yang masih perlu bukti. Kapan sebuah temuan boleh dipakai? · riset.mjs, riset.json, contoh-temuan.json, verifikasi.csv, jadwal.md

**Langkah awal** Dari folder ekstraksi periksa riset.json, lalu jalankan node riset.mjs web dua kali. Tinjau biaya sebelum mengaktifkan mode x.

**Hasil** Baca indeks.jsonl, jalankan node riset.mjs olah dan isi verifikasi.csv dari artikel primer. Catat cakupan X dan waktu pengamatan.

**Pengujian** Feed publik mencatat dua URL pada uji pertama dan nol tambahan pada uji kedua. Mode x berhenti sebelum jaringan saat bacaX nonaktif.

**Batas** X berbayar, jadwal sistem dan inferensi Ollama belum dijalankan. Hasil X dibatasi sepuluh post dari satu halaman.

## 25. Cara Bikin AI Menulis dengan Gaya Kamu Sendiri

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/panduan-gaya-dari-postingan) · Contoh penyuntingan manual

**Temuan** Pembanding angka tidak menjelaskan cara mengekstrak gaya dan menguji transfer ke topik baru.

**Revisi** Ambil pola dari tiga tulisan, simpan satu tulisan untuk uji buta, lalu sunting dua draf ChatGPT tanpa menyalin kalimat atau pengalaman lama. Dari bukti tulisan ke aturan penyuntingan · arsip.txt, kartu-gaya.md, penilaian.csv, index.html

**Langkah awal** Buka arsip.txt dari hasil ekstraksi. Pisahkan D. Berikan A–C ke sesi analisis ChatGPT dan isi kartu-gaya.md.

**Hasil** Buat dua versi di sesi baru. Nilai tanpa label di penilaian.csv dan simpan draf.txt yang disetujui.

**Pengujian** Contoh sebelum dan sesudah ditulis manual. Pemeriksa lokal menguji teks yang diubah dan tiga unduhan TXT.

**Batas** Draf model dan kesesuaian suara penulis asli belum dinilai. Hindari membagikan arsip mentah.

## 26. Cara Bikin Video Affiliate Shopee dari Foto Produk Tanpa Beli Barangnya

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/video-afiliasi-shopee-foto) · Iklan latihan

**Temuan** Kompositor foto dan latar gradasi menggantikan pengarahan karakter dan pembuatan klip AI.

**Revisi** Buat video 20 detik dengan host virtual, foto berizin dan narasi Indonesia. Cek setiap klaim sampai bisa ditelusuri ke foto atau etalase. Rencana iklan · 20 detik · bukti.csv, produk.jpg, naskah.txt, prompt-scene.txt, potongan.csv

**Langkah awal** Buka bukti.csv dan naskah.txt. Coba tata letak dengan foto CC0 sebelum membeli klip.

**Hasil** Draf 20 detik dengan produk yang tetap asli dan klaim yang dapat diperiksa.

**Pengujian** Foto cangkir CC0 dipasang di browser dan dirender ke MP4 20 detik. Jalur latar bergerak diuji dengan MP4 gradasi lokal. Kling AI, pembuatan gambar eksternal dan pengiriman afiliasi belum dilakukan.

**Batas** Host generatif, konversi penjualan dan unggahan Shopee belum diuji.

## 27. Cara Bikin Dokumenter Sejarah Indonesia dengan AI

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/dokumenter-kota-lama-semarang) · Ilustrasi sejarah

**Temuan** Hasil lokal hanya kartu bergerak tanpa proses dokumentasi visual dan rekaman narator.

**Revisi** Apa beda tahun pembangunan awal dan pemugaran Gereja Blenduk? Ubah dua sumber menjadi naskah, rekaman narasi dan dokumenter satu menit. Peta bukti Gereja Blenduk · klaim.csv, naskah.txt, contoh/versi-0.mp4

**Langkah awal** Baca dua rujukan sebelum merekam naskah satu menit.

**Hasil** Narasi, kredit dan bukti per klaim dapat diperiksa terpisah.

**Pengujian** Render 1.440 frame pada 24 fps dan penggabungan dengan audio uji 60 detik berhasil. Gedung digambar secara skematis. Tidak ada arsip visual maupun rekaman narator. Gunakan suara sendiri untuk versi bernarasi.

**Batas** Aset lokal tidak memuat rekaman suara dan arsip berlisensi.

## 28. Cara Bikin Video Undangan Pernikahan Cinematic

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/undangan-pernikahan-vertikal) · Undangan contoh

**Temuan** Undangan berbasis teks belum menjelaskan cara menyiapkan footage dan mengontrol cahaya.

**Revisi** Susun video vertikal 18 detik untuk Naya dan Dipa. Padukan gerak cahaya, monogram dan kartu acara yang tetap terbaca setelah dikompresi. Undangan Naya dan Dipa · acara.json, konfirmasi.txt, latar.txt

**Langkah awal** Buka acara.json versi fiktif dan susun satu motif cahaya.

**Hasil** Tiga tahap informasi terbaca di HP dari video 18 detik.

**Pengujian** JSON dimuat di Chrome, perubahan nama dan status persetujuan diuji. Render contoh 432 frame selesai. Contoh memakai data fiktif. Pasangan harus meninjau teks. Tidak ada pengiriman otomatis.

**Batas** Template lokal berisi data contoh. Pengiriman, persetujuan dan latar AI belum dilakukan.

## 29. Cara Bikin Aplikasi Patungan dari Foto Struk dengan AI

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/patungan-foto-struk) · Kalkulator lokal

**Temuan** Pembacaan foto belum menjadi tahap produksi tersendiri. Contoh bisa disangka OCR lokal dan total cocok bisa menyembunyikan salah pemesan.

**Revisi** Minta ChatGPT membaca struk yang sudah disamarkan, lalu periksa item per orang, pajak, layanan dan pembulatan sampai total cocok hingga rupiah terakhir. Tiga pemeriksaan struk contoh · kontrak-struk.md, struk.png, contoh.json, index.html

**Langkah awal** Di folder hasil ekstrak ZIP, buka index.html di Chrome dan klik Ubah contoh. Isi nama panggilan empat orang. Unduh hasil lalu buka patungan.html. Pilih foto struk dan isi menu melalui Masukkan menu tanpa JSON.

**Hasil** Tekan Gunakan dan hitung. Setelah muncul Cocok, simpan tagihan.txt dan patungan.json. Pastikan empat nilai bayar berjumlah sama dengan total struk.

**Pengujian** Dari salinan baru di Chrome, nama pertama diganti, foto lokal dimuat dan dua menu dimasukkan tanpa JSON. Total 12000 ditolak, 12001 diterima. Porsi pertama Rp5.501 tersimpan di TXT.

**Batas** Foto adalah acuan baca manual. Empat pemesan, maksimal 60 baris dan Rp10 juta per nilai termasuk total. Tidak ada OCR lokal, transfer atau pengiriman otomatis.

## 30. Cara Bikin Voice Clone Suara Sendiri di ElevenLabs

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/uji-klon-suara-sendiri) · Alat uji A/B

**Temuan** Alur IVC sudah tepat. Tarif tetap dan uji satu pendengar menyulitkan perbandingan.

**Revisi** Buat klon suaramu sendiri di ElevenLabs, lalu uji tempat, angka dan singkatan dengan satu kalimat yang sengaja disisihkan. Bandingkan dua rekaman di browser. Uji pelafalan dengan kalimat cadangan · uji-suara.csv, siapkan.mjs, skrip.txt, index.html

**Langkah awal** Dengarkan sampel 10 detik di headphone. Pisahkan kalimat uji dari rekaman 60–120 detik milik sendiri.

**Hasil** Tersedia rekaman pembanding dan klip sintetis dengan kota, singkatan dan jam yang tepat.

**Pengujian** Potongan MP3 75 detik dan ekspor catatan perbandingan diuji dengan efek nonvokal lokal. Klon dan sintesis belum dijalankan. Butuh suara sendiri, persetujuan pemilik akun, akses fitur berbayar dan kredit. Alat lokal tidak membuat klon.

**Batas** Tidak ada proses cloning. Pembaca perlu akses IVC dan menguji suara sendiri.

## 31. Cara Menjalankan AI Lokal di Laptop Spek Terbatas

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/uji-ai-lokal-laptop) · Lembar uji · tanpa angka rekaan

**Temuan** Formulir awal tidak membedakan waktu pemuatan model dari kecepatan menghasilkan token.

**Revisi** Mulai dari model 0,5B di CPU. Bandingkan waktu muat, kecepatan keluaran, RAM dan tiga fakta penting sebelum mengunduh model lebih besar. Empat angka untuk membandingkan model · tugas.txt, ukur.mjs, lembar-uji.csv, uji-lanjutan.txt, index.html

**Langkah awal** Buka tugas.txt dan lembar-uji.csv dari folder ekstraksi. Jalankan ollama pull qwen2.5:0.5b lalu node ukur.mjs qwen2.5:0.5b.

**Hasil** Simpan JSON tiga respons per ukuran. Periksa tiga fakta lalu ekspor uji-model.csv bila kedua model selesai.

**Pengujian** Respons tiruan menguji permintaan loopback, dua JSON dan median. Formulir CSV menolak isian kosong.

**Batas** Belum menjalankan model pada Ollama asli. Tidak ada angka kinerja yang diklaim. Puncak RAM diukur manual.

## 32. Cara Mengarahkan Blender dengan Codex lewat Skrip Python

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/studio-blender-lewat-agen) · Dua render Cycles teruji

**Temuan** Dua render tersedia tetapi alur agen belum menjelaskan penyuntingan terbatas dan pemeriksaan scene.

**Revisi** Minta Codex membuat varian produk lewat perubahan kecil pada skrip Blender. Bandingkan dua hasil render, lalu uji kamera dan pencahayaan secara otomatis. Apa saja yang boleh diubah agen? · studio.py, cek-studio.py, arahan-agen.md, laut.webp, bata.webp

**Langkah awal** Dari folder ekstraksi buka arahan-agen.md. Salin studio.py dan cek-studio.py ke folder kerja baru lalu render dua kontrol.

**Hasil** Setujui diff warna ketiga, render dan jalankan cek-studio.py pada studio.blend tiap varian. Bandingkan PNG pada skala 100%.

**Pengujian** Blender 5.2.3 merender laut dan bata 1080 × 1080. Kedua file BLEND dibuka ulang dan lulus pemeriksaan kamera, daya lampu, resolusi dan sampel.

**Batas** Sesi Codex dan warna ketiga belum dijalankan. Pemeriksa tidak menilai kualitas visual.

## 33. Cara Bikin Carousel Instagram dengan Claude Code atau Codex

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/carousel-tujuh-slide) · Tujuh kartu dari templat

**Temuan** Template bisa mengekspor PNG tetapi agen belum mendapat brief desain dan batas revisi yang dapat diuji.

**Revisi** Jadikan tujuh gagasan sebagai satu seri visual. Minta agen merancang sistem layout, periksa kepadatan teks di HP, lalu ekspor tujuh PNG dan naskah. Susunan satu seri tujuh kartu · brief-seri.md, naskah.txt, alt-teks.txt, index.html

**Langkah awal** Dari folder ekstraksi buka brief-seri.md dan naskah.txt. Jalankan claude atau codex pada salinan folder dan pilih arah layout.

**Hasil** Ekspor carousel.zip dengan tujuh gambar 1080 × 1350, naskah.txt dan judul.txt. Periksa urutan di HP.

**Pengujian** Sembilan berkas ZIP lulus uji integritas dan dimensi. Judul berlebih memblokir ekspor.

**Batas** Revisi agen dan unggahan Instagram belum dijalankan. Tujuh kartu merupakan contoh dari templat paket.

## 34. Cara Bikin Pemotong Klip Video dengan Transkrip AI

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/pemotong-klip-wawancara) · Latihan klip · ASR diuji terpisah

**Temuan** Alur sebelumnya membutuhkan waktu yang diisi manual dan dua kalimat. Belum ada transkripsi dari suara.

**Revisi** Transkripsikan ucapan di laptop, pilih rentang yang masih punya konteks, lalu ekspor klip vertikal dengan subtitle yang dimulai dari nol. Pilih potongan tanpa mengubah maksud · klip.py, edit/brief-editor.md, edit/ucapan.json, edit/pilihan.json, edit/asr-uji-en.json, sumber.mp4

**Langkah awal** Dari folder ekstraksi baca edit/brief-editor.md. Salin klip.py dan MP4 bersuara ke folder baru. Pasang faster-whisper sesuai tahap pertama.

**Hasil** Setelah memeriksa ucapan.json dan pilihan.json jalankan python klip.py potong. Bandingkan klip.mp4 dan klip.srt dengan sumber.

**Pengujian** Whisper small lokal membaca suara sintetis Inggris menjadi enam cue. Empat cue pilihan menghasilkan MP4 H.264 dengan AAC selama delapan detik. Demo tanpa suara menghasilkan enam detik.

**Batas** Uji suara menggunakan bahan sintetis internal. Akurasi percakapan Indonesia, framing wajah asli dan sesi Codex belum diuji.

## 35. Cara Bikin Animasi 3D Exploded View Produk

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/animasi-produk-terurai) · Render 3D · 6 detik

**Temuan** Contoh sebelumnya menggeser empat gambar 2D. Tidak ada mesh, material, orbit atau animasi komponen 3D.

**Revisi** Buka tutup, angkat perapat dan perlihatkan 37 lubang saringan. Atur jeda, orbit kamera serta label langsung di proyek Blender yang bisa kamu edit. Kapan setiap komponen bergerak? · kira.blend, studio-3d.md, kira.py, timing.csv

**Langkah awal** Buka salinan kira.blend di Blender 5.2. Lihat frame 1 dan 75 dari kamera lalu baca timing.csv dan studio-3d.md.

**Hasil** Render 150 PNG dan susun menjadi kira.mp4. Periksa empat label, 37 lubang saringan dan sambungan awal serta akhir.

**Pengujian** Blender 5.2.3 EEVEE merender 150 frame 3D. FFprobe memastikan H.264 1280 × 720, 25 fps dan enam detik.

**Batas** Produk dirancang untuk demonstrasi visual. Geometri tidak diuji sebagai desain pabrik. Video tanpa audio.

## 36. Cara Bikin Video Launch SaaS yang Cinematic

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/rekam-prompt-lab-peluncuran) · Trailer SaaS

**Temuan** Latihan awal menggeser tampilan situs tanpa mengajarkan cara menyusun trailer dari bukti produk.

**Revisi** Ubah satu klik di Prompt Lab menjadi trailer 15 detik. Rancang gerak kamera, sorotan dan perpindahan panel dari tiga tangkapan layar yang benar-benar diambil dari aplikasi. Gerak kamera dan klik dalam 15 detik · src/index.jsx, layar.json, siapkan.mjs, ARAH-GERAK.md, timeline.csv, skills/rekam-prompt-lab-peluncuran/SKILL.md

**Langkah awal** Buka tiga PNG di folder proyek, isi layar.json lalu jalankan npm install, node siapkan.mjs dan npm run studio.

**Hasil** npm run render menghasilkan film.mp4, 450 frame. Klik memicu perubahan formulir dan kamera mengantar penonton ke hasil.

**Pengujian** Tiga tangkapan asli dirender melalui Remotion. Ukuran judul dan sudut panel hasil direvisi setelah pemeriksaan still. MP4 dan AAC valid.

**Batas** Kursor merupakan ilustrasi interaksi. Aplikasi menyiapkan prompt, sehingga video tidak menjanjikan file presentasi.

## 37. Cara Membandingkan Tiga Gaya Motion Graphics dari Satu Naskah

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/roket-tiga-gaya) · Tiga render

**Temuan** Perbandingan visual sudah berguna tetapi belum menguji pemahaman penonton.

**Revisi** Uji satu penjelasan 12 detik dalam tiga gaya. Berhenti di detik kelima dan ganti tampilan tanpa menggeser waktu untuk melihat arah gerak yang paling jelas. Timing aksi dan reaksi · uji-gaya.csv, naskah.txt, pesan.json, index.html

**Langkah awal** Putar tiga versi di detik kelima untuk membandingkan arah.

**Hasil** Gaya terpilih menjelaskan hubungan aksi dan reaksi setelah sekali tonton.

**Pengujian** Tiga MP4 vertikal masing-masing 288 frame berhasil dirender dari satu JSON. Pemasangan audio uji 12 detik berhasil. Animasi ini khusus analogi kursi dan roket. Mengganti teks tidak mengganti gambar. Gunakan suara sendiri bila ingin narasi.

**Batas** Sumber diprogram untuk analogi ini. Mengganti JSON tidak menghasilkan animasi objek baru.

## 38. Cara Bikin Animasi Data Penjualan dari Spreadsheet

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/balapan-grafik-penjualan) · Grafik dari CSV

**Temuan** Contoh lama merender grafik di browser tanpa pemeriksaan model peringkat dan penanda nilai interpolasi.

**Revisi** Ubah 60 angka pesanan menjadi bar chart race 14 detik. Pisahkan nilai yang benar-benar tercatat dari nilai peralihan dan tangani posisi seri tanpa mengarang selisih. Peringkat bulanan dan waktu baca · menu.csv, siapkan.mjs, peringkat.csv, src/index.jsx, timeline.csv, skills/balapan-grafik-penjualan/SKILL.md

**Langkah awal** Buka menu.csv, ganti nilai dengan angka bulat lalu jalankan npm install dan node siapkan.mjs. Periksa peringkat.csv sebelum animasi.

**Hasil** npm run render menghasilkan film.mp4 14 detik. Contoh berakhir dengan Kopi 139, Roti 118 dan Teh 116.

**Pengujian** 60 nilai dibaca, tabel peringkat dihitung, hasil seri Mei dan urutan Desember diperiksa. Remotion merender 420 frame dengan audio.

**Batas** Lima menu, dua belas bulan, CSV sederhana tanpa koma dalam nama. Perubahan di antara dua bulan merupakan interpolasi, bukan data transaksi harian.

## 39. Cara Bikin Sound Design yang Menegangkan untuk Video

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/tegang-dari-desain-suara) · Audio A/B

**Temuan** Contoh sintetis sudah terdengar, tetapi belum menjelaskan produksi efek khusus dan mixing.

**Revisi** Dengar satu adegan radar dalam beberapa campuran. Matikan suara ruang, sonar atau alarm, lalu uji apakah jeda sebelum balasan mengubah rasa tegang. Cue sheet · Sektor 07 · foley.txt, cue.csv, index.html

**Langkah awal** Dengarkan contoh/utuh.wav dan contoh/jeda.wav dengan volume sama.

**Hasil** Jeda bernilai emosional dan balasan tetap terdengar pada speaker HP.

**Pengujian** Dua WAV 48 kHz diekspor dari Chrome. Keduanya dipasangkan dengan video identik dan diperiksa sebagai MP4 H.264 dengan audio AAC. Efek sintetis nonmusik. Batang visual menunjukkan rancangan adegan dan tidak mengukur level audio.

**Batas** Ekspor sintetis sudah diuji. Efek AI dan hak pakai harus diperiksa di akun.

## 40. Cara Bikin Kinetic Typography yang Mengikuti Suara

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/lirik-ikuti-vokal) · Kinetic typography

**Temuan** Latihan lama mewarnai kata secara bergantian tanpa menjelaskan bentuk huruf, jarak antarkarakter atau hubungan dengan makna.

**Revisi** Susun enam kata menjadi animasi huruf 15 detik. Lengkung kata jembatan mengikuti bentuk jembatan, kecil menyusut dan senja menutup adegan dengan matahari turun. Enam kata dan arah geraknya · waktu.csv, src/index.jsx, siapkan.mjs, suara.mjs, timeline.csv, skills/lirik-ikuti-vokal/SKILL.md

**Langkah awal** Mulai di waktu.csv. Pertahankan enam kata. Jalankan npm install lalu node siapkan.mjs untuk memeriksa frame sebelum membuka Studio.

**Hasil** npm run render membuat film.mp4 15 detik. Jika tersedia rekaman sendiri, gabungkan lewat node suara.mjs film.mp4 vokal.wav vokal-final.mp4.

**Pengujian** 450 frame dengan enam cue dirender dan diperiksa. Script memetakan jembatan ke f102–192 serta senja ke f309–429. Jalur penggantian audio diuji dengan efek lokal.

**Batas** Contoh berisi efek nonmusik. Rekaman manusia dan pemeriksaan pengucapan perlu dilakukan dengan suara kamu sendiri.

## 41. Cara Memulai Bisnis Jasa Sendiri dengan Bantuan AI

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/bisnis-satu-orang) · Contoh terisi

**Temuan** Kapasitas dan formulir sudah tersedia. Perhitungan biaya waktu, penerimaan dan serah terima masih terputus.

**Revisi** Tentukan paket jasa video demo aplikasi dan hitung kapasitas mingguanmu. Buat halaman penawaran, lalu uji formulir pemesanan dari sisi pelanggan dan pemilik usaha. Studio Sela · Cukup untuk berapa order? · order.csv, pesanan.md, contoh-isian.json, index.html

**Langkah awal** Buka index.html. Coba jual satu video 15 detik dengan 24 jam kerja bersih, delapan jam per video, dan empat permintaan.

**Hasil** Penawaran bisa diisi pelanggan, biaya dan revisi tercatat, lalu master yang disetujui bisa diperiksa penerimanya.

**Pengujian** Tiga slot tersedia untuk empat pesanan. Formulir hasil ekspor dibuka ulang, tujuh kolom diisi dan isi brief diperiksa.

**Batas** Alur pesanan memakai data latihan. Formulir tidak mengirim pesan, memproses pembayaran atau mendirikan badan usaha.

## 42. Cara Menawarkan Jasa ke Calon Klien dengan Contoh Karya

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/mencari-klien-pertama) · Contoh terisi

**Temuan** Belum ada cara memeriksa apakah draf personal benar-benar didukung oleh rekaman.

**Revisi** Coba fitur produk sebelum menawarkan jasa. Susun sketsa demo 15 detik dan pisahkan draf yang punya bukti dari calon yang masih perlu dicek. Apakah contohnya cukup spesifik? · demo-15-detik.csv, index.html

**Langkah awal** Buka index.html. Pisahkan lima bagian dengan tanda | seperti tiga baris contoh. Tulis uji hanya untuk fitur yang pernah dicoba.

**Hasil** Dua draf personal dan satu calon yang ditahan muncul di draf-pesan.txt. Bukti dan urutan gambar ada di bukti-dan-sketsa.md.

**Pengujian** Nama pengirim baru masuk ke berkas. Baris duplikat ditolak dan status tunggu menahan draf.

**Batas** Tidak ada pengiriman otomatis. Pembuatan rekaman nyata, izin kontak dan respons calon klien perlu diuji sendiri.

## 43. Cara Bikin Tim Konten dengan Enam Agen Lokal

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/enam-bot-satu-kreator) · Papan persetujuan · contoh editorial

**Temuan** Peran sebelumnya lebih menyerupai daftar centang. Konteks yang diteruskan dan batas keputusan belum terlihat.

**Revisi** Satu model Ollama menjalankan enam peran secara bergiliran. Hubungkan ide, bukti dan draf dengan kode R1, lalu tahan persetujuan saat sumber berubah. Ke mana bukti R1 diteruskan? · ide-carousel.json, tim.mjs, catatan-editor.md, peran.md, index.html

**Langkah awal** Dari folder ekstraksi baca ide-carousel.json lalu jalankan node tim.mjs ide-carousel.json. Periksa enam brief sebelum menambahkan --model qwen2.5:1.5b.

**Hasil** Periksa enam jawaban terhadap R1 dan serahkan draf di index.html. Simpan persetujuan.txt berisi sumber, waktu dan nama peninjau.

**Pengujian** Enam brief dibuat, operan model diuji dengan respons tiruan dan perubahan draf membatalkan centang pemeriksaan.

**Batas** Belum ada inferensi Ollama nyata. Satu model menjalankan beberapa peran. Papan tidak menilai kebenaran otomatis dan tidak menerbitkan konten.

## 44. Cara Mengubah Voice Note Klien Jadi Proposal dan Rincian Harga

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/voice-note-jadi-proposal) · Contoh terisi

**Temuan** Harga berubah tetapi belum terlihat histori persetujuan dan dampak perubahan bahasa setelah produksi.

**Revisi** Kalimat “sekalian versi Inggris” mengubah jumlah file. Uji apakah harga dan jadwal ikut berubah saat permintaan klien bertambah. Biaya ketika brief berubah · perubahan.csv, proposal.md, contoh-isian.json, index.html

**Langkah awal** Buka index.html. Tempel transkrip atau muat TXT. Coba ganti Bahasa dari Belum jelas ke Indonesia dan Inggris.

**Hasil** proposal.html memuat empat keluaran MP4 dan rincian Rp1.800.000 pada contoh dua bahasa. catatan-brief.txt menyimpan bahan internal.

**Pengujian** Pilihan dua bahasa menggandakan baris keluaran menjadi empat dan menambah biaya adaptasi satu kali.

**Batas** Transkripsi dan keputusan lingkup dilakukan manusia. Tanggal, tarif dan asumsi hari kerja harus disetujui sendiri.

## 45. Cara Bikin Concept Art dari Sketsa dengan Live Painting di Krita

[Dokumentasi dicek](https://www.nurailabs.xyz/pustaka/workflow/2027/coretan-jadi-concept-art) · Input sketsa · acuan warna manual

**Temuan** Studi SVG sebelumnya mendominasi tutorial dan belum mengajarkan sesi Live yang sebenarnya.

**Revisi** Ubah sapuan kasar menjadi konsep gang selepas hujan. Kunci perspektif, atur pengaruh sketsa pada model dan rapikan hasil di layer terpisah. Apa yang berubah ketika Strength dinaikkan? · garis-gang.png, warna-gang.png, arahan-seni.md, versi.csv

**Langkah awal** Di folder ekstraksi buka arahan-seni.md dan dua PNG. Di Krita cek versi, impor plugin dan pilih server serta model yang kompatibel.

**Hasil** Bandingkan tiga nilai Strength pada input yang sama. Pilih hasil Live, rapikan di layer terpisah dan simpan KRA serta PNG.

**Pengujian** Dua input 760 × 650 dibuat dari ilustrasi asli. Prosedur instalasi, Live dan Strength diperiksa di dokumentasi pengembang.

**Batas** Tidak ada inferensi Krita atau layanan cloud yang dijalankan. Pratinjau hanya menampilkan bahan awal.

## 46. Cara Bikin Avatar VTuber 2D yang Mengikuti Ekspresi Wajah

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/avatar-vtuber-webcam) · Pose manual · rig 2D

**Temuan** Pelacakan telah tersedia tetapi kontrol bercampur dengan tampilan siaran. Pemetaan belum dijelaskan.

**Revisi** Hubungkan robot 2D ke webcam lewat MediaPipe. Atur kemiringan kepala, kedipan dan rahang, lalu tampilkan avatar saja di mode panggung. Apa yang menggerakkan robot? · kamera.mjs, index.html, panggung.md, tes-kamera.csv

**Langkah awal** Dari folder ekstraksi jalankan node kamera.mjs dan buka http://127.0.0.1:4176/. Klik Muat pelacak lalu Aktifkan kamera hanya saat siap.

**Hasil** Uji tiga ekspresi dan Mode panggung. Kembali dengan Esc, hentikan kamera dan simpan robot.svg serta target.txt.

**Pengujian** MediaPipe berhasil dimuat dan memproses video virtual. Data uji mengubah pose dan SVG berhasil diunduh.

**Batas** Tidak ada wajah atau kamera fisik yang direkam. Pelacakan pengguna nyata, chroma key dan siaran langsung belum diuji.

## 47. Cara Bikin Bot Telegram untuk Cek Jadwal dan Kapasitas Kerja

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/asisten-telegram-bisnis) · Bot pribadi

**Temuan** Mode lokal tidak menilai data yang basi atau apakah kesalahan pemicu tertangani.

**Revisi** Cek sisa waktu setelah ada tawaran mendadak. Uji penghitungan di laptop, lalu hubungkan bot pribadi agar perintah /pagi bisa membaca jadwal terbaru. Alur perintah /pagi · uji-bot.csv, bot.mjs, jadwal.json, index.html

**Langkah awal** Buka index.html lalu unduh jadwal.json. Letakkan di samping bot.mjs dalam salinan folder dan jalankan node bot.mjs.

**Hasil** Terminal membaca jadwal pilihan. Setelah koneksi diaktifkan sendiri, /pagi ditujukan hanya untuk chat pribadi yang terdaftar.

**Pengujian** Enam pemeriksaan lokal lulus. Uji jam tersedia dari tujuh ke sembilan mengubah bentrok dua jam menjadi sisa nol.

**Batas** Bot API langsung dan akun pengguna belum diuji. Pemicu aktif selama proses polling berjalan.

## 48. Cara Bikin Tur 3D Warung Kopi dari Hasil Scan HP

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/tur-warkop-3d) · Tur GLB · diorama latihan

**Temuan** Penampil OBJ awal hanya memakai proyeksi sederhana dan tiga sudut tetap.

**Revisi** Pindai ruangan berizin, bersihkan mesh dan tekstur, lalu buat tur GLB dengan kontrol sentuh, orbit bebas serta tiga posisi kamera yang bisa disimpan. Dari pemindaian ke tur yang bisa ditinjau · daftar-lokasi.md, warkop.glb, tur-glb.html, sudut.json, tur.mjs

**Langkah awal** Dari folder ekstraksi jalankan node tur.mjs dan buka http://127.0.0.1:4188/?edit=1. Uji model latihan sebelum menggantinya dengan GLB berizin.

**Hasil** Simpan tiga posisi dan unduh sudut.json. Buka tur tanpa parameter edit. Coba ketiga tombol dan orbit bebas.

**Pengujian** GLB 888 segitiga dimuat di Chrome. Transisi, unduhan tiga posisi dan lebar 360 piksel diuji.

**Batas** Diorama latihan bukan hasil scan. Pemindaian lokasi nyata, ponsel fisik dan hosting belum diuji.

## 49. Cara Mengemas Template Carousel Jadi Produk Digital

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/jual-produk-digital) · Editor carousel

**Temuan** Pengujian sudah menghasilkan ZIP, tetapi belum memeriksa kemudahan pemakaian pertama kali dan perubahan versi.

**Revisi** Uji apakah pembeli bisa membuat tujuh slide dengan mengikuti panduan di dalam paket. Kemas editor, contoh, dan petunjuk dalam satu paket yang bisa digunakan di perangkat lain. Tes sebelum paket dijual · catatan-rilis.txt, index.html

**Langkah awal** Buka index.html, ganti Nama merek, pilih warna dan tulis tujuh baris judul | isi. Cek tombol angka satu sampai tujuh.

**Hasil** tujuh-slide.zip berisi tujuh PNG 1080 × 1350. paket-carousel.zip berisi editor yang bisa dipakai pembeli beserta dua contoh JSON dan panduan.

**Pengujian** Kedua ZIP diekstrak. Dimensi tujuh PNG, nama merek saat dibuka ulang dan pemuatan contoh kedua diperiksa.

**Batas** Distribusi, harga jual dan uji oleh pembeli sungguhan belum dilakukan.

## 50. Cara Bikin Prototipe Aplikasi Review Video dengan Timestamp

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/micro-saas-solo) · Prototipe lokal

**Temuan** Prototipe lokal mudah disalahartikan sebagai layanan bersama. Uji pergantian versi perlu bukti.

**Revisi** Ubah komentar “tolong perbesar bagian tadi” menjadi catatan yang membawa editor ke detik tepat. Bandingkan dua ekspor sambil menyimpan koreksi per versi. Dari komentar ke keputusan editor · uji-revisi.csv, index.html, v1.mp4, v2.mp4

**Langkah awal** Buka index.html, pilih Versi 1 dan muat v1.mp4. Putar sampai detik kedua, lalu klik Jeda dan catat.

**Hasil** Klik catatan untuk kembali ke adegan. catatan-v1.json bisa diimpor pada video yang cocok, sedangkan v2 menyimpan daftar terpisah.

**Pengujian** Pemutar melompat ke detik 2 setelah impor ulang. v2 menolak JSON v1 dan daftar tetap kosong.

**Batas** Prototipe berjalan lokal. Belum ada penyimpanan daring, akun, penagihan atau tautan bersama.

## 51. Cara Mengelola Tiga Klien Kreatif Sendirian

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/agensi-kreatif-solo) · Contoh terisi

**Temuan** Penjadwalan internal belum menguji kesalahan kirim ketika dua merek meminta perubahan bersamaan.

**Revisi** Saat dua revisi menyela hari produksi, hitung klien mana yang masih bisa dilayani. Pisahkan berkas dan standar persetujuan tiap merek. Rencana hari ini · 7 jam · handoff.csv, index.html

**Langkah awal** Buka index.html. Coba tujuh jam tersedia, dua jam revisi dan daftar tiga order sesuai urutan masuk.

**Hasil** jadwal-studio.html berisi antrean internal. Tiap review-N.txt hanya memuat satu klien.

**Pengujian** Jam kerja diubah menjadi sepuluh dan tiga file tinjauan diekspor. Nama klien ketiga tidak muncul di file pertama.

**Batas** Alat menghitung jatah jam secara berurutan tanpa menghubungkan kalender, mengirim berkas atau mengonfirmasi persetujuan.

## 52. Cara Menulis Newsletter Teknologi dari Hasil Uji Sendiri

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/media-ai-mandiri) · Contoh terisi

**Temuan** Satu catatan durasi belum cukup untuk menyebut alat lebih cepat.

**Revisi** Ubah pengumuman produk menjadi berita pendek yang bisa dipertanggungjawabkan. Pisahkan hasil pengujianmu dari klaim pembuat produk. Bolehkah angka ini masuk judul? · pengujian.csv, index.html

**Langkah awal** Buka index.html. Pertahankan hasil 48 detik. Bandingkan tampilan saat kolom waktu lama berisi tanda - dan saat berisi 60.

**Hasil** edisi.html membedakan klaim penerbit dari hasil uji. log-koreksi.txt menyimpan revisi untuk arsip.

**Pengujian** Waktu 60 ke 48 detik menghasilkan penurunan durasi 20%. Status Belum dibaca menonaktifkan ekspor.

**Batas** Status bukti diisi penulis. Alat tidak memverifikasi situs sumber atau mengirim buletin.

## 53. Cara Validasi Ide Startup Sebelum Mulai Coding

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/validasi-sebelum-coding) · Contoh terisi

**Temuan** Kehadiran terukur tetapi manfaat dan komitmen berikutnya belum diperiksa.

**Revisi** Cari tahu apakah calon pengguna mau membawa masalah nyata ke sesi uji. Bandingkan jumlah orang yang bilang tertarik dengan yang benar-benar hadir. Bukti minat layanan revisi · sesi-uji.csv, wawancara.csv, index.html

**Langkah awal** Buka index.html dan pilih wawancara.csv lewat Muat berkas teks. Tetapkan target tiga kehadiran sebelum melihat keputusan.

**Hasil** memo-validasi.html menampilkan hasil dari delapan responden. tindak-lanjut.txt hanya mencantumkan pemberi contoh yang belum hadir.

**Pengujian** Uji perubahan ambang dan penolakan ID ganda lulus. Data awal berisi lima masalah, tiga contoh dan satu kehadiran.

**Batas** Respons contoh fiktif. Kesediaan datang perlu dibuktikan di lapangan dan belum menunjukkan kesediaan membayar.

## 54. Cara Bikin Kelas Interaktif yang Bisa Dibuka di HP

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/kursus-interaktif-sendiri) · Kelas interaktif

**Temuan** Kuis mengukur jawaban benar tetapi tidak menilai foto setelah peserta belajar.

**Revisi** Mulai dari satu soal fotografi produk. Siswa memilih tindakan untuk mengurangi silau pada label botol, lalu membuktikannya dengan foto kedua. Latihan foto produk · Dari kuis ke praktik · rubrik-foto.csv, index.html

**Langkah awal** Buka index.html dan coba materi foto produk. Ubah judul, satu kondisi pemotretan serta penjelasan untuk pilihan yang tepat.

**Hasil** kelas.html dapat dibuka sendiri di HP. Tugas akhir baru muncul setelah seluruh soal benar. kunci.txt disimpan pengajar.

**Pengujian** Kelas hasil ekspor dibuka ulang di Chrome. Jawaban salah menahan tugas dan tiga jawaban benar membukanya.

**Batas** Kuis lokal untuk latihan mandiri. Jawaban ada di dalam HTML dan nilai siswa tidak dikirim ke pengajar.

## 55. Cara Membangun Personal Brand dari Eksperimen Sendiri

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/personal-brand-dari-nol) · Contoh terisi

**Temuan** Pola tiga tulisan terisi otomatis tanpa ukuran mutu atau pengecekan karakter tulisan.

**Revisi** Mulai dari tiga rekaman yang sudah ada di laptop. Susun seri konten dengan ciri khas yang bisa dikenal tanpa melihat nama akun. Tiga tulisan dari satu proses · bukti-post.csv, index.html

**Langkah awal** Buka index.html. Masukkan satu proses, satu kegagalan dan satu perbaikan. Pisahkan pengamatan dari nama rekaman dan detiknya dengan tanda |.

**Hasil** seri-konten.md memuat tiga tulisan. bukti-editor.txt menghubungkan setiap tulisan dengan potongan sumber.

**Pengujian** Percobaan baru tampil dalam ekspor Markdown. Berkas penelusuran bukti diunduh terpisah.

**Batas** Kerangka teks lokal perlu disunting dengan gaya sendiri. Respons pembaca dan performa unggahan belum diukur.

## 56. Cara Bikin Dashboard Pesanan, Revisi dan Pembayaran

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/sistem-operasional-bisnis) · Dashboard

**Temuan** Panel mengandalkan isian pemilik. Belum dibahas cara menangani satu bukti yang tercantum di dua order.

**Revisi** Satukan brief, status produksi dan invoice dalam satu ID proyek. Cek kenapa proyek yang hasilnya sudah disetujui belum boleh masuk arsip. Tiga proyek, tiga keputusan · rekonsiliasi.csv, index.html

**Langkah awal** Buka index.html. Cari S-08 pada tiga kotak pertama, lalu ganti filter * menjadi S-08.

**Hasil** panel.html hanya menampilkan hasil pencarian. semua-proyek.json menyimpan seluruh proyek untuk pemeriksaan pemilik.

**Pengujian** Filter satu ID diuji. Dua proyek lain hilang dari tampilan HTML tetapi ketiga proyek tetap ada di ekspor JSON.

**Batas** Status berasal dari isian pemilik. Referensi pembayaran perlu dicocokkan sendiri dengan transaksi asli.

## 57. Cara Bikin Brief Sampel dan Hitung Biaya Produksi Tote Bag

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/brand-produk-fisik) · Contoh terisi

**Temuan** Contoh hitungan belum membedakan biaya menyusun brief gratis dari biaya memesan sampel fisik.

**Revisi** Tentukan ukuran tas dan area cetak, susun permintaan sampel, lalu hitung dampak minimum produksi pada stok serta dana. Tote Kopi Jalan · Keputusan cetak · cek-sampel.csv, index.html

**Langkah awal** Buka index.html. Pakai 17 pesanan dan minimum vendor 24 unit. Masukkan ongkir sebelum memutuskan berapa yang bisa dicetak.

**Hasil** permintaan-vendor.html berisi permintaan sampel dan spesifikasi. biaya-internal.txt menyimpan kebutuhan dana serta sisa stok.

**Pengujian** Angka pesanan diubah dari 17 ke 30. Dokumen vendor diekspor terpisah dan diperiksa agar batas biaya internal tidak muncul.

**Batas** Harga contoh fiktif. Produksi fisik, permintaan ke vendor dan pemeriksaan sampel perlu dilakukan sendiri.

## 58. Cara Bikin Subtitle YouTube Bahasa Indonesia dan Inggris

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/youtube-multibahasa) · Editor subtitle

**Temuan** Dua file VTT bisa selaras waktunya tetapi terjemahan tetap bisa menyesatkan pengguna antarmuka.

**Revisi** Siapkan judul, deskripsi, serta subtitle dalam bahasa Indonesia dan Inggris. Uji apakah penonton sempat membaca terjemahan sebelum tampilan layar berganti. Subtitle tutorial kasir · 8 detik · cek-cue.csv, id.vtt, en.vtt, index.html

**Langkah awal** Buka index.html. Mulai dari tiga baris contoh delapan detik. Ganti terjemahan pada satu baris dan cek laju bacanya.

**Hasil** id.vtt dan en.vtt memiliki batas waktu yang sama. metadata.txt berisi dua judul dan catatan kepadatan tiap cue.

**Pengujian** Dua cue baru diekspor dan terjemahan dibaca ulang. Waktu tumpang tindih ditolak sebelum unduh.

**Batas** Terjemahan ditulis atau diperiksa pengguna. Pengunggahan ke YouTube serta publikasi belum dilakukan.

## 59. Cara Menjadwalkan Draf Otomatis dengan Ollama di Windows

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/agen-kerja-malam) · Antrean lokal

**Temuan** Contoh terjadwal hanya memakai ekstraksi kalimat. Variabel model pada terminal interaktif tidak ikut masuk ke Task Scheduler.

**Revisi** Siapkan antrean, uji pemicu Windows, lalu jalankan model lokal untuk menulis draf dari catatan baru tanpa menimpa revisi editor. Dari pemicu Windows ke meja editor · jadwal.cmd, malam.mjs, tugas.json

**Langkah awal** Jalankan mode aturan tiga kali untuk memeriksa antrean, lalu gunakan ID baru saat beralih ke Ollama dan pemicu Windows.

**Hasil** File baru berlabel Draf model lokal dan satu entri log terlihat setelah waktu uji.

**Pengujian** Skrip dijalankan ulang dengan data ekspor. Berkas yang sudah ada dilewati dan log menyatakan tidak ada bahan baru.

**Batas** Uji lokal mencakup antrean dan penanganan kegagalan. Model asli dan pemicu Windows memerlukan pengaturan di perangkat pembaca.

## 60. Cara Menguji Kuota Dua Tim di Prototipe SaaS Lokal

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/repositori-menjadi-saas) · Server lokal

**Temuan** Judul lama memberi kesan sudah ada layanan berbayar dan akun permanen. Contoh menjalankan dua sesi sementara.

**Revisi** Coba konversi CSV untuk dua tim yang punya daftar hasil dan kuota masing-masing. Gunakan temuan uji untuk menilai apakah fitur tim layak ditawarkan. Konversi CSV · Pisahkan dua sesi · skenario.csv, layanan.mjs, index.html

**Langkah awal** Buka index.html untuk mencoba konversi satu berkas. Jalankan node layanan.mjs --test di folder yang sama untuk memeriksa layanan dua tim.

**Hasil** Dua kunci sesi membuka daftar hasil berbeda di http://127.0.0.1:4179. Setiap tim bisa mengunduh hingga tiga hasil konversi per sesi.

**Pengujian** Sembilan pemeriksaan HTTP lulus, termasuk kunci salah, data rusak, akses antar-tim dan batas tiga pekerjaan.

**Batas** Prototipe internal menyimpan data di memori. Belum ada transaksi, akun permanen, sertifikasi lisensi atau layanan publik.

## 61. Cara Bikin Presentasi Profesional untuk Bisnis atau Tugas Kelas dengan Codex

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/presentasi-profesional-codex) · Slide & PDF

**Temuan** Dua contoh lengkap sudah tersedia. Masih perlu uji bagaimana merevisi desain setelah latihan dan mengubah data sumber.

**Revisi** Ubah catatanmu menjadi enam slide untuk presentasi lima menit. Pilih contoh penawaran jasa video atau materi statistika, periksa angkanya, lalu ekspor PDF tanpa catatan pembicara. Satu durasi, dua tujuan presentasi · latihan-5-menit.csv, bahan.csv, bisnis.json, pelajar.json, bisnis.pdf, pelajar.pdf

**Langkah awal** Buka index.html. Pilih Bisnis atau Pelajar sebelum membuka Edit slide ini. Bandingkan angka dengan bahan.csv dan minta Codex menyusun enam slide mengikuti JSON jalur pilihan.

**Hasil** JSON bisa dimuat ulang ke editor. HTML tersimpan hanya memuat jalur pilihan. PDF berisi enam halaman tanpa catatan pembicara.

**Pengujian** Dua PDF enam halaman dibuat di Chrome. Judul tersimpan saat dibuka ulang. Impor JSON valid, penolakan data rusak dan perubahan grafik diuji untuk kedua jalur.

**Batas** Contoh memakai data latihan. CSV tidak tertaut otomatis. Hitung ulang grafik, judul dan catatan saat bahan berubah. HTML menyimpan catatan pembicara.

## 62. Cara Bikin Video AI Panjang dengan Karakter dan Visual yang Tetap Konsisten

[Perlu akses eksternal](https://www.nurailabs.xyz/pustaka/workflow/2027/video-ai-panjang-konsisten) · Storyboard

**Temuan** Panduan baru untuk mengatasi penurunan kualitas antar-generasi yang belum dibahas pada alur pendek.

**Revisi** Rangkai sepuluh klip menjadi cerita satu menit. Ikuti Rani mengantar amplop dari gang ke studio cetak sambil menjaga wajah, kostum, arah langkah dan cahaya. Kiriman Pagi · Pilih acuan untuk tiap cut · storyboard.svg, shot-list.csv, sambungan.csv, biaya.csv, prompt-video.txt, prompt-produksi.md

**Langkah awal** Uji sepuluh still tanpa suara. Pilih S01, S06 dan S10 untuk uji identitas sebelum memproses semua klip.

**Hasil** Sepuluh potongan berdurasi enam detik tersambung menjadi satu menit yang bisa diputar ulang.

**Pengujian** Rencana 1.440 frame, sembilan sambungan dan biaya per putaran diperiksa terhadap mode input yang didokumentasikan.

**Batas** Panel merupakan ilustrasi. Belum ada generasi berbayar atau uji warna dari footage model.

## 63. Cara Bikin Game Open World 3D dengan AI dari Nol

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/game-open-world-3d-dengan-ai) · Game 3D yang bisa dimainkan

**Temuan** Latihan desa pemula membatasi gerak ke lima titik. Pengembangan dunia bebas membutuhkan panduan tersendiri untuk kamera, tabrakan dan interior.

**Revisi** Rancang pulau mungil, buat karakter yang bisa bergerak bebas, lalu sambungkan kamera, tabrakan, interior dan misi. Coba langsung Pulau Lintang sebelum membangun versimu. Peta kerja Pulau Lintang · DESAIN-GAME.md, peta.csv, PROMPT-ASET.md, pulau/kendali.js, pulau/dunia.js, UJI-PERFORMA.md

**Langkah awal** Di folder hasil ekstraksi buka pulau/index.html. Gunakan WASD atau stik, seret untuk melihat, lalu tekan E atau Aksi dekat bunga.

**Hasil** Petik dua bunga, masuk ke pondok merah dan nyalakan lentera. Keluar lagi, uji rute terbalik lalu terapkan perubahan kamu di pulau/kendali.js dan pulau/dunia.js.

**Pengujian** Chrome melewati dua kebun, menyelesaikan misi dan keluar dari pondok. Uji rotasi 35 sampel memeriksa garis pandang ke dinding. Stik dan kamera diuji dalam emulasi sentuh 390 px.

**Batas** Ini satu pulau kecil yang bisa dijelajahi bebas. Starter memakai mesh buatan sendiri dan tabrakan pada bidang datar. Belum diuji di HP fisik, layanan Meshy atau hosting publik.

## 64. Cara Bikin Motion Graphics dengan Claude Code dan Remotion

[Diuji sebagian](https://www.nurailabs.xyz/pustaka/workflow/2027/motion-graphics-claude-remotion) · Hasil Remotion

**Temuan** Belum ada produksi identitas visual lengkap yang mengajarkan perubahan kode lewat Claude Code.

**Revisi** Bikin identitas bergerak untuk festival ARUS. Mulai dari satu titik, susun 42 bentuk menjadi pusaran, lalu buka nama acara dengan transisi yang mengikuti arah putaran. Dari titik ke identitas ARUS · src/index.jsx, bunyi.mjs, package.json, ARAH-GERAK.md, timeline.csv, skills/motion-graphics-claude-remotion/SKILL.md

**Langkah awal** Ekstrak proyek, buka terminal di folder package.json, jalankan npm install lalu npm run studio. Periksa komposisi Arus sebelum meminta Claude mengubahnya.

**Hasil** npm run render menghasilkan film.mp4 berdurasi 10 detik. Titik akhir, judul dan pusaran harus terbaca bersamaan.

**Pengujian** Remotion 4.0.553 merender 300 frame 1280 × 720. Video H.264 dan efek AAC diperiksa. Jarak antarhuruf dikoreksi sesudah melihat versi pertama.

**Batas** Render proyek diuji langsung. Sesi Claude Code memakai akun pengguna dan belum dijalankan di sini.

## 65. Cara Bikin Video Explainer 3D dengan Three.js

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/explainer-3d-threejs) · Render Three.js

**Temuan** Contoh exploded view belum menjelaskan hubungan antara bagian bergerak dan arah aliran dalam satu shot.

**Revisi** Bongkar kipas aksial dalam satu gerakan kamera. Perlihatkan hubungan motor, poros dan bilah, lalu uji apakah arah udara bisa dipahami tanpa narasi. Satu sumbu untuk empat komponen · kipas.mjs, studio.mjs, render.mjs, ARAH-GERAK.md, timeline.csv, skills/explainer-3d-threejs/SKILL.md

**Langkah awal** Buka terminal di folder proyek. Jalankan npm install lalu npm run studio. Buka http://127.0.0.1:4338 dan geser ke f139.

**Hasil** Jalankan npm run render untuk menghasilkan kipas.mp4. Gabungkan efek.wav menjadi aliran.mp4, 10 detik.

**Pengujian** Scene 3D dirender dari Chrome melalui Playwright pada 240 frame. Jarak kamera dan garis penunjuk diubah agar label Pelindung bebas dari model.

**Batas** Ilustrasi edukasi dengan bentuk sederhana. Panah tidak mengukur debit udara dan bukan hasil simulasi fluida.

## 66. Cara Bikin Animasi Edukasi Matematika dengan Manim

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/animasi-edukasi-manim) · Hasil Manim

**Temuan** Belum ada proyek Manim yang menghasilkan animasi matematika dari geometri yang bisa diperiksa.

**Revisi** Jelaskan asal rumus luas lingkaran dengan memindahkan 20 juring satu per satu. Warna, busur dan garis tinggi membantu penonton mengikuti perubahan bentuk. Bagaimana satu persamaan terungkap · juring.py, requirements.txt, BUKTI.md, ARAH-GERAK.md, timeline.csv, skills/animasi-edukasi-manim/SKILL.md

**Langkah awal** Siapkan lingkungan Python terpisah, instal requirements.txt lalu render kelas Juring dari juring.py. Baca BUKTI.md untuk memeriksa penjelasan.

**Hasil** Keluaran utama berupa media/videos/juring/720p30/juring.mp4, 15 detik. Gabungkan efek.wav bila memerlukan versi bersuara.

**Pengujian** Manim Community 0.22.1 di Python 3.11.9 merender 450 frame. Urutan pemetaan juring dibalik setelah uji pertama memperlihatkan banyak lintasan silang.

**Batas** Susunan berhingga merupakan pendekatan ke persegi panjang. Video mengajarkan intuisi geometri. Bukti limit ringkas tersedia di paket.

## 67. Cara Bikin Iklan Produk Cinematic di Blender

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/iklan-produk-cinematic-blender) · Render Blender

**Temuan** Belum ada iklan produk lengkap yang mengajarkan desain kemasan, pengambilan gambar, material dan finishing.

**Revisi** Buat iklan soda KALA dari model kaleng, label melengkung, embun dan dua irisan jeruk. Atur pantulan, arah kamera dan bunyi saat kaleng menyentuh meja. Blocking dan ritme pengambilan gambar KALA · kala.blend, iklan.py, STUDIO.md, ARAH-GERAK.md, timeline.csv, skills/iklan-produk-cinematic-blender/SKILL.md

**Langkah awal** Ekstrak ZIP lalu buka kala.blend di Blender 5.2. Tekan Numpad 0 dan lihat frame 29, 96 dan 193. Untuk membuat scene ulang, gunakan iklan.py di folder terpisah.

**Hasil** Setelah 216 PNG selesai, gabungkan dengan efek.wav menjadi kala.mp4. Nama dan varian produk harus terbaca pada packshot akhir.

**Pengujian** Tiga kamera dan material dibuat lewat Python Blender. EEVEE merender 216 frame 1280 × 720. Jarak huruf, arah strip light dan tekstur jeruk diperbaiki setelah uji still.

**Batas** Model dan merek fiktif. Contoh tidak mewakili formula, dimensi pabrik, simulasi cairan atau persetujuan iklan komersial.

## 68. Cara Bedah Gerak Video Referensi dan Bikin Versi Sendiri

[Alur lokal teruji sampai ekspor](https://www.nurailabs.xyz/pustaka/workflow/2027/bedah-kurva-motion-design) · Kurva dari video

**Temuan** Analisis ritme potongan belum menjawab bagaimana mengukur easing dalam satu shot dan menerapkannya pada objek berbeda.

**Revisi** Ukur ancang-ancang, kecepatan dan pantulan dari satu objek di video. Pakai kurva yang terukur untuk menggerakkan desain baru dengan warna, bentuk dan arah berbeda. Bukti waktu dari 144 frame · acuan.mp4, bedah.py, banding.py, hasil/kurva.csv, timeline.csv, skills/bedah-kurva-motion-design/SKILL.md

**Langkah awal** Instal requirements.txt di lingkungan Python. Jalankan bedah.py pada acuan.mp4 lalu banding.py untuk melihat grafik dan hasil.

**Hasil** Buka kurva.csv, kurva.png, arah-baru.mp4 dan perbandingan.mp4. Periksa ancang-ancang pada f20, titik tengah f42 serta puncak f67.

**Pengujian** Klip latihan dibuat lokal lalu 144 frame hasil encoding dibaca kembali. Data menunjukkan overshoot 7,16 persen. Kurva dipakai untuk render grafis kedua dan perbandingan.

**Batas** Mengukur pusat piksel berdasarkan warna. Benda harus terisolasi dan bergerak mendatar. Pan kamera, perubahan skala atau occlusion dapat mengacaukan hasil. Tidak mengidentifikasi preset asli.
