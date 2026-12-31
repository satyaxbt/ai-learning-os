# Kontrak fitur BagiHari

Pembaca mengatur jumlah dan durasi pekerjaan. Grafik memperlihatkan kapan pekerjaan selesai. Unduhan menyimpan hasil terakhir. Kapasitas harian tetap untuk lima hari, tanpa saldo dari minggu sebelumnya.

- Hitung T = jumlah × durasi. Kapasitas H jam per hari, batas 5 × H.
- Untuk hari dengan indeks i, ambil maksimum 0 dan minimum H dari T − i × H.
- Lebar visual = 360 × beban hari / H. Batasi sampai 360.
- Di atas batas, isi batang berubah dan output menyebut kelebihan secara eksplisit. Pengguna tetap bisa menyimpan jadwal.
- Saat mengintegrasikan komponen, pisahkan ID input dari nama penggeser lain di aplikasi. Jangan mengirim angka pekerjaan ke layanan analitik tanpa kebijakan data dan izin yang sesuai.

## Uji sebelum rilis

Ubah 5×3 menjadi 5×5 lalu 5×4 tanpa menunggu animasi. Unduh saat transisi belum selesai. Hasil terakhir harus 20 jam. Ulangi dengan navigasi panah, pembesaran 200% dan mode minim gerak. Tes H=2 menurunkan batas ke 10 jam per pekan.
