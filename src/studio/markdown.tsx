import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { Prompt } from "./reader";
export function ArticleBody({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(^```(?:prompt|video)\s*\n[\s\S]*?^```\s*$)/gm)
        .map((part, i) => {
          if (part.startsWith("```prompt"))
            return <Prompt key={i} text={part.trim().slice(9, -3).trim()} />;
          if (part.startsWith("```video")) {
            const [src, track, ...transcript] = part
              .trim()
              .slice(8, -3)
              .trim()
              .split("\n");
            return /^\/media\/[\w-]+\.mp4$/.test(src) &&
              /^\/media\/[\w-]+\.vtt$/.test(track) &&
              transcript.length ? (
              <figure key={i}>
                <video controls preload="none" src={src}>
                  <track
                    kind="captions"
                    srcLang="id"
                    label="Indonesia"
                    src={track}
                    default
                  />
                </video>
                <figcaption>{transcript.join(" ")}</figcaption>
              </figure>
            ) : null;
          }
          return (
            <Markdown
              key={i}
              skipHtml
              remarkPlugins={[gfm]}
              components={{
                h1: ({ children }) => <h2>{children}</h2>,
                h2: ({ children }) => (
                  <h2 id={String(children).toLowerCase().replaceAll(" ", "-")}>
                    {children}
                  </h2>
                ),
                table: ({ children }) => (
                  <div className="tableWrap">
                    <table>{children}</table>
                  </div>
                ),
                img: ({ src, alt }) =>
                  typeof src === "string" &&
                  /^\/media\/[\w-]+\.(jpg|webp|png)$/.test(src) ? (
                    <figure>
                      <img src={src} alt={alt} />
                      <figcaption>Contoh · {alt}</figcaption>
                    </figure>
                  ) : null,
              }}
            >
              {part}
            </Markdown>
          );
        })}
    </>
  );
}
