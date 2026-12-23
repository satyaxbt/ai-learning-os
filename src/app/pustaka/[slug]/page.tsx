import { details, Detail } from "@/studio/detail";
import { meta } from "@/studio/catalog";
import { sections } from "@/studio/model";
import { Browse } from "@/studio/browse";
import { glossaryTerms } from "@/data/glossary";
import { Suspense } from "react";
type Props = { params: Promise<{ slug: string }> };
const section = (slug: string) =>
  sections.find((s) => s.toLowerCase() === slug);
export const generateStaticParams = () => [
  ...sections.map((s) => ({ slug: s.toLowerCase() })),
  ...details.filter((c) => c.type !== "Prompt").map((c) => ({ slug: c.id })),
];
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    c = details.find((c) => c.id === slug);
  return meta(
    section(slug) || c?.title || "Pustaka",
    c?.href || "/pustaka/" + slug,
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    s = section(slug);
  return s ? (
    <Suspense fallback={<p>Memuat…</p>}>
      <Browse
        title="Pustaka"
        section={s}
        terms={s === "Glosarium" ? glossaryTerms : undefined}
      />
    </Suspense>
  ) : (
    <Detail id={slug} />
  );
}
