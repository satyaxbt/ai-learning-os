import { meta } from "@/studio/catalog";
import { Gallery } from "@/workflows/gallery";
import { workflows } from "@/workflows/catalog";
export const metadata = meta(
  "Koleksi Workflow AI 2027",
  "/pustaka/workflow/2027",
  "Coba demo dan unduh panduan, prompt, serta contoh proyek untuk video, bisnis, presentasi, desain dan game.",
);
export default function Page() {
  return <Gallery items={workflows} />;
}
