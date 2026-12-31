import { workflowCards } from "../workflows/catalog";
import { directory } from "./directory";
import headings from "@/data/headings.json";
import ideas from "@/data/ideas.json";
import { courseModules } from "@/data/curriculum";
import { blogPosts } from "@/data/blog";
import { promptTemplates } from "@/data/prompts";
import { workflowPlaybooks } from "@/data/workflows";
import { glossaryTerms } from "@/data/glossary";
import seed from "./resources.json";
import { artFor, type Card, type Unit } from "./model";
import { drafts } from "./review";

const labels: Record<string, string> = headings;
export const heading = (key: string, fallback: string) =>
  (labels[key] || fallback).replace(/\.+$/, "");
const descriptions: Record<string, string> = {
  "mulai-dari-nol":
    "Coba percakapan pertama, pilih fitur yang cocok, dan cek jawaban AI sebelum kamu pakai.",
  "fondasi-llm":
    "Kenali cara AI menyusun jawaban dan kenapa jawaban yang meyakinkan bisa keliru.",
  "context-engineering":
    "Latihan memberi contoh, batasan, dan bahan bacaan supaya AI paham maksudmu.",
  "always-on-agents":
    "Rancang tugas rutin untuk agen AI dan tentukan kapan ia perlu minta izin.",
  "kerja-harian-riset":
    "Olah catatan rapat, bandingkan sumber, lalu ubah temuan jadi tulisan.",
  "genai-visual-audio":
    "Mulai dari satu ide visual, lalu arahkan gaya, suara, dan gerakannya.",
  "tools-workflow-automation":
    "Pilih tugas yang bisa diulang dan tentukan bagian yang tetap perlu kamu cek.",
  "structured-outputs-tools":
    "Atur bentuk jawaban AI supaya bisa dibaca dan dipakai aplikasi lain.",
  "rag-knowledge-base":
    "Siapkan dokumen, cari potongan yang relevan, lalu cek sumber tiap jawaban.",
  "mcp-protocol":
    "Pelajari cara kerja koneksi MCP dan cara membatasi akses ke data.",
  "agent-skills-instructions":
    "Pisahkan aturan proyek dari petunjuk yang hanya dipakai untuk tugas tertentu.",
  "agentic-coding":
    "Ubah ide jadi spesifikasi, periksa perubahan kode, lalu uji hasilnya.",
  "multi-agent-browser":
    "Bagi tugas antaragen dan batasi tindakan yang boleh dilakukan di browser.",
  "eval-production-safety":
    "Buat contoh uji untuk menemukan kesalahan yang sering berulang.",
  "ai-untuk-bisnis":
    "Cari proses yang menyita waktu dan ukur dampak otomatisasinya.",
  "portfolio-case-study":
    "Ceritakan masalah, keputusan, dan hasil proyekmu lewat studi kasus.",
};
export const beginner = courseModules.filter(
  (m) => m.level === "Pemula" && m.slug !== "always-on-agents",
);
export const legacy: Unit[] = courseModules.map((m) => ({
  id: m.slug,
  title: heading("modul/" + m.slug, m.title),
  lessons: m.lessons.map((l) => ({
    id: m.slug + "/" + l.slug,
    title: heading("baca/" + m.slug + "/" + l.slug, l.title),
    category: m.track,
    level: m.level,
    type: "Tutorial",
    art: artFor(l.title),
    href: "/course/" + m.slug + "/" + l.slug,
    summary: l.summary,
    tags: m.title,
  })),
}));
export const review = drafts();
export const units: Unit[] = review.length
  ? review.map((m, i) => ({
      id: m.id,
      title: m.title,
      lessons: m.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        type: "Tutorial",
        art: ["chat", "kenalan", "cek", "peta", "kucing", "pulau"][i],
        href: "/belajar/pemula/" + m.id + "/" + l.id,
        summary: l.explanation,
        tags: m.title,
        draft: true,
      })),
    }))
  : legacy.filter((m) => beginner.some((b) => b.slug === m.id));
