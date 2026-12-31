import { readFileSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const file = (name) => new URL(name, import.meta.url);
const read = () =>
  JSON.parse(readFileSync(file("jadwal.json"), "utf8").replace(/^\uFEFF/, ""));
function agenda(data) {
  if (
    !data.hari?.trim() ||
    !Array.isArray(data.proyek) ||
    !data.invoice?.trim()
  )
    throw Error("Isi tanggal, proyek dan referensi invoice.");
  const angka = [data.jam, data.baru, ...data.proyek.map((p) => p.jam)];
  if (
    angka.some((n) => !Number.isFinite(n) || n < 0 || n > 24) ||
    data.proyek.some(
      (p) => !p.nama?.trim() || !["kurang", "lengkap"].includes(p.bahan),
    )
  )
    throw Error("Periksa jam, nama proyek dan status bahan.");
  const load = data.proyek.reduce((n, p) => n + p.jam, 0);
  const free = +(data.jam - load - data.baru).toFixed(3);
  return [
    data.hari +
      " / " +
      (free < 0 ? "Bentrok " + -free : "Sisa " + free) +
      " jam",
    data.jam + " tersedia − " + load + " terkunci − " + data.baru + " baru",
    ...data.proyek.map(
      (p) =>
        p.nama +
        ": " +
        p.jam +
        " jam" +
        (p.bahan === "kurang" ? " (minta bahan)" : ""),
    ),
    "Cek invoice " + data.invoice,
  ].join("\n");
}
const allowed = (u, chat) =>
  u.message?.chat?.type === "private" &&
  String(u.message.chat.id) === chat &&
  u.message.text?.trim() === "/pagi";
const dateKey = "offset.txt";
const flag = process.argv[2];
if (flag === "--test") {
  const s = {
    hari: "Tes",
    jam: 7,
    baru: 4,
    invoice: "X",
    proyek: [{ nama: "A", jam: 5, bahan: "kurang" }],
  };
  assert.match(agenda(s), /Bentrok 2/);
  assert.match(agenda({ ...s, jam: 9 }), /Sisa 0/);
  assert.throws(() => agenda({ ...s, hari: "" }));
  assert.throws(() => agenda({ ...s, jam: -1 }));
  const u = { message: { chat: { type: "private", id: 1 }, text: "/pagi" } };
  assert(allowed(u, "1"));
  assert(!allowed(u, "2"));
  console.log("6 pemeriksaan lokal lulus.");
} else if (flag === "--kenali") {
  const token = process.env.TELEGRAM_BOT_TOKEN,
    code = process.argv[3];
  if (!token || !/^\d{6}$/.test(code || ""))
    throw Error(
      "Siapkan token dan kode enam digit yang baru saja dikirim sendiri.",
    );
  try {
    const r = await fetch(
      "https://api.telegram.org/bot" + token + "/getUpdates",
      { redirect: "error", signal: AbortSignal.timeout(15000) },
    );
    const items = (await r.json()).result;
    const ids = new Set(
      items
        .filter(
          (u) =>
            u.message?.chat?.type === "private" &&
            u.message.text === "/start " + code,
        )
        .map((u) => u.message.chat.id),
    );
    if (ids.size !== 1) throw Error();
    console.log("ALLOWED_CHAT_ID", ...ids);
  } catch {
    console.error(
      "Cek koneksi dan kode /start enam digit di chat pribadi bot baru.",
    );
    process.exitCode = 1;
  }
} else if (flag === "--live") {
  const token = process.env.TELEGRAM_BOT_TOKEN,
    chat = process.env.ALLOWED_CHAT_ID;
  if (!token || !/^\d+$/.test(chat || ""))
    throw Error(
      "Isi TELEGRAM_BOT_TOKEN dan ALLOWED_CHAT_ID pribadi di lingkungan proses.",
    );
  const call = async (method, payload) => {
    const res = await fetch(
      "https://api.telegram.org/bot" + token + "/" + method,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(40000),
      },
    );
    const data = await res.json();
    if (!res.ok || !data.ok) throw Error();
    return data.result;
  };
  let offset = existsSync(file(dateKey))
    ? Number(readFileSync(file(dateKey), "utf8"))
    : 0;
  assert(Number.isSafeInteger(offset) && offset >= 0);
  console.log(
    "Mode aktif. Hanya perintah /pagi dari chat pribadi terdaftar. Ctrl+C untuk berhenti.",
  );
  try {
    for (;;) {
      const updates = await call("getUpdates", {
        offset,
        timeout: 20,
        allowed_updates: ["message"],
      });
      for (const u of updates) {
        if (u.update_id < offset) continue;
        if (allowed(u, chat)) {
          const text = agenda(read());
          if (text.length > 3900) throw Error();
          await call("sendMessage", { chat_id: chat, text });
        }
        offset = u.update_id + 1;
        writeFileSync(file(dateKey), String(offset));
      }
    }
  } catch {
    console.error(
      "Bot berhenti. Cek jaringan, akses bot, pembaca tunggal, isi jadwal dan panjang pesan.",
    );
    process.exitCode = 1;
  }
} else console.log(agenda(read()));
