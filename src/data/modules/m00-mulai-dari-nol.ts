import type { CourseModule } from "../types";

export const m00MulaiDariNol: CourseModule = {
  number: 1,
  slug: "mulai-dari-nol",
  title: "Mulai AI dari Nol",
  description:
    "Panduan langkah pertama untuk pemula total di 2026: pahami peta jenis AI hari ini, pakai Voice dan Deep Research, jaga privasi akun, serta kenali konten palsu dan deepfake.",
  level: "Pemula",
  icon: "brain-chip",
  track: "AI Dasar",
  outcomes: [
    "Membedakan 6 jenis alat AI modern di 2026 dan tahu kapan memakai masing-masing",
    "Menggunakan Voice/Live Multimodal dan Deep Research Mode untuk belajar dan riset harian",
    "Mengamankan privasi akun AI (opt-out training) serta memverifikasi sumber dan deteksi deepfake",
  ],
  lessons: [
    {
      code: "M1.1",
      slug: "peta-ekosistem-ai-2026",
      title: "Peta Lanskap AI 2026 untuk Pemula Total",
      summary:
        "Ikuti simulasi buka kedai kopi di bazar kampus. Coba enam jenis AI, dari menulis pengumuman sampai memantau stok gelas.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Memetakan 6 jenis alat AI yang paling sering ditemui pemula pada akhir 2026",
        "Memilih mode AI yang tepat berdasarkan bentuk masalah tanpa bingung oleh nama merek",
        "Memahami perbedaan mendasar antara chat reaktif biasa dan Always-On Cloud Agent",
      ],
      sections: [
        {
          id: "enam-kategori-ai-2026",
          heading: "Enam kategori alat AI yang perlu kamu kenal hari ini",
          paragraphs: [
            "Kalau kamu baru pertama kali belajar AI secara serius di akhir 2026, berita teknologi terasa sangat bising karena hampir setiap minggu muncul nama produk baru. Kabar baiknya, kamu tidak perlu menghafal puluhan nama merek. Hampir semua produk AI populer jatuh ke dalam enam kategori fungsi yang jelas.",
            "Dengan mengenali enam kategori ini, kamu bisa langsung mencocokkan masalah harianmu ke jenis alat yang tepat alih-alih memaksa satu jendela chat standar mengerjakan segalanya.",
          ],
          diagram: {
            id: "ai-ecosystem-map",
            caption:
              "Peta 6 kategori alat AI di akhir 2026: mulai dari chatbot harian hingga always-on cloud agent.",
          },
          bullets: [
            "Chatbot & Assistant Teks: untuk tanya-jawab cepat, merapikan tulisan, brainstorming, dan merangkum catatan (seperti ChatGPT, Claude, Gemini, Grok).",
            "Deep Research Mode: mode riset bertahap yang menelusuri puluhan halaman web, membaca laporan, lalu menyusun ringkasan terstruktur lengkap dengan tautan sumber.",
            "Voice & Live Multimodal AI: berbicara langsung dengan AI sambil mengarahkan kamera HP atau berbagi layar untuk belajar bahasa, memperbaiki masalah teknis, atau diskusi ide.",
            "Creative GenAI (Gambar, Audio, Video): membuat ilustrasi, moodboard, voiceover, transkrip, hingga klip video pendek.",
            "Coding Agent & Agentic IDE: membantu menulis, memperbaiki bug, dan mengetes software langsung di dalam editor kode atau terminal.",
            "Always-On Cloud Agent: agen dengan komputer cloud dan browser sendiri yang bisa berjalan 24/7 meski laptopmu mati · seperti OpenAI dots, Claude Duet, Meta Muse, Grok Bot, dan Tasks in Gemini.",
          ],
        },
        {
          id: "kapan-pakai-yang-mana",
          heading: "Aturan memilih kategori tanpa ikut-ikutan tren",
          paragraphs: [
            "Pemula sering melakukan dua kesalahan ekstrem: hanya memakai chatbot gratis dengan pertanyaan 5 kata, atau langsung mencoba sistem agen rumit padahal tugasnya selesai dalam 2 menit di chat biasa.",
            "Mulailah dari lapisan paling ringan yang menyelesaikan masalahmu. Butuh email rapi atau penjelasan konsep? Cukup Chatbot atau Voice Mode. Butuh perbandingan kebijakan dari 15 sumber terbaru? Aktifkan Deep Research. Baru kalau pekerjaanmu berulang setiap pagi lintas email, kalender, dan dokumen, kamu mempertimbangkan Always-On Agent.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Tanyakan satu hal sebelum memilih alat: 'Apakah saya butuh jawaban sekali jadi (Chat), riset multi-sumber (Deep Research), bantuan visual/suara langsung (Live Multimodal), atau asisten latar belakang terjadwal (Always-On Agent)?'",
          },
        },
        {
          id: "peta-pilihan-pribadi",
          heading: "Prompt pemetaan kebutuhan AI pertamamu",
          paragraphs: [
            "Salin prompt singkat ini ke chatbot pilihanmu untuk memetakan 3 aktivitas mingguanmu ke kategori AI yang paling masuk akal dan hemat waktu.",
          ],
          block: {
            title: "Peta Kebutuhan AI Pribadi (Pemula)",
            kind: "prompt",
            description:
              "Bantu dirimu memilih kategori AI yang tepat dari 3 pekerjaan nyata yang paling sering kamu lakukan.",
            variables: ["PROFESI_AKTIVITAS", "TIGA_TUGAS_RUTIN", "BATAS_PRIVASI"],
            code: `Saya pemula yang ingin memakai AI secara praktis untuk pekerjaan/aktivitas: [PROFESI_AKTIVITAS].

Tiga tugas rutin yang paling menyita waktu saya minggu ini:
[TIGA_TUGAS_RUTIN]

Batasan privasi data saya: [BATAS_PRIVASI]

Untuk setiap tugas, buat tabel sederhana berisi:
1. Kategori AI yang paling cocok (Chatbot biasa / Voice Live / Deep Research / Creative GenAI / Coding Agent / Always-On Agent / Tidak perlu AI)
2. Alasan singkat (1 kalimat)
3. Risiko utama yang harus saya awasi secara manual
4. Satu langkah uji coba 5 menit yang bisa saya lakukan hari ini`,
          },
        },
      ],
      practiceTask:
        "Tuliskan 3 aktivitas rutinmu (belajar, pekerjaan kantor, atau urusan rumah tangga), jalankan prompt Peta Kebutuhan AI Pribadi di atas, lalu pilih hanya 1 tugas dengan risiko terendah untuk diuji coba hari ini.",
      relatedGlossarySlugs: [
        "llm",
        "always-on-agent",
        "deep-research",
        "voice-realtime-ai",
      ],
      quiz: [
        {
          question:
            "Kamu perlu membandingkan skema biaya dan syarat layanan dari 12 penyedia logistik Indonesia beserta tautan sumber resminya. Kategori AI mana yang paling tepat?",
          options: [
            "Creative GenAI gambar",
            "Deep Research Mode",
            "Coding Agent di terminal",
            "Generator musik audio",
          ],
          correctIndex: 1,
          explanation:
            "Deep Research Mode dirancang khusus untuk menelusuri banyak sumber secara sistematis dan menyusun laporan perbandingan bersumber.",
        },
        {
          question:
            "Apa perbedaan paling mendasar antara Chatbot biasa dengan Always-On Cloud Agent seperti OpenAI dots, Claude Duet, atau Tasks in Gemini?",
          options: [
            "Always-On Cloud Agent hanya bisa menjawab pertanyaan dalam bahasa Inggris",
            "Always-On Cloud Agent punya lingkungan cloud/browser persisten yang bisa menjalankan tugas latar belakang terjadwal bahkan saat laptopmu mati",
            "Chatbot biasa tidak bisa membaca teks panjang",
            "Always-On Cloud Agent tidak pernah memerlukan persetujuan manusia",
          ],
          correctIndex: 1,
          explanation:
            "Chatbot reaktif berhenti saat jendela chat ditutup, sedangkan Always-On Cloud Agent berjalan di VM/lingkungan cloud untuk memantau jadwal dan pemicu secara berkala.",
        },
      ],
    },
    {
      code: "M1.2",
      slug: "voice-live-dan-deep-research",
      title: "Memakai Voice/Live Multimodal & Deep Research Mode",
      summary:
        "Dua fitur paling berdaya ungkit bagi pemula di 2026: berbicara langsung sambil berbagi kamera/layar lewat Voice Live Mode, dan menjalankan riset puluhan sumber lewat Deep Research.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Memanfaatkan Voice & Live Multimodal untuk belajar interaktif, latihan wawancara, dan troubleshooting layar",
        "Menulis framing pertanyaan yang tajam sebelum menjalankan Deep Research Mode",
        "Mengubah hasil Deep Research yang panjang menjadi catatan keputusan yang siap diverifikasi",
      ],
      sections: [
        {
          id: "voice-dan-live-multimodal",
          heading: "Voice & Live Multimodal: belajar sambil bicara dan tunjukkan layar",
          paragraphs: [
            "Mengetik prompt panjang sering terasa melelahkan ketika kamu sedang memikirkan ide atau kebingungan di depan layar aplikasi. Fitur Voice dan Live Multimodal modern memungkinkan kamu berbicara natural dua arah · bahkan memotong pembicaraan di tengah kalimat, sambil membagikan kamera ponsel atau layar komputer.",
            "Mode ini sangat kuat untuk tiga situasi pemula: latihan percakapan bahasa asing atau wawancara kerja dengan umpan balik spontan, membacakan ide kasar sambil jalan kaki lalu meminta AI merapikannya menjadi outline, serta membagikan layar spreadsheet atau error aplikasi agar AI memandu langkah klik satu per satu.",
          ],
          bullets: [
            "Sebelum mulai sesi suara, sebutkan peran dan gaya interaksi yang kamu mau ('tanya satu pertanyaan per giliran, koreksi pelafalan saya secara singkat').",
            "Jangan mengarahkan kamera ke layar berisi kata sandi, kode OTP, saldo rekening, atau dokumen identitas pribadi.",
            "Di akhir sesi suara, selalu minta 1 ringkasan tertulis poin penting agar hasil diskusinya tidak menguap.",
          ],
        },
        {
          id: "deep-research-mode",
          heading: "Deep Research Mode: kapan menyalakannya dan cara memberi arahan",
          paragraphs: [
            "Berbeda dari pencarian cepat yang cuma membuka 2–3 halaman lalu menjawab dalam 5 detik, Deep Research Mode bekerja seperti asisten peneliti selama beberapa menit: ia memecah pertanyaanmu menjadi sub-pertanyaan, menelusuri puluhan sumber, membaca dokumen panjang, lalu menyusun laporan lengkap beserta sitasi.",
            "Karena kuota Deep Research biasanya terbatas per bulan dan memakan waktu 3–10 menit, jangan buang untuk pertanyaan sederhana seperti 'berapa kurs dolar hari ini'. Pakai Deep Research saat kamu benar-benar butuh sintesis lintas banyak sumber · misalnya membandingkan regulasi terbaru, memetakan kompetitor, atau mempelajari bidang baru dari nol.",
          ],
          callout: {
            label: "Contoh Nyata",
            text: "Daripada mengetik 'jelaskan pajak UMKM Indonesia', kirim brief Deep Research: 'Bandingkan aturan pajak final UMKM Indonesia yang berlaku di 2026 berdasarkan situs resmi DJP dan peraturan terbaru. Tampilkan syarat omzet, tarif, batas waktu berlaku, dan contoh hitungan untuk omzet Rp 80 juta/bulan.'",
          },
        },
        {
          id: "template-framing-deep-research",
          heading: "Template Framing sebelum menjalankan Deep Research",
          paragraphs: [
            "Menghabiskan 60 detik mengisi brief di bawah ini sebelum menekan tombol Deep Research akan menghemat puluhan menit membaca laporan yang melebar ke mana-mana.",
          ],
          block: {
            title: "Framing Pertanyaan Deep Research Anti-Melebar",
            kind: "prompt",
            description:
              "Gunakan saat menjalankan fitur Deep Research agar laporan fokus, bersumber primer, dan menandai ketidakpastian.",
            variables: ["TOPIK_UTAMA", "WILAYAH_TAHUN", "KEPUTUSAN_TARGET", "SUMBER_PRIORITAS"],
            code: `Jalankan Deep Research untuk topik: [TOPIK_UTAMA].
Cakupan wilayah & waktu: [WILAYAH_TAHUN]
Keputusan yang ingin saya ambil dari riset ini: [KEPUTUSAN_TARGET]

Aturan riset:
1. Prioritaskan sumber primer: [SUMBER_PRIORITAS] (dokumen resmi, laporan industri, situs resmi, regulasi).
2. Sertakan tanggal publikasi dan tautan sumber pada setiap angka atau klaim kebijakan.
3. Pisahkan tegas antara fakta terkonfirmasi, perbedaan antar sumber, dan area yang datanya belum tersedia.
4. Tutup dengan tabel perbandingan ringkas dan 3 pertanyaan lanjutan yang wajib saya cek langsung.`,
          },
        },
      ],
      practiceTask:
        "Coba salah satu hari ini: jalankan sesi Voice 3 menit untuk melatih penjelasan topik yang sedang kamu pelajari, ATAU jalankan 1 kali Deep Research memakai template Framing di atas lalu buka minimal 2 tautan sumber aslinya untuk cek kecocokan angka.",
      relatedGlossarySlugs: ["deep-research", "voice-realtime-ai", "grounding"],
      quiz: [
        {
          question:
            "Kapan fitur Deep Research Mode paling layak digunakan dibanding chat pencarian cepat biasa?",
          options: [
            "Saat mencari arti satu kata atau cuaca hari ini",
            "Saat kamu butuh sintesis mendalam lintas puluhan sumber lengkap dengan tabel perbandingan dan sitasi untuk keputusan penting",
            "Saat hanya ingin memperbaiki typo pada email 3 kalimat",
            "Saat ingin mengedit foto produk",
          ],
          correctIndex: 1,
          explanation:
            "Deep Research memakan waktu beberapa menit dan kuota khusus, sehingga paling tepat dipakai untuk riset multi-sumber yang butuh kelengkapan bukti.",
        },
        {
          question:
            "Hal apa yang wajib dihindari saat memakai fitur Live Camera atau Screen Share pada Voice Multimodal AI?",
          options: [
            "Meminta AI menjelaskan grafik publik di layar",
            "Memperlihatkan layar berisi kode OTP, kata sandi, data perbankan, atau KTP",
            "Berbicara dalam Bahasa Indonesia santai",
            "Meminta ringkasan tertulis setelah sesi selesai",
          ],
          correctIndex: 1,
          explanation:
            "Frame video kamera dan tangkapan layar diproses ke server layanan AI, sehingga informasi kredensial dan identitas sensitif tidak boleh terekspos.",
        },
      ],
    },
    {
      code: "M1.3",
      slug: "memori-ai-dan-privasi-akun",
      title: "Memori AI Lintas Sesi & Privasi Akun Pemula",
      summary:
        "Aplikasi AI modern mengingat profilmu lintas chat lewat Persistent Memory dan bisa memakai percakapanmu untuk melatih model. Pahami cara mengatur memori, mematikan training opt-out, dan menjaga data sensitif.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Memahami cara kerja Persistent Memory, Custom Instructions, dan Workspace Projects lintas sesi",
        "Mengetahui pengaturan privasi akun (mematikan training data opt-out dan memakai Temporary Chat)",
        "Mengenali daftar data yang tidak boleh pernah diunggah ke layanan AI publik",
      ],
      sections: [
        {
          id: "cara-kerja-memori-lintas-sesi",
          heading: "Memori AI lintas sesi: membantu tapi wajib dikontrol",
          paragraphs: [
            "Berbeda dari masa awal ketika setiap chat baru lupa segalanya, aplikasi AI modern di 2026 memiliki Persistent Memory: sistem otomatis menyimpan fakta tentang dirimu (profesi, preferensi gaya tulisan, proyek aktif) dan membawanya ke percakapan baru. Selain itu ada fitur Projects, Workspaces, atau Gems yang menyimpan instruksi dan dokumen khusus per topik.",
            "Fitur ini sangat nyaman, tetapi punya sisi gelap kalau dibiarkan liar: proyek lama yang sudah selesai bisa terus ikut masuk ke konteks baru dan mengacaukan saran AI. Biasakan membuka menu Memory sebulan sekali untuk menghapus fakta usang atau yang terlalu personal.",
          ],
          bullets: [
            "Simpan di Memory / Custom Instructions: peran umum, preferensi bahasa, dan format jawaban favorit.",
            "Simpan di Project/Workspace terpisah: dokumen klien, konteks proyek spesifik, dan aturan gaya per pekerjaan.",
            "Pakai Temporary / Incognito Chat ketika membahas topik sekali pakai atau sensitif agar tidak tersimpan di riwayat maupun memori.",
          ],
        },
        {
          id: "matikan-training-opt-out",
          heading: "Langkah wajib 2 menit: atur privasi akun sebelum kerja nyata",
          paragraphs: [
            "Pada banyak paket gratis dan personal, penyedia AI secara default mengizinkan percakapanmu ditinjau atau dipakai untuk melatih model generasi berikutnya (model training). Sebelum kamu mulai menempelkan dokumen kantor, catatan bisnis, atau draf pribadi, masuk ke menu Settings -> Data Controls / Privacy di aplikasimu.",
            "Matikan opsi semacam 'Improve the model for everyone' atau 'Help improve AI with my chats'. Jika kamu bekerja di perusahaan atau menangani data klien, cek juga apakah organisasi memiliki paket Business/Team/Enterprise dengan kebijakan Zero Data Retention atau apakah data tersebut harus diproses secara lokal (offline) saja.",
          ],
          callout: {
            label: "Kesalahan Umum",
            text: "Menempelkan file PDF kontrak klien, slip gaji, nomor KTP/NPWP, atau kunci API (.env) ke akun AI gratis hanya karena merasa 'cuma saya yang melihat chat ini'. Data tetap terkirim ke server pihak ketiga dan bisa terekam di log akun.",
          },
        },
        {
          id: "daftar-merah-data-sensitif",
          heading: "Klasifikasi data dan checklist privasi sebelum upload",
          paragraphs: [
            "Gunakan aturan tiga zona lampu lalu lintas berikut sebelum menempelkan teks atau mengunggah file ke aplikasi AI mana pun.",
          ],
          block: {
            title: "Checklist Privasi & Redaksi Data Sebelum Upload ke AI",
            kind: "checklist",
            description:
              "Simpan sebagai aturan harian sebelum mengirim dokumen atau screenshot ke layanan AI cloud.",
            variables: ["JENIS_DOKUMEN", "PAKET_AKUN_AI"],
            code: `Dokumen yang akan diolah: [JENIS_DOKUMEN]
Akun AI yang dipakai: [PAKET_AKUN_AI] (Gratis / Plus / Team / Local Offline)

ZONA MERAH, DILARANG diunggah ke AI publik:
[ ] KTP, paspor, NPWP, data medis, rekening bank, kartu kredit
[ ] Password, kode OTP, token login, private key, file .env
[ ] Rahasia dagang atau dokumen klien berstatus NDA ketat

ZONA KUNING, WAJIB REDAKSI (samarkan dulu sebelum ditempel):
[ ] Ganti nama asli pelanggan/perusahaan menjadi [KLIEN_A], [USER_1]
[ ] Hapus nomor HP, alamat rumah, dan email asli dari sampel tabel/chat
[ ] Pastikan opsi "Model Training / Improve Model" sudah OFF di Settings

ZONA HIJAU; AMAN diolah:
[ ] Materi publik, draf edukasi, contoh anonim, dan catatan umum tanpa data pribadi`,
          },
        },
      ],
      practiceTask:
        "Buka pengaturan akun AI utamamu sekarang juga (Settings -> Data Controls / Privacy), cek status opsi Model Training dan daftar isi Memory yang tersimpan, lalu hapus minimal satu catatan memori yang sudah tidak relevan.",
      relatedGlossarySlugs: ["persistent-memory", "local-llm", "human-in-the-loop"],
      quiz: [
        {
          question:
            "Apa yang harus kamu lakukan sebelum menempelkan 20 baris chat keluhan pelanggan ke layanan AI cloud untuk dianalisis polanya?",
          options: [
            "Langsung tempel mentah agar konteksnya paling lengkap",
            "Menyamarkan atau menghapus nama asli, nomor telepon, email, dan alamat pelanggan (redaksi PII) serta memastikan training opt-out aktif",
            "Mengubah formatnya menjadi screenshot agar tidak terbaca server",
            "Mengirimkannya di jam sepi malam hari",
          ],
          correctIndex: 1,
          explanation:
            "Menyamarkan data pengenal pribadi (PII) menghilangkan risiko kebocoran privasi pelanggan tanpa mengurangi kualitas analisis pola keluhan.",
        },
        {
          question:
            "Kenapa daftar Persistent Memory di akun AI sebaiknya diperiksa dan dibersihkan secara berkala?",
          options: [
            "Agar aplikasi bisa berjalan tanpa internet",
            "Karena fakta proyek lama yang sudah usang bisa terus terbawa ke sesi baru dan membuat saran AI melenceng",
            "Karena akun akan terkunci otomatis setelah 10 chat",
            "Karena memori tidak bisa menyimpan teks Bahasa Indonesia",
          ],
          correctIndex: 1,
          explanation:
            "Memori usang bertindak seperti noise tersembunyi di setiap percakapan baru, sehingga perlu dibersihkan agar konteks tetap tajam.",
        },
      ],
    },
    {
      code: "M1.4",
      slug: "verifikasi-sumber-dan-deteksi-deepfake",
      title: "Verifikasi Informasi & Mengenali Konten Buatan AI",
      summary:
        "Di 2026, teks, gambar, kloning suara, dan video buatan AI sangat mudah dibuat untuk hoaks maupun penipuan. Pelajari kebiasaan cek silang cepat dan tanda-tanda deepfake agar tidak mudah tertipu.",
      level: "Pemula",
      readMinutes: 7,
      takeaways: [
        "Menerapkan metode cek silang 3 langkah untuk berita viral, kutipan tokoh, dan tangkapan layar",
        "Mengenali indikator visual, audio, dan konteks pada gambar, suara, dan video deepfake",
        "Membangun protokol keamanan pribadi dan keluarga menghadapi penipuan kloning suara (voice cloning scam)",
      ],
      sections: [
        {
          id: "tidak-ada-detektor-ai-sempurna",
          heading: "Kenapa kamu tidak bisa mengandalkan alat 'AI Detector' semata",
          paragraphs: [
            "Banyak orang masih percaya cukup menempelkan teks atau gambar ke situs 'AI Detector' untuk tahu apakah sesuatu asli atau buatan mesin. Di akhir 2026, kenyataannya detektor otomatis sering salah dua arah: meloloskan konten sintetis yang sudah diedit tipis, sekaligus menuduh tulisan jujur manusia (terutama non-native atau teks formal) sebagai buatan AI.",
            "Karena kualitas gambar, suara, dan video sintetis terus mendekati dunia nyata, pertahanan terbaik bukan hanya mata tajam melihat cacat piksel, melainkan kombinasi verifikasi sumber, jejak asal konten (provenance/watermark metadata), dan logika konteks.",
          ],
          bullets: [
            "Cek Sumber Asal: apakah klaim atau video tokoh ini muncul di kanal resmi, media arus utama bereputasi, atau hanya beredar dari akun anonim?",
            "Cek Waktu & Konteks (Lateral Reading): buka tab baru dan cari kata kunci kejadiannya alih-alih terpaku menonton satu video berulang kali.",
            "Cek Konsistensi Insentif: konten palsu hampir selalu memicu emosi mendesak · panik, marah, atau iming-iming hadiah/investasi instan.",
          ],
        },
        {
          id: "tanda-deepfake-dan-scam-suara",
          heading: "Mengenali deepfake visual & menghadapi penipuan kloning suara",
          paragraphs: [
            "Pada gambar dan video deepfake, perhatikan hal-hal yang sering luput saat meluncur cepat di linimasa: sinkronisasi gerakan bibir dengan jeda napas, pantulan cahaya di mata atau kacamata yang tidak selaras dengan ruangan, tepi rambut/telinga yang berkedip saat kepala menoleh, dan tulisan latar belakang yang berubah bentuk antar frame.",
            "Ancaman yang paling sering menargetkan masyarakat sehari-hari adalah penipuan kloning suara (voice cloning): pelaku mengambil 10–30 detik suara publik dari video media sosial lalu menelepon keluarga atau rekan kerja berpura-pura darurat membutuhkan transfer uang segera.",
          ],
          callout: {
            label: "Aturan Praktis",
            text: "Sepakati satu 'kata sandi verifikasi keluarga/tim' secara luring (offline), dan terapkan aturan mutlak: setiap telepon mendesak yang meminta transfer uang atau kode OTP (seberapa mirip pun suaranya) WAJIB ditutup dulu lalu ditelepon balik ke nomor kontak resmi yang tersimpan di HP-mu.",
          },
        },
        {
          id: "protokol-verifikasi-informasi",
          heading: "Checklist verifikasi sebelum percaya atau meneruskan konten",
          paragraphs: [
            "Gunakan prompt bantu di bawah ini ketika kamu menemukan artikel viral, pesan berantai WhatsApp, atau klaim angka yang mencurigakan agar AI membantu memetakan apa saja yang harus kamu cek di sumber primer.",
          ],
          block: {
            title: "Audit Pesan Berantai & Klaim Viral",
            kind: "prompt",
            description:
              "Bantu membedah klaim mencurigakan menjadi daftar cek verifikasi yang konkret (bukan meminta AI jadi hakim tunggal).",
            variables: ["TEKS_KLAIM_ATAU_PESAN"],
            code: `Bedah pesan/klaim berikut secara kritis untuk membantu saya memverifikasinya sendiri.

<klaim>
[TEKS_KLAIM_ATAU_PESAN]
</klaim>

Berikan output dalam 4 poin ringkas:
1. Fakta keras yang bisa diverifikasi (nama lembaga, tanggal, angka, lokasi, kutipan)
2. Tanda bahaya manipulasi / urgensi buatan (jika ada: desakan transfer, janji tidak realistis, sumber anonim)
3. 3 kata kunci pencarian spesifik & sumber resmi yang harus saya buka untuk mengecek kebenarannya
4. Status: jangan menyimpulkan "100% benar/palsu" tanpa bukti primer, jelaskan apa bukti penentunya.`,
          },
        },
      ],
      practiceTask:
        "Ambil satu pesan berantai atau postingan viral berisi angka/klaim besar yang kamu temui minggu ini, jalankan prompt Audit Pesan Berantai di atas, lalu buka minimal satu sumber resmi yang direkomendasikan untuk memverifikasinya sendiri.",
      relatedGlossarySlugs: ["hallucination", "grounding", "deep-research"],
      quiz: [
        {
          question:
            "Kamu menerima telepon darurat dari nomor tak dikenal dengan suara yang persis mirip anggota keluarga dan meminta transfer uang segera. Langkah paling aman adalah...",
          options: [
            "Langsung mentransfer separuh jumlahnya untuk berjaga-jaga",
            "Menutup telepon lalu menghubungi balik anggota keluarga tersebut lewat nomor resmi yang tersimpan di kontak atau memverifikasi lewat pertanyaan pribadi",
            "Meminta penelepon mengirim foto KTP lewat chat",
            "Merekam suaranya dan menaruhnya ke situs AI Detector gratis",
          ],
          correctIndex: 1,
          explanation:
            "Suara seseorang bisa dikloning hanya dari potongan audio singkat; menutup lalu menghubungi balik lewat jalur kontak resmi langsung mematahkan penipuan kloning suara.",
        },
        {
          question:
            "Mengapa teknik 'Lateral Reading' (membuka tab baru untuk mengecek sumber lain) lebih andal daripada sekadar menatap foto/video untuk mencari cacat piksel?",
          options: [
            "Karena konten buatan AI modern makin mulus secara visual, sementara verifikasi lintas sumber resmi cepat mengungkap apakah kejadiannya benar-benar ada",
            "Karena video deepfake tidak bisa diputar di browser",
            "Karena semua situs berita memakai watermark yang sama",
            "Karena Lateral Reading otomatis menghapus hoaks dari internet",
          ],
          correctIndex: 0,
          explanation:
            "Deteksi visual makin sulit seiring majunya model generatif, sedangkan memeriksa konteks dan sumber primer tetap menjadi pertahanan paling kuat.",
        },
      ],
    },
  ],
};
