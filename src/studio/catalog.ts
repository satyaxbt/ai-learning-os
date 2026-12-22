import { courseModules } from "@/data/curriculum";
import { blogPosts } from "@/data/blog";
import { promptTemplates } from "@/data/prompts";
import { workflowPlaybooks } from "@/data/workflows";
import { glossaryTerms } from "@/data/glossary";
import seed from "./resources.json";
import { artFor, type Card, type Unit } from "./model";
import { drafts } from "./review";

export const beginner = courseModules.filter(
  (m) => m.level === "Pemula" && m.slug !== "always-on-agents",
);
export const legacy: Unit[] = courseModules.map((m) => ({
  id: m.slug,
  title: m.title,
  lessons: m.lessons.map((l) => ({
    id: m.slug + "/" + l.slug,
    title: l.title,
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
    title: b.title,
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
  title: m.title,
  type: "Modul",
  tags: m.level + " " + m.track,
  art: artFor(m.title),
  href: "/course/" + m.slug,
  summary: m.description,
}));
export const tutorials = legacy
  .flatMap((m) => m.lessons)
  .concat(review.length ? units.flatMap((m) => m.lessons) : []);
const resources: Card[] = seed.map((r) => {
  const lesson =
    r.lesson &&
    (review.length
      ? tutorials.find((c) => c.id === r.lesson)
      : legacy.find(
          (m) =>
            m.id ===
            (r.id === "kenalan" ? "mulai-dari-nol" : "genai-visual-audio"),
        )?.lessons[0]);
  return {
    id: lesson ? lesson.id : r.id,
    title:
      lesson && !review.length && r.id === "gerak"
        ? "Kenali gambar, audio, dan video AI"
        : r.title,
    type: r.type,
    art:
      ({ jurnal: "peta", ugc: "gerak" } as Record<string, string>)[r.id] ||
      r.id,
    href: lesson ? lesson.href : "/pustaka/" + r.id,
    home: r.home,
    tags: r.tags + (lesson ? " " + lesson.title : ""),
    draft: !!lesson && lesson.draft,
  };
});
export const library: Card[] = [
  ...resources,
  ...promptTemplates.map((p) => ({
    id: p.slug,
    title: p.title,
    href: "/pustaka/" + p.slug,
    type: "Prompt",
    tags: p.category,
    art: artFor(p.category + " " + p.title),
  })),
  ...workflowPlaybooks.map((w) => ({
    id: "workflow-" + w.slug,
    title: w.title,
    href: "/pustaka/workflow-" + w.slug,
    type: "Workflow",
    tags: w.category,
    art: artFor(w.title),
  })),
  ...tutorials.filter((t) => !resources.some((r) => r.id === t.id)),
];
export const catalog = [...library, ...articles, ...modules, ...terms];
export const siteURL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nurailabs.xyz";
export const meta = (title: string, href: string, description?: string) => ({
  title,
  alternates: { canonical: href },
  ...(description ? { description } : {}),
});
