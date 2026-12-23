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
import { Bookmark, Search, Menu, X, ArrowRight } from "lucide-react";
import { Banner } from "./banner";
import { search, type Card } from "./model";
import { Analytics } from "@vercel/analytics/react";
export const Index = createContext<Card[]>([]);
export const Saved = createContext({
  ids: [] as string[],
  toggle: (id: string) => {
    void id;
  },
  available: true,
});
const links = [
  ["Belajar", "/belajar"],
  ["Pustaka", "/pustaka"],
  ["Prompt Lab", "/prompt-lab"],
  ["Blog", "/blog"],
];
function Logo() {
  return (
    <Link className="brand" href="/">
      <svg
        width="32"
        height="32"
        viewBox="0 0 12 12"
        fill="#0a1731"
        shapeRendering="crispEdges"
        aria-hidden
      >
        <path d="M0 0h12v12H0z" />
        <path d="M1 1h10v10H1z" fill="white" />
        <path d="M2 3h2v1h1v1h1v1h1V3h2v7H7V8H6V7H5V6H4v4H2z" />
        <path fill="#2554ec" d="M9 1h2v2H9z" />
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
    function sync() {
      try {
        const a = JSON.parse(localStorage.getItem("nurai:saved") || "[]");
        if (Array.isArray(a)) setIds(a);
      } catch {
        setAvailable(false);
      }
    }
    sync();
    function storage(e: StorageEvent) {
      if (e.key === null || e.key === "nurai:saved") sync();
    }
    window.addEventListener("storage", storage);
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
    return () => {
      window.removeEventListener("storage", storage);
      window.removeEventListener("keydown", key);
    };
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
        <header className="top">
          <nav className="wrap bar" aria-label="Utama">
            <Logo />
            <div className={"links " + (menu ? "expanded" : "")} id="menu">
              {links.map(([l, href]) => (
                <Link
                  key={l}
                  href={href}
                  onClick={() => setMenu(false)}
                  aria-current={
                    path.startsWith(href) ||
                    (href === "/belajar" && path.startsWith("/course"))
                      ? "page"
                      : undefined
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
              <small>Tempat belajar AI untuk semua</small>
            </div>
            <Link href="/tentang">Tentang</Link>
            <Link href="/glosarium">Glosarium</Link>
            <small>© {new Date().getFullYear()}</small>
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
  const [short, isShort] = useState(false);
  useEffect(() => {
    const media = matchMedia("(max-width: 930px)");
    const sync = () => isShort(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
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
        placeholder={
          short
            ? "Cari ide, tools, prompt"
            : "Cari tutorial, prompt, tools, atau istilah AI"
        }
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
      <button className="submitQuery" aria-label="Telusuri">
        {short ? <ArrowRight size={20} /> : <kbd>Ctrl K</kbd>}
      </button>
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
      {on ? <Bookmark fill="currentColor" /> : <Bookmark />}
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
    <div className="shelf">
      {items.map((c) => (
        <article key={c.id}>
          <Link tabIndex={-1} aria-label={c.title} href={c.href}>
            {c.art.startsWith("/") ? (
              <Photo art={c.art} />
            ) : (
              <Banner card={c} />
            )}
          </Link>
          <div className="byline">
            <span>{c.draft ? "Draf" : c.level || c.category || c.type}</span>
            {c.count ? c.count + " materi" : c.level ? c.category : c.type}
            <Save id={c.id} />
          </div>
          <h3>
            <Link href={c.href}>{c.title}</Link>
          </h3>
          <p>{c.summary}</p>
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
