"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Send } from "lucide-react";
import { mountGarden } from "./garden";
export function Footer() {
  const view = useRef<HTMLCanvasElement>(null),
    tree = useRef<HTMLButtonElement>(null),
    bot = useRef<HTMLButtonElement>(null);
  useEffect(() => mountGarden(view.current!, tree.current!, bot.current!), []);
  return (
    <footer className="siteEnd">
      <div className="orchard">
        <canvas aria-hidden ref={view} />
        <div className="wrap endContent">
          <div>
            <h2>
              Built by Satya{" "}
              <svg viewBox="0 0 13 11" shapeRendering="crispEdges" aria-hidden>
                <path
                  fill="#ff7597"
                  d="M1 0h4v1h1v1h1V1h1V0h4v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V5H0V1h1z"
                />
                <path fill="#fff0ce" d="M2 1h2v1H2v2H1V2h1z" />
              </svg>
            </h2>
            <p>
              Mau belajar AI 1-on-1 atau punya ide proyek bareng? Yuk, ngobrol
              dulu.
            </p>
            <div className="reach">
              <a
                href="https://t.me/satyaxbt"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send size={18} />
                Hubungi di Telegram
              </a>
              <a
                href="https://x.com/satyaXBT"
                aria-label="Satya di X, @satyaXBT"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg aria-hidden viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="M3 2h5l13 20h-5zM21 2L3 22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                @satyaXBT
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <button
          ref={tree}
          className="treePlay"
          aria-label="Goyangkan pohon"
          title="Goyangkan pohon"
        />
        <button
          ref={bot}
          className="botPlay"
          aria-label="Sapa robot atau geser dengan tombol panah"
          title="Ketuk atau geser Nurai"
        />
      </div>
      <div className="wrap endBar">
        <small>© {new Date().getFullYear()} NuraiLabs</small>
        <Link href="/tentang">Tentang</Link>
        <Link href="/glosarium">Glosarium</Link>
        <a href="#atas" aria-label="Kembali ke atas">
          <ArrowUp size={19} />
        </a>
      </div>
    </footer>
  );
}
