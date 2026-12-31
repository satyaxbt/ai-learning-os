import fs from "node:fs";
import assert from "node:assert/strict";
const dir = "research/",
  teams = ["flagship", "motion", "systems", "creative"];
function read(file) {
  return JSON.parse(
    fs.readFileSync(dir + file + ".json", "utf8").replace(/^\uFEFF/, ""),
  );
}
function save(file, data) {
  fs.writeFileSync(dir + file + ".json", JSON.stringify(data, null, 2) + "\n");
}
const sourceMap = new Map(),
  weights = [25, 20, 15, 15, 10, 10, 5];
function source(url, date, id) {
  assert(new URL(url).protocol === "https:", url);
  if (!sourceMap.has(url))
    sourceMap.set(url, {
      url,
      dates: [],
      references: [],
      checked: "2026-12-31",
    });
  const s = sourceMap.get(url);
  if (date && !s.dates.includes(date)) s.dates.push(date);
  if (!s.references.includes(id)) s.references.push(id);
}
const observations = new Map(
  Object.values(read("motion/evidence").sources).map((s) => [s.url, s]),
);
const list = teams
  .flatMap((t) => read(t + "/candidates"))
  .map((c) => {
    for (const key of "title category problem output audience evidence solution weakness tools difficulty cost commercial rationale".split(
      " ",
    ))
      assert(c[key]?.length, key + " " + c.id);
    assert(c.scores.length === 7 && c.scores.every((x) => x >= 1 && x <= 5));
    assert(c.urls.length && c.urls.length === c.dates.length, c.id.toString());
    c.urls.forEach((url, i) => {
      const observation = observations.get(url);
      c.dates[i] ??= observation?.published || observation?.indexedAge || null;
      source(url, c.dates[i], c.id);
      if (observation?.title) sourceMap.get(url).title = observation.title;
    });
    return {
      ...c,
      weightOrder: [
        "demand",
        "usefulness",
        "reproducibility",
        "quality",
        "savings",
        "visual",
        "originality",
      ],
      score: c.scores.reduce((n, x, i) => n + x * weights[i], 0) / 5,
      reproducibility: c.scores[2],
      visualAppeal: c.scores[5],
      confidence:
        c.urls.length < 2 || c.scores[0] < 4
          ? "Limited evidence"
          : "Multiple signals (independence varies)",
    };
  })
  .sort((a, b) => a.id - b.id);
assert(
  new Set(list.map((x) => x.id)).size === list.length && list.length >= 100,
);
const chosen = list.filter((c) => c.selected);
assert.equal(chosen.length, 50);
const tools = teams.flatMap((t) => read(t + "/tools"));
for (const t of tools)
  for (const url of [t.url, ...t.sources]) source(url, null, t.name);
for (const f of fs
  .readdirSync("content/indonesia", { recursive: true })
  .filter((f) => f.endsWith("guide.json"))) {
  const g = JSON.parse(
    fs.readFileSync("content/indonesia/" + f, "utf8").replace(/^\uFEFF/, ""),
  );
  for (const s of g.sources) {
    source(s.url, null, "Guide " + g.id);
    sourceMap.get(s.url).title ??= s.title;
  }
}
save("tool-verification", tools);
save("candidate-workflows", list);
save("selected-workflows", chosen);
save("source-registry", [...sourceMap.values()]);
console.log(
  list.length,
  chosen.length,
  sourceMap.size,
  tools.map((x) => x.name),
);
