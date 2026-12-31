import fs from "node:fs";
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const qa = fileURLToPath(new URL("./", import.meta.url));
const base = path.resolve(qa, "../../content/indonesia/creative/8");
const b = await chromium.launch({ channel: "chrome" });
let log = [];
try {
  for (const [file, w, h] of [
    ["index.html", 1280, 720],
    ["studio/index.html", 1440, 900],
    ["studio/index.html", 390, 844],
    ["index.html", 320, 710],
    ["studio/index.html", 768, 1024],
  ]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.setDefaultTimeout(4000);
    const err = [];
    p.on("pageerror", (e) => err.push(e.message));
    p.on("requestfailed", (r) => err.push(r.url().slice(0, 100)));
    await p.goto(pathToFileURL(path.join(base, "files", file)).href);
    await p.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector(".showcase img").decode();
    });
    const shot = await p.screenshot();
    if (w === 1280)
      await sharp(shot)
        .webp({ quality: 92 })
        .toFile(path.join(base, "preview.webp"));
    if (w === 390 || w === 1440)
      await sharp(shot)
        .webp({ quality: 90 })
        .toFile(path.join(base, "files", "layar-" + w + ".webp"));
    await sharp(shot)
      .resize(Math.min(960, w))
      .webp({ quality: 90 })
      .toFile(path.join(qa, "folio-" + w + ".webp"));
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      w + " overflow",
    );
    for (let i = 0; i < 3; i++) {
      await p.click(".showcase");
      assert(await p.isVisible("dialog"));
      await p.evaluate(() => document.querySelector("#gambar").decode());
      await p.click("#lanjut");
      await p.keyboard.press("Escape");
      assert(!(await p.isVisible("dialog")));
      await p.click("#next");
      await p.evaluate(() => document.querySelector(".showcase img").decode());
    }
    await p.click("#prev");
    await p.click('a[href="#karya"]');
    await p.waitForTimeout(850);
    await p.locator(".grid button").nth(1).click();
    assert.equal(await p.textContent("#judul"), "Riuh Sore");
    await p.click("#tutup");
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await p.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
    assert.deepEqual(err, []);
    console.log(w, file, "OK");
    log.push({ file, w, h, err });
    await p.close();
  }
} finally {
  await b.close();
}
fs.writeFileSync(
  path.join(qa, "portfolio-tests.json"),
  JSON.stringify(log, null, 2),
);
