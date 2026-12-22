"use client";

import Link from "next/link";
import { Fragment, useState, type ReactNode } from "react";
import { JAE_SECTIONS, JAE_UNITS, jaeKey, type JaeExercise, type JaeOpenQuestion, type JaePassage, type JaeSection, type JaeUnit } from "@/content/jae";
import { EMPTY_LESSON, recordLevelCheck, useProgress, type ProgressState } from "@/lib/progress";
import { jaePaperProgress, jaeUnitProgress } from "@/lib/jae";
import { JAE_PAPERS, type JaeMock } from "@/content/jae-paper";
import { nextUnit, paperSteps, sectionUnits, stepHref, unitSteps, type JaeStep } from "@/lib/jae-steps";
import { DrillSet } from "./LevelPractice";
import { JaeGrammarLinks } from "./Grammar";

function unitLabel(progress: ProgressState, unit: JaeUnit) {
  const p = jaeUnitProgress(progress, unit);
  if (p.done >= p.total) return { label: `Practised · ${p.first} of ${p.total} right first time`, ok: true };
  return { label: p.done ? `In progress · ${p.done} of ${p.total}` : `${p.total} questions · not started`, ok: false };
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


/** Whether every exercise of a step is fully answered. */
function stepDone(progress: ProgressState, base: string, exercises: JaeExercise[]) {
  return exercises.length > 0 && exercises.every((ex) => Object.keys(progress.levels?.[jaeKey(base, ex.id)]?.ok ?? {}).length >= ex.items.length);
}

const SECTION_BLURB: Record<JaeSection, string> = {
  language: "Grammar and vocabulary in context: gap fills, a cloze or error spotting, and joining sentences.",
  reading: "Signs and notices, a short passage and a long passage with a summary and open questions.",
  writing: "One essay of at least 200 words, chosen from three topics.",
};

/** The JAE home: one card for each place to go next. */
export function JaeHomeTiles() {
  const progress = useProgress();
  const sectionCount = (section: JaeSection) => {
    const units = sectionUnits(section);
    const done = units.filter((u) => unitLabel(progress, u).ok).length;
    return { done, total: units.length };
  };
  const papersDone = JAE_PAPERS.filter((paper) => {
    const p = jaePaperProgress(progress, paper);
    return p.done >= p.total;
  }).length;
  const tiles: { href: string; step: string; name: string; blurb: string; status: string; ok?: boolean }[] = [
    { href: "/jae/start", step: "1", name: "Start here", blurb: "What is in the paper, how it is marked, and how to plan your 2 hours.", status: "5 minutes to read" },
    ...(["language", "reading", "writing"] as JaeSection[]).map((sec, i) => {
      const c = sectionCount(sec);
      return {
        href: `/jae/section/${sec}`,
        step: String(i + 2),
        name: JAE_SECTIONS[sec].name,
        blurb: SECTION_BLURB[sec],
        status: `${c.total} ${c.total === 1 ? "part" : "parts"} · ${c.done} done`,
        ok: c.done === c.total,
      };
    }),
    { href: "/jae/practice", step: "5", name: "Practice papers", blurb: "Full papers in the real layout, section by section, with a review at the end.", status: `${JAE_PAPERS.length} ${JAE_PAPERS.length === 1 ? "paper" : "papers"} · ${papersDone} done`, ok: papersDone === JAE_PAPERS.length },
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

/** The parts of one section of the paper, as cards with a level tag and progress. */
export function JaeSectionUnits({ section }: { section: JaeSection }) {
  const progress = useProgress();
  return (
    <ol className="path">
      {sectionUnits(section).map((u, i) => {
        const s = unitLabel(progress, u);
        return (
          <li key={u.slug}>
            <Link href={`/jae/${u.slug}`} className="pathcard">
              <span className="step">{s.ok ? "✓" : i + 1}</span>
              <span>
                <span className="nm">{u.name}<span className="lvl-chip">{u.level}</span></span>
                <span className="jsum">{u.summary}</span>
                <span className={`st ${s.ok ? "ok" : ""}`}>{unitSteps(u).length} steps · {s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Numbered steps across the top of a unit or paper, linking to each. */
export function StepBar({ items }: { items: { id: string; name: string; href: string; done: boolean; current: boolean }[] }) {
  return (
    <nav className="jsteps" aria-label="Steps">
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <Link href={it.href} aria-current={it.current ? "step" : undefined} className={`${it.current ? "on" : ""} ${it.done ? "done" : ""}`}>
              <span className="num">{it.done ? "✓" : i + 1}</span>
              <span className="lbl">{it.name}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function LearnStep({ unit }: { unit: JaeUnit }) {
  return (
    <>
      <p className="what">{unit.what}</p>
      <p className="note">In the exam: {unit.inExam} · Level {unit.level}</p>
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
    </>
  );
}

function ModelStep({ unit }: { unit: JaeUnit }) {
  return (
    <>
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
    </>
  );
}

function OpenQuestions({ open, heading = "Open questions" }: { open: JaeOpenQuestion[]; heading?: string }) {
  if (!open.length) return null;
  return (
    <section>
      <h2>{heading}</h2>
      <p className="ins">In the exam you answer these in your own words. They are not checked here: write your answer, then compare it with the model and the checklist.</p>
      {open.map((q, i) => <OpenQuestion key={q.prompt} q={q} n={i + 1} />)}
    </section>
  );
}

function WriteStep({ unit }: { unit: JaeUnit }) {
  return (
    <section>
      <h2>Write your essay</h2>
      <p className="ins">Choose one of these practice topics and write your essay in 40 minutes, on paper or in the box below. Then check it against the list.</p>
      {unit.topics && <ul className="tips">{unit.topics.map((t) => <li key={t.topic}><b>{t.type}:</b> {t.topic}</li>)}</ul>}
      <EssayBox />
      <h3 className="sub3">Check your essay</h3>
      <ul className="tips">{unit.checklist?.map((c) => <li key={c}>{c}</li>)}</ul>
    </section>
  );
}

/** A plain box to draft an essay in, with a word count. Nothing is saved or marked. */
function EssayBox() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="jopen">
      <textarea aria-label="Your essay" rows={12} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write your essay here. It is not saved or marked." />
      <p className={`note ${words >= 200 ? "okc" : ""}`}>{words} words{words < 200 ? ` · ${200 - words} more to reach 200` : " · over the minimum"}</p>
    </div>
  );
}

/** One step of a JAE unit, with the step bar above and the next step below. */
export function JaeUnitStepView({ unit, stepId }: { unit: JaeUnit; stepId: string }) {
  const progress = useProgress();
  const steps = unitSteps(unit);
  const i = Math.max(0, steps.findIndex((s) => s.id === stepId));
  const step: JaeStep = steps[i];
  const next = steps[i + 1];
  const prev = steps[i - 1];
  const after = nextUnit(unit);
  const s = unitLabel(progress, unit);
  return (
    <article className="lesson jae">
      <p className="crumb">
        <Link href="/jae">JAE English</Link> · <Link href={`/jae/section/${unit.section}`}>{JAE_SECTIONS[unit.section].name}</Link>
      </p>
      <h1>{unit.name}</h1>
      <p className={`status ${s.ok ? "ok" : ""}`}>{s.label}</p>
      <StepBar
        items={steps.map((st) => ({
          id: st.id,
          name: st.name,
          href: stepHref(unit, st),
          done: st.kind === "practice" && stepDone(progress, unit.slug, st.exercises),
          current: st.id === step.id,
        }))}
      />

      {step.kind === "learn" && <LearnStep unit={unit} />}
      {step.kind === "model" && <ModelStep unit={unit} />}
      {step.kind === "practice" && (
        <>
          {step.exercises.map((ex) => <ExerciseBlock key={ex.id} base={unit.slug} ex={ex} />)}
          <OpenQuestions open={step.open} />
        </>
      )}
      {step.kind === "write" && <WriteStep unit={unit} />}

      <div className="next">
        {next ? (
          <p><b>Next: {next.name}.</b> {next.kind === "practice" ? "Answer each question, then check it." : next.kind === "write" ? "Put it all together in your own essay." : ""}</p>
        ) : (
          <p><b>Tip:</b> {unit.tip}{unit.bridge && <> Also preparing for IELTS? See <Link href={unit.bridge.href}>{unit.bridge.label}</Link>.</>}</p>
        )}
        {prev && <Link className="btn" href={stepHref(unit, prev)}>Back: {prev.name}</Link>}
        {next ? (
          <Link className="btn primary" href={stepHref(unit, next)}>Next: {next.name}</Link>
        ) : after ? (
          <Link className="btn primary" href={`/jae/${after.slug}`}>Next part: {after.name}</Link>
        ) : (
          <Link className="btn primary" href="/jae/practice">Try a practice paper</Link>
        )}
      </div>
    </article>
  );
}

/** The practice papers, with how many questions have been answered. */
/** Which Part B a paper uses: the real exam alternates between a cloze passage and spotting errors. */
const partBName = (paper: JaeMock) =>
  paper.sections.flatMap((s) => s.parts).find((p) => p.id === "s1b")?.unit === "cloze" ? "Part B: cloze" : "Part B: spotting errors";

export function JaePaperList() {
  const progress = useProgress();
  return (
    <ol className="path">
      {JAE_PAPERS.map((paper, i) => {
        const p = jaePaperProgress(progress, paper);
        return (
          <li key={paper.slug}>
            <Link href={`/jae/practice/${paper.slug}`} className="pathcard">
              <span className="step">{p.done >= p.total ? "✓" : i + 1}</span>
              <span>
                <span className="nm">{paper.title}<span className="lvl-chip">{partBName(paper)}</span></span>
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

const paperStepHref = (paper: JaeMock, id?: string) => (id ? `/jae/practice/${paper.slug}/${id}` : `/jae/practice/${paper.slug}`);

/** A practice paper, one screen per section and a review at the end. stepId undefined is the start screen. */
export function JaePaperView({ paper, stepId }: { paper: JaeMock; stepId?: string }) {
  const progress = useProgress();
  const steps = paperSteps(paper);
  const i = steps.findIndex((s) => s.id === stepId);
  const step = i >= 0 ? steps[i] : undefined;
  const next = steps[i + 1];
  const prev = i > 0 ? steps[i - 1] : undefined;
  const p = jaePaperProgress(progress, paper);
  return (
    <article className="lesson jae">
      <p className="crumb"><Link href="/jae">JAE English</Link> · <Link href="/jae/practice">Practice papers</Link></p>
      <h1>JAE English: {paper.title}</h1>
      <p className={`status ${p.done >= p.total ? "ok" : ""}`}>{p.done ? `${p.done} of ${p.total} questions answered · ${p.first} right first time` : `${p.total} questions · not started`}</p>
      <StepBar
        items={steps.map((st) => ({
          id: st.id,
          name: st.name,
          href: paperStepHref(paper, st.id),
          done: st.parts.length > 0 && stepDone(progress, paper.slug, st.parts.map((pt) => pt.exercise)),
          current: st.id === stepId,
        }))}
      />

      {!step && (
        <section>
          <p className="what">{paper.intro}</p>
          <ul className="tips">
            <li>Section 1: Language Use (40 marks): vocabulary and grammar, spotting errors, joining sentences.</li>
            <li>Section 2: Reading (30 marks): everyday English, a short passage and a long passage.</li>
            <li>Section 3: Writing (30 marks): one essay from three topics.</li>
            <li>At the end, the review shows which parts to go back to.</li>
          </ul>
        </section>
      )}

      {step?.section && step.section !== "writing" && (
        <>
          <h2 className="jsec">{JAE_SECTIONS[step.section].name} ({JAE_SECTIONS[step.section].marks} marks)</h2>
          {step.parts.map((part) => (
            <Fragment key={part.id}>
              <ExerciseBlock base={paper.slug} ex={part.exercise} heading={<p className="note">{part.marks}</p>} />
              {part.open && <OpenQuestions open={part.open} heading="Part C · Part 3: Open-ended questions" />}
            </Fragment>
          ))}
        </>
      )}

      {step?.section === "writing" && (
        <section>
          <h2 className="jsec">{JAE_SECTIONS.writing.name} ({JAE_SECTIONS.writing.marks} marks)</h2>
          <p className="ins">Choose ONE topic and write an essay of at least 200 words, in essay format (not a letter). Allow about 40 minutes. Essays are not marked here: check yours with the list in the <Link href="/jae/essay-writing/write">essay writing unit</Link>.</p>
          <ol className="tips">{paper.topics.map((t) => <li key={t}>{t}</li>)}</ol>
          <EssayBox />
        </section>
      )}

      {step?.id === "review" && <PaperReview paper={paper} />}

      <div className="next">
        <p>{!step ? <><b>Ready?</b> Allow 2 hours for exam conditions, or do one section at a time.</> : next ? <><b>Next: {next.name}.</b></> : <><b>Finished.</b> Revise the parts marked in the review, then try the paper again later.</>}</p>
        {step && <Link className="btn" href={paperStepHref(paper, prev?.id)}>{prev ? `Back: ${prev.name}` : "Back to the start"}</Link>}
        {!step ? (
          <Link className="btn primary" href={paperStepHref(paper, steps[0].id)}>Start Section 1</Link>
        ) : next ? (
          <Link className="btn primary" href={paperStepHref(paper, next.id)}>{next.id === "review" ? "See your review" : `Next: ${next.name}`}</Link>
        ) : (
          <Link className="btn primary" href="/jae">JAE home</Link>
        )}
      </div>
    </article>
  );
}

/** Part by part: answered, right first time, and where to revise. No total score. */
function PaperReview({ paper }: { paper: JaeMock }) {
  const progress = useProgress();
  const parts = paper.sections.flatMap((s, si) => s.parts.map((part) => ({ ...part, sectionNo: si + 1 })));
  return (
    <section>
      <h2>Review</h2>
      <p className="ins">For each part: how many questions you answered and how many were right first time. Where fewer than three quarters were right first time, go back to the unit for that part.</p>
      <div className="tablewrap">
        <table className="results">
          <thead><tr><th>Part</th><th className="num">Answered</th><th className="num">Right first time</th><th>Next step</th></tr></thead>
          <tbody>
            {parts.map((part) => {
              const lp = progress.levels?.[jaeKey(paper.slug, part.exercise.id)];
              const n = part.exercise.items.length;
              const done = Math.min(Object.keys(lp?.ok ?? {}).length, n);
              const first = Object.values(lp?.first ?? {}).filter(Boolean).length;
              const unit = JAE_UNITS.find((u) => u.slug === part.unit);
              const weak = done === n && first / n < 0.75;
              return (
                <tr key={part.id}>
                  <td>Section {part.sectionNo} · {part.label}</td>
                  <td className="num">{done} of {n}</td>
                  <td className="num">{done ? first : "–"}</td>
                  <td>
                    {done < n ? (
                      <Link href={paperStepHref(paper, part.id.startsWith("s1") ? "section-1" : "section-2")}>Finish this part</Link>
                    ) : weak && unit ? (
                      <Link href={`/jae/${unit.slug}`}>Revise: {unit.name}</Link>
                    ) : (
                      <span className="okc">Good</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="note">Open questions and the essay are not checked. Compare them with the models and the <Link href="/jae/essay-writing/write">essay checklist</Link>.</p>
    </section>
  );
}
