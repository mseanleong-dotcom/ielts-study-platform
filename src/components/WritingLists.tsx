"use client";

import Link from "next/link";
import { useState } from "react";
import { WRITING_LESSONS } from "@/content/writing/lessons";
import { getPrompt, getWritingTest } from "@/content/writing/prompts";
import { useWriting, writingLessonStatus } from "@/lib/writing-progress";
import { WritingFeedbackView } from "./WritingFeedbackView";
import { LevelChip } from "./LevelPractice";

export function WritingLessonList() {
  const { lessons } = useWriting();
  return (
    <ol className="path">
      {WRITING_LESSONS.map((l, i) => {
        const s = writingLessonStatus(lessons[l.slug], l.drill.length);
        return (
          <li key={l.slug}>
            <Link href={`/writing/learn/${l.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{l.name}<LevelChip slug={l.slug} skill="writing" foundation={{ progress: lessons[l.slug], length: l.drill.length }} /></span>
                <span className={`st ${s.practised ? "ok" : ""}`}>{s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** The student's marked essays, newest first, with their feedback a click away. */
export function WritingResults({ limit = 10 }: { limit?: number }) {
  const { attempts } = useWriting();
  const [open, setOpen] = useState<string | null>(null);
  if (!attempts.length) return <p className="muted">No marked writing yet. Your estimated bands for each criterion will show here.</p>;
  const shown = attempts.slice(0, limit);
  const openAttempt = shown.find((a) => a.submittedAt === open);
  return (
    <>
      <table className="results">
        <thead>
          <tr><th>Date</th><th>Task</th><th>Prompt</th><th className="num">Words</th><th className="num">Band</th><th>Feedback</th></tr>
        </thead>
        <tbody>
          {shown.map((a) => (
            <tr key={a.submittedAt}>
              <td>{new Date(a.submittedAt).toLocaleDateString()}</td>
              <td>Task {a.task}{a.testId ? ` · ${getWritingTest(a.testId)?.title ?? "full test"}` : ""}</td>
              <td>{getPrompt(a.promptId)?.title ?? a.promptId}</td>
              <td className="num">{a.words}</td>
              <td className="num"><b>{a.band.toFixed(1)}</b></td>
              <td>
                {a.feedback ? (
                  <button type="button" className="linkbtn" aria-expanded={open === a.submittedAt} onClick={() => setOpen(open === a.submittedAt ? null : a.submittedAt)}>
                    {open === a.submittedAt ? "Hide" : "View"}
                  </button>
                ) : (
                  <span className="muted">Not kept</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {openAttempt?.feedback && (
        <div className="past">
          <WritingFeedbackView feedback={openAttempt.feedback} answer={openAttempt.answer} />
        </div>
      )}
    </>
  );
}
