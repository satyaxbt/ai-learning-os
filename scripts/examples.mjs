import { chromium } from "@playwright/test";
import fs from "node:fs";
const data = JSON.parse(fs.readFileSync(".review/modules.json", "utf8"));
const [poster, pdf] = data[3].lessons.map((l) => l.input);
const b = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
try {
  const p = await b.newPage({ viewport: { width: 800, height: 1000 } });
  await p.setContent(
    "<style>body{background:#aed8f7;color:#07163e;padding:80px;font:bold 52px system-ui}h1{line-height:1}</style><h1></h1><div></div>",
  );
  const [title, ...lines] = poster.split("“")[1].split("”")[0].split(" • ");
  await p.locator("h1").evaluate((el, t) => (el.textContent = t), title);
  await p
    .locator("div")
    .evaluate((el, t) => (el.innerText = t), lines.join("\n"));
  await p.screenshot({ path: ".review/poster.png" });
  await p.setContent('<h1 style="break-after:page"></h1><p></p>');
  await p.locator("h1").evaluate((el, t) => (el.textContent = t), title);
  await p
    .locator("p")
    .evaluate((el, t) => (el.textContent = t), pdf.split("“")[1].split("”")[0]);
  await p.pdf({
    path: ".review/contoh.pdf",
    format: "A5",
    margin: { top: "18mm", left: "18mm" },
  });
} finally {
  await b.close();
}
