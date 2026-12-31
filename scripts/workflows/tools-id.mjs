import fs from "node:fs";
const read = (path) =>
  JSON.parse(fs.readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
const base = read("research/tool-verification.json");
const tools = read("research/id-systems/tools.json");
function tool(
  name,
  version,
  capabilities,
  hardware,
  commercial,
  urls = [],
  pricing = "Gratis untuk penggunaan lokal. Siapkan penyimpanan dan perangkat yang sesuai.",
  api = "Proses lokal tanpa tagihan API.",
  out = "Hasil lokal tanpa watermark bawaan.",
) {
  const old = base.find((t) => t.name === name);
  const [url, ...sources] = urls.length ? urls : [old.url, ...old.sources];
  tools.push({
    name,
    version,
    url,
    capabilities,
    pricing,
    api,
    export: out,
    commercial,
    regions:
      "Periksa ketersediaan layanan atau unduhan di wilayah akun sebelum mulai.",
    hardware,
    sources,
    checked: "2026-12-31",
  });
}
tool(
  "Browser",
  "Chrome desktop 159 di Windows untuk uji lokal.",
  "Buka file HTML, uji input, unduh hasil dan cetak halaman.",
  "Laptop dengan browser modern. Aktifkan akselerasi grafis untuk contoh 3D.",
  "Gunakan bahan milik sendiri atau yang boleh dipakai.",
);
tool(
  "Node.js",
  "24.24.0 di lingkungan uji.",
  "Jalankan skrip JavaScript dan proses berkas di folder kerja.",
  "Komputer dengan terminal.",
  "Periksa lisensi paket yang ikut didistribusikan.",
);
tool(
  "Playwright",
  "Pustaka JavaScript 1.66.1.",
  "Uji interaksi browser dan ambil gambar halaman.",
  "Node.js dan browser yang sesuai.",
  "Periksa izin konten yang direkam.",
);
tool(
  "FFmpeg",
  "8.1.2 pada Windows di lingkungan uji.",
  "Mengodekan video, memotong klip dan menggabungkan audio.",
  "Periksa daftar codec di build lokal dan ruang untuk berkas sementara.",
  "Lisensi build serta codec bisa berbeda. Cek halaman legal sebelum mendistribusikan.",
);
tool(
  "ChatGPT",
  "Aplikasi web. Pilihan model mengikuti akun.",
  "Menyusun, mengulas, dan memperbaiki materi sesuai input yang bisa dibaca.",
  "Browser dan koneksi internet.",
  "Cek ketentuan layanan serta hak atas materi.",
  [],
  "Kuota gratis terbatas. Periksa sisa akses di akun sebelum unggah atau membuat gambar.",
  "Penagihan API terpisah dari kuota aplikasi.",
  "Buka dan cek hasil secara manual. Batas ukuran, ekspor, dan penanda asal media dapat berubah.",
);
tool(
  "Codex",
  "Aplikasi desktop atau CLI sesuai akses akun.",
  "Mengerjakan dan menguji berkas di folder proyek sesuai izin.",
  "Folder kerja lokal, perangkat yang didukung dan internet untuk model.",
  "Tinjau lisensi kode, pustaka, font dan aset sebelum distribusi.",
  [
    "https://developers.openai.com/codex/quickstart/",
    "https://developers.openai.com/codex/prompting/",
    "https://developers.openai.com/codex/pricing/",
    "https://openai.com/policies/terms-of-use/",
  ],
  "Gunakan kuota akun jika tersedia. Batas bergantung paket dan ukuran tugas.",
  "Mode API memakai tagihan API tersendiri.",
  "Periksa berkas sumber dan hasil ekspor di folder yang dipilih.",
);
tool(
  "Three.js",
  "0.188.0 untuk contoh WebGL.",
  "Menampilkan objek 3D, kamera dan kontrol di browser.",
  "Browser dengan WebGL 2 dan akselerasi grafis.",
  "Lisensi MIT. Sertakan pemberitahuan lisensi saat menyertakan pustaka.",
  [
    "https://threejs.org/",
    "https://threejs.org/docs/pages/WebGLRenderer.html",
    "https://github.com/mrdoob/three.js/blob/dev/LICENSE",
  ],
);
tool(
  "ElevenLabs",
  "Instant Voice Cloning di ElevenCreative.",
  "Membuat suara dari rekaman sendiri dan memeriksa hasil pelafalan.",
  "Mikrofon, browser dan akses internet.",
  "Gunakan suara sendiri. Periksa hak penggunaan hasil sesuai paket dan izin materi.",
  [
    "https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning",
    "https://elevenlabs.io/pricing",
  ],
  "Pembuatan klon instan perlu paket yang mendukungnya, seperti Starter. Cek harga dan kredit saat masuk.",
  "Periksa kuota API di akun ElevenLabs. Tidak ada panggilan otomatis dari contoh.",
  "Periksa format dan batas unduhan pada paket yang aktif.",
);
tool(
  "Telegram",
  "Bot API melalui HTTPS.",
  "Menerima perintah dan membalas percakapan yang diizinkan.",
  "Server atau komputer yang aktif dan internet untuk bot sungguhan.",
  "Jangan teruskan percakapan ke pihak lain tanpa izin.",
  [
    "https://core.telegram.org/bots/tutorial",
    "https://core.telegram.org/bots/api",
  ],
  "Uji lokal gratis. Biaya perangkat aktif dan jaringan terpisah.",
  "Token bot diperlukan untuk koneksi nyata. Simpan di lingkungan server.",
  "agenda.txt bisa dibaca offline. Mode --live mengirim ringkasan ke percakapan pribadi terdaftar.",
);
tool(
  "Runway",
  "Gen-4.5 di web.",
  "Mengubah gambar awal dan instruksi gerak atau deskripsi adegan menjadi klip pendek.",
  "Browser desktop, koneksi internet, akun dengan akses model.",
  "Gunakan gambar berizin. Cek ketentuan paket sebelum menyerahkan video komersial.",
  [
    "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5",
    "https://runwayml.com/pricing",
  ],
  "Dokumentasi mencantumkan Standard ke atas dan 12 kredit per detik. Periksa tarif di akun sebelum mencoba.",
  "Jalur web. Contoh lokal tidak memanggil API.",
  "Klip 2–10 detik, 720p, 24 atau 25 fps. Periksa hasil sebelum mengolah klip berikutnya.",
);
tool(
  "Kling AI",
  "Video Generation di web sesuai pilihan akun.",
  "Membuat gerak dari deskripsi atau gambar referensi untuk dipakai sebagai latar.",
  "Browser dan internet. Siapkan gambar berizin dan ruang penyimpanan video.",
  "Periksa izin gambar, penggunaan hasil dan ketentuan akun sebelum membuat materi afiliasi.",
  ["https://app.klingai.com/", "https://app.klingai.com/llms.txt"],
  "Cek Billing Rules dan kredit sebelum memulai. Tarif bergantung pilihan model.",
  "Contoh lokal tidak memakai API Kling.",
  "Unduh klip jika tersedia di akun dan cek durasi, format serta watermark sebelum impor.",
);
fs.writeFileSync(
  "research/id/tools.json",
  JSON.stringify(tools, null, 2) + "\n",
);
