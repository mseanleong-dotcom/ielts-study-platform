"use client";

import Link from "next/link";
import { lessonsFor, TYPE_NAMES } from "@/content/lessons";
import { LISTENING_TESTS, PLACEMENT_LISTENING } from "@/content/listening-tests";
import type { Skill } from "@/content/types";
import { PLACEMENT_TEST, playableTests } from "@/content/tests";
import { lessonStatus, useProgress } from "@/lib/progress";
import { LevelChip } from "./LevelPractice";

export function LessonList({ skill = "reading" }: { skill?: Skill }) {
  const progress = useProgress();
  return (
    <ol className="path">
      {lessonsFor(skill).map((l, i) => {
        const s = lessonStatus(progress.lessons[l.type], l.drill.length);
        return (
          <li key={l.slug}>
            <Link href={`/learn/${l.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{l.name}<LevelChip slug={l.slug} skill={skill} foundation={{ progress: progress.lessons[l.type], length: l.drill.length }} /></span>
                <span className={`st ${s.practised ? "ok" : ""}`}>{s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function RecentResults({ skill }: { skill?: Skill }) {
  const all = useProgress().attempts;
  const attempts = skill ? all.filter((a) => (a.skill ?? "reading") === skill) : all;
  if (!attempts.length) return <p className="muted">No tests yet. Your band estimates will show here.</p>;
  return (
    <table className="results">
      <thead><tr><th>Date</th><th>Skill</th><th>Test</th><th className="num">Score</th><th className="num">Band</th><th>Weakest type</th></tr></thead>
      <tbody>
        {attempts.slice(0, 8).map((a) => {
          const weak = [...a.byType].sort((x, y) => x.correct / x.total - y.correct / y.total)[0];
          const title = [...playableTests(), PLACEMENT_TEST, ...LISTENING_TESTS, PLACEMENT_LISTENING].find((t) => t.id === a.testId)?.title ?? a.testId;
          return (
            <tr key={a.submittedAt}>
              <td>{new Date(a.submittedAt).toLocaleDateString()}</td>
              <td>{a.skill === "listening" ? "Listening" : "Reading"}</td>
              <td>{title}</td>
              <td className="num">{a.correct} / {a.total}</td>
              <td className="num"><b>{a.band.toFixed(1)}</b></td>
              <td>{weak && weak.correct < weak.total ? TYPE_NAMES[weak.type] : "None"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
