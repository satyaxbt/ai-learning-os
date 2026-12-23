import { Suspense } from "react";
import { Browse } from "@/studio/browse";
import { meta } from "@/studio/catalog";
export const metadata = meta("Prompt Lab", "/prompt-lab");
export default function Page() {
  return (
    <Suspense fallback={<p>Memuat…</p>}>
      <Browse title="Prompt Lab" />
    </Suspense>
  );
}
