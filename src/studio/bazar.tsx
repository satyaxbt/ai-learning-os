"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  MessagesSquare,
  AudioLines,
  Search,
  CodeXml,
  Image as Picture,
  Clock3,
  Check,
} from "lucide-react";
import { animate } from "./bazar-scene";
import s from "./bazar.module.css";

const modes = {
  chat: ["Chatbot", MessagesSquare],
  research: ["Riset mendalam", Search],
  live: ["Percakapan suara", AudioLines],
  art: ["AI gambar", Picture],
  code: ["Agen coding", CodeXml],
  cloud: ["Agen terjadwal", Clock3],
} as const;
type Mode = keyof typeof modes;
const tasks: {
  title: string;
  question: string;
  answer: Mode;
  options: Mode[];
  hint: Partial<Record<Mode, string>>;
  why: string;
  control: string;
  examples: [string, string][];
}[] = [
  {
    title: "Ajak teman ke kedai",
    question:
      "Jumat, jam 9 pagi, depan perpustakaan. AI mana yang bisa mengubah catatan ini jadi undangan di grup kelas?",
    answer: "chat",
    options: ["art", "chat", "research"],
    hint: {
      art: "Gambar cocok untuk poster. Kali ini kamu cuma perlu beberapa baris teks.",
      research: "Waktu dan tempatnya sudah ada. Kamu tinggal merangkai kata.",
    },
    why: "Chatbot bisa mengubah gaya bahasa sambil mempertahankan isi pesan. Coba bandingkan jam dan lokasi di kedua versi.",
    control: "Pilih gaya bahasa",
    examples: [
      [
        "Santai",
        "Jumat jam 9 pagi, mampir ke kedai kopi kita di depan perpustakaan, yuk!",
      ],
      [
        "Resmi",
        "Kami mengundang teman-teman ke kedai kopi di depan perpustakaan pada Jumat pukul 09.00.",
      ],
    ],
  },
  {
    title: "Cari gelas paling hemat",
    question:
      "Kamu perlu 100 gelas. Untuk membandingkan harga terbaru dan ongkir dari beberapa situs, apa yang kamu pilih?",
    answer: "research",
    options: ["live", "code", "research"],
    hint: {
      live: "Kamu butuh daftar harga yang sumbernya bisa dibuka lagi.",
      code: "Kamu bisa langsung mencari penawaran dari beberapa situs tanpa membuat program.",
    },
    why: "Riset mendalam menelusuri beberapa sumber. Buka lagi tiap penawaran dan cek totalnya. Di contoh ini, toko dengan harga satuan termurah justru lebih mahal setelah ongkir.",
    control: "Bandingkan dua toko fiktif",
    examples: [
      ["Toko A", "100 × Rp400 + ongkir Rp15.000 = Rp55.000"],
      ["Toko B", "100 × Rp480 + gratis ongkir = Rp48.000"],
    ],
  },
  {
    title: "Latihan melayani turis",
    question:
      "Ada pengunjung yang ingin memesan dalam bahasa Inggris. Kamu mau latihan mendengar dan menjawab langsung. Pakai apa?",
    answer: "live",
    options: ["live", "art", "chat"],
    hint: {
      art: "Ilustrasi menu bisa membantu, tapi kamu ingin berlatih bicara.",
      chat: "Chat teks bisa menyiapkan naskah. Untuk melatih telinga, pilih mode yang bisa kamu dengar.",
    },
    why: "Mode suara bisa berperan sebagai pelanggan dan menanggapi ucapanmu. Coba ucapkan jawaban barista di bawah ini.",
    control: "Pilih pesanan untuk melihat contoh dialog",
    examples: [
      [
        "Es kopi",
        "“Can I get an iced coffee?” — “Sure! Would you like milk with that?”",
      ],
      [
        "Kopi panas",
        "“One hot coffee, please.” — “Of course! Is that for here or to go?”",
      ],
    ],
  },
  {
    title: "Gambar poster menu",
    question:
      "Kamu ingin mencoba beberapa warna untuk ilustrasi es kopi di papan kedai. Alat mana yang bisa langsung membuat gambarnya?",
    answer: "art",
    options: ["research", "art", "live"],
    hint: {
      research:
        "Referensi bisa kamu cari lewat riset. Sekarang kamu perlu membuat ilustrasi sendiri.",
      live: "Kamu bisa mendiskusikan ide lewat suara. Hasil akhir yang kamu butuhkan berupa gambar.",
    },
    why: "AI gambar bisa membuat beberapa versi dari satu deskripsi. Lihat papan di kiri kedai. Ganti paletnya, lalu tambahkan harga sendiri supaya angkanya tepat.",
    control: "Ubah warna poster",
    examples: [
      [
        "Sejuk",
        "Gambar es kopi bergaya piksel di atas latar biru muda dengan lingkaran putih.",
      ],
      [
        "Hangat",
        "Gambar es kopi bergaya piksel di atas latar merah koral dengan lingkaran kuning.",
      ],
    ],
  },
  {
    title: "Perbaiki tombol pesanan",
    question:
      "Sekali tekan tombol tambah, jumlah kopi malah naik dua. Kamu mau AI memeriksa kode kasir, memperbaikinya, lalu menjalankan tes. Pakai apa?",
    answer: "code",
    options: ["code", "chat", "art"],
    hint: {
      chat: "Chat bisa memberi saran. Kamu ingin alat yang bisa membuka berkas proyek dan menjalankan tes.",
      art: "Tampilannya sudah benar. Yang perlu diubah adalah cara tombol menghitung.",
    },
    why: "Agen coding bisa mengedit kode dan menjalankan tes di proyek yang kamu izinkan. Cek hasilnya juga. Setiap klik harus menambah tepat satu gelas.",
    control: "Uji tombol di kasir setelah diperbaiki",
    examples: [
      ["Tambah satu", "1 gelas"],
      ["Tambah satu", "2 gelas"],
      ["Ulangi tes", "3 gelas"],
    ],
  },
  {
    title: "Pantau stok setiap pagi",
    question:
      "Kamu ingin stok gelas dicek setiap jam 7 pagi, termasuk saat laptopmu mati. Kalau tersisa kurang dari 20, kamu perlu dapat kabar. Pakai apa?",
    answer: "cloud",
    options: ["chat", "research", "cloud"],
    hint: {
      chat: "Chat biasa menunggu kamu mengirim pesan. Kamu butuh pemeriksaan otomatis tiap pagi.",
      research: "Riset sekali saja tidak akan memeriksa stok lagi besok pagi.",
    },
    why: "Agen terjadwal di cloud bisa memeriksa stok secara rutin. Cukup izinkan agen membaca stok dan mengirim kabar. Keputusan belanja tetap di tanganmu.",
    control: "Lihat apa yang terjadi setiap pukul 07.00",
    examples: [
      ["Jumat", "32 gelas tersisa. Stok cukup, jadi tidak ada pesan."],
      [
        "Sabtu",
        "12 gelas tersisa. Ada pesan masuk, “Stok tinggal 12 gelas. Mau isi ulang?”",
      ],
    ],
  },
];
const key = "nurai:bazar:v1";
export function Bazar() {
  const [count, setCount] = useState(0),
    [selected, select] = useState<Mode | null>(null),
    [choice, choose] = useState(0),
    [paused, pause] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null),
    stage = useRef<HTMLDivElement>(null),
    title = useRef<HTMLHeadingElement>(null);
  const step = Math.min(count, tasks.length - 1),
    task = tasks[step],
    done = selected === task.answer,
    finished = count === tasks.length;
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(key));
      if (Number.isInteger(saved) && saved > 0 && saved <= tasks.length)
        setCount(saved);
    } catch {}
  }, []);
  useEffect(
    () => animate(canvas.current!, step, done || finished, choice, paused),
    [step, done, choice, paused, finished],
  );
  function focusTask() {
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      if (
        stage.current &&
        (stage.current.getBoundingClientRect().top < 74 || innerWidth <= 800)
      )
        stage.current.scrollIntoView({ block: "start" });
    });
  }
  function advance(n: number) {
    setCount(n);
    select(null);
    choose(0);
    try {
      localStorage.setItem(key, String(n));
    } catch {}
    focusTask();
  }
  const progress = done ? count + 1 : count;
  return (
    <div ref={stage} className={s.stage} data-bazar="">
      <figure>
        <canvas
          ref={canvas}
          width={192}
          height={136}
          role="img"
          aria-label={
            "Robot barista di bazar kampus. " +
            (finished
              ? "Kedai siap buka."
              : task.title + (done ? ". " + task.examples[choice][1] : ""))
          }
        />
        <figcaption>
          <span>Simulasi · Semua hasil berupa contoh</span>
          <button className={s.motion} onClick={() => pause(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
            {paused ? "Putar animasi" : "Jeda animasi"}
          </button>
        </figcaption>
      </figure>
      <section className={s.panel}>
        <div className={s.meter}>
          {finished
            ? "6 tugas selesai"
            : "Tugas " + (step + 1) + " dari " + tasks.length}
          <div>
            {tasks.map((item, i) => (
              <i key={item.answer} data-active={i < progress || i === step} />
            ))}
          </div>
        </div>
        <h2 ref={title} tabIndex={-1}>
          {done && (
            <span className={s.correct}>
              <Check size={20} strokeWidth={3} />
              <span className="sr-only">Pilihan tepat, </span>
            </span>
          )}
          {finished
            ? "Kedai siap buka!"
            : done
              ? modes[task.answer][0]
              : task.title}
        </h2>
        {finished ? (
          <>
            <p>
              Mulai dari hasil yang kamu butuhkan. Satu aplikasi bisa punya
              beberapa mode AI sekaligus.
            </p>
            <dl className={s.recap}>
              {tasks.map((item) => (
                <div key={item.answer}>
                  <dt>{item.title}</dt>
                  <dd>{modes[item.answer][0]}</dd>
                </div>
              ))}
            </dl>
            <button className={s.retry} onClick={() => advance(0)}>
              <RotateCcw size={17} /> Ulangi simulasi
            </button>
          </>
        ) : done ? (
          <>
            <p>{task.why}</p>
            <div className={s.example}>
              <div>{task.control}</div>
              {task.answer === "code" ? (
                <button onClick={() => choose((choice + 1) % 3)}>
                  {task.examples[choice][0]}
                </button>
              ) : (
                task.examples.map(([label], i) => (
                  <button
                    key={label}
                    aria-pressed={choice === i}
                    onClick={() => choose(i)}
                  >
                    {label}
                  </button>
                ))
              )}
              <output>{task.examples[choice][1]}</output>
            </div>
            <button className="primary" onClick={() => advance(count + 1)}>
              {step === tasks.length - 1
                ? "Lihat ringkasan"
                : "Tugas berikutnya"}
              <ArrowRight size={18} />
            </button>
          </>
        ) : (
          <>
            <p>{task.question}</p>
            <div className={s.answers}>
              {task.options.map((mode) => {
                const [label, Icon] = modes[mode];
                return (
                  <button
                    key={mode}
                    aria-pressed={mode === selected}
                    onClick={() => {
                      select(mode);
                      if (mode === task.answer) focusTask();
                      else
                        requestAnimationFrame(() =>
                          stage.current
                            ?.querySelector('[role="status"]')
                            ?.scrollIntoView({ block: "nearest" }),
                        );
                    }}
                  >
                    <Icon size={21} />
                    {label}
                    <ChevronRight size={18} />
                  </button>
                );
              })}
            </div>
            <div role="status" className={s.hint}>
              {selected && task.hint[selected]}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
