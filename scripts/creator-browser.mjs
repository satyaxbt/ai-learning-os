import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs";
const baseURL = "http://127.0.0.1:3225";
const browser = await chromium.launch({
  channel: process.env.CHANNEL || "chrome",
});
const errors = [];
try {
  const p = await browser.newPage({
    baseURL,
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(8000);
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("/creator-network", {
    waitUntil: "networkidle",
    timeout: 45000,
  });
  const by = (id) => p.locator('[id="' + id + '"]');
  const fill = (id, v) => by(id).fill(v);
  const button = (name, parent = p) =>
    parent.getByRole("button", { name, exact: true });
  const click = async (name) => button(name).click();
  const checkWidth = async () =>
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  const shot = async (name, fullPage = true) => {
    if (process.env.SHOTS) {
      fs.mkdirSync("reports/screenshots", { recursive: true });
      await p.screenshot({
        style: ".skip:not(:focus){visibility:hidden}",
        path: "reports/screenshots/network-" + name + ".png",
        fullPage,
      });
    }
  };
  await p
    .getByRole("heading", { name: "Join our AI Creator Network" })
    .waitFor();
  await p.waitForFunction(
    () => document.querySelector("canvas")?.height === 338,
  );
  await shot("desktop", false);
  for (const width of [1024, 768, 320, 390]) {
    await p.setViewportSize({ width, height: 844 });
    await checkWidth();
  }
  await shot("profile");
  await click("Continue");
  await by("profile.name-error").waitFor();
  await fill("profile.name", "Test Creator");
  await click("Continue");
  await by("profile.telegram-error").waitFor();
  await fill("profile.email", "creator@example.com");
  await click("AI Video & Filmmaking");
  await click("AI Image & Design");
  await click("Vibe Coding & Developer Tools");
  assert(await button("AI Tools & Tutorials").isDisabled());
  await click("AI Image & Design");
  await button("Other", by("profile.niches")).click();
  await fill("profile.nicheOther", "Education");
  await click("English");
  await click("Indonesian");
  const group = by("profile.countries");
  const expected = [
    "Indonesia",
    "United States",
    "United Kingdom",
    "India",
    "Philippines",
    "Malaysia",
    "Singapore",
    "Vietnam",
    "Thailand",
    "Japan",
    "South Korea",
    "Australia",
    "Canada",
    "Germany",
    "Brazil",
    "Other",
  ];
  assert.deepEqual(await group.locator("button").allTextContents(), expected);
  await click("Indonesia");
  await click("United Kingdom");
  await button("Other", group).click();
  assert(await button("Brazil").isDisabled());
  await click("Continue");
  await by("profile.countryOther-error").waitFor();
  await fill("profile.countryOther", "France");
  await button("Other", group).click();
  assert(!(await by("profile.countryOther").count()));
  await click("Brazil");
  assert(await button("Other", group).isDisabled());
  await click("Brazil");
  await button("Other", group).click();
  await fill("profile.countryOther", "France");
  await shot("selected");
  await click("Continue");
  await checkWidth();
  await fill("social.accounts.0.handle", "@tester");
  await fill("social.accounts.0.url", "https://x.com/tester");
  await fill("social.accounts.0.followers", "1600");
  await fill("social.accounts.0.low", "150");
  await fill("social.accounts.0.high", "420");
  await click("Add another account");
  await by("social.accounts.1.platform").selectOption("Instagram");
  await fill("social.accounts.1.handle", "@creator");
  await fill("social.accounts.1.url", "https://instagram.com/creator");
  await fill("social.accounts.1.followers", "5200");
  await p.getByRole("radio").nth(1).check();
  await fill("social.example", "https://x.com/tester/status/32");
  await click("Continue");
  await by("social.example-error").waitFor();
  await fill("social.example", "https://www.instagram.com/reel/test-123/");
  await shot("accounts");
  await click("Continue");
  await checkWidth();
  assert.equal(await p.getByLabel("Short", { exact: true }).count(), 0);
  await fill("offers.0.prices.Thread", "235.50");
  await click("Submit application");
  await by("offers.1.quote-error").waitFor();
  await by("offers.1.quote").check();
  await click("Submit application");
  await by("consent-error").waitFor();
  await by("consent").check();
  await click("Back");
  await click("Continue");
  assert(await by("offers.1.quote").isChecked());
  await shot("rates");
  const requests = [];
  let release;
  const gate = new Promise((ok) => (release = ok));
  await p.route("**/api/creator-network", async (route) => {
    requests.push(route.request().postDataJSON());
    if (requests.length === 1) {
      await gate;
      return route.fulfill({ status: 503, json: { saved: false } });
    }
    return route.fulfill({ status: 200, json: { saved: true } });
  });
  await click("Submit application");
  await button("Saving…").waitFor();
  assert(await button("Saving…").isDisabled());
  await p.locator("form").evaluate((e) => e.requestSubmit());
  assert.equal(requests.length, 1);
  release();
  await button("Try again").waitFor();
  assert.equal(await by("offers.0.prices.Thread").inputValue(), "235.50");
  assert(await by("consent").isChecked());
  await click("Try again");
  await p.getByText("Application received", { exact: true }).waitFor();
  assert.equal(requests.length, 2);
  assert.deepEqual(requests[0], requests[1]);
  assert.equal(requests[0].social.primary, 1);
  assert.equal(requests[0].profile.countryOther, "France");
  assert.equal(requests[0].offers[1].quote, true);
  await shot("done");
  assert.equal(
    (
      await p.request.post("/api/creator-network", {
        headers: { Origin: baseURL },
        data: {},
      })
    ).status(),
    422,
  );
  for (const origin of ["http://127.0.0.1:9999", "https://example.org"]) {
    const response = await p.request.post("/api/creator-network", {
      headers: { Origin: origin },
      data: {},
    });
    assert.equal(response.status(), 403);
  }
  if (process.env.CHECK_UNCONFIGURED === "1") {
    assert.equal(
      (
        await p.request.post("/api/creator-network", { data: requests[0] })
      ).status(),
      503,
    );
  }
  const phone = await browser.newPage({
    baseURL,
    isMobile: true,
    hasTouch: true,
    viewport: { width: 360, height: 760 },
  });
  phone.setDefaultTimeout(10000);
  phone.on("pageerror", (e) => errors.push(e.message));
  await phone.goto("/creator-network", { waitUntil: "networkidle" });
  const tap = (name) => button(name, phone).tap();
  const field = (id) => phone.locator('[id="' + id + '"]');
  await field("profile.name").fill("Mobile creator");
  await field("profile.telegram").fill("@network_test");
  await tap("AI Tools & Tutorials");
  await tap("English");
  await tap("Continue");
  await field("social.accounts.0.handle").fill("@rosterqa");
  await field("social.accounts.0.followers").fill("12500");
  for (const [platform, profile, example, second] of [
    [
      "TikTok",
      "www.tiktok.com/@rosterqa",
      "vt.tiktok.com/ZTestABC1/",
      "vm.tiktok.com/ZTestABC2/?share=1",
    ],
    [
      "Threads",
      "threads.com/@rosterqa",
      "www.threads.com/share/AbCd/?xmt=test",
      "threads.net/t/AbCd/",
    ],
    ["X", "x.com/rosterqa", "x.com/i/status/123", "t.co/AbCd1234"],
    [
      "Instagram",
      "instagram.com/rosterqa",
      "instagr.am/p/ABC/",
      "instagram.com/share/reel/AbCd/",
    ],
    [
      "YouTube",
      "youtube.com/@rosterqa",
      "youtu.be/AbCd?si=test",
      "youtube.com/shorts/AbCd",
    ],
    [
      "LinkedIn",
      "linkedin.com/in/rosterqa",
      "lnkd.in/e-x_AbCd",
      "linkedin.com/posts/rosterqa_activity-123",
    ],
    [
      "Facebook",
      "facebook.com/rosterqa",
      "fb.watch/abc-123/",
      "facebook.com/share/r/AbCd/",
    ],
  ]) {
    await field("social.accounts.0.platform").selectOption(platform);
    await field("social.accounts.0.url").fill("https://" + profile);
    await field("social.example").fill("https://" + example);
    await field("social.second").fill("https://" + second);
    await tap("Continue");
    await field("offers.0.quote").waitFor();
    await tap("Back");
    assert.equal(
      await field("social.example").inputValue(),
      "https://" + example,
    );
    assert.equal(
      await field("social.second").inputValue(),
      "https://" + second,
    );
  }
  await field("social.second").fill("");
  await field("social.accounts.0.platform").selectOption("Other");
  await field("social.accounts.0.platformOther").fill("Newsletter");
  await field("social.accounts.0.handle").fill("writer");
  await field("social.accounts.0.followers").fill("0");
  await field("social.accounts.0.url").fill("https://example.org/writer");
  await field("social.example").fill("https://example.org/posts/guide");
  await tap("Continue");
  await field("offers.0.custom").fill("Newsletter feature");
  await tap("Submit application");
  await field("offers.0.prices.Custom-deliverable-error").waitFor();
  await field("offers.0.prices.Custom-deliverable").fill("75,50");
  await field("consent").check();
  assert(
    await phone.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  let custom;
  await phone.route("**/api/creator-network", (route) => {
    custom = route.request().postDataJSON();
    return route.fulfill({ status: 200, json: { saved: true } });
  });
  await tap("Submit application");
  await phone.getByText("Application received", { exact: true }).waitFor();
  assert.equal(custom.offers[0].prices["Custom deliverable"], "75.50");
  assert.deepEqual(custom.profile.countries, []);
  assert.deepEqual(errors, []);
  console.log(
    "Mobile flow OK, Other and caps, primary account, numeric rates, consent, pending guard and retry (simulated responses).",
  );
} finally {
  await browser.close();
}
