export type Card = {
  id: string;
  title: string;
  href: string;
  type: string;
  art: string;
  tags?: string;
  category?: string;
  level?: string;
  count?: number;
  url?: string;
  publisher?: string;
  home?: number;
  draft?: boolean;
  summary?: string;
};
export type Unit = { id: string; title: string; lessons: Card[] };
export const kinds = [
  "Tutorial",
  "Prompt",
  "Tools",
  "Skills",
  "MCP",
  "Workflow",
  "Repo",
];
export const sections = ["Modul", ...kinds, "Glosarium"];
export const artFor = (s: string) =>
  /video|film/i.test(s)
    ? "edit"
    : /agen|mcp|otomasi|coding|skill/i.test(s)
      ? "cek"
      : /gambar|visual|desain/i.test(s)
        ? "pulau"
        : /riset|pdf|dokumen/i.test(s)
          ? "peta"
          : /chat|llm|gpt/i.test(s)
            ? "chat"
            : /bisnis|tim/i.test(s)
              ? "people"
              : "kenalan";
export const number = (n: number) => String(n).padStart(2, "0");
export function search(cards: Card[], q: string) {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKC")
      .replace(/\bpromt\b/g, "prompt")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const words = normalize(q)
    .split(" ")
    .filter(
      (w) =>
        w &&
        !"buat jadi dari cara yang pakai di untuk konten dan"
          .split(" ")
          .includes(w),
    );
  return cards
    .map((c) => {
      const title = normalize(c.title),
        tags = normalize([c.tags, c.type, c.category].join(" "));
      const scores = words.map((w) =>
        title.includes(w)
          ? 4
          : tags.includes(w)
            ? c.home && c.type === "Tutorial" && words.length > 1
              ? 4
              : 2
            : 0,
      );
      return {
        c,
        score: scores.includes(0)
          ? -1
          : scores.reduce<number>((a, b) => a + b, 0),
      };
    })
    .filter((x) => x.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.c);
}
