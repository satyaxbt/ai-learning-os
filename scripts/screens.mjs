import { chromium } from "@playwright/test";
import fs from "node:fs";
const root = process.env.BASE_URL || "http://127.0.0.1:3210";
const dir =
  "reports/screenshots/" + (process.env.BASE_URL ? "build" : "review");
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch(
  process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
);
try {
  for (const width of [360, 390, 768, 1440]) {
    const p = await b.newPage({
      baseURL: root,
      viewport: { width, height: 900 },
    });
    p.on("pageerror", (e) => console.error("error", e.message.slice(0, 160)));
    for (const [name, path] of Object.entries({
      home: "/",
      examples: "/contoh-prompt",
      learn: "/belajar",
      beginner: "/belajar/pemula",
      tools: "/pustaka/tools",
      repo: "/pustaka/repo",
      lab: "/prompt-lab",
      lesson: process.env.BASE_URL
        ? "/course/mulai-dari-nol/peta-ekosistem-ai-2026"
        : "/belajar/pemula/m01/m01-l01",
      results: "/jelajah?q=UGC",
      prompt: "/pustaka/kucing",
      opened: "/prompt-lab/slide",
      blog: "/blog",
      article: process.env.BASE_URL
        ? "/blog/tutorial-bikin-ai-video-konsisten-2026"
        : "/blog/chatbot-atau-agent",
    })) {
      const res = await p.goto(path, { timeout: 90000 });
      if (!res.ok()) throw Error(path + " " + res.status());
      await p.addStyleTag({ content: "nextjs-portal{display:none}" });
      await p.waitForTimeout(350);

      await p.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((im) => {
            im.loading = "eager";
            return im.decode();
          }),
        );
      });
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      console.log(width, name, overflow);
      if (overflow > 1) throw Error("Horizontal overflow " + name);
      await p.screenshot({
        path: dir + "/" + width + "-" + name + ".png",
        fullPage: !["learn", "tools", "repo", "lab"].includes(name),
      });
      if (name === "examples") {
        const showcase = p.locator(".showcase");
        for (const [tab, key] of [
          ["Presentasi", "slide"],
          ["Excel", "excel"],
          ["Video AI", "video"],
        ]) {
          await showcase
            .getByRole("button", { name: tab, exact: true })
            .click();
          await p.waitForTimeout(320);
          if (
            await p.evaluate(
              () => document.documentElement.scrollWidth > innerWidth,
            )
          )
            throw Error("Overflow " + tab);
          await showcase.screenshot({
            path: dir + "/" + width + "-sample-" + key + ".png",
          });
        }
        await p.evaluate(() => window.scrollTo(0, 0));
      }
      if (width === 1440 && name === "home")
        for (const x of [1, 1439]) {
          await p.mouse.move(x, 340);
          await p.waitForTimeout(350);
          await p.screenshot({ path: dir + "/pointer-" + x + ".png" });
        }
    }
    await p.close();
  }
} finally {
  await b.close();
}
