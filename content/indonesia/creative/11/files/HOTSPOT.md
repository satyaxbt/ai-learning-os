# Peta hotspot GLB

Pakai contoh ini untuk proyek Three.js modular di luar file mandiri. Nama node harus cocok dengan yang terlihat setelah impor. Pisahkan body dari komponen aktif dan letakkan semuanya dalam root model yang sama.

```js
const ids = new Map([["Lensa", 0], ["Rana", 1], ["Lampu", 2]]);
model.traverse(n => {
  if (ids.has(n.name)) n.userData.bagian = ids.get(n.name);
});
function pilihHit(hit, root, pilih) {
  let n = hit?.object;
  while (n) {
    if (Number.isInteger(n.userData.bagian)) return pilih(n.userData.bagian);
    if (n === root) break;
    n = n.parent;
  }
}
const pertama = raycaster.intersectObject(model, true)[0];
pilihHit(pertama, model, pilih);
```

Gunakan koordinat kursor terhadap getBoundingClientRect() canvas. Normalisasi X menjadi 2 × x/lebar − 1 dan balik arah Y menjadi 1 − 2 × y/tinggi. Ambil permukaan terdekat dahulu. Jangan menyaring hanya mesh aktif sebelum uji karena permukaan belakang bisa terpilih.

| Sudut | Ekspektasi | Hasil aktual |
| --- | --- | --- |
| 0 | Klik pusat lensa membuka ID 0 | |
| 90 | Sisi pegangan tidak membuka lampu tersembunyi | |
| 180 | Badan menutupi lensa | |
| 360 | Sama dengan 0 | |
