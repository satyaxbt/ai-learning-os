import { samples } from "./samples";
import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "node:fs";
import { library, modules } from "./catalog";
import { Save } from "./controls";
import { Prompt, CopyButton } from "./reader";
import { Banner } from "./banner";
import { promptFor } from "./prompt-book";
import seed from "./resources.json";
import { workflowPlaybooks } from "@/data/workflows";
export const details = library.filter(
  (c) => !c.url && (c.href.startsWith("/pustaka/") || c.type === "Prompt"),
);
export function Detail({
  id,
  promptOnly = false,
}: {
  id: string;
  promptOnly?: boolean;
}) {
  const c =
      details.find(
        (c) => c.id === id && (!promptOnly || c.type === "Prompt"),
      ) || notFound(),
    r = seed.find((s) => s.id === id),
    p = promptFor(id),
    w = workflowPlaybooks.find((s) => "workflow-" + s.slug === id),
    moduleCard =
      w && modules.find((m) => m.id === "course/" + w.relatedModuleSlug);
  const file = r?.file
    ? fs.readFileSync("content/cek-catatan/SKILL.md", "utf8")
    : "";
  return (
    <article className="wrap section prose">
      <div className="row">
        <Link href={p ? "/prompt-lab" : "/pustaka/" + c.type.toLowerCase()}>
          ← {p ? "Prompt Lab" : c.type}
        </Link>
        <Save id={c.id} />
      </div>
      <small className="blue">
        {[c.category, c.level, w && w.estimatedMinutes + " menit"]
          .filter(Boolean)
          .join(" · ")}
      </small>
      <h1>{c.title}</h1>
      {!p && <Banner card={c} />}
      <p>{c.summary}</p>
      {p && (
        <>
          <small>
            Isian tetap di halaman ini. Samarkan data pribadi sebelum menyalin
            prompt.
            {id === "jurnal"
              ? " Lampirkan PDF di aplikasi AI tujuan."
              : ["ugc", "kucing", "video"].includes(id)
                ? " Lampirkan foto di aplikasi AI tujuan."
                : ""}
          </small>
          <Prompt {...p} expanded sample={samples[id]} />
        </>
      )}
      {r?.url && (
        <a className="primary" href={r.url}>
          Buka NotebookLM ↗
        </a>
      )}
      {file && (
        <>
          <p>
            Skill dari NuraiLabs ini membantu memeriksa ringkasan terhadap
            catatanmu.
          </p>
          <p>
            <b>Izin</b> · {r?.permissions}
          </p>
          <p>
            Baca instruksinya dulu. Simpan sebagai cek-catatan/SKILL.md di
            direktori skill aplikasi yang mendukungnya. Pilih cek-catatan dan
            berikan catatan serta ringkasan. Hapus folder itu untuk mencabutnya.
          </p>
          <pre>{file}</pre>
          <CopyButton text={file} label="Salin SKILL.md" />
        </>
      )}
      {w && (
        <>
          <h2>Siapkan dulu</h2>
          <ul>
            {w.inputsNeeded.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {w.steps.map((s) => (
            <section key={s.step}>
              <h2>
                {s.step}. {s.title}
              </h2>
              <p>{s.detail}</p>
              {s.toolHint && <small>Alat bantu · {s.toolHint}</small>}
            </section>
          ))}
          <h2>{w.promptTitle}</h2>
          <Prompt text={w.testPrompt} />
          <h2>Hasil yang diharapkan</h2>
          <p>{w.expectedOutput}</p>
          <h2>Cek sebelum dipakai</h2>
          <ul>
            {w.testChecklist.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {moduleCard && (
            <Link href={moduleCard.href}>Buka modul {moduleCard.title} →</Link>
          )}
        </>
      )}
      {r?.steps && (
        <>
          <h2>Langkah kerja</h2>
          <ol>
            {r.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <h2>Contoh hasil</h2>
          <p>{r.example}</p>
          <Link
            href={
              id === "edit" ? "/prompt-lab/clip" : "/pustaka/tools?topik=Audio"
            }
          >
            {id === "edit"
              ? "Pilih cuplikan dari transkrip"
              : "Cari alat untuk mengolah audio"}{" "}
            →
          </Link>
        </>
      )}
    </article>
  );
}
