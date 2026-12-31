import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
const dir = fileURLToPath(new URL("./", import.meta.url));
const base = path.resolve(dir, "../../content/indonesia/creative/63");
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [1280, 720],
    [390, 844],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width === 390,
    });
    p.on("pageerror", (e) => console.log("ERR", e.stack.slice(0, 330)));
    await p.goto(pathToFileURL(path.join(base, "files/index.html")).href);
    await p.waitForTimeout(800);
    const buf = await p.screenshot();
    await sharp(buf)
      .webp({ quality: 90 })
      .toFile(path.join(dir, "game-" + width + ".webp"));
    if (width === 1280)
      await sharp(buf)
        .webp({ quality: 90 })
        .toFile(path.join(base, "preview.webp"));
    console.log(
      await p.evaluate(() => ({
        model: typeof renderer !== "undefined" ? renderer.info.render : null,
        body: document.body.innerText.substring(0, 100),
      })),
    );
    await p.close();
  }
} finally {
  await b.close();
}
