"use client";

import Link from "next/link";
import type { Lesson } from "@/content/types";
import { EMPTY_LESSON, lessonStatus, recordDrillCheck, restartDrill, syncLessonPractised, useProgress } from "@/lib/progress";
import { isSet, levelsFor } from "@/content/levels";
import { DrillSet, LevelSection, LevelSetPractice, LevelTipsBox, SetStatus } from "./LevelPractice";
import { Diagram } from "@/content/diagrams";
import { TYPED_TYPES } from "@/content/types";
import { AudioClip, Highlighted } from "./Audio";
import { lessonSegmentId } from "@/content/audio";

/** Types whose shared options are not listed above the drill (paragraph letters, map letters). */
const NO_BOX = ["matching_information", "l_map_labelling"];

export function LessonView({ lesson, next }: { lesson: Lesson; next: Lesson }) {
  const progress = useProgress().lessons[lesson.type] ?? EMPTY_LESSON;
  const levels = levelsFor(lesson.slug);
  const status = lessonStatus(progress, lesson.drill.length);
  const wordLimit = TYPED_TYPES.includes(lesson.type) ? (lesson.drillWordLimit ?? 2) : undefined;
  const listening = lesson.skill === "listening";
  const practiceHref = lesson.practiceHref ?? "/test/green-roofs";

  return (
    <article className="lesson">
      <p className="crumb"><Link href="/ielts">IELTS</Link> · <Link href={listening ? "/listening" : "/reading"}>{listening ? "Listening" : "Reading"}</Link></p>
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

      <LevelSection slug={lesson.slug} skill={listening ? "listening" : "reading"} foundation={{ progress, length: lesson.drill.length }}>
        {(level) => {
          const lv = levels?.[level];
          if (level === "foundation" || !lv || !isSet(lv)) {
            return (
              <>
                {lv && <LevelTipsBox tips={lv} level="foundation" />}
                <DrillSet
                  key={progress.round ?? 0}
                  id={`drill-${lesson.slug}`}
                  type={lesson.type}
                  items={lesson.drill}
                  instructions={lesson.drillInstructions}
                  extract={lesson.drillExtract}
                  options={lesson.drillOptions}
                  showOptions={!NO_BOX.includes(lesson.type)}
                  diagram={lesson.drillDiagram}
                  audio={lesson.drillScript ? { id: lessonSegmentId(lesson.slug, "drill"), script: lesson.drillScript, speakers: lesson.drillSpeakers ?? {} } : undefined}
                  wordLimit={wordLimit}
                  progress={progress}
                  record={(i, v, ok) => recordDrillCheck(lesson.type, i, v, ok)}
                  onComplete={(p) => void syncLessonPractised(lesson.type, Object.values(p.first).filter(Boolean).length / lesson.drill.length)}
                />
                <SetStatus progress={progress} length={lesson.drill.length} level="foundation" onRestart={() => restartDrill(lesson.type)} />
              </>
            );
          }
          return (
            <>
              <LevelTipsBox tips={lv} level={level} />
              <LevelSetPractice slug={lesson.slug} level={level} set={lv} type={lesson.type} />
            </>
          );
        }}
      </LevelSection>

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