import { posts } from "./posts";
export const articles: Card[] = [
  ...posts().map((p) => ({
    id: "blog/" + p.slug,
    title: p.judul,
    type: "Blog",
    category: p.kategori,
    href: "/blog/" + p.slug,
    art: p.cover || artFor(p.judul),
    draft: p.status === "draft",
    summary: p.deskripsi,
  })),
  ...blogPosts.map((b) => ({
    id: "blog/" + b.slug,
    title: heading("blog/" + b.slug, b.title),
    type: "Blog",
    category: b.category,
    href: "/blog/" + b.slug,
    art: artFor(b.title),
    tags: b.tags.join(" "),
    summary: b.summary,
  })),
];
export const terms: Card[] = glossaryTerms.map((g) => ({
  id: "term/" + g.slug,
  title: g.term,
  type: "Glosarium",
  category: g.category,
  tags: g.slug.replaceAll("-", " "),
  href: "/glosarium?q=" + encodeURIComponent(g.term) + "#" + g.slug,
  art: artFor(g.term),
  summary: g.definition,
}));
export const modules: Card[] = courseModules.map((m) => ({
  id: "course/" + m.slug,
  title: heading("modul/" + m.slug, m.title),
  level: m.level,
  category: m.track,
  count: m.lessons.length,
  type: "Modul",
  tags: m.level + " " + m.track,
  art: artFor(m.title),
  href: "/course/" + m.slug,
  summary: descriptions[m.slug] || m.description,
}));
export const tutorials = legacy
  .flatMap((m) => m.lessons)
  .concat(review.length ? units.flatMap((m) => m.lessons) : []);
const resources: Card[] = seed.map((r) => {
  const lesson = !r.lesson
    ? undefined
    : review.length
      ? tutorials.find((c) => c.id === r.lesson)
      : legacy.find(
          (m) =>
            m.id ===
            (r.id === "kenalan" ? "mulai-dari-nol" : "genai-visual-audio"),
        )?.lessons[0];
  return {
    id: lesson ? lesson.id : r.id,
    title: lesson?.title || (r.id === "peta" ? "NotebookLM" : r.title),
    level:
      lesson?.level ||
      (r.type === "Prompt" || r.type === "Workflow" ? "Pemula" : undefined),
    category:
      lesson?.category ||
      (
        {
          jurnal: "Kuliah",
          peta: "Riset",
          cek: "Dokumen",
          podcast: "Audio",
          edit: "Editing video",
        } as Record<string, string>
      )[r.id] ||
      "GenAI Kreatif",
    summary:
      lesson?.summary ||
      r.guide ||
      (
        {
          podcast: "Siapkan naskah obrolan dua pembicara dari catatanmu.",
          edit: "Dari rekaman mentah sampai potongan siap unggah, langsung di ponsel.",
          cek: "Bandingkan ringkasan dengan catatan aslinya.",
          jurnal: "Cek metode, sampel, dan temuan dari beberapa PDF.",
          ugc: "Susun tiga adegan video iklan pendek.",
          kucing: "Bikin versi miniatur dari foto hewan peliharaanmu.",
          pulau: "Jelaskan satu proses lewat gambar buku pop-up.",
        } as Record<string, string>
      )[r.id],
    type: r.type,
    art:
      ({ jurnal: "peta", ugc: "gerak" } as Record<string, string>)[r.id] ||
      r.id,
    href: lesson
      ? lesson.href
      : (r.type === "Prompt" ? "/prompt-lab/" : "/pustaka/") + r.id,
    home: r.home,
    tags: r.tags + " " + r.title + (lesson ? " " + lesson.title : ""),
    draft: !!lesson && lesson.draft,
  };
});
export const library: Card[] = [
  ...resources,
  ...directory,
  ...ideas.map((p) => ({
    id: p.id,
    title: p.title,
    href: "/prompt-lab/" + p.id,
    type: "Prompt",
    level: ["bug", "game", "pitch", "clip"].includes(p.id)
      ? "Menengah"
      : "Pemula",
    summary: p.desc,
    category:
      (
        {
          Kerja: "Kerja Harian",
          Video: "GenAI Kreatif",
          Kreatif: "GenAI Kreatif",
          Engineering: "Coding & Review",
          Game: "Coding & Review",
        } as Record<string, string>
      )[p.cat] || p.cat,
    tags: p.tags,
    art: artFor(p.title),
  })),
  ...promptTemplates.map((p) => ({
    id: p.slug,
    title: heading("lab/" + p.slug, p.title),
    category: p.category,
    level: p.level,
    summary: p.whenToUse,
    href: "/prompt-lab/" + p.slug,
    type: "Prompt",
    tags: p.category + " " + p.title + " " + p.variables.join(" "),
    art: artFor(p.category + " " + p.title),
  })),
  ...workflowPlaybooks.map((w) => ({
    id: "workflow-" + w.slug,
    title: heading("alur/" + w.slug, w.title),
    category: w.category,
    level: w.level,
    summary: w.summary,
    href: "/pustaka/workflow-" + w.slug,
    type: "Workflow",
    tags: w.category,
    art: artFor(w.title),
  })),
  ...tutorials.filter((t) => !resources.some((r) => r.id === t.id)),
];
export const catalog = [
  ...library,
  ...articles,
  ...modules,
  ...terms,
  ...workflowCards,
];
export const siteURL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurailabs.xyz";
export const meta = (title: string, href: string, description?: string) => ({
  title,
  alternates: { canonical: href },
  ...(description ? { description } : {}),
});
