import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const browser = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
const errors = [];
try {
  const context = await browser.newContext({
    baseURL,
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  const p = await context.newPage();
  p.setDefaultTimeout(14000);
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/blog", { waitUntil: "domcontentloaded" });
  const paths = fs
    .readdirSync("content/blog")
    .filter((f) => f.endsWith(".md"))
    .map((f) => "/blog/" + f.slice(0, -3));
  for (const url of paths)
    await p
      .locator('article h3 a[href="' + url + '"]')
      .first()
      .waitFor();
  console.log(await p.locator("main article").count(), "articles");
  const sitemap = await (await context.request.get("/sitemap.xml")).text();
  for (const [i, url] of paths.entries()) {
    assert(sitemap.includes(url), url);
    const res = await p.goto(url, { waitUntil: "domcontentloaded" });
    assert.equal(res.status(), 200);
    const a = p.locator("main article").first();
    const text = await a.innerText();
    assert(
      !text.includes("Draf lokal") &&
        text.includes("Satya") &&
        !text.includes("@blog"),
      url,
    );
    assert(
      await a.locator('a[href^="https://x.com/satyaXBT/status/"]').count(),
    );
    assert(
      (
        await a
          .locator("nav a")
          .evaluateAll((links) =>
            links.map(
              (link) =>
                !!document.getElementById(
                  decodeURIComponent(link.hash.slice(1)),
                ),
            ),
          )
      ).every(Boolean),
      url,
    );
    const localLinks = await a
      .locator('a[href^="https://www.nurailabs.xyz/blog/"]')
      .evaluateAll((els) => els.map((el) => new URL(el.href).pathname));
    for (const link of localLinks) assert(paths.includes(link), link);
    await a.getByRole("button", { name: "Buka prompt" }).click();
    const prompt = await a.locator("pre").innerText();
    const original = fs
      .readFileSync("content" + url + ".md", "utf8")
      .replaceAll("\r", "")
      .split("```prompt\n")[1]
      .split("\n```")[0]
      .trim();
    assert.equal(prompt, original, url);
    await a.getByRole("button", { name: "Salin template" }).click();
    await a.getByText("Tersalin", { exact: true }).waitFor();
    assert.equal(
      (await p.evaluate(() => navigator.clipboard.readText())).replaceAll(
        "\r",
        "",
      ),
      prompt,
    );
    for (const width of [360, 1440]) {
      await p.setViewportSize({ width, height: 860 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        url,
      );
    }
    console.log(i + 1, url, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
