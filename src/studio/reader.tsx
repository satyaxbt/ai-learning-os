"use client";
import { Banner } from "./banner";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, Check, Copy, Circle } from "lucide-react";
import { useReadingProgress } from "@/lib/progressStore";
import { number, type Unit, type Card } from "./model";
import { Photo, Save } from "./controls";
export function CopyButton({
  text,
  label = "Salin",
  disabled = false,
}: {
  text: string;
  label?: string;
  disabled?: boolean;
}) {
  const [status, set] = useState("");
  useEffect(() => set(""), [text]);
  return (
    <>
      <button
        disabled={disabled}
        className="copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("Tersalin");
          } catch {
            set("Salin manual");
          }
        }}
      >
        <Copy size={18} />
        {label}
      </button>
      <span role="status">{status}</span>
      {status === "Salin manual" && (
        <textarea
          aria-label="Salin manual"
          value={text}
          readOnly
          onFocus={(e) => e.target.select()}
          autoFocus
        />
      )}
    </>
  );
}
export function Prompt({
  text,
  values = {},
  label = "Buka prompt",
  expanded = false,
  sample,
}: {
  text: string;
  values?: Record<string, string>;
  label?: string;
  expanded?: boolean;
  sample?: Record<string, string>;
}) {
  const [open, set] = useState(expanded),
    [fields, edit] = useState<Record<string, string>>({});
  const names = Object.keys(values),
    complete = names.every((n) => fields[n]?.trim());
  const untouched = names.every((n) => !fields[n]);
  const exampleUsed = sample && names.every((n) => fields[n] === sample[n]);
  const filled = text.replace(/\[([^\]]+)\]/g, (all, n) =>
    Object.hasOwn(fields, n) ? fields[n].trim() || all : all,
  );
  return (
    <div className={expanded ? "builder" : "box builder"}>
      {!expanded && (
        <button aria-expanded={open} onClick={() => set(!open)}>
          {open ? "Tutup prompt" : label}
        </button>
      )}
      {open && (
        <>
          {sample && (untouched || exampleUsed) && (
            <button
              type="button"
              className="fillSample"
              onClick={() => edit(exampleUsed ? {} : sample)}
            >
              {exampleUsed ? "Hapus contoh" : "Isi dengan contoh"}
            </button>
          )}
          {names.map((n) => (
            <label key={n}>
              {n.toLowerCase().replaceAll("_", " ")}
              {n === "durasi" &&
                (text.includes("] menit") ? " (menit)" : " (detik)")}
              <textarea
                rows={
                  /catatan|transkrip|abstrak|bahan|contoh data/.test(n) ? 4 : 2
                }
                placeholder={values[n]}
                value={fields[n] || ""}
                onChange={(e) => edit({ ...fields, [n]: e.target.value })}
              />
            </label>
          ))}
          {expanded && <h2>Pratinjau prompt</h2>}
          <pre>{filled}</pre>
          <div className="inline">
            <CopyButton text={text} label="Salin template" />
            {!!names.length && (
              <CopyButton
                text={filled}
                disabled={!complete}
                label="Salin versi terisi"
              />
            )}
          </div>
          {!complete && (
            <small>Lengkapi semua isian untuk menyalin versi terisi.</small>
          )}
        </>
      )}
    </div>
  );
}
export function Road({ units }: { units: Unit[] }) {
  const [index, select] = useState(0),
    [pos, pick] = useState(0),
    [opened, open] = useState(true),
    { isDone, lastVisited } = useReadingProgress();
  const m = units[index],
    c = m.lessons[pos],
    done = units.filter((m) => m.lessons.every((l) => isDone(l.id))).length;
  useEffect(() => {
    const i = units.findIndex((m) => m.id === lastVisited?.moduleSlug);
    if (i >= 0) {
      select(i);
      pick(
        Math.max(
          0,
          units[i].lessons.findIndex((l) =>
            l.href.endsWith("/" + lastVisited?.lessonSlug),
          ),
        ),
      );
    }
  }, [units, lastVisited]);
  const preview = (
    <div className="preview">
      <Banner card={{ id: "course/" + m.id, title: m.title, type: "Modul" }} />
      <div>
        <small className="blue">
          {c.draft ? "DRAF · " : ""}MODUL {number(index + 1)}　/　MATERI{" "}
          {number(pos + 1)}
          {c.id === "mulai-dari-nol/peta-ekosistem-ai-2026" && " · INTERAKTIF"}
        </small>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <Link className="primary" href={c.href}>
          {isDone(c.id)
            ? "Baca lagi"
            : lastVisited && c.href.endsWith("/" + lastVisited.lessonSlug)
              ? "Lanjut membaca"
              : "Mulai materi"}{" "}
          <ArrowRight />
        </Link>
      </div>
    </div>
  );
  return (
    <>
      <div className="sky learn">
        <div className="wrap">
          <Link href="/belajar">Belajar</Link>　/　Pemula
          <h1>Belajar AI dari nol</h1>
          <p>Mulai dari percakapan pertama sampai bikin proyek sendiri.</p>
          <b>
            {done} dari {units.length} modul selesai
          </b>
          <progress
            max={units.length}
            value={done}
            aria-label="Progres modul"
          />
        </div>
      </div>
      <section className="wrap section">
        <h2>Urutan belajar</h2>
        <div className="split">
          <div>
            {units.map((u, i) => {
              const on = i === index && opened;
              return (
                <div className={"unit " + (on ? "chosen" : "")} key={u.id}>
                  <button
                    aria-expanded={on}
                    onClick={() => {
                      open(!on);
                      select(i);
                      if (i !== index) pick(0);
                    }}
                  >
                    <b>{number(i + 1)}</b>
                    {u.title}
                    <small>
                      {u.lessons.filter((l) => isDone(l.id)).length}/
                      {u.lessons.length}
                    </small>
                    <ChevronDown />
                  </button>
                  {on && (
                    <>
                      {u.lessons.map((l, j) => (
                        <button
                          key={l.id}
                          className="topic"
                          aria-pressed={j === pos}
                          onClick={() => pick(j)}
                        >
                          {isDone(l.id) ? <Check /> : <Circle />}
                          {l.title}
                        </button>
                      ))}
                      <div className="mobilePreview">{preview}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
          <div className="widePreview">{preview}</div>
        </div>
        <p className="hint">
          Progres membaca hanya tersimpan di perangkat ini.
        </p>
      </section>
    </>
  );
}
export function Reading({
  unit,
  card,
  next,
  back,
}: {
  unit: Pick<Unit, "id" | "title">;
  card: Card;
  next?: Card;
  back: string;
}) {
  const { isDone, toggleLesson, markVisited } = useReadingProgress(),
    end = useRef<HTMLDivElement>(null);
  const done = isDone(card.id);
  useEffect(() => {
    markVisited({
      moduleSlug: unit.id,
      moduleTitle: unit.title,
      lessonSlug: card.href.split("/").pop()!,
      lessonTitle: card.title,
    });
    const key = "nurai:pos:" + card.id;
    let active = false,
      marked = false,
      previous = 0;
    try {
      const y = Number(localStorage.getItem(key));
      if (y > 0) window.scrollTo(0, y);
    } catch {}
    function start() {
      active = true;
    }
    function scroll() {
      if (!active) {
        previous = scrollY;
        return;
      }
      try {
        localStorage.setItem(key, String(scrollY));
      } catch {}
      if (
        !marked &&
        scrollY > previous &&
        end.current &&
        end.current.getBoundingClientRect().top < innerHeight - 15
      ) {
        marked = true;
        if (!isDone(card.id)) toggleLesson(card.id);
      }
      previous = scrollY;
    }
    const events = ["wheel", "keydown", "touchstart", "pointerdown"];
    events.forEach((n) => window.addEventListener(n, start, { passive: true }));
    window.addEventListener("scroll", scroll);
    return () => {
      events.forEach((n) => window.removeEventListener(n, start));
      window.removeEventListener("scroll", scroll);
    };
  }, [unit, card, markVisited, toggleLesson, isDone]);
  return (
    <div className="finish" ref={end}>
      <div className="inline">
        <Save id={card.id} />
        {done ? (
          <button onClick={() => toggleLesson(card.id)}>
            Sudah dibaca · Batalkan
          </button>
        ) : (
          <span>Terakhir dibuka di perangkat ini</span>
        )}
      </div>
      <Link className="primary" href={next?.href || back}>
        {next ? "Berikutnya · " + next.title : "Kembali ke ringkasan"}{" "}
        <ArrowRight />
      </Link>
      {!next && <Link href="/belajar">Pilih topik selanjutnya</Link>}
    </div>
  );
}
function highlight(text: string) {
  return text
    .split(/(\d{2}\.\d{2}|\d+ [A-Z][a-z]+|\b\d+\b|“[^”]+”)/g)
    .map((s, i) => (i % 2 ? <mark key={i}>{s}</mark> : s));
}
export function Demo({
  id,
  input,
  example,
  heading,
  poster,
}: {
  id: string;
  input: string;
  example: string;
  heading?: string;
  poster?: string[];
}) {
  const [after, set] = useState(false);
  if (id === "m01-l01")
    return (
      <>
        <h2>{heading}</h2>
        <div className="pair">
          {["before", "after"].map((a, i) => (
            <figure key={a}>
              <Photo
                art={a}
                alt={
                  i
                    ? "Nasi telur orak-arik dengan daun bawang"
                    : "Telur, nasi dan daun bawang"
                }
              />
              <figcaption>{i ? "Ide dari AI" : "Bahan yang ada"}</figcaption>
            </figure>
          ))}
        </div>
        <p>{input}</p>
      </>
    );
  if (poster && (id.startsWith("m06") || id === "m04-l01")) {
    const sketch = id.endsWith("01") && id.startsWith("m06");
    const changed = id.endsWith("03");
    const [title, date, time, place, door] = poster;
    return (
      <>
        <p>{input}</p>
        <div className={"poster " + (sketch ? "sketch" : "")}>
          {(id !== "m06-l02" || after) && (
            <>
              <strong>{title}</strong>
              <b>{date}</b>
              <b>{changed && !after ? door.split(" ").pop() + " WIB" : time}</b>
              <span>{place}</span>
              {id === "m04-l01" && <small>{door}</small>}
            </>
          )}
        </div>
        {id === "m04-l01" ? (
          <a className="line" download href="/contoh/m04-l01">
            Unduh poster
          </a>
        ) : (
          !sketch && (
            <button className="line" onClick={() => set(!after)}>
              {changed
                ? after
                  ? "Sebelum koreksi"
                  : "Setelah koreksi"
                : after
                  ? "Lihat latar"
                  : "Pasang teks"}
            </button>
          )
        )}
        <p>{example}</p>
      </>
    );
  }
  if (id.startsWith("m05"))
    return (
      <figure className="demo">
        <div className={"pair " + (id.endsWith("03") ? "frames" : "single")}>
          <div
            style={{
              filter: after
                ? "brightness(.7) sepia(.6) hue-rotate(184deg) saturate(1.6)"
                : "",
            }}
          >
            <Photo art="kucing" alt={input} />
          </div>
          {id.endsWith("03") && (
            <div>
              <Photo art="kucing" alt="Kamera mendekat" />
            </div>
          )}
        </div>
        {id.endsWith("02") ? (
          <button onClick={() => set(!after)}>
            Lihat suasana {after ? "pagi" : "malam"}
          </button>
        ) : (
          <figcaption>
            {id.endsWith("03") ? "Simulasi · Awal → akhir" : input}
          </figcaption>
        )}
      </figure>
    );
  return (
    <>
      <div className="pair sample">
        <div>
          <b>Bahan awal</b>
          <p>{highlight(input)}</p>
        </div>
        <div>
          <b>Hasil contoh</b>
          <p>{highlight(example)}</p>
        </div>
      </div>
      {["m04-l01", "m04-l02"].includes(id) && (
        <a className="blue" download href={"/contoh/" + id}>
          Unduh {id.endsWith("01") ? "poster" : "PDF"}
        </a>
      )}
    </>
  );
}
