"use client";
import { useState, useRef } from "react";
import type { Post } from "@/studio/posts";
import { ArticleBody } from "@/studio/markdown";
const blank: Post = {
  slug: "",
  judul: "",
  deskripsi: "",
  kategori: "Explainer",
  status: "draft",
  sumber: [],
  terkait: [],
  isi: "",
};
export default function Editor({ posts }: { posts: Post[] }) {
  const [data, set] = useState(blank),
    [original, id] = useState(""),
    [list, update] = useState(posts),
    [message, notify] = useState(""),
    file = useRef<HTMLInputElement>(null),
    [preview, show] = useState("");
  function edit(p: Post) {
    set(p);
    id(p.slug);
    show("");
    if (file.current) file.current.value = "";
  }
  async function save(status: Post["status"]) {
    const form = new FormData();
    form.set("original", original);
    form.set(
      "post",
      JSON.stringify({
        ...data,
        status,
        sumber: data.sumber.filter(Boolean),
        terkait: data.terkait.filter(Boolean),
      }),
    );
    if (file.current?.files?.[0]) form.set("media", file.current.files[0]);
    const res = await fetch("/admin/save", {
      method: "POST",
      headers: { "X-Editor": "local" },
      body: form,
    });
    const p = await res.json();
    if (!res.ok) return notify(p.error);
    edit(p);
    update([p, ...list.filter((v) => v.slug !== p.slug)]);
    notify(
      status === "draft"
        ? "Draf tersimpan"
        : "Terbit lokal. Muat ulang untuk melihat artikel.",
    );
  }
  return (
    <section className="wrap section">
      <h1>Editor lokal</h1>
      <div className="split">
        <div className="editor">
          <select
            aria-label="Pilih artikel"
            value={original}
            onChange={(e) => {
              edit(list.find((p) => p.slug === e.target.value) || blank);
              notify("");
            }}
          >
            <option value="">Artikel baru</option>
            {list.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.judul}
              </option>
            ))}
          </select>
          {(
            [
              "slug",
              "judul",
              "deskripsi",
              "kategori",
              "penulis",
              "tanggal",
              "diperiksa",
              "cover",
              "alt",
              "sumber",
              "terkait",
            ] as const
          ).map((k) => (
            <label key={k}>
              {k}
              <input
                type={k === "tanggal" || k === "diperiksa" ? "date" : "text"}
                readOnly={!!original && k === "slug"}
                value={String(data[k] ?? "")}
                onChange={(e) =>
                  set({
                    ...data,
                    [k]:
                      k === "terkait" || k === "sumber"
                        ? e.target.value.split(",").map((t) => t.trim())
                        : e.target.value || null,
                  })
                }
              />
            </label>
          ))}
          <label>
            Unggah sampul
            <input
              type="file"
              ref={file}
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) =>
                show(
                  e.target.files?.[0]
                    ? URL.createObjectURL(e.target.files[0])
                    : "",
                )
              }
            />
          </label>
          <label>
            Isi Markdown
            <textarea
              rows={12}
              value={data.isi}
              onChange={(e) => set({ ...data, isi: e.target.value })}
            />
          </label>
          <div className="inline">
            <button onClick={() => save("draft")}>Simpan draf</button>
            <button className="primary" onClick={() => save("published")}>
              Terbitkan lokal
            </button>
          </div>
          <p role="status">{message}</p>
        </div>
        <article className="prose">
          <b>Pratinjau · {data.status}</b>
          <h2>{data.judul}</h2>
          {(preview || data.cover) && (
            <img src={preview || data.cover!} alt={data.alt || ""} />
          )}
          <p>{data.deskripsi}</p>
          <ArticleBody text={data.isi} />
        </article>
      </div>
    </section>
  );
}
