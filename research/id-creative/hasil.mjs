import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const dir = fileURLToPath(
  new URL("../../content/indonesia/creative/", import.meta.url),
);
const qa = fileURLToPath(new URL("./", import.meta.url));
const tmp = fs.mkdtempSync(path.join(qa, "uji-"));
const ids = process.argv.slice(2).map(Number);
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const log = [];
const pic = path.join(dir, "29/files/struk.png");
const asWav = Buffer.alloc(8044);
asWav.write("RIFF");
asWav.writeUInt32LE(8036, 4);
asWav.write("WAVEfmt ", 8);
asWav.writeUInt32LE(16, 16);
asWav.writeUInt16LE(1, 20);
asWav.writeUInt16LE(1, 22);
asWav.writeUInt32LE(8000, 24);
asWav.writeUInt32LE(8000, 28);
asWav.writeUInt16LE(1, 32);
asWav.writeUInt16LE(8, 34);
asWav.write("data", 36);
asWav.writeUInt32LE(8000, 40);
asWav.fill(128, 44);
try {
  for (const id of ids.length
    ? ids
    : [11, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 29]) {
    const p = await b.newPage({
        viewport: { width: 1280, height: 720 },
        acceptDownloads: true,
      }),
      err = [];
    p.setDefaultTimeout(5500);
    p.on("pageerror", (e) => err.push(e.message));
    const src = path.join(dir, String(id), "files"),
      dst = path.join(tmp, id + " bahan");
    fs.cpSync(src, dst, { recursive: true });
    const unduh = async (s) => {
      const [dl] = await Promise.all([p.waitForEvent("download"), p.click(s)]);
      const file = path.join(tmp, dl.suggestedFilename());
      await dl.saveAs(file);
      return file;
    };
    const hasil = async (s) => fs.readFileSync(await unduh(s), "utf8");
    const buka = async (f) => p.goto(pathToFileURL(f).href);
    try {
      await buka(
        path.join(dst, id === 8 ? "latihan/meja-karya.html" : "index.html"),
      );
      await p.click("#mulai");
      let judul = "Uji & Karya " + id;
      await p.fill("#judul", judul);
      const foto = async (sel) => {
        await p.setInputFiles(sel, pic);
        await p.waitForFunction(() =>
          document
            .querySelector("#studio-editor")
            .shadowRoot.querySelector("#pesan")
            .textContent.includes("dibaca"),
        );
      };
      switch (id) {
        case 8: {
          await foto("#gambar");
          const video = path.join(tmp, "uji.mp4");
          execFileSync(
            "ffmpeg",
            [
              "-hide_banner",
              "-loglevel",
              "error",
              "-f",
              "lavfi",
              "-i",
              "testsrc2=duration=1:size=240x120:rate=15",
              "-c:v",
              "libx264",
              "-pix_fmt",
              "yuv420p",
              video,
            ],
            { windowsHide: true },
          );
          await p.setInputFiles("#klip", video);
          break;
        }
        case 9:
          await p.fill("#bab0", "Dekat pantai");
          break;
        case 10:
          await foto("#acuan");
          await p.fill("#kelas0", "Kelas gitar");
          break;
        case 11:
          for (let i = 0; i < 3; i++) {
            await p.setInputFiles("#foto" + i, {
              name: "warna" + i + ".png",
              mimeType: "image/png",
              buffer: await sharp({
                create: {
                  width: 50 + i,
                  height: 40,
                  channels: 3,
                  background: ["#fc5", "#25a", "#ccf"][i],
                },
              })
                .png()
                .toBuffer(),
            });
            await p.locator("#studio-editor .lampiran img").nth(i).waitFor();
            await p.fill("#teks" + i, "Label baru " + i);
          }
          break;
        case 12:
          await p.fill("#catatan", "Proyek uji 01");
          await p.setInputFiles("#audio", {
            name: "uji.wav",
            mimeType: "audio/wav",
            buffer: asWav,
          });
          break;
        case 13:
          await p.fill("#harian", "2");
          break;
        case 14:
          await p.fill("#jadwal", "A | T | 10.30 | 09.30");
          await p.click("#lihat");
          assert.match(await p.textContent("#pesan"), /Baris/);
          await p.fill(
            "#jadwal",
            "A | T | 09.30 | 10.30\nB | T | 10.00 | 11.00",
          );
          break;
        case 15:
          await p.fill("#namaA", "Mika");
          break;
        case 16:
          await p.fill("#misi1", "Sapu taman");
          break;
        case 17:
          await p.fill("#dada", "150");
          break;
        case 18:
          await p.fill("#tinggi", "50");
          break;
        case 19:
          await p.fill("#nama0", "Tes & Cek");
          break;
        case 20:
          await p.fill("#logo", "<svg>");
          await p.click("#lihat");
          assert.match(await p.textContent("#pesan"), /nilai d/);
          await p.fill("#logo", "M50 5L95 50L50 95L5 50Z");
          break;
        case 21:
          await p.fill(
            "#ikon",
            (await p.inputValue("#ikon")).replace(
              /^Bus.*$/m,
              "Rumah | M3 11L12 3L21 11V21H3Z",
            ),
          );
          break;
        case 29:
          await p.fill("#a", "Nur");
          break;
      }
      await p.click("#lihat");
      const f = p.frames()[1];
      if (!f)
        throw Error("Gagal pratinjau: " + (await p.textContent("#pesan")));
      await f.waitForFunction((t) => document.title === t, judul);
      let proyek = await unduh("#simpan"),
        file = await unduh("#unduh");
      await buka(proyek);
      await p.setViewportSize({ width: 360, height: 800 });
      await p.click("#mulai");
      assert.equal(await p.inputValue("#judul"), judul);
      assert(
        await p.evaluate(() => {
          const d = document
            .querySelector("#studio-editor")
            .shadowRoot.querySelector("dialog");
          return d.scrollWidth <= d.clientWidth + 1;
        }),
      );
      await buka(file);
      assert.equal(await p.title(), judul);
      assert.equal(await p.locator("#studio-editor").count(), 0);
      assert(
        await p.evaluate(() => document.documentElement.scrollWidth <= 360),
      );
      switch (id) {
        case 8:
          await p.click('[data-work="0"]');
          await p.locator("#view video").evaluate((v) => v.play());
          await p.waitForFunction(
            () => document.querySelector("#view video").currentTime > 0,
          );
          await p.click("#close");
          await p.locator("#view video").waitFor({ state: "detached" });
          await p.click('[data-work="1"]');
          assert(
            await p.locator("#view img").evaluate((x) => x.naturalWidth > 0),
          );
          break;
        case 9:
          assert.equal(await p.textContent("h1"), "Dekat pantai");
          await p.click("#bawah");
          break;
        case 10:
          await p.click("article button");
          await p.fill("form input", "Ayu");
          assert.match(await hasil("form button"), /Kelas gitar/);
          break;
        case 11:
          for (let i = 0; i < 3; i++) {
            await p.locator(".group button").nth(i).click();
            assert.equal(await p.textContent("output"), "Label baru " + i);
            await p.waitForFunction(
              (j) =>
                document.querySelector("#contoh img").naturalWidth === 50 + j,
              i,
            );
          }
          await p.locator("input").press("Home");
          await p.click("canvas");
          assert.equal(await p.textContent("output"), "Label baru 0");
          break;
        case 12:
          assert.equal(await p.inputValue("textarea"), "Proyek uji 01");
          await p.waitForFunction(
            () => document.querySelector("audio").duration === 1,
          );
          break;
        case 13:
          assert.match(await hasil("#simpanJadwal"), /Lewat 5/);
          break;
        case 14:
          for (let i of [0, 1]) await p.locator("li button").nth(i).click();
          assert(await p.isDisabled(".primary"));
          await p.locator("li button").nth(1).click();
          assert.match(await hasil(".primary"), /09.30/);
          break;
        case 15:
          assert.match(await p.textContent("output"), /Mika/);
          await p.click("main button");
          await p.evaluate(() => {
            function lompat() {
              if (!main) return;
              if (
                !y &&
                rintangan.some((r) => r - jarak < 245 && r - jarak > 210)
              )
                document.querySelector("main button").click();
              requestAnimationFrame(lompat);
            }
            lompat();
          });
          await p.waitForFunction(
            () => document.querySelector("output").value.includes("Terkirim"),
            null,
            { timeout: 18000 },
          );
          break;
        case 16:
          assert.equal(await p.textContent("#kerja"), "Sapu taman");
          await p.click("#kerja");
          await p.click("#lagi");
          assert.match(await p.textContent("output"), /0 dari/);
          break;
        case 17:
          assert.equal(
            await p.evaluate(() =>
              badan.children.some(
                (c) => c.geometry?.type === "ExtrudeGeometry",
              ),
            ),
            true,
          );
          await p.getByText("Lari", { exact: true }).click();
          assert.match(await p.textContent("output"), /Lari/);
          break;
        case 18:
          assert.match(await p.textContent("output"), /50.0 cm/);
          {
            const obj = JSON.parse(await hasil("#save")).object;
            assert.equal(obj.children.length, 10);
            assert.equal(obj.matrix[13], 0);
            assert.equal(obj.name, judul);
            assert(Math.abs(obj.children[0].matrix[0] - 50 / 45) < 0.0001);
          }
          break;
        case 19:
          assert.match(await hasil("#save"), /Tes &amp; Cek/);
          break;
        case 20: {
          const board = await hasil("#papan");
          assert.equal(board.match(/M50 5L95/g).length, 40);
          assert.equal(
            (await sharp(Buffer.from(board)).metadata()).width,
            1000,
          );
          break;
        }
        case 21:
          assert.match(await hasil("#set"), /id="Rumah"/);
          break;
        case 29:
          await p.setInputFiles("input[type=file]", pic);
          await p.fill("#menu", "Nasi | 10000 | 0,1\nEs | 2001 | 0,1,2,3");
          await p.fill("#total", "12000");
          await p.click("form button");
          assert(await p.isDisabled("#txt"));
          await p.fill("#total", "12001");
          await p.click("form button");
          assert.match(await hasil("#txt"), /Nur · makan Rp5.501/);
          break;
      }
      assert.deepEqual(err, []);
      log.push({
        id,
        hasil: path.basename(file),
        proyek: path.basename(proyek),
        uji: "Lulus",
      });
      console.log(id, "OK");
    } catch (e) {
      console.error(id, e.message.slice(0, 550), err);
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
} finally {
  await b.close();
  if (!ids.length)
    fs.writeFileSync(
      path.join(qa, "uji-ekspor.json"),
      JSON.stringify(log, null, 2),
    );
  if (
    path.resolve(path.dirname(tmp)) === path.resolve(qa) &&
    path.basename(tmp).startsWith("uji-")
  )
    fs.rmSync(tmp, { recursive: true, force: true });
}
