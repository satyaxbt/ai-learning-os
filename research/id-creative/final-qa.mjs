import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const qa = fileURLToPath(new URL("./", import.meta.url));
const root = path.resolve(qa, "../../content/indonesia/creative");
const audit = JSON.parse(fs.readFileSync(path.join(qa, "audit.json"), "utf8"));
const prod = JSON.parse(
  fs.readFileSync(path.join(qa, "production.json"), "utf8"),
);
const log = { guides: 0, resources: 0, steps: 0, tables: 0, checks: [] };
assert.equal(prod.length, 16);
assert.equal(audit.length, 16);
for (const row of prod) {
  const g = JSON.parse(
    fs.readFileSync(path.join(root, row.id + "/guide.json"), "utf8"),
  );
  assert(g.id === row.id);
  assert(!/\b(lo|gue)\b/i.test(JSON.stringify(g)));
  assert(
    row.rows.length >= 3 && row.columns.length >= 2 && row.columns.length <= 4,
  );
  assert(row.rows.every((r) => r.length === row.columns.length));
  assert(row.resources.length >= 2 && row.resources.length <= 6);
  assert(
    audit.some(
      (a) =>
        a.id === row.id &&
        ["before", "start", "finish", "proof", "limit"].every((k) =>
          a[k]?.trim(),
        ),
    ),
  );
  assert(
    g.steps.every((s) =>
      [...g.requiredTools, ...g.optionalTools].includes(s.tool),
    ),
  );
  for (const n of row.resources) {
    assert(fs.statSync(path.join(root, row.id + "/files/" + n)).isFile());
    log.resources++;
  }
  const meta = await sharp(
    path.join(root, row.id + "/preview.webp"),
  ).metadata();
  assert(meta.width === 1280 && meta.height === 720);
  log.guides++;
  log.steps += g.steps.length;
  log.tables++;
}
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const page = (id, n) =>
    p.goto(pathToFileURL(path.join(root, id + "/files/" + n)).href);
  await page(15, "uji-lompatan.html");
  await p.locator("input").press("End");
  assert.match(await p.textContent("output"), /285 px/);
  log.checks.push("15 · laju maksimum");
  await page(21, "contoh-pasang.html");
  const sizes = await p.evaluate(() =>
    Array.from(
      document.querySelectorAll("use"),
      (u) => u.getBoundingClientRect().width,
    ),
  );
  assert(sizes.length === 3 && sizes.every((w) => w > 0));
  log.checks.push("21 · tiga instance SVG");
  await page(8, "latihan/awal.html");
  await p.evaluate(() =>
    Promise.all([...document.images].map((i) => i.decode())),
  );
  const awal = await sharp(await p.screenshot())
    .resize(760)
    .toBuffer();
  await p.click('a[href="../studio/index.html"]');
  await p.waitForFunction(
    () => document.querySelector(".showcase img").complete,
  );
  await p.evaluate(() => document.fonts.ready);
  const akhir = await sharp(await p.screenshot())
    .resize(760)
    .toBuffer();
  const judul = Buffer.from(
    '<svg width="1580" height="84" xmlns="http://www.w3.org/2000/svg"><rect width="1580" height="84" fill="#f6f1e6"/><g font-family="Arial" font-weight="bold" fill="#191a18" font-size="25"><text x="20" y="52">01   Draft untuk latihan kritik visual</text><text x="802" y="52">02   Hero dengan identitas dan bukti kerja</text></g></svg>',
  );
  await sharp({
    create: { width: 1580, height: 580, channels: 3, background: "#f6f1e6" },
  })
    .composite([
      { input: judul, left: 0, top: 0 },
      { input: awal, left: 20, top: 84 },
      { input: akhir, left: 800, top: 84 },
    ])
    .webp({ quality: 92 })
    .toFile(path.join(root, "8/files/perbandingan.webp"));
  log.checks.push("8 · perbandingan dua versi aktual pada ukuran sama");
  const reader = fs.readFileSync(
    path.join(root, "../../../src/workflows/reader.tsx"),
    "utf8",
  );
  const csp = reader.match(
    /<meta http-equiv="Content-Security-Policy" content="[^"]*">/,
  )[0];
  await p.route("https://lokal.test/", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts allow-downloads" width="390" height="844"></iframe>',
    }),
  );
  await p.goto("https://lokal.test/");
  const html =
    "<!doctype html>" +
    csp +
    fs
      .readFileSync(path.join(root, "8/files/index.html"), "utf8")
      .replace(/<!doctype html>/i, "");
  await p.evaluate((s) => {
    document.querySelector("iframe").srcdoc = s;
  }, html);
  const f = p.frameLocator("iframe");
  await f.locator(".showcase").click();
  await f.locator("#lanjut").click();
  assert.equal(await f.locator("#judul").textContent(), "Riuh Sore");
  await f.locator("#tutup").click();
  log.checks.push("8 · galeri berfungsi di iframe 390px");
  const fe = await f.locator("body").evaluate(async () => {
    await document.fonts.ready;
    return document.fonts.check("600 16px Bricolage");
  });
  log.embeddedFont = fe;
} finally {
  await b.close();
}
console.log(log);
fs.writeFileSync(path.join(qa, "final-qa.json"), JSON.stringify(log, null, 2));
