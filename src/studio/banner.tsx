import type { Card } from "./model";
import { useId } from "react";

// Each sprite occupies a 24 by 24 grid. Layers are drawn back to front.
const ink = "#101d46",
  paper = "#fffef3",
  gold = "#ffbf3e",
  blue = "#436cf7",
  aqua = "#4adcce",
  shade = "#afceff";
const sprites: Record<string, string[][]> = {
  bookmark: [
    [paper, "M5 2h14v20h-2v-2h-2v-2h-2v-2h-2v2H9v2H7v2H5z"],
    [shade, "M6 3h12v10H6z"],
    [blue, "M8 6h8v2H8zm0 4h5v1H8z"],
  ],
  bot: [
    [gold, "M11 3h2v5h-2zM10 1h4v3h-4zM1 12h22v5H1z"],
    [paper, "M5 7h14v1h2v2h1v9h-2v2H4v-2H2v-9h1V8h2z"],
    [shade, "M3 16h18v3h-2v1H5v-1H3z"],
    [ink, "M6 10h12v1h1v6H5v-6h1z"],
    [aqua, "M8 12h2v3H8zm6 0h2v3h-2z"],
  ],
  chat: [
    [blue, "M6 8h16v11h-2v4h-2v-2h-2v-2H6z"],
    [paper, "M4 2h13v1h2v2h1v8h-2v2h-7v2H9v2H6v-4H3v-2H2V4h2z"],
    [shade, "M3 12h16v1h-2v1H4v-1H3z"],
    [ink, "M5 7h3v3H5zm5 0h3v3h-3zm5 0h3v3h-3z"],
  ],
  folder: [
    [gold, "M1 5h8v2h2v1h10v12H1z"],
    [paper, "M6 3h10v2h2v2h2v12H6z"],
    [gold, "M4 10h19v4h-1v4h-1v3H1v-3h1v-4h2z"],
    ["#ffeb89", "M5 11h17v1H5z"],
    ["#f39927", "M3 18h18v2H3z"],
  ],
  clock: [
    [
      paper,
      "M8 2h8v1h3v2h2v3h1v8h-1v3h-2v2h-3v1H8v-1H5v-2H3v-3H2V8h1V5h2V3h3z",
    ],
    [shade, "M5 17h2v2h10v-2h2v-2h2v2h-1v2h-2v1h-3v1H8v-1H6v-1H5z"],
    [ink, "M11 5h2v8h-2zm2 6h5v2h-5z"],
    [gold, "M10 10h4v4h-4z"],
  ],
  book: [
    [blue, "M1 5h22v16H1z"],
    [paper, "M2 3h7v1h2v1h2V4h2V3h7v15h-7v1h-2v1h-2v-1H9v-1H2z"],
    [shade, "M3 14h7v1h4v-1h7v3h-7v1h-4v-1H3z"],
    [ink, "M11 6h2v13h-2zM4 7h5v1H4zm0 3h5v1H4z"],
    [gold, "M16 3h4v9h-1v-1h-2v1h-1z"],
  ],
  video: [
    [gold, "M15 9h3V7h2V5h3v14h-3v-2h-2v-2h-3z"],
    [paper, "M3 5h12v2h1v11h-2v2H2v-2H1V7h2z"],
    [shade, "M2 16h13v2h-2v1H3v-1H2z"],
    [blue, "M6 8h2v1h2v2h2v2h-2v2H8v1H6z"],
  ],
  spark: [
    [gold, "M10 1h3v6h2v2h6v3h-6v2h-2v7h-3v-7H8v-2H3V9h5V7h2z"],
    [paper, "M18 15h2v2h2v2h-2v2h-2v-2h-2v-2h2z"],
  ],
  terminal: [
    [paper, "M1 4h22v16H1z"],
    [blue, "M2 5h20v3H2z"],
    [ink, "M2 8h20v11H2z"],
    [aqua, "M5 10h2v1h2v2h2v1H9v2H7v1H5v-2h2v-3H5zm7 5h6v2h-6z"],
    [gold, "M3 5h2v2H3z"],
  ],
  search: [
    [gold, "M14 14h4v2h2v2h2v4h-4v-2h-2v-2h-2z"],
    [paper, "M7 1h6v2h3v2h2v9h-2v2h-3v2H6v-2H4v-2H2V6h2V3h3z"],
    [aqua, "M7 4h6v2h2v7h-2v2H7v-2H5V6h2z"],
    [paper, "M7 7h2V6h3v2H9v3H7z"],
  ],
  plug: [
    [gold, "M6 1h3v7H6zm9 0h3v7h-3zM11 14h2v9h-2z"],
    [paper, "M3 7h18v4h-2v4h-2v2H7v-2H5v-4H3z"],
    [shade, "M4 10h16v1H4zm3 4h10v2H7z"],
  ],
  heart: [
    [
      "#ff796c",
      "M2 6h2V4h6v2h4V4h6v2h2v7h-2v2h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4v-2H2z",
    ],
    [paper, "M5 7h4v2H7v2H5z"],
  ],
  code: [
    [
      paper,
      "M7 5h2v4H7v2H5v2h2v2h2v4H7v-2H5v-2H3v-2H1v-2h2V9h2V7h2zm10 0h-2v4h2v2h2v2h-2v2h-2v4h2v-2h2v-2h2v-2h2v-2h-2V9h-2V7h-2z",
    ],
    [gold, "M12 3h2v9h-1v9h-2v-9h1z"],
  ],
  network: [
    [ink, "M11 5h2v6h6v6h-2v-4H7v4H5v-6h6z"],
    [gold, "M9 1h6v6H9z"],
    [paper, "M2 15h7v6H2zm13 0h7v6h-7z"],
  ],
  shield: [
    [aqua, "M10 2h4v1h3v1h4v10h-2v3h-2v2h-3v2h-4v-2H7v-2H5v-3H3V4h4V3h3z"],
    [ink, "M7 10h2v2h2v-2h2V8h2V6h2v4h-2v2h-2v2h-2v2H9v-2H7z"],
  ],
  chart: [
    [paper, "M2 17h20v4H2z"],
    [gold, "M4 11h4v7H4z"],
    [aqua, "M10 7h4v11h-4z"],
    [blue, "M16 3h4v15h-4z"],
  ],
  case: [
    [paper, "M8 3h8v5h-2V5h-4v3H8z"],
    [gold, "M2 7h20v14H2z"],
    [ink, "M2 12h20v2H2z"],
    [paper, "M10 11h4v5h-4z"],
  ],
};
const moduleIcons: Record<string, string> = {
  "mulai-dari-nol": "bot",
  "fondasi-llm": "chat",
  "context-engineering": "folder",
  "always-on-agents": "clock",
  "kerja-harian-riset": "book",
  "genai-visual-audio": "video",
  "tools-workflow-automation": "spark",
  "structured-outputs-tools": "terminal",
  "rag-knowledge-base": "search",
  "mcp-protocol": "plug",
  "agent-skills-instructions": "heart",
  "agentic-coding": "code",
  "multi-agent-browser": "network",
  "eval-production-safety": "shield",
  "ai-untuk-bisnis": "chart",
  "portfolio-case-study": "case",
};
const articleIcons: Record<string, string> = {
  "blog/teknik-feynman-buat-belajar-pakai-ai": "clock",
  "blog/artikel-jadi-enam-slide-presentasi": "chart",
  "blog/poster-ai-yang-nggak-generik": "spark",
  "blog/satu-naskah-tiga-gaya-animasi-reels": "video",
  "blog/landing-page-umkm-pakai-ai": "code",
  "blog/menulis-pakai-ai-dengan-gaya-sendiri": "book",
  "blog/dari-20-referensi-ke-satu-ide-konten": "search",
  "blog/cek-isi-pdf-yang-dibaca-ai": "folder",
  "blog/tiga-file-untuk-ai-agent": "bot",
  "blog/satu-kreator-enam-bot": "network",
  "blog/rapikan-bookmark-x-pakai-ai": "bookmark",
  "blog/kenapa-prompt-panjang-masih-meleset": "chat",
};
const tones = [
  ["#2450d8", "#70ceff"],
  ["#ff9a41", "#ffe59b"],
  ["#3cc7b2", "#baf5da"],
  ["#8062ea", "#ddc8ff"],
  ["#f96860", "#ffc390"],
  ["#172995", "#5374f6"],
];
const icons = Object.keys(sprites).filter((name) => name !== "bookmark");
export function Banner({
  card,
}: {
  card: Pick<Card, "id" | "type" | "title">;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const hash = Array.from(card.id).reduce(
    (n, k) => (n * 31 + k.charCodeAt(0)) >>> 0,
    0,
  );
  const name =
    articleIcons[card.id] ||
    moduleIcons[card.id.replace("course/", "")] ||
    (/video|film/i.test(card.title)
      ? "video"
      : /MCP/.test(card.title)
        ? "plug"
        : /riset|jurnal/.test(card.title)
          ? "search"
          : /kode|coding|bug|aplikasi/i.test(card.title)
            ? "code"
            : /data|bisnis|excel/i.test(card.title)
              ? "chart"
              : /aman|privasi|izin/i.test(card.title)
                ? "shield"
                : /agen|agent/i.test(card.title)
                  ? "bot"
                  : /dokumen|folder|pdf/i.test(card.title)
                    ? "folder"
                    : /chat|prompt/i.test(card.title)
                      ? "chat"
                      : icons[hash % icons.length]);
  const i = card.type === "Modul" ? icons.indexOf(name) : hash;
  const [a, b] = tones[i % tones.length];
  return (
    <svg
      className="pixelCover"
      aria-hidden="true"
      viewBox="0 0 80 42"
      shapeRendering="crispEdges"
    >
      <defs>
        <linearGradient id={uid} x2="0" y2="1">
          <stop stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="80" height="42" fill={"url(#" + uid + ")"} />
      <g
        fill="#fff"
        opacity=".36"
        transform={i % 2 ? "translate(80 0) scale(-1 1)" : ""}
      >
        <path d="M0 28h5v-3h4v-2h5v2h3v3h5v2h-22zM56 15h4v-2h4v-3h7v2h4v2h5v3H56zM0 10h12v1H0zM68 36h12v1H68z" />
      </g>
      <g fill={paper}>
        <path d="M18 8h1v2h2v1h-2v2h-1v-2h-2v-1h2zM60 26h1v2h2v1h-2v2h-1v-2h-2v-1h2zM53 6h1v1h-1zM9 18h1v1H9zM71 22h1v1h-1zM24 34h1v1h-1z" />
      </g>
      <g transform="translate(28 8)" className="sprite">
        <Sprite name={name} />
      </g>
    </svg>
  );
}

export function Sprite({ name }: { name: string }) {
  const layers = sprites[name];
  return (
    <>
      {" "}
      {[true, false].map((shadow) => (
        <g key={String(shadow)} transform={shadow ? "translate(1 2)" : ""}>
          {layers.map(([color, d], j) => (
            <path
              d={d}
              key={j}
              fill={shadow ? ink : color}
              stroke={shadow || j === 0 ? ink : "none"}
              strokeWidth={2}
              paintOrder="stroke"
            />
          ))}
        </g>
      ))}
    </>
  );
}
