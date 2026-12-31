"use client";
import Link from "next/link";
import { useState, useContext, useEffect, useRef } from "react";
import {
  Bookmark,
  Clock3,
  ArrowUpRight,
  Globe2,
  CodeXml,
  Clapperboard,
  Play,
  Pause,
  Braces,
  Blocks,
  MessageSquareText,
  Check,
  Copy,
} from "lucide-react";
import { Saved } from "@/studio/controls";
import {
  duration,
  costName,
  level,
  verification,
  categories,
  type Summary,
} from "./types";
import s from "./workflows.module.css";
export const kit = (slug: string) => "/workflow-kits/" + slug;
export function useLocal(key: string, initial: string[] = []) {
  const [list, set] = useState(initial),
    [failed, fail] = useState(false);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(v) && v.every((i) => typeof i === "string")) set(v);
    } catch {
      fail(true);
    }
  }, [key]);
  function change(v: string[]) {
    set(v);
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      fail(true);
    }
  }
  return {
    list,
    change,
    failed,
    toggle: (v: string) =>
      change(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]),
  };
}
export function Save({ slug, title }: { slug: string; title: string }) {
  const { ids, toggle } = useContext(Saved),
    key = "project/" + slug,
    on = ids.includes(key);
  return (
    <button
      type="button"
      className={s.save}
      aria-label={(on ? "Hapus dari tersimpan untuk " : "Simpan ") + title}
      aria-pressed={on}
      onClick={() => toggle(key)}
    >
      <Bookmark size={19} fill={on ? "currentColor" : "none"} />
    </button>
  );
}
export function ToolIcon({ tool }: { tool: string }) {
  const Icon =
    (
      {
        Browser: Globe2,
        "Node.js": Braces,
        Playwright: CodeXml,
        FFmpeg: Clapperboard,
        "Chrome Extensions": Blocks,
        ChatGPT: MessageSquareText,
      } as Record<string, typeof Globe2>
    )[tool] || CodeXml;
  return (
    <span title={tool}>
      <Icon aria-hidden size={16} />
      <span className="sr-only">{tool}</span>
    </span>
  );
}
export function Media({
  slug,
  title,
  video,
  large = false,
  eager = false,
}: {
  slug: string;
  title: string;
  video: boolean;
  large?: boolean;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null),
    [playing, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
    });
    io.observe(el);
    function hide() {
      if (document.hidden) el?.pause();
    }
    document.addEventListener("visibilitychange", hide);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);
  const base = kit(slug);
  if (!video)
    return (
      <img
        className={s.picture}
        loading={large || eager ? "eager" : "lazy"}
        width={1280}
        height={720}
        alt={title}
        src={base + ".webp"}
      />
    );
  return (
    <>
      <video
        className={s.picture}
        ref={ref}
        controls={large}
        preload={large ? "metadata" : "none"}
        muted
        playsInline
        loop={!large}
        poster={large || eager ? base + ".webp" : undefined}
        aria-label={title}
        onPlay={() => set(true)}
        onPause={() => set(false)}
        src={base + ".mp4"}
      />
      {!large && !eager && !playing && (
        <img loading="lazy" className={s.poster} alt="" src={base + ".webp"} />
      )}
      {!large && (
        <button
          className={s.play}
          aria-label={(playing ? "Jeda " : "Putar ") + title}
          onClick={() => {
            if (playing) ref.current?.pause();
            else void ref.current?.play().catch(() => set(false));
          }}
        >
          {playing ? (
            <Pause size={17} fill="white" />
          ) : (
            <Play size={17} fill="white" />
          )}
        </button>
      )}
    </>
  );
}
export function Card({
  w,
  priority = false,
}: {
  w: Summary;
  priority?: boolean;
}) {
  return (
    <article className={s.card}>
      <div className={s.frame}>
        <Media slug={w.slug} title={w.title} video={w.video} eager={priority} />
        <span className={s.mediaLabel}>{w.label}</span>
        <Save slug={w.slug} title={w.title} />
      </div>
      <div className={s.caption}>
        <span>
          {String(w.id).padStart(2, "0")} · {categories[w.category]}
        </span>
        <span className={s.toolnames}>
          {w.models.length
            ? w.models.slice(0, 2).join(" · ")
            : w.requiredTools.slice(0, 2).join(" · ")}
        </span>
      </div>
      <h3>
        <Link prefetch={false} href={"/pustaka/workflow/2027/" + w.slug}>
          {w.title}
          <ArrowUpRight size={18} />
        </Link>
      </h3>
      <div className={s.metrics}>
        <Clock3 size={15} />
        {duration(w.minutes)} <b>·</b>
        {level[w.difficulty]}
        <b>·</b>
        {costName(w.access)}
      </div>
      <div className={s.stamp}>{verification[w.status]}</div>
    </article>
  );
}
export function CopyText({
  value,
  label = "Salin",
  disabled = false,
}: {
  value: string;
  label?: string;
  disabled?: boolean;
}) {
  const [mode, set] = useState("");
  useEffect(() => {
    set("");
  }, [value]);
  useEffect(() => {
    if (mode === "Tersalin") {
      const t = setTimeout(() => set(""), 2500);
      return () => clearTimeout(t);
    }
  }, [mode]);
  return (
    <>
      <button
        type="button"
        disabled={disabled}
        className={s.button}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            set("Tersalin");
          } catch {
            set("Pilih dan salin");
          }
        }}
      >
        {mode === "Tersalin" ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">{mode || label}</span>
      </button>
      {mode === "Pilih dan salin" && (
        <textarea
          aria-label="Salin manual"
          readOnly
          value={value}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </>
  );
}
