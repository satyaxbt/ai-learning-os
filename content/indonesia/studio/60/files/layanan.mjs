// Peladen latihan hanya untuk loopback. Token sesi berubah setiap kali proses dimulai.
import http from "node:http";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import assert from "node:assert/strict";
const accounts = new Map(
  [1, 2].map((i) => [
    randomUUID(),
    { nama: "Tim " + i, batas: 3, jobs: new Map() },
  ]),
);
const convert = (csv) => {
  if (typeof csv !== "string" || csv.includes('"')) throw Error();
  const [keys, ...rows] = csv
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .map((x) => x.split(",").map((y) => y.trim()));
  if (
    !keys.every(Boolean) ||
    new Set(keys).size !== keys.length ||
    !rows.length ||
    rows.some((row) => row.length !== keys.length)
  )
    throw Error();
  return rows.map((row) => Object.fromEntries(keys.map((k, i) => [k, row[i]])));
};
const server = http.createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(body));
  };
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/html;charset=utf-8",
      "Cache-Control": "no-store",
      "X-Frame-Options": "DENY",
    });
    res.end(
      '<!doctype html><html lang=id><meta name=viewport content="width=device-width,initial-scale=1"><title>Ubah Tabel</title><style>body{max-width:640px;margin:6vh auto;padding:20px;font:18px/1.5 system-ui;background:#f1f6ff;color:#132955}input,button{font:inherit;max-width:100%;margin-top:12px}button{display:block;padding:10px 16px;background:#164db5;color:white;border:0;border-radius:6px}a{display:block;margin-top:10px}output{display:block}</style><h1>Ubah Tabel</h1><p>CSV sederhana tanpa tanda kutip. Maksimal 512 KiB per berkas dan tiga pekerjaan per tim dalam satu sesi.</p><label>Kunci tim <input type=password id=key></label><br><label>CSV <input type=file id=files accept=".csv" multiple></label><button id=go>Konversi</button><button id=list>Lihat hasil saya</button><output></output><div></div><script>(' +
        client.toString() +
        ")()</script></html>",
    );
    return;
  }
  const account = accounts.get(
    req.headers.authorization?.replace(/^Bearer /, ""),
  );
  if (!account) return send(401, "Periksa kunci tim.");
  if (req.method === "GET" && req.url === "/jobs")
    return send(200, [...account.jobs.keys()]);
  if (req.method === "GET" && req.url.startsWith("/jobs/")) {
    const result = account.jobs.get(req.url.slice(6));
    return result ? send(200, result) : send(404, "Tidak ada hasil ini.");
  }
  if (req.method !== "POST" || req.url !== "/jobs")
    return send(404, "Tujuan tidak tersedia.");
  try {
    const chunks = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > 524288) return send(413, "Berkas lebih dari 512 KiB.");
      chunks.push(c);
    }
    const data = convert(Buffer.concat(chunks).toString("utf8"));
    if (account.jobs.size >= account.batas)
      return send(429, "Kuota tim habis. Unduh hasil sebelum menutup sesi.");
    const id = randomUUID();
    account.jobs.set(id, data);
    return send(201, id);
  } catch {
    return send(400, "CSV perlu judul unik dan jumlah kolom yang sama.");
  }
});
function client() {
  const q = (s) => document.querySelector(s);
  async function call(url, body) {
    const response = await fetch(url, {
      method: body ? "POST" : "GET",
      body,
      headers: { Authorization: "Bearer " + q("#key").value.trim() },
    });
    const result = await response.json();
    if (!response.ok) throw Error(result);
    return result;
  }
  async function list() {
    const box = q("div");
    box.replaceChildren();
    for (const id of await call("/jobs")) {
      const a = document.createElement("a");
      a.textContent = "Unduh " + id.slice(0, 8) + ".json";
      a.download = id + ".json";
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify(await call("/jobs/" + id), null, 2)]),
      );
      box.append(a);
    }
  }
  q("#key").oninput = () => q("div").replaceChildren();
  q("#go").onclick = async () => {
    try {
      const files = q("#files").files;
      if (!files.length) throw Error("Pilih CSV.");
      for (const f of files) await call("/jobs", f);
      q("output").textContent = "Konversi selesai.";
      await list();
    } catch (err) {
      q("output").textContent =
        err.message + " Cek hasil saya untuk pekerjaan sebelumnya.";
    }
  };
  q("#list").onclick = () =>
    list().catch((err) => (q("output").textContent = err.message));
}
const testing = process.argv.includes("--test");
server.listen(testing ? 0 : 4179, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
if (testing) {
  const [a, b] = accounts.keys();
  const request = (key, path = "", body) =>
    fetch(base + "/jobs" + path, {
      method: body ? "POST" : "GET",
      headers: { Authorization: "Bearer " + key },
      body,
    });
  try {
    assert.equal((await request("invalid")).status, 401);
    assert.equal((await request(a, "", "a,a\n1,2")).status, 400);
    const csv = "a,b\n1,2";
    const id = await (await request(a, "", csv)).json();
    assert.deepEqual(await (await request(a, "/" + id)).json(), [
      { a: "1", b: "2" },
    ]);
    assert.equal((await request(b, "/" + id)).status, 404);
    assert.deepEqual(await (await request(b)).json(), []);
    for (const code of [201, 201, 429])
      assert.equal((await request(a, "", csv)).status, code);
    assert.equal((await request(b, "", csv)).status, 201);
    console.log("9 pemeriksaan layanan lulus.");
  } finally {
    server.close();
  }
} else {
  console.log(base);
  for (const [key, a] of accounts) console.log(a.nama, key);
}
