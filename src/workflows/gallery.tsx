"use client";
import { useState, useEffect, useContext, useRef } from "react";
import Link from "next/link";
import {
  Bookmark,
  Layers3,
  Download,
  Search,
  SlidersHorizontal,
  X,
  Gift,
  ChevronDown,
} from "lucide-react";
import { Saved, Index } from "../studio/controls";
import { categories, type Summary, type Category } from "./types";
import { Card, useLocal } from "./components";
import { NewYear } from "./new-year";
import s from "./workflows.module.css";

const labels: Record<string, string> = {
  Beginner: "Pemula",
  Intermediate: "Menengah",
  Advanced: "Lanjutan",
  free: "Gratis",
  freemium: "Freemium",
  subscription: "Subscription",
  credits: "Bayar per generate",
  api: "Pemakaian API",
  phone: "Bisa pakai HP",
  noGPU: "Tanpa GPU khusus",
  service: "Bisa dijual sebagai jasa",
  source: "Download source code",
  skill: "Download AI skill",
  "No code": "Tanpa coding",
  "Code edits": "Edit kode",
  "Under 45 min": "Di bawah 45 menit",
  "45–90 min": "45–90 menit",
  "Over 90 min": "Di atas 90 menit",
};
const empty = {
  q: "",
  difficulty: "",
  cost: "",
  platform: "",
  device: "",
  resource: "",
  service: "",
  tool: "",
  time: "",
  code: "",
  output: "",
  sort: "",
  saved: "",
  compatible: "",
};
const norm = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const unique = (values: string[]) => [...new Set(values)].sort();
const feature = [1, 64, 8, 63, 67, 22];
export function Gallery({
  items,
  category,
}: {
  items: Summary[];
  category?: Category;
}) {
  const [f, set] = useState(empty),
    [filters, show] = useState(false),
    [mounted, mount] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { ids, available } = useContext(Saved),
    catalog = useContext(Index),
    stack = useLocal("nurai:stack", ["Browser"]);
  const root = "/pustaka/workflow/2027";
  const tools = unique(items.flatMap((w) => w.requiredTools)),
    outputs = unique(items.flatMap((w) => w.outputs));
  useEffect(() => {
    const redirect = () => {
      const old = catalog.find(
        (c) => c.id === "workflow-" + location.hash.slice(1),
      );
      if (!category && old) location.replace(old.href);
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    const query = new URLSearchParams(location.search);
    const initial = { ...empty };
    for (const k of Object.keys(initial) as (keyof typeof initial)[])
      initial[k] = query.get(k) || "";
    if (initial.cost === "$0 local") initial.cost = "free";
    if (initial.cost === "Paid") initial.cost = "subscription";
    set(initial);
    show(
      [
        "cost",
        "difficulty",
        "tool",
        "time",
        "code",
        "output",
        "platform",
        "device",
        "resource",
        "service",
      ].some((k) => query.has(k)),
    );
    mount(true);
    return () => window.removeEventListener("hashchange", redirect);
  }, [catalog, category]);
  const query = new URLSearchParams(
      Object.entries(f).filter(([, v]) => v),
    ).toString(),
    suffix = query ? "?" + query : "";
  useEffect(() => {
    if (mounted)
      window.history.replaceState(
        null,
        "",
        location.pathname + suffix + location.hash,
      );
  }, [suffix, mounted]);
  const change = (key: keyof typeof empty, value: string) =>
    set((prev) => ({ ...prev, [key]: value }));
  const words = norm(f.q).split(" ");
  const found = items.filter((w) => {
    if (category && category !== w.category) return false;
    const hay = norm(
      [
        w.title,
        String(w.id).padStart(2, "0"),
        w.slug,
        w.description,
        ...w.tags,
        ...w.models,
        ...w.access.map((k) => labels[k] || k),
        ...w.inputs,
        ...w.outputs,
        categories[w.category],
        ...w.requiredTools,
        ...w.optionalTools,
      ].join(" "),
    );
    return (
      words.every((q) => hay.includes(q)) &&
      (!f.difficulty || w.difficulty === f.difficulty) &&
      (!f.tool || [...w.requiredTools, ...w.optionalTools].includes(f.tool)) &&
      (!f.output || w.outputs.includes(f.output)) &&
      (!f.platform || w.models.includes(f.platform)) &&
      [f.cost, f.device, f.resource, f.service].every(
        (k) => !k || w.access.includes(k),
      ) &&
      (!f.code || w.coding === (f.code === "Code edits")) &&
      (!f.time ||
        (f.time === "Under 45 min"
          ? w.minutes < 45
          : f.time === "45–90 min"
            ? w.minutes >= 45 && w.minutes <= 90
            : w.minutes > 90)) &&
      (!f.saved || ids.includes("project/" + w.slug)) &&
      (!f.compatible || w.requiredTools.every((t) => stack.list.includes(t)))
    );
  });
  if (f.sort === "recent")
    found.sort(
      (a, b) =>
        b.lastVerified.localeCompare(a.lastVerified) ||
        Number(b.status === "End-to-end tested") -
          Number(a.status === "End-to-end tested") ||
        a.id - b.id,
    );
  if (f.sort === "time") found.sort((a, b) => a.minutes - b.minutes);
  if (f.sort === "az") found.sort((a, b) => a.title.localeCompare(b.title));
  if (!f.sort && f.q)
    found.sort(
      (a, b) =>
        Number(norm(b.title).includes(norm(f.q))) -
        Number(norm(a.title).includes(norm(f.q))),
    );
  const featured =
    !category && !query
      ? feature.flatMap((id) => items.filter((w) => w.id === id))
      : [];
  const rest = featured.length
    ? found.filter((w) => !feature.includes(w.id))
    : found;
  function select(key: keyof typeof empty, label: string, options: string[]) {
    return (
      <label>
        {label}
        <select
          aria-label={label}
          value={f[key]}
          onChange={(e) => change(key, e.target.value)}
        >
          <option value="">Semua</option>
          {options.map((v) => (
            <option key={v} value={v}>
              {labels[v] || v}
            </option>
          ))}
        </select>
      </label>
    );
  }
  const active = [
    f.difficulty,
    f.output,
    f.time,
    f.tool,
    f.code,
    f.cost,
    f.platform,
    f.device,
    f.resource,
    f.service,
  ].filter(Boolean).length;
  return (
    <div lang="id" className={s.library}>
      {!category && (
        <div className={s.hero}>
          <div className={s.scene}>
            <NewYear />
          </div>
          <div className={"wrap " + s.intro}>
            <div className={s.kicker}>
              <Gift size={17} /> EDISI TAHUN BARU &nbsp; / &nbsp; 2027
            </div>
            <h1>
              {items.length} workflow AI
              <br />
              untuk proyekmu.
            </h1>
            <p>
              Dari film anime hingga game 3D. Pelajari prosesnya,{" "}
              <br className={s.break} /> sesuaikan prompt, dan unduh file
              proyeknya.
            </p>
            <a
              className={s.download}
              href="/workflow-kits/nurailabs-2027.zip"
              download
            >
              <Download size={18} />
              Unduh semua ({items.length}) <span>ZIP</span>
            </a>
          </div>
        </div>
      )}
      <div className={"wrap " + s.gallery}>
        {category && (
          <>
            <Link className={s.back} href={root}>
              ← Semua workflow
            </Link>
            <h1>{categories[category]}</h1>
          </>
        )}
        <div className={s.bar}>
          <label className={s.search}>
            <Search size={21} />
            <input
              type="search"
              placeholder="Cari ide, alat, atau hasil…"
              aria-label="Cari workflow"
              value={f.q}
              onChange={(e) => change("q", e.target.value)}
            />
          </label>
          <button
            className={s.button}
            aria-expanded={filters}
            aria-controls="workflow-filters"
            onClick={() => show(!filters)}
          >
            <SlidersHorizontal size={17} />
            Filter {active || ""}
          </button>
          <button
            className={s.button}
            aria-pressed={!!f.compatible}
            onClick={() => dialog.current?.showModal()}
          >
            <Layers3 size={18} />
            Pilih alat
          </button>
          <button
            className={s.button}
            aria-pressed={!!f.saved}
            onClick={() => change("saved", f.saved ? "" : "yes")}
          >
            <Bookmark size={17} fill={f.saved ? "currentColor" : "none"} />
            Tersimpan
          </button>
        </div>
        {!available && <p>Simpanan hilang saat halaman dimuat ulang.</p>}
        {f.compatible && (
          <button className={s.clear} onClick={() => change("compatible", "")}>
            Proyek untuk {stack.list.join(", ") || "pilihan kosong"}{" "}
            <X size={14} />
          </button>
        )}
        <div className={s.filters} id="workflow-filters" hidden={!filters}>
          {select("difficulty", "Tingkat", [
            "Beginner",
            "Intermediate",
            "Advanced",
          ])}
          {select("cost", "Biaya", [
            "free",
            "freemium",
            "subscription",
            "credits",
            "api",
          ])}
          {select(
            "platform",
            "Platform AI",
            unique(items.flatMap((w) => w.models)),
          )}
          {select("device", "Perangkat", ["phone", "noGPU"])}
          {select("resource", "File proyek", ["source", "skill"])}
          {select("service", "Peluang jasa", ["service"])}
          {select(
            "tool",
            "Alat",
            unique(
              items.flatMap((w) => [...w.requiredTools, ...w.optionalTools]),
            ),
          )}
          {select("time", "Waktu aktif", [
            "Under 45 min",
            "45–90 min",
            "Over 90 min",
          ])}
          {select("code", "Coding", ["No code", "Code edits"])}
          {select("output", "Hasil", outputs)}
          <p className={s.filterHelp}>
            Platform mencakup jalur utama dan alternatif yang dibahas. Langganan
            belum tentu mencakup seluruh kredit atau biaya API. Filter gratis
            berlaku untuk pengerjaan proyek. Semua panduan bebas diunduh.
          </p>
          <button className={s.clear} onClick={() => set(empty)}>
            Atur ulang filter
          </button>
        </div>
        <nav className={s.tabs} aria-label="Kategori workflow">
          {[
            "",
            ...Object.keys(categories).filter((key) =>
              items.some((w) => w.category === key),
            ),
          ].map((key) => (
            <Link
              key={key}
              prefetch={false}
              aria-current={(category || "") === key ? "page" : undefined}
              href={(key ? root + "/category/" + key : root) + suffix}
            >
              {key ? categories[key as Category] : "Semua"}
            </Link>
          ))}
        </nav>
        <dialog ref={dialog} className={s.dialog} aria-labelledby="stack-title">
          <div className={s.heading}>
            <h2 id="stack-title">Alat yang kamu gunakan</h2>
            <button
              aria-label="Tutup"
              className={s.save}
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <p>
            Pilih alat yang kamu gunakan untuk melihat workflow yang sesuai.
            Pilihanmu tersimpan di browser ini.
          </p>
          {tools.map((t) => (
            <label key={t}>
              <input
                type="checkbox"
                checked={stack.list.includes(t)}
                onChange={() => stack.toggle(t)}
              />
              {t}
            </label>
          ))}
          <p>
            Alat opsional bisa dipakai sesuai kebutuhan. Batas pemakaian
            tergantung paket akun. Tagihan API bisa terpisah.
          </p>
          {stack.failed && (
            <p>Penyimpanan diblokir. Pilihan hanya berlaku selama sesi ini.</p>
          )}
          <button
            className={s.primary}
            onClick={() => {
              change("compatible", "yes");
              dialog.current?.close();
            }}
          >
            Tampilkan yang cocok
          </button>
          <button
            className={s.clear}
            onClick={() => {
              change("compatible", "");
              dialog.current?.close();
            }}
          >
            Tampilkan semua
          </button>
        </dialog>
        <div className={s.heading}>
          <h2 aria-live="polite">
            {featured.length
              ? "Pilihan Nurai"
              : f.sort === "recent"
                ? "Terakhir dicek"
                : found.length + " workflow"}
          </h2>
          <label className={s.sort}>
            <select
              aria-label="Urutkan workflow"
              value={f.sort}
              onChange={(e) => change("sort", e.target.value)}
            >
              <option value="">Urutan koleksi</option>
              <option value="recent">Terakhir dicek</option>
              <option value="time">Paling singkat</option>
              <option value="az">Judul A–Z</option>
            </select>
            <ChevronDown size={16} />
          </label>
        </div>
        {f.sort === "recent" && (
          <p className={s.note}>
            {found.length} hasil · Terakhir dicek{" "}
            {found[0]?.lastVerified || "belum tersedia"}. Buka panduan untuk
            melihat bagian yang diuji.
          </p>
        )}
        {query && (
          <button className={s.clear} onClick={() => set(empty)}>
            Hapus filter <X size={15} />
          </button>
        )}
        {!!featured.length && (
          <>
            <div className={s.grid}>
              {featured.map((w) => (
                <Card w={w} priority key={w.id} />
              ))}
            </div>
            <h2 className={s.more}>Workflow lainnya</h2>
          </>
        )}
        <div className={s.grid}>
          {rest.map((w) => (
            <Card w={w} key={w.id} />
          ))}
        </div>
        {!found.length && (
          <div className={s.empty}>
            <h3>
              {f.saved
                ? "Belum ada simpanan yang cocok"
                : "Workflow tidak ditemukan"}
            </h3>
            <p>
              {f.saved
                ? "Klik ikon penanda untuk menyimpan proyek."
                : "Kurangi filter atau coba kata kunci yang lebih singkat."}
            </p>
            <Link href={root}>Lihat semua workflow</Link>
          </div>
        )}
        <Link className={s.back} href="/pustaka/workflow">
          Kembali ke Pustaka · Workflow →
        </Link>
      </div>
    </div>
  );
}
