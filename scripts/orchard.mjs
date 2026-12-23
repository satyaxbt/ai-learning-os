import { chromium } from "@playwright/test";
import fs from "node:fs";
import assert from "node:assert/strict";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const browser = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
const dir = "reports/screenshots/build/";
fs.mkdirSync(dir, { recursive: true });
try {
  for (const width of [1440, 390, 768, 320, 1024]) {
    const errors = [];
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      baseURL,
      hasTouch: width < 600,
    });
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => {
      console.log(e.stack);
      errors.push(e.message);
    });
    await p.goto("/");
    await p.evaluate(() => document.fonts.ready);
    await p.locator(".siteEnd").scrollIntoViewIfNeeded();
    await p.waitForFunction(
      () => document.querySelector(".botPlay").style.left !== "",
    );
    assert.equal(await p.locator(".endContent h2").innerHTML(),"Built by Satya");
    const image = p.locator(".orchard canvas"),
      bot = p.locator(".botPlay"),
      tree = p.locator(".treePlay");
    assert.equal(
      await p.locator(".reach a").first().getAttribute("href"),
      "https://t.me/satyaxbt",
    );
    assert.equal(
      await p.locator(".reach a").last().getAttribute("href"),
      "https://x.com/satyaXBT",
    );
    for (const a of await p.locator(".reach a").all())
      await a.click({ trial: true });
    await p.mouse.move(0, 0);
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.waitForTimeout(180);
    await p.screenshot({ path: dir + width + "-newHome.png", fullPage: true });
    await p
      .locator(".siteEnd")
      .screenshot({ path: dir + width + "-footer.png" });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const before = await bot.boundingBox();
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(180);
    const picture = () => image.evaluate((c) => c.toDataURL());
    const still = await picture();
    await p.waitForTimeout(110);
    assert(still === (await picture()));
    if (width < 600) await tree.tap();
    else await tree.click();
    assert(still !== (await picture()), "tree interaction");
    await bot.focus();
    await p.keyboard.press("ArrowRight");
    const after = await bot.boundingBox();
    assert(after.x > before.x, "keyboard");
    const cx = after.x + after.width / 2,
      cy = after.y + after.height / 2;
    await p.mouse.move(cx, cy);
    await p.mouse.down();
    await p.mouse.move(cx - 58, cy, { steps: 7 });
    await p.mouse.up();
    assert((await bot.boundingBox()).x < after.x - 44, "drag");
    assert.deepEqual(errors, []);
    console.log(
      width,
      "links, motion preference, tree, keyboard and dragging OK",
    );
    await p.close();
  }
} finally {
  await browser.close();
}
