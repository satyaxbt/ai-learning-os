import Link from "next/link";
import { courseModules, courseTracks } from "@/data/curriculum";
import { meta } from "@/studio/catalog";
export const metadata = meta("Belajar", "/belajar");
export default function Learn() {
  return (
    <section className="wrap section prose">
      <h1>Mau mulai dari mana?</h1>
      <Link className="primary" href="/belajar/pemula">
        Pemula · Belajar AI dari nol →
      </Link>
      {["Menengah", "Lanjutan", "Spesialisasi"].map((level) => (
        <section key={level}>
          <h2>{level}</h2>
          {level === "Spesialisasi"
            ? courseTracks.map((t) => (
                <Link
                  className="line"
                  key={t}
                  href={"/course#" + encodeURIComponent(t)}
                >
                  {t}
                </Link>
              ))
            : courseModules
                .filter((m) => m.level === level)
                .map((m) => (
                  <Link
                    className="line"
                    key={m.slug}
                    href={"/course/" + m.slug}
                  >
                    {m.title}
                  </Link>
                ))}
        </section>
      ))}
      <Link href="/course">Semua modul →</Link>
    </section>
  );
}
