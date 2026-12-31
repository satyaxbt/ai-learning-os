import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const qa = fileURLToPath(new URL("./", import.meta.url)),
  root = path.resolve(qa, "../../content/indonesia/creative");
const p9 = path.join(root, "9/files"),
  p19 = path.join(root, "19/files");
const asli = fs.readFileSync(path.join(p9, "index.html"), "utf8");
const main = asli.match(/<main\b[\s\S]*?<\/main>/)[0],
  style = asli.match(/<style>[\s\S]*?<\/style>/)[0];
const cdn = "https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/";
const html =
  '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Selat Sunyi · Tiga bab</title>' +
  style +
  "</head><body>" +
  main +
  '<script src="' +
  cdn +
  'gsap.min.js"></script><script src="' +
  cdn +
  'ScrollTrigger.min.js"></script><script src="timeline.js"></script></body></html>';
fs.writeFileSync(path.join(p9, "produksi/index.html"), html);
const acuan = fs.readFileSync(path.join(p19, "acuan.svg"));
for (const [i, n] of ["A-palet", "B-cahaya", "C-tekstur"].entries()) {
  await sharp(acuan, { density: 216 })
    .extract({
      left: 3 * [0, 330, 650][i],
      top: 0,
      width: 3 * [310, 300, 310][i],
      height: 810,
    })
    .png()
    .toFile(path.join(p19, n + ".png"));
}
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const net of [true, false]) {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } }),
      errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(4000);
    if (!net) {
      await p.route(/cdn\.jsdelivr\.net/, (r) => r.abort());
      await p.context().setOffline(true);
    }
    await p.goto(pathToFileURL(path.join(p9, "produksi/index.html")).href);
    let mode = await p.getAttribute("html", "data-mode");
    console.log(mode);
    assert.equal(mode, net ? "gsap" : "native");
    for (const [i, h] of ["Air surut", "Arus biru", "Nusa Kaca"].entries()) {
      if (i) await p.click("#bawah");
      await p.waitForFunction(
        (h) => document.querySelector("h1").textContent === h,
        h,
      );
      if (net)
        await sharp(await p.screenshot())
          .webp({ quality: 87 })
          .toFile(path.join(p9, "bab-" + (i + 1) + ".webp"));
    }
    await p.click("#atas");
    await p.waitForFunction(
      () => document.querySelector("h1").textContent === "Arus biru",
    );
    await p.click("#ringan");
    assert.equal(await p.getAttribute("#ringan", "aria-pressed"), "true");
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await b.close();
}
