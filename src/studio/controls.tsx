"use client";
import {
  useState,
  useEffect,
  useRef,
  useId,
  createContext,
  useContext,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Bookmark,
  Search,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { kinds, search, type Card } from "./model";
import { Analytics } from "@vercel/analytics/react";
export const Index = createContext<Card[]>([]);
export const Saved = createContext({
  ids: [] as string[],
  toggle: (id: string) => {
    void id;
  },
  available: true,
});
const links = ["Jelajah", "Belajar", "Pustaka", "Blog"];
function Logo() {
  return (
    <Link className="brand" href="/">
      <svg viewBox="0 0 46 38" width="46" height="38" aria-hidden>
        <path
          fill="currentColor"
          d="M20 0h6v6h-2v4h12v4h5v4h4v12h-5v4h-5v3H10v-3H6v-4H1V18h5v-4h4v-4h12V6h-2z"
        />
        <rect x="10" y="14" width="26" height="19" rx="3" fill="#fff4df" />
        <path
          stroke="#07163e"
          strokeWidth="3"
          strokeLinecap="round"
          d="M17 20v6m12-6v6"
        />
        <path stroke="#164fdc" strokeWidth="4" d="M6 20v8m34-8v8" />
      </svg>
      NuraiLabs
    </Link>
  );
}
export function Shell({
  cards,
  children,
}: {
  cards: Card[];
  children: React.ReactNode;
}) {
  const path = usePathname(),
    dialog = useRef<HTMLDialogElement>(null),
    [menu, setMenu] = useState(false),
    [ids, setIds] = useState<string[]>([]),
    [available, setAvailable] = useState(true),
    [session, setSession] = useState(0);
  function open() {
    setMenu(false);
    setSession((s) => s + 1);
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem("nurai:saved") || "[]");
      if (Array.isArray(a)) setIds(a);
    } catch {
      setAvailable(false);
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
      if (e.key === "Escape") {
        setMenu(false);
        if (document.querySelector(".links.expanded"))
          document.querySelector<HTMLButtonElement>(".hamburger")?.focus();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    setMenu(false);
    dialog.current?.close();
  }, [path]);
  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((i) => i !== id) : [id, ...ids];
    setIds(next);
    try {
      localStorage.setItem("nurai:saved", JSON.stringify(next));
    } catch {
      setAvailable(false);
    }
  }
  return (
    <Index.Provider value={cards}>
      <Saved.Provider value={{ ids, toggle, available }}>
        <a href="#main-content" className="skip">
          Ke isi halaman
        </a>
        <header
          className={
            "top " +
            (path === "/" || path.startsWith("/belajar/pemula")
              ? "overlay"
              : "")
          }
        >
          <nav className="wrap bar" aria-label="Utama">
            <Logo />
            <div className={"links " + (menu ? "expanded" : "")} id="menu">
              {links.map((l) => (
                <Link
                  key={l}
                  href={"/" + l.toLowerCase()}
                  onClick={() => setMenu(false)}
                  aria-current={
                    path.startsWith("/" + l.toLowerCase()) ? "page" : undefined
                  }
                >
                  {l}
                </Link>
              ))}
            </div>
            <div className="actions">
              <button className="icon" aria-label="Cari" onClick={open}>
                <Search />
              </button>
              <Link className="saved" aria-label="Tersimpan" href="/tersimpan">
                <Bookmark />
                <span>Tersimpan</span>
              </Link>
              <button
                className="hamburger icon"
                aria-label="Menu"
                aria-controls="menu"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
              >
                {menu ? <X /> : <Menu />}
              </button>
            </div>
          </nav>
        </header>
        <dialog
          ref={dialog}
          aria-label="Pencarian"
          onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}
        >
          <div className="searchDialog">
            <Finder key={session} modal close={() => dialog.current?.close()} />
            <button
              className="icon"
              onClick={() => dialog.current?.close()}
              aria-label="Tutup"
            >
              <X />
            </button>
          </div>
        </dialog>
        <main id="main-content">{children}</main>
        <footer>
          <div className="wrap bar">
            <div>
              <Logo />
              <small>Tempat belajar AI untuk semua.</small>
            </div>
            <Link href="/tentang">Tentang</Link>
            <Link href="/glosarium">Glosarium</Link>
            <small>© {new Date().getFullYear()}</small>
            <img src="/studio/wave-sm.webp" width="174" height="150" alt="" />
          </div>
        </footer>
        <Analytics
          beforeSend={(e) => ({ ...e, url: e.url.split(/[?#]/)[0] })}
        />
      </Saved.Provider>
    </Index.Provider>
  );
}
export function Finder({
  modal = false,
  close,
}: {
  modal?: boolean;
  close?: () => void;
}) {
  const [q, set] = useState(""),
    [active, choose] = useState(-1),
    [focus, show] = useState(false),
    router = useRouter(),
    cards = useContext(Index),
    id = useId();
  const hits = q.trim() ? search(cards, q).slice(0, 5) : [];
  function go(href: string) {
    show(false);
    close?.();
    router.push(href);
  }
  return (
    <form
      className="finder"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        go(hits[active]?.href || "/jelajah?q=" + encodeURIComponent(q));
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
    >
      <button className="icon" aria-label="Cari hasil">
        <Search size={29} />
      </button>
      <input
        role="combobox"
        autoComplete="off"
        aria-expanded={focus && !!q}
        aria-controls={id}
        aria-activedescendant={active >= 0 ? id + active : undefined}
        aria-label="Cari tutorial, prompt, tools, atau skill"
        placeholder="Cari tutorial, prompt, tools, atau skill"
        autoFocus={modal}
        value={q}
        onFocus={() => show(true)}
        onChange={(e) => {
          set(e.target.value);
          show(true);
          choose(-1);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            show(false);
            choose(-1);
            close?.();
          }
          if (hits.length && ["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            show(true);
            choose(
              (active +
                (e.key === "ArrowDown" ? 1 : active < 0 ? 0 : -1) +
                hits.length) %
                hits.length,
            );
          }
        }}
      />
      <kbd>⌘ K</kbd>
      {focus && q && (
        <div role="listbox" id={id} className="suggest">
          {hits.map((c, i) => (
            <button
              type="button"
              role="option"
              aria-selected={i === active}
              key={c.id}
              id={id + i}
              onClick={() => go(c.href)}
            >
              {c.title} <small>{c.type}</small>
            </button>
          ))}
          {!hits.length && (
            <button>
              Cek ejaan atau cari di Jelajah <ArrowRight />
            </button>
          )}
        </div>
      )}
    </form>
  );
}
export function Save({ id }: { id: string }) {
  const { ids, toggle } = useContext(Saved),
    on = ids.includes(id);
  return (
    <button
      className="icon"
      aria-label={on ? "Hapus dari tersimpan" : "Simpan"}
      aria-pressed={on}
      onClick={() => toggle(id)}
    >
      {on ? <Check /> : <Bookmark />}
    </button>
  );
}
export function Photo({ art, alt = "" }: { art: string; alt?: string }) {
  return (
    <img
      loading="lazy"
      width="480"
      height="320"
      src={art.startsWith("/") ? art : "/studio/" + art + ".webp"}
      alt={alt}
    />
  );
}
export function Grid({ items }: { items: Card[] }) {
  return (
    <div className="gallery">
      {items.map((c) => (
        <article key={c.id}>
          <Link href={c.href}>
            <Photo art={c.art} />
            <small>
              {c.draft ? "Draf · " : ""}
              {c.category || c.type}
            </small>
            <h3>{c.title}</h3>
          </Link>
          <Save id={c.id} />
        </article>
      ))}
    </div>
  );
}
export function Tabs({
  options,
  selected,
  change,
}: {
  options: string[];
  selected: string;
  change: (v: string) => void;
}) {
  return (
    <div className="tabs">
      {["Semua", ...options].map((t) => (
        <button aria-pressed={selected === t} key={t} onClick={() => change(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
export function Home() {
  const [tab, change] = useState("Semua"),
    cards = useContext(Index),
    scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scene.current!,
      mq = matchMedia(
        "(prefers-reduced-motion: no-preference) and (pointer:fine) and (min-width:761px)",
      );
    let frame = 0;
    function move(e: PointerEvent) {
      if (!mq.matches || e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        el.style.setProperty(
          "--dx",
          ((e.clientX - b.left) / b.width) * 2 - 1 + "px",
        );
        el.style.setProperty(
          "--dy",
          ((e.clientY - b.top) / b.height) * 2 - 1 + "px",
        );
      });
    }
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <div className="sky home" ref={scene}>
        <div className="stage" aria-hidden>
          <div className="back" />
          {["lamp", "computer", "robot", "camera"].map((a, i) => (
            <img
              key={a}
              className={a}
              width={[400, 630, 468, 512][i]}
              height={[578, 428, 578, 525][i]}
              fetchPriority={a === "robot" ? "high" : "auto"}
              srcSet={
                "/studio/" + a + "-sm.webp 0.6x, /studio/" + a + ".webp 1x"
              }
              src={"/studio/" + a + ".webp"}
              alt=""
            />
          ))}
          <i className="note" />
        </div>
        <div className="welcome">
          <h1>
            Mau belajar apa
            <br />
            hari ini?
          </h1>
          <p>Belajar AI dari nol atau langsung coba ide kamu.</p>
          <Finder />
          <Link className="primary" href="/belajar/pemula">
            Baru kenal AI? Mulai di sini <ArrowRight />
          </Link>
        </div>
      </div>
      <section className="wrap section">
        <div className="row">
          <h2>Coba sendiri</h2>
          <Link href="/pustaka">
            Lihat semua <ArrowUpRight />
          </Link>
        </div>
        <Tabs options={kinds} selected={tab} change={change} />
        <Grid
          items={cards
            .filter((c) => (tab === "Semua" ? c.home : c.type === tab))
            .slice(0, 6)}
        />
      </section>
    </>
  );
}
