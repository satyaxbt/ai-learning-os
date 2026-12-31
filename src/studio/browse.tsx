"use client";
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import {
  X,
  Search,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Newspaper,
  SquareTerminal,
  Blocks,
  Wrench,
  Plug,
  Workflow,
  FolderGit2,
  BookA,
} from "lucide-react";
import { EditionLink } from "@/workflows/edition";
import { Grid, Index, Saved, Save } from "./controls";
import { sections, search, type Card } from "./model";
import type { GlossaryTerm } from "@/data/types";

const intros: Record<string, string> = {
  "AI Dasar":
    "Mulai dari cara ngobrol dengan AI sampai cara mengecek jawabannya.",
  "GenAI & Konten":
    "Ubah bahan yang kamu punya jadi tulisan, gambar, suara, atau video.",
  "Bisnis & Workflow":
    "Cari pekerjaan yang bisa dihemat waktunya dengan bantuan AI.",
  "Coding & Agent":
    "Pelajari cara menghubungkan AI ke data, aplikasi, dan kode.",
  Repo: "Kumpulan proyek GitHub untuk dipelajari dan dicoba. Buka nama proyek untuk melihat kodenya. Cek lisensi, dependensi, dan izin akses sebelum menjalankannya.",
  Tools:
    "Cari alat yang cocok untuk pekerjaanmu. Klik nama alat untuk membuka situsnya.",
  Skills:
    "Skill berisi petunjuk kerja untuk agen AI. Cek isi file, skrip, dan izin yang diminta sebelum memasang.",
  MCP: "Hubungkan asisten AI ke aplikasi lewat MCP. Buka dokumentasi penyedia dan pilih akses paling terbatas yang kamu butuhkan.",
  Workflow: "Ikuti alur kerja dari menyiapkan bahan sampai mengecek hasil.",
  Tutorial: "Pilih satu hal yang ingin kamu coba, lalu ikuti panduannya.",
  Prompt:
    "Pilih tugas, isi detailnya, lalu salin prompt ke aplikasi AI yang kamu pakai.",
};
const icons = [
  BookOpen,
  Newspaper,
  SquareTerminal,
  Wrench,
  Blocks,
  Plug,
  Workflow,
  FolderGit2,
  BookA,
];
function Rows({ items }: { items: Card[] }) {
  return (
    <div className="resources">
      {items.map((c) => (
        <article key={c.id} id={c.id}>
          <div>
            <small>
              {c.publisher || c.category || c.type}
              {c.level && " · " + c.level}
            </small>
            <h3>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.title} <ArrowUpRight />
                </a>
              ) : (
                <Link href={c.href}>
                  {c.title} <ArrowRight />
                </Link>
              )}
            </h3>
            <p className={c.url ? "sourceSummary" : undefined}>{c.summary}</p>
          </div>
          <Save id={c.id} />
        </article>
      ))}
    </div>
  );
}
export function Browse({
  title,
  section,
  terms,
}: {
  title: string;
  section?: string;
  terms?: GlossaryTerm[];
}) {
  const query = useSearchParams(),
    path = usePathname(),
    cards = useContext(Index),
    saved = useContext(Saved);
  const book = title === "Tersimpan",
    all = title === "Jelajah",
    learn = title === "Belajar",
    lib = title === "Pustaka",
    lab = ["Prompt Lab", "Prompt"].includes(title);
  const sectionParam = query.get("jenis") || "";
  const kind = lib
    ? section || (sections.includes(sectionParam) ? sectionParam : "Modul")
    : lab
      ? "Prompt"
      : learn
        ? "Modul"
        : title;
  const multi = all || book,
    directory = ["Tools", "Skills", "MCP", "Repo"].includes(kind);
  const [removed, undo] = useState(""),
    previous = useRef(saved.ids);
  useEffect(() => {
    const missing = previous.current.find((id) => !saved.ids.includes(id));
    if (missing) undo(missing);
    previous.current = saved.ids;
  }, [saved.ids]);
  useEffect(() => {
    if (path === "/prompts" || path === "/workflows") {
      const slug = location.hash.slice(1),
        target = cards.find(
          (c) => c.id === (path === "/prompts" ? "" : "workflow-") + slug,
        );
      if (slug && target) location.replace(target.href);
    }
  }, [path, cards]);
  const list = book
    ? saved.ids.flatMap((id) => cards.filter((c) => c.id === id))
    : all
      ? cards
      : cards.filter((c) => c.type === kind);
  const q = query.get("q") || "",
    level = query.get("level") || "Semua",
    topic = query.get("topik") || (!lib ? sectionParam : "") || "Semua",
    az = query.get("urut") === "az";
  const group = (c: Card) => (multi ? c.type : c.category) || c.type;
  const options = [...new Set(list.map(group))];
  if (kind === "Prompt") {
    const order = [
      "Kerja Harian",
      "Kuliah",
      "Riset & Konten",
      "GenAI Kreatif",
      "Context & Skills",
      "Coding & Review",
      "Agent, Bisnis & Eval",
    ];
    options.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  }
  if (directory)
    options.sort(
      (a, b) =>
        Number(["Riset", "Dokumen"].includes(a)) -
        Number(["Riset", "Dokumen"].includes(b)),
    );
  const found = search(list, q).filter(
    (c) => level === "Semua" || level === c.level,
  );
  if (kind === "Prompt" && !q) {
    const featured = ["slide", "excel", "video"];
    found.sort(
      (a, b) =>
        (featured.includes(a.id) ? featured.indexOf(a.id) : 3) -
        (featured.includes(b.id) ? featured.indexOf(b.id) : 3),
    );
  }
  const result = found.filter((c) => topic === "Semua" || group(c) === topic);
  if (az) result.sort((a, b) => a.title.localeCompare(b.title, "id"));
  function change(key: string, value: string) {
    const p = new URLSearchParams(query);
    if (key === "topik" && !lib) p.delete("jenis");
    if (value && value !== "Semua") p.set(key, value);
    else p.delete(key);
    window.history.replaceState(null, "", path + (p.size ? "?" + p : ""));
  }
  const searchBox = (
    <label className="seek">
      <Search size={20} />
      <input
        type="search"
        aria-label="Cari"
        value={q}
        placeholder={
          multi
            ? book
              ? "Cari simpanan"
              : "Cari di NuraiLabs"
            : lab
              ? "Cari prompt untuk slide, laporan Excel, video…"
              : "Cari " + (kind === "Modul" ? "modul" : kind.toLowerCase())
        }
        onChange={(e) => change("q", e.target.value)}
      />
    </label>
  );
  function chips(name: string, key: string, active: string, items: string[]) {
    return (
      <div className="chipset" role="group" aria-label={name}>
        {!lab && <h3>{name}</h3>}
        <div>
          {["Semua", ...items].map((t) => (
            <button
              key={t}
              aria-pressed={active === t}
              onClick={() => change(key, t)}
            >
              {t}
              {kind === "Prompt" && key === "topik" && (
                <span>
                  {" "}
                  (
                  {t === "Semua"
                    ? found.length
                    : found.filter((c) => group(c) === t).length}
                  )
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }
  const levels =
    !multi &&
    list.some((c) => c.level) &&
    chips(
      "Tingkat kesulitan",
      "level",
      level,
      ["Pemula", "Menengah", "Lanjutan"].filter((l) =>
        list.some((c) => c.level === l),
      ),
    );
  const topics =
    options.length > 1 &&
    chips(
      multi ? "Jenis" : learn ? "Topik" : "Kategori",
      "topik",
      topic,
      options,
    );
  const grouped = (directory || kind === "Modul") && !az && !q;
  const heading = lib
    ? kind === "Repo"
      ? "Repo pilihan"
      : kind
    : lab
      ? "Prompt Lab"
      : learn
        ? "Belajar AI"
        : title;
  return (
    <section className={"wrap explore " + (lab ? "laboratory" : "")}>
      {!lab && (
        <aside>
          {searchBox}
          {lib && (
            <nav className="rail" aria-label="Pustaka">
              <h3>Pustaka</h3>
              {sections.map((t, i) => {
                const Icon = icons[i];
                return (
                  <Link
                    key={t}
                    aria-current={kind === t ? "page" : undefined}
                    href={"/pustaka/" + t.toLowerCase()}
                  >
                    <Icon size={18} />
                    {t === "Repo" ? "Repo pilihan" : t}
                  </Link>
                );
              })}
            </nav>
          )}
          {!lib && (
            <>
              {levels}
              {topics}
            </>
          )}
          {learn && (
            <div className="nextLinks">
              <Link href="/belajar/pemula">
                Mulai dari nol <ArrowRight size={16} />
              </Link>
              <Link href="/glosarium">
                Glosarium <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </aside>
      )}
      <div className="results">
        <header>
          <h1>{heading}</h1>
          {!learn && intros[kind] && <p>{intros[kind]}</p>}
          {kind === "Workflow" && (
            <EditionLink
              count={cards.filter((c) => c.id.startsWith("project/")).length}
            />
          )}
          {book && (
            <p role="status">
              {saved.available
                ? "Simpanan ada di browser ini. Kalau data situs dihapus, simpanan juga hilang."
                : "Penyimpanan diblokir. Pilihan hanya bertahan selama halaman terbuka."}{" "}
              {removed && !saved.ids.includes(removed) && (
                <button
                  className="blue"
                  onClick={() => {
                    saved.toggle(removed);
                    undo("");
                  }}
                >
                  Urungkan hapus
                </button>
              )}
            </p>
          )}
        </header>
        {(lib || lab) && (
          <div className="filters">
            {lab && searchBox}
            {topics}
            {levels}
          </div>
        )}
        {(!learn || !!q || level !== "Semua" || topic !== "Semua" || az) && (
          <div className="row totals">
            <span role="status">
              {result.length}{" "}
              {multi ? "hasil" : kind === "MCP" ? "MCP" : kind.toLowerCase()}
            </span>
            <select
              aria-label="Urutan"
              value={az ? "az" : ""}
              onChange={(e) => change("urut", e.target.value)}
            >
              <option value="">Relevansi</option>
              <option value="az">A – Z</option>
            </select>
          </div>
        )}
        {!result.length ? (
          <div className="box">
            {book && !list.length ? (
              <Link href="/pustaka">Belum ada simpanan. Buka Pustaka →</Link>
            ) : (
              <>
                <p>Belum ketemu. Coba kata lain atau kurangi filternya.</p>
                <button
                  onClick={() => window.history.replaceState(null, "", path)}
                >
                  Hapus filter
                </button>
              </>
            )}
          </div>
        ) : terms ? (
          result.map((c) => {
            const g = terms.find((g) => c.id === "term/" + g.slug)!;
            return (
              <article className="term" id={g.slug} key={g.slug}>
                <div className="row">
                  <h2>{g.term}</h2>
                  <Save id={c.id} />
                </div>
                <p>{g.definition}</p>
                <p>
                  <b>Contoh</b> · {g.example}
                </p>
              </article>
            );
          })
        ) : grouped ? (
          options.map((t) => {
            const items = result.filter((c) => group(c) === t);
            return items.length ? (
              <section className="collection" key={t}>
                <h2>{t}</h2>
                {intros[t] && <p>{intros[t]}</p>}
                {directory ? <Rows items={items} /> : <Grid items={items} />}
              </section>
            ) : null;
          })
        ) : directory || multi || kind === "Prompt" ? (
          <Rows items={result} />
        ) : (
          <Grid items={result} />
        )}
      </div>
    </section>
  );
}
export function Panel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null),
    router = useRouter();
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label="Isi prompt"
      className="panel"
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        router.back();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) router.back();
      }}
    >
      <div>
        <button
          className="icon"
          aria-label="Tutup detail"
          onClick={() => router.back()}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
