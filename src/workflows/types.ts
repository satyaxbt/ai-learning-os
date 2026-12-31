import type { Guide } from "./schema";
export const categories = {
  video: "Video & animasi",
  web: "Web & aplikasi",
  design: "Desain visual",
  automation: "Otomasi & agen",
  creative: "Game & 3D",
  content: "Konten",
  research: "Riset & data",
  business: "Bisnis solo",
  experimental: "Eksperimen",
};
export const level = {
  Beginner: "Pemula",
  Intermediate: "Menengah",
  Advanced: "Lanjutan",
};
export const verification = {
  "Partially tested": "Diuji sebagian",
  Experimental: "Eksperimen",
  "End-to-end tested": "Alur lokal teruji sampai ekspor",
  "Requires external access": "Perlu akses eksternal",
  "Documentation verified": "Dokumentasi dicek",
};
export type Category = keyof typeof categories;
export type Production = {
  comparison?: {
    title: string;
    note: string;
    stills: { file: string; caption: string; src: string }[];
  };
  kind: string;
  label: string;
  columns: string[];
  rows: string[][];
  heading: string;
  resources: string[];
  access: string[];
  models: string[];
};
export function duration(minutes: number) {
  const h = Math.floor(minutes / 60),
    m = minutes % 60;
  return h ? h + " jam" + (m ? " " + m + " menit" : "") : m + " menit";
}
export function costName(tags: string[]) {
  return tags.includes("free")
    ? "Gratis"
    : tags.includes("freemium")
      ? "Freemium"
      : tags.includes("credits")
        ? "Kredit"
        : tags.includes("subscription")
          ? "Langganan"
          : tags.includes("api")
            ? "Biaya API"
            : "Cek biaya";
}
export function card(
  g: Guide,
  video: boolean,
  { access, models, label }: Production,
) {
  const {
    id,
    slug,
    title,
    description,
    category,
    tags,
    difficulty,
    minutes,
    requiredTools,
    optionalTools,
    paid,
    coding,
    inputs,
    outputs,
    status,
  } = g;
  return {
    id,
    slug,
    title,
    description,
    category,
    tags,
    difficulty,
    minutes,
    requiredTools,
    optionalTools,
    paid,
    coding,
    inputs,
    outputs,
    status,
    access,
    models,
    label,
    lastVerified: g.lastVerified,
    video,
  };
}
export type Summary = ReturnType<typeof card>;
export type Tool = {
  name: string;
  url: string;
  version: string;
  capabilities: string;
  pricing: string;
  api: string;
  export: string;
  commercial: string;
  regions: string;
  hardware: string;
  sources: string[];
  checked: string;
};

export type { Guide } from "./schema";
