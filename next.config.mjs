import { readFileSync } from "node:fs";
const edition = "/pustaka/workflow/2027";
const previous = JSON.parse(
  readFileSync(new URL("./research/id/previous.json", import.meta.url), "utf8"),
);
const guides = JSON.parse(
  readFileSync(new URL("./src/workflows/index.json", import.meta.url), "utf8"),
);
/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      ...previous
        .filter((row) => !guides.some((g) => g.slug === row.slug))
        .map(({ slug, to }) => {
          const target = guides.find((g) => g.id === to);
          return {
            source: edition + "/" + slug,
            destination: target ? edition + "/" + target.slug : edition,
            permanent: false,
          };
        }),
      { source: "/roadmap", destination: "/course", permanent: true },
      { source: "/tools", destination: "/course", permanent: true },
      { source: "/tools/:slug*", destination: "/course", permanent: true },
      { source: "/projects", destination: "/course", permanent: true },
      { source: "/projects/:slug*", destination: "/course", permanent: true },
      { source: "/monetize", destination: "/course", permanent: true },
      { source: "/monetize/:slug*", destination: "/course", permanent: true },
      {
        source: "/workflows/:path*",
        destination: "/pustaka/workflow/2027/:path*",
        permanent: false,
      },
      {
        source: "/use-cases",
        destination: "/pustaka/workflow/2027",
        permanent: true,
      },
      {
        source: "/use-cases/:slug*",
        destination: "/pustaka/workflow/2027",
        permanent: true,
      },
      {
        source: "/glossary/:slug",
        destination: "/glossary?q=:slug",
        permanent: true,
      },
      {
        source: "/prompts/:slug",
        destination: "/prompts#:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
