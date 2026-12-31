/* Pulau Lintang — arah utara = -Z. Tidak ada sumber jaringan.
   Kendali, tabrakan dan gerak berada di kendali.js. */
const T = THREE,
  kanvas = $("#dunia");
if (!kanvas.getContext("webgl2", { alpha: true, antialias: true })) {
  $("#info").textContent =
    "WebGL 2 belum tersedia. Aktifkan akselerasi grafis atau coba perangkat lain.";
  throw Error("WebGL 2 diperlukan");
}
const renderer = new T.WebGLRenderer({
  canvas: kanvas,
  antialias: true,
  alpha: true,
  powerPreference: "low-power",
});
const scene = new T.Scene(),
  kamera = new T.PerspectiveCamera(47, 1, 0.08, 110);
scene.fog = new T.Fog(0xa3ebea, 17, 53);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const langit = new T.HemisphereLight(0xfff6e4, 0xd1d6ff, 1.68),
  sun = new T.DirectionalLight(0xffe7bd, 2.17);
sun.position.set(-10, 20, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, {
  left: -19,
  right: 19,
  top: 19,
  bottom: -19,
  near: 0.5,
  far: 62,
});
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.028;
scene.add(sun, langit);
function ukuran() {
  kamera.aspect = Math.max(0.4, innerWidth / Math.max(1, innerHeight));
  kamera.fov = innerWidth < 560 ? 61 : 52;
  kamera.updateProjectionMatrix();
  renderer.setPixelRatio(
    Math.min(
      1.4,
      devicePixelRatio,
      Math.sqrt(1150000 / (innerHeight * innerWidth)),
    ),
  );
  renderer.setSize(innerWidth, innerHeight, false);
}
addEventListener("resize", ukuran);
ukuran();
const PI = Math.PI,
  tau = PI * 2,
  { sin, cos } = Math;
let seed = 147;
function acak() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
function grup(x = 0, y = 0, z = 0, induk = scene) {
  const g = new T.Group();
  induk.add(g);
  g.position.set(x, y, z);
  return g;
}
const bentuk = {
  balok: new T.BoxGeometry(),
  bulat: new T.SphereGeometry(0.5, 12, 8),
  daun: new T.IcosahedronGeometry(0.5, 1),
  batu: new T.IcosahedronGeometry(0.5, 0),
  tabung: new T.CylinderGeometry(0.5, 0.5, 1, 12),
  piring: new T.CylinderGeometry(0.5, 0.5, 1, 72),
  lancip: new T.ConeGeometry(0.5, 1, 9),
  pot: new T.CylinderGeometry(0.5, 0.32, 1, 12),
  genteng: new T.CylinderGeometry(0.5, 0.5, 1, 6),
  lingkar: new T.TorusGeometry(0.38, 0.12, 6, 20),
};
const peraga = new T.Object3D(),
  batches = new Map(),
  bahan = new Map(),
  obyek = new Map();
function part(
  jenis,
  x,
  y,
  z,
  w,
  h,
  d,
  warna,
  rx = 0,
  ry = 0,
  rz = 0,
  p = null,
  lapis = "tetap",
) {
  if (p) {
    if (!bahan.has(warna))
      bahan.set(
        warna,
        new T.MeshStandardMaterial({ color: warna, roughness: 0.85 }),
      );
    const mesh = new T.Mesh(bentuk[jenis], bahan.get(warna));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = mesh.receiveShadow = true;
    p.add(mesh);
    return mesh;
  }
  const key = jenis + ":" + lapis;
  if (!batches.has(key)) batches.set(key, []);
  peraga.position.set(x, y, z);
  peraga.scale.set(w, h, d);
  peraga.rotation.set(rx, ry, rz);
  peraga.updateMatrix();
  batches.get(key).push([peraga.matrix.clone(), new T.Color(warna)]);
}
const box = (...a) => part("balok", ...a),
  bola = (...a) => part("bulat", ...a),
  sil = (...a) => part("tabung", ...a),
  daun = (...a) => part("daun", ...a);
const ornamen = (j, x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0) =>
  part(j, x, y, z, w, h, d, c, rx, ry, rz, null, "hias");
