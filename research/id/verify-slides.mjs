import { chromium } from "playwright";
import fs from "node:fs";
import sharp from "sharp";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 920 } });
    const dir = "content/indonesia/studio/61/files/",
      screens = "reports/screenshots/workflows/";
    fs.mkdirSync(screens, { recursive: true });
    await p.goto(pathToFileURL(dir + "index.html").href);
    for (const k of ["bisnis", "pelajar"]) {
      await p.selectOption("select", k);
      const imgs = [];
      for (let i = 0; i < 6; i++) {
        if (i) await p.click("#next");
        let a = p.locator("section:visible");
        let r = await p.locator("output").textContent();
        assert.equal(r, "", k + " / " + i + " " + r);
        let img = await a.screenshot({ path: screens + k + i + ".png" });
        if (i === 0 && k === "bisnis")
          await sharp(img)
            .webp({ quality: 90 })
            .toFile(dir + "../preview.webp");
        imgs.push({
          input: await sharp(img).resize(480, 270).png().toBuffer(),
          left: (i % 2) * 480,
          top: Math.floor(i / 2) * 270,
        });
      }
      await sharp({
        create: { width: 960, height: 810, channels: 3, background: "#fff" },
      })
        .composite(imgs)
        .png()
        .toFile(screens + k + ".png");
      const pdf = await p.pdf({
        printBackground: true,
        preferCSSPageSize: true,
        path: dir + k + ".pdf",
      });
      console.log(
        k,
        pdf.toString("latin1").match(/\/Type\s*\/Page\b/g).length,
        "pages",
      );
      await p.click("summary");
      await p.locator("textarea").nth(1).fill("Edit uji");
      await p.click("#update");
      assert.equal(
        await p.locator("section:visible h1").textContent(),
        "Edit uji",
      );
      const dl = p.waitForEvent("download");
      await p.click("#save");
      let file = await dl;
      assert.equal(
        JSON.parse(fs.readFileSync(await file.path()))[5][1],
        "Edit uji",
      );
      const wait = p.waitForEvent("download");
      await p.click("#standalone");
      const saved = await wait;
      const location = screens + k + "-tes.html";
      await saved.saveAs(location);
      const page = await b.newPage();
      await page.goto(pathToFileURL(location).href);
      assert.equal(await page.locator("select").inputValue(), k);
      for (let j = 1; j < 6; j++) await page.click("#next");
      assert.equal(
        await page.locator("section:visible h1").textContent(),
        "Edit uji",
      );
      assert.equal(await page.locator("option").count(), 1);
      await page.close();
      await p.setInputFiles("#import", {
        name: "salah.json",
        mimeType: "application/json",
        buffer: Buffer.from("[]"),
      });
      await p.waitForFunction(() =>
        document.querySelector("output").textContent.includes("Impor gagal"),
      );
      await p.setInputFiles("#import", dir + k + ".json");
      await p.waitForFunction(() =>
        document
          .querySelector("output")
          .textContent.includes("Enam slide dimuat"),
      );
      await p.click("#next");
      await p.fill("#grid", "[1,2,3]");
      await p.click("#update");
      assert.equal(await p.locator("section:visible .bars i").count(), 3);
      await p.click("summary");
    }
  } finally {
    await b.close();
  }
})();
