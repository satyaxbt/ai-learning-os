import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const dir = fileURLToPath(
  new URL("../../content/indonesia/creative/", import.meta.url),
);
const cases = {
  8: async (p) => {
    for (const k of [0, 1]) {
      await p.locator("section button").nth(k).click();
      assert(await p.isVisible("main dialog"));
      await p.click("#close");
    }
  },
  9: async (p) => {
    await p.click("#bawah");
    await p.waitForFunction(
      () => document.querySelector("h1").textContent === "Arus biru",
    );
    await p.click("#bawah");
    await p.waitForFunction(
      () => document.querySelector("h1").textContent === "Nusa Kaca",
    );
    await p.click("#ringan");
  },
  10: async (p) => {
    await p.selectOption("select", "Sabtu");
    assert.equal(await p.locator("article").count(), 2);
    await p.fill("nav input", "daun");
    assert.equal(await p.locator("article").count(), 0);
    await p.selectOption("select", "Minggu");
    await p.click("article button");
    await p.fill("main form input", "Sasi");
    await p.click("main form button");
    assert.match(await p.textContent("output"), /Sasi memilih Cetak daun/);
  },
  11: async (p) => {
    await p.click("main button:nth-child(3)");
    assert.match(await p.textContent("output"), /Lampu kilat/);
    await p.locator("main input[type=range]").press("End");
    await p.locator("main input[type=range]").press("Home");
    await p.click("canvas");
    assert.match(await p.textContent("output"), /Lensa/);
  },
  12: async (p, d) => {
    await p.click('[data-i="0"]');
    await p.fill("main textarea", "Uji buku 77");
    await p.reload();
    assert.equal(await p.inputValue("main textarea"), "Uji buku 77");
    await p.click('[data-i="0"]');
    assert((await d("#save")).toString().includes("Uji buku"));
    await p.click('[data-i="1"]');
  },
  13: async (p) => {
    await p.locator("main #jam").press("ArrowRight");
    assert.match(await p.textContent("output"), /Sisa 0/);
    await p.locator("main #jam").press("ArrowRight");
    assert.match(await p.textContent("output"), /Lewat 5/);
  },
  14: async (p, d) => {
    let bs = p.locator("li button");
    for (let i of [0, 1]) await bs.nth(i).click();
    assert(await p.isDisabled(".primary"));
    await bs.nth(1).click();
    await bs.nth(2).click();
    assert.match((await d(".primary")).toString(), /Nada/);
  },
  15: async (p) => {
    await p.click("main button");
    await p.waitForFunction(
      () => document.querySelector("button").textContent === "Giliran B",
    );
    await p.click("main button");
    await p.keyboard.press("Space");
    assert.equal(await p.evaluate(() => v > 0), true);
  },
  16: async (p) => {
    for (let selector of [
      "#kerja",
      "#mundur",
      "#mundur",
      "#kerja",
      "#maju",
      "#maju",
      "#maju",
      "#maju",
      "#kerja",
    ])
      await p.click(selector);
    assert.match(await p.textContent("output"), /Tiga lampu/);
    await p.locator("main input[type=range]").press("End");
  },
  17: async (p) => {
    await p.keyboard.down("Shift");
    await p.keyboard.down("ArrowLeft");
    await p.waitForFunction(() => badan.position.x < -0.15);
    assert.match(await p.textContent("output"), /Lari/);
    await p.keyboard.up("ArrowLeft");
    await p.keyboard.up("Shift");
    assert.match(await p.textContent("output"), /Diam/);
  },
  18: async (p, d) => {
    await p.getByText("Galon", { exact: true }).click();
    assert.match(await p.textContent("output"), /55.0 cm/);
    assert.equal(
      JSON.parse((await d("#save")).toString()).object.children.length,
      10,
    );
  },
  19: async (p, d) => {
    await p.uncheck("#warna");
    const b = await d("#save");
    assert(b.toString().includes("#a0d2cd"));
    const shape = await sharp(b).metadata();
    assert.equal(shape.width, 1080);
  },
  20: async (p, d) => {
    assert.equal(await p.locator("section button").count(), 20);
    assert(
      (await d("section button:nth-child(3)"))
        .toString()
        .includes("stroke-dasharray"),
    );
  },
  21: async (p, d) => {
    await p.selectOption("select", "16");
    assert.equal(await p.locator("section button").count(), 24);
    assert.equal((await d("#set")).toString().split("<symbol ").length, 25);
    assert(
      (await d("section button:first-child")).toString().includes('width="16"'),
    );
  },
  29: async (p, d) => {
    let rows = JSON.parse((await d("#save")).toString());
    console.log(rows);
    assert.equal(
      rows.reduce((n, r) => n + r.bayar, 0),
      116726,
    );
    let raw = await p.inputValue("#raw");
    await p.fill("#raw", raw.replace("116726", "116725"));
    await p.click(".primary");
    assert(await p.isDisabled("#save"));
    await p
      .locator("main input[type=file]")
      .setInputFiles(path.join(dir, "29/files/struk.png"));
    assert.equal(await p.inputValue("#raw"), "");
    await p.fill("#raw", raw);
    await p.click(".primary");
    assert.match(await p.textContent("output"), /Cocok/);
  },
};
const indices =
  process.argv.length > 2
    ? process.argv.slice(2).map(Number)
    : Object.keys(cases).map(Number);
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
let images = [];
try {
  for (const id of indices) {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } }),
      errors = [];
    const output = path.join(dir, "" + id),
      files = path.join(output, "files");
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(6000);
    await p.goto(
      pathToFileURL(
        path.join(files, id === 8 ? "latihan/meja-karya.html" : "index.html"),
      ).href,
    );
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(240);
    if (errors.length) console.log("Page errors", id, errors);
    const png = await p.screenshot();
    if (id !== 8 && process.env.PREVIEW === "1")
      await sharp(png)
        .webp({ quality: 90 })
        .toFile(path.join(output, "preview.webp"));
    if (id === 10 && process.env.PREVIEW === "1")
      await sharp(png).png().toFile(path.join(files, "acuan.png"));
    images.push(await sharp(png).resize(360).png().toBuffer());
    const d = async (selector) => {
      const [file] = await Promise.all([
        p.waitForEvent("download"),
        p.click(selector),
      ]);
      const bytes = fs.readFileSync(await file.path());
      assert(bytes.length > 5);
      return bytes;
    };
    try {
      await cases[id](p, d);
      await p.setViewportSize({ width: 360, height: 800 });
      await p.reload();
      await p.waitForTimeout(90);
      const width = await p.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert(width <= 360, "Lebar " + width);
      assert.deepEqual(errors, []);
      console.log(id, "OK");
    } catch (e) {
      console.error(id, e.message, errors);
      process.exitCode = 1;
    }
    await p.close();
  }
  await sharp({
    create: {
      width: 1080,
      height: 203 * Math.ceil(indices.length / 3),
      channels: 3,
      background: "#eee",
    },
  })
    .composite(
      images.map((input, i) => ({
        input,
        left: (i % 3) * 360,
        top: 203 * Math.floor(i / 3),
      })),
    )
    .webp({ quality: 90 })
    .toFile(fileURLToPath(new URL("./contoh.webp", import.meta.url)));
} finally {
  await b.close();
}
