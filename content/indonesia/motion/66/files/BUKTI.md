# Catatan untuk pengajar

Misalkan jari-jari lingkaran r dan jumlah juring n genap. Sudut setiap juring 2π/n. Rotasi dan translasi mempertahankan luas. Pada animasi, bentuk di tengah perpindahan dapat bertumpuk. Hitung jumlah luas tiap bagian, jangan mengukur wilayah yang tertutup pada satu frame.

## Yang tepat

Ada n/2 busur merah. Masing-masing panjangnya 2πr/n. Total panjang busur merah tepat πr. Setengah keliling yang lain sama panjang.

## Yang berubah bersama n

Gabungan lebar tali busur sisi atas adalah n r sin(π/n). Tinggi antara baris titik pusat adalah r cos(π/n). Bentuk berhingga masih memiliki tepi lengkung dan sisi miring. Hasil kali kedua ukuran itu adalah luas bagian segitiga dalam, sehingga masih ada tudung busur yang belum dihitung.

| n | Lebar tali busur dibagi r | Tinggi dibagi r |
|---:|---:|---:|
| 12 | 3.1058 | 0.9659 |
| 20 | 3.1287 | 0.9877 |
| 40 | 3.1384 | 0.9969 |

Untuk argumen limit, lingkaran berada di antara dua segi-n beraturan, yang pertama di dalam dan yang kedua menyinggung dari luar. Luasnya masing-masing n r² sin(π/n) cos(π/n) dan n r² tan(π/n). Keduanya mendekati πr² karena sin(x)/x dan tan(x)/x mendekati 1 untuk x mendekati nol dalam radian. Maka luas lingkaran juga πr².
