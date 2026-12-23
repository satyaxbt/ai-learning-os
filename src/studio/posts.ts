import { directory } from "./directory";
import ideas from "@/data/ideas.json";
import fs from "node:fs";
import { parse, stringify } from "yaml";
import { z } from "zod";
import { local } from "./review";
import { blogPosts } from "@/data/blog";
import seed from "./resources.json";
import { workflowPlaybooks } from "@/data/workflows";
import { promptTemplates } from "@/data/prompts";
export const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const date = z.iso.date().nullish();
const url = z.url({ protocol: /^https?$/ });
const ids = new Set([
  ...[...ideas, ...directory].map((c) => c.id),
  ...seed.filter((c) => !c.lesson).map((c) => c.id),
  ...workflowPlaybooks.map((w) => "workflow-" + w.slug),
  ...promptTemplates.map((p) => p.slug),
]);
export const schema = z
  .object({
    slug,
    judul: z.string().trim().min(1),
    deskripsi: z.string().trim().min(1),
    kategori: z.string().trim().min(1),
    penulis: z.string().trim().nullish(),
    status: z.enum(["draft", "published"]),
    tanggal: date,
    diperiksa: date,
    cover: z
      .string()
      .regex(/^\/media\/[a-zA-Z0-9_-]+\.(png|webp|jpg)$/)
      .nullish(),
    alt: z.string().trim().nullish(),
    sumber: z.array(url).default([]),
    terkait: z.array(slug).default([]),
    isi: z.string().trim().min(1),
  })
  .superRefine((v, ctx) => {
    function fail(message: string) {
      ctx.addIssue({ code: "custom", message });
    }
    if (v.status === "published" && (!v.penulis || !v.tanggal))
      fail("Isi penulis dan tanggal terbit.");
    if (v.cover && !v.alt) fail("Tulis deskripsi gambar.");
    if (v.terkait.some((id) => !ids.has(id)))
      fail("Periksa slug pustaka terkait.");
    if (blogPosts.some((b) => b.slug === v.slug))
      fail("Slug dipakai artikel lama.");
    for (const [, href] of v.isi.matchAll(/\]\(([^)]*)\)/g))
      if (
        !url.safeParse(href).success &&
        !/^\/media\/[\w-]+\.(png|webp|jpg)$/.test(href)
      )
        fail("Gunakan tautan HTTP(S) atau media lokal.");
  });
export type Post = z.infer<typeof schema>;
export function encode({ isi, ...meta }: Post) {
  return "---\n" + stringify(meta) + "---\n" + isi + "\n";
}
export function decode(content: string) {
  const parts = content
    .replaceAll("\r", "")
    .match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/);
  if (!parts) throw Error("Metadata Markdown tidak lengkap.");
  return schema.parse({
    ...parse(parts[1], { maxAliasCount: 0 }),
    isi: parts[2],
  });
}
export function posts() {
  const data = new Map<string, Post>();
  for (const dir of local ? ["blog", "drafts"] : ["blog"]) {
    const root = "content/" + dir;
    if (!fs.existsSync(root)) continue;
    for (const file of fs.readdirSync(root).filter((f) => f.endsWith(".md"))) {
      const p = decode(fs.readFileSync(root + "/" + file, "utf8"));
      if (p.slug + ".md" !== file) throw Error("Slug tidak cocok " + file);
      if (!local && p.status !== "published") continue;
      if (dir === "blog" && p.status !== "published")
        throw Error("Pindahkan draf ke content/drafts");
      if (p.cover && dir === "blog" && !fs.existsSync("public" + p.cover))
        throw Error("Sampul tidak ditemukan");
      data.set(p.slug, p);
    }
  }
  return Array.from(data.values()).sort((a, b) =>
    (b.tanggal || "").localeCompare(a.tanggal || ""),
  );
}
