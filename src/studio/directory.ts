import sources from "@/data/directory.json";
import { artFor, type Card } from "./model";
const keywords: Record<string, string> = {
  "Personal agent": "agen pribadi asisten personal assistant ai",
  "Editing dengan agent":
    "editing agent editor agen ai video motion grafis animasi",
  "Alat untuk agent": "tools agent agen ai cli terminal agent tools",
  "Desain & 3D": "modeling animasi render 3d",
  Engineering: "coding developer pemrograman",
  "Game & 3D": "gaming",
  "Editing video": "editor",
};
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
            keywords[category] || "",
            type === "Repo"
              ? "github repositori repository pilihan " + source.pathname
              : "",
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
