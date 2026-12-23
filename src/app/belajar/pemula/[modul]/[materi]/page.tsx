import { notFound } from "next/navigation";
import Link from "next/link";
import { units, review } from "@/studio/catalog";
import { Reading, Demo, Prompt } from "@/studio/reader";
export const metadata = { title: "Pratinjau materi", robots: { index: false } };
export default async function Page({
  params,
}: {
  params: Promise<{ modul: string; materi: string }>;
}) {
  const { modul, materi } = await params;
  const unit = units.find((m) => m.id === modul),
    lesson = review
      .find((m) => m.id === modul)
      ?.lessons.find((l) => l.id === materi),
    all = units.flatMap((m) => m.lessons),
    card = unit?.lessons.find((l) => l.id === materi);
  if (!unit || !lesson || !card) notFound();
  return (
    <>
      <div className="sky mini">
        <div className="wrap">
          <Link href="/belajar/pemula">← Kembali ke modul</Link>
          <img src="/studio/robot-sm.webp" width={190} height={234} alt="" />
        </div>
      </div>
      <article className="wrap section prose">
        <small className="blue">
          Draf · {unit.title} / Materi {unit.lessons.indexOf(card) + 1} dari{" "}
          {unit.lessons.length}
        </small>
        <h1>{lesson.title}</h1>
        <p>{lesson.explanation}</p>
        <Demo
          heading={lesson.heading}
          poster={review[3].lessons[0].input
            .split("“")[1]
            ?.split("”")[0]
            .split(" • ")}
          id={materi}
          input={lesson.input}
          example={lesson.example}
        />
        <Prompt text={lesson.prompt} />
        {(lesson.reply || modul === "m05") && (
          <p className="box">
            <b>Contoh jawaban yang sudah disiapkan</b>
            <br />
            {lesson.example}
          </p>
        )}
        <aside>
          <b>Cek lagi</b>
          <p>{lesson.check}</p>
        </aside>
        {lesson.reply && (
          <Prompt text={lesson.reply} label="Lihat contoh balasan" />
        )}
        <Reading
          unit={unit}
          card={card}
          next={all[all.indexOf(card) + 1]}
          back="/belajar/pemula"
        />
      </article>
    </>
  );
}
