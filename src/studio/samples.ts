// Fictional classroom and shop data, shared with the editable form.
export const sales = [
  ["Amerikano", 24, 18000],
  ["Kopi susu", 35, 22000],
  ["Latte", 15, 26000],
] as const;
export const samples: Record<string, Record<string, string>> = {
  slide: {
    "mata kuliah": "Ekonomi mikro",
    durasi: "3",
    catatan:
      "Buat tiga slide tentang harga kopi. Contoh hipotetis di sebuah pasar kopi. Panen berkurang sehingga pasokan biji kopi turun. Jika permintaan tetap, harga bisa naik. Akhiri dengan pertanyaan tentang pilihan pembeli.",
  },
  excel: {
    "jenis laporan": "Penjualan kedai kopi per menu",
    periode: "5 Mei",
    "nama kolom": "Menu, Gelas terjual, Harga per gelas (Rp)",
    "contoh data": sales.map((row) => row.join(", ")).join("\n"),
  },
  video: {
    produk: "cangkir kopi biru bergambar wajah tersenyum",
    durasi: "5",
    "gerak kamera": "mendekat perlahan, dengan uap kopi naik dari cangkir",
    fokus: "gambar senyum pada cangkir",
  },
};
