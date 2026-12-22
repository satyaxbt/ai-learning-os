"use client";
import { useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { Grid, Index, Saved, Save, Tabs, Photo } from "./controls";
import { kinds, search } from "./model";
import type { GlossaryTerm } from "@/data/types";
export function Browse({
  title,
  terms,
}: {
  title: string;
  terms?: GlossaryTerm[];
}) {
  const query = useSearchParams(),
    path = usePathname(),
    router = useRouter(),
    cards = useContext(Index),
    saved = useContext(Saved);
  const blog = title === "Blog",
    book = title === "Tersimpan",
    all = title === "Jelajah",
    old = path === "/prompts" || path === "/workflows";
  const [removed, undo] = useState(""),
    previous = useRef(saved.ids);
  useEffect(() => {
    const missing = previous.current.find((id) => !saved.ids.includes(id));
    if (missing) undo(missing);
    previous.current = saved.ids;
  }, [saved.ids]);
  useEffect(() => {
    if (old) {
      const slug = location.hash.slice(1),
        target = cards.find(
          (c) => c.id === (path === "/prompts" ? "" : "workflow-") + slug,
        );
      if (slug && target) location.replace(target.href);
    }
  }, [cards, old, path, router]);
  const list = book
    ? saved.ids.flatMap((id) => cards.filter((c) => c.id === id))
    : cards.filter(
        (c) =>
          all ||
          (blog
            ? c.type === "Blog"
            : terms
              ? c.type === "Glosarium"
              : old
                ? c.type === title
                : kinds.includes(c.type)),
      );
  const q = query.get("q") || "",
    sort = query.get("urut") === "az",
    type = query.get("jenis") || "Semua",
    options =
      blog || terms
        ? Array.from(new Set(list.map((c) => c.category!)))
        : all || book
          ? [...kinds, "Modul", "Blog", "Glosarium"]
          : kinds;
  const result = search(
    list.filter(
      (c) => type === "Semua" || (blog || terms ? c.category : c.type) === type,
    ),
    q,
  );
  if (sort) result.sort((a, b) => a.title.localeCompare(b.title, "id"));
  function change(key: string, value: string) {
    const params = new URLSearchParams(query);
    if (value && value !== "Semua") params.set(key, value);
    else params.delete(key);
    window.history.replaceState(null, "", path + "?" + params);
  }
  const featured = blog && !q && type === "Semua" && !sort && result[0];
  return (
    <section className="wrap section">
      <h1>{title}</h1>
      {book && (
        <p role="status">
          {saved.available
            ? "Hanya tersimpan di perangkat ini."
            : "Penyimpanan diblokir. Pilihan berlaku selama sesi ini."}{" "}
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
      <div className="tools">
        <input
          className="field"
          type="search"
          value={q}
          onChange={(e) => change("q", e.target.value)}
          aria-label="Cari"
          placeholder={"Cari di " + title}
        />
        <select
          aria-label="Urutan"
          value={sort ? "az" : ""}
          onChange={(e) => change("urut", e.target.value)}
        >
          <option value="">Relevansi</option>
          <option value="az">A – Z</option>
        </select>
      </div>
      {!old && (
        <Tabs
          options={options}
          selected={type}
          change={(t) => change("jenis", t)}
        />
      )}
      <p className="count" role="status">
        {result.length} hasil
      </p>
      {!result.length && (
        <div className="box">
          {book && !list.length ? (
            <Link href="/jelajah">Belum ada simpanan. Jelajah ide →</Link>
          ) : (
            <>
              <p>Cek ejaan atau coba kata yang lebih pendek.</p>
              <button
                onClick={() => window.history.replaceState(null, "", path)}
              >
                Hapus filter
              </button>{" "}
              · <Link href="/jelajah?q=video">Cari video</Link> ·{" "}
              <Link href="/jelajah?q=prompt">Cari prompt</Link>
            </>
          )}
        </div>
      )}
      {featured && (
        <Link className="feature" href={featured.href}>
          <Photo art={featured.art} />
          <div>
            <small className="blue">
              {featured.draft ? "Draf · " : ""}
              {featured.category}
            </small>
            <h2>{featured.title}</h2>
          </div>
        </Link>
      )}
      {terms ? (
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
      ) : (
        <Grid items={featured ? result.slice(1) : result} />
      )}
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
      aria-label="Detail pustaka"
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
