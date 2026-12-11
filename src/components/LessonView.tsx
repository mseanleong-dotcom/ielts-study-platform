"use client";

import Link from "next/link";
import { useState } from "react";
import type { Lesson } from "@/content/types";
import { isCorrect } from "@/lib/scoring";
import { EMPTY_LESSON, lessonStatus, recordDrillCheck, syncLessonPractised, useProgress } from "@/lib/progress";
import { AnswerInput } from "./AnswerInput";
import { Diagram } from "@/content/diagrams";
import { gapText, TYPED_TYPES } from "@/content/types";
import { AudioClip, Highlighted } from "./Audio";
import { lessonSegmentId } from "@/content/audio";

type Feedback = { kind: "ok" | "no" | "hint"; text: string };

export function LessonView({ lesson, next }: { lesson: Lesson; next: Lesson }) {
  const progress = useProgress().lessons[lesson.type] ?? EMPTY_LESSON;
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Record<number, Feedback>>({});
  const status = lessonStatus(progress, lesson.drill.length);
  const wordLimit = TYPED_TYPES.includes(lesson.type) ? (lesson.drillWordLimit ?? 2) : undefined;
  const listening = lesson.skill === "listening";
  const practiceHref = lesson.practiceHref ?? "/test/green-roofs";

  function check(i: number) {
    const item = lesson.drill[i];
    const value = responses[i] ?? progress.ok[i] ?? "";
    if (!value.trim()) {
      setFeedback((f) => ({ ...f, [i]: { kind: "hint", text: "Choose or type an answer first." } }));
      return;
    }
    const ok = isCorrect(item.answers, value, wordLimit);
    const p = recordDrillCheck(lesson.type, i, value, ok);
    let fb: Feedback;
    if (ok) fb = { kind: "ok", text: `Correct. ${item.why}` };
    else if ((p.tries[i] ?? 0) >= 2) fb = { kind: "no", text: `Not this time. The answer is ${item.answers[0]}. ${item.why}` };
    else fb = { kind: "no", text: "Not quite. Look again, or use the hint." };
    setFeedback((f) => ({ ...f, [i]: fb }));
    if (Object.keys(p.ok).length === lesson.drill.length) {
      const first = Object.values(p.first).filter(Boolean).length;
      void syncLessonPractised(lesson.type, first / lesson.drill.length);
    }
  }

  return (
    <article className="lesson">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href={listening ? "/listening" : "/reading"}>{listening ? "Listening" : "Reading"}</Link></p>
      <h1>{lesson.name}</h1>
      <p className="what">{lesson.what}</p>
      <p className={`status ${status.practised ? "ok" : ""}`}>{status.label}</p>

      <h2>Strategy</h2>
      <ol className="steps">
        {lesson.steps.map((s) => <li key={s}><span>{s}</span></li>)}
      </ol>
      <p className="trap"><b>Common trap:</b> {lesson.trap}</p>

      <h2>Worked example</h2>
      {lesson.example.script ? (
        <>
          <p className="ins">{lesson.example.text} Listen, then open the transcript to see where the answer is.</p>
          <p>{lesson.example.question}</p>
          {lesson.drillDiagram && <Diagram id={lesson.drillDiagram} />}
          <AudioClip id={lessonSegmentId(lesson.slug, "example")} script={lesson.example.script} speakers={lesson.drillSpeakers ?? {}} evidence={[lesson.example.evidence]} label="example" />
        </>
      ) : (
        <div className="extract"><Highlighted text={lesson.example.text} evidence={lesson.example.evidence} /></div>
      )}
      {!lesson.example.script && <p>{lesson.example.question}</p>}
      <p><b>Answer: {lesson.example.answer}.</b> {lesson.example.why}</p>

      <h2>Guided drill</h2>
      <p className="ins">{lesson.drillInstructions}</p>
      {lesson.drillExtract && <div className="extract">{lesson.drillExtract}</div>}
      {lesson.drillDiagram && !lesson.example.script && <Diagram id={lesson.drillDiagram} />}
      {lesson.drillScript && (
        <AudioClip id={lessonSegmentId(lesson.slug, "drill")} script={lesson.drillScript} speakers={lesson.drillSpeakers ?? {}} label="drill recording" />
      )}
      {lesson.drillDiagram && lesson.example.script && <Diagram id={lesson.drillDiagram} />}
      {lesson.drillOptions && lesson.type !== "matching_information" && lesson.type !== "l_map_labelling" && (
        <div className="optbox">
          {lesson.drillOptions.map((o) => <div key={o.value}><b>{o.value}</b><span>{o.label}</span></div>)}
        </div>
      )}
      {lesson.drill.map((item, i) => {
        const fb = feedback[i] ?? (progress.ok[i] ? { kind: "ok", text: `Correct. ${item.why}` } : undefined);
        const isPara = lesson.type === "matching_headings";
        return (
          <div className="q" key={i}>
            <span className="n">{i + 1}</span>
            {isPara ? (
              <div className="extract tight">{item.prompt}</div>
            ) : (
              <span className="t">
                {item.prompt}
                {gapText(lesson.type, item.tail)}
              </span>
            )}
            <div className="ctl">
              <AnswerInput
                id={`drill-${lesson.slug}-${i}`}
                type={lesson.type}
                options={item.options ?? lesson.drillOptions}
                label={`Drill question ${i + 1}`}
                value={responses[i] ?? progress.ok[i] ?? ""}
                onChange={(v) => setResponses((r) => ({ ...r, [i]: v }))}
              />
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
          {status.practised
            ? listening ? "Drill complete. Now try this question type in a test, where the recording plays once." : "Drill complete. Now try this question type under time pressure."
            : listening ? "Finish the drill, then test yourself on a recording that plays once." : "Finish the drill, then test yourself on a timed passage."}
        </p>
        <Link className={`btn ${status.practised ? "primary" : ""}`} href={practiceHref}>Take the practice test</Link>
        <Link className="btn" href={`/learn/${next.slug}`}>Next lesson: {next.name}</Link>
      </div>
    </article>
  );
}
