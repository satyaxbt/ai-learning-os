// Pembaruan berangkat dari satu angka 0 sampai 1. Jangan menambah pin di atas sticky.
const q = (s) => document.querySelector(s);
const bab = [
  ["Air surut", "Di balik ombak, seekor pari memandu kita."],
  ["Arus biru", "Ikuti bayangannya sampai cahaya menipis."],
  ["Nusa Kaca", "Menara tua menyala lagi di dasar laut."],
];
const minimal = matchMedia("(prefers-reduced-motion:reduce)");
let ringan = minimal.matches || innerWidth <= 620,
  indeks = -1,
  current = 0;
function gambar(p) {
  current = p;
  const i = Math.round(2 * p);
  if (ringan) p = i / 2;
  if (i !== indeks) {
    indeks = i;
    q("small").textContent = "Selat Sunyi / 0" + (i + 1);
    q("h1").textContent = bab[i][0];
    q("p").textContent = bab[i][1];
    q("#atas").disabled = i === 0;
    q("#bawah").disabled = i === 2;
  }
  const x = 861 - 385 * p,
    y = 374 + 102 * Math.sin(Math.PI * p);
  q("#istana").setAttribute("transform", "translate(0 " + 465 * (1 - p) + ")");
  q("#ombak").setAttribute("transform", "translate(0 " + -360 * p + ")");
  q("#sinar").style.opacity = 0.22 - 0.19 * p;
  q(".buih").style.opacity = ringan ? 0 : 0.65;
  q("#pari").setAttribute(
    "transform",
    "translate(" + x + " " + y + ") scale(" + (1 - 0.57 * p) + ")",
  );
  q("#ringan").setAttribute("aria-pressed", ringan);
}
function panjang() {
  return Math.max(1, document.documentElement.scrollHeight - innerHeight);
}
q("#atas").onclick = () => scrollTo(0, ((indeks - 1) * panjang()) / 2);
q("#bawah").onclick = () => scrollTo(0, ((indeks + 1) * panjang()) / 2);
q("#ringan").onclick = () => {
  ringan = !ringan;
  gambar(current);
};
minimal.onchange = (e) => {
  ringan = e.matches;
  gambar(current);
};
gambar(0);
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const waktu = { p: 0 };
  document.documentElement.dataset.mode = "gsap";
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
    },
    onUpdate: () => gambar(waktu.p),
  });
  tl.to(waktu, { p: 0.5, ease: "none", duration: 1 }).to(waktu, {
    p: 1,
    ease: "none",
    duration: 1,
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
} else {
  document.documentElement.dataset.mode = "native";
  let antre = false;
  const perbarui = () => {
    if (antre) return;
    antre = true;
    requestAnimationFrame(() => {
      gambar(Math.max(0, Math.min(1, scrollY / panjang())));
      antre = false;
    });
  };
  addEventListener("scroll", perbarui, { passive: true });
  addEventListener("resize", perbarui);
  perbarui();
}
