import fs from "node:fs";
const out = [];
const ids = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 29];
async function inspect() {
  while (ids.length) {
    const id = ids.shift(),
      g = JSON.parse(
        fs.readFileSync(
          "content/indonesia/creative/" + id + "/guide.json",
          "utf8",
        ),
      ),
      url = "https://www.nurailabs.xyz/pustaka/workflow/2027/" + g.slug;
    try {
      const r = await fetch(url);
      const page = (await r.text()).replaceAll(
        /<script[\s\S]*?<\/script>/g,
        "",
      );
      const texts = [
        ...page.matchAll(/<(h1|h2|h3)\b[^>]*>([\s\S]{0,500}?)<\/\1>/g),
      ]
        .map((m) => m[2].replaceAll(/<[^>]*>/g, "").trim())
        .slice(0, 18);
      out.push({
        id,
        url,
        status: r.status,
        title: texts[0],
        headings: texts.slice(1),
      });
      console.log(id, r.status, texts[0]);
    } catch (e) {
      console.log(id, e.message);
    }
  }
}
await Promise.all([inspect(), inspect(), inspect()]);
fs.writeFileSync(
  "research/id-creative/live-before.json",
  JSON.stringify(
    out.sort((a, b) => a.id - b.id),
    null,
    2,
  ),
);
