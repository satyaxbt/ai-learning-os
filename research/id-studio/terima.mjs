// Jalankan terhadap build lokal. Hanya memakai akun sementara milik proses uji.
import fs from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createInterface } from "node:readline";
const root = "reports/screenshots/";
fs.mkdirSync(root, { recursive: true });
const tmp = fs.mkdtempSync(root + "terima-");
const items = JSON.parse(fs.readFileSync("src/workflows/index.json", "utf8"));
const b = await chromium.launch({ channel: process.env.CHANNEL || "chrome" });
const p = await b.newPage({
  baseURL: process.env.BASE_URL || "http://127.0.0.1:3211",
});
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(7000);
const slug = (id) => items.find((w) => w.id === id).slug;
const get = async (locator) => {
  const waiting = p.waitForEvent("download");
  await locator.click();
  const f = await waiting;
  const target = tmp + "/" + f.suggestedFilename();
  await f.saveAs(target);
  return target;
};
const unpack = (file, dir) => {
  assert.equal(
    spawnSync("python", ["-m", "zipfile", "-e", file, dir]).status,
    0,
  );
};
const load = async (id) => {
  await p.goto("/pustaka/workflow/2027/" + slug(id));
  await p.getByText("Coba demo", { exact: true }).click();
  return p.frameLocator("iframe");
};
try {
  const deck = await load(61);
  await deck.locator("select").selectOption("pelajar");
  await deck.locator("summary").click();
  await deck.locator("textarea").nth(1).fill("Waktu kelas sore");
  await deck.locator("#update").click();
  const page = await get(deck.locator("#standalone"));
  await p.goto(pathToFileURL(page).href);
  assert.equal(
    await p.locator("section:visible h1").textContent(),
    "Waktu kelas sore",
  );
  await p.click("#next");
  assert.equal(await p.locator("option").count(), 1);
  const cards = await load(49);
  await cards.locator("#brand").fill("Kelas Sore");
  const zip = await get(cards.locator("#package"));
  unpack(zip, tmp + "/buyer");
  await p.goto(pathToFileURL(tmp + "/buyer/index.html").href);
  assert.equal(await p.inputValue("#brand"), "Kelas Sore");
  await get(p.locator("#png"));
  for (const id of [59, 60])
    unpack("public/workflow-kits/" + slug(id) + ".zip", tmp + "/" + id);
  for (const match of [/Selesai A12/, /Selesai C30/, /Tidak ada bahan baru/]) {
    const r = spawnSync(process.execPath, ["malam.mjs"], {
      cwd: tmp + "/59",
      encoding: "utf8",
    });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, match);
  }
  const server = spawn(process.execPath, ["layanan.mjs"], {
    cwd: tmp + "/60",
    windowsHide: true,
  });
  try {
    const lines = createInterface({ input: server.stdout })[
      Symbol.asyncIterator
    ]();
    const read = async () => {
      const { value } = await lines.next();
      assert(value);
      return value;
    };
    const addr = await read(),
      a = (await read()).split(" ").at(-1),
      b = (await read()).split(" ").at(-1);
    assert.equal(addr, "http://127.0.0.1:4179");
    await p.goto(addr);
    await p.fill("#key", a);
    await p.setInputFiles("#files", {
      name: "barang.csv",
      mimeType: "text/csv",
      buffer: Buffer.from("barang,jumlah\nTas,17\nPensil,4"),
    });
    await p.click("#go");
    const path = await get(p.locator("div a").first());
    assert.equal(JSON.parse(fs.readFileSync(path, "utf8"))[0].jumlah, "17");
    await p.fill("#key", b);
    const wait = p.waitForResponse((r) => r.url().endsWith("/jobs"));
    await p.click("#list");
    assert.deepEqual(await (await wait).json(), []);
    assert.equal(await p.locator("div a").count(), 0);
  } finally {
    if (server.exitCode === null) {
      const done = once(server, "exit");
      server.kill();
      await done;
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "Ekspor iframe 49 & 61, antrean tiga putaran 59, layanan dua tim 60 lulus.",
  );
} finally {
  await b.close();
}
