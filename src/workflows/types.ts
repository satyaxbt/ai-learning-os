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
export function card(g: Guide, video: boolean) {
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
