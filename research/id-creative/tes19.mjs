import fs from "node:fs";
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import sharp from "sharp";
import assert from "node:assert/strict";
const base = fileURLToPath(
  new URL("../../content/indonesia/creative/19/files/", import.meta.url),
);
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(6000);
  await p.goto(pathToFileURL(path.join(base, "bandingkan.html")).href);
  for (const [i, k] of ["A-palet", "B-cahaya", "C-tekstur"].entries())
    await p
      .locator("input")
      .nth(i)
      .setInputFiles(path.join(base, k + ".png"));
  const [d] = await Promise.all([
    p.waitForEvent("download"),
    p.click("button"),
  ]);
  const m = await sharp(fs.readFileSync(await d.path())).metadata();
  assert.equal(m.width, 1800);
  assert.equal(m.height, 864);
  console.log(d.suggestedFilename(), m.width, m.height);
} finally {
  await b.close();
}