function kumpulkan() {
  for (const [key, list] of batches) {
    const [jenis, lapis] = key.split(":");
    const m = new T.InstancedMesh(
      bentuk[jenis],
      new T.MeshStandardMaterial({
        roughness: 0.88,
        flatShading: ["batu", "daun", "lancip"].includes(jenis),
      }),
      list.length,
    );
    m.castShadow = lapis !== "hias";
    m.receiveShadow = true;
    list.forEach(([mat, c], i) => {
      m.setMatrixAt(i, mat);
      m.setColorAt(i, c);
    });
    if (!obyek.has(lapis)) obyek.set(lapis, grup());
    obyek.get(lapis).add(m);
  }
  batches.clear();
}
const kayu = 0x9c5132,
  coklat = 0x65302a,
  papan = 0xd97b44,
  kapur = 0xffe9b0,
  krem = 0xfff5db,
  merah = 0xe94b31,
  biru = 0x267078,
  kuning = 0xffb12b,
  hijau = 0x268855;
// Tanah, garis air, cakrawala dan perahu
ornamen("piring", 0, -1.11, 0, 145, 0.3, 145, 0x37bfd0);
ornamen("piring", 0, -0.81, 0, 36.4, 0.36, 36.4, 0x9dede0);
ornamen("piring", 0, -0.5, 0, 35.5, 0.48, 35.5, 0xf4cc81);
ornamen("piring", 0, -0.28, 0, 33.25, 0.56, 33.25, 0x99c94d);
for (let i = 0; i < 24; i++) {
  const a = i * 2.4,
    r = 31 + acak() * 18,
    x = sin(a) * r,
    z = cos(a) * r;
  daun(
    x,
    -1,
    z,
    16,
    7 + acak() * 15,
    13,
    [0x50a88b, 0x4aa189, 0x529ca1][i % 3],
  );
  if (i % 2 === 0)
    for (let k = 0; k < 4; k++)
      ornamen(
        "bulat",
        x + 2 * k,
        8 + 3 * sin(a) + sin(k),
        z,
        7,
        2 + acak() * 3,
        5,
        0xffffff,
      );
}
for (let i = 0; i < 95; i++) {
  const a = tau * acak(),
    r = 19 + acak() * 17;
  ornamen(
    "balok",
    r * sin(a),
    -0.936,
    r * cos(a),
    0.45 + acak() * 2,
    0.018,
    0.13,
    0xbefff4,
    0,
    a,
  );
}
for (let i = 0; i < 28; i++) {
  const a = i * 2.4;
  ornamen(
    "batu",
    16.95 * sin(a),
    -0.25,
    16.95 * cos(a),
    1.2,
    0.65,
    1.2,
    [0xeed499, 0x8ab6ad, 0xc3ae82][i % 3],
  );
}
const navio = grup(-18.6, -0.68, -6);
part("pot", 0, 0, 0, 1.9, 0.72, 4, kayu, 0, 0, 0, navio);
sil(0, 1.7, 0, 0.11, 3.5, 0.11, coklat, 0, 0, 0, navio);
part("lancip", 0, 1.92, 0.48, 0.18, 2.9, 1.7, krem, 0, 0, 0, navio);
// Jalan tanah dan batu pijak
ornamen("piring", 0, 0.009, 3.4, 5.1, 0.022, 5.1, 0xf3d18a);
for (let j = 0; j < 39; j++) {
  const z = -2.1 + j * 0.45,
    x = z > 7 ? sin((z - 7) * 0.46) * 1.7 : 0;
  ornamen("tabung", x, 0.016, z, 2.75 + 0.16 * sin(j), 0.014, 1.38, 0xf3d18a);
  if (j % 2 === 1)
    ornamen(
      "batu",
      x + (acak() - 0.5) * 1.4,
      0.026,
      z,
      0.7,
      0.03,
      0.29,
      0xe2b975,
      0,
      acak(),
    );
}
for (let j = -22; j <= 22; j++) {
  const x = j * 0.475,
    z = 3 - 0.21 * Math.abs(x) + 0.28 * Math.sin(x * 0.85);
  ornamen("tabung", x, 0.01, z, 1.74, 0.013, 2, 0xf3d18a);
  if (j % 3 === 0)
    ornamen("batu", x, 0.025, z + 0.23, 0.44, 0.025, 0.3, 0xffe7ac);
}
function pagar(x, z, p, panjang) {
  const dx = cos(p),
    dz = -sin(p);
  for (let j = 0; j <= panjang; j++) {
    const a = x + dx * j,
      b = z + dz * j;
    box(a, 0.44, b, 0.16, 0.89, 0.16, papan, 0, p);
    part("lancip", a, 0.97, b, 0.25, 0.22, 0.25, kapur);
  }
  for (const h of [0.31, 0.7])
    box(
      x + (dx * panjang) / 2,
      h,
      z + (dz * panjang) / 2,
      panjang,
      0.13,
      0.12,
      kayu,
      0,
      p,
    );
  solid(
    x + (dx * panjang) / 2,
    z + (dz * panjang) / 2,
    Math.abs(dx * panjang) + 0.16,
    Math.abs(dz * panjang) + 0.16,
    "pagar",
  );
}
pagar(-7, -1.1, 0, 3);
pagar(4, -1.1, 0, 3);
pagar(-4.4, 5.7, 0, 2);
pagar(2.4, 5.7, 0, 2);
// Rumah. Jendela dan pintu terlihat dari jalur utama, atap dilepas saat kamera mendekat.
function atap(j, x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0) {
  part(j, x, y, z, w, h, d, c, rx, ry, rz, null, "atap");
}
function dinding(x, z, w, d, lapis) {
  solid(x, z, w, d, "pondok");
  part("balok", x, 1.3, z, w, 2.6, d, kapur, 0, 0, 0, null, lapis);
  part("balok", x, 0.13, z, w + 0.04, 0.25, d + 0.04, kayu);
}
dinding(0, -7.9, 6.1, 0.23, "belakang");
for (const s of [-1, 1]) {
  dinding(s * 3, -5.42, 0.22, 5, "sisi" + s);
  dinding(1.98 * s, -2.95, 2.12, 0.22, "atap");
  for (const x of [s * 0.93, s * 2.89])
    atap("balok", x, 1.31, -2.82, 0.19, 2.7, 0.17, coklat);
  atap("balok", s * 1.93, 1.53, -2.81, 1.25, 1.22, 0.12, kayu);
  atap("balok", s * 1.93, 1.53, -2.72, 1, 1, 0.09, 0xffb83b);
  atap("balok", s * 1.93, 1.53, -2.63, 0.083, 1.04, 0.06, kayu);
  atap("balok", s * 1.93, 1.53, -2.62, 1.09, 0.078, 0.06, kayu);
  atap("balok", s * 1.93, 0.88, -2.61, 1.43, 0.13, 0.31, biru);
  for (let j = 0; j < 12; j++) {
    const x = -3.3 + j * 0.6;
    atap(
      "genteng",
      x,
      3.31,
      -5.42 + s * 1.55,
      0.71,
      3.82,
      0.45,
      j % 3 ? [0xe84d2f, 0xe55231][j % 2] : 0xf66e36,
      PI / 2 + s * 0.5,
    );
  }
  atap("balok", 0, 3.22, -5.42 + s * 1.52, 7.18, 0.22, 3.71, coklat, s * 0.5);
}
atap("genteng", 0, 4.2, -5.42, 0.46, 7.33, 0.46, 0xb93724, 0, 0, PI / 2);
atap("balok", 0, 2.39, -2.94, 2.01, 0.41, 0.24, kayu);
atap("balok", 1.98, 4.02, -6.11, 0.57, 1.55, 0.64, coklat);
atap("balok", 1.98, 4.82, -6.11, 0.76, 0.18, 0.81, kayu);
for (let i = 0; i < 18; i++)
  ornamen(
    "balok",
    -2.805 + i * 0.33,
    0.038,
    -5.38,
    0.32,
    0.075,
    4.92,
    i % 2 ? 0xcf8b49 : 0xe7a659,
  );
