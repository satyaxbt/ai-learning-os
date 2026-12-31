import fs from "node:fs";
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
const qa = fileURLToPath(new URL("./", import.meta.url));
const base = path.resolve(qa, "../../content/indonesia/creative/8/files");
const studio = path.join(base, "studio");
for (const [file, w] of [
  ["luma.webp", 1250],
  ["luma-680.webp", 680],
]) {
  await sharp(path.join(qa, "produk.png"))
    .resize(w)
    .webp({ quality: 91 })
    .toFile(path.join(studio, "aset", file));
}
for (const file of ["nipis.png", "beri.png", "cetak.py"])
  fs.copyFileSync(path.join(qa, file), path.join(base, "sumber", file));
const get = (f) => fs.readFileSync(path.join(studio, f), "utf8");
let html = get("index.html")
  .replace(
    /<link rel="stylesheet" href="gaya.css"\s*\/?>/,
    "<style>" + get("gaya.css") + "</style>",
  )
  .replace(
    '<script src="karya.js"></script>',
    () => "<script>" + get("karya.js") + "</script>",
  );
for (const f of fs.readdirSync(path.join(studio, "aset"))) {
  if (f.endsWith("txt")) continue;
  const ty = f.endsWith("svg")
    ? "image/svg+xml"
    : f.endsWith("woff2")
      ? "font/woff2"
      : "image/webp";
  html = html.replaceAll(
    "aset/" + f,
    "data:" +
      ty +
      ";base64," +
      fs.readFileSync(path.join(studio, "aset", f)).toString("base64"),
  );
}
fs.writeFileSync(path.join(base, "index.html"), html);
console.log("Ukuran demo", html.length);
