import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
const qa = fileURLToPath(new URL("./", import.meta.url));
const folder = path.resolve(qa, "../../content/indonesia/creative/8/files");
const source = path.join(folder, "sumber");
const art = path.join(folder, "studio/aset");
for (const d of [art, source, path.join(folder, "latihan")])
  fs.mkdirSync(d, { recursive: true });
const older = path.join(folder, "latihan/meja-karya.html");
if (!fs.existsSync(older))
  fs.copyFileSync(path.join(folder, "index.html"), older);
const font =
  "https://fonts.gstatic.com/s/bricolagegrotesque/v10/3y9H6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiawA1Xp.woff2";
for (const [url, dst] of [
  [font, "bricolage.woff2"],
  [
    "https://raw.githubusercontent.com/google/fonts/main/ofl/bricolagegrotesque/OFL.txt",
    "OFL.txt",
  ],
]) {
  const file = path.join(art, dst);
  if (!fs.existsSync(file)) {
    const r = await fetch(url);
    if (!r.ok) throw Error(url);
    fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  }
}
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const flower = (x, y, r, bg, ink) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ')">' +
  repeat(
    12,
    (i) =>
      '<ellipse transform="rotate(' +
      i * 30 +
      ')" cy="-' +
      r * 0.55 +
      '" rx="' +
      r * 0.22 +
      '" ry="' +
      r * 0.58 +
      '" fill="' +
      bg +
      '"/>',
  ) +
  '<circle r="' +
  r * 0.43 +
  '" fill="' +
  ink +
  '"/></g>';
for (const [key, bg, fruit, ink, white, name] of [
  ["nipis", "#d4f64e", "#ff6323", "#143328", "#fff7db", "JERUK NIPIS"],
  ["beri", "#b9a0ff", "#ff4b88", "#29184c", "#fef0fc", "BERI HUTAN"],
]) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1024" viewBox="0 0 2048 1024">' +
    '<rect width="2048" height="1024" fill="' +
    bg +
    '"/>' +
    repeat(12, (i) =>
      flower(
        (i % 6) * 330 + 90,
        725 + Math.floor(i / 6) * 190 + (i % 2 ? 10 : -20),
        i % 2 ? 140 : 185,
        fruit,
        i % 2 ? ink : white,
      ),
    ) +
    '<g transform="translate(1010 0)" text-anchor="middle" fill="' +
    ink +
    '" font-family="Arial" font-weight="bold">' +
    '<rect x="-182" y="85" width="364" height="67" rx="34" fill="' +
    ink +
    '"/><text fill="' +
    bg +
    '" y="132" font-size="31" letter-spacing="4">SODA BUAH</text>' +
    '<text x="-14" y="426" font-family="Georgia" font-weight="bold" font-size="289" letter-spacing="-24">luma</text>' +
    '<text y="504" font-size="43" letter-spacing="4">' +
    name +
    "</text>" +
    '<rect x="-124" y="871" width="250" height="53" rx="27" fill="' +
    ink +
    '"/><text y="909" fill="' +
    white +
    '" font-size="32">330 ml</text></g>' +
    repeat(7, (i) =>
      flower(
        i < 4 ? 75 + i * 167 : 1440 + (i - 4) * 230,
        201 + (i % 3) * 84,
        65 + (i % 2) * 46,
        fruit,
        ink,
      ),
    ) +
    "</svg>";
  fs.writeFileSync(path.join(source, key + ".svg"), svg);
  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(qa, key + ".png"));
}
