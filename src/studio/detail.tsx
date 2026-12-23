import { notFound } from "next/navigation";
import Link from "next/link";
import fs from "node:fs";
import { library } from "./catalog";
import { Photo, Save } from "./controls";
import { Prompt, CopyButton } from "./reader";
import seed from "./resources.json";
import { promptTemplates } from "@/data/prompts";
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
    p = promptTemplates.find((s) => s.slug === id),
    w = workflowPlaybooks.find((s) => "workflow-" + s.slug === id);
  const text = r?.template || p?.template || w?.testPrompt;
  const values: Record<string, string> = p
    ? Object.fromEntries(
        p.variables.map((v) => [
          v,
          "Isi " + v.toLowerCase().replaceAll("_", " "),
        ]),
      )
    : r?.values
      ? Object.fromEntries(Object.entries(r.values).filter(([, v]) => v))
      : {};
  const steps = r?.steps || w?.steps.map((s) => s.title + " — " + s.detail);
  const file = r?.file
    ? fs.readFileSync("content/cek-catatan/SKILL.md", "utf8")
    : "";
  return (
    <section className="wrap section">
      <div className="row">
        <Link href="/pustaka">← Pustaka</Link>
        <Save id={c.id} />
      </div>
      <div className="split">
        <figure>
          <Photo art={c.art} alt={c.title} />
          <figcaption>Ilustrasi · {c.type}</figcaption>
        </figure>
        <article className="prose">
          <small className="blue">{c.type}</small>
          <h1>{c.title}</h1>
          {r?.url && (
            <>
              <p>{r.guide}</p>
              <a className="primary" href={r.url}>
                Buka NotebookLM ↗
              </a>
            </>
          )}
          {file && (
            <>
              <p>
                Skill agent ini berisi petunjuk untuk memeriksa ringkasan
                terhadap catatanmu. Sumber NuraiLabs.
              </p>
              <p>
                <b>Izin</b> · {r?.permissions}
              </p>
              <p>
                Baca instruksinya dulu. Simpan sebagai cek-catatan/SKILL.md di
                direktori skill aplikasi yang mendukungnya. Pilih cek-catatan
                dan berikan catatan serta ringkasan. Hapus folder itu untuk
                mencabutnya.
              </p>
              <pre>{file}</pre>
              <CopyButton text={file} label="Salin SKILL.md" />
            </>
          )}
          {steps && (
            <>
              <p>{w?.summary}</p>
              {w && <p>Bahan · {w.inputsNeeded.join(", ")}</p>}
              <ol>
                {steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <h2>Contoh hasil</h2>
              <p>{r?.example || w?.expectedOutput}</p>
              {w && (
                <ul>
                  {w.testChecklist.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </>
          )}
          {p && (
            <>
              <p>{p.whenToUse}</p>
              <p>{p.goodOutputSign}</p>
            </>
          )}
          {text && (
            <>
              {!!Object.keys(values).length && (
                <p>
                  Bahan yang perlu kamu siapkan ·{" "}
                  {Object.keys(values).join(", ").replaceAll("_", " ")}
                  {id === "jurnal"
                    ? " dan PDF jurnal"
                    : id === "kucing" || id === "ugc"
                      ? " dan foto milikmu"
                      : ""}
                  .
                </p>
              )}
              <Prompt text={text} values={values} />
              <small>Isi hanya di perangkat ini. Hindari data pribadi.</small>
            </>
          )}
        </article>
      </div>
    </section>
  );
}
