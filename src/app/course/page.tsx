import Link from "next/link";
import { courseModules, courseTracks } from "@/data/curriculum";
import { meta, heading } from "@/studio/catalog";
export const metadata = meta("Semua modul", "/course");
export default function Page() {
  return (
    <section className="wrap section prose">
      <h1>Semua modul</h1>
      {courseTracks.map((t) => (
        <section id={t} key={t}>
          <h2>{t}</h2>
          {courseModules
            .filter((m) => m.track === t)
            .map((m) => (
              <Link className="line" key={m.slug} href={"/course/" + m.slug}>
                {heading("modul/" + m.slug, m.title)}
              </Link>
            ))}
        </section>
      ))}
    </section>
  );
}
