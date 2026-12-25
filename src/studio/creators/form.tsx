"use client";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  createContext,
  useContext,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Plus,
  Trash2,
  LockKeyhole,
  ChevronDown,
} from "lucide-react";
import { Logo } from "../controls";
import { mountSky } from "../sky";
import { Sprite } from "../banner";
import {
  profileSchema,
  socialSchema,
  applicationSchema,
  emptyForm,
  niches,
  countries,
  languages,
  platforms,
  formats,
  platformName,
  blankAccount,
  blankOffer,
  type Account,
  type Draft,
  type Platform,
} from "./schema";
import s from "./form.module.css";

const Errors = createContext<Record<string, string>>({});
function ErrorText({ id }: { id: string }) {
  const error = useContext(Errors)[id];
  return error ? (
    <span className={s.error} id={id + "-error"}>
      {error}
    </span>
  ) : null;
}
type FieldProps = {
  id: string;
  label: string;
  value: string;
  change: (v: string) => void;
  area?: boolean;
  optional?: boolean;
  usd?: boolean;
} & Pick<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "inputMode" | "placeholder" | "autoComplete"
>;
function Field({
  id,
  label,
  value,
  change,
  area,
  optional,
  usd,
  ...props
}: FieldProps) {
  const error = useContext(Errors)[id];
  const common = {
    id,
    value,
    placeholder: props.placeholder,
    "aria-invalid": !!error,
    "aria-describedby": error ? id + "-error" : undefined,
  };
  return (
    <div className={s.field}>
      <label htmlFor={id}>
        {label}
        {optional && <span> (optional)</span>}
      </label>
      {area ? (
        <textarea
          {...common}
          rows={3}
          onChange={(e) => change(e.target.value)}
        />
      ) : (
        <div className={usd ? s.money : undefined}>
          {usd && <span>$</span>}
          <input
            {...props}
            {...common}
            onChange={(e) => change(e.target.value)}
          />
        </div>
      )}
      <ErrorText id={id} />
    </div>
  );
}
function Banner({ title, intro }: { title: string; intro: string }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    button = useRef<HTMLButtonElement>(null);
  useEffect(() => mountSky(canvas.current!, button.current!, true), []);
  return (
    <aside className={s.banner}>
      <canvas ref={canvas} aria-hidden />
      <div className={s.copy}>
        <Logo />
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <button
        type="button"
        ref={button}
        className={s.wave}
        aria-label="Wave to Nurai"
      />
      <svg
        className={s.bot}
        aria-hidden
        viewBox="-2 -2 29 29"
        shapeRendering="crispEdges"
      >
        <Sprite name="bot" />
      </svg>
    </aside>
  );
}

const steps = ["Profile", "Accounts", "Rates"];
const headings = ["Creator profile", "Active social accounts", "Rates in USD"];
type Profile = Draft["profile"];
function ProfileStep({
  profile: p,
  set,
}: {
  profile: Profile;
  set: (a: Partial<Profile>) => void;
}) {
  function group(
    key: "niches" | "languages" | "countries",
    title: string,
    options: readonly string[],
    other: keyof Pick<Profile, "countryOther" | "nicheOther" | "languageOther">,
    custom: string,
  ) {
    const selected: string[] = p[key],
      cap = key === "languages" ? options.length : 3;
    const toggle = (value: string) => {
      const on = selected.includes(value);
      if (!on && selected.length >= cap) return;
      set({
        [key]: on ? selected.filter((v) => v !== value) : [...selected, value],
        ...(value === "Other" && on ? { [other]: "" } : {}),
      });
    };
    const id = "profile." + key;
    return (
      <fieldset id={id} tabIndex={-1} className={s.group}>
        <legend>
          {title}
          {key === "countries" && <span> (optional)</span>}
        </legend>
        <div className={s.note}>
          {key === "languages" ? (
            "Select all languages you publish in."
          ) : (
            <>
              {key === "countries"
                ? "Choose up to 3 countries."
                : "Choose up to 3 niches."}
              <span aria-live="polite">{selected.length} / 3</span>
            </>
          )}
        </div>
        <div className={s.options}>
          {options.map((o) => {
            const on = selected.includes(o);
            return (
              <button
                key={o}
                type="button"
                aria-pressed={on}
                disabled={!on && selected.length >= cap}
                onClick={() => toggle(o)}
              >
                {on && <Check size={15} strokeWidth={3} />}
                {o}
              </button>
            );
          })}
        </div>
        <ErrorText id={id} />
        {selected.includes("Other") && (
          <Field
            id={"profile." + other}
            label={custom}
            value={p[other]}
            change={(v) => set({ [other]: v })}
            placeholder={
              key === "languages" ? "Separate languages with commas" : undefined
            }
          />
        )}
      </fieldset>
    );
  }
  return (
    <>
      <Field
        id="profile.name"
        label="Display name"
        value={p.name}
        change={(name) => set({ name })}
        autoComplete="nickname"
        placeholder="Your name or creator alias"
      />
      <fieldset className={s.group}>
        <legend>How can we reach you?</legend>
        <p className={s.note}>Add at least one contact method.</p>
        <div className={s.pair}>
          <Field
            id="profile.telegram"
            label="Telegram username"
            value={p.telegram}
            change={(telegram) => set({ telegram })}
            placeholder="@username"
          />
          <Field
            id="profile.email"
            type="email"
            label="Email"
            value={p.email}
            change={(email) => set({ email })}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>
      </fieldset>
      {group("niches", "AI niches", niches, "nicheOther", "Other AI niche")}
      {group(
        "languages",
        "Content languages",
        languages,
        "languageOther",
        "Other languages",
      )}
      {group(
        "countries",
        "Where is most of your audience based?",
        countries,
        "countryOther",
        "Other country",
      )}
    </>
  );
}

