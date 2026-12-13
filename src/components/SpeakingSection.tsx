"use client";

import Link from "next/link";
import { CRITERIA, CRITERION_NAMES, getSpeakingLesson, getSpeakingTest, PLACEMENT_SPEAKING, SPEAKING_LESSONS, SPEAKING_TESTS } from "@/content/speaking";
import { useProgress } from "@/lib/progress";
import { speakingLessonStatus, weakOrder } from "@/lib/speaking-advice";
import { LevelChip } from "./LevelPractice";

export function SpeakingLessonList() {
  const { speaking } = useProgress();
  return (
    <ol className="path">
      {SPEAKING_LESSONS.map((l, i) => {
        const s = speakingLessonStatus(l.slug, speaking);
        return (
          <li key={l.slug}>
            <Link href={`/speaking/learn/${l.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{l.name}<LevelChip slug={l.slug} skill="speaking" /></span>
                <span className={`st ${s.practised ? "ok" : ""}`}>{s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function SpeakingTestList() {
  return (
    <ul className="tests">
      {SPEAKING_TESTS.map((t) => (
        <li key={t.id}>
          <div>
            <span className="nm">{t.title}</span>
            <span className="st">{t.subtitle} · 11 to 14 minutes, or one part at a time</span>
          </div>
          <div className="row">
            <Link className="btn" href={`/speaking/test/${t.id}`}>Practice</Link>
            <Link className="btn primary" href={`/speaking/mock/${t.id}`}>Formal mock</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SpeakingResultsTable() {
  const { speaking = [] } = useProgress();
  if (!speaking.length) return <p className="muted">No Speaking practice yet. Your band estimates will show here.</p>;
  return (
    <table className="results">
      <thead><tr><th>Date</th><th>Practice</th><th className="num">Band</th><th>Weakest criterion</th></tr></thead>
      <tbody>
        {speaking.slice(0, 8).map((a) => {
          const placement = a.id === PLACEMENT_SPEAKING.id;
          const name = placement ? PLACEMENT_SPEAKING.title : a.kind === "test" ? getSpeakingTest(a.id)?.title : getSpeakingLesson(a.id)?.name;
          const parts = !placement && a.kind === "test" && a.parts.length < 3 ? ` (Part ${a.parts.join(", ")})` : "";
          return (
            <tr key={a.submittedAt}>
              <td>{new Date(a.submittedAt).toLocaleDateString()}</td>
              <td>{(name ?? a.id) + parts}</td>
              <td className="num"><b>{a.feedback ? a.feedback.overall.toFixed(1) : "–"}</b></td>
              <td>{a.feedback ? CRITERION_NAMES[weakOrder(a.feedback)[0]] : "Not marked"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Average of each criterion over the last few marked attempts, for the home page. */
export function SpeakingCriteriaSummary() {
  const { speaking = [] } = useProgress();
  const marked = speaking.filter((a) => a.feedback).slice(0, 5);
  if (!marked.length) return null;
  return (
    <div className="types">
      {CRITERIA.map((c) => {
        const avg = marked.reduce((n, a) => n + a.feedback!.criteria[c].band, 0) / marked.length;
        return (
          <div className="type" key={c}>
            <span>{CRITERION_NAMES[c]}</span>
            <span className="meter"><i style={{ width: `${(avg / 9) * 100}%` }} /></span>
            <span className="v">{avg.toFixed(1)}</span>
          </div>
        );
      })}
    </div>
  );
}
