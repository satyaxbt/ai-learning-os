import { details, Detail } from "@/studio/detail";
import { meta } from "@/studio/catalog";
type Props = { params: Promise<{ slug: string }> };
const prompts = details.filter((c) => c.type === "Prompt");
export const generateStaticParams = () => prompts.map((c) => ({ slug: c.id }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return meta(
    prompts.find((c) => c.id === slug)?.title || "Prompt Lab",
    "/prompt-lab/" + slug,
  );
}
export default async function Page({ params }: Props) {
  return <Detail promptOnly id={(await params).slug} />;
}
