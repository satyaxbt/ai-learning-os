"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { Showcase } from "./showcase";
import { ArrowRight } from "lucide-react";
import { Finder } from "@/studio/controls";
import { mountSky } from "@/studio/sky";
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
      <Showcase />
    </>
  );
}
