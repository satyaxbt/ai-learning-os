import { Suspense } from "react";
import { Browse } from "@/studio/browse";
import { meta } from "@/studio/catalog";
import { glossaryTerms } from "@/data/glossary";
export const metadata = meta("Glosarium", "/glosarium");
export default function Page() {
  return (
    <Suspense fallback={<p>Memuat…</p>}>
      <Browse title="Glosarium" terms={glossaryTerms} />
    </Suspense>
  );
}
