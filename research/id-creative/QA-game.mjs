import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const dir = fileURLToPath(new URL("./", import.meta.url)),
  home = path.resolve(dir, "../../content/indonesia/creative");
const base = path.join(home, "63/files");
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const log = [];
try {
  const p = await b.newPage({ viewport: { width: 1000, height: 625 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    const orig = window.requestAnimationFrame;
    let loop,
      time = 0;
    window.requestAnimationFrame = (fn) => {
      if (fn.name === "bingkai") {
        loop = fn;
        return 1;
      }
      return orig.call(window, fn);
    };
    window.tik = (n = 1) => {
      for (let j = 0; j < n; j++) {
        time += 100.00001;
        loop(time);
      }
    };
  });
  await p.goto(pathToFileURL(path.join(base, "pulau/index.html")).href);
  const cek = async (label) => {
    const result = await p.evaluate(() => ({
      x: gerak.x,
      z: gerak.z,
      inside: diDalam,
      flowers: jumlah(),
      lamp: nyala,
      cut: !obyek.get("atap").visible,
      ok: boleh(gerak.x, gerak.z),
    }));
    assert(result.ok);
    log.push({ label, ...result });
    console.log(
      label,
      result.x.toFixed(2),
      result.z.toFixed(2),
      result.inside,
      result.flowers,
      result.lamp,
    );
    return result;
  };
  const tick = async (n) => p.evaluate((n) => window.tik(n), n);
  const jalan = async (k, n) => {
    await p.keyboard.down(k);
    await tick(n);
    await p.keyboard.up(k);
    await tick(3);
  };
  const foto = async (key) =>
    sharp(await p.screenshot())
      .webp({ quality: 90 })
      .toFile(path.join(base, "uji-" + key + ".webp"));
  await tick(2);
  await cek("Awal");
  await jalan("w", 12);
  await jalan("a", 17);
  await p.keyboard.press("e");
  await tick(1);
  assert.equal((await cek("Petik barat")).flowers, 1);
  await jalan("d", 34);
  await p.keyboard.press("e");
  await tick(1);
  assert.equal((await cek("Petik timur")).flowers, 2);
  await jalan("a", 17);
  await jalan("w", 19);
  let v = await cek("Masuk pintu");
  assert(v.inside && v.cut);
  await foto("pondok");
  await p.keyboard.press("e");
  await tick(1);
  assert((await cek("Lentera")).lamp);
  await p.keyboard.down("q");
  for (let i = 0; i < 35; i++) {
    await tick(1);
    const blockers = await p.evaluate(() => {
      const d = cruza,
        from = sasaran,
        to = kamera.position;
      return [
        obyek.get("belakang").visible &&
          d(from, to, -3, 3, -8.01, -7.78, 0, 2.6),
        obyek.get("sisi1").visible &&
          d(from, to, 2.89, 3.11, -7.92, -2.92, 0, 2.6),
        obyek.get("sisi-1").visible &&
          d(from, to, -3.11, -2.89, -7.92, -2.92, 0, 2.6),
        obyek.get("atap").visible,
      ];
    });
    assert(!blockers.some(Boolean), "Dinding menghalangi kamera");
  }
  await p.keyboard.up("q");
  await tick(3);
  await cek("Rotasi kamera 35 sampel");
  await jalan("s", 21);
  assert(!(await cek("Keluar pondok")).inside);
  await jalan("d", 4);
  await jalan("w", 20);
  v = await cek("Tabrak dinding");
  assert(v.z > -2.61 && !v.inside);
  await p.keyboard.press("m");
  assert(await p.isVisible("dialog"));
  await p.click("#ulang");
  await p.waitForFunction(() => document.activeElement.id === "dunia");
  await tick(2);
  v = await cek("Ulang");
  assert(!v.lamp && v.flowers === 0);
  await p.keyboard.down("Shift");
  await jalan("s", 30);
  await p.keyboard.up("Shift");
  v = await cek("Pesisir");
  assert(v.z <= 16.31 && v.z >= 15.7);
  const coll = await p.evaluate(() =>
    penghalang.map((o) => ({ nama: o.id, solid: !boleh(o.x, o.z) })),
  );
  assert(coll.every((c) => c.solid));
  log.push({ centerTests: coll.length });
  await p.close();
  const u = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  u.on("pageerror", (e) => errors.push(e.message));
  const prefix = fs
    .readFileSync(path.join(home, "../../../src/workflows/reader.tsx"), "utf8")
    .match(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/)[0];
  await u.route("https://lokal.test/", (r) =>
    r.fulfill({
      contentType: "text/html",
      body: '<!doctype html><meta name="viewport" content="width=device-width"><body style="margin:0"><iframe width="390" height="844" style="border:0" sandbox="allow-scripts allow-downloads"></iframe>',
    }),
  );
  await u.goto("https://lokal.test/");
  await u.evaluate(
    (html) => {
      document.querySelector("iframe").srcdoc = html;
    },
    "<!doctype html>" +
      prefix +
      fs
        .readFileSync(path.join(base, "index.html"), "utf8")
        .replace(/<!doctype html>/i, ""),
  );
  const fr = u.frames()[1];
  await fr.waitForFunction(() => typeof gerak !== "undefined");
  const cdp = await u.context().newCDPSession(u);
  const touch = (type, x, y) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y }],
    });
  const drag = async (x, y, x2, y2) => {
    await touch("touchStart", x, y);
    await touch("touchMove", x2, y2);
    await u.waitForTimeout(350);
    await touch("touchEnd");
    await u.waitForTimeout(220);
  };
  await drag(82, 762, 82, 714);
  await drag(180, 298, 265, 320);
  const mobile = await fr.evaluate(() => ({
    z: gerak.z,
    yaw: gerak.arah,
    clear: stik.x === 0 && stik.y === 0,
  }));
  assert(mobile.z < 5.95 && Math.abs(mobile.yaw) > 0.05 && mobile.clear);
  await fr.tap("#peta");
  assert(await fr.isVisible("#petaIsi"));
  await fr.tap("#tutup");
  await fr.tap("#aksi");
  await fr.waitForFunction(
    () => document.querySelector("#info").textContent.length > 0,
    null,
    { timeout: 3000 },
  );
  log.push({ mobile });
  await u.close();
  const vpage = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  vpage.on("pageerror", (e) => errors.push(e.message));
  await vpage.goto(
    pathToFileURL(path.join(home, "8/files/studio/index.html")).href,
  );
  const t = Date.now();
  await vpage.tap(".showcase");
  assert.equal(await vpage.textContent("#judul"), "Luma");
  await vpage.tap("#tutup");
  await vpage.tap('nav a[href="#kontak"]');
  await vpage.waitForFunction(
    () =>
      document.querySelector('a[href^="mailto:"]').getBoundingClientRect().top <
      innerHeight,
  );
  log.push({
    automatedMs: Date.now() - t,
    route: "Luma → Tutup → Kontak → alamat terlihat. Tidak mengirim email.",
  });
  assert(Date.now() - t < 30000);
  await vpage.close();
  assert.deepEqual(errors, []);
  console.log("Selesai", log.slice(-3));
  fs.writeFileSync(
    path.join(dir, "uji-utama.json"),
    JSON.stringify(log, null, 2),
  );
} finally {
  await b.close();
}
