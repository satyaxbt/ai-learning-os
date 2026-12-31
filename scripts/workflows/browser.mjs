import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const items = JSON.parse(fs.readFileSync("src/workflows/index.json", "utf8"));
const root = "/pustaka/workflow/2027",
  baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const b = await chromium.launch({ channel: process.env.CHANNEL || "chrome" });
const errors = [],
  dir = "reports/screenshots/workflows/";
fs.mkdirSync(dir, { recursive: true });
const context = await b.newContext({
  baseURL,
  viewport: { width: 1440, height: 920 },
  permissions: ["clipboard-read", "clipboard-write"],
});
async function checkLanguage(scope, label) {
  const text = await scope.evaluate((root) => {
    const sections = [];
    function collect(container) {
      for (const child of container.childNodes) {
        if (child.nodeType === Node.TEXT_NODE) sections.push(child.textContent);
        else if (
          child.nodeType === Node.ELEMENT_NODE &&
          !child.matches("script, style, svg, template")
        ) {
          for (const attr of ["aria-label", "placeholder", "title", "alt"]) {
            const value = child.getAttribute(attr);
            if (value) sections.push(value);
          }
          if (child.shadowRoot) collect(child.shadowRoot);
          collect(child);
        }
      }
    }
    collect(root);
    return sections.join(" ");
  });
  const slang = text.match(/\b(?:lo|lu|gue|gua|nggak)\b/i);
  assert(!slang, label + " / periksa sapaan dan gaya bahasa " + slang?.[0]);
}
function monitor(p) {
  p.on("pageerror", (e) => errors.push(p.url() + " " + e.message));
  p.on("console", (m) => {
    if (m.type() === "error")
      errors.push(
        p.url() + " " + m.location().url + " " + m.text().slice(0, 200),
      );
  });
  p.setDefaultTimeout(14000);
}
async function width(p, w) {
  await p.setViewportSize({ width: w, height: 900 });
  await p.evaluate(() => document.fonts.ready);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth),
    w,
    p.url() + " overflow " + w,
  );
}
async function screen(p, name) {
  await p.screenshot({ path: dir + name + ".png" });
}
async function download(p, loc, name, min = 1000) {
  const wait = p.waitForEvent("download");
  await loc.first().click();
  const d = await wait;
  assert.equal(d.suggestedFilename(), name);
  assert.equal(await d.failure(), null);
  assert(fs.statSync(await d.path()).size > min);
}
try {
  const p = await context.newPage();
  monitor(p);
  const button = (name) => p.getByRole("button", { name, exact: true }).first();
  const navigate = async (path) => {
    assert.equal((await p.goto(path, { timeout: 60000 })).status(), 200, path);
    await p.waitForLoadState("domcontentloaded");
  };
  const count = async (n) => {
    await p.waitForFunction(
      (n) => document.querySelectorAll("main article").length === n,
      n,
    );
  };
  await navigate("/pustaka/workflow");
  await count(items.length + 24);
  await screen(p, "pustaka");
  await width(p, 390);
  await screen(p, "pustaka-mobile");
  await width(p, 1440);
  await button("2027").click();
  await count(items.length);
  await p.locator('header a[href="' + root + '"]').click();
  await p.waitForURL("**" + root);
  await count(items.length);
  await checkLanguage(p.locator("main"), "Galeri");
  await screen(p, "collection");
  const first = items[0];
  assert.deepEqual(
    await p
      .locator("main article h3 a")
      .evaluateAll((as) =>
        as.slice(0, 6).map((a) => a.getAttribute("href").split("/").pop()),
      ),
    [1, 64, 8, 63, 67, 22].map((i) => items[i - 1].slug),
  );
  await button("Putar " + first.title).click();
  await p.waitForFunction(() =>
    Array.from(document.querySelectorAll("main video")).some(
      (v) => v.currentTime > 0,
    ),
  );
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForFunction(() =>
    Array.from(document.querySelectorAll("main video")).every((v) => v.paused),
  );
  await p.evaluate(() => window.scrollTo(0, 0));
  await download(p, p.locator("main a[download]"), "nurailabs-2027.zip");
  await button("Simpan " + first.title).click();
  await p.reload();
  await button("Hapus dari tersimpan untuk " + first.title).waitFor();
  await button("Tersimpan").click();
  await count(1);
  await button("Tersimpan").click();
  await count(items.length);
  await navigate("/tersimpan");
  await p
    .locator('main a[href="' + root + "/" + first.slug + '"]')
    .first()
    .waitFor();
  await navigate(root);
  const search = p.getByRole("searchbox", { name: "Cari workflow" });
  await search.fill("presentasi codex");
  await p
    .locator('article h3 a[href$="/presentasi-profesional-codex"]')
    .waitFor();
  await search.fill("no-match-987654321");
  await count(0);
  await button("Hapus filter").click();
  await count(items.length);
  await button("Filter").click();
  for (const [label, v] of [
    ["Tingkat", "Lanjutan"],
    ["Biaya", "Bayar per generate"],
    ["Platform AI", "Kling"],
    ["Alat", "Higgsfield"],
    ["Waktu aktif", "Di atas 90 menit"],
    ["Coding", "Tanpa coding"],
    ["Hasil", "MP4"],
  ])
    await p.getByLabel(label, { exact: true }).selectOption({ label: v });
  const matched = items.filter(
    (w) =>
      w.difficulty === "Advanced" &&
      w.access.includes("credits") &&
      w.models.includes("Kling") &&
      [...w.requiredTools, ...w.optionalTools].includes("Higgsfield") &&
      w.minutes > 90 &&
      !w.coding &&
      w.outputs.includes("MP4"),
  );
  assert(matched.length > 0);
  await count(matched.length);
  await p.reload();
  assert(matched.length > 0);
  await count(matched.length);
  await button("Atur ulang filter").click();
  for (const [label, option] of [
    ["Perangkat", "phone"],
    ["Perangkat", "noGPU"],
    ["Peluang jasa", "service"],
    ["File proyek", "skill"],
    ["File proyek", "source"],
    ["Biaya", "free"],
    ["Biaya", "freemium"],
    ["Biaya", "subscription"],
    ["Biaya", "api"],
  ]) {
    const n = items.filter((w) => w.access.includes(option)).length;
    assert(n > 0, option);
    await p.getByLabel(label, { exact: true }).selectOption(option);
    await count(n);
    await button("Atur ulang filter").click();
    await count(items.length);
  }
  await button("Pilih alat").click();
  await button("Tampilkan yang cocok").click();
  await count(
    items.filter((w) => w.requiredTools.every((t) => t === "Browser")).length,
  );
  await button("Hapus filter").click();
  await p.getByLabel("Urutkan workflow").selectOption("recent");
  await p.locator("main h2").filter({ hasText: "Terakhir dicek" }).waitFor();
  await p.getByLabel("Urutkan workflow").selectOption("time");
  assert.equal(
    (await p.locator("main article h3 a").first().innerText()).trim(),
    [...items].sort((a, b) => a.minutes - b.minutes)[0].title,
  );
  await button("Hapus filter").click();
  await p.locator('nav a[href$="/category/video"]').click();
  await p.waitForURL("**/category/video");
  await count(items.filter((w) => w.category === "video").length);
  await navigate(root + "/" + first.slug);
  await download(p, p.locator("main a[download]"), first.slug + ".zip");
  await download(
    p,
    p.getByText("Markdown", { exact: true }),
    first.slug + ".md",
  );
  const clipboard = () => p.evaluate(() => navigator.clipboard.readText());
  await p
    .getByRole("textbox", { name: "PROYEK", exact: true })
    .fill("Citrus Test");
  await button("Salin seluruh alur").click();
  let content = await clipboard();
  assert(
    content.includes("Citrus Test") &&
      content.includes("delivery/") &&
      !content.includes("{{"),
  );
  await p.locator("#instructions summary").first().click();
  await button("Salin prompt").click();
  assert((await clipboard()).includes("Citrus Test"));
  assert.equal(await p.locator("#shots tbody").count(), 9);
  await download(
    p,
    p.locator("#files a[download]"),
    first.slug + "-file-0.zip",
    100,
  );
  await p.getByLabel("Langkah 1 selesai").check();
  await p.reload();
  await p.waitForFunction(() => document.querySelector("progress").value === 1);
  await p.getByLabel("Langkah 1 selesai").uncheck();
  await width(p, 320);
  await p.locator("summary").filter({ hasText: "Isi panduan" }).click();
  await p.getByRole("link", { name: "Kalau ada kendala", exact: true }).click();
  await p.waitForURL("**#fixes");
  await navigate(root + "/" + items[58].slug);
  await button("Salin perintah").click();
  assert((await clipboard()).includes("node"));
  await navigate(root + "/" + items[63].slug);
  await button("Spring").click();
  assert.equal(await button("Spring").getAttribute("aria-pressed"), "true");
  await navigate(root + "/presentasi-profesional-codex");
  await button("Pakai contoh pelajar").click();
  await button("Salin seluruh alur").click();
  assert((await clipboard()).includes("pelajar.json"));
  await button("Coba demo").click();
  const demo = p.frameLocator("iframe");
  await demo.getByLabel("Contoh").selectOption("pelajar");
  await demo.getByRole("button", { name: "Lanjut →" }).click();
  assert.match(
    await demo.locator("section:visible h1").innerText(),
    /Waktu belajar/,
  );
  await p.keyboard.press("Escape");
  await p.locator("main dialog").waitFor({ state: "hidden" });
  await navigate("/workflows#catatan-rapat-ke-action-items");
  await p.waitForURL("**/pustaka/workflow-catatan-rapat-ke-action-items");
  console.log(
    "Catalog, archive, search, production filters, stack, sorts, progress, saved, clipboard, downloads, playback and keyboard OK",
  );
  if (!process.argv.includes("--quick")) {
    for (const w of [320, 390, 768, 820, 821, 970, 1024, 1440]) {
      await width(p, w);
      await navigate(root);
      await count(items.length);
      await width(p, w);
      if ([390, 1440].includes(w)) await screen(p, "gallery" + w);
    }
    for (const category of new Set(items.map((w) => w.category))) {
      await navigate(root + "/category/" + category);
      await count(items.filter((w) => w.category === category).length);
    }
    const queue = [...items];
    let demos = 0;
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        const tab = await context.newPage();
        monitor(tab);
        while (queue.length) {
          const w = queue.shift();
          const path = root + "/" + w.slug;
          const response = await tab.goto(path, { timeout: 50000 });
          assert.equal(response.status(), 200, path);
          assert.equal(await tab.locator("main h1").innerText(), w.title);
          await checkLanguage(tab.locator("main"), w.slug);
          for (const label of [
            w.access.includes("credits")
              ? "Uji sebelum memakai kredit"
              : "Mulai di sini",
            "Cek hasil akhir",
            "Batas uji",
          ])
            assert(
              await tab
                .locator("#overview")
                .getByText(label, { exact: true })
                .isVisible(),
              w.slug + " / " + label,
            );
          assert.equal(
            await tab
              .locator("link[rel=canonical]")
              .getAttribute("href")
              .then((s) => new URL(s).pathname),
            path,
          );
          assert.equal(
            await tab.locator("#instructions h3").count(),
            await tab.locator("#map li").count(),
          );
          assert(
            (await tab.locator('main a[download][href$=".zip"]').count()) >= 1,
          );
          assert(
            (await tab.locator("#related article").count()) >= 2,
            w.slug + " related",
          );
          if (w.video) {
            await tab.waitForFunction(
              () => document.querySelector("main video")?.readyState >= 1,
            );
          } else {
            assert.equal(
              await tab.locator("main header figure img").count(),
              1,
            );
          }
          await tab.locator("figure img").evaluateAll((els) =>
            Promise.all(
              els.map((i) => {
                i.loading = "eager";
                return i.decode();
              }),
            ),
          );
          for (const size of [320, 768, 1440]) {
            await width(tab, size);
            if (w.id === 1 && size !== 768) await screen(tab, "reader" + size);
          }
          assert((await tab.locator("#files a[download]").count()) >= 2);
          assert(await tab.locator("#production h2").isVisible());
          if (w.demo) {
            await tab
              .getByRole("button", {
                name: /^(Coba demo|Buka latihan|Mainkan)$/,
              })
              .first()
              .click();
            await tab.frameLocator("iframe").locator("body").waitFor();
            await tab.waitForTimeout(175);
            await checkLanguage(
              tab.frameLocator("iframe").locator("body"),
              w.slug + " demo",
            );
            await tab.getByRole("button", { name: "Tutup demo" }).click();
            demos++;
          }
        }
        await tab.close();
      }),
    );
    console.log(
      items.length +
        " project pages, " +
        demos +
        " embedded examples, " +
        new Set(items.map((w) => w.category)).size +
        " categories verified",
    );
  }
  assert.deepEqual([...new Set(errors)], []);
} finally {
  await b.close();
}