ornamen("piring", 0, 0.087, -4.65, 2.78, 0.024, 2.25, 0xd64428);
ornamen("piring", 0, 0.103, -4.65, 2.4, 0.03, 1.91, 0xffbe54);
for (const x of [-1.9, 1.9]) {
  box(x, 0.59, -7.21, 1.36, 1.1, 0.68, kayu);
  solid(x, -7.21, 1.36, 0.68, "lemari");
  for (let i = 0; i < 5; i++)
    box(
      x - 0.51 + i * 0.245,
      1.42,
      -7.23,
      0.19,
      0.35 + acak() * 0.32,
      0.46,
      [biru, kapur, merah][i % 3],
    );
}
sil(0, 0.49, -6.35, 0.65, 0.94, 0.65, kayu);
sil(0, 0.94, -6.35, 1.68, 0.14, 1.68, papan);
solid(0, -6.35, 1.5, 1.5, "meja");
const lentera = grup(0, 1.35, -6.35);
sil(0, -0.29, 0, 0.6, 0.12, 0.6, coklat, 0, 0, 0, lentera);
const kaca = sil(0, 0.02, 0, 0.47, 0.56, 0.47, 0x5f8183, 0, 0, 0, lentera);
part("lancip", 0, 0.43, 0, 0.68, 0.32, 0.68, biru, 0, 0, 0, lentera);
// Kincir di bukit kecil
const kincir = grup(8, 4.81, -7.45);
part("tabung", 8, 2.42, -8.5, 2.02, 4.85, 2.02, krem, 0, 0, 0, null, "kincir");
part("tabung", 8, 1, -8.5, 2.04, 0.52, 2.04, merah, 0, 0, 0, null, "kincir");
sil(8, 0.17, -8.5, 2.05, 0.33, 2.05, biru);
part("lancip", 8, 5.58, -8.5, 2.92, 2.15, 2.92, biru, 0, 0, 0, null, "kincir");
solid(8, -8.5, 1.88, 1.88, "kincir");
for (let i = 0; i < 4; i++) {
  const sayap = grup(0, 0, 0, kincir);
  sayap.rotation.z = (i * PI) / 2;
  box(0, 1.29, 0, 0.11, 2.7, 0.13, coklat, 0, 0, 0, sayap);
  box(0.25, 1.85, 0, 0.48, 1.68, 0.085, krem, 0, 0, 0, sayap);
}
bola(0, 0, 0.12, 0.55, 0.55, 0.42, kuning, 0, 0, 0, kincir);
// Pepohonan. Satu titik menjadi batang, collider dan lapisan pemotong kamera.
const pohon = [];
function tumbuh(x, z, h, t) {
  const id = "pohon" + pohon.length;
  pohon.push({ x, z, h, id });
  part(
    "tabung",
    x,
    h * 0.33,
    z,
    0.16 * h,
    h * 0.66,
    0.16 * h,
    kayu,
    0,
    0,
    0,
    null,
    id,
  );
  ornamen("tabung", x, 0.13, z, 0.16 * h, 0.26, 0.16 * h, kayu);
  solid(x, z, 0.15 * h, 0.15 * h, "batang");
  if (t === 1) {
    for (let j = 0; j < 3; j++)
      part(
        "lancip",
        x,
        h * (0.52 + j * 0.22),
        z,
        h * (0.89 - j * 0.15),
        0.71 * h,
        h * (0.89 - j * 0.15),
        [0x15766c, 0x239976, 0x4eb977][j],
        0,
        0,
        0,
        null,
        id,
      );
  } else {
    part(
      "daun",
      x,
      h * 0.69,
      z,
      h * 0.79,
      h * 0.74,
      h * 0.78,
      t === 2 ? 0xee8729 : 0x4d9e3a,
      0,
      0,
      0,
      null,
      id,
    );
    for (let j = 0; j < 3; j++)
      part(
        "daun",
        x + 0.22 * h * sin(j * 2.1),
        h * (0.73 + j * 0.065),
        z + 0.22 * h * cos(j * 2.1),
        h * 0.5,
        h * 0.51,
        h * 0.48,
        t === 2 ? 0xffac28 : 0x72b731,
        0,
        0,
        0,
        null,
        id,
      );
    for (let j = 0; j < 6; j++)
      part(
        "batu",
        x + 0.36 * h * sin(j * 1.047),
        h * (0.65 + (j % 2) * 0.14),
        z + 0.36 * h * cos(j * 1.047),
        0.3,
        0.34,
        0.3,
        t === 2 ? 0xfb4526 : 0xff9c23,
        0,
        0,
        0,
        null,
        id,
      );
  }
}
for (let i = 0; i < 23; i++) {
  const a = (i * tau) / 23,
    r = 13 + 2.1 * acak();
  if (cos(a) > 0.9) continue;
  tumbuh(r * sin(a), r * cos(a), 3 + acak() * 2.85, i % 5 === 0 ? 2 : i % 2);
}
for (const p of [
  [-5.1, -4.2, 4.9, 0],
  [-8.8, -2.5, 4.2, 1],
  [5.3, -5, 4.1, 1],
  [9.8, -2, 4.2, 0],
  [-6.6, 6.1, 3.7, 2],
  [6.8, 6, 3.9, 0],
  [-5, -9, 6.2, 1],
  [3.2, -10.5, 4.9, 2],
  [5.7, 10.4, 5, 1],
  [-4.2, 11.9, 4, 0],
])
  tumbuh(...p);
