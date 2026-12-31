import fs from "node:fs";
import assert from "node:assert/strict";
import { schema } from "../../src/workflows/schema";
import { fill, prompts } from "../../src/workflows/instructions";
const ids = [...Array.from({ length: 14 }, (_, i) => i + 8), 29, 63];
const slugs = new Set(),
  texts = new Set();
for (const id of ids) {
  const root = "content/indonesia/creative/" + id + "/";
  const g = schema.parse(
    JSON.parse(fs.readFileSync(root + "guide.json", "utf8")),
  );
  assert.equal(g.id, id);
  assert(!slugs.has(g.slug));
  slugs.add(g.slug);
  const used = new Set<string>();
  for (const [i, s] of g.steps.entries()) {
    if (i) assert.equal(g.steps[i - 1].output, s.input);
    for (const m of s.prompt.matchAll(/{{([^}]+)}}/g)) used.add(m[1]);
  }
  assert.deepEqual(used, new Set(Object.keys(g.variables)));
  for (const p of prompts(g)) {
    const text = fill(p.text, g.variables);
    assert(!texts.has(text));
    assert(!text.includes("{{"));
    texts.add(text);
  }
  assert(g.related.every((x) => x !== id && x > 0 && x <= 63));
  assert(fs.statSync(root + "preview.webp").size > 5000);
  assert(fs.statSync(root + "files/index.html").size > 1000);
  console.log(
    id,
    g.slug,
    g.steps.length,
    JSON.stringify(g).split(/\s+/).length,
  );
}
console.log(
  slugs.size +
    " panduan, " +
    texts.size +
    " prompt unik termasuk instruksi agen",
);
