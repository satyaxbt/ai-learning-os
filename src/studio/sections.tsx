import { LessonDiagram } from "@/components/docs/LessonDiagram";
import type { LessonSection } from "@/data/types";
import { Prompt } from "./reader";
export function Sections({ list }: { list: LessonSection[] }) {
  return (
    <>
      {list.map((s) => (
        <section key={s.id} id={s.id}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.diagram && (
            <div className="diagram">
              <LessonDiagram {...s.diagram} />
            </div>
          )}
          {s.callout && (
            <aside className="box">
              <b>{s.callout.label}</b>
              <p>{s.callout.text}</p>
            </aside>
          )}
          {s.block && (
            <Prompt
              text={s.block.code}
              label={s.block.kind === "prompt" ? "Buka prompt" : s.block.title}
            />
          )}
        </section>
      ))}
    </>
  );
}
