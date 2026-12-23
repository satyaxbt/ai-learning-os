"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Pause,
} from "lucide-react";
import { Coffee } from "./coffee";
import { sales } from "./samples";
const examples = [
  {
    id: "slide",
    tab: "Presentasi",
    title: "Dari catatan jadi slide",
    body: "Lihat cara menjelaskan harga kopi dalam tiga slide. Coba contoh ini, lalu ganti catatannya dengan materi kuliahmu.",
  },
  {
    id: "excel",
    tab: "Excel",
    title: "Hitung omzet kedai",
    body: "Dari jumlah gelas dan harga per menu, susun laporan penjualan. Cek rumusnya sebelum pakai data sendiri.",
  },
  {
    id: "video",
    tab: "Video AI",
    title: "Hidupkan foto produk",
    body: "Lihat efek kamera mendekat dalam lima detik. Coba tulis arahan gerak untuk foto produkmu sendiri.",
  },
];
const slides = [
  ["Kenapa harga kopi naik?", "Ekonomi mikro"],
  [
    "Saat panen berkurang",
    "Pasokan biji kopi turun. Kalau permintaan tetap, harga bisa naik.",
  ],
  [
    "Kamu pilih yang mana?",
    "Kalau harga naik, kamu tetap beli kopi atau beralih ke minuman lain?",
  ],
];
function Deck() {
  const [page, setPage] = useState(0);
  return (
    <figure>
      <div className="exampleFrame coffeePage" key={page}>
        <Coffee />
        <div className="slideText">
          <small>
            {page === 0 ? slides[0][1] : page === 1 ? "Penawaran" : "Diskusi"}
          </small>
          <strong>{slides[page][0]}</strong>
          {page > 0 && <p>{slides[page][1]}</p>}
        </div>
      </div>
      <figcaption>
        <span aria-live="polite">Contoh slide {page + 1} dari 3</span>
        <div>
          <button
            aria-label="Slide sebelumnya"
            onClick={() => setPage((page + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Slide berikutnya"
            onClick={() => setPage((page + 1) % 3)}
          >
            <ChevronRight />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
const money = (n: number) => n.toLocaleString("id-ID");
function Sheet() {
  const [formula, show] = useState(false);
  return (
    <figure>
      <div className="exampleFrame sheetPreview">
        <table>
          <caption>Penjualan kedai · 5 Mei</caption>
          <thead>
            <tr>
              <th>Menu</th>
              <th>Gelas</th>
              <th>Harga (Rp)</th>
              <th>Omzet (Rp)</th>
            </tr>
          </thead>
          <tbody>
            {sales.map(([name, n, price], i) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{n}</td>
                <td>{money(price)}</td>
                <td>
                  {formula ? "=B" + (i + 2) + "*C" + (i + 2) : money(n * price)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th colSpan={3}>Total omzet</th>
              <td>
                {formula
                  ? "=SUM(D2:D4)"
                  : money(sales.reduce((a, [, n, price]) => a + n * price, 0))}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <figcaption>
        Contoh data penjualan
        <button aria-pressed={formula} onClick={() => show(!formula)}>
          {formula ? "Lihat angka" : "Lihat rumus"}
        </button>
      </figcaption>
    </figure>
  );
}
function Movie() {
  const [state, set] = useState<"idle" | "playing" | "paused" | "done">("idle");
  const playing = state === "playing";
  return (
    <figure>
      <div
        className={"exampleFrame filmFrame " + state}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget.querySelector(".cupZoom"))
            set("done");
        }}
      >
        <Coffee film />
        <span className="timeTrack" />
      </div>
      <figcaption>
        Simulasi kamera · 5 detik
        <button onClick={() => set(playing ? "paused" : "playing")}>
          {playing ? <Pause /> : state === "done" ? <RotateCcw /> : <Play />}
          {playing
            ? "Jeda"
            : state === "done"
              ? "Putar ulang"
              : state === "paused"
                ? "Lanjutkan"
                : "Putar contoh"}
        </button>
      </figcaption>
    </figure>
  );
}
export function Showcase() {
  const [selected, select] = useState(0);
  const item = examples[selected];
  return (
    <section
      className="wrap showcase"
      aria-label="Contoh Prompt Lab"
      id="contoh-prompt"
    >
      <div className="sampleCopy">
        <div role="group" aria-label="Pilih contoh" className="sampleTabs">
          {examples.map((e, i) => (
            <button
              key={e.id}
              aria-pressed={selected === i}
              onClick={() => select(i)}
            >
              {e.tab}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h2>{item.title}</h2>
          <p>{item.body}</p>
        </div>
        <div className="sampleActions">
          <Link href={"/prompt-lab/" + item.id}>
            Coba prompt <ArrowRight size={18} />
          </Link>
          <Link href="/prompt-lab">Semua prompt</Link>
        </div>
      </div>
      <div className="sampleVisual" key={item.id}>
        {item.id === "slide" ? (
          <Deck />
        ) : item.id === "excel" ? (
          <Sheet />
        ) : (
          <Movie />
        )}
      </div>
    </section>
  );
}
