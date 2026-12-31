// Kontrol, kamera relatif dan tabrakan. Semua ukuran dunia dalam meter.
const $ = (s) => document.querySelector(s);
const tombol = new Set(),
  stik = { x: 0, y: 0 };
const gerak = {
  x: 0,
  z: 6,
  sudut: Math.PI,
  vx: 0,
  vz: 0,
  arah: 0,
  tinggi: 0.26,
};
const penghalang = [];
const batas = 16.6,
  radius = 0.3;
function solid(x, z, w, d, id) {
  penghalang.push({ x, z, w: w / 2, d: d / 2, id });
}
function boleh(x, z) {
  if (Math.hypot(x, z) > batas - radius) return false;
  return !penghalang.some(
    (o) =>
      Math.hypot(
        Math.max(0, Math.abs(x - o.x) - o.w),
        Math.max(0, Math.abs(z - o.z) - o.d),
      ) < radius,
  );
}
function simulasi(dt) {
  const p = gerak,
    key = (a, b) => Number(tombol.has(a) || tombol.has(b));
  p.arah += (key("KeyQ") - key("KeyR")) * dt * 1.8;
  const sx = key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft") + stik.x,
    sz = key("KeyS", "ArrowDown") - key("KeyW", "ArrowUp") + stik.y;
  const r = Math.max(1, Math.hypot(sx, sz));
  const laju =
    key("ShiftLeft", "ShiftRight") || Math.hypot(stik.x, stik.y) > 0.81
      ? 5.8
      : 3.6;
  const c = Math.cos(p.arah),
    s = Math.sin(p.arah),
    k = 1 - Math.exp(-17 * dt);
  p.vx += (((sx * c + sz * s) * laju) / r - p.vx) * k;
  p.vz += (((-sx * s + sz * c) * laju) / r - p.vz) * k;
  const nx = p.x + p.vx * dt,
    nz = p.z + p.vz * dt;
  if (boleh(nx, p.z)) p.x = nx;
  else p.vx = 0;
  if (boleh(p.x, nz)) p.z = nz;
  else p.vz = 0;
  if (Math.hypot(p.vx, p.vz) > 0.1) {
    const a = Math.atan2(p.vx, p.vz) - p.sudut;
    p.sudut += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 16);
  }
}
function pasang(aksi, buka) {
  const tongkat = $("#tongkat"),
    layar = $("#dunia"),
    jeda = $("#jeda");
  let pandang, sentuh;
  function nol() {
    tombol.clear();
    stik.x = stik.y = 0;
    tongkat.firstElementChild.style.transform = "none";
    pandang = sentuh = null;
  }
  window.addEventListener("blur", nol);
  document.addEventListener("visibilitychange", nol);
  addEventListener("keydown", (e) => {
    if (jeda.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.code))
      e.preventDefault();
    if (!e.repeat && e.code === "KeyE") aksi();
    else if (!e.repeat && e.code === "KeyM") {
      nol();
      buka("peta");
    } else tombol.add(e.code);
  });
  addEventListener("keyup", (e) => tombol.delete(e.code));
  function jalankan(e) {
    const r = tongkat.getBoundingClientRect(),
      x = e.clientX - r.x - r.width / 2,
      y = e.clientY - r.y - r.height / 2;
    const lim = r.width * 0.35,
      k = Math.max(lim, Math.hypot(x, y));
    stik.x = x / k;
    stik.y = y / k;
    tongkat.firstElementChild.style.transform =
      "translate(" + stik.x * lim + "px," + stik.y * lim + "px)";
  }
  tongkat.onpointerdown = (e) => {
    sentuh = e.pointerId;
    tongkat.setPointerCapture(sentuh);
    jalankan(e);
  };
  tongkat.onpointermove = (e) => {
    if (sentuh === e.pointerId) jalankan(e);
  };
  tongkat.onlostpointercapture = () => {
    sentuh = null;
    stik.x = stik.y = 0;
    tongkat.firstElementChild.style.transform = "none";
  };
  layar.onpointerdown = (e) => {
    layar.focus({ preventScroll: true });
    layar.setPointerCapture(e.pointerId);
    pandang = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  layar.onpointermove = (e) => {
    if (e.pointerId !== pandang?.id) return;
    gerak.arah -= (e.clientX - pandang.x) * 0.006;
    gerak.tinggi = Math.min(
      0.96,
      Math.max(0.24, gerak.tinggi + (e.clientY - pandang.y) * 0.004),
    );
    pandang.x = e.clientX;
    pandang.y = e.clientY;
  };
  layar.onlostpointercapture = () => (pandang = null);
  $("#aksi").onclick = aksi;
  $("#petunjuk").onclick = () => {
    nol();
    buka("bantuan");
  };
  $("#peta").onclick = () => {
    nol();
    buka("peta");
  };
  $("#tutup").onclick = () => jeda.close();
  jeda.onclose = () => {
    nol();
    layar.focus({ preventScroll: true });
  };
}
