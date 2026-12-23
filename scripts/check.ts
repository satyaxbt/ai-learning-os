import { simulate } from "../src/studio/practice/activities";
import { samples } from "../src/studio/samples";
import { promptFor } from "../src/studio/prompt-book";
import { directory } from "../src/studio/directory";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  beginner,
  catalog,
  articles,
  units,
  library,
} from "../src/studio/catalog";
import { search, kinds } from "../src/studio/model";
import { blogPosts } from "../src/data/blog";
import { courseModules } from "../src/data/curriculum";
import { schema, encode, decode } from "../src/studio/posts";
import seed from "../src/studio/resources.json";
import sitemap from "../src/app/sitemap";
assert.equal(units.length, 6);
const lessons = beginner.flatMap((m) => m.lessons);
assert.equal(lessons.length, 23);
assert.equal(new Set(lessons.map((l) => l.code)).size, lessons.length);
let combinations = 0;
for (const lesson of lessons.filter((l) => l.code !== "M1.1")) {
  const { code } = lesson,
    init = simulate(code, []);
  assert(!init.solved);
  const choices = init.controls.reduce<number[][]>(
    (states, { max }) =>
      states.flatMap((state) =>
        Array.from({ length: max + 1 }, (_, n) => [...state, n]),
      ),
    [[]],
  );
  let solutions = 0;
  for (const choice of choices) {
    const result = simulate(code, choice);
    assert.deepEqual(result.positions, choice);
    assert(result.output && !/undefined|NaN/.test(result.output), code);
    if (result.solved) solutions++;
  }
  assert(solutions > 0, code);
  combinations += choices.length;
}
console.log(combinations, "interactive states");
const repos = directory.filter((c) => c.type === "Repo");
assert.equal(new Set(repos.map((c) => c.url)).size, 15);
assert(repos.every((c) => new URL(c.url!).hostname === "github.com"));
assert.equal(new Set(catalog.map((c) => c.id)).size, catalog.length);
assert.equal(new Set(catalog.map((c) => c.href)).size, catalog.length);
assert.equal(catalog.filter((c) => c.home).length, 6);
assert(!catalog.some((c) => c.draft));
for (const c of catalog) {
  assert(
    fs.existsSync(
      "public" + (c.art.startsWith("/") ? c.art : "/studio/" + c.art + ".webp"),
    ),
    c.id,
  );
  assert(!("template" in c || "prompt" in c));
}
for (const [query, name] of [
  ["github video editly", "Editly"],
  ["repo pilihan lokal", "Ollama"],
  ["mcp blender", "Blender MCP"],
  ["editing agent", "HyperFrames"],
  ["agent tools", "Repomix"],
  ["personal agent dot", "OpenAI dots"],
  ["personal agent duet", "Claude Duet"],
  ["grok bot", "Grok Bot"],
  ["muse", "Meta Muse"],
]) {
  assert(
    search(directory, query).some((c) => c.title === name),
    query,
  );
}
for (const c of directory) {
  assert(c.url && new URL(c.url).protocol === "https:");
  assert(!c.url.includes("skills.sh"));
  assert(c.category && c.publisher && c.summary);
}
for (const c of library.filter((c) => c.type === "Prompt")) {
  const prompt = promptFor(c.id);
  assert(prompt, c.id);
  assert(
    prompt.text.startsWith("Kamu adalah ") && prompt.text.length > 750,
    c.id,
  );
  assert(Object.keys(prompt.values).length > 0);
  for (const v of Object.keys(prompt.values))
    assert(prompt.text.includes("[" + v + "]"), c.id + " " + v);
}
for (const [id, fields] of Object.entries(samples))
  assert.deepEqual(
    Object.keys(fields).sort(),
    Object.keys(promptFor(id)!.values).sort(),
  );
for (const k of kinds) assert(library.some((c) => c.type === k));
for (const r of seed) {
  if (r.template)
    assert.deepEqual(
      [...r.template.matchAll(/\[(.*?)\]/g)].map((m) => m[1]).sort(),
      Object.keys(r.values!).sort(),
    );
  if (r.url) assert.equal(new URL(r.url).protocol, "https:");
}
for (const b of blogPosts)
  if (b.relatedModuleSlug)
    assert(
      courseModules.some((m) => m.slug === b.relatedModuleSlug),
      b.slug,
    );
for (const [q, id] of Object.entries({
  "foto jualan jadi video": "ugc",
  "bikin konten ugc": "ugc",
  UGC: "ugc",
  "jurnal buat bab 2": "jurnal",
  "edit video hp": "edit",
  "edit video di hp": "edit",
  "belajar dari nol": library[0].id,
  "cara belajar ai": library[0].id,
  "teknik feynman": "blog/teknik-feynman-buat-belajar-pakai-ai",
}))
  assert.equal(search(catalog, q)[0]?.id, id, q);
assert(search(catalog, "promt").length > 4);
assert.equal(search(catalog, "zzxy").length, 0);
assert.equal(search(catalog, "").length, catalog.length);
const fixture = {
  judul: "Uji",
  slug: "contoh-qa",
  deskripsi: "Uji artikel",
  kategori: "Tutorial",
  isi: "Isi contoh",
  status: "published",
};
assert(!schema.safeParse(fixture).success);
const valid = schema.parse({
  ...fixture,
  penulis: "Uji",
  tanggal: "2026-01-01",
});
assert.deepEqual(decode(encode(valid)), valid);
for (const invalid of [
  { tanggal: "2026-02-31" },
  { slug: "../test" },
  { sumber: ["javascript:alert()"] },
  { terkait: ["missing-resource"] },
])
  assert(!schema.safeParse({ ...valid, ...invalid }).success);
assert(sitemap().every((u) => !u.url.includes("/admin")));
console.log(
  catalog.length,
  "items,",
  articles.length,
  "articles,",
  sitemap().length,
  "canonical URLs",
);
