import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import sharp from "sharp";
fs.mkdirSync("reports/screenshots", { recursive: true });
const root = "content/indonesia/studio/",
  tmp = fs.mkdtempSync("reports/screenshots/studio-");
const b = await chromium.launch({ channel: process.env.CHANNEL || "chrome" });
console.log(tmp);
const p = await b.newPage(),
  errors = [];
p.setDefaultTimeout(3600);
p.on("pageerror", (e) => {
  console.log(e.message);
  errors.push(e.message);
});
const go = (file) => p.goto(pathToFileURL(file).href);
const dl = async (sel, dir) => {
  const r = p.waitForEvent("download");
  await p.locator(sel).click();
  const d = await r;
  const path = dir + "/" + d.suggestedFilename();
  await d.saveAs(path);
  return path;
};
const read = (f) => fs.readFileSync(f, "utf8");
try {
  for (const id of fs
    .readdirSync(root)
    .map(Number)
    .sort((a, b) => a - b)) {
    if (id === 61) continue;
    const base = root + id,
      dir = tmp + "/" + id;
    if (process.env.KITS) {
      const { slug } = JSON.parse(read(base + "/guide.json"));
      const r = spawnSync("python", [
        "-m",
        "zipfile",
        "-e",
        "public/workflow-kits/" + slug + ".zip",
        dir,
      ]);
      assert.equal(r.status, 0);
    } else fs.cpSync(base + "/files", dir, { recursive: true });
    await go(dir + "/index.html");
    console.log(
      id,
      (await p.locator("output").first().textContent()).slice(0, 85),
    );
    assert.deepEqual(errors, []);
    const field = (i) => p.locator("[name=field" + i + "]");
    const text = () => p.locator("output").first().textContent();
    if (id === 50) {
      await p.setInputFiles("#source", dir + "/v1.mp4");
      await p.waitForFunction(
        () => document.querySelector("video").duration > 2,
      );
      await p.locator("video").evaluate((v) => (v.currentTime = 2));
      await p.fill("#message", "Tahan label 2 detik");
      await p.click("#save");
      await p.click("summary");
      const f = await dl("#export", dir);
      assert.equal(JSON.parse(read(f)).notes[0].at, 2);
      await dl("#text", dir);
      await p.click("#v2");
      await p.setInputFiles("#source", dir + "/v2.mp4");
      await p.waitForFunction(
        () => document.querySelector("video").duration > 2,
      );
      await p.setInputFiles("#import", f);
      await p.waitForFunction(() =>
        document.querySelector("output").textContent.includes("tidak cocok"),
      );
      assert.equal(await p.locator(".note").count(), 0);
      await p.reload();
      await p.setInputFiles("#source", dir + "/v1.mp4");
      await p.waitForFunction(
        () => document.querySelector("video").duration > 2,
      );
      await p.click("summary");
      await p.setInputFiles("#import", f);
      await p.click(".note");
      assert.equal(await p.locator("video").evaluate((v) => v.currentTime), 2);
      await p.click("summary");
    } else if (id === 49) {
      await p.fill("#brand", "Toko Melati");
      const d = await dl("#png", dir);
      const kit = await dl("#package", dir);
      for (const file of [d, kit])
        assert.equal(
          spawnSync("python", ["-m", "zipfile", "-e", file, dir + "/buyer"])
            .status,
          0,
        );
      for (let i = 1; i <= 7; i++) {
        const { width, height } = await sharp(
          dir + "/buyer/slide-0" + i + ".png",
        ).metadata();
        assert.deepEqual([width, height], [1080, 1350]);
      }
      await go(dir + "/buyer/index.html");
      assert.equal(await p.inputValue("#brand"), "Toko Melati");
      await p.fill("#copy", "rusak");
      assert(await p.isDisabled("#png"));
      await p.setInputFiles("#file", dir + "/buyer/contoh-b.json");
      await p.waitForFunction(() => !document.querySelector("#png").disabled);
    } else {
      const old = await text();
      assert(!old.includes("Belum bisa"), old);
      const original = await field(0).inputValue();
      await field(0).fill("");
      assert.equal(await p.locator("#buttons button").count(), 0);
      await p.setInputFiles("#open", dir + "/contoh-isian.json");
      await p.waitForFunction(
        (v) => document.querySelector("[name=field0]").value === v,
        original,
      );
      const changes = {
        41: [1, "Film pendek"],
        42: [2, "Wulan"],
        44: [3, "Indonesia dan Inggris"],
        47: [1, "9"],
        51: [0, "10"],
        52: [6, "60"],
        53: [1, "1"],
        54: [0, "Kelas memasak"],
        55: [1, "membuat intro aplikasi"],
        56: [3, "S-08"],
        57: [2, "30"],
        58: [4, "0 | 2 | Hai | Hi\n2 | 3 | Halo | Hello"],
        59: [1, "2"],
        60: [2, "nama,jam\nSari,20"],
      };
      const [i, v] = changes[id];
      if (id === 44) await field(i).selectOption(v);
      else await field(i).fill(v);
      assert.notEqual(await text(), old);
      assert(!(await text()).includes("Belum bisa"), await text());
      const buttons = p.locator("#buttons button");
      assert((await buttons.count()) > 0);
      for (let j = 0; j < (await buttons.count()); j++) {
        const f = await dl("#buttons button:nth-child(" + (j + 1) + ")", dir);
        assert(read(f).trim().length);
        if (f.endsWith(".json")) JSON.parse(read(f));
      }
      if (id === 41) {
        await go(dir + "/penawaran.html");
        for (const f of await p.locator("input").all()) await f.fill("Tes");
        assert(read(await dl("form button", dir)).includes("Tes"));
        await p.goBack();
      }
      if (id === 42) {
        assert(read(dir + "/draf-pesan.txt").includes("Wulan"));
        await field(0).fill(original + "\n" + original.split("\n")[0]);
        assert.match(await text(), /ganda/);
      }
      if (id === 44) {
        assert.match(await text(), /Rp1.800.000 • 4 file/);
      }
      if (id === 47) assert.match(await text(), /Sisa 0/);
      if (id === 51) assert(!read(dir + "/review-1.txt").includes("Roda Dua"));
      if (id === 52) {
        assert.match(await text(), /20.0%/);
        await field(7).selectOption("Belum dibaca");
        assert.equal(await buttons.count(), 0);
      }
      if (id === 53) {
        await field(0).fill(original + "\n1,0,0,0");
        assert.match(await text(), /ganda/);
      }
      if (id === 54) {
        await go(dir + "/kelas.html");
        await p.locator("section button").nth(1).click();
        assert(await p.isHidden("#akhir"));
        for (const [idx, sec] of (await p.locator("section").all()).entries())
          await sec.locator("button").nth(idx).click();
        assert(await p.isVisible("#akhir"));
        await p.goBack();
      }
      if (id === 56) {
        assert.equal(JSON.parse(read(dir + "/semua-proyek.json")).length, 3);
        assert(!read(dir + "/panel.html").includes("S-09"));
      }
      if (id === 57)
        assert(!read(dir + "/permintaan-vendor.html").includes("1.150.000"));
      if (id === 58) {
        assert.match(read(dir + "/en.vtt"), /Hello/);
        await field(4).fill("0 | 2 | x | y\n1 | 3 | z | a");
        assert.match(await text(), /bertumpuk/);
      }
      if (id === 60)
        assert.equal(JSON.parse(read(dir + "/hasil.json"))[0].nama, "Sari");
      const run = (script, ...args) => {
        const r = spawnSync(process.execPath, [script, ...args], {
          cwd: dir,
          encoding: "utf8",
        });
        assert.equal(r.status, 0, r.stderr);
        return r.stdout;
      };
      if (id === 47) {
        run("bot.mjs", "--test");
        assert.match(run("bot.mjs"), /Sisa 0/);
      }
      if (id === 59) {
        run("malam.mjs");
        assert.match(run("malam.mjs"), /Tidak ada bahan baru/);
        assert.equal(fs.readdirSync(dir + "/draf").length, 2);
      }
      if (id === 60) run("layanan.mjs", "--test");
      await go(dir + "/index.html");
      await p.reload();
    }
    for (const width of [320, 768, 1280]) {
      await p.setViewportSize({ width, height: 850 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        "lebar " + id + " / " + width,
      );
    }
    if (!process.env.KITS)
      await sharp(await p.screenshot())
        .webp({ quality: 88 })
        .toFile(base + "/preview.webp");
    assert.deepEqual(errors, []);
  }
} finally {
  await b.close();
}