function SocialStep({
  data,
  set,
}: {
  data: Draft;
  set: (a: Partial<Draft>) => void;
}) {
  const { social, offers } = data;
  const { accounts, primary } = social;
  function update(a: Partial<Draft["social"]>) {
    set({ social: { ...social, ...a } });
  }
  function change(i: number, patch: Partial<Account>) {
    set({
      social: {
        ...social,
        accounts: accounts.map((a, j) => (i === j ? { ...a, ...patch } : a)),
      },
      ...(patch.platform
        ? { offers: offers.map((o, j) => (i === j ? blankOffer() : o)) }
        : {}),
    });
  }
  function remove(i: number) {
    set({
      offers: offers.filter((_, j) => j !== i),
      social: {
        ...social,
        accounts: accounts.filter((_, j) => j !== i),
        primary: primary === i ? 0 : primary > i ? primary - 1 : primary,
      },
    });
  }
  const main = accounts[primary];
  return (
    <>
      {accounts.map((a, i) => {
        const base = "social.accounts." + i + ".";
        function field(
          key: Exclude<keyof Account, "platform">,
          label: string,
          placeholder: string,
          type: "text" | "url" | "tel" = "text",
        ) {
          return (
            <Field
              id={base + key}
              label={label}
              value={a[key]}
              change={(v) => change(i, { [key]: v })}
              placeholder={placeholder}
              type={type === "tel" ? "text" : type}
              inputMode={type === "tel" ? "numeric" : undefined}
            />
          );
        }
        return (
          <fieldset
            className={s.block}
            key={i}
            aria-label={"Account " + (i + 1)}
          >
            <div className={s.between}>
              <h3>Account {i + 1}</h3>
              {accounts.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(i)}
                  aria-label={"Remove account " + (i + 1)}
                >
                  <Trash2 size={17} />
                  Remove
                </button>
              )}
            </div>
            <label className={s.check}>
              <input
                type="radio"
                name="primary"
                checked={i === primary}
                onChange={() =>
                  set({
                    social: { ...social, primary: i },
                    offers: offers.map((o) => ({ ...o, quote: false })),
                  })
                }
              />
              Primary account
            </label>
            <div className={s.pair}>
              <div className={s.field}>
                <label htmlFor={base + "platform"}>Platform</label>
                <div className={s.select}>
                  <select
                    id={base + "platform"}
                    value={a.platform}
                    onChange={(e) =>
                      change(i, {
                        platform: e.target.value as Platform,
                        platformOther: "",
                      })
                    }
                  >
                    {platforms.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                  <ChevronDown size={17} />
                </div>
              </div>
              {field("handle", "Handle", "@creator")}
            </div>
            {a.platform === "Other" &&
              field("platformOther", "Platform name", "e.g. Bluesky")}
            {field("url", "Profile URL", "https://…", "url")}
            {field(
              "followers",
              a.platform === "YouTube"
                ? "Subscribers"
                : "Followers or subscribers",
              "e.g. 12000",
              "tel",
            )}
            <div>
              <strong>
                Typical views or impressions <span>(optional)</span>
              </strong>
              <p className={s.note}>
                Use a range from your last 10 organic posts.
              </p>
              <div className={s.range}>
                {field("low", "Minimum", "e.g. 2500", "tel")}
                {field("high", "Maximum", "e.g. 6000", "tel")}
              </div>
            </div>
          </fieldset>
        );
      })}
      {accounts.length < 30 && (
        <button
          className={s.add}
          type="button"
          onClick={() => {
            set({
              social: { ...social, accounts: [...accounts, blankAccount()] },
              offers: [...offers, blankOffer()],
            });
            requestAnimationFrame(() =>
              document
                .getElementById(
                  "social.accounts." + accounts.length + ".platform",
                )
                ?.focus(),
            );
          }}
        >
          <Plus size={18} />
          Add another account
        </button>
      )}
      <div className={s.group}>
        <h3>Show us your work</h3>
        <p className={s.note}>
          Share a post from your primary account
          {main.handle
            ? " (" + main.handle + " on " + platformName(main) + ")"
            : ""}
          .
        </p>
      </div>
      <Field
        id="social.example"
        label="Example post URL"
        type="url"
        placeholder="https://…"
        value={social.example}
        change={(example) => update({ example })}
      />
      <Field
        id="social.second"
        label="Second example URL"
        optional
        type="url"
        placeholder="https://…"
        value={social.second}
        change={(second) => update({ second })}
      />
      <Field
        id="social.campaigns"
        label="Past brand campaign links"
        optional
        area
        placeholder="One URL per line"
        value={social.campaigns}
        change={(campaigns) => update({ campaigns })}
      />
    </>
  );
}

