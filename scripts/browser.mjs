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
  for (const t of [
    "Prompt",
    "Tools",
    "Workflow",
    "Skills",
    "Tutorial",
    "Semua",
  ]) {
    await btn(t).click();
    assert(await p.locator(".gallery article").count());
  }
  await btn("Simpan").click();
  await btn("Prompt").click();
  await btn("Simpan").click();
  await goto("/tersimpan");
  assert.equal(await p.locator(".gallery article").count(), 2);
  await btn("Hapus dari tersimpan").click();
  await btn("Urungkan hapus").click();
  assert.equal(await p.locator(".gallery article").count(), 2);
  console.log("filters and bookmarks OK");
  await p.keyboard.press("Control+k");
  const search = p.locator("dialog[open] input");
  await search.fill("UGC");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForURL("**/pustaka/ugc");
  await p.waitForTimeout(350);
  console.log("search to resource", await p.locator("dialog[open]").count());
  if (await p.locator(".panel[open]").count()) {
    await p.keyboard.press("Escape");
    await p.waitForURL("**/tersimpan");
  }
  await goto("/pustaka?jenis=Prompt");
  await p.locator('a[href="/pustaka/kucing"]').first().click();
  await p.locator(".panel[open]").waitFor();
  assert.equal(await p.locator(".panel pre").count(), 0);
  await btn("Buka prompt").click();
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
  await goto("/jelajah?q=zzxy");
  await btn("Hapus filter").click();
  await p.locator(".gallery article").first().waitFor();
  await goto("/");
  await p.getByText("Baru kenal AI? Mulai di sini").click();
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
    await p.locator(".robot").evaluate((el) => getComputedStyle(el).transform),
    "none",
  );
  await btn("Simpan").click();
  await btn("Menu").click();
  await p.getByRole("link", { name: "Blog", exact: true }).click();
  await p.waitForURL("**/blog");
  console.log("mobile, reduced motion and blocked storage OK");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
