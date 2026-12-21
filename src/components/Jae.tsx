"use client";

import Link from "next/link";
import { Fragment, useState, type ReactNode } from "react";
import { JAE_SECTIONS, JAE_UNITS, jaeKey, type JaeExercise, type JaeOpenQuestion, type JaePassage, type JaeUnit } from "@/content/jae";
import { EMPTY_LESSON, recordLevelCheck, useProgress, type ProgressState } from "@/lib/progress";
import { jaePaperProgress, jaeUnitProgress } from "@/lib/jae";
import { JAE_PAPERS, type JaeMock } from "@/content/jae-paper";
import { DrillSet } from "./LevelPractice";
import { JaeGrammarLinks } from "./Grammar";

function unitLabel(progress: ProgressState, unit: JaeUnit) {
  const p = jaeUnitProgress(progress, unit);
  if (p.done >= p.total) return { label: `Practised · ${p.first} of ${p.total} right first time`, ok: true };
  return { label: p.done ? `In progress · ${p.done} of ${p.total}` : `${p.total} questions · not started`, ok: false };
}

/** The JAE learning path: every unit in paper order, with its practice status. */
export function JaeUnitList() {
  const progress = useProgress();
  return (
    <ol className="path">
      {JAE_UNITS.map((u, i) => {
        const s = unitLabel(progress, u);
        return (
          <li key={u.slug}>
            <Link href={`/jae/${u.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{u.name}<span className="lvl-chip">{JAE_SECTIONS[u.section].name.split(":")[0]}</span></span>
                <span className={`st ${s.ok ? "ok" : ""}`}>{s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** A passage with "[3]" gaps and "[[3|text]]" underlined parts. */
export function JaePassageView({ passage }: { passage: JaePassage }) {
  const parts: ReactNode[] = [];
  const re = /\[\[(\d+)\|([^\]]+)\]\]|\[(\d+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(passage.text))) {
    parts.push(passage.text.slice(last, m.index));
    if (m[1]) parts.push(<Fragment key={m.index}><u className="jerr">{m[2]}</u><sup>{m[1]}</sup></Fragment>);
    else parts.push(<b key={m.index} className="jgap">({m[3]}) ______</b>);
    last = m.index + m[0].length;
  }
  parts.push(passage.text.slice(last));
  return (
    <div className="extract">
      {passage.title && <b className="jtitle">{passage.title}</b>}
      {parts}
    </div>
  );
}

function ExerciseBlock({ base, ex, heading }: { base: string; ex: JaeExercise; heading?: ReactNode }) {
  const key = jaeKey(base, ex.id);
  const progress = useProgress().levels?.[key] ?? EMPTY_LESSON;
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;
  return (
    <section className="levels">
      <h2>{ex.title}</h2>
      {heading}
      {ex.passage && <JaePassageView passage={ex.passage} />}
      <DrillSet
        key={key}
        id={key}
        type={ex.type}
        items={ex.items}
        instructions={`${ex.instructions} Check each answer. Use the hint if you are stuck.`}
        wordLimit={ex.wordLimit}
        progress={progress}
        record={(i, v, ok) => recordLevelCheck(key, i, v, ok)}
      />
      <p className={`status ${done === ex.items.length ? "ok" : ""}`}>
        {!done ? `${ex.items.length} questions · not started` : done < ex.items.length ? `${done} of ${ex.items.length} done` : `Done · ${first} of ${ex.items.length} right first time.`}
      </p>
    </section>
  );
}

function OpenQuestion({ q, n }: { q: JaeOpenQuestion; n: number }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  return (
    <div className="jopen">
      <p><b>{n}.</b> {q.prompt}</p>
      <textarea aria-label={`Your answer to open question ${n}`} rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write your answer here, then compare it with the model." />
      <button type="button" className="btn sm" onClick={() => setShown((s) => !s)}>{shown ? "Hide the model answer" : "Show a model answer"}</button>
      {shown && (
        <div className="lvl-tips">
          <p className="lvl-focus"><b>Model answer:</b> {q.model}</p>
          <ul>{q.check.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

/** One JAE unit: what the part tests, how to answer, the language it tests, a worked example and practice. */
export function JaeUnitView({ unit, next }: { unit: JaeUnit; next?: JaeUnit }) {
  const progress = useProgress();
  const s = unitLabel(progress, unit);
  return (
    <article className="lesson jae">
      <p className="crumb"><Link href="/jae">JAE English</Link> · {JAE_SECTIONS[unit.section].name}</p>
      <h1>{unit.name}</h1>
      <p className="what">{unit.what}</p>
      <p className="note">In the exam: {unit.inExam}</p>
      <p className={`status ${s.ok ? "ok" : ""}`}>{s.label}</p>

      <section>
        <h2>How to answer</h2>
        <ol className="steps">{unit.steps.map((x) => <li key={x}><span>{x}</span></li>)}</ol>
        <p className="trap"><b>Common trap:</b> {unit.trap}</p>
      </section>

      <section>
        <h2>Language this part tests</h2>
        <div className="crit4 two">
          {unit.language.map((l) => <div key={l.point}><b>{l.point}</b><span>{l.example}</span></div>)}
        </div>
        <JaeGrammarLinks unit={unit.slug} />
      </section>

      <section>
        <h2>Worked example</h2>
        <div className="extract">{unit.example.text}</div>
        <p className="jq">{unit.example.question}</p>
        <details className="jans">
          <summary>Show the answer</summary>
          <p><b>Answer: {unit.example.answer}.</b> {unit.example.why}</p>
        </details>
      </section>

      {unit.model && (
        <section>
          <h2>{unit.model.title}</h2>
          <div className="extract essay">{unit.model.essay}</div>
          <h3 className="sub3">Why it works</h3>
          <ul className="tips">{unit.model.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </section>
      )}

      {unit.levels && (
        <section>
          <h2>What each level of essay looks like</h2>
          <p className="ins">JAE essays are placed at a level from A1 to C1. This is a summary in our own words, to show what moves an essay up. There is no essay marking on this site.</p>
          <div className="crit4">
            {unit.levels.map((l) => <div key={l.level}><b>{l.level} · {l.marks} marks</b><span>{l.looks}</span></div>)}
          </div>
        </section>
      )}

      {unit.exercises.map((ex) => <ExerciseBlock key={ex.id} base={unit.slug} ex={ex} />)}

      {unit.open && (
        <section>
          <h2>Open questions</h2>
          <p className="ins">In the exam you answer these in your own words. They are not checked here: write your answer, then compare it with the model and the checklist.</p>
          {unit.open.map((q, i) => <OpenQuestion key={q.prompt} q={q} n={i + 1} />)}
        </section>
      )}

      {unit.checklist && (
        <section>
          <h2>Check your own essay</h2>
          <p className="ins">Choose one of these practice topics, write your essay in 40 minutes, then check it against the list below.</p>
          {unit.topics && <ul className="tips">{unit.topics.map((t) => <li key={t.topic}><b>{t.type}:</b> {t.topic}</li>)}</ul>}
          <h3 className="sub3">Checklist</h3>
          <ul className="tips">{unit.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
      )}

      <div className="next">
        <p><b>Tip:</b> {unit.tip}{unit.bridge && <> Also preparing for IELTS? See <Link href={unit.bridge.href}>{unit.bridge.label}</Link>.</>}</p>
        <Link className="btn" href="/jae">All JAE units</Link>
        {next && <Link className="btn primary" href={`/jae/${next.slug}`}>Next: {next.name}</Link>}
      </div>
    </article>
  );
}

/** The practice papers, with how many questions have been answered. */
export function JaePaperList() {
  const progress = useProgress();
  return (
    <ol className="path">
      {JAE_PAPERS.map((paper, i) => {
        const p = jaePaperProgress(progress, paper);
        return (
          <li key={paper.slug}>
            <Link href={`/jae/practice/${paper.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{paper.title}<span className="lvl-chip">Full paper</span></span>
                <span className={`st ${p.done >= p.total ? "ok" : ""}`}>
                  {p.done >= p.total ? `Done · ${p.first} of ${p.total} right first time` : p.done ? `In progress · ${p.done} of ${p.total} questions` : `${p.total} questions and an essay · not started`}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** A full practice paper in the real layout: every part checked, open questions and essay compared with models. */
export function JaePaperView({ paper }: { paper: JaeMock }) {
  const p = jaePaperProgress(useProgress(), paper);
  return (
    <article className="lesson jae">
      <p className="crumb"><Link href="/jae">JAE English</Link> · Practice papers</p>
      <h1>JAE English: {paper.title}</h1>
      <p className="what">{paper.intro}</p>
      <p className={`status ${p.done >= p.total ? "ok" : ""}`}>{p.done ? `${p.done} of ${p.total} questions answered · ${p.first} right first time` : `${p.total} questions · not started`}</p>

      {paper.sections.map((s) => (
        <Fragment key={s.section}>
          <h2 className="jsec">{JAE_SECTIONS[s.section].name} ({JAE_SECTIONS[s.section].marks} marks)</h2>
          {s.parts.map((part) => (
            <Fragment key={part.id}>
              <ExerciseBlock base={paper.slug} ex={part.exercise} heading={<p className="note">{part.marks}</p>} />
              {part.open && (
                <section>
                  <h2>Part C · Part 3: Open-ended questions</h2>
                  <p className="ins">Answer in complete sentences, in your own words. These are not checked: compare your answer with the model and the checklist.</p>
                  {part.open.map((q, i) => <OpenQuestion key={q.prompt} q={q} n={i + 1} />)}
                </section>
              )}
            </Fragment>
          ))}
        </Fragment>
      ))}

      <h2 className="jsec">{JAE_SECTIONS.writing.name} ({JAE_SECTIONS.writing.marks} marks)</h2>
      <section>
        <p className="ins">Choose ONE topic and write an essay of at least 200 words, in essay format (not a letter). Allow about 40 minutes. Essays are not marked here: check yours with the list in the <Link href="/jae/essay-writing">essay writing unit</Link>.</p>
        <ol className="tips">{paper.topics.map((t) => <li key={t}>{t}</li>)}</ol>
      </section>

      <div className="next">
        <p><b>Finished?</b> Go back to the unit for any part where you got fewer than three quarters right first time.</p>
        <Link className="btn" href="/jae">All JAE units</Link>
      </div>
    </article>
  );
}
