import fs from "node:fs";
import assert from "node:assert/strict";
const base = process.env.BASE_URL || "http://127.0.0.1:3211";
const get = (path) => fetch(new URL(path, base));
const paths = new Set([
  "/",
  "/glossary",
  "/prompts",
  "/workflows",
  "/tersimpan",
  "/robots.txt",
]);
for (const [, url] of (await (await get("/sitemap.xml")).text()).matchAll(
  /<loc>([^<]+)<\/loc>/g,
))
  paths.add(new URL(url).pathname);
assert(paths.size > 100);
const queue = [...paths],
  links = new Set();
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const path = queue.pop(),
        response = await get(path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert(!html.includes("content/drafts/"));
      for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g))
        links.add(href);
    }
  }),
);
for (const path of links)
  if (!paths.has(path)) assert.equal((await get(path)).status, 200, path);
for (const path of [
  "/admin",
  "/belajar/pemula/m01/m01-l01",
  "/not-a-real-page",
  "/contoh/m04-l01",
])
  assert.equal((await get(path)).status, 404, path);
assert.equal(
  (await fetch(base + "/admin/save", { method: "POST" })).status,
  403,
);
const local = [];
if (fs.existsSync(".review/modules.json"))
  for (const m of JSON.parse(fs.readFileSync(".review/modules.json")))
    for (const l of m.lessons) if (l.prompt) local.push(l.prompt);
if (fs.existsSync(".review/first-lesson.md"))
  local.push(
    fs.readFileSync(".review/first-lesson.md", "utf8").split(/\r?\n/)[12],
  );
if (fs.existsSync("content/drafts"))
  for (const f of fs
    .readdirSync("content/drafts")
    .filter((f) => f.endsWith(".md") && !fs.existsSync("content/blog/" + f)))
    local.push("/blog/" + f.slice(0, -3));
for (const dir of [".next/server", ".next/static"])
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (!/\.(js|map|html|rsc|json|body)$/.test(file)) continue;
    const data = fs.readFileSync(dir + "/" + file, "utf8");
    if (file.endsWith(".nft.json"))
      assert(
        !/\.review\/|content\/drafts\//.test(data),
        "Private file in trace " + file,
      );
    assert(!local.some((s) => data.includes(s)), file);
  }
console.log(
  paths.size,
  "routes,",
  links.size,
  "internal link targets, write lock, 404s and draft exclusion OK",
);
