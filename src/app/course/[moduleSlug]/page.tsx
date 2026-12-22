import { courseModules } from "@/data/curriculum";
import { legacy, meta } from "@/studio/catalog";
import { Save } from "@/studio/controls";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ moduleSlug: string }> };
export const generateStaticParams = () =>
  legacy.map((m) => ({ moduleSlug: m.id }));
async function get({ params }: Props) {
  const { moduleSlug } = await params;
  return courseModules.find((m) => m.slug === moduleSlug) || notFound();
}
export async function generateMetadata(p: Props) {
  const m = await get(p);
  return meta(m.title, "/course/" + m.slug, m.description);
}
export default async function Page(p: Props) {
  const m = await get(p);
  return (
    <article className="wrap section prose">
      <div className="row">
        <Link href="/course">← Semua modul</Link>
        <Save id={"course/" + m.slug} />
      </div>
      <h1>{m.title}</h1>
      <p>{m.description}</p>
      <ul>
        {m.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <h2>Materi</h2>
      {m.lessons.map((l) => (
        <Link
          className="line"
          href={"/course/" + m.slug + "/" + l.slug}
          key={l.slug}
        >
          {l.title}
        </Link>
      ))}
    </article>
  );
}
