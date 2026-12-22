import { siteURL } from "@/studio/catalog";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/tersimpan", "/contoh/"],
    },
    sitemap: new URL("/sitemap.xml", siteURL).href,
  };
}
