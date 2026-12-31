// Isi studi kasus tiap proyek. Samakan urutan, judul, dan alt di index.html.
const daftar = [
  {
    nama: "Luma",
    tag: "Kemasan",
    img: "aset/luma.webp",
    alt: "Kemasan soda hijau limau dan ungu di atas bidang jingga",
    peran: "Identitas, ilustrasi, dan mockup 3D · 2026",
    masalah:
      "Bagaimana dua rasa soda buah tetap bisa dibedakan saat kaleng diputar di rak?",
    proses:
      "Saya menaruh nama rasa tepat di bawah logo. Pita bunga mengelilingi badan kaleng. Hijau limau dan ungu menjadi petunjuk kedua setelah teks. Saya memasang kedua label pada silinder 3D untuk memeriksa distorsi.",
    hasil:
      "Dua label vektor dan mockup kemasan. Ini studi mandiri. Tipografi kecil masih perlu diuji pada cetakan ukuran asli.",
  },
  {
    nama: "Riuh Sore",
    tag: "Festival",
    img: "aset/riuh.svg",
    alt: "Poster biru elektrik dengan gelombang merah muda",
    peran: "Art direction dan identitas acara · 2026",
    masalah:
      "Poster acara kecil harus terbaca di seberang jalan, sekaligus saat dilihat sebagai gambar mini di ponsel.",
    proses:
      "Saya menyisakan dua baris untuk nama acara. Puluhan garis mengulang gerakan satu sumber suara. Tanggal dan lokasi tetap berada di jalur yang sama, di bawah ilustrasi.",
    hasil:
      "Poster vektor dengan warna terbatas untuk acara fiktif. Komposisi masih perlu disesuaikan sebelum masuk proses sablon.",
  },
  {
    nama: "Muara",
    tag: "Editorial",
    img: "aset/muara.svg",
    alt: "Sampul buku burung pesisir di atas latar biru muda",
    peran: "Konsep sampul dan ilustrasi · 2026",
    masalah:
      "Buku saku tentang pesisir membutuhkan sampul yang tetap bisa dikenali dari kejauhan.",
    proses:
      "Saya mengulang garis permukaan air untuk menyatukan latar. Leher burung memotong garis-garis itu agar bentuk utama terbaca bahkan tanpa tulisan.",
    hasil:
      "Rancangan sampul vektor dalam mockup buku. Ini eksplorasi visual. Belum ada edisi cetak atau penelitian lapangan.",
  },
];
const q = (s) => document.querySelector(s);
const diam = matchMedia("(prefers-reduced-motion:reduce)");
let aktif = 0,
  detail = 0;
const visual = q(".showcase"),
  dialog = q("dialog");
function pilih(i) {
  aktif = (i + daftar.length) % daftar.length;
  const data = daftar[aktif],
    gambar = visual.querySelector("img");
  visual.querySelector("source").media = aktif ? "not all" : "all";
  gambar.src = data.img;
  gambar.alt = data.alt;
  visual.dataset.open = aktif;
  visual.setAttribute("aria-label", "Buka studi kasus " + data.nama);
  q("#caption").textContent =
    "0" + (aktif + 1) + " / 03   " + data.nama + " — " + data.tag;
  if (!diam.matches && gambar.animate)
    gambar.animate(
      [
        { opacity: 0.55, transform: "scale(1.05)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 400, easing: "cubic-bezier(.2,.85,.2,1)" },
    );
}
function tampil(i) {
  detail = i % daftar.length;
  const data = daftar[detail];
  q("#nomor").textContent = "0" + (detail + 1);
  q("#judul").textContent = data.nama;
  q("#gambar").src = data.img;
  q("#gambar").alt = data.alt;
  for (const k of ["peran", "masalah", "proses", "hasil"])
    q("#" + k).textContent = data[k];
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  q("#tutup").focus({ preventScroll: true });
}
q("#prev").onclick = () => pilih(aktif - 1);
q("#next").onclick = () => pilih(aktif + 1);
for (const b of document.querySelectorAll("[data-open]"))
  b.onclick = () => tampil(Number(b.dataset.open));
q("#tutup").onclick = () => dialog.close();
q("#lanjut").onclick = () => tampil(detail + 1);
let antre = false;
function gambar() {
  const p = Math.max(
    0,
    Math.min(
      1,
      scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight),
    ),
  );
  q(".progress").style.transform = "scaleX(" + p + ")";
  if (!diam.matches)
    q(".bintang").style.setProperty("--rol", 12 + p * 200 + "deg");
  antre = false;
}
function geser() {
  if (!antre) {
    antre = true;
    requestAnimationFrame(gambar);
  }
}
addEventListener("scroll", geser, { passive: true });
addEventListener("resize", geser);
gambar();
