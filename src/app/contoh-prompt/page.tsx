import { Showcase } from "@/studio/showcase";
import { meta } from "@/studio/catalog";
export const metadata = meta("Contoh prompt", "/contoh-prompt");
export default function Page() {
  return (
    <>
      <div className="wrap exampleTitle">
        <h1>Contoh prompt</h1>
        <p>
          Pilih contoh, buka prompt, lalu klik “Isi dengan contoh” untuk mencoba
          data yang sama.
        </p>
      </div>
      <Showcase />
    </>
  );
}