for (let i = 0; i < 680; i++) {
  const x = 32 * acak() - 16,
    z = 32 * acak() - 16;
  if (
    Math.hypot(x, z) > 16 ||
    Math.abs(x) < 1.67 ||
    Math.abs(z - (3 - 0.21 * Math.abs(x))) < 1.18 ||
    !boleh(x, z) ||
    (Math.abs(x) < 3.3 && z < -2.5 && z > -8.2)
  )
    continue;
  const n = acak();
  if (n < 0.15) {
    for (let j = 0; j < 3; j++)
      ornamen(
        "daun",
        x + j * 0.18,
        0.17,
        z + 0.22 * sin(j),
        0.56,
        0.45,
        0.49,
        j % 2 ? 0x39a54d : 0x7cb834,
      );
  } else if (n < 0.42) {
    ornamen("tabung", x, 0.14, z, 0.055, 0.28, 0.055, hijau);
    ornamen(
      "batu",
      x,
      0.3,
      z,
      0.23,
      0.21,
      0.23,
      [merah, kuning, krem, 0xfb86b1][i % 4],
    );
  } else {
    ornamen("lancip", x, 0.1, z, 0.11, 0.23, 0.12, hijau, 0, 0, 0.26);
    ornamen("lancip", x + 0.07, 0.08, z, 0.12, 0.2, 0.12, 0x78ad38, 0, 0, -0.3);
  }
}
// Dua kebun, ikon bintang dan lentera.
const bunga = [];
for (let s of [-1, 1]) {
  const x = s * 6,
    z = 1.72;
  ornamen("piring", x, 0.031, z, 2.56, 0.062, 2.38, 0x75ad3b);
  const b = grup(x, 0, z),
    tanda = grup(x, 1.55, z);
  sil(0, 0.45, 0, 0.13, 0.82, 0.13, hijau, 0, 0, 0, b);
  for (let j = 0; j < 8; j++) {
    const a = (j * tau) / 8;
    bola(
      0.32 * cos(a),
      0.85 + 0.32 * sin(a),
      0,
      0.42,
      0.45,
      0.36,
      s === 1 ? 0xff794b : 0xfffaf1,
      0,
      0,
      a,
      b,
    );
  }
  bola(0, 0.84, 0.02, 0.54, 0.54, 0.52, kuning, 0, 0, 0, b);
  for (let j = 0; j < 4; j++)
    bola(0, 0, 0, 0.22, 0.96, 0.21, 0xffd228, 0, 0, (PI * j) / 4, tanda);
  bunga.push({ x, z, b, tanda, ada: true });
  for (let j = 0; j < 10; j++) {
    const a = (j * tau) / 10;
    ornamen(
      "daun",
      x + sin(a) * 1.04,
      0.151,
      z + cos(a) * 1.03,
      0.51,
      0.27,
      0.44,
      j % 3 ? 0x3b9841 : 0xf8b532,
    );
  }
}
for (const s of [-1, 1]) {
  const x = s * 2.11,
    z = -1.12;
  if (s === 1) {
    box(x, 0.65, z, 0.18, 1.3, 0.18, kayu);
    box(x, 1.36, z, 0.78, 0.5, 0.52, biru);
    box(x, 1.38, z + 0.22, 0.55, 0.08, 0.12, krem);
    solid(x, z, 0.5, 0.39, "kotak surat");
  } else {
    part("pot", x, 0.36, z, 0.85, 0.74, 0.85, merah);
    solid(x, z, 0.74, 0.74, "pot");
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      daun(
        x + 0.26 * cos(a),
        0.9 + 0.18 * sin(a),
        z + 0.26 * sin(a),
        0.34,
        0.64,
        0.33,
        hijau,
        0,
        0,
        a,
      );
      bola(
        x + 0.28 * cos(a),
        1.17 + 0.16 * sin(a),
        z + 0.24 * sin(a),
        0.24,
        0.24,
        0.24,
        kuning,
      );
    }
  }
}
kumpulkan();
// Karakter berlapis. Pusat sendi di bahu dan panggul.
const pemain = grup(),
  tubuh = grup(0, 0.53, 0, pemain),
  lengan = [],
  kaki = [];
