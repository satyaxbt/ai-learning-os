import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { beginner } from "../src/studio/catalog";
import { sequence, simulate } from "../src/studio/practice/activities";

const examples: Record<string, number[]> = {
  "M1.2": [2, 0],
  "M1.3": [1, 0, 1],
  "M1.4": [2, 2],
  "M2.1": [0, 1, 1],
  "M2.2": [5, 1, 0],
  "M2.3": [1, 0],
  "M2.4": [1, 1, 1],
  "M3.1": [1, 1, 1],
  "M3.2": [1, 0, 1],
  "M3.3": [1, 1, 0],
  "M3.4": [1, 0, 1],
  "M5.1": [2, 1],
  "M5.2": [1, 1, 1],
  "M5.3": [2, 1, 2],
  "M5.4": [2, 1, 2],
  "M6.1": [2, 2, 1],
  "M6.2": [1, 1, 1],
  "M6.3": [1, 1, 1],
  "M7.1": [2, 1, 1],
  "M7.2": [13, 1],
  "M7.3": [1, 1, 1],
  "M7.4": [2, 2, 1],
};
const routes = beginner
  .flatMap((m) =>
    m.lessons.map((l) => ({
      code: l.code,
      url: "/course/" + m.slug + "/" + l.slug,
    })),
  )
  .slice(1);
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3211";
const dir = "reports/screenshots/build/";
async function test() {
  assert.equal(routes.length, 22);
  const browser = await chromium.launch(
    process.env.CHANNEL ? { channel: process.env.CHANNEL } : {},
  );
  const errors: string[] = [],
    images: string[] = [];
  try {
    const p = await browser.newPage({ baseURL, reducedMotion: "reduce" });
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => errors.push(e.message));
    const surface = p.locator("[data-practice]"),
      canvas = surface.locator("canvas");
    const pixels = () =>
      canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL());
    for (const { code, url } of routes) {
      const init = simulate(code, []),
        goal = examples[code];
      assert(!init.solved && simulate(code, goal).solved, code);
      await p.setViewportSize({ width: 1440, height: 940 });
      await p.goto(url);
      await p.waitForFunction(
        () =>
          document
            .querySelector<HTMLCanvasElement>("[data-practice] canvas")
            ?.getContext("2d")
            ?.getImageData(2, 2, 1, 1).data[3],
      );
      assert.equal(await surface.getAttribute("data-practice"), code);
      const before = await pixels();
      if (code === "M2.3" || code === "M6.2")
        await p.screenshot({ path: dir + code + ".png" });
      await p.setViewportSize({ width: 360, height: 810 });
      const controls = surface.locator("fieldset, [role=switch], label");
      assert.equal(await controls.count(), goal.length);
      for (const [i, item] of init.controls.entries()) {
        const el = controls.nth(i);
        if (item.value === goal[i]) continue;
        if (item.kind === "switch") await el.click();
        if (item.kind === "range") {
          const slider = el.locator("input");
          await slider.press("Home");
          for (let n = 0; n < goal[i]; n++) await slider.press("ArrowRight");
        }
        if (item.kind === "pick")
          await el.locator("button").nth(goal[i]).click();
        if (item.kind === "sequence")
          for (const j of sequence(goal[i]))
            await el.locator("button").nth(j).click();
      }
      await p.locator('[data-practice][data-solved="true"]').waitFor();
      await p.waitForTimeout(120);
      const after = await pixels();
      assert.notEqual(before === after, true, code + " unchanged");
      images.push(after);
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        code,
      );
      if (code === "M2.3" || code === "M6.2")
        await p.screenshot({ path: dir + code + "-solved.png" });
      await p.reload();
      await p.locator('[data-practice][data-solved="true"]').waitFor();
      await surface
        .getByRole("button", { name: "Ulangi", exact: true })
        .click();
      await p.locator('[data-practice][data-solved="false"]').waitFor();
      const sections = p.locator("article details");
      await sections.first().locator("summary").click();
      await sections.first().locator("section[id]").first().waitFor();
      await sections.last().locator("summary").click();
      await sections.last().locator("section[id]").first().waitFor();
      assert.deepEqual(errors, []);
      console.log(code, init.title, "OK");
    }
    assert.equal(new Set(images).size, routes.length);
    await p.setViewportSize({ width: 1220, height: 1330 });
    await p.setContent(
      '<main style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">' +
        images
          .map(
            (src, i) =>
              "<div>" +
              routes[i].code +
              '<img width="292" style="display:block;image-rendering:pixelated" src="' +
              src +
              '"></div>',
          )
          .join("") +
        "</main>",
    );
    await p.screenshot({ path: dir + "all-practice.png", fullPage: true });
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.goto("/pustaka/repo");
    await p.locator(".resources article").first().waitFor();
    await p.screenshot({ path: dir + "repo.png" });
    assert.equal(await p.locator(".resources article").count(), 15);
    await p.locator(".resources article button").first().click();
    await p.goto("/tersimpan");
    await p
      .getByRole("link", { name: /Generative AI for Beginners/ })
      .waitFor();
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.addInitScript(() =>
      Object.defineProperty(window, "localStorage", {
        get() {
          throw Error("blocked");
        },
      }),
    );
    await p.goto(routes[5].url);
    await p.waitForTimeout(400);
    const first = await pixels();
    await p.waitForTimeout(350);
    assert.notEqual(first === (await pixels()), true);
    await surface.getByRole("button", { name: "Jeda animasi" }).click();
    await p.waitForTimeout(150);
    const still = await pixels();
    await p.waitForTimeout(350);
    assert(still === (await pixels()));
    await surface.getByRole("button", { name: "Cepat" }).click();
    await p.locator('[data-practice][data-solved="true"]').waitFor();
    assert.deepEqual(errors, []);
    console.log("Repo bookmarks, animation, pause and blocked storage OK");
  } finally {
    await browser.close();
  }
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
