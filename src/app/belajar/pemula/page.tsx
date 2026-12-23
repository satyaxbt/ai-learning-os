import { Road } from "@/studio/reader";
import { Grid } from "@/studio/controls";
import { units, articles, meta } from "@/studio/catalog";
export const metadata = meta("Belajar AI dari nol", "/belajar/pemula");
export default function Page() {
  return (
    <>
      <Road units={units} />
      {articles.length > 0 && (
        <section className="wrap related">
          <h2>Blog NuraiLabs</h2>
          <Grid items={articles.slice(0, 3)} />
        </section>
      )}
    </>
  );
}
