import { z } from "zod";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { crc32, deflateRawSync } from "node:zlib";
import { type Guide, schema } from "../../src/workflows/schema";
import {
  card,
  categories,
  level,
  verification,
} from "../../src/workflows/types";
import { master, prompts, fill } from "../../src/workflows/instructions";
import illustrations from "../../research/id/illustrations.json";
import type { Production } from "../../src/workflows/types";
import tools from "../../research/id/tools.json";

// ZIP32, UTF-8 names, fixed review date. No shell, system archive tools or runtime dependencies.
type File = [string, Buffer];
function archive(files: File[]) {
  const local: Buffer[] = [],
    central: Buffer[] = [];
  let off = 0;
  for (const [name, bytes] of files) {
    const filename = Buffer.from(name),
      payload = deflateRawSync(bytes, { level: 4 });
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(2048, 6);
    head.writeUInt16LE(8, 8);
    head.writeUInt16LE(0x5d9f, 12);
    head.writeUInt32LE(crc32(bytes), 14);
    head.writeUInt32LE(payload.length, 18);
    head.writeUInt32LE(bytes.length, 22);
    head.writeUInt16LE(filename.length, 26);
    const index = Buffer.alloc(46);
    index.writeUInt32LE(0x02014b50);
    index.writeUInt16LE(20, 4);
    head.copy(index, 6, 4);
    index.writeUInt32LE(off, 42);
    central.push(index, filename);
    local.push(head, filename, payload);
    off += head.length + filename.length + payload.length;
  }
  const listing = Buffer.concat(central),
    end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(listing.length, 12);
  end.writeUInt32LE(off, 16);
  return Buffer.concat([...local, listing, end]);
}
const join = (items: string[]) => items.join("\n\n");
const block = (s: string) => ["```", s, "```"].join("\n");
const note = z.string().trim().min(12);
const review = z.object({
  id: z.number().int().positive(),
  before: note,
  start: note,
  finish: note,
  proof: note,
  limit: note,
});
const groups = ["motion", "systems", "creative", "studio", "motion-design"];
const field = z.string().trim().min(1);
const production = z
  .object({
    id: z.number().int().positive(),
    kind: field,
    heading: field,
    label: field,
    columns: z.array(field).min(2).max(4),
    rows: z.array(z.array(field)).min(3),
    resources: z.array(field).min(2).max(6),
    models: z.array(
      z.enum([
        "ChatGPT",
        "Claude",
        "Gemini",
        "Higgsfield",
        "Kling",
        "Meshy",
        "ElevenLabs",
        "Runway",
      ]),
    ),
    access: z
      .array(
        z.enum([
          "free",
          "freemium",
          "subscription",
          "credits",
          "api",
          "phone",
          "noGPU",
          "service",
          "source",
          "skill",
        ]),
      )
      .min(1),
  })
  .strict();
