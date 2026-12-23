"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import { Pause, Play, Check, RotateCcw } from "lucide-react";
import { simulate, sequence, appendStage, type Control } from "./activities";
import { drawScene } from "./scenes";
import s from "../bazar.module.css";
import p from "./practice.module.css";

function Input({
  item,
  change,
}: {
  item: Control;
  change: (n: number) => void;
}) {
  const { label, value, items, kind, max, unit } = item;
  if (kind === "switch")
    return (
      <button
        role="switch"
        aria-checked={!!value}
        onClick={() => change(1 - value)}
        className={p.toggle}
      >
        {label}
        <span />
      </button>
    );
  if (kind === "range")
    return (
      <label className={p.slider}>
        <span>
          {label}
          <strong>
            {value} {unit}
          </strong>
        </span>
        <input
          type="range"
          min="0"
          max={max}
          value={value}
          onChange={(e) => change(e.target.valueAsNumber)}
          aria-valuetext={value + " " + unit}
        />
      </label>
    );
  const order = kind === "sequence" ? sequence(value) : null;
  return (
    <fieldset className={p.choice}>
      <legend>{label}</legend>
      <div>
        {items.map((text, index) => {
          const position = order?.indexOf(index) ?? -1;
          return (
            <button
              key={text}
              disabled={position !== -1}
              aria-pressed={order ? position !== -1 : value === index}
              onClick={() => change(order ? appendStage(value, index) : index)}
            >
              {position !== -1 && <b>{position + 1}. </b>}
              {text}
            </button>
          );
        })}
        {order && order.length > 0 && (
          <button onClick={() => change(0)}>Susun ulang</button>
        )}
      </div>
    </fieldset>
  );
}

export function Practice({ code }: { code: string }) {
  const key = "nurai:practice:v1:" + code;
  const [state, setState] = useState<number[]>([]),
    [paused, pause] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const task = useMemo(() => simulate(code, state), [code, state]);
  const { solved, positions } = task;
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(stored)) setState(stored.slice(0, 3));
    } catch {}
  }, [key]);
  useEffect(
    () => drawScene(canvas.current!, code, positions, solved, paused),
    [code, positions, solved, paused],
  );
  function update(next: number[]) {
    setState(next);
    try {
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
    } catch {}
  }
  return (
    <div
      className={s.stage + " " + p.studio}
      data-practice={code}
      data-solved={solved}
    >
      <figure>
        <canvas
          ref={canvas}
          width={192}
          height={136}
          role="img"
          aria-label={task.title + ". " + task.output}
        />
        <figcaption>
          <span>Simulasi · Semua hasil berupa contoh</span>
          <button className={s.motion} onClick={() => pause(!paused)}>
            {paused ? <Play size={14} /> : <Pause size={14} />}{" "}
            {paused ? "Putar animasi" : "Jeda animasi"}
          </button>
        </figcaption>
      </figure>
      <section className={s.panel}>
        <div className={s.meter}>
          <span>{solved ? "Tantangan selesai" : "Coba sendiri"}</span>
          <button className={p.reset} onClick={() => update([])}>
            <RotateCcw size={15} />
            Ulangi
          </button>
        </div>
        <h2>{task.title}</h2>
        <div className={p.inputs}>
          {task.controls.map((item, i) => (
            <Input
              key={item.label}
              item={item}
              change={(value) =>
                update(positions.map((n, j) => (i === j ? value : n)))
              }
            />
          ))}
        </div>
        <div className={p.response} aria-live="polite" aria-atomic="true">
          <strong>
            {solved ? (
              <>
                <Check size={18} />
                Berhasil
              </>
            ) : (
              "Hasil percobaan"
            )}
          </strong>
          <output>{task.output}</output>
          {solved && <p>{task.tip}</p>}
        </div>
      </section>
    </div>
  );
}
