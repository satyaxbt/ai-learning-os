import { Practice } from "@/studio/practice/practice";
import { simulate } from "@/studio/practice/activities";
import { Bazar } from "@/studio/bazar";
import styles from "@/studio/bazar.module.css";
import { Banner } from "@/studio/banner";
import { courseModules } from "@/data/curriculum";
import { legacy, heading, meta, beginner } from "@/studio/catalog";
import { Sections } from "@/studio/sections";
import { Reading } from "@/studio/reader";
import Link from "next/link";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ moduleSlug: string; lessonSlug: string }> };
export const generateStaticParams = () =>
  courseModules.flatMap((m) =>
    m.lessons.map((l) => ({ moduleSlug: m.slug, lessonSlug: l.slug })),
  );
async function get({ params }: Props) {
  const { moduleSlug, lessonSlug } = await params,
    m = courseModules.find((m) => m.slug === moduleSlug),
    l = m?.lessons.find((l) => l.slug === lessonSlug);
  if (!m || !l) notFound();
  return { m, l };
}
export async function generateMetadata(p: Props) {
  const { m, l } = await get(p);
  return meta(
    heading("baca/" + m.slug + "/" + l.slug, l.title),
    "/course/" + m.slug + "/" + l.slug,
    l.summary,
  );
}
export default async function Page(p: Props) {
  const { m, l } = await get(p),
    u = legacy.find((u) => u.id === m.slug)!,
    i = m.lessons.indexOf(l),
    card = u.lessons[i],
    basic = beginner.includes(m),
    all = legacy
      .filter((m) => !basic || beginner.some((b) => b.slug === m.id))
      .flatMap((m) => m.lessons);
  const reading = (
    <Reading
      unit={{ id: u.id, title: u.title }}
      card={card}
      next={all[all.indexOf(card) + 1]}
      back={basic ? "/belajar/pemula" : "/course"}
    />
  );
  if (basic) {
    const intro = l.code === "M1.1";
    const exercise = intro ? null : simulate(l.code, []);
    return (
      <article className={"wrap " + styles.lesson}>
        <div className={styles.path}>
          <Link href="/belajar/pemula">← Belajar dari nol</Link>
          <span>
            Materi {i + 1} dari {u.lessons.length}
          </span>
        </div>
        <h1>{card.title}</h1>
        <p className={styles.intro}>
          {exercise?.goal ??
            "Bantu Nurai buka kedai kopi di bazar kampus. Pilih AI yang pas untuk tiap tugas."}
        </p>
        {intro ? <Bazar /> : <Practice key={l.code} code={l.code} />}
        <div className={"prose " + styles.more}>
          <details>
            <summary>
              {intro
                ? "Kenali enam jenis AI dan kapan memakainya"
                : "Baca penjelasan lengkap"}
            </summary>
            {!intro && <p>{l.summary}</p>}
            <Sections list={l.sections.slice(0, -1)} />
            <h2>Ingat lagi</h2>
            <ul>
              {l.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>
              {intro
                ? "Coba pilih AI untuk tugasmu sendiri"
                : "Latihan lanjutan"}
            </summary>
            <Sections list={l.sections.slice(-1)} />
          </details>
          {reading}
        </div>
      </article>
    );
  }
  return (
    <article className="wrap section prose">
      <Link href={"/course/" + m.slug}>← {u.title}</Link>
      <p className="blue">
        Materi {i + 1} dari {u.lessons.length}
      </p>
      <h1>{card.title}</h1>
      <Banner card={card} />
      <p>{l.summary}</p>
      <Sections list={l.sections} />
      <h2>Ingat lagi</h2>
      <ul>
        {l.takeaways.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {reading}
    </article>
  );
}