const productionNotes = groups.flatMap((section) => {
  const f = "research/id-" + section + "/production.json";
  if (
    !fs.existsSync(f) &&
    process.argv.some((x) => x === "--partial" || x === "--pilot")
  )
    return [];
  return z
    .array(production)
    .parse(JSON.parse(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
});
const reviews = groups.flatMap((section) => {
  const file = "research/id-" + section + "/audit.json";
  if (
    !fs.existsSync(file) &&
    process.argv.some((x) => x === "--partial" || x === "--pilot")
  )
    return [];
  return z
    .array(review)
    .parse(JSON.parse(fs.readFileSync(file, "utf8").replace(/^﻿/, "")));
});
const results: Record<
  string,
  Omit<z.infer<typeof review>, "id" | "before"> & { production: Production }
> = {};
function introduction(g: Guide) {
  const r = results[g.slug];
  return join([
    "## Mulai di sini",
    r.start,
    "**Selesai kalau** " + r.finish,
    "**Yang sudah diuji** " + r.proof,
    "**Batas uji** " + r.limit,
  ]);
}
function markdown(g: Guide) {
  const related = g.related.map(
    (id) => rows.find(({ g }) => g.id === id)?.g.title ?? "Nomor " + id,
  );
  const toolNotes = tools
    .filter((t) => [...g.requiredTools, ...g.optionalTools].includes(t.name))
    .map((t) =>
      join([
        "### [" + t.name + "](" + t.url + ")",
        t.version,
        t.capabilities,
        t.pricing,
        t.api,
        t.export,
        t.commercial,
        t.regions,
        t.hardware,
        ...t.sources.map((url) => "<" + url + ">"),
      ]),
    );
  const p = join(
    prompts(g).map((q) =>
      join([
        "## " + q.title,
        "### Templat",
        block(q.text),
        "### Contoh siap pakai",
        block(fill(q.text, g.variables)),
      ]),
    ),
  );
  const board = results[g.slug].production;
  const formatRow = (r: string[]) =>
    "| " +
    r.map((v) => v.replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ") +
    " |";
  const doc = join([
    "# " + g.title,
    g.description,
    "![Contoh](preview.webp)",
    g.preview,
    introduction(g),
    ...(board.comparison
      ? [
          "## " + board.comparison.title,
          ...board.comparison.stills.map(
            (x) => "![" + x.caption + "](" + x.file + ")",
          ),
          board.comparison.note,
        ]
      : []),
    "## " + board.heading,
    [board.columns, board.columns.map(() => "---"), ...board.rows]
      .map(formatRow)
      .join("\n"),
    "## File utama",
    board.resources
      .map((f) => "- [" + f + "](" + encodeURI(f) + ")")
      .join("\n"),
    "## Ringkasan",
    [
      categories[g.category],
      level[g.difficulty],
      g.coding ? "Perlu edit kode" : "Tanpa kode",
      g.setup + " menit persiapan",
      g.minutes + " menit aktif",
      g.processing,
      g.outputs.join(", "),
    ].join(" • "),
    g.cost,
    g.subscriptions,
    g.hardware,
    verification[g.status] + " · " + g.lastVerified,
    g.tested,
    "## Persiapan",
    g.inputs.join(", "),
    ...g.prerequisites,
    "## Alur kerja",
    g.steps
      .map((s, i) => [i + 1, s.title, "→", s.output].join(" "))
      .join("  \n"),
    "Periksa hasil setiap tahap sebelum melanjutkan.",
    "## Pilihan alat",
    "Wajib — " + g.requiredTools.join(", "),
    "Opsional — " + g.optionalTools.join(", "),
    ...g.paths,
    ...toolNotes,
    ...(g.shots
      ? [
          "## Daftar adegan",
          [
            "| Waktu | Visual | Kamera | Gerak | Suara | Prompt |",
            "|---|---|---|---|---|---|",
            ...g.shots.map(
              (s) =>
                "| " +
                [
                  s.time,
                  s.visual,
                  s.camera,
                  s.motion,
                  s.audio,
                  fill(s.prompt, g.variables),
                ]
                  .map((x) => x.replaceAll("|", "\\|"))
                  .join(" | ") +
                " |",
            ),
          ].join("\n"),
        ]
      : []),
    ...g.steps.map((s, i) =>
      join([
        "## " + (i + 1) + ". " + s.title,
        s.purpose,
        "**Alat** " + s.tool,
        "**Bahan** " + s.input,
        ...s.actions.map((a, j) => j + 1 + ". " + a),
        ...(s.command ? [block(s.command)] : []),
        block(fill(s.prompt, g.variables)),
        "**Hasil tahap ini** " + s.output,
        "**Cek** " + s.check,
        "**Jika gagal** " + s.fix,
      ]),
    ),
    "## Kalau ada kendala",
    ...g.troubleshooting.map((t) =>
      join(["### " + t.symptom, t.cause, t.fix, "Alternatif — " + t.fallback]),
    ),
    "## Ekspor dan penyerahan",
    ...g.delivery.map((d) => (/^ffmpeg /.test(d) ? block(d) : d)),
    "## Tips lanjutan",
    ...g.advanced,
    "## Instruksi agen",
    block(fill(master(g), g.variables)),
    "## Bahan proyek",
    "Lihat [daftar berkas](README.md), [templat prompt](PROMPTS.md) dan [instruksi agen](SKILL.md).",
    "## Sumber · " + g.lastVerified,
    ...g.sources.map((s) => "[" + s.title + "](" + s.url + ")"),
    "## Workflow terkait",
    ...related,
  ]);
  return { doc, p };
}
const base = "content/indonesia",
  out = "public/workflow-kits";
const pilot = process.argv.includes("--pilot");
const partial = process.argv.includes("--partial") || pilot;
const rows = fs
  .readdirSync(base, { recursive: true, encoding: "utf8" })
  .filter((f) => path.basename(f) === "guide.json")
  .map((f) => ({
    dir: path.dirname(path.join(base, f)),
    data: JSON.parse(
      fs.readFileSync(path.join(base, f), "utf8").replace(/^\uFEFF/, ""),
    ),
  }))
  .filter((r) => !pilot || [1, 3, 13].includes(r.data.id))
  .map(({ dir, data }) => ({ dir, g: schema.parse(data) }))
  .sort((a, b) => a.g.id - b.g.id);
if (!partial)
  assert.deepEqual(
    rows.map(({ g }) => g.id),
    Array.from({ length: 68 }, (_, i) => i + 1),
  );
for (const key of ["slug", "title", "id"] as const)
  assert.equal(new Set(rows.map(({ g }) => g[key])).size, rows.length);
if (!partial)
  assert.deepEqual(
    reviews.map((r) => r.id).sort((a, b) => a - b),
    rows.map((r) => r.g.id),
    "Perlu persis satu audit untuk setiap panduan",
  );
if (!partial)
  assert.deepEqual(
    productionNotes.map((p) => p.id).sort((a, b) => a - b),
    rows.map((r) => r.g.id),
    "Periksa materi produksi per ID",
  );
const all: File[] = [],
  catalog = [],
  audit = [];
const promptSet = new Set<string>();
const report = [
  "# Audit produksi NuraiLabs · 61 revisi dan 7 panduan baru",
  "Setiap bagian mencatat kekurangan versi sebelumnya, cara memulai dari ZIP yang sudah diekstrak, hasil yang dapat diperiksa dan bagian yang masih membutuhkan akses terpisah.",
];
fs.mkdirSync(out, { recursive: true });
for (const { dir, g } of rows) {
  assert.equal(Number(path.basename(dir)), g.id, g.slug);
  const result = reviews.find((r) => r.id === g.id);
  assert(result, g.slug + " audit");
  const { start, finish, proof, limit } = result;
  const board = productionNotes.find((r) => r.id === g.id);
  assert(board, g.slug + " production.json");
  assert(
    board.rows.every((row) => row.length === board.columns.length),
    g.slug + " columns",
  );
  assert.equal(new Set(board.resources).size, board.resources.length, g.slug);
  for (const list of [board.models, board.access])
    assert.equal(new Set(list).size, list.length, g.slug);
  results[g.slug] = { start, finish, proof, limit, production: board };
  g.steps
    .slice(1)
    .forEach((s, i) =>
      assert.equal(
        s.input,
        g.steps[i].output,
        g.slug + " periksa bahan tahap " + (i + 2),
      ),
    );
  if (g.category === "video") assert(g.shots?.length, g.slug + " shot list");
  assert(
    g.related.every(
      (id) => id !== g.id && (partial || rows.some(({ g }) => g.id === id)),
    ),
    g.slug,
  );
  for (const t of [...g.requiredTools, ...g.optionalTools])
    assert(
      tools.some((x) => x.name === t),
      g.slug + " unknown tool " + t,
    );
  const p = prompts(g);
  const variables = new Set(
    p
      .slice(0, -1)
      .flatMap((q) => [...q.text.matchAll(/{{([^}]+)}}/g)].map((m) => m[1])),
  );
  assert(variables.size > 0, g.slug);
  assert.deepEqual(
    variables,
    new Set(Object.keys(g.variables)),
    g.slug + " variable mismatch",
  );
  for (const q of p) {
    const rendered = fill(q.text, g.variables);
    assert(!rendered.includes("{{"), g.slug + " unfilled prompt");
    assert(!promptSet.has(rendered), g.slug + " duplicated prompt");
    promptSet.add(rendered);
  }
  assert.equal(new Set(g.steps.map((s) => s.title)).size, g.steps.length);
  const files: File[] = [];
  const video = fs.existsSync(path.join(dir, "preview.mp4"));
  for (const ext of video ? ["webp", "mp4"] : ["webp"]) {
    const name = "preview." + ext,
      bytes = fs.readFileSync(path.join(dir, name));
    assert(bytes.length > 300, g.slug);
    fs.writeFileSync(out + "/" + g.slug + "." + ext, bytes);
    files.push([name, bytes]);
  }
  const root = path.join(dir, "files");
  for (const f of fs.readdirSync(root, { recursive: true, encoding: "utf8" })) {
    const full = path.join(root, f);
    if (!fs.statSync(full).isFile()) continue;
    assert(!/(node_modules|\.env|__pycache__|\.zip$|\.exe$)/.test(f), f);
    const raw = fs.readFileSync(full);
    const bytes =
      /\.(txt|md|json|csv|html|mjs|js|jsx|ts|tsx|py|vtt|srt|css|svg|cmd|obj|mtl|yml|toml|xml|sh)$/i.test(
        f,
      )
        ? Buffer.from(raw.toString("utf8").replaceAll("\r\n", "\n"))
        : raw;
    files.push([f.replaceAll("\\", "/"), bytes]);
  }
  assert(files.length > (video ? 2 : 1), g.slug);
  if (g.slug === "presentasi-profesional-codex") {
    for (const name of ["bisnis.pdf", "pelajar.pdf", "index.html"]) {
      const resource = files.find(([f]) => f === name);
      assert(resource, name);
      fs.writeFileSync(out + "/" + g.slug + "-" + name, resource[1]);
    }
  }
  files.sort(([a], [b]) => (a === b ? 0 : a < b ? -1 : 1));
  for (const [i, name] of board.resources.entries()) {
    const file = files.find(([p]) => p === name);
    assert(file, g.slug + " file " + name);
    // Preserve the original path inside one safe, same-origin download.
    fs.writeFileSync(
      out + "/" + g.slug + "-file-" + i + ".zip",
      archive([file]),
    );
  }
  const artwork = (illustrations as Record<string, string[]>)[g.id];
  if (artwork) {
    const [title, ...pairs] = artwork;
    assert.equal(pairs.length % 2, 0);
    const stills = [];
    for (let i = 0; i < pairs.length; i += 2) {
      const file = pairs[i],
        caption = pairs[i + 1];
      const item = files.find(([n]) => n === file);
      assert(item && /\.(webp|jpg|png)$/.test(file), g.slug + " " + file);
      const src =
        "/workflow-kits/" + g.slug + "-view-" + i / 2 + path.extname(file);
      fs.writeFileSync("public" + src, item[1]);
      stills.push({ file, caption, src });
    }
    const notes = files.find(([p]) => p === "breakdown/CATATAN.md");
    const note =
      notes?.[1]
        .toString("utf8")
        .replaceAll("\r", "")
        .split("\n\n")[2]
        ?.trim() || "";
    results[g.slug].production = {
      ...board,
      comparison: { title, stills, note },
    };
  }
  const info = card(g, video, board);
  const example = files.find(
    ([f]) => f === "index.html" || f === "sample/index.html",
  );
  if (example) fs.writeFileSync(out + "/" + g.slug + ".demo.txt", example[1]);
  catalog.push({ ...info, demo: !!example, dir: dir.replaceAll("\\", "/") });
  const { doc, p: promptText } = markdown(g);
  report.push(
    "## " + g.id + ". " + g.title,
    "[" +
      verification[g.status] +
      "](https://www.nurailabs.xyz/pustaka/workflow/2027/" +
      g.slug +
      ") · " +
      board.label,
    "**Temuan** " + result.before,
    "**Revisi** " +
      g.description +
      " " +
      board.heading +
      " · " +
      board.resources.join(", "),
    "**Langkah awal** " + start,
    "**Hasil** " + finish,
    "**Pengujian** " + proof,
    "**Batas** " + limit,
  );
  const entries = [
    "WORKFLOW.md",
    "PROMPTS.md",
    "SKILL.md",
    "README.md",
    "metadata.json",
    ...files.map((f) => f[0]),
  ];
  assert.equal(
    new Set(entries.map((s) => s.toLowerCase())).size,
    entries.length,
    g.slug + " duplicate kit files",
  );
  const metadata = {
    ...info,
    practical: results[g.slug],
    estimatedTime: {
      setup: g.setup,
      handsOn: g.minutes,
      processing: g.processing,
    },
    estimatedCost: g.cost,
    subscriptionRequirements: g.subscriptions,
    hardwareRequirements: g.hardware,
    codingRequired: g.coding,
    inputTypes: g.inputs,
    outputTypes: g.outputs,
    previewMedia: entries.filter((name) => name.startsWith("preview.")),
    prerequisites: g.prerequisites,
    workflowSteps: g.steps,
    prompts: p,
    variables: g.variables,
    diagram: g.steps.map((s) => [s.input, s.title, s.output]),
    resources: entries,
    troubleshooting: g.troubleshooting,
    sources: g.sources,
    verificationStatus: g.status,
    relatedWorkflows: g.related,
    shots: g.shots,
    paths: g.paths,
    advanced: g.advanced,
    delivery: g.delivery,
    tested: g.tested,
  };
  const contents = [
    doc,
    promptText,
    "---\nname: " +
      g.slug +
      "\ndescription: " +
      JSON.stringify(g.description) +
      "\n---\n\n" +
      master(g),
    join([
      "# " + g.title,
      g.description,
      "Ekstrak seluruh folder. Mulai dari [WORKFLOW.md](WORKFLOW.md). PROMPTS.md berisi templat dan contoh. Isi variabel bertanda kurung kurawal ganda di SKILL.md sebelum digunakan. Periksa kode dan data dahulu. Cek biaya dan izin sebelum memakai layanan eksternal.",
      introduction(g),
      g.tested,
      "## File utama",
      board.resources
        .map((f) => "- [" + f + "](" + encodeURI(f) + ")")
        .join("\n"),
      "## Isi paket",
      entries.map((n) => "- " + n).join("\n"),
    ]),
    JSON.stringify(metadata, null, 2),
  ];
  contents.forEach((s, i) => files.push([entries[i], Buffer.from(s)]));
  fs.writeFileSync(out + "/" + g.slug + ".zip", archive(files));
  fs.writeFileSync(out + "/" + g.slug + ".md", doc);
  all.push(...files.map(([name, b]): File => [g.slug + "/" + name, b]));
  audit.push({
    id: g.id,
    slug: g.slug,
    files: entries.length,
    formats: g.outputs,
    verificationStatus: g.status,
    prompts: p.length,
    steps: g.steps.length,
    video,
    preview: g.preview,
    tested: g.tested,
  });
}
all.push([
  "README.md",
  Buffer.from(
    "# Koleksi workflow AI NuraiLabs · 2027\n\n" +
      rows
        .map(({ g }) => "- [" + g.title + "](" + g.slug + "/WORKFLOW.md)")
        .join("\n"),
  ),
]);
fs.writeFileSync(out + "/nurailabs-2027.zip", archive(all));
fs.writeFileSync(
  "src/workflows/results.json",
  JSON.stringify(results, null, 2) + "\n",
);
if (!partial) fs.writeFileSync("research/id/AUDIT.md", join(report) + "\n");
fs.writeFileSync(
  "src/workflows/index.json",
  JSON.stringify(catalog, null, 2) + "\n",
);
fs.writeFileSync(
  "research/workflow-schema.json",
  JSON.stringify(z.toJSONSchema(schema), null, 2) + "\n",
);
fs.writeFileSync(
  "research/id/package-audit.json",
  JSON.stringify(audit, null, 2) + "\n",
);
fs.writeFileSync(
  "research/id/selection.json",
  JSON.stringify(
    rows.map(({ g }) => ({
      id: g.id,
      slug: g.slug,
      title: g.title,
      category: g.category,
      origin:
        g.id >= 62
          ? "Revisi produksi"
          : g.id <= 35
            ? "Usulan pengguna"
            : g.id === 61
              ? "Presentasi untuk bisnis dan pelajar"
              : g.id > 50
                ? "Tambahan bisnis solo"
                : [45, 46, 48].includes(g.id)
                  ? "Teknik publik"
                  : [41, 42, 44, 47, 49, 50].includes(g.id)
                    ? "Revisi bisnis solo"
                    : "Eksperimen kreator",
      sources: g.sources,
    })),
    null,
    2,
  ) + "\n",
);
console.log(
  rows.length,
  "guides,",
  all.length,
  "files,",
  audit.filter((x) => x.video).length,
  "videos",
);
