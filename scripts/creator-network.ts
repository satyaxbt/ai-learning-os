import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  applicationSchema,
  blankAccount,
  emptyForm,
  formats,
  type Platform,
  socialSchema,
} from "../src/studio/creators/schema";
import { headers, buildRows, tabs } from "../src/studio/creators/rows";
import { writeApplication } from "../src/studio/creators/sheets";
import { POST } from "../src/app/api/creator-network/route";

const draft = emptyForm();
draft.requestId = randomUUID();
draft.profile = {
  ...draft.profile,
  name: "Roster QA",
  email: "test@example.com",
  niches: ["AI Video & Filmmaking", "Other"],
  nicheOther: "Animation",
  languages: ["English", "Indonesian"],
  countries: ["Indonesia", "Canada", "Other"],
  countryOther: "France",
};
draft.social = {
  ...draft.social,
  accounts: [
    {
      ...blankAccount(),
      handle: "@rosterqa",
      url: "https://x.com/rosterqa",
      followers: "12300",
      low: "500",
      high: "900",
    },
    {
      ...blankAccount(),
      platform: "YouTube",
      handle: "@rosterqa",
      url: "https://youtube.com/@rosterqa",
      followers: "1200",
    },
  ],
  example: "https://x.com/rosterqa/status/123",
};
draft.offers = [
  {
    quote: false,
    custom: "",
    prices: { "Standalone post": "125.50", Thread: "250" },
  },
  { quote: true, custom: "", prices: {} },
];
draft.consent = true;

function checkSocialLinks() {
  // Profile, equivalent profile copied via Share, and accepted post formats.
  const fixtures: Record<Platform, [string, string, ...string[]]> = {
    X: [
      "x.com/rosterqa",
      "twitter.com/RosterQA/?s=21",
      "x.com/rosterqa/status/123?s=46",
      "mobile.twitter.com/rosterqa/status/123",
      "x.com/i/status/123",
      "x.com/i/web/status/123",
      "t.co/AbCd1234",
    ],
    Instagram: [
      "instagram.com/rosterqa",
      "www.instagram.com/rosterqa/?igsh=example",
      "instagram.com/p/AbCd/",
      "instagram.com/reel/AbCd/?igsh=example",
      "instagram.com/share/reel/AbCd/",
      "instagr.am/p/AbCd/",
    ],
    TikTok: [
      "tiktok.com/@rosterqa",
      "www.tiktok.com/@rosterqa/?lang=en",
      "vt.tiktok.com/ZTestABC1/",
      "www.tiktok.com/@rosterqa/video/123",
    ],
    YouTube: [
      "youtube.com/@rosterqa",
      "m.youtube.com/@rosterqa?si=example",
      "youtu.be/abc-123?si=test",
      "youtube.com/shorts/ABC",
      "youtube.com/watch?v=ABC",
    ],
    LinkedIn: [
      "linkedin.com/in/rosterqa",
      "www.linkedin.com/in/rosterqa/?trk=test",
      "linkedin.com/posts/rosterqa_activity-123",
      "linkedin.com/feed/update/urn:li:activity:123/",
      "lnkd.in/e-x_AbCd",
    ],
    Facebook: [
      "facebook.com/rosterqa",
      "m.facebook.com/rosterqa?ref=share",
      "fb.watch/abc-123/",
      "facebook.com/share/p/AbCd/",
      "fb.com/rosterqa/posts/123",
      "m.facebook.com/share/r/AbCd/",
      "facebook.com/permalink.php?story_fbid=123&id=456",
    ],
    Threads: [
      "threads.com/@rosterqa",
      "www.threads.net/@rosterqa/?xmt=abc",
      "threads.net/t/AbC_123/",
      "threads.com/@RosterQA/post/AbCd",
      "www.threads.com/share/AbCd-123/?xmt=test",
      "threads.net/share/AbCd/",
    ],
    Other: [
      "example.org/writer",
      "example.org/writer#bio",
      "example.org/writer?post=123",
      "example.org/post/abc",
    ],
  };
  for (const platform of Object.keys(fixtures) as Platform[]) {
    const [profile, duplicate, ...posts] = fixtures[platform];
    const social = {
      ...draft.social,
      accounts: [
        {
          ...draft.social.accounts[0],
          platform,
          url: "https://" + profile,
          platformOther: platform === "Other" ? "Newsletter" : "",
        },
      ],
      example: "https://" + posts[0],
    };
    for (const field of ["example", "second"] as const) {
      for (const post of posts) {
        const url = "https://" + post;
        const parsed = socialSchema.parse({ ...social, [field]: url });
        assert.equal(parsed[field], url);
      }
      for (const bad of [
        profile,
        duplicate,
        ...(platform === "Other" ? [] : ["example.org/post/123"]),
      ]) {
        assert(
          !socialSchema.safeParse({ ...social, [field]: "https://" + bad })
            .success,
          bad,
        );
      }
    }
  }
  for (const [platform, url] of [
    ["X", "t.co.example.org/abc"],
    ["X", "t.co/abc/extra"],
    ["LinkedIn", "lnkd.in.example.org/abc"],
    ["LinkedIn", "lnkd.in/"],
    ["Threads", "threads.com/@another/post/123"],
    ["Threads", "threads.net/@t/post/123"],
    ["Threads", "threads.com/share/"],
    ["Threads", "threads.com.example.org/share/abc"],
  ] as const) {
    const account = {
      ...draft.social.accounts[0],
      platform,
      url: "https://" + fixtures[platform][0],
    };
    assert(
      !socialSchema.safeParse({
        ...draft.social,
        accounts: [account],
        example: "https://" + url,
      }).success,
      url,
    );
  }
}

