import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const b = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
const errors = [];
try {
  const ctx = await b.newContext({
    baseURL,
    permissions: ["clipboard-read", "clipboard-write"],
    viewport: { width: 1440, height: 900 },
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => {
    console.log("Browser error", e.message.slice(0, 220));
    errors.push(e.message);
  });
  const btn = (name) => p.getByRole("button", { name, exact: true }).first();
  const goto = async (url) => {
    const r = await p.goto(url);
    assert.equal(r.status(), 200, url);
    await p.waitForTimeout(350);
  };
  await goto("/");
  await p.locator(".horizon canvas").waitFor();
  assert.equal(await p.locator(".homePaths a").count(), 3);
  await p.locator('.homePaths a[href="/contoh-prompt"]').click();
  await p.waitForURL("**/contoh-prompt");
  await btn("Slide berikutnya").click();
  await p.getByText("Saat panen berkurang").waitFor();
  await btn("Slide sebelumnya").click();
  for (const [tab, slug] of [
    ["Presentasi", "slide"],
    ["Excel", "excel"],
    ["Video AI", "video"],
  ]) {
    await btn(tab).click();
    if (slug === "excel") {
      await p.getByText("1.592.000").waitFor();
      await btn("Lihat rumus").click();
      await p.getByText("=SUM(D2:D4)").waitFor();
    }
    if (slug === "video") {
      await btn("Putar contoh").click();
      await btn("Jeda").click();
      await btn("Lanjutkan").click();
      await btn("Putar ulang").waitFor();
    }
    await p
      .locator('.sampleActions a[href="/prompt-lab/' + slug + '"]')
      .click();
    await btn("Isi dengan contoh").click();
    assert(await btn("Salin versi terisi").isEnabled());
    await btn("Hapus contoh").click();
    assert(await btn("Salin versi terisi").isDisabled());
    await p.keyboard.press("Escape");
    await p.locator(".panel[open]").waitFor({ state: "detached" });
    assert.equal(await btn(tab).getAttribute("aria-pressed"), "true");
  }
  console.log(
    "Interactive slide, spreadsheet, animation and sample prompt fields OK",
  );
  await p.locator('.links a[href="/belajar"]').click();
  await p.locator(".shelf article").first().waitFor();
  assert.equal(await p.locator(".shelf article").count(), 16);
  await btn("Pemula").click();
  assert.equal(await p.locator(".shelf article").count(), 7);
  await btn("Simpan").click();
  await p.locator('.links a[href="/pustaka"]').click();
  for (const path of [
    "tutorial",
    "prompt",
    "tools",
    "skills",
    "mcp",
    "workflow",
    "repo",
    "modul",
    "glosarium",
  ]) {
    await p.locator('.rail a[href="/pustaka/' + path + '"]').click();
    await p.waitForURL("**/pustaka/" + path);
    await p.locator("main article").first().waitFor();
    assert.equal(await p.locator(".panel[open]").count(), 0);
    if (path === "repo") {
      assert.equal(await p.locator(".resources article").count(), 15);
      await btn("Video & animasi").click();
      assert.equal(await p.locator(".resources article").count(), 3);
      await p
        .locator('a[href="https://github.com/remotion-dev/remotion"]')
        .waitFor();
    }
    if (path === "tools") {
      for (const [filter, name] of [
        ["Personal agent", "Claude Duet"],
        ["Editing dengan agent", "HyperFrames"],
        ["Alat untuk agent", "MarkItDown"],
      ]) {
        await btn(filter).click();
        await p.locator(".resources h3 a").filter({ hasText: name }).waitFor();
      }
      await btn("Video AI").click();
      assert.equal(await p.locator(".resources article").count(), 7);
      await btn("Simpan").click();
    }
    if (path === "mcp")
      await p
        .locator('a[href="https://www.blender.org/lab/mcp-server/"]')
        .waitFor();
    if (path === "workflow" || path === "tutorial") {
      const first = p.locator(".shelf h3 a").first();
      const href = await first.getAttribute("href");
      await first.click();
      await p.waitForURL(href);
      if (href === "/course/mulai-dari-nol/peta-ekosistem-ai-2026") {
        await p.locator("article [data-bazar] canvas").waitFor();
        await p.locator("article .prose summary").first().waitFor();
      } else await p.locator("article.prose").waitFor();
      await p.goBack();
    }
  }
  await goto("/prompt-lab");
  await p.getByRole("button", { name: /Kerja Harian/ }).click();
  await p.locator('.resources a[href="/prompt-lab/excel"]').click();
  await p.locator(".panel[open] .builder").waitFor();
  await p.keyboard.press("Escape");
  await p.locator(".panel[open]").waitFor({ state: "detached" });
  assert.equal(new URL(p.url()).searchParams.get("topik"), "Kerja Harian");
  await goto("/tersimpan");
  await p.reload();
  await p.locator(".resources article").nth(1).waitFor();
  assert.equal(await p.locator(".resources article").count(), 2);
  await btn("Hapus dari tersimpan").click();
  await btn("Urungkan hapus").click();
  assert.equal(await p.locator(".resources article").count(), 2);
  console.log("filters and bookmarks OK");
  await p.keyboard.press("Control+k");
  const search = p.locator("dialog[open] input");
  await search.fill("UGC");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForURL("**/prompt-lab/ugc");
  await p.waitForTimeout(350);
  console.log("search to resource", await p.locator("dialog[open]").count());
  if (await p.locator(".panel[open]").count()) {
    await p.keyboard.press("Escape");
    await p.waitForURL("**/tersimpan");
  }
  await goto("/pustaka?jenis=Prompt");
  await p.locator('a[href="/prompt-lab/kucing"]').first().click();
  await p.locator(".panel[open]").waitFor();
  assert.match(await p.locator(".panel pre").innerText(), /^Kamu adalah/);
  const copy = btn("Salin versi terisi");
  assert(await copy.isDisabled());
  await p.getByLabel("kostum", { exact: true }).fill("pelaut");
  assert(await copy.isDisabled());
  await p.getByLabel("lokasi", { exact: true }).fill("laut");
  await copy.click();
  assert.match(
    await p.evaluate(() => navigator.clipboard.readText()),
    /pelaut di laut/,
  );
  await p.keyboard.press("Escape");
  await p.waitForURL("**/pustaka?jenis=Prompt");
  console.log("detail, clipboard and back OK");
  await goto("/pustaka/kucing");
  await p.locator("article .builder").waitFor();
  await goto("/jelajah?q=zzxy");
  await btn("Hapus filter").click();
  await p.locator(".resources article").first().waitFor();
  await goto("/");
  await p.locator(".start a").click();
  await p.locator(".widePreview .primary").click();
  await p.locator(".finish").waitFor();
  assert.equal(await p.getByText(/Sudah dibaca/).count(), 0);
  await p.waitForTimeout(600);
  await p.mouse.move(400, 400);
  await p.mouse.wheel(0, 50000);
  await p.waitForTimeout(400);

  await p.getByText(/Sudah dibaca/).waitFor();
  await p.reload();
  await p.waitForTimeout(600);
  assert((await p.evaluate(() => scrollY)) > 100);
  await p.getByText(/Sudah dibaca/).click();
  await p.locator(".finish .primary").click();
  await p.waitForTimeout(450);
  await goto("/belajar/pemula");
  await p.locator(".unit>button:first-child").nth(5).click();
  await p.locator(".widePreview .primary").click();
  await p.locator(".finish").waitFor();
  console.log("progress, reset, next and open module six OK");
  await p.setViewportSize({ width: 360, height: 800 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await goto("/");
  assert.equal(
    await p
      .locator(".horizon canvas")
      .evaluate((el) => getComputedStyle(el).transform),
    "none",
  );
  await goto("/belajar");
  await btn("Simpan").click();
  await p.locator(".actions .saved").click();
  await p.getByText(/Penyimpanan diblokir/).waitFor();
  await btn("Menu").click();
  await p.getByRole("link", { name: "Blog", exact: true }).click();
  await p.waitForURL("**/blog");
  console.log("mobile, reduced motion and blocked storage OK");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
