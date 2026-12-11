"use client";

import Link from "next/link";
import { useState } from "react";
import type { WritingLesson } from "@/content/writing/types";
import { getPrompt } from "@/content/writing/prompts";
import { EMPTY_WRITING_LESSON, recordWritingDrill, useWriting, writingLessonStatus } from "@/lib/writing-progress";
import { WritingVisual } from "./WritingVisual";

type Feedback = { kind: "ok" | "no" | "hint"; text: string };

export function WritingLessonView({ lesson, next }: { lesson: WritingLesson; next: WritingLesson }) {
  const progress = useWriting().lessons[lesson.slug] ?? EMPTY_WRITING_LESSON;
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Record<number, Feedback>>({});
  const status = writingLessonStatus(progress, lesson.drill.length);
  const practice = getPrompt(lesson.practice);

  function check(i: number) {
    const item = lesson.drill[i];
    const value = responses[i] ?? progress.ok[i] ?? "";
    if (!value) {
      setFeedback((f) => ({ ...f, [i]: { kind: "hint", text: "Choose an answer first." } }));
      return;
    }
    const ok = value === item.answer;
    const p = recordWritingDrill(lesson.slug, i, value, ok);
    let fb: Feedback;
    if (ok) fb = { kind: "ok", text: `Correct. ${item.why}` };
    else if ((p.tries[i] ?? 0) >= 2) fb = { kind: "no", text: `Not this time. The answer is ${item.answer}. ${item.why}` };
    else fb = { kind: "no", text: "Not quite. Look again, or use the hint." };
    setFeedback((f) => ({ ...f, [i]: fb }));
  }

  return (
    <article className="lesson">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/writing">Writing</Link> · {lesson.task === "both" ? "Task 1 and Task 2" : `Task ${lesson.task}`}</p>
      <h1>{lesson.name}</h1>
      <p className="what">{lesson.what}</p>
      <p className={`status ${status.practised ? "ok" : ""}`}>{status.label}</p>

      <h2>How it is marked</h2>
      <p>{lesson.marking}</p>

      <h2>Strategy</h2>
      <ol className="steps">
        {lesson.steps.map((s) => <li key={s}><span>{s}</span></li>)}
      </ol>
      <p className="trap"><b>Common trap:</b> {lesson.trap}</p>

      <h2>Useful language</h2>
      <div className="phrases">
        {lesson.phrases.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>

      <h2>Model answer</h2>
      <p className="ins">{lesson.model.prompt}</p>
      {lesson.model.visual && <WritingVisual visual={lesson.model.visual} />}
      <div className="extract essay">{lesson.model.answer}</div>
      <h3 className="sub3">Why it works</h3>
      <ul className="notes">{lesson.model.notes.map((n) => <li key={n}>{n}</li>)}</ul>

      <h2>Guided drill</h2>
      <p className="ins">{lesson.drillInstructions}</p>
      {lesson.drill.map((item, i) => {
        const fb = feedback[i] ?? (progress.ok[i] ? { kind: "ok" as const, text: `Correct. ${item.why}` } : undefined);
        const value = responses[i] ?? progress.ok[i] ?? "";
        return (
          <div className="q" key={i}>
            <span className="n">{i + 1}</span>
            <span className="t">{item.prompt}</span>
            <div className="ctl">
              <div className="mc" role="radiogroup" aria-label={`Drill question ${i + 1}`}>
                {item.options.map((o) => (
                  <label key={o.value}>
                    <input type="radio" name={`wdrill-${lesson.slug}-${i}`} value={o.value} checked={value === o.value} onChange={() => setResponses((r) => ({ ...r, [i]: o.value }))} />
                    <b>{o.value}</b>
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="btns">
              <button type="button" className="btn sm primary" onClick={() => check(i)}>Check</button>
              <button type="button" className="btn sm" onClick={() => setFeedback((f) => ({ ...f, [i]: { kind: "hint", text: `Hint: ${item.hint}` } }))}>Hint</button>
            </div>
            <p className={`fb ${fb?.kind ?? ""}`} aria-live="polite">{fb?.text}</p>
          </div>
        );
      })}

      <div className="next">
        <p>
          {status.practised ? "Drill complete. Now write a full answer and get AI feedback on it." : "Finish the drill, then write a full answer and get AI feedback."}
          {" "}<b>Tip:</b> {lesson.tip}
        </p>
        {practice && <Link className={`btn ${status.practised ? "primary" : ""}`} href={`/writing/${practice.id}`}>Write: {practice.title}</Link>}
        <Link className="btn" href={`/writing/learn/${next.slug}`}>Next lesson: {next.name}</Link>
      </div>
    </article>
  );
}
