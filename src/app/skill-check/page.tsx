import { meta } from "@/studio/catalog";
import { SkillCheckApp } from "@/components/skillcheck/SkillCheckApp";
export const metadata = meta("Temukan bahan belajar", "/skill-check");
export default function Page() {
  return (
    <section className="wrap section prose">
      <h1>Temukan bahan belajar</h1>
      <p>
        Ceritakan kebiasaanmu lewat beberapa pilihan. Kamu bisa langsung membuka
        semua materi kapan pun.
      </p>
      <SkillCheckApp />
    </section>
  );
}