bola(0, 0.24, 0, 0.81, 0.84, 0.66, 0x146372, 0, 0, 0, tubuh);
bola(0, 0.81, 0, 0.91, 0.84, 0.87, 0x502b2a, 0, 0, 0, tubuh);
bola(0, 0.78, 0.17, 0.83, 0.77, 0.71, 0xffb27b, 0, 0, 0, tubuh);
sil(0, 0.52, 0, 0.86, 0.14, 0.76, merah, 0, 0, 0, tubuh);
box(0, 0.25, -0.33, 0.56, 0.56, 0.28, 0x8f4530, 0, 0, 0, tubuh);
box(0, 0.33, -0.5, 0.59, 0.25, 0.1, 0xe87631, 0, 0, 0, tubuh);
box(0, 0.27, -0.565, 0.1, 0.15, 0.035, kuning, 0, 0, 0, tubuh);
for (let s of [-1, 1]) {
  bola(s * 0.18, 0.8, 0.49, 0.075, 0.11, 0.056, 0x382533, 0, 0, 0, tubuh);
  bola(s * 0.276, 0.7, 0.418, 0.132, 0.065, 0.06, 0xeb7549, 0, 0, 0, tubuh);
  const l = grup(s * 0.44, 0.43, 0, tubuh),
    k = grup(s * 0.19, -0.014, 0, tubuh);
  bola(0, -0.15, 0, 0.28, 0.44, 0.29, 0x196277, 0, 0, s * 0.15, l);
  bola(s * 0.03, -0.36, 0, 0.23, 0.24, 0.24, 0xffb986, 0, 0, 0, l);
  sil(0, -0.16, 0, 0.26, 0.39, 0.25, 0x363248, 0, 0, 0, k);
  bola(0, -0.39, 0.053, 0.32, 0.28, 0.43, 0x77412e, 0, 0, 0, k);
  lengan.push(l);
  kaki.push(k);
}
sil(0, 1.065, 0, 1.26, 0.11, 1.25, kuning, 0, 0, 0, tubuh);
bola(0, 1.13, 0, 0.94, 0.62, 0.92, kuning, 0, 0, 0, tubuh);
sil(0, 1.155, 0, 0.97, 0.123, 0.96, merah, 0, 0, 0, tubuh);
bola(0.22, 1.52, -0.02, 0.32, 0.13, 0.21, hijau, 0, 0, 0.6, tubuh);
sil(0.066, 1.48, -0.02, 0.04, 0.22, 0.03, hijau, 0, 0, -0.26, tubuh);
const bayang = grup();
const ring = part(
  "piring",
  0,
  0.043,
  0,
  0.86,
  0.012,
  0.64,
  0x93734a,
  0,
  0,
  0,
  bayang,
);
ring.material.transparent = true;
ring.material.opacity = 0.29;
ring.material.depthWrite = false;
ring.castShadow = false;
const kupu = Array.from({ length: 6 }, () => {
  const b = grup();
  for (const k of [-1, 1])
    bola(k * 0.073, 0.02, 0, 0.17, 0.03, 0.18, 0xfff05d, 0, 0, 0, b);
  return b;
});
const asap = Array.from({ length: 4 }, () =>
  bola(2, 5, -6, 0.5, 0.5, 0.5, krem, 0, 0, 0, scene),
);
let waktu = 0,
  langkah = 0,
  diDalam = false,
  nyala = false,
  berita = "",
  akhir = 0,
  jarak = 8.2;
