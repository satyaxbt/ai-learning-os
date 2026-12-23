import sources from "@/data/directory.json";
import { artFor, type Card } from "./model";
export const directory: Card[] = Object.entries(sources).flatMap(
  ([type, groups]) =>
    Object.entries(groups).flatMap(([category, entries]) =>
      entries.map(([title, url, summary]: string[]) => {
        const id =
          type.toLowerCase() +
          "-" +
          title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const source = new URL(url);
        const publisher =
          source.host === "github.com"
            ? source.pathname.split("/")[1]
            : source.host.replace(/^www\./, "");
        return {
          id,
          type,
          title,
          url,
          category,
          summary,
          publisher,
          tags: [
            summary,
            publisher,
            category === "Engineering"
              ? "coding developer pemrograman"
              : category === "Game & 3D"
                ? "gaming"
                : "",
            category === "Editing video" ? "editor" : "",
          ].join(" "),
          art: artFor(category),
          href:
            "/pustaka/" +
            type.toLowerCase() +
            "?q=" +
            encodeURIComponent(title) +
            "#" +
            id,
        };
      }),
    ),
);
