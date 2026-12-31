import { notFound } from "next/navigation";
import fs from "node:fs";
import { meta } from "@/studio/catalog";
import { Reader } from "@/workflows/reader";
import results from "@/workflows/results.json";
import summaries from "@/workflows/index.json";
import { workflows } from "@/workflows/catalog";
import { schema } from "@/workflows/schema";
import tools from "../../../../../../research/id/tools.json";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return summaries.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    w = workflows.find((w) => w.slug === slug) || notFound();
  return {
    ...meta(w.title, "/pustaka/workflow/2027/" + slug, w.description),
    openGraph: {
      title: w.title,
      description: w.description,
      locale: "id_ID",
      images: ["/workflow-kits/" + slug + ".webp"],
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    w = summaries.find((w) => w.slug === slug) || notFound();
  const g = schema.parse(
    JSON.parse(
      fs.readFileSync(w.dir + "/guide.json", "utf8").replace(/^\uFEFF/, ""),
    ),
  );
  return (
    <Reader
      practical={results[w.slug as keyof typeof results]}
      demo={w.demo}
      key={g.slug}
      g={g}
      video={w.video}
      tools={tools.filter((t) =>
        [...g.requiredTools, ...g.optionalTools].includes(t.name),
      )}
      related={workflows.filter((w) => g.related.includes(w.id))}
    />
  );
}
