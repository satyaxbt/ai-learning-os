"use client";
import { useContext, useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Download,
  ArrowLeft,
  RotateCcw,
  Check,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { Saved } from "../studio/controls";
import {
  duration,
  costName,
  type Production,
  level,
  verification,
  type Guide,
  type Summary,
  type Tool,
  categories,
} from "./types";
import {
  Card,
  kit,
  Save,
  useLocal,
  ToolIcon,
  CopyText,
  Media,
} from "./components";
import { Board, Files } from "./board";
import { fill, master } from "./instructions";
import s from "./workflows.module.css";
function Code({ value, label }: { value: string; label: string }) {
  return (
    <div className={s.code}>
      <CopyText value={value} label={label} />
      <pre tabIndex={0}>{value}</pre>
    </div>
  );
}

export function Reader({
  practical,
  g,
  video,
  tools,
  related,
  demo,
}: {
  practical: {
    production: Production;
    start: string;
    finish: string;
    proof: string;
    limit: string;
  };
  demo?: boolean;
  g: Guide;
  video: boolean;
  tools: Tool[];
  related: Summary[];
}) {
  const modal = useRef<HTMLDialogElement>(null),
    [show, setShow] = useState(false);
  const [source, setSource] = useState(""),
    [loadError, setLoadError] = useState(false);
  useEffect(() => {
    if (!show || source) return;
    const controller = new AbortController();
    setLoadError(false);
    fetch(kit(g.slug) + ".demo.txt", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error();
        return response.text();
      })
      .then(setSource)
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });
    return () => controller.abort();
  }, [show, source, g.slug]);
  useEffect(() => {
    function escapeDemo(event: MessageEvent) {
      const el = modal.current;
      if (
        el?.open &&
        event.source === el.querySelector("iframe")?.contentWindow &&
        event.data === "nurai:close-example"
      )
        el.close();
    }
    window.addEventListener("message", escapeDemo);
    return () => window.removeEventListener("message", escapeDemo);
  }, []);
  const b = practical.production;
  const slides = g.slug === "presentasi-profesional-codex";
  const [values, set] = useState(g.variables),
    progress = useLocal("nurai:workflow:" + g.slug);
  const { available } = useContext(Saved);
  const vars = Object.keys(g.variables),
    invalid = vars.some((k) => !values[k].trim());
  const sections = [
    ["overview", "Ringkasan"],
    ["production", b.heading.split(" · ")[0]],
    ["files", "File proyek"],
    ["tools", "Alat & persiapan"],
    ["map", "Daftar langkah"],
    ["variables", "Sesuaikan prompt"],
    ...(g.shots ? [["shots", "Daftar adegan"]] : []),
    ["instructions", "Langkah kerja"],
    ["fixes", "Kalau ada kendala"],
    ["delivery", "Ekspor & serahkan"],
    ["advanced", "Tips lanjutan"],
    ["agent", "Instruksi agen"],
    ["sources", "Sumber"],
    ["related", "Workflow terkait"],
  ];
  const url = kit(g.slug),
    count = g.steps.filter((_, i) => progress.list.includes(String(i))).length;
  const toc = (
    <nav aria-label="Isi panduan">
      {sections.map(([id, title]) => (
        <a href={"#" + id} key={id}>
          {title}
        </a>
      ))}
    </nav>
  );
  const list = (arr: string[]) => (
    <ul className={s.list}>
      {arr.map((item, i) => (
        <li key={i}>
          {/^(ffmpeg |ffprobe |node |npm |npx )/.test(item) ? (
            <Code value={item} label="Salin perintah" />
          ) : (
            item
          )}
        </li>
      ))}
    </ul>
  );
  function prompt(text: string, name = "Lihat prompt") {
    return (
      <details className={s.prompt}>
        <summary>
          {name}
          <ChevronDown size={17} />
        </summary>
        <div>
          <span>Prompt sesuai isianmu</span>
          {invalid ? (
            <p>Lengkapi isian di bagian Sesuaikan prompt dulu.</p>
          ) : (
            <Code value={fill(text, values)} label="Salin prompt" />
          )}
          {text.includes("{{") && (
            <>
              <details>
                <summary>Templat kosong</summary>
                <Code value={text} label="Salin templat" />
              </details>
              <details>
                <summary>Contoh awal</summary>
                <Code value={fill(text, g.variables)} label="Salin contoh" />
              </details>
            </>
          )}
        </div>
      </details>
    );
  }
  const download = (
    <a className={s.primary} href={url + ".zip"} download>
      <Download size={17} />
      Unduh proyek
    </a>
  );
  return (
    <article lang="id" className={"wrap " + s.library + " " + s.reader}>
      <Link href="/pustaka/workflow/2027" className={s.back}>
        <ArrowLeft size={17} /> Semua workflow
      </Link>
      <header className={s.lead}>
        <figure>
          <div className={s.frame}>
            <Media slug={g.slug} video={video} large title={g.title} />
          </div>
          <figcaption>{g.preview}</figcaption>
        </figure>
        <div>
          <div className={s.caption}>
            <Link href={"/pustaka/workflow/2027/category/" + g.category}>
              {categories[g.category]}
            </Link>
            <Save slug={g.slug} title={g.title} />
          </div>
          <h1>{g.title}</h1>
          <p>{g.description}</p>
          <div className={s.metrics}>
            {duration(g.minutes)} aktif <b>·</b> {level[g.difficulty]} <b>·</b>{" "}
            {costName(b.access)}
          </div>
          <div className={s.buttons}>
            {demo && (
              <button
                className={s.button}
                onClick={() => {
                  setShow(true);
                  modal.current?.showModal();
                }}
              >
                {[1, 2, 3, 4, 5, 7, 22, 26, 27, 28, 36, 38, 40].includes(g.id)
                  ? "Buka latihan"
                  : [15, 16, 63].includes(g.id)
                    ? "Mainkan"
                    : "Coba demo"}{" "}
                <ArrowUpRight size={16} />
              </button>
            )}
            {download}
            <a className={s.button} href="#instructions">
              Mulai panduan
            </a>
            <a className={s.button} href={url + ".md"} download>
              Markdown
            </a>
          </div>
          {slides && (
            <div className={s.slideLinks}>
              <a href={url + "-bisnis.pdf"} download>
                PDF bisnis
              </a>
              <a href={url + "-pelajar.pdf"} download>
                PDF pelajar
              </a>
              <a href={url + "-index.html"} download>
                Editor offline
              </a>
            </div>
          )}
          {!available && <p>Simpanan hilang saat halaman dimuat ulang.</p>}
        </div>
      </header>
      {demo && (
        <dialog
          className={s.demo}
          ref={modal}
          aria-label="Contoh interaktif"
          onClose={() => setShow(false)}
        >
          <div className={s.heading}>
            <strong>Contoh interaktif</strong>
            <button className={s.button} onClick={() => modal.current?.close()}>
              Tutup demo
            </button>
          </div>
          {show && !source && (
            <p role="status">
              {loadError
                ? "Demo tidak bisa dibuka. Coba lagi atau unduh proyek."
                : "Membuka demo…"}
            </p>
          )}
          {show && source && (
            <iframe
              title={g.title}
              sandbox="allow-scripts allow-downloads"
              referrerPolicy="no-referrer"
              srcDoc={
                '<!doctype html><meta charset="utf-8">' +
                `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; form-action 'none'; base-uri 'none'"><script>document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage('nurai:close-example','*')})</script>` +
                source.replace(/<!doctype html>/i, "")
              }
            />
          )}
        </dialog>
      )}
      <details className={s.mobile}>
        <summary>
          Isi panduan <ChevronDown size={16} />
        </summary>
        {toc}
      </details>
      <div className={s.layout}>
        <aside className={s.toc}>
          <strong>Isi panduan</strong>
          {toc}
          {download}
        </aside>
        <div className={s.body}>
          <section id="overview">
            <h2>Ringkasan</h2>
            <div className={s.quickstart}>
              <h3>
                {b.access.includes("credits")
                  ? "Uji sebelum memakai kredit"
                  : "Mulai di sini"}
              </h3>
              <p>{practical.start}</p>
              <h3>Cek hasil akhir</h3>
              <p>{practical.finish}</p>
            </div>
            <dl className={s.facts}>
              {[
                ["Persiapan awal", g.setup + " menit"],
                ["Waktu pengerjaan", duration(g.minutes) + " aktif"],
                ["Pemrosesan", g.processing],
                ["Perkiraan biaya", g.cost],
                ["Langganan", g.subscriptions],
                ["Perangkat", g.hardware],
                ["Coding", g.coding ? "Perlu edit kode" : "Tanpa kode"],
                ["Bahan", g.inputs.join(", ")],
                ["Hasil", g.outputs.join(", ")],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className={s.checked}>
              <strong>
                {verification[g.status]} · {g.lastVerified}
              </strong>
              <p>{practical.proof}</p>
              <p>
                <strong>Batas uji</strong> · {practical.limit}
              </p>
              {g.tested !== practical.proof && (
                <details>
                  <summary>Catatan pengujian</summary>
                  <p>{g.tested}</p>
                </details>
              )}
            </div>
          </section>
          <Board b={b} />
          <Files b={b} url={url} />
          <section id="tools">
            <h2>Alat & persiapan</h2>
            <p>
              Buka nama alat untuk cek cara pasang, biaya, dan batas
              penggunaannya.
            </p>
            {tools.map((t) => (
              <details key={t.name} className={s.tool}>
                <summary>
                  <ToolIcon tool={t.name} />
                  {t.name}{" "}
                  <small>
                    {g.requiredTools.includes(t.name)
                      ? "Jalur utama"
                      : "Opsional"}
                  </small>
                  <ChevronDown size={16} />
                </summary>
                <a
                  href={t.url}
                  className={s.back}
                  target="_blank"
                  rel="noreferrer"
                >
                  Dokumentasi {t.name} <ArrowUpRight size={15} />
                </a>
                {list([
                  t.version,
                  t.capabilities,
                  t.pricing,
                  t.api,
                  t.export,
                  t.commercial,
                  t.regions,
                  t.hardware,
                ])}
                <p>Dicek {t.checked}</p>
                <div className={s.refs}>
                  {t.sources.map((url, i) => (
                    <a href={url} key={url} target="_blank" rel="noreferrer">
                      {new URL(url).hostname} · {i + 1}
                    </a>
                  ))}
                </div>
              </details>
            ))}
            <h3>Yang perlu disiapkan</h3>
            {list(g.prerequisites)}
            <h3>Pilihan cara kerja</h3>
            {list(g.paths)}
          </section>
          <section id="map">
            <h2>Daftar langkah</h2>
            <ol className={s.shortcuts}>
              {g.steps.map((step, i) => (
                <li key={step.title}>
                  <a href={"#step-" + (i + 1)}>{step.title}</a>
                </li>
              ))}
            </ol>
          </section>
          <section id="variables">
            <h2>Sesuaikan prompt</h2>
            <p>
              Isian akan mengubah bagian prompt yang memakai variabel. Isian
              hanya berlaku di tab ini. File unduhan tetap berisi contoh awal.
            </p>
            {slides && (
              <div className={s.buttons}>
                <button className={s.button} onClick={() => set(g.variables)}>
                  Pakai contoh bisnis
                </button>
                <button
                  className={s.button}
                  onClick={() =>
                    set({
                      PROYEK: "Statistika waktu belajar, presentasi kelas",
                      TARGET:
                        "Jelaskan rata-rata dan median lima durasi 10, 10, 10, 15, 80 menit dalam enam slide untuk teman sekelas. Gunakan pelajar.json",
                    })
                  }
                >
                  Pakai contoh pelajar
                </button>
              </div>
            )}
            <div className={s.variables}>
              {vars.map((k) => (
                <label key={k}>
                  {k.replaceAll("_", " ")}
                  <textarea
                    rows={Math.max(
                      2,
                      Math.min(6, Math.ceil(values[k].length / 34)),
                    )}
                    value={values[k]}
                    onChange={(e) => set({ ...values, [k]: e.target.value })}
                    aria-invalid={!values[k].trim()}
                    required
                  />
                </label>
              ))}
            </div>
            {invalid && (
              <p role="alert">Lengkapi kolom kosong sebelum menyalin prompt.</p>
            )}
            <div className={s.buttons}>
              <button className={s.button} onClick={() => set(g.variables)}>
                <RotateCcw size={15} />
                Kembalikan contoh
              </button>
              <CopyText
                label="Salin seluruh alur"
                disabled={invalid}
                value={fill(master(g), values)}
              />
            </div>
          </section>
          {g.shots && (
            <section id="shots">
              <h2>Daftar adegan</h2>
              <table className={s.shots}>
                <thead>
                  <tr>
                    {["Waktu", "Visual", "Kamera", "Gerak", "Suara"].map(
                      (k) => (
                        <th key={k}>{k}</th>
                      ),
                    )}
                  </tr>
                </thead>
                {g.shots.map((a, i) => (
                  <tbody key={i}>
                    <tr>
                      {[a.time, a.visual, a.camera, a.motion, a.audio].map(
                        (v, j) => (
                          <td
                            data-label={
                              ["Waktu", "Visual", "Kamera", "Gerak", "Suara"][j]
                            }
                            key={j}
                          >
                            {v}
                          </td>
                        ),
                      )}
                    </tr>
                    <tr>
                      <td colSpan={5}>
                        {prompt(a.prompt, "Prompt adegan " + (i + 1))}
                      </td>
                    </tr>
                  </tbody>
                ))}
              </table>
            </section>
          )}
          <section id="instructions">
            <h2>Langkah kerja</h2>
            <div className={s.progress}>
              <progress
                aria-label="Langkah selesai"
                value={count}
                max={g.steps.length}
              />
              {count} dari {g.steps.length} selesai
            </div>
            {progress.failed && (
              <p>
                Penyimpanan diblokir. Progres hilang saat halaman dimuat ulang.
              </p>
            )}
            {g.steps.map((step, i) => {
              const done = progress.list.includes(String(i));
              return (
                <div className={s.step} key={i} id={"step-" + (i + 1)}>
                  <h3>
                    <span>{done ? <Check size={20} /> : i + 1}</span>
                    {step.title}
                  </h3>
                  <p>{step.purpose}</p>
                  <dl className={s.facts}>
                    <div>
                      <dt>Alat</dt>
                      <dd>{step.tool}</dd>
                    </div>
                    <div>
                      <dt>Bahan</dt>
                      <dd>{step.input}</dd>
                    </div>
                  </dl>
                  <ol>
                    {step.actions.map((a, j) => (
                      <li key={j}>{a}</li>
                    ))}
                  </ol>
                  {step.command && (
                    <Code value={step.command} label="Salin perintah" />
                  )}
                  {prompt(step.prompt)}
                  <div className={s.check}>
                    <p>
                      <strong>Cek</strong> {step.check}
                    </p>
                    <p>
                      <strong>Jika gagal</strong> {step.fix}
                    </p>
                    <p>
                      <strong>Hasil tahap ini</strong> {step.output}
                    </p>
                  </div>
                  <label className={s.done}>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => progress.toggle(String(i))}
                    />
                    Langkah {i + 1} selesai
                  </label>
                </div>
              );
            })}
          </section>
          <section id="fixes">
            <h2>Kalau ada kendala</h2>
            {g.troubleshooting.map((t) => (
              <details key={t.symptom} className={s.tool}>
                <summary>
                  {t.symptom}
                  <ChevronDown size={18} />
                </summary>
                <p>{t.cause}</p>
                <p>
                  <strong>Solusi</strong> {t.fix}
                </p>
                <p>
                  <strong>Alternatif</strong> {t.fallback}
                </p>
              </details>
            ))}
          </section>
          <section id="delivery">
            <h2>Ekspor & serahkan</h2>
            {list(g.delivery)}
          </section>
          <section id="advanced">
            <h2>Tips lanjutan</h2>
            {list(g.advanced)}
          </section>
          <section id="agent">
            <h2>Instruksi agen</h2>
            <p>
              Buka folder hasil ekstraksi di aplikasi agen AI yang kamu gunakan.
              Periksa izin aksesnya, lalu tempel instruksi berikut.
            </p>
            {prompt(master(g), "Lihat instruksi lengkap")}
            <div className={s.buttons}>
              <CopyText
                label="Salin instruksi"
                value={fill(master(g), values)}
                disabled={invalid}
              />
              {download}
            </div>
          </section>
          <section id="sources">
            <h2>Sumber</h2>
            <p>
              Dicek {g.lastVerified}. Tautan dokumentasi tersedia di{" "}
              <a href="#tools">Alat & persiapan</a>.
            </p>
            {g.sources.map(({ title, url }) => (
              <a
                key={url}
                className={s.source}
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {title} <ArrowUpRight size={16} />
              </a>
            ))}
          </section>
        </div>
      </div>
      <section id="related" className={s.related}>
        <h2>Workflow terkait</h2>
        <div className={s.grid}>
          {related.map((w) => (
            <Card w={w} key={w.id} />
          ))}
        </div>
      </section>
    </article>
  );
}
