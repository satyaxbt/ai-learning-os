# Menyiapkan AI Creator Network

Form berbahasa Inggris ada di `/creator-network`. Kreator tidak perlu akun. Browser mengirim JSON ke `POST /api/creator-network` di domain yang sama. Hanya server yang mengakses Google Sheets.

## Menghubungkan roster privat

1. Pakai spreadsheet privat yang sudah disiapkan. Untuk salinan pengujian, pilih **File → Make a copy** di Google Sheets dan simpan di folder privat. Gunakan file pengujian yang terpisah dari data kampanye asli.
2. Di [Google Cloud Console](https://console.cloud.google.com/apis/library/sheets.googleapis.com), pilih proyek dan aktifkan **Google Sheets API**.
3. Buka [Service Accounts](https://console.cloud.google.com/iam-admin/serviceaccounts), pilih **Create service account**, dan buat akun khusus untuk form ini. Akses editor ke seluruh proyek tidak diperlukan. Di tab **Keys**, pilih **Add key → Create new key → JSON** jika kebijakan organisasi mengizinkan. Simpan file di luar repo dan folder publik.
4. Buka spreadsheet, pilih **Share**, dan biarkan **General access** pada **Restricted**. Tambahkan alamat `client_email` dari JSON sebagai **Editor** untuk file itu saja. Jangan bagikan roster kepada kreator.
5. Salin tiga variabel dari `.env.example` ke `.env.local` di root repo tanpa menimpa variabel lain. Di Vercel, gunakan **Settings → Environment Variables** untuk lingkungan yang dituju. Jangan gunakan awalan `NEXT_PUBLIC_`. Jangan kirim kunci ke chat, log, commit atau pull request.

| Variabel | Isi |
| --- | --- |
| `CREATOR_SHEET_ID` | Bagian URL spreadsheet di antara `/d/` dan `/edit`. Bukan nilai `gid` tab |
| `CREATOR_GOOGLE_CLIENT_EMAIL` | Nilai `client_email` dari JSON service account |
| `CREATOR_GOOGLE_PRIVATE_KEY` | Nilai `private_key` lengkap termasuk baris BEGIN dan END. Gunakan tanda kutip ganda di `.env.local` untuk nilai dengan `\n`. Server juga menerima baris baru asli. Di kolom nilai Vercel, masukkan kunci tanpa tanda kutip pembungkus |

6. Mulai ulang server lokal setelah mengubah variabel. Untuk preview Vercel, gunakan Sheet uji dan buat build preview baru. Aktifkan produksi hanya setelah pengujian langsung serta persetujuan pemilik situs. Cabut kunci yang tidak digunakan.

## Struktur spreadsheet

Jika membuat file baru dari nol, gunakan tiga tab dengan nama di bawah. Baris 1 harus sama persis dengan urutan di [headers.json](src/studio/creators/headers.json). Untuk membuat baris judul, tempel tiap baris di bawah mulai A1 di tab yang sesuai. Nilai dipisahkan oleh tab. Bekukan baris pertama dan aktifkan **Data → Create a filter** pada seluruh kolom data. Jangan menambah baris judul lain.

### Creators

```text
Submission ID	Display name	Submitted (UTC)	Telegram	Email	AI niches	Content languages	Audience countries	Primary platform	Primary handle	Example post	Second example	Past campaigns	Rate card or media kit	Turnaround time	Packages and add-ons	Contact consent
```

### Accounts

```text
Submission ID	Display name	Platform	Handle	Profile URL	Primary account	Followers or subscribers	Typical minimum	Typical maximum
```

### Rates

```text
Submission ID	Display name	AI niches	Audience countries	Platform	Handle	Deliverable	Rate (USD)	Quote status
```

Setiap aplikasi memiliki satu **Submission ID** pada ketiga tab. Creators menyimpan satu baris dengan tanggal ISO UTC, kontak, tautan, dan persetujuan. Accounts memuat satu baris per akun. Minimum dan maksimum adalah rentang tayangan atau impresi dari 10 unggahan organik terakhir.

Di Rates, setiap format dengan harga memiliki satu baris. Format kolom H sebagai USD. Filter **AI niches** dan **Audience countries** dengan **Text contains** karena satu kreator bisa memilih beberapa nilai. Pilih platform di **Platform** atau format di **Deliverable**, lalu filter **Rate (USD)** dengan batas anggaran. Pilihan **Quote after brief** menghasilkan satu baris untuk akun utama dengan format **To be agreed** dan harga kosong. Harga kosong tidak bernilai nol. Bila baris melewati cakupan filter, perluas cakupan tersebut.

## Pemeriksaan sebelum menerima aplikasi

- `npm ci`, `npm test`, lalu `npm run build`. Tes server memeriksa validasi, pemetaan kolom, tipe angka, serta percobaan ulang dengan pengganti API.
- Jalankan `npm run preview -- -H 127.0.0.1 -p 3225`. Di terminal lain, jalankan `npm run test:creators` dengan Chrome terpasang. Tes browser menyimulasikan kegagalan dan keberhasilan. Untuk memastikan server tanpa konfigurasi menolak penyimpanan, gunakan `CHECK_UNCONFIGURED=1` hanya jika ketiga variabel masih kosong. Pilihan itu mengirim satu permintaan uji yang valid.
- Setelah kredensial tersedia, buka [form lokal](http://127.0.0.1:3225/creator-network) dengan Sheet uji. Masukkan satu kontak, dua bahasa, dua negara, lalu **Other** dan nama negara ketiga. Pastikan pilihan keempat dinonaktifkan. Tambahkan dua akun dan satu contoh unggahan milik akun utama.
- Masukkan dua tarif, misalnya 125.50 dan 250 pada akun utama. Setujui izin kontak dan kirim. Cocokkan ID di 1 baris Creators, 2 baris Accounts dan 2 baris Rates. Uji pengurutan harga sebagai angka. Ulangi dengan **Quote after brief** untuk menguji status tanpa harga.
- Form memakai penyimpanan di memori tab browser selama halaman terbuka. Jangan memuat ulang saat mencoba lagi. Jika respons 503 muncul, periksa ketiga variabel server, izin Editor, aktivasi API, nama tab, dan urutan kolom. Respons 422 berarti data tidak lolos validasi. Isi form tidak dicatat di log aplikasi.

Server memeriksa judul dan ID sebelumnya sebelum mengirim satu [batchUpdate](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate) untuk tiga tab. Data teks dikirim sebagai string literal. Form menonaktifkan kontrol selama penyimpanan. Server menggabungkan permintaan identik dalam proses yang sama dan mendeteksi ID yang sudah tersimpan ketika respons hilang. Permintaan simultan langsung ke dua instance server berbeda tidak memiliki kunci transaksi global.
