import { Banner } from "@/studio/banner";
import { articles, library, meta } from "@/studio/catalog";
import { blogPosts } from "@/data/blog";
import { posts } from "@/studio/posts";
import { ArticleBody } from "@/studio/markdown";
import { Grid, Save, Photo } from "@/studio/controls";
import { Sections } from "@/studio/sections";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  articles.map((c) => ({ slug: c.href.slice(6) }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    c = articles.find((c) => c.href === "/blog/" + slug) || notFound();
  return meta(c.title, c.href, c.summary);
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    c = articles.find((c) => c.href === "/blog/" + slug) || notFound(),
    old = blogPosts.find((b) => b.slug === slug),
    post = posts().find((b) => b.slug === slug);
  const related = articles
    .filter((a) => a.id !== c.id)
    .sort(
      (a, b) =>
        Number(b.category === c.category) - Number(a.category === c.category),
    )
    .slice(0, 3);
  const toc =
    old?.sections.map((s) => [s.id, s.heading]) ||
    Array.from(post?.isi.matchAll(/^## (.+)$/gm) || [], (m) => [
      m[1].toLowerCase().replaceAll(" ", "-"),
      m[1],
    ]);
  return (
    <>
      <article className="wrap section prose">
        <div className="row">
          <Link href="/blog">← Blog</Link>
          <Save id={c.id} />
        </div>
        <small className="blue">
          {c.draft ? "Draf lokal · " : ""}
          {c.category}
        </small>
        <h1>{c.title}</h1>
        <p>
          {[
            post?.penulis,
            post?.tanggal || old?.publishedAt,
            post?.diperiksa
              ? "Diperiksa " + post.diperiksa
              : old
                ? "Diperbarui " + old.updatedAt
                : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {post?.cover ? (
          <Photo art={c.art} alt={post?.alt || ""} />
        ) : (
          <Banner card={c} />
        )}
        <p>{c.summary}</p>
        {toc.length >= 3 && (
          <nav aria-label="Isi artikel">
            {toc.map(([id, title]) => (
              <Link className="line" key={id} href={"#" + id}>
                {title}
              </Link>
            ))}
          </nav>
        )}
        {old && (
          <>
            <Sections list={old.sections} />
            {old.relatedModuleSlug && (
              <Link href={"/course/" + old.relatedModuleSlug}>
                Buka modul terkait →
              </Link>
            )}
          </>
        )}
        {post && (
          <>
            <ArticleBody text={post.isi} />
            {post.sumber.length > 0 && <h2>Sumber</h2>}
            {post.sumber.map((url) => (
              <a className="line" href={url} key={url}>
                {url}
              </a>
            ))}
            {library
              .filter((l) => post.terkait.includes(l.id))
              .map((l) => (
                <Link className="line" key={l.id} href={l.href}>
                  {l.title}
                </Link>
              ))}
          </>
        )}
      </article>
      {related.length > 0 && (
        <section className="wrap related">
          <h2>Baca juga</h2>
          <Grid items={related} />
        </section>
      )}
    </>
  );
}