async function main() {
  checkSocialLinks();
  const data = applicationSchema.parse(draft);
  const id = "QA-" + randomUUID(),
    rows = buildRows(data, id, new Date());
  assert.equal(rows.Creators.length, 1);
  assert.equal(rows.Accounts.length, 2);
  assert.equal(rows.Rates.length, 3);
  assert.equal(rows.Rates[0][7], 125.5);
  assert.equal(rows.Rates[2][7], "");
  assert.equal(rows.Rates[2][8], "Quote after brief");
  assert.equal(rows.Accounts[0][6], 12300);
  const tiktok = structuredClone(draft);
  tiktok.social.accounts[0].platform = "TikTok";
  tiktok.social.accounts[0].url = "https://www.tiktok.com/@rosterqa";
  tiktok.offers[0].prices = { Video: "125" };
  tiktok.social.example = "https://vt.tiktok.com/ZTestABC1/";
  tiktok.social.second = "https://vm.tiktok.com/ZTestABC2/?share=1";
  const shared = applicationSchema.parse(tiktok);
  assert.deepEqual(
    buildRows(shared, id, new Date()).Creators[0].slice(10, 12),
    [tiktok.social.example, tiktok.social.second],
  );
  for (const url of [
    "https://www.tiktok.com/t/ZTestABC3/",
    "https://www.tiktok.com/@RosterQA/video/123456789?lang=en",
    "https://www.tiktok.com/@rosterqa/photo/123456789",
  ]) {
    assert(
      applicationSchema.safeParse({
        ...tiktok,
        social: { ...tiktok.social, example: url },
      }).success,
    );
  }
  for (const url of [
    "https://vt.tiktok.com/",
    "https://vt.tiktok.com/ZTestABC1/extra",
    "https://vt.tiktok.com.example.org/ZTestABC1/",
    "https://www.tiktok.com/@wrong/video/123456789",
    "https://www.tiktok.com/@t/video/123456789",
    tiktok.social.accounts[0].url,
  ]) {
    for (const field of ["example", "second"]) {
      const result = applicationSchema.safeParse({
        ...tiktok,
        social: { ...tiktok.social, [field]: url },
      });
      assert(!result.success, url);
      assert.deepEqual(result.error.issues[0].path, ["social", field]);
    }
  }
  for (const tab of tabs)
    for (const row of rows[tab]) {
      assert.equal(row[0], id);
      assert.equal(row.length, headers[tab].length);
      assert(!row.includes(undefined as never));
    }
  for (const mutate of [
    (d: typeof draft) => d.profile.countries.push("Brazil"),
    (d: typeof draft) => (d.profile.countryOther = " "),
    (d: typeof draft) => (d.profile.countryOther = "France, Spain"),
    (d: typeof draft) =>
      d.profile.niches.push("AI for Work & Business", "AI Image & Design"),
    (d: typeof draft) => (d.profile.email = ""),
    (d: typeof draft) => (d.social.primary = 2),
    (d: typeof draft) => (d.social.accounts[0].high = "20"),
    (d: typeof draft) => (d.social.example = "https://x.com/wrong/status/1"),
    (d: typeof draft) => (d.social.accounts[0].url = "javascript:void(0)"),
    (d: typeof draft) => (d.offers[0].prices = {}),
    (d: typeof draft) => (d.offers[0].prices = { Reel: "20" }),
    (d: typeof draft) => (d.offers[0].prices = { Thread: "-1" }),
    (d: typeof draft) => (d.offers[0].prices = { Thread: "1.333" }),
    (d: typeof draft) => (d.consent = false),
  ]) {
    const bad = structuredClone(draft);
    mutate(bad);
    const response = await POST(
      new Request("http://localhost/api/creator-network", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(bad),
      }),
    );
    assert.equal(response.status, 422, mutate.toString());
  }
  const custom = structuredClone(draft);
  custom.social.accounts[1].platform = "Other";
  custom.social.accounts[1].platformOther = "Newsletter";
  custom.offers[1] = { quote: false, custom: "Newsletter feature", prices: {} };
  const missingPrice = applicationSchema.safeParse(custom);
  assert(!missingPrice.success);
  assert.deepEqual(missingPrice.error.issues[0].path, [
    "offers",
    1,
    "prices",
    "Custom deliverable",
  ]);
  custom.offers[1].prices["Custom deliverable"] = "45.50";
  const customRows = buildRows(applicationSchema.parse(custom), id, new Date());
  assert.deepEqual(customRows.Rates[2].slice(6), [
    "Newsletter feature",
    45.5,
    "Fixed rate",
  ]);
  assert.equal(Object.values(formats).flat().length, 15);
  let writes = 0;
  await writeApplication(data, id, async (path, body) => {
    if (path.startsWith("?"))
      return {
        sheets: tabs.map((title, sheetId) => ({
          properties: { title, sheetId },
        })),
      };
    if (path.startsWith("/values"))
      return {
        valueRanges: [...tabs.map((k) => ({ values: [headers[k]] })), {}],
      };
    assert.equal(path, ":batchUpdate");
    const { requests } = body as {
      requests: {
        appendCells: {
          sheetId: number;
          rows: { values: { userEnteredValue: object }[] }[];
        };
      }[];
    };
    assert.equal(requests.length, 3);
    requests.forEach(({ appendCells }, index) => {
      assert.equal(appendCells.sheetId, index);
      const saved = appendCells.rows.map((row) =>
        row.values.map((c) => Object.values(c.userEnteredValue)[0]),
      );
      const expected = rows[tabs[index]];
      if (!index) expected[0][2] = saved[0][2];
      assert.deepEqual(saved, expected);
    });
    writes++;
    return { replies: [{}, {}, {}] };
  });
  assert.equal(writes, 1);
  await writeApplication(data, id, async (path) => {
    if (path.startsWith("?"))
      return {
        sheets: tabs.map((title, sheetId) => ({
          properties: { title, sheetId },
        })),
      };
    assert(path.startsWith("/values"));
    return {
      valueRanges: [
        ...tabs.map((k) => ({ values: [headers[k]] })),
        { values: [[id]] },
      ],
    };
  });
  console.log(
    "Creator validation, shared ID, three-tab transaction and retry checks passed.",
  );
}
void main();
