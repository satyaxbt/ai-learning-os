"use client";
import { useState } from "react";
import type { Production } from "./types";
import { Download } from "lucide-react";
import s from "./workflows.module.css";

function Curves() {
  const [curve, selectCurve] = useState(1);
  const curves = [
    [
      "Linear",
      "M0 70L160 0",
      "Jarak antarframe tetap. Cocok untuk aliran data berkecepatan konstan.",
    ],
    [
      "Ease out",
      "M0 70C35 5 84 0 160 0",
      "Gerak cepat di awal lalu melambat agar mata sempat membaca hasil.",
    ],
    [
      "Antisipasi",
      "M0 70C45 105 66 0 160 0",
      "Gerak kecil ke arah sebaliknya memberi tanda sebelum perubahan besar.",
    ],
    [
      "Spring",
      "M0 70Q36 -49 77 5T121 0T160 0",
      "Gerak sedikit melewati tujuan sebelum kembali stabil. Kurangi pantulan untuk teks kecil.",
    ],
  ];
  return (
    <div className={s.curves}>
      <div>
        <strong>Bandingkan kurva gerak</strong>
        <p>{curves[curve][2]}</p>
        {curves.map(([name], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={i === curve}
            onClick={() => selectCurve(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <svg
        role="img"
        aria-label={
          curves[curve][0] +
          ". Sumbu horizontal menunjukkan waktu, sumbu vertikal menunjukkan posisi."
        }
        viewBox="-10 -30 180 140"
      >
        <path
          d="M0 0H160V70H0ZM80 0V70M0 35H160"
          fill="none"
          stroke="#aac4e8"
          strokeDasharray="4 3"
        />
        <path
          d={curves[curve][1]}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <text x="80" y="100" fontSize="12" textAnchor="middle">
          Waktu →
        </text>
      </svg>
    </div>
  );
}
export function Board({ b }: { b: Production }) {
  const route = [
    "agent",
    "automation",
    "game",
    "motion",
    "film",
    "video",
  ].includes(b.kind);
  const compare = ["web", "design", "image"].includes(b.kind);
  const columns = b.columns;
  return (
    <section id="production" className={s.board} data-kind={b.kind}>
      <h2>{b.heading}</h2>
      {b.comparison && (
        <div className={s.examples}>
          <h3>{b.comparison.title}</h3>
          <div>
            {b.comparison.stills.map((img) => (
              <figure key={img.file}>
                <a href={img.src} target="_blank" rel="noreferrer">
                  <img src={img.src} alt={img.caption} loading="lazy" />
                </a>
                <figcaption>{img.caption} ↗</figcaption>
              </figure>
            ))}
          </div>
          {b.comparison.note && <p>{b.comparison.note}</p>}
        </div>
      )}
      {b.kind === "motion" && <Curves />}
      {route || compare ? (
        <ol className={route ? s.route : s.compare}>
          {b.rows.map(([key, ...cells], i) => (
            <li key={i}>
              <strong>
                <small>{columns[0]}</small>
                {key}
              </strong>
              {cells.map((val, j) => (
                <div key={j}>
                  <small>{columns[j + 1]}</small>
                  {val}
                </div>
              ))}
            </li>
          ))}
        </ol>
      ) : (
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((row, i) => (
              <tr key={i}>
                {row.map((val, j) => (
                  <td key={j} data-title={columns[j]}>
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
export function Files({ b, url }: { b: Production; url: string }) {
  return (
    <section id="files">
      <h2>File proyek</h2>
      <p>
        Unduh satu file dalam ZIP atau pilih Unduh proyek untuk mendapatkan
        seluruh folder beserta panduannya.
      </p>
      <div className={s.resources}>
        {b.resources.map((name, i) => (
          <a download key={name} href={url + "-file-" + i + ".zip"}>
            <Download size={16} />
            <span>{name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
