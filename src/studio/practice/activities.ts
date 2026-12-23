// Each experiment is deterministic. Only the positions of the controls are saved.
export type Control = {
  label: string;
  items: string[];
  value: number;
  kind: "pick" | "switch" | "range" | "sequence";
  max: number;
  unit?: string;
};
export function simulate(code: string, values: number[]) {
  const controls: Control[] = [];
  function control(
    label: string,
    items: string[],
    kind: Control["kind"] = "pick",
    initial = 0,
    max = items.length - 1,
    unit = "",
  ) {
    const n = values[controls.length];
    const value = Number.isInteger(n) && n >= 0 && n <= max ? n : initial;
    controls.push({ label, items, value, kind, max, unit });
    return value;
  }
  function toggle(label: string, on = false) {
    return control(label, [], "switch", Number(on), 1);
  }
  function range(label: string, max: number, initial: number, unit: string) {
    return control(label, [], "range", initial, max, unit);
  }
  function result(
    title: string,
    goal: string,
    output: string,
    solved: boolean,
    tip: string,
  ) {
    return {
      title,
      goal,
      output,
      solved,
      tip,
      controls,
      positions: controls.map((c) => c.value),
    };
  }
  switch (code) {
    case "M1.2": {
      const job = control("Situasi", [
        "Latihan bicara",
        "Rantai lepas",
        "Bandingkan sepeda",
      ]);
      const mode = control("Mode AI", ["Riset", "Suara", "Kamera"]);
      const correct = mode === [1, 2, 0][job];
      return result(
        "Berangkat naik sepeda",
        "Coba tiga situasi di perjalanan. Pilih mode yang cocok untuk kebutuhanmu.",
        [
          [
            "Kamu mendapat artikel bahasa Inggris, tapi belum berlatih bicara.",
            "Coba jawab pertanyaan ini dengan suara keras. “How do you get to school?”",
            "Kamera bisa melihat sepeda. Untuk melatih percakapan, kamu perlu lawan bicara.",
          ],
          [
            "Ada banyak panduan. Bagian mana yang lepas di sepedamu?",
            "Kamu perlu menjelaskan bentuk rantai dengan kata-kata. Coba tunjukkan langsung.",
            "Di contoh gambar, rantai keluar dari roda gigi belakang. Tunjukkan bagian itu saja.",
          ],
          [
            "Minta perbandingan dua model, harga bertanggal, dan tautan penjual. Cek lagi di situsnya.",
            "Kamu bisa membahas kebutuhanmu. Untuk cek harga antartoko, telusuri sumbernya.",
            "Foto membantu melihat bentuk sepeda. Harga terbaru perlu dicek ke penjual.",
          ],
        ][job][mode],
        correct,
        "Pilih suara untuk berdialog, kamera untuk menunjukkan kondisi, dan riset untuk membandingkan sumber.",
      );
    }
    case "M1.3": {
      const style = toggle("Simpan gaya tulisan"),
        id = toggle("Sertakan nomor identitas", true),
        session = toggle("Pakai preferensi di chat baru");
      return result(
        "Pilah ingatan asisten",
        "Kamu ingin jawaban singkat di obrolan berikutnya. Simpan preferensinya dan sisihkan data pribadi.",
        id
          ? "Nomor identitas ikut terbawa. Hapus dari bahan sebelum dibagikan."
          : !style
            ? "Belum ada gaya yang diingat."
            : session
              ? "Chat baru langsung menjawab dalam tiga poin. Nomor identitas tetap di luar percakapan."
              : "Preferensi tersimpan. Coba buka chat baru dengan ingatan aktif.",
        !!(style && !id && session),
        "Memori, riwayat chat, dan izin pelatihan bisa punya pengaturan berbeda. Periksa masing-masing di aplikasi yang dipakai.",
      );
    }
    case "M1.4": {
      const channel = control("Periksa pesan suara minta uang", [
        "Dengar ulang",
        "Balas pengirim",
        "Telepon nomor lama",
      ]);
      const send = control("Tindakan", [
        "Belum memutuskan",
        "Teruskan",
        "Tahan pesan",
      ]);
      return result(
        "Benarkah ini suara kakak?",
        "Nomor baru mengirim rekaman yang terdengar akrab. Cari bukti di luar pesan sebelum mengambil keputusan.",
        [
          "Suaranya mirip. Rekaman yang terdengar asli belum membuktikan siapa pengirimnya.",
          "Pengirim bilang ini nomor barunya. Kamu masih bertanya ke orang yang sama.",
          "Kakak menjawab lewat nomor yang sudah kamu kenal. Ia tidak mengirim pesan tadi.",
        ][channel] +
          (send === 1 ? " Meneruskan rekaman bisa menyebarkan penipuan." : ""),
        channel === 2 && send === 2,
        "Hubungi orangnya lewat jalur yang kamu kenal. Kejanggalan suara atau skor detektor hanya petunjuk.",
      );
    }
    case "M2.1": {
      const word = control("Di langit malam tampak…", [
        "bulan",
        "lampu",
        "pesawat",
      ]);
      const next = control("Sambungan kalimat", ["Pertama", "Alternatif"]);
      const fact = toggle("Bandingkan dengan catatan pengamat");
      const text = [
        ["bulan purnama", "bulan sabit"],
        ["lampu kota", "lampu menara"],
        ["pesawat melintas", "pesawat mendarat"],
      ][word][next];
      return result(
        "Prediksi kata berikutnya",
        "Rangkai kalimat dari potongan yang masuk akal. Cocokkan dengan catatan pengamat di lapangan.",
        "“Di langit malam tampak " +
          text +
          ".” " +
          (fact
            ? "Catatan pengamat hanya menyebut bulan sabit."
            : "Kalimatnya lancar. Apakah itu yang benar-benar terlihat?"),
        !!fact && word === 0 && next === 1,
        "Model memprediksi token berikutnya dari konteks. Di sini kita memakai kata utuh agar mudah dilihat. Kalimat yang lancar tetap perlu bukti.",
      );
    }
    case "M2.2": {
      const text = range("Panjang teks", 8, 6, "blok"),
        photo = toggle("Foto lokasi · 3 blok", true),
        voice = toggle("Rekaman wawancara · 4 blok", true);
      const total = text + photo * 3 + voice * 4;
      return result(
        "Isi ruang konteks",
        "Sisakan dua dari sepuluh blok untuk jawaban. Sertakan foto dan sedikitnya tiga blok teks. Rekaman boleh menyusul.",
        total +
          " dari 10 blok terpakai. " +
          (total > 10
            ? "Bahan melebihi kapasitas."
            : total > 8
              ? "Ruang jawaban kurang."
              : !photo || text < 3
                ? "Keterangan atau foto lokasi belum cukup."
                : "Ada ruang untuk membaca bahan dan menulis jawaban."),
        total <= 8 && !!photo && text >= 3,
        "Batas konteks mencakup bahan dan jawaban. Biaya tiap jenis masukan di sini hanya ilustrasi, hitungan aslinya tergantung model.",
      );
    }
    case "M2.3": {
      const job = control("Muatan kereta", [
        "Rapikan ejaan",
        "Susun jadwal",
        "Periksa konflik",
      ]);
      const track = control("Arahkan ke jalur", ["Penalaran", "Cepat"]);
      const ok = track === (job === 0 ? 1 : 0);
      return result(
        "Pilih jalur model",
        "Kereta membawa satu pekerjaan. Coba ganti muatan dan arahkan ke jalur yang sesuai.",
        [
          [
            "Tugasnya hanya membetulkan “jadual” menjadi “jadwal”. Jalur yang lebih ringan sudah cukup.",
            "“Jadual rapat” menjadi “Jadwal rapat”. Perubahan sederhana mudah dicek.",
          ],
          [
            "Ari tersedia setelah 10.00, Beni sebelum 12.00. Rapat satu jam bisa dimulai 10.30.",
            "Usulan 09.00 berbenturan dengan jadwal Ari. Ada dua batas waktu yang perlu dicocokkan.",
          ],
          [
            "Rapat selesai pukul 11.00. Perjalanan 30 menit membuat janji 11.15 bentrok. Geser ke 11.30.",
            "Jadwal tampak berurutan, tapi waktu perjalanan belum dihitung.",
          ],
        ][job][track],
        ok,
        "Pakai model ringan untuk perubahan sederhana. Kalau banyak syarat saling terkait, coba model penalaran lalu periksa lagi. Hasil di sini hanya contoh.",
      );
    }
    case "M2.4": {
      const source = toggle("Buka laporan asli"),
        part = control("Angka di draf", ["80%", "60%", "20%"]),
        scope = control("Cakupan", ["Seluruh kampus", "Peserta survei"]);
      return result(
        "Koreksi berita kampus",
        "Draf menyebut 80% mahasiswa naik bus. Cek angka dan siapa yang benar-benar ditanya.",
        (source
          ? "Laporan kelas A mencatat 12 dari 20 responden naik bus. "
          : "Sumber belum diperiksa. ") +
          "Drafmu menyebut " +
          ["80%", "60%", "20%"][part] +
          " dari " +
          (scope ? "peserta survei." : "seluruh kampus."),
        !!source && part === 1 && scope === 1,
        "12 ÷ 20 = 60%. Sampel satu kelas belum mewakili kampus. Cek angka, kelompok, dan sumber sebelum terbit.",
      );
    }
    case "M3.1": {
      const facts = toggle("Bahan · Loket 2 tutup Jumat"),
        who = toggle("Pembaca · Penumpang"),
        limit = toggle("Format · Satu kalimat");
      return result(
        "Susun pengumuman stasiun",
        "Mulai dengan “Buat pengumuman”. Tambahkan konteks sampai penumpang tahu apa yang berubah dan kapan.",
        !facts
          ? "“Ada perubahan layanan. Silakan tunggu informasi selanjutnya.”"
          : (who ? "“Penumpang, " : "“") +
              (who ? "loket" : "Loket") +
              " 2 tutup hari Jumat." +
              (limit
                ? ""
                : " Informasi ini berkaitan dengan layanan di stasiun.") +
              "”",
        !!(facts && who && limit),
        "Pisahkan arahan dari data. Sebut tujuan, pembaca, fakta yang boleh dipakai, dan bentuk keluaran.",
      );
    }
    case "M3.2": {
      const history = control("Riwayat 12 pesan", [
        "Semua pesan",
        "Ringkas keputusan",
        "Buang semua",
      ]);
      const noise = toggle("Sertakan obrolan soal makan siang", true),
        next = toggle("Tambahkan tugas berikutnya");
      const used = [12, 3, 0][history] + noise * 4 + next * 2;
      return result(
        "Pangkas percakapan",
        "Pindah ke chat baru dengan paling banyak enam blok. Pertahankan keputusan tim dan langkah selanjutnya.",
        used +
          " blok. " +
          [
            "Riwayat masih memuat semua usul yang dibatalkan.",
            "Keputusan tetap ada. Acara hari Sabtu di aula.",
            "Tanggal dan lokasi ikut hilang.",
          ][history] +
          (next ? " Tugas berikutnya, kirim undangan." : ""),
        used <= 6 && history === 1 && !!next,
        "Ringkas keputusan, batasan, dan tugas terbuka. Baca ulang ringkasan sebelum memulai obrolan baru.",
      );
    }
    case "M3.3": {
      const tone = toggle("Aturan tetap · Gunakan sapaan kamu"),
        example = toggle("Contoh · Paketmu sudah tiba"),
        promo = toggle("Promo kemarin · Diskon 50%", true);
      return result(
        "Rapikan berkas acuan",
        "Siapkan panduan balasan toko yang bisa dipakai lagi bulan depan. Pisahkan gaya bahasa dari promo sementara.",
        (tone
          ? example
            ? "“Pesananmu sedang dikemas."
            : "“Pesanan kamu sedang dalam proses pengemasan."
          : "“Pesanan Anda sedang diproses.") +
          (promo ? " Diskon 50% hari ini!”" : "”"),
        !!(tone && example && !promo),
        "Simpan aturan yang stabil dan satu contoh yang bagus di berkas acuan. Ambil harga dan promo dari sumber terbaru.",
      );
    }
    case "M3.4": {
      const size = control("Koleksi", ["1 kontrak", "2.000 panduan"]);
      const method = control("Cara membaca", [
        "Cari potongan (RAG)",
        "Baca utuh",
      ]);
      const cite = toggle("Tampilkan kutipan asal");
      return result(
        "Temukan aturan pengembalian",
        "Bandingkan satu kontrak pendek dengan ribuan panduan. Pilih cara membaca yang efisien dan cek asal jawabannya.",
        (size
          ? method
            ? "Semua panduan tak muat sekaligus."
            : "Pencarian mengambil aturan dari panduan toko yang sesuai."
          : method
            ? "Seluruh kontrak pendek muat, termasuk pengecualian."
            : "Potongan pertama melewatkan pengecualian.") +
          (cite
            ? " Sumber contoh, pasal 4 “Batas 7 hari, kecuali barang pesanan khusus.”"
            : " Belum ada bukti."),
        method !== size && !!cite,
        "RAG mencari bagian relevan sebelum model menjawab. Untuk dokumen pendek yang muat, membaca utuh bisa lebih sederhana. Periksa kutipannya.",
      );
    }
    case "M5.1": {
      const source = control("Telusuri jejak klaim", [
        "Unggahan",
        "Berita",
        "Laporan asli",
      ]);
      const claim = control("Kesimpulan", [
        "Semua toko naik",
        "Hanya cabang A",
        "Belum ada angka",
      ]);
      return result(
        "Ikuti jejak angka 30%",
        "Ada klaim bahwa penjualan semua cabang naik 30%. Telusuri rujukan sampai menemukan data awal.",
        [
          "Unggahan menyebut “naik 30%” dan menautkan berita lokal.",
          "Berita mengutip laporan bulan Mei. Tabel per cabang ada di lampiran laporan.",
          "Tabel Mei dibanding April menunjukkan cabang A naik dari 100 ke 130 unit. Cabang B tetap 80 unit.",
        ][source],
        source === 2 && claim === 1,
        "Catat angka, periode, cakupan, dan letak tabel. Kenaikan satu cabang tidak berlaku untuk semua cabang.",
      );
    }
    case "M5.2": {
      const opener = control("Pembuka", [
        "Dengan ini kami informasikan",
        "Halo, Rani",
      ]);
      const verb = control("Ajakan", ["melakukan pengiriman", "kirim"]);
      const when = toggle("Tambahkan batas waktu");
      return result(
        "Sunting pesan ke teman tim",
        "Buat pesan singkat ke Rani. Gunakan sapaan akrab, kata kerja langsung, dan tenggat yang jelas.",
        (opener
          ? "Halo, Rani! Tolong "
          : "Dengan ini kami informasikan bahwa kamu perlu ") +
          (verb ? "kirim" : "melakukan pengiriman") +
          " revisi desain" +
          (when ? " sebelum Jumat jam 3 sore." : "."),
        !!(opener && verb && when),
        "Baca hasilnya keras-keras. Pilih kata yang biasa dipakai dengan penerima dan pastikan detail penting tetap ada.",
      );
    }
    case "M5.3": {
      const name = control("Penanggung jawab", [
        "Belum dicatat",
        "Sari",
        "Bayu",
      ]);
      const time = control("Tenggat", ["Hari ini", "Kamis"]);
      const rows = range("Baris biaya yang dijumlah", 3, 1, "baris");
      return result(
        "Dari rapat ke lembar kerja",
        "Catatan rapat berbunyi “Bayu kirim rekap Kamis. Biaya cetak 40 ribu dan kirim 10 ribu.” Baris ketiga sudah berisi subtotal.",
        ["—", "Sari", "Bayu"][name] +
          " · " +
          (time ? "Kamis" : "Hari ini") +
          (rows
            ? " · =SUM(B2:B" + (rows + 1) + ") → Rp"
            : " · Belum ada baris terpilih → Rp") +
          ["0", "40.000", "50.000", "100.000"][rows] +
          (rows === 3 ? ". Subtotal ikut terhitung dua kali." : ""),
        name === 2 && !!time && rows === 2,
        "Catat siapa melakukan apa dan kapan. Cocokkan hasil rumus dengan hitungan sederhana sebelum membagikan rekap.",
      );
    }
    case "M5.4": {
      const format = control("Format baru", [
        "Judul artikel",
        "Slide",
        "Video vertikal",
      ]);
      const evidence = toggle("Pertahankan angka asli");
      const count =
        control("Tampilkan bersama", [
          "Satu format",
          "Dua format",
          "Tiga format",
        ]) + 1;
      return result(
        "Satu temuan, tiga format",
        "Catatan lokakarya menyebut 8 dari 10 peserta selesai membuat poster. Bandingkan minimal dua format sambil menjaga fakta.",
        Array.from(
          { length: Math.max(1, count) },
          (_, i) =>
            [
              evidence
                ? "8 dari 10 peserta menyelesaikan poster"
                : "Semua peserta sukses!",
              evidence
                ? "Slide 1 · 10 peserta\nSlide 2 · 8 poster selesai"
                : "Slide 1 · Hasil luar biasa",
              evidence
                ? "Tampilkan 10 meja, lalu sorot 8 poster yang selesai."
                : "Tampilkan kelas yang ramai.",
            ][(i + format) % 3],
        ).join("\n"),
        !!evidence && count >= 2,
        "Ganti pembuka, urutan, dan media. Pertahankan angka, sumber, dan batas klaim di setiap versi.",
      );
    }

    case "M6.1": {
      const mode = control("Hasil yang diinginkan", [
        "Gambar",
        "Transkrip",
        "Video",
      ]);
      const source = control("Bahan", ["Teks", "Rekaman", "Foto"]);
      const prompt = toggle("Tentukan detail hasil");
      const match = mode === source;
      return result(
        "Studio matahari terbit",
        "Coba tiga alur dari satu cerita pantai. Mulai dari deskripsi untuk ilustrasi, rekaman untuk transkrip, atau foto untuk video.",
        match
          ? [
              prompt
                ? "Ilustrasi pantai saat fajar, perahu merah di kanan, langit jingga."
                : "Ilustrasi pantai tanpa arahan suasana.",
              prompt
                ? "Contoh transkrip bertanda waktu · 00.02 “Perahu mulai berangkat.”"
                : "Contoh transkrip · “Perahu mulai berangkat.”",
              prompt
                ? "Perahu bergerak perlahan ke kanan. Kamera tetap selama lima detik."
                : "Klip tanpa arahan gerak kamera.",
            ][mode]
          : "Pilih bahan yang sesuai dengan alur contoh ini. Satu jenis keluaran bisa dibuat lewat beberapa cara.",
        match && !!prompt,
        "Beri tahu AI bahan awal, hasil, dan detail yang perlu dijaga. Cek bentuk, kata, atau gerakan sesuai medianya.",
      );
    }
    case "M6.2": {
      const color = control("Palet mercusuar", ["Merah", "Ungu", "Kuning"]);
      const locked = toggle("Kunci palet dan bentuk menara");
      const frame = control("Waktu pengambilan", ["Pagi", "Malam"]);
      return result(
        "Buat seri poster pesisir",
        "Pilih palet, kunci gayanya, lalu buat versi malam dari poster pagi. Ubah suasana sambil mempertahankan bentuk dan warna mercusuar.",
        "Poster " +
          (frame ? "malam" : "pagi") +
          " · Menara " +
          ["merah", "ungu", "kuning"][
            (color + (frame && !locked ? 1 : 0)) % 3
          ] +
          (locked
            ? ", tiga tingkat, garis tepi biru gelap."
            : ". Proporsi dan warna bisa berubah di gambar berikutnya."),
        !!(locked && frame),
        "Kunci subjek, palet, gaya, dan acuan bentuk dalam brief. Ubah satu hal per variasi lalu bandingkan. Simulasi ini menunjukkan target visual.",
      );
    }
    case "M6.3": {
      const asset = control("Foto untuk iklan", ["Dari internet", "Karya tim"]);
      const consent = toggle("Konfirmasi izin orang di foto");
      const check = toggle("Periksa hasil di ukuran penuh");
      return result(
        "Periksa poster sebelum tayang",
        "Sebelum iklan dikirim, cek sumber foto, persetujuan orang yang terlihat, dan kesalahan kecil pada tulisan.",
        (asset
          ? "Tim punya catatan hak pakai untuk iklan."
          : "Hak pakai foto belum jelas.") +
          (consent ? " Izin model tercatat." : " Izin model belum dicek.") +
          (check ? " Salah ketik “P0ster” ditemukan dan diperbaiki." : ""),
        !!(asset && consent && check),
        "Simpan bukti izin beserta cakupannya. Jika syarat penggunaan belum jelas, tunda publikasi dan minta penjelasan pemegang hak.",
      );
    }
    case "M7.1": {
      const limit = range("Batas biaya per bulan", 5, 1, "× Rp50 ribu");
      const offline = toggle("File harus tetap di komputer", true);
      const tool = control("Alat transkripsi fiktif", [
        "Awan",
        "Meja",
        "Studio",
      ]);
      const cost = [0, 2, 5][tool],
        ok = cost <= limit && (!offline || tool !== 0);
      return result(
        "Uji alat sebelum berlangganan",
        "Kamu butuh transkrip bahasa Indonesia yang bisa diekspor ke SRT. Atur anggaran dan batas akses, lalu bandingkan hasil uji.",
        [
          "Awan · Gratis, unggah file, ekspor teks biasa.",
          "Meja · Rp100 ribu, lokal, SRT. Satu nama perlu diperbaiki.",
          "Studio · Rp250 ribu, lokal, SRT. Semua nama di sampel ini benar.",
        ][tool] +
          (cost > limit
            ? " Melebihi anggaran."
            : offline && tool === 0
              ? " File keluar dari komputer."
              : ""),
        ok && tool !== 0,
        "Bandingkan hasil dari sampel yang sama. Pertimbangkan biaya, waktu koreksi, akses data, dan format ekspor.",
      );
    }
    case "M7.2": {
      const a = control(
        "Pilih urutan kerja",
        ["Cek angka", "Tulis draf", "Ambil data"],
        "sequence",
        0,
        15,
      );
      const week = control("Bahan laporan", ["Pekan 1", "Pekan 2"]);
      const names = ["Cek angka", "Tulis draf", "Ambil data"];
      const order = sequence(a);
      return result(
        "Rakit alur laporan",
        "Susun tiga tahap untuk laporan mingguan. Pastikan angka diperiksa sebelum draf ditulis. Lalu coba dengan data pekan kedua.",
        (order.map((n) => names[n]).join(" → ") || "Pilih tahap pertama.") +
          (a === 13
            ? week
              ? "\nPekan 2 · 15 masuk, 12 selesai, 3 tersisa."
              : "\nPekan 1 · 12 masuk, 8 selesai, 4 tersisa."
            : order.length === 3
              ? "\nUrutannya belum tepat. Coba susun ulang."
              : ""),
        a === 13 && !!week,
        "Tetapkan masukan, langkah pemeriksaan, dan bentuk keluaran. Alur yang sama bisa dipakai lagi saat datanya berubah.",
      );
    }
    case "M7.3": {
      const event = control("Formulir baru", [
        "Lengkap",
        "Email kosong",
        "Duplikat",
      ]);
      const gate = toggle("Saring data sebelum memanggil AI");
      const fallback = toggle("Arahkan data bermasalah ke antrean");
      return result(
        "Hubungkan jalur formulir",
        "Buat alur yang memproses formulir lengkap, menahan data bermasalah, dan menghindari panggilan AI yang sia-sia.",
        !gate
          ? "Semua formulir langsung masuk ke AI, termasuk yang kosong."
          : !event
            ? "Data valid → AI menyiapkan draf. Coba satu data bermasalah."
            : fallback
              ? "Data ditahan untuk ditinjau. Tidak ada panggilan AI."
              : "Data gagal validasi dan belum punya tujuan.",
        !!(event && gate && fallback),
        "Gunakan aturan sederhana untuk cek isian wajib dan duplikat. Pakai AI saat perlu mengolah bahasa. Siapkan jalur cadangan.",
      );
    }
    case "M7.4": {
      const issue = control("Uji gangguan", [
        "Koneksi putus",
        "Data salah",
        "Sudah terkirim",
      ]);
      const action = control("Respons sistem", [
        "Coba ulang terbatas",
        "Tahan dan koreksi",
        "Cek riwayat kirim",
      ]);
      const review = toggle("Minta persetujuan sebelum mengirim");
      return result(
        "Jaga ruang kendali",
        "Simulasikan kegagalan saat mengirim laporan ke klien. Pilih cara pemulihan yang sesuai dan pertahankan kendali manusia.",
        (issue === action
          ? [
              "Koneksi pulih. Draf kembali ke antrean.",
              "Draf ditahan sampai angka dikoreksi.",
              "ID laporan sudah tercatat. Pengiriman kedua dibatalkan.",
            ][issue]
          : [
              "Coba ulang hanya untuk masalah sementara. Data bisa salah atau pesan bisa terkirim dua kali.",
              "Periksa apakah gangguannya berasal dari isi laporan.",
              "Riwayat kirim mendeteksi duplikat. Cari penyebab gangguan ini.",
            ][action]) +
          (review
            ? " Persetujuan manual aktif."
            : " Pengiriman otomatis masih aktif."),
        issue === action && !!review,
        "Catat penyebab, batasi pengulangan, dan cek identitas transaksi. Minta manusia meninjau keputusan yang berakibat ke orang lain.",
      );
    }
    default:
      throw new Error("Missing practice: " + code);
  }
}
// Indices 1–3 are single stages, 4–9 pairs and 10–15 complete permutations.
const orders = [
  [],
  [0],
  [1],
  [2],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 2],
  [2, 0],
  [2, 1],
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [2, 0, 1],
  [1, 2, 0],
  [2, 1, 0],
];
export const sequence = (index: number) => orders[index];
export const appendStage = (index: number, step: number) =>
  orders.findIndex((o) => o.join() === [...sequence(index), step].join());
