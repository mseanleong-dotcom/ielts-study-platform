"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ReadingTest } from "@/content/types";
import { allGroups, allQuestions } from "@/content/tests";
import { lessonForType, TYPE_NAMES } from "@/content/lessons";
import { normalize, scoreTest, type Score } from "@/lib/scoring";
import { recordAttempt } from "@/lib/progress";
import { AnswerInput } from "./AnswerInput";
import { ImprovePlan } from "./ImprovePlan";
import { Diagram } from "@/content/diagrams";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export type Submitted = { score: Score; used: number; timeUp: boolean; answers: Record<number, string> };

export function TestPlayer({
  test,
  onSubmitted,
  renderResult,
}: {
  test: ReadingTest;
  /** Replaces the default save (a practice attempt). */
  onSubmitted?: (r: Submitted) => void;
  /** Replaces the default results screen. */
  renderResult?: (r: Submitted) => ReactNode;
}) {
  const limit = test.durationMin * 60;
  const questions = allQuestions(test);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [left, setLeft] = useState(limit);
  const [running, setRunning] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [result, setResult] = useState<{ score: Score; used: number; timeUp: boolean } | null>(null);
  const [tab, setTab] = useState<"passage" | "questions">("passage");
  const [partIndex, setPartIndex] = useState(0);
  const multi = test.parts.length > 1;
  const part = test.parts[partIndex];
  const partQs = part.groups.flatMap((g) => g.questions);
  const partOf = (n: number) => test.parts.findIndex((p) => p.groups.some((g) => g.questions.some((q) => q.number === n)));
  const showPart = (i: number) => {
    setPartIndex(i);
    requestAnimationFrame(() => document.querySelectorAll(".pane").forEach((el) => el.scrollTo({ top: 0 })));
  };
  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const submit = (timeUp: boolean, secondsLeft: number) => {
    const a = answersRef.current;
    const score = scoreTest(questions, a);
    const used = limit - secondsLeft;
    setRunning(false);
    setConfirming(false);
    setResult({ score, used, timeUp });
    if (onSubmitted) onSubmitted({ score, used, timeUp, answers: a });
    else void recordAttempt(test.id, score, used, questions, a);
  };
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          queueMicrotask(() => submitRef.current(true, 0));
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  function answer(n: number, v: string) {
    setAnswers((a) => ({ ...a, [n]: v }));
    if (!running && !result) setRunning(true);
  }

  function goTo(n: number) {
    setTab("questions");
    setPartIndex(partOf(n));
    requestAnimationFrame(() => {
      const row = document.getElementById(`row-${n}`);
      row?.scrollIntoView({ block: "center" });
      row?.querySelector<HTMLElement>("select,input")?.focus({ preventScroll: true });
    });
  }

  const answeredCount = questions.filter((q) => normalize(answers[q.number])).length;
  const flaggedCount = Object.values(flags).filter(Boolean).length;

  if (result) {
    if (renderResult) return renderResult({ ...result, answers });
    return <Result test={test} result={result} answers={answers} />;
  }

  return (
    <div className="player">
      <div className="pbar">
        <div>
          <h1>{test.title}</h1>
          <div className="sub">{test.subtitle}</div>
        </div>
        <div className="grow" />
        <div className={`clock ${left <= 300 ? "warn" : ""}`}>{fmt(left)}</div>
        <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
          {running ? "Pause" : left < limit ? "Resume" : "Start timer"}
        </button>
        <button type="button" className="btn primary" onClick={() => setConfirming(true)}>Submit</button>
      </div>

      {multi && (
        <div className="parts" role="tablist" aria-label="Passages">
          {test.parts.map((p, i) => {
            const qs = p.groups.flatMap((g) => g.questions);
            const done = qs.filter((q) => normalize(answers[q.number])).length;
            return (
              <button type="button" role="tab" key={p.passage.title} aria-selected={i === partIndex} onClick={() => showPart(i)}>
                <b>Passage {i + 1}</b>
                <span>Questions {qs[0].number} to {qs.at(-1)!.number} · {done} answered</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "passage"} onClick={() => setTab("passage")}>Passage</button>
        <button type="button" role="tab" aria-selected={tab === "questions"} onClick={() => setTab("questions")}>Questions</button>
      </div>

      <div className="panes" data-tab={tab}>
        <article className="pane passage">
          <p className="note">
            {multi
              ? `Reading Passage ${partIndex + 1}. You should spend about 20 minutes on Questions ${partQs[0].number} to ${partQs.at(-1)!.number}.`
              : `You should spend about ${test.durationMin} minutes on Questions 1 to ${questions.length}.`}
          </p>
          <h2>{part.passage.title}</h2>
          <p className="lede">{part.passage.lede}</p>
          {part.passage.paragraphs.map((p) => (
            <p className="para" key={p.label}><b>{p.label}</b><span>{p.text}</span></p>
          ))}
        </article>

        <section className="pane questions" aria-label="Questions">
          {part.groups.map((g) => (
            <div className="group" key={g.title}>
              <h3>{g.title}</h3>
              <p className="ins">{g.instructions}</p>
              {g.diagram && <Diagram id={g.diagram} />}
              {g.options && g.type === "matching_headings" && (
                <div className="optbox">
                  {g.options.map((o) => <div key={o.value}><b>{o.value}</b><span>{o.label}</span></div>)}
                </div>
              )}
              {g.questions.map((q) => (
                <div className="q" id={`row-${q.number}`} key={q.number}>
                  <span className="n">{q.number}</span>
                  <span className="t">
                    {q.prompt}
                    {q.type === "sentence_completion" && (q.tail ? ` ______ ${q.tail}` : " ______.")}
                  </span>
                  <button
                    type="button"
                    className="flag"
                    aria-pressed={!!flags[q.number]}
                    aria-label={`Flag question ${q.number} for review`}
                    onClick={() => setFlags((f) => ({ ...f, [q.number]: !f[q.number] }))}
                  >Flag</button>
                  <div className="ctl">
                    <AnswerInput
                      id={`q${q.number}`}
                      type={q.type}
                      options={q.options ?? g.options}
                      label={`Answer to question ${q.number}`}
                      value={answers[q.number] ?? ""}
                      onChange={(v) => answer(q.number, v)}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </section>
      </div>

      <nav className="strip" aria-label="Question navigator">
        {questions.map((q) => (
          <button
            type="button"
            key={q.number}
            className={`${normalize(answers[q.number]) ? "done" : ""} ${flags[q.number] ? "flg" : ""}`}
            onClick={() => goTo(q.number)}
            aria-label={`Question ${q.number}`}
          >{q.number}</button>
        ))}
        <span className="count">{answeredCount} of {questions.length} answered</span>
      </nav>

      {confirming && (
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-h" onClick={(e) => e.target === e.currentTarget && setConfirming(false)}>
          <div className="card">
            <h2 id="dlg-h">Submit your answers?</h2>
            <p>
              {questions.length - answeredCount ? `${questions.length - answeredCount} unanswered. ` : "All questions are answered. "}
              {flaggedCount ? `${flaggedCount} flagged for review. ` : ""}
              You cannot change answers after submitting.
            </p>
            <div className="row">
              <button type="button" className="btn" autoFocus onClick={() => setConfirming(false)}>Keep working</button>
              <button type="button" className="btn primary" onClick={() => submit(false, left)}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Result({
  test,
  result,
  answers,
  hideHero,
}: {
  test: ReadingTest;
  result: { score: Score; used: number; timeUp: boolean };
  answers: Record<number, string>;
  hideHero?: boolean;
}) {
  const { score, used, timeUp } = result;
  const weakLesson = score.weakest ? lessonForType(score.weakest.type) : undefined;
  const groupOf = (n: number) => allGroups(test).find((g) => g.questions.some((q) => q.number === n));
  return (
    <div className="result">
      {!hideHero && <div className="hero">
        <div className="band">
          <div className="big">{score.band.toFixed(1)}</div>
          <div className="cap">Estimated Reading band</div>
        </div>
        <div>
          <h1>
            {score.correct} of {score.total} correct
            {score.weakest ? `, and ${TYPE_NAMES[score.weakest.type]} is the one to work on` : ", a perfect passage"}
          </h1>
          <p>
            {timeUp ? "Time ran out. " : ""}You used {fmt(used)} of {fmt(test.durationMin * 60)}. {score.total === 40 ? `That is ${score.raw40} / 40.` : `Scaled to a full 40-question test that is about ${score.raw40} / 40.`} {test.parts.length === 1 ? " One passage is a rough guide only: a full test gives a steadier estimate." : ""}
          </p>
          <div className="types">
            {score.byType.map((t) => (
              <div className="type" key={t.type}>
                <span>{TYPE_NAMES[t.type]}</span>
                <span className="meter"><i className={t.ratio < 0.6 ? "low" : ""} style={{ width: `${Math.round(t.ratio * 100)}%` }} /></span>
                <span className="v">{t.correct} / {t.total}</span>
              </div>
            ))}
          </div>
          {weakLesson && (
            <>
              <p><b>Lesson tip:</b> {weakLesson.tip}</p>
              <Link className="btn primary" href={`/learn/${weakLesson.slug}`}>Go to the {weakLesson.name} lesson</Link>
            </>
          )}
        </div>
      </div>}
      <ImprovePlan groups={allGroups(test)} answers={answers} band={score.band} />
      <div className="review">
        <h2>Answer review</h2>
        {allQuestions(test).map((q) => {
          const ok = score.results[q.number];
          const yours = answers[q.number] ? answers[q.number] : "No answer";
          const opts = q.type === "multiple_choice" ? q.options : q.type === "matching_headings" ? groupOf(q.number)?.options : undefined;
          const show = (v: string) => {
            const o = opts?.find((x) => x.value === v);
            return o ? `${o.value}. ${o.label}` : v;
          };
          return (
            <div className="rv" key={q.number}>
              <span className="n">{q.number}</span>
              <div>
                <span className={`mark ${ok ? "ok" : "no"}`}>{ok ? "Correct" : "Incorrect"}</span> · {TYPE_NAMES[q.type]} · {test.parts.length > 1 ? `Passage ${test.parts.findIndex((p) => p.groups.some((g) => g.questions.includes(q))) + 1}, paragraph ${q.paragraph}` : `Paragraph ${q.paragraph}`}
                {q.type !== "matching_headings" && <><br />{q.prompt}{q.type === "sentence_completion" ? " ______" : ""}</>}
                <br />Your answer: <b>{show(yours)}</b>
                {!ok && <> · Correct: <b>{show(q.answers[0])}</b></>}
              </div>
              <span className="ex">{q.explanation}</span>
            </div>
          );
        })}
        <p className="note">
          Band estimate uses the common Academic Reading conversion table, which matches the published IELTS benchmarks (15 = band 5, 23 = 6, 30 = 7, 35 = 8). Real tests vary slightly by version.
        </p>
        <div className="row">
          <Link className="btn" href="/ielts">Back to learning path</Link>
        </div>
      </div>
    </div>
  );
}
