import { details, Detail } from "@/studio/detail";
import { meta } from "@/studio/catalog";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => details.map((c) => ({ slug: c.id }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return meta(
    details.find((c) => c.id === slug)?.title || "Pustaka",
    "/pustaka/" + slug,
  );
}
export default async function Page({ params }: Props) {
  return <Detail id={(await params).slug} />;
}