const jumlah = () => bunga.filter((f) => !f.ada).length;
function status() {
  $("#tujuan").textContent = nyala
    ? "Lentera menyala · Selesai"
    : jumlah() === 2
      ? "Nyalakan lentera di pondok"
      : "Cari dua bunga bintang · " + jumlah() + "/2";
}
function pesan(t) {
  berita = t;
  akhir = waktu + 2.4;
}
function dekat() {
  if (diDalam && Math.hypot(gerak.x, gerak.z + 6.35) < 2.27) return "lentera";
  return bunga.find(
    (f) => f.ada && Math.hypot(f.x - gerak.x, f.z - gerak.z) < 1.9,
  );
}
function aksi() {
  const b = dekat();
  if (b === "lentera") {
    if (nyala) {
      pesan("Sudah terang. Selamat menjelajah!");
      return;
    }
    if (jumlah() !== 2) {
      pesan("Kumpulkan dua bunga dulu.");
      return;
    }
    nyala = true;
    kaca.material.color.set(0xffc230);
    kaca.material.emissive.set(0xff9816);
    kaca.material.emissiveIntensity = 1.3;
    pesan("Lentera menyala! Terima kasih, penjaga pulau.");
    status();
  } else if (b) {
    b.ada = false;
    b.b.visible = b.tanda.visible = false;
    status();
    pesan(
      jumlah() === 1
        ? "Satu lagi di seberang jalan."
        : "Masuk ke pondok beratap merah.",
    );
  } else
    pesan(
      diDalam
        ? "Dekati lentera di atas meja."
        : "Buka Peta untuk mencari tujuan.",
    );
}
function ulang() {
  Object.assign(gerak, {
    x: 0,
    z: 6,
    vx: 0,
    vz: 0,
    sudut: PI,
    arah: 0,
    tinggi: 0.26,
  });
  nyala = false;
  berita = "";
  akhir = 0;
  kaca.material.color.set(0x5f8183);
  kaca.material.emissive.set(0);
  for (let f of bunga) {
    f.ada = true;
    f.b.visible = f.tanda.visible = true;
  }
  status();
  $("#jeda").close();
  ikuti(1);
}
function buka(jenis) {
  const peta = jenis === "peta";
  $("#petunjukIsi").hidden = peta;
  $("#petaIsi").hidden = !peta;
  if (peta) {
    const ctx = $("#denah").getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 240, 240);
    ctx.fillStyle = "#8adfe4";
    ctx.fillRect(-240, -240, 480, 480);
    ctx.fillStyle = "#acd46c";
    ctx.beginPath();
    ctx.arc(0, 0, 211, 0, tau);
    ctx.fill();
    ctx.fillStyle = "#e43823";
    ctx.fillRect(-38, -98, 76, 61);
    ctx.fillStyle = "#fef3a3";
    ctx.fillRect(-9, -48, 18, 13);
    ctx.fillStyle = "#184b31";
    ctx.textAlign = "center";
    ctx.font = "bold 21px Arial";
    ctx.fillText("U", 0, -211);
    ctx.fillText("Pondok", 0, -108);
    ctx.font = "bold 39px Arial";
    for (let f of bunga)
      if (f.ada) ctx.fillText("✦", f.x * 12.5, f.z * 12.5 + 11);
    ctx.translate(12.5 * gerak.x, 12.5 * gerak.z);
    ctx.rotate(-gerak.arah);
    ctx.fillStyle = "#0e3159";
    ctx.beginPath();
    ctx.moveTo(0, -17);
    ctx.lineTo(10, 10);
    ctx.lineTo(-10, 10);
    ctx.fill();
  }
  $("#jeda").showModal();
}
pasang(aksi, buka);
$("#ulang").onclick = ulang;
// Kamera mengikuti pemain dengan selang waktu dalam detik.
// Uji ruas pandang terhadap kotak pemotong untuk membuka bagian depan rumah.
function cruza(a, b, x1, x2, z1, z2, y1, y2) {
  let min = 0,
    max = 1;
  for (const [u, v, l, h] of [
    [a.x, b.x, x1, x2],
    [a.z, b.z, z1, z2],
    [a.y, b.y, y1, y2],
  ]) {
    const d = v - u;
    if (Math.abs(d) < 1e-6) {
      if (u < l || u > h) return false;
      continue;
    }
    const f = (l - u) / d,
      g = (h - u) / d;
    min = Math.max(min, Math.min(f, g));
    max = Math.min(max, Math.max(f, g));
    if (min > max) return false;
  }
  return true;
}
const tujuan = new T.Vector3(),
  sasaran = new T.Vector3();
