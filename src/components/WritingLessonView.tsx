"use client";

import Link from "next/link";
import type { WritingLesson } from "@/content/writing/types";
import { getPrompt } from "@/content/writing/prompts";
import { EMPTY_WRITING_LESSON, recordWritingDrill, restartWritingDrill, useWriting, writingLessonStatus } from "@/lib/writing-progress";
import { WritingVisual } from "./WritingVisual";
import { isSet, levelsFor, WRITING_BAND_SAMPLES } from "@/content/levels";
import { BandSamples, DrillSet, LevelSection, LevelSetPractice, LevelTipsBox, SetStatus } from "./LevelPractice";

export function WritingLessonView({ lesson, next }: { lesson: WritingLesson; next: WritingLesson }) {
  const progress = useWriting().lessons[lesson.slug] ?? EMPTY_WRITING_LESSON;
  const levels = levelsFor(lesson.slug);
  const bands = WRITING_BAND_SAMPLES[lesson.slug];
  const drillItems = lesson.drill.map((d) => ({ prompt: d.prompt, options: d.options, answers: [d.answer], hint: d.hint, why: d.why }));
  const status = writingLessonStatus(progress, lesson.drill.length);
  const practice = getPrompt(lesson.practice);

  return (
    <article className="lesson">
      <p className="crumb"><Link href="/ielts">IELTS</Link> · <Link href="/writing">Writing</Link> · {lesson.task === "both" ? "Task 1 and Task 2" : `Task ${lesson.task}`}</p>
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

      <h2>{bands ? "Model answers by band" : "Model answer"}</h2>
      <p className="ins">{lesson.model.prompt}</p>
      {lesson.model.visual && <WritingVisual visual={lesson.model.visual} />}
      {bands ? (
        <>
          <p className="ins">The same question answered at four bands. Start with the band you are aiming for, then read the one above it.</p>
          <BandSamples
            criteriaHref="/criteria#writing"
            samples={[...bands.samples, { band: 8, answer: lesson.model.answer, comments: lesson.model.notes, next: bands.band8Next }]}
          />
        </>
      ) : (
        <>
          <div className="extract essay">{lesson.model.answer}</div>
          <h3 className="sub3">Why it works</h3>
          <ul className="notes">{lesson.model.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </>
      )}

      <LevelSection slug={lesson.slug} skill="writing" foundation={{ progress, length: lesson.drill.length }}>
        {(level) => {
          const lv = levels?.[level];
          if (level === "foundation" || !lv || !isSet(lv)) {
            return (
              <>
                {lv && <LevelTipsBox tips={lv} level="foundation" />}
                <DrillSet
                  key={progress.round ?? 0}
                  id={`wdrill-${lesson.slug}`}
                  type="multiple_choice"
                  items={drillItems}
                  instructions={lesson.drillInstructions}
                  progress={progress}
                  record={(i, v, ok) => recordWritingDrill(lesson.slug, i, v, ok)}
                />
                <SetStatus progress={progress} length={lesson.drill.length} level="foundation" onRestart={() => restartWritingDrill(lesson.slug)} />
              </>
            );
          }
          return (
            <>
              <LevelTipsBox tips={lv} level={level} />
              <LevelSetPractice slug={lesson.slug} level={level} set={lv} type="multiple_choice" />
            </>
          );
        }}
      </LevelSection>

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
