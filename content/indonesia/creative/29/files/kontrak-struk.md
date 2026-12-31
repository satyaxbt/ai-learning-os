# Kontrak data empat pemesan

Gunakan 0 Ayu, 1 Bima, 2 Cici dan 3 Danu. Pada contoh, nasi milik 0, soto milik 1, mie milik 2, bakso milik 3. Tahu dibagi rata. Nama pelanggan asli, nomor kartu dan kode transaksi tidak diperlukan.

Contoh uji kedua tanpa pajak atau biaya layanan.

```json
{"menu":[["Nasi",10000,[0,1]],["Es",2001,[0,1,2,3]]],"pajak":0,"layanan":0,"total":12001}
```

Tagihan yang diharapkan 5501, 5500, 500 dan 500. Ganti total menjadi 12000 sebagai uji negatif. Kembalikan 12001 lalu ganti ID nasi menjadi 2 dan 3. Total tetap cocok tetapi pembagian kini salah menurut catatan pemesan. Karena itu bandingkan daftar orang sebelum membagikan TXT.

Harga adalah total satu baris sesudah kuantitas diperhitungkan. Tidak ada dukungan diskon global, mata uang pecahan atau pembagian porsi berbeda. Jangan mengasumsikan nominal biaya bila struk tidak jelas.
