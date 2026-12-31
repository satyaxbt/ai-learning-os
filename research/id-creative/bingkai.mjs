import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const dir = fileURLToPath(
  new URL("../../content/indonesia/creative/", import.meta.url),
);
const qa = fileURLToPath(new URL("./", import.meta.url));
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const ids = process.argv.slice(2).map(Number),
  log = [];
const reader = fs.readFileSync(
  path.join(dir, "../../../src/workflows/reader.tsx"),
  "utf8",
);
const csp = reader.match(
  /<meta http-equiv="Content-Security-Policy" content="[^"]*">/,
)[0];
try {
  for (let id of ids.length
    ? ids
    : [11, 10, 29, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]) {
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      acceptDownloads: true,
    });
    const err = [];
    p.setDefaultTimeout(4500);
    p.on("pageerror", (e) => err.push(e.message));
    const source = fs
      .readFileSync(
        path.join(
          dir,
          id +
            (id === 8 ? "/files/latihan/meja-karya.html" : "/files/index.html"),
        ),
        "utf8",
      )
      .replace(/<!doctype html>/i, "");
    try {
      await p.route("https://proyek.test/", (r) =>
        r.fulfill({
          contentType: "text/html",
          body: '<iframe title="Contoh" width="350" height="740" sandbox="allow-scripts allow-downloads"></iframe>',
        }),
      );
      await p.goto("https://proyek.test/");
      await p.evaluate(
        (data) => {
          document.querySelector("iframe").srcdoc = data;
        },
        '<!doctype html><meta charset="utf-8">' +
          csp +
          '<script>document.addEventListener("keydown",()=>{})</script>' +
          source,
      );
      const f = p.frameLocator("iframe");
      await f.locator("#mulai").click();
      await f.locator("#judul").fill("Karya & Uji " + id);
      await f.locator("#lihat").click();
      await f
        .frameLocator("#hasil iframe")
        .locator("main")
        .waitFor({ state: "visible" });
      const dl = async (btn) => {
        const [d] = await Promise.all([
          p.waitForEvent("download"),
          btn.click(),
        ]);
        assert((await d.path()).length);
        return fs.readFileSync(await d.path(), "utf8");
      };
      const page = await dl(f.locator("#unduh"));
      assert(page.includes("Karya & Uji " + id));
      assert(!page.includes("Content-Security-Policy"));
      assert(!page.includes('id="perakit"'));
      await f.locator("#tutup").click();
      if (id === 10) {
        await f.locator("article button").first().click();
        await f.locator("main form input").fill("Uji");
        assert.match(await dl(f.locator("main form button")), /Lukis pola/);
      }
      if (id === 29) {
        await f.locator("#manual summary").click();
        await f.locator("#total").fill("116725");
        await f.locator("#manual button").click();
        assert.match(await f.locator("output").textContent(), /Selisih/);
        await f.locator("#total").fill("116726");
        await f.locator("#manual button").click();
        assert.match(await f.locator("output").textContent(), /Cocok/);
      }
      assert.deepEqual(err, []);
      log.push(id);
      console.log(id, "OK");
    } catch (e) {
      console.error(id, e.message.slice(0, 350), err);
      process.exitCode = 1;
    } finally {
      await p.close();
    }
  }
} finally {
  await b.close();
  if (!ids.length)
    fs.writeFileSync(
      path.join(qa, "uji-iframe.json"),
      JSON.stringify(
        {
          konteks:
            "Chrome 350px, sandbox allow-scripts allow-downloads, CSP dari reader.tsx",
          uji: "Isi judul, pratinjau, ekspor tanpa editor. Uji formulir 10 dan 29.",
          lulus: log,
        },
        null,
        2,
      ),
    );
}
