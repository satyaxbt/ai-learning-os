# Pulau Lintang

## Janji pemain

Kamu penjaga lampu di pulau kecil. Dua bunga bintang perlu dibawa ke pondok. Ambil lewat kiri atau kanan, masuk dengan berjalan kaki, lalu nyalakan lentera dan tetap bebas menjelajah.

Satu unit = satu meter. Utara adalah −Z. Pintu berada di sisi selatan. Rumput dibatasi pasir dan air, dengan radius berjalan maksimum 16,3 m setelah memperhitungkan tubuh. Perahu dan bukit adalah latar, bukan lokasi yang dapat dicapai.

## Dari mana mulai

1. Buka pulau/index.html di browser WebGL 2. Semua skrip lokal. index.html di akar adalah salinan untuk pratinjau. Perubahan di pulau/ hanya muncul di versi pulau/.
2. Tekan M untuk peta. Bergerak dengan WASD, panah atau stik kiri. Gunakan Shift untuk lari. Geser layar atau tahan Q dan R bergantian untuk kamera. Tombol E mengambil bunga atau menyalakan lentera.
3. Edit salinan pulau/. Mulai dengan menggeser bunga di perulangan dua kebun. Ubah juga jalur di dekatnya dan periksa ulang peta. Berkas peta.csv adalah catatan perencanaan yang perlu disinkronkan saat layout diubah.
4. Uji tujuan dua arah. Pemain yang tiba di pondok sebelum lengkap hanya mendapat petunjuk. Ulang tersedia dari menu bantuan atau peta. Tidak ada penyimpanan permanen.

## Arsitektur

- kendali.js menyimpan gerak, kumpulan tombol, stik, daftar penghalang dan pemeriksaan boleh. Langkah simulasi 1/60 detik dengan gerak relatif terhadap yaw kamera.
- dunia.js membangun adegan, mengumpulkan mesh statis ke batch, menghitung jarak interaksi dan mengatur kamera. Pisahkan render dari simulasi. Fungsi ikuti mengambil posisi pemain dan menghaluskan posisi kamera. cruza memeriksa ruas pandang melawan volume dinding.
- gaya.css menjaga HUD dan area sentuh. Uji inset ponsel, orientasi, ukuran teks dan posisi tangan.
- three.min.js berisi subset Three.js 0.188.0. Pertahankan THREE-LICENSE.txt. Loader glTF, React dan Rapier tidak ada dalam bundle ini.

## Cara membuat proyek produksi di luar latihan

Pilih satu jalur. Untuk rilis versi yang disertakan, unggah isi pulau/ sebagai aset statis. Untuk world yang membutuhkan GLB dan WebAssembly, buat salinan proyek ES module terpisah, gunakan satu versi three, dan jalankan bundler lokal melalui HTTP. Pisahkan input, physics, world, camera, quest dan UI. Pastikan mesh lama dan baru tidak aktif bersamaan.

Jika memakai React Three Fiber, pasangkan major version dengan React. Gunakan useFrame untuk transformasi per frame. Perbarui state UI hanya saat ada perubahan misi. Untuk Rapier, inisialisasi modul secara async, buat karakter kinematik dan collider kapsul. Hitung langkah vertikal termasuk gravitasi. Gunakan computeColliderMovement, baca computedMovement, panggil setNextKinematicTranslation lalu world.step. Periksa computedGrounded sebelum menerima lompatan. Nonaktifkan fungsi boleh pada jalur ini agar karakter tidak mendapat dua koreksi.