function RateStep({
  data,
  set,
}: {
  data: Draft;
  set: (a: Partial<Draft>) => void;
}) {
  const { social, offers } = data;
  return (
    <>
      <p className={s.note}>
        Enter your price for one sponsored deliverable published organically on
        your account. Add at least one rate for your primary account or choose
        “Quote after brief.”
      </p>
      {social.accounts.map((a, i) => {
        const o = offers[i],
          base = "offers." + i + ".";
        function update(patch: Partial<typeof o>) {
          set({
            offers: offers.map((v, j) => (j === i ? { ...v, ...patch } : v)),
          });
        }
        return (
          <fieldset
            className={s.block}
            key={i}
            aria-label={platformName(a) + " rates"}
          >
            <div>
              <h3>
                {platformName(a)} · {a.handle}
              </h3>
              <p className={s.note}>
                {social.primary === i ? "Primary account" : "Optional rates"}
              </p>
            </div>
            {social.primary === i && (
              <>
                <label className={s.check}>
                  <input
                    type="checkbox"
                    id={base + "quote"}
                    checked={o.quote}
                    onChange={(e) => update({ quote: e.target.checked })}
                  />
                  Quote after brief
                </label>
                <ErrorText id={base + "quote"} />
              </>
            )}
            {!o.quote && (
              <>
                {a.platform === "Other" && (
                  <Field
                    id={base + "custom"}
                    label="Custom deliverable name"
                    placeholder="e.g. Newsletter feature"
                    value={o.custom}
                    change={(custom) => update({ custom })}
                  />
                )}
                <div className={s.rates}>
                  {formats[a.platform].map((k) => (
                    <Field
                      key={k}
                      id={base + "prices." + k.replaceAll(" ", "-")}
                      label={k}
                      value={o.prices[k] ?? ""}
                      inputMode="decimal"
                      placeholder="USD"
                      usd
                      change={(v) => {
                        const prices = { ...o.prices };
                        if (!v.trim()) delete prices[k];
                        else prices[k] = v.replace(",", ".");
                        update({ prices });
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </fieldset>
        );
      })}
      <Field
        id="kit"
        type="url"
        label="Rate card or media kit URL"
        optional
        placeholder="https://…"
        value={data.kit}
        change={(kit) => set({ kit })}
      />
      <Field
        id="turnaround"
        label="Turnaround time"
        optional
        placeholder="e.g. 5 business days"
        value={data.turnaround}
        change={(turnaround) => set({ turnaround })}
      />
      <Field
        id="packages"
        label="Packages or add-ons"
        optional
        area
        placeholder="Cross-posting, UGC production, paid ad usage rights…"
        value={data.packages}
        change={(packages) => set({ packages })}
      />
      <div className={s.privacy}>
        <p>
          Our agency will use your details to evaluate your fit for paid brand
          campaigns. Your profile and rates stay private.
        </p>
        <label className={s.check}>
          <input
            type="checkbox"
            id="consent"
            checked={data.consent}
            onChange={(e) => set({ consent: e.target.checked })}
          />
          I agree that NuraiLabs may contact me about relevant campaigns.
        </label>
        <ErrorText id="consent" />
      </div>
    </>
  );
}

export function CreatorForm({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  const [step, setStep] = useState(0),
    [data, setData] = useState(emptyForm),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [saving, setSaving] = useState(false),
    [failed, setFailed] = useState(false);
  const busy = useRef(false),
    id = useRef(""),
    heading = useRef<HTMLHeadingElement>(null);
  function go(n: number) {
    setStep(n);
    setErrors({});
    setFailed(false);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }
  function set(patch: Partial<Draft>) {
    setData((prev) => ({ ...prev, ...patch }));
    setErrors({});
    setFailed(false);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy.current) return;
    if (step === 2) id.current ||= crypto.randomUUID();
    const body = {
      ...data,
      requestId: id.current,
      offers: data.offers.map((o, i) =>
        o.quote && data.social.primary === i
          ? { ...blankOffer(), quote: true }
          : { ...o, quote: false },
      ),
    };
    const result =
      step === 0
        ? profileSchema.safeParse(data.profile)
        : step === 1
          ? socialSchema.safeParse(data.social)
          : applicationSchema.safeParse(body);
    if (!result.success) {
      const map: Record<string, string> = {};
      const prefix = ["profile.", "social.", ""][step];
      for (const issue of result.error.issues)
        map[prefix + issue.path.join(".").replaceAll(" ", "-")] ??=
          issue.message;
      setErrors(map);
      const first = Object.keys(map)[0];
      requestAnimationFrame(() => {
        const el = document.getElementById(first);
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ block: "center" });
      });
      return;
    }
    if (step < 2) {
      go(step + 1);
      return;
    }
    busy.current = true;
    setSaving(true);
    setFailed(false);
    try {
      const r = await fetch("/api/creator-network", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(30000),
      });
      if (!r.ok || (await r.json()).saved !== true) throw Error();
      go(3);
      setData(emptyForm());
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }
  return (
    <div className={s.shell}>
      <Banner title={title} intro={intro} />
      <div className={s.body}>
        {step === 3 ? (
          <section className={s.success} role="status">
            <CheckCircle2 size={48} />
            <h2 tabIndex={-1} ref={heading}>
              Application received
            </h2>
            <p>
              Thanks for sharing your work. We’ll reach out when a campaign fits
              your content and audience.
            </p>
            <Link href="/" className="primary">
              Visit NuraiLabs <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <Errors.Provider value={errors}>
            <form onSubmit={submit} noValidate aria-busy={saving}>
              <ol className={s.steps} aria-label="Application progress">
                {steps.map((v, i) => (
                  <li
                    key={v}
                    aria-current={i === step ? "step" : undefined}
                    data-active={i <= step}
                  >
                    <span>{i < step ? <Check size={16} /> : i + 1}</span>
                    {v}
                  </li>
                ))}
              </ol>
              <h2 tabIndex={-1} ref={heading}>
                {headings[step]}
              </h2>
              <fieldset className={s.fields} disabled={saving}>
                {step === 0 ? (
                  <ProfileStep
                    profile={data.profile}
                    set={(patch) =>
                      set({ profile: { ...data.profile, ...patch } })
                    }
                  />
                ) : step === 1 ? (
                  <SocialStep data={data} set={set} />
                ) : (
                  <RateStep data={data} set={set} />
                )}
                {Object.keys(errors).length > 0 && (
                  <div role="alert" className="sr-only">
                    {Object.values(errors)[0]}
                  </div>
                )}
                {failed && (
                  <p role="alert" className={s.error}>
                    We couldn’t confirm your submission. Your entries are still
                    here. Please try again.
                  </p>
                )}
                <div className={s.bottom}>
                  {step > 0 && (
                    <button type="button" onClick={() => go(step - 1)}>
                      <ArrowLeft size={17} />
                      Back
                    </button>
                  )}
                  <button type="submit" className="primary">
                    {saving
                      ? "Saving…"
                      : failed
                        ? "Try again"
                        : step === 2
                          ? "Submit application"
                          : "Continue"}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </fieldset>
              <div className={s.private}>
                <LockKeyhole size={15} />
                Private roster for paid brand campaigns
              </div>
            </form>
          </Errors.Provider>
        )}
      </div>
    </div>
  );
}
