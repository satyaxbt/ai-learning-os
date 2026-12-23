---
slug: "satu-naskah-tiga-gaya-animasi-reels"
judul: "Satu naskah, tiga gaya animasi Reels pakai AI"
deskripsi: "Gue pernah nyuruh AI bikin animasi tentang cara roket terbang berkali-kali. Ceritanya sengaja gue samain. Yang gue ganti cuma gaya visualnya."
kategori: "Tutorial"
penulis: "Satya"
status: "published"
tanggal: "2026-12-23"
sumber: ["https://x.com/satyaXBT/status/2131720133613936920","https://x.com/satyaXBT/status/2109989109150429244"]
---
Kalau lu pernah buka folder referensi video terus ujung-ujungnya malah bingung mau bikin yang mana, coba kasih semua referensi itu tugas yang sama.

Misalnya jelasin kenapa roket bisa terbang.

Di [repo reel-skills gue](https://github.com/satyaxbt/reel-skills), gue pake cerita roket buat ngebandingin banyak gaya animasi. Ada contoh frame, arahan visual, dan contoh kode yang bisa lu pelajarin. Yang paling enak dari eksperimen ini, lu bisa loncat ke detik yang sama di beberapa versi dan langsung lihat apa yang berubah.

Sekarang kita bikin versi latihan yang lebih kecil. Cukup tiga gaya, satu cerita, dan 12 detik.

## Tulis dulu apa yang harus keliatan

Misal naskah lu begini.

“Bayangin lu lagi duduk di kursi beroda. Lu lempar bola berat ke depan, kursi lu bergerak mundur. Roket juga gitu. Gasnya meluncur ke bawah, roketnya terdorong ke atas.”

Kalau mau pake contoh ini, baca dulu pake tempo lu sendiri. Dua belas detik di bawah ini target kasar. Kalau narasinya kepanjangan, pendekin kalimatnya atau tambah durasi.

Gue pengen penonton nangkep hubungan arah geraknya. Jadi ada satu momen yang wajib kebaca, yaitu pas bola dan kursi bergerak berlawanan arah.

## Coba berhenti di detik kelima

| Waktu | Gaya piksel | Gaya diagram | Gaya potongan kertas |
| --- | --- | --- | --- |
| 0–3 detik | Karakter duduk bawa bola | Dua bentuk berlabel kursi dan bola | Foto kursi dan bola di atas kertas |
| 3–6 detik | Bola meluncur ke kanan, kursi geser ke kiri | Dua panah muncul dari titik awal | Dua potongan bergeser di atas garis pensil |
| 6–9 detik | Ganti ke roket di landasan | Putar sumbu ilustrasi jadi vertikal | Ganti kursi dengan potongan roket |
| 9–12 detik | Gas ke bawah, roket naik | Panah gas turun, panah roket naik | Potongan gas dan roket saling menjauh |

Di detik kelima, coba tutup teksnya. Lu masih bisa nebak kursinya bergerak ke mana?

Kalau di versi piksel si karakter malah sibuk kedip, rambutnya goyang, kameranya zoom, terus kursinya diem, ya lucu sih. Cuma orang jadi nontonin rambutnya doang. Wkwk.

## Bikin potongan pendek dulu

Kalau lu pake coding agent, ini contoh brief buat nyoba bagian yang paling menentukan sebelum ngerjain satu video penuh.

```prompt
Lu motion designer yang bekerja dengan HTML, CSS, dan JavaScript. Buat prototipe animasi vertikal 9:16 berdurasi tiga detik yang bisa gue buka di browser. Pakai bentuk sederhana yang digambar dengan kode dan tanpa audio.

Bikin adegan seseorang duduk di kursi beroda sambil memegang bola. Tahan posisi awal sebentar. Saat bola dilempar ke kanan, kursi bergerak ke kiri. Kamera diam dan lantai punya tanda posisi awal supaya perpindahan jelas.

Buat tiga pilihan gaya dalam satu halaman, yaitu pixel art, diagram edukasi, dan potongan kertas. Pertahankan posisi objek, arah, serta waktu gerak yang sama. Saat gue ganti gaya, pertahankan posisi waktu.

Sediakan tombol putar, jeda, ulang, dan penggeser waktu di luar bidang video. Hormati preferensi pengurangan gerak. Pastikan gue bisa melihat kedua objek di layar HP sampai fase akhir. Jelaskan cara membuka dan menguji hasilnya.
```

## Baru lanjut ke versi final

Gue bakal pilih gaya yang bikin adegan paling gampang dimengerti. Abis itu baru lanjut ke roket, rapihin sambungan geraknya, dan cek hasil ekspornya di HP.

Kalau belom tau mau pilih gaya yang mana, kasih lihat tiga versi tadi ke temen lu. Jangan tanya “mana yang paling keren?” Tanya “tadi kenapa kursinya mundur?”

Dari jawabannya biasanya ketahuan bagian mana yang perlu dianimasi ulang.
