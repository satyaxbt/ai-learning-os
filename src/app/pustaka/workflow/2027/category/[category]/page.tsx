import { notFound } from "next/navigation";
import { meta } from "@/studio/catalog";
import { Gallery } from "@/workflows/gallery";
import { categories, type Category } from "@/workflows/types";
import { workflows } from "@/workflows/catalog";
type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() {
  return Object.keys(categories).map((category) => ({ category }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  return meta(
    "Workflow " + categories[category as Category],
    "/pustaka/workflow/2027/category/" + category,
  );
}
export default async function Page({ params }: Props) {
  const { category } = await params;
  if (!Object.hasOwn(categories, category)) notFound();
  return (
    <Gallery key={category} items={workflows} category={category as Category} />
  );
}
