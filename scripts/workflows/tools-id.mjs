import fs from "node:fs";
const read = (path) =>
  JSON.parse(fs.readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
const base = read("research/tool-verification.json");
const tools = ["systems", "motion", "motion-design", "creative"].flatMap(
  (group) => read("research/id-" + group + "/tools.json"),
);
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
  "ElevenCreative · Voice Cloning, Text to Speech dan Sound Effects.",
  "Menguji suara sendiri, menghasilkan dialog Indonesia dan membuat efek terpisah dari deskripsi. Music API mendukung rencana komposisi untuk materi orisinal.",
  "Mikrofon, browser dan akses internet.",
  "Gunakan suara sendiri. Periksa hak penggunaan hasil sesuai paket dan izin materi.",
  [
    "https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning",
    "https://elevenlabs.io/pricing",
    "https://elevenlabs.io/docs/overview/capabilities/text-to-speech",
    "https://elevenlabs.io/docs/eleven-creative/playground/sound-effects",
    "https://elevenlabs.io/docs/eleven-api/guides/how-to/music/composition-plans",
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
  "Gen-4 Image References, Gen-4.5 dan Edit Studio.",
  "Membuat still dari beberapa acuan, menganimasikan satu gambar awal atau menyunting klip lewat Edit Studio.",
  "Browser desktop, koneksi internet, akun dengan akses model.",
  "Gunakan gambar berizin. Cek ketentuan paket sebelum menyerahkan video komersial.",
  [
    "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5",
    "https://runwayml.com/pricing",
    "https://help.runwayml.com/hc/en-us/articles/40042718905875-Creating-with-Gen-4-Image-References",
    "https://help.runwayml.com/hc/en-us/articles/51683104370451-Creating-with-Edit-Studio",
  ],
  "Untuk Gen-4.5, dokumentasi mencantumkan Standard ke atas dan 12 kredit per detik. Periksa tarif di akun sebelum mencoba.",
  "Jalur web. Contoh lokal tidak memanggil API.",
  "Gen-4.5 menghasilkan klip 2–10 detik, 720p, 24 atau 25 fps. Periksa hasil sebelum mengolah klip berikutnya.",
);
tool(
  "Kling AI",
  "Kling 4.0 melalui Higgsfield atau versi yang tersedia di akun langsung.",
  "Membuat gerak dari deskripsi atau gambar referensi untuk mengarahkan satu shot. Mode dan tarif bergantung pada platform.",
  "Browser dan internet. Siapkan gambar berizin dan ruang penyimpanan video.",
  "Periksa izin gambar, penggunaan hasil dan ketentuan akun sebelum membuat materi afiliasi.",
  [
    "https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-kling",
    "https://higgsfield.ai/pricing",
    "https://app.klingai.com/",
  ],
  "Cek Billing Rules dan kredit sebelum memulai. Tarif bergantung pilihan model.",
  "Contoh lokal tidak memakai API Kling.",
  "Unduh klip jika tersedia di akun dan cek durasi, format serta watermark sebelum impor.",
);
fs.writeFileSync(
  "research/id/tools.json",
  JSON.stringify(tools, null, 2) + "\n",
);
