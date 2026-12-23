import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const b = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
try {
  const p = await b.newPage({
    baseURL,
    viewport: { width: 1440, height: 900 },
  });
  p.setDefaultTimeout(5500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const root = p.locator("[data-bazar]");
  const shot = async (name) =>
    p.screenshot({ path: "reports/screenshots/build/" + name + ".png" });
  const button = (name) => root.getByRole("button", { name, exact: true });
  const answer = async (name) => button(name).click();
  const url = "/course/mulai-dari-nol/peta-ekosistem-ai-2026";
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(550);
  await shot("1440-bazar");
  assert.equal(await root.count(), 1);
  const frame = () => root.locator("canvas").evaluate((c) => c.toDataURL());
  const first = await frame();
  await p.waitForTimeout(320);
  assert.notEqual(first === (await frame()), true);
  await answer("Jeda animasi");
  await button("Putar animasi").waitFor();
  const paused = await frame();
  await p.waitForTimeout(230);
  assert.equal(paused === (await frame()), true);
  await answer("Putar animasi");
  for (const width of [1024, 768, 320, 390]) {
    await p.setViewportSize({ width, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (width === 390) await shot("390-bazar");
  }
  await answer("AI gambar");
  await root.getByText(/Gambar cocok/).waitFor();
  const answers = [
    "Chatbot",
    "Riset mendalam",
    "Percakapan suara",
    "AI gambar",
    "Agen coding",
    "Agen terjadwal",
  ];
  for (const [i, name] of answers.entries()) {
    if (i === 2) {
      await p.reload();
      await root.getByText("Tugas 3 dari 6").waitFor();
      await button(name).waitFor();
    }
    await answer(name);
    const sample = root.locator("output");
    const value = await sample.innerText();
    if (i === 3) await answer("Jeda animasi");
    const poster = i === 3 ? await frame() : null;
    await answer(
      ["Resmi", "Toko B", "Kopi panas", "Hangat", "Tambah satu", "Sabtu"][i],
    );
    assert.notEqual(value, await sample.innerText());
    if (i === 0) await shot("390-pesan");
    if (i === 3) {
      await p.waitForTimeout(150);
      assert.notEqual(poster === (await frame()), true);
      await answer("Putar animasi");
      await p.setViewportSize({ width: 1440, height: 900 });
    }
    if (i === 4) {
      assert.equal(await sample.innerText(), "2 gelas");
      await answer("Tambah satu");
      await answer("Ulangi tes");
      assert.equal(await sample.innerText(), "1 gelas");
    }
    if (i === 5) await shot("1440-stok");
    await answer(i === 5 ? "Lihat ringkasan" : "Tugas berikutnya");
  }
  assert.equal(await root.locator("dt").count(), 6);
  await p.reload();
  await answer("Ulangi simulasi");
  await button("Chatbot").waitFor();
  const reading = p.locator("article details summary").first();
  await reading.click();
  await p.locator("#enam-kategori-ai-2026").waitFor();
  await reading.click();
  await p.locator("article details summary").last().click();
  await p.locator("#peta-pilihan-pribadi").waitFor();
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    }),
  );
  await p.reload();
  await p.waitForTimeout(500);
  const still = await frame();
  await p.waitForTimeout(240);
  assert.equal(still === (await frame()), true);
  await answer("Chatbot");
  await answer("Tugas berikutnya");
  await button("Riset mendalam").waitFor();
  await p.locator(".finish .primary").click();
  await p.waitForURL((u) => u.pathname !== url);
  assert.equal(await root.count(), 0);
  await p.locator('[data-practice="M1.2"]').waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Bazar OK: six tasks, retry, samples, reload, replay, pause, reduced motion, unavailable storage, original prompt and next lesson",
  );
} finally {
  await b.close();
}
