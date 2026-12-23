import { sections } from "@/studio/model";
import { catalog, siteURL } from "@/studio/catalog";
export default function sitemap() {
  return Array.from(
    new Set([
      "/",
      "/blog",
      "/course",
      "/belajar",
      "/belajar/pemula",
      "/glosarium",
      "/pustaka",
      "/prompt-lab",
      "/contoh-prompt",
      ...sections.map((k) => "/pustaka/" + k.toLowerCase()),
      "/jelajah",
      "/tentang",
      "/skill-check",
      ...catalog
        .filter((c) => !c.draft && !c.href.includes("?"))
        .map((c) => c.href),
    ]),
  ).map((path) => ({ url: new URL(path, siteURL).href }));
}
