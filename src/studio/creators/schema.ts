import { z } from "zod";

export const niches = [
  "AI Video & Filmmaking",
  "AI Image & Design",
  "AI Agents & Automation",
  "Vibe Coding & Developer Tools",
  "AI Tools & Tutorials",
  "AI Research & Model Breakdowns",
  "AI for Work & Business",
  "Other",
] as const;
export const countries = [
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
] as const;
export const languages = [
  "English",
  "Indonesian",
  "Spanish",
  "Hindi",
  "Malay",
  "Filipino",
  "Japanese",
  "Portuguese",
  "French",
  "German",
  "Mandarin",
  "Other",
] as const;
export const formats = {
  X: ["Standalone post", "Thread", "Quote post"],
  Instagram: ["Reel", "Carousel", "Stories set"],
  TikTok: ["Video"],
  YouTube: ["Short", "Sponsored integration", "Dedicated video"],
  LinkedIn: ["Post"],
  Facebook: ["Reel", "Post"],
  Threads: ["Post"],
  Other: ["Custom deliverable"],
};
export type Platform = keyof typeof formats;
export const platforms = Object.keys(formats) as [Platform, ...Platform[]];
const domains: Record<Platform, string[]> = {
  X: ["x.com", "twitter.com"],
  Instagram: ["instagram.com"],
  TikTok: ["tiktok.com"],
  YouTube: ["youtube.com", "youtu.be"],
  LinkedIn: ["linkedin.com"],
  Facebook: ["facebook.com", "fb.com", "fb.watch"],
  Threads: ["threads.net", "threads.com"],
  Other: [],
};
const text = (max = 100) =>
  z.string().trim().max(max, "Please shorten this field.");
const required = (label: string) => text().min(1, "Enter " + label + ".");
const link = text(2048).refine((s) => {
  try {
    const u = new URL(s);
    return (
      /^https?:\/\//i.test(s) &&
      u.hostname.includes(".") &&
      !u.username &&
      !u.password &&
      !/\s/.test(s)
    );
  } catch {
    return false;
  }
}, "Enter a full URL starting with https://.");
const optionalLink = z.union([z.literal(""), link]);
const single = text(90).regex(/^[^,;|\n]*$/, "Enter one name only.");
const contacts = z.strictObject({
  name: required("your display name"),
  telegram: text().regex(
    /^@?[a-zA-Z][a-zA-Z0-9_]{3,31}$|^$/,
    "Enter a Telegram username, such as @yourname.",
  ),
  email: text(254).refine(
    (s) => !s || z.email().safeParse(s).success,
    "Enter a valid email address.",
  ),
  niches: z
    .array(z.enum(niches))
    .min(1, "Choose at least one niche.")
    .max(3, "Choose up to 3 niches."),
  nicheOther: single,
  languages: z
    .array(z.enum(languages))
    .min(1, "Choose at least one language.")
    .max(languages.length),
  languageOther: text(180),
  countries: z
    .array(z.enum(countries))
    .max(3, "Choose up to 3 audience countries."),
  countryOther: single,
});
export const profileSchema = contacts.superRefine((p, ctx) => {
  if (!p.telegram && !p.email)
    ctx.addIssue({
      code: "custom",
      path: ["telegram"],
      message: "Enter a Telegram username or an email address.",
    });
  for (const [field, custom, label] of [
    ["countries", "countryOther", "country"],
    ["niches", "nicheOther", "niche"],
    ["languages", "languageOther", "language"],
  ] as const) {
    const values: string[] = p[field];
    const add = (path: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message });
    if (new Set(values).size !== values.length)
      add(field, "Remove duplicate selections.");
    if (values.includes("Other")) {
      const extra = p[custom].split(",").map((s) => s.trim().toLowerCase());
      if (extra.some((s) => !s || s === "other" || !/\p{L}/u.test(s)))
        add(custom, "Enter the " + label + " name.");
      if (
        extra.some((s) => values.some((v) => v.toLowerCase() === s)) ||
        new Set(extra).size !== extra.length
      )
        add(custom, "Remove the duplicate " + label + ".");
    } else if (p[custom]) add(custom, "Select Other first.");
  }
});
const count = z
  .string()
  .trim()
  .regex(/^\d{1,15}$/, "Enter a whole number of 0 or more.")
  .transform(Number);
const maybeCount = z.union([z.literal(""), count]);
function match(platform: Platform, raw: string) {
  if (platform === "Other") return true;
  try {
    const u = new URL(raw);
    return (
      u.pathname !== "/" &&
      domains[platform].some(
        (d) => u.hostname === d || u.hostname.endsWith("." + d),
      )
    );
  } catch {
    return false;
  }
}

// TikTok's share links contain an opaque code, not the creator's handle.
function isTikTokShareLink({ hostname, pathname }: URL) {
  if (hostname === "vt.tiktok.com" || hostname === "vm.tiktok.com")
    return /^\/[A-Za-z0-9_-]+\/?$/.test(pathname);
  return (
    ["tiktok.com", "www.tiktok.com", "m.tiktok.com"].includes(hostname) &&
    /^\/t\/[A-Za-z0-9_-]+\/?$/.test(pathname)
  );
}

const account = z
  .strictObject({
    platform: z.enum(platforms),
    platformOther: text(65),
    handle: required("your handle").refine((s) => s !== "@", "Enter a handle."),
    url: link,
    followers: count,
    low: maybeCount,
    high: maybeCount,
  })
  .superRefine((a, ctx) => {
    const bad = (field: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [field], message });
    if (a.platform === "Other" && !a.platformOther)
      bad("platformOther", "Name the platform.");
    if (!match(a.platform, a.url))
      bad("url", "Enter your " + a.platform + " profile URL.");
    if (a.low === "" && a.high !== "")
      bad("low", "Enter the lower end of the range.");
    if (a.low !== "" && (a.high === "" || a.high < a.low))
      bad("high", "Enter an upper value at least as high as the lower value.");
  });
