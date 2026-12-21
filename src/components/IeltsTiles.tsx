"use client";

import Link from "next/link";
import { bandHistory, grammarSummary, latestBands, lessonsCompleted, vocabularySummary } from "@/lib/dashboard";
import { useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";

/** The IELTS learning path as one card per section: what it covers, progress, and the latest band. The lessons themselves live on each section page. */
export function IeltsTiles() {
  const progress = useProgress();
  const writing = useWriting();
  const lessons = lessonsCompleted(progress, writing);
  const { latest } = latestBands(bandHistory(progress, writing));
  const vocab = vocabularySummary(progress);
  const grammar = grammarSummary(progress);
  const skill = (id: keyof typeof lessons, name: string, blurb: string, step: number) => {
    const c = lessons[id];
    const band = latest[id];
    return {
      href: `/${id}`,
      step: String(step),
      name,
      blurb,
      status: `${c.done} of ${c.total} lessons done${band != null ? ` · latest band ${band.toFixed(1)}` : ""}`,
      ok: c.done === c.total,
    };
  };
  const tiles = [
    skill("reading", "Reading", "Lessons for every question type, then full tests with a band.", 1),
    skill("listening", "Listening", "Lessons for every question type with audio, then full tests.", 2),
    skill("writing", "Writing", "Task 1 and Task 2 lessons, model answers, templates and AI feedback.", 3),
    skill("speaking", "Speaking", "Parts 1, 2 and 3: lessons, practice and a mock interview.", 4),
    {
      href: "/vocabulary",
      step: "5",
      name: "Vocabulary",
      blurb: "Topic word banks with Band 5 to 9 upgrades, collocations and a quiz.",
      status: `${vocab.topics.done} of ${vocab.topics.total} topics done`,
      ok: vocab.topics.done === vocab.topics.total,
    },
    {
      href: "/grammar",
      step: "6",
      name: "Grammar",
      blurb: "Structures grouped by the band they help you reach, with a quiz per band.",
      status: `${grammar.bands.done} of ${grammar.bands.total} bands done`,
      ok: grammar.bands.done === grammar.bands.total,
    },
  ];
  return (
    <div className="jtiles">
      {tiles.map((t) => (
        <Link key={t.href} href={t.href} className="jtile">
          <span className="step">{t.step}</span>
          <b>{t.name}</b>
          <span className="muted">{t.blurb}</span>
          <span className={`st ${t.ok ? "ok" : ""}`}>{t.status}</span>
        </Link>
      ))}
    </div>
  );
}
