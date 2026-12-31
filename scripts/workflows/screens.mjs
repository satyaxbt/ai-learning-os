import { chromium } from "playwright";
import fs from "node:fs";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const dir = "reports/screenshots/workflows/";
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({
    baseURL,
    viewport: { width: 1440, height: 1110 },
  });
  p.on("pageerror", (e) => console.log(e.message.slice(0, 250)));
  for (const [page, hash] of [
    ["", ""],
    ["/presentasi-profesional-codex", ""],
    ["/presentasi-profesional-codex", "#instructions"],
  ]) {
    await p.goto("/pustaka/workflow/2027" + page + hash, { timeout: 90000 });
    await p.evaluate(() => document.fonts.ready);
    for (const w of [1440, 390, 840, 320]) {
      await p.setViewportSize({ width: w, height: page ? 900 : 1150 });
      if (hash) await p.locator(hash).scrollIntoViewIfNeeded();
      await p.waitForTimeout(400);
      console.log(
        page,
        hash,
        w,
        await p.evaluate(() => document.documentElement.scrollWidth),
      );
      await p.screenshot({
        path:
          dir +
          (page ? "reader" : "gallery") +
          w +
          (hash ? "step" : "") +
          ".png",
      });
    }
  }
} finally {
  await b.close();
}