function ikuti(dt) {
  const p = gerak;
  diDalam = p.z < -2.9 && p.z > -7.91 && Math.abs(p.x) < 3;
  const ambang = p.z < -1.9 && p.z > -7.91 && Math.abs(p.x) < 3.1;
  const sudut = ambang ? Math.max(p.tinggi, 1.11) : p.tinggi;
  const k = 1 - Math.exp(-8 * dt);
  jarak += ((ambang ? 5.9 : 8.2) - jarak) * k;
  const d = jarak * cos(sudut);
  sasaran.set(p.x, ambang ? 0.87 : 1.2, p.z);
  tujuan.set(
    p.x + d * sin(p.arah),
    sasaran.y + jarak * sin(sudut),
    p.z + d * cos(p.arah),
  );
  kamera.position.lerp(tujuan, k);
  kamera.lookAt(sasaran);
  const lintas = (...args) => cruza(sasaran, kamera.position, ...args);
  kincir.visible = obyek.get("kincir").visible = !lintas(
    6.85,
    9.15,
    -9.72,
    -7.22,
    0.22,
    6.75,
  );
  const belakang = lintas(-3.22, 3.22, -8.24, -7.6, -0.2, 2.86);
  obyek.get("belakang").visible = !belakang;
  let potong = ambang || belakang || lintas(-3.85, 3.85, -9.05, -1.85, 2, 5.2);
  for (const s of [-1, 1]) {
    const tutup = lintas(s * 3 - 0.35, s * 3 + 0.35, -8.2, -2.65, -0.1, 2.96);
    obyek.get("sisi" + s).visible = !tutup;
    potong ||= tutup;
  }
  obyek.get("atap").visible = !potong;
  asap.forEach((f) => (f.visible = !potong));
  for (const t of pohon) {
    const r = t.h * 0.48;
    obyek.get(t.id).visible = !lintas(
      t.x - r,
      t.x + r,
      t.z - r,
      t.z + r,
      0.22,
      t.h * 1.3,
    );
  }
}
function tampil(dt) {
  const p = gerak;
  ikuti(dt);
  const v = Math.hypot(p.vx, p.vz);
  langkah += dt * v * 3.12;
  const ayun = Math.min(1, v * 0.38) * sin(langkah) * 0.63;
  pemain.position.set(p.x, diDalam ? 0.12 : 0.04, p.z);
  pemain.rotation.y = p.sudut;
  bayang.position.set(p.x, diDalam ? 0.085 : 0, p.z);
  tubuh.position.y = 0.54 + Math.abs(ayun) * 0.15 + 0.012 * Math.sin(waktu * 3);
  for (let i = 0; i < 2; i++) {
    kaki[i].rotation.x = i ? ayun : -ayun;
    lengan[i].rotation.x = -kaki[i].rotation.x;
  }
  kincir.rotation.z = -waktu * 0.69;
  navio.position.y = -0.6 + sin(waktu) * 0.08;
  navio.rotation.z = sin(waktu) * 0.07;
  bunga.forEach((f, i) => {
    f.tanda.position.y = 2 + sin(waktu * 2.2 + i) * 0.16;
    f.tanda.rotation.y = p.arah + 0.32 * sin(waktu * 2);
  });
  kupu.forEach((b, i) => {
    b.position.set(
      3.8 * sin(i * 3.1 + waktu * 0.65),
      0.65 + 0.26 * sin(i + waktu * 1.9),
      2.15 + 2.85 * cos(i * 1.73 + waktu * 0.55),
    );
    b.rotation.y = waktu + i;
    b.children.forEach(
      (o, j) => (o.rotation.z = (j ? 1 : -1) * sin(waktu * 13) * 0.8),
    );
  });
  asap.forEach((o, i) => {
    const u = (waktu * 0.28 + i * 0.25) % 1;
    o.position.set(2 + 0.81 * u, 4.95 + u * 2.05, -6.11);
    o.scale.setScalar(0.16 + u * 0.37);
  });
  const b = dekat(),
    label = b === "lentera" ? "Nyalakan" : b ? "Petik" : "Aksi";
  $("#aksi").classList.toggle("siap", !!b && !nyala);
  $("#aksi").textContent = label;
  $("#aksi").setAttribute("aria-label", label);
  $("#info").textContent =
    waktu < akhir
      ? berita
      : b && !nyala
        ? "E · " + label + (b === "lentera" ? " lentera" : " bunga")
        : diDalam && !nyala
          ? "Lentera ada di meja."
          : "";
  renderer.render(scene, kamera);
}
let sebelumnya = 0,
  sisa = 0;
function bingkai(ms) {
  const dt = Math.min(0.12, (ms - sebelumnya) * 0.001);
  sebelumnya = ms;
  if (!$("#jeda").open && !document.hidden) {
    waktu += dt;
    sisa += dt;
    while (sisa >= 1 / 60) {
      simulasi(1 / 60);
      sisa -= 1 / 60;
    }
    tampil(dt);
  }
  requestAnimationFrame(bingkai);
}
ikuti(1);
tampil(0);
requestAnimationFrame(bingkai);
