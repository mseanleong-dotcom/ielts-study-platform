"use client";

import Link from "next/link";
import { useState } from "react";
import { LESSON_EXAMINER, modelAnswerSegment } from "@/content/audio";
import { lessonSteps, type SpeakingLesson } from "@/content/speaking";
import { useProgress } from "@/lib/progress";
import { speakingLessonStatus } from "@/lib/speaking-advice";
import { AudioClip } from "./Audio";
import { MicCheck, PrivacyNote } from "./SpeakingBits";
import { SpeakingSession } from "./SpeakingSession";

export function SpeakingLessonView({ lesson, next }: { lesson: SpeakingLesson; next: SpeakingLesson }) {
  const { speaking } = useProgress();
  const status = speakingLessonStatus(lesson.slug, speaking);
  const [practising, setPractising] = useState(false);
  const model = modelAnswerSegment(lesson);

  if (practising) {
    return (
      <SpeakingSession
        owner={lesson.slug}
        kind="lesson"
        title={lesson.name}
        steps={lessonSteps(lesson)}
        parts={[lesson.part === 0 ? 1 : lesson.part]}
        voice={LESSON_EXAMINER}
        backHref={`/speaking/learn/${lesson.slug}`}
      />
    );
  }

  return (
    <article className="lesson">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/speaking">Speaking</Link></p>
      <h1>{lesson.name}</h1>
      <p className="what">{lesson.what}</p>
      <p className={`status ${status.practised ? "ok" : ""}`}>{status.label}</p>

      <h2>{lesson.part === 0 ? "The four criteria" : "Strategy"}</h2>
      <ol className="steps">{lesson.steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol>
      <p className="trap"><b>Common trap:</b> {lesson.trap}</p>

      <h2>Worked example</h2>
      <p><b>{lesson.example.question}</b></p>
      <div className="compare">
        <div className="weak">
          <p className="lbl">{lesson.example.weakBand}</p>
          <p className="extract tight">{lesson.example.weak}</p>
        </div>
        <div className="strong">
          <p className="lbl">{lesson.example.strongBand}</p>
          <p className="extract tight">{lesson.example.strong}</p>
        </div>
      </div>
      <AudioClip id={model.id} script={model.script} speakers={model.speakers} label="stronger answer" />
      <ul className="whylist">{lesson.example.notes.map((n) => <li key={n}>{n}</li>)}</ul>

      <h2>Useful language</h2>
      <div className="phrases">
        {lesson.phrases.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <ul>{g.items.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </div>

      <h2>Practise with feedback</h2>
      <p className="ins">{lesson.practice.instructions}</p>
      {lesson.practice.card ? (
        <p><b>{lesson.practice.card.topic}</b></p>
      ) : (
        <ol>{lesson.practice.questions.map((q) => <li key={q}>{q}</li>)}</ol>
      )}
      <MicCheck />
      <PrivacyNote />
      <div className="row start">
        <button type="button" className="btn primary" onClick={() => setPractising(true)}>Start practice</button>
      </div>

      <div className="next">
        <p><b>Tip:</b> {lesson.tip}</p>
        <Link className="btn" href={`/speaking/learn/${next.slug}`}>Next: {next.name}</Link>
        <Link className="btn primary" href="/speaking/test/speaking-1">Take a Speaking test</Link>
      </div>
    </article>
  );
}
