"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { ArrowRight, Presentation, Sheet, Clapperboard } from "lucide-react";
import { Finder } from "@/studio/controls";
import { mountSky } from "@/studio/sky";
const ideas = [
  {
    slug: "slide",
    title: "Bikin slide dari catatan",
    label: "Kuliah",
    Art: Presentation,
  },
  { slug: "excel", title: "Susun laporan Excel", label: "Kerja", Art: Sheet },
  {
    slug: "video",
    title: "Ubah foto jadi video",
    label: "Video AI",
    Art: Clapperboard,
  },
];
export default function Home() {
  const canvas = useRef<HTMLCanvasElement>(null),
    button = useRef<HTMLButtonElement>(null);
  useEffect(() => mountSky(canvas.current!, button.current!), []);
  return (
    <>
      <section className="horizon">
        <canvas aria-hidden ref={canvas} />
        <button
          className="robotButton"
          ref={button}
          aria-label="Sapa robot Nurai"
          title="Sapa Nurai"
        />
        <div className="wrap heroContent">
          <h1>
            Mau belajar apa
            <br />
            hari ini?
          </h1>
          <p>
            Belajar pakai AI untuk bikin slide,
            <br /> merapikan data, dan mengedit video
          </p>
          <Finder />
          <div className="start">
            Baru kenal AI?{" "}
            <Link href="/belajar/pemula">
              Mulai dari nol <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap quick">
        <div className="row">
          <h2>Prompt siap pakai</h2>
          <Link href="/prompt-lab">
            <span>Buka Prompt Lab</span>
            <ArrowRight size={19} />
          </Link>
        </div>
        <div className="examples">
          {ideas.map(({ slug, title, label, Art }) => (
            <Link key={slug} href={"/prompt-lab/" + slug}>
              <Art size={43} strokeWidth={1.6} />
              <span>
                <small>{label}</small>
                {title}
              </span>
              <ArrowRight size={17} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
