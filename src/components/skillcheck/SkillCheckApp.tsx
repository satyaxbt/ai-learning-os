"use client";
import { useState, useContext } from "react";
import Link from "next/link";
import {
  skillCheckProfiles,
  skillCheckQuestions as questions,
} from "@/data/skillCheck";
import { Index } from "@/studio/controls";
export function SkillCheckApp() {
  const [answers, set] = useState<number[]>([]),
    cards = useContext(Index),
    current = questions[answers.length];
  if (current)
    return (
      <div aria-live="polite">
        <small className="blue">
          Pilihan {answers.length + 1} dari {questions.length}
        </small>
        <h2>{current.prompt}</h2>
        <p>{current.scenario}</p>
        {current.options.map((option) => (
          <button
            className="line w-full text-left"
            key={option.label}
            onClick={() => set([...answers, option.score])}
          >
            {option.label}
          </button>
        ))}
        <div className="inline">
          {answers.length > 0 && (
            <button onClick={() => set(answers.slice(0, -1))}>← Kembali</button>
          )}
          <Link href="/belajar">Lewati</Link>
        </div>
      </div>
    );
  const sum = answers.reduce((a, b) => a + b, 0),
    profile =
      skillCheckProfiles.find((p) => p.minScore <= sum && sum <= p.maxScore) ??
      skillCheckProfiles[0],
    ids = [
      ...profile.recommendedModuleSlugs.map((s) => "course/" + s),
      ...profile.recommendedWorkflowSlugs.map((s) => "workflow-" + s),
    ];
  return (
    <div aria-live="polite">
      <h2>Rekomendasi untukmu</h2>
      <p>{profile.nextAction}</p>
      {cards
        .filter((c) => ids.includes(c.id))
        .map((c) => (
          <Link className="line" href={c.href} key={c.id}>
            {c.title}
          </Link>
        ))}
      <button className="primary" onClick={() => set([])}>
        Pilih ulang
      </button>
    </div>
  );
}