export const socialSchema = z
  .strictObject({
    accounts: z.array(account).min(1, "Add at least one account.").max(30),
    primary: z.number().int().nonnegative(),
    example: link,
    second: optionalLink,
    campaigns: text(5000).refine(
      (s) =>
        !s ||
        s
          .split(/\r?\n/)
          .filter((s) => s.trim())
          .every((s) => link.safeParse(s).success),
      "Enter one full campaign URL per line.",
    ),
  })
  .superRefine(({ accounts, primary, example, second }, ctx) => {
    const primaryAccount = accounts[primary];
    if (!primaryAccount) {
      ctx.addIssue({
        code: "custom",
        path: ["primary"],
        message: "Choose a primary account.",
      });
      return;
    }
    const seen = new Set<string>();
    accounts.forEach((a, i) => {
      const key = (
        platformName(a) +
        "/" +
        a.handle.replace(/^@/, "")
      ).toLowerCase();
      if (seen.has(key))
        ctx.addIssue({
          code: "custom",
          path: ["accounts", i, "handle"],
          message: "This account is already listed.",
        });
      seen.add(key);
    });
    for (const [field, url] of [
      ["example", example],
      ["second", second],
    ]) {
      if (!url) continue;
      if (!match(primaryAccount.platform, url) || url === primaryAccount.url)
        ctx.addIssue({
          code: "custom",
          path: [field],
          message:
            "Link a post on your primary " +
            platformName(primaryAccount) +
            " account.",
        });
      else if (["X", "TikTok", "Threads"].includes(primaryAccount.platform)) {
        const post = new URL(url);
        const tiktok = primaryAccount.platform === "TikTok";
        if (tiktok && isTikTokShareLink(post)) continue;
        const owner = post.pathname.split("/")[1]?.replace(/^@/, "");
        if (
          owner &&
          (tiktok || !["i", "t"].includes(owner)) &&
          owner.toLowerCase() !==
            primaryAccount.handle.replace(/^@/, "").toLowerCase()
        )
          ctx.addIssue({
            code: "custom",
            path: [field],
            message: "Use a post from your primary handle.",
          });
      }
    }
  });
const dollars = z
  .string()
  .trim()
  .regex(
    /^\d{1,12}(\.\d{1,2})?$/,
    "Enter a USD amount with up to two decimal places.",
  )
  .transform(Number)
  .refine((n) => n > 0, "Enter a positive USD amount.");
const offer = z.strictObject({
  quote: z.boolean(),
  custom: text(100),
  prices: z.record(z.string().max(40), dollars),
});
export const applicationSchema = z
  .strictObject({
    requestId: z.uuid(),
    profile: profileSchema,
    social: socialSchema,
    offers: z.array(offer).min(1).max(30),
    kit: optionalLink,
    turnaround: text(150),
    packages: text(2000),
    consent: z
      .boolean()
      .refine(
        (v) => v,
        "Please give permission to contact you about campaigns.",
      ),
  })
  .superRefine((data, ctx) => {
    const {
      social: { accounts, primary },
      offers,
    } = data;
    if (offers.length !== accounts.length)
      ctx.addIssue({
        code: "custom",
        path: ["offers"],
        message: "Check the rates for your accounts.",
      });
    offers.forEach((o, i) => {
      const a = accounts[i];
      if (!a) return;
      const keys = Object.keys(o.prices);
      const bad = (message: string, field = "quote") =>
        ctx.addIssue({ code: "custom", path: ["offers", i, field], message });
      if (keys.some((k) => !formats[a.platform].includes(k)))
        bad("Unknown format for this account.");
      if (o.quote && keys.length) bad("Choose a quote or enter prices.");
      if (!o.quote && !keys.length && i === primary)
        bad("Add a primary account rate or select Quote after brief.");
      if (a.platform === "Other" && !o.quote) {
        if (keys.length && !o.custom) bad("Name your deliverable.", "custom");
        if (!keys.length && o.custom)
          ctx.addIssue({
            code: "custom",
            path: ["offers", i, "prices", "Custom deliverable"],
            message: "Enter a rate for this deliverable.",
          });
      }
    });
  });
export type Application = z.output<typeof applicationSchema>;
export type Draft = z.input<typeof applicationSchema>;
export type Account = Draft["social"]["accounts"][number];
export function platformName(a: Pick<Account, "platform" | "platformOther">) {
  return a.platform === "Other" ? a.platformOther : a.platform;
}
export const blankAccount = (): Account => ({
  platform: "X",
  platformOther: "",
  handle: "",
  url: "",
  followers: "",
  low: "",
  high: "",
});
export const blankOffer = (): Draft["offers"][number] => ({
  quote: false,
  prices: {},
  custom: "",
});
export const emptyForm = (): Draft => ({
  requestId: "",
  profile: {
    name: "",
    email: "",
    telegram: "",
    niches: [],
    nicheOther: "",
    languages: [],
    languageOther: "",
    countries: [],
    countryOther: "",
  },
  social: {
    accounts: [blankAccount()],
    primary: 0,
    example: "",
    second: "",
    campaigns: "",
  },
  offers: [blankOffer()],
  kit: "",
  turnaround: "",
  packages: "",
  consent: false,
});
