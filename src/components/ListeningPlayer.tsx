"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gapText, type ListeningTest } from "@/content/types";
import { listeningGroups, listeningQuestions } from "@/content/listening-tests";
import { lessonForType, TYPE_NAMES } from "@/content/lessons";
import { LISTENING_BANDS, normalize, scoreTest, type Score } from "@/lib/scoring";
import { recordAttempt } from "@/lib/progress";
import { useRecording } from "@/lib/recording";
import { testSegmentId } from "@/content/audio";
import { Diagram } from "@/content/diagrams";
import { AnswerInput } from "./AnswerInput";
import { ImprovePlan } from "./ImprovePlan";
import { AudioFailed, NoSpeech, SPEEDS, Transcript } from "./Audio";
import type { Submitted } from "./TestPlayer";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function ListeningPlayer({
  test,
  onSubmitted,
  renderResult,
}: {
  test: ListeningTest;
  /** Replaces the default save (a practice attempt). */
  onSubmitted?: (r: Submitted) => void;
  /** Replaces the default results screen. */
  renderResult?: (r: Submitted) => ReactNode;
}) {
  const questions = listeningQuestions(test);
  const segments = useMemo(() => test.parts.map((p, i) => ({ id: testSegmentId(test.id, i), speakers: p.speakers, script: p.script })), [test]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [confirming, setConfirming] = useState(false);
  const [checkLeft, setCheckLeft] = useState<number | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [result, setResult] = useState<Submitted | null>(null);
  const [view, setView] = useState({ part: 0, atSegment: 0 });
  const started = useRef<number | null>(null);
  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const player = useRecording(segments, () => setCheckLeft(test.checkSec));
  const playing = player.state === "playing" || player.state === "loading";
  // Follow the recording from part to part, unless the student picked another part during this one.
  const partIndex = playing && view.atSegment !== player.pos.segment ? player.pos.segment : view.part;
  const part = test.parts[partIndex];
  const multi = test.parts.length > 1;

  const submit = (timeUp: boolean) => {
    const a = answersRef.current;
    const score = scoreTest(questions, a, LISTENING_BANDS);
    const used = started.current ? Math.round((Date.now() - started.current) / 1000) : 0;
    player.pause();
    setConfirming(false);
    setCheckLeft(null);
    const r = { score, used, timeUp, answers: a };
    setResult(r);
    if (onSubmitted) onSubmitted(r);
    else void recordAttempt(test.id, score, used, questions, a, "listening");
  };
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });

  const checking = checkLeft !== null;
  useEffect(() => {
    if (!checking) return;
    const id = setInterval(() => {
      setCheckLeft((s) => {
        if (s === null) return s;
        if (s <= 1) {
          queueMicrotask(() => submitRef.current(true));
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [checking]);

  function start() {
    if (started.current === null) started.current = Date.now();
    void player.play();
  }

  function showPart(i: number) {
    setView({ part: i, atSegment: player.pos.segment });
    requestAnimationFrame(() => document.querySelector(".lpane")?.scrollTo({ top: 0 }));
  }

  function goTo(n: number) {
    const i = test.parts.findIndex((p) => p.groups.some((g) => g.questions.some((q) => q.number === n)));
    setView({ part: i, atSegment: player.pos.segment });
    requestAnimationFrame(() => {
      const row = document.getElementById(`row-${n}`);
      row?.scrollIntoView({ block: "center" });
      row?.querySelector<HTMLElement>("select,input")?.focus({ preventScroll: true });
    });
  }

  const answeredCount = questions.filter((q) => normalize(answers[q.number])).length;
  const flaggedCount = Object.values(flags).filter(Boolean).length;

  if (result) {
    if (renderResult) return renderResult(result);
    return <ListeningResult test={test} result={result} />;
  }

  let status: string;
  if (!player.supported) status = readOnly ? "Reading the transcript (not exam conditions)" : "Audio not available";
  else if (checking) status = `Recording finished. Check your answers: ${fmt(checkLeft ?? 0)} left`;
  else if (player.state === "idle") status = `The recording plays once and lasts about ${test.audioMin} minutes.`;
  else if (player.state === "loading") status = player.recorded ? "Loading the recording..." : "Loading voices...";
  else if (player.state === "paused") status = `Paused in ${multi ? `Part ${player.pos.segment + 1}` : "the recording"}`;
  else if (player.waiting > 0) status = `${multi ? `Part ${player.pos.segment + 1} · ` : ""}Reading time: ${player.waiting} s`;
  else status = multi ? `Playing Part ${player.pos.segment + 1} of ${test.parts.length}` : "Playing";

  return (
    <div className="player lplayer">
      <div className="pbar">
        <div>
          <h1>{test.title}</h1>
          <div className="sub">{test.subtitle}</div>
        </div>
        <div className="grow" />
        {checking && <div className={`clock ${(checkLeft ?? 0) <= 30 ? "warn" : ""}`}>{fmt(checkLeft ?? 0)}</div>}
        {!checking && player.supported && (player.state === "idle" ? (
          <button type="button" className="btn primary" onClick={start}>Start the recording</button>
        ) : playing ? (
          <button type="button" className="btn" onClick={player.pause}>Pause</button>
        ) : player.state === "paused" ? (
          <button type="button" className="btn primary" onClick={start}>Resume</button>
        ) : null)}
        <button type="button" className="btn primary" onClick={() => setConfirming(true)}>Submit</button>
      </div>

      <div className="audiobar" aria-live="polite">
        <span className="meter" aria-hidden="true"><i style={{ width: `${Math.round((player.state === "ended" ? 1 : player.progress) * 100)}%` }} /></span>
        <span className="st">{status}</span>
        {player.supported && (
          <label className="speed">
            Speed
            <select value={player.speed} onChange={(e) => player.setSpeed(Number(e.target.value))}>
              {SPEEDS.map((s) => <option key={s} value={s}>{s === 1 ? "Normal" : s < 1 ? "Slower" : "Faster"}</option>)}
            </select>
          </label>
        )}
      </div>
      {!player.supported && (
        <div className="lnotice">
          <NoSpeech />
          {!readOnly && (
            <button type="button" className="btn" onClick={() => {
              started.current ??= Date.now();
              setReadOnly(true);
            }}>Read the transcript instead</button>
          )}
        </div>
      )}
      {player.failed && <div className="lnotice"><AudioFailed /></div>}
      {player.state === "idle" && player.supported && (
        <p className="lnotice note">
          Use headphones if you can. As in the real test, you hear each part once, with time to read the questions
          before it starts. Answer as you listen. Pausing is allowed here, but the real test does not stop.
        </p>
      )}

      {multi && (
        <div className="parts" role="tablist" aria-label="Parts">
          {test.parts.map((p, i) => {
            const qs = p.groups.flatMap((g) => g.questions);
            const done = qs.filter((q) => normalize(answers[q.number])).length;
            return (
              <button type="button" role="tab" key={p.title} aria-selected={i === partIndex} onClick={() => showPart(i)}>
                <b>Part {i + 1}{playing && player.pos.segment === i ? " · now playing" : ""}</b>
                <span>Questions {qs[0].number} to {qs.at(-1)!.number} · {done} answered</span>
              </button>
            );
          })}
        </div>
      )}

      <section className="lpane questions" aria-label="Questions">
        <p className="note">{part.title}</p>
        {readOnly && (
          <details className="tdetails" open>
            <summary>Transcript</summary>
            <Transcript script={part.script} />
          </details>
        )}
        {part.groups.map((g) => (
          <div className="group" key={g.title}>
            <h3>{g.title}</h3>
            <p className="ins">{g.instructions}</p>
            {g.diagram && <Diagram id={g.diagram} />}
            {g.options && g.type === "l_matching" && (
              <div className="optbox">
                {g.options.map((o) => <div key={o.value}><b>{o.value}</b><span>{o.label}</span></div>)}
              </div>
            )}
            {g.questions.map((q) => (
              <div className="q" id={`row-${q.number}`} key={q.number}>
                <span className="n">{q.number}</span>
                <span className="t">{q.prompt}{gapText(q.type, q.tail)}</span>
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
                    onChange={(v) => setAnswers((a) => ({ ...a, [q.number]: v }))}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>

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
              {playing || player.state === "paused" ? "The recording has not finished. " : ""}
              {questions.length - answeredCount ? `${questions.length - answeredCount} unanswered. ` : "All questions are answered. "}
              {flaggedCount ? `${flaggedCount} flagged for review. ` : ""}
              You cannot change answers after submitting.
            </p>
            <div className="row">
              <button type="button" className="btn" autoFocus onClick={() => setConfirming(false)}>Keep working</button>
              <button type="button" className="btn primary" onClick={() => submit(false)}>Submit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ListeningResult({
  test,
  result,
  hideHero,
  hidePlan,
}: {
  test: ListeningTest;
  result: Submitted;
  hideHero?: boolean;
  hidePlan?: boolean;
}) {
  const { score, answers, timeUp } = result;
  const weakLesson = score.weakest ? lessonForType(score.weakest.type) : undefined;
  const groups = listeningGroups(test);
  const groupOf = (n: number) => groups.find((g) => g.questions.some((q) => q.number === n));
  return (
    <div className="result">
      {!hideHero && (
        <ListeningHero score={score} timeUp={timeUp} full={listeningQuestions(test).length === 40}>
          {weakLesson && (
            <>
              <p><b>Lesson tip:</b> {weakLesson.tip}</p>
              <Link className="btn primary" href={`/learn/${weakLesson.slug}`}>Go to the {weakLesson.name} lesson</Link>
            </>
          )}
        </ListeningHero>
      )}
      {!hidePlan && <ImprovePlan groups={groups} answers={answers} band={score.band} skill="listening" />}
      <div className="review">
        <h2>{hidePlan ? "Listening answer review" : "Answer review"}</h2>
        {listeningQuestions(test).map((q) => {
          const ok = score.results[q.number];
          const yours = answers[q.number] ? answers[q.number] : "No answer";
          const opts = q.options ?? groupOf(q.number)?.options;
          const show = (v: string) => {
            const o = opts?.find((x) => x.value === v);
            return o && o.label ? `${o.value}. ${o.label}` : v;
          };
          return (
            <div className="rv" key={q.number}>
              <span className="n">{q.number}</span>
              <div>
                <span className={`mark ${ok ? "ok" : "no"}`}>{ok ? "Correct" : "Incorrect"}</span> · {TYPE_NAMES[q.type]}{test.parts.length > 1 ? ` · Part ${q.paragraph}` : ""}
                <br />{q.prompt}{gapText(q.type, q.tail)}
                <br />Your answer: <b>{show(yours)}</b>
                {!ok && <> · Correct: <b>{show(q.answers[0])}</b></>}
                {q.evidence && <><br /><span className="heard">You heard: “{q.evidence}”</span></>}
              </div>
              <span className="ex">{q.explanation}</span>
            </div>
          );
        })}
        <h2>Transcripts</h2>
        {test.parts.map((p, i) => (
          <details className="tdetails" key={p.title}>
            <summary>{test.parts.length > 1 ? `Part ${i + 1}: ` : ""}{p.title.replace(/^Part \d+: /, "")}</summary>
            <Transcript script={p.script} evidence={p.groups.flatMap((g) => g.questions.map((q) => q.evidence ?? "")).filter(Boolean)} />
          </details>
        ))}
        <p className="note">
          Band estimate uses the common Academic Listening conversion table, which matches the published IELTS benchmarks (16 = band 5, 23 = 6, 30 = 7, 35 = 8). Real tests vary slightly by version.
        </p>
        <div className="row">
          <Link className="btn" href="/ielts">Back to learning path</Link>
        </div>
      </div>
    </div>
  );
}

export function ListeningHero({
  score,
  timeUp,
  full,
  caption = "Estimated Listening band",
  children,
}: {
  score: Score;
  timeUp?: boolean;
  full: boolean;
  caption?: string;
  children?: ReactNode;
}) {
  return (
    <div className="hero">
      <div className="band">
        <div className="big">{score.band.toFixed(1)}</div>
        <div className="cap">{caption}</div>
      </div>
      <div>
        <h1>
          {score.correct} of {score.total} correct
          {score.weakest ? `, and ${TYPE_NAMES[score.weakest.type]} is the one to work on` : ", every answer right"}
        </h1>
        <p>
          {timeUp ? "Checking time ran out, so your answers were submitted. " : ""}
          {full ? `That is ${score.raw40} / 40.` : `Scaled to a full 40-question test that is about ${score.raw40} / 40. One part is a rough guide only: a full test gives a steadier estimate.`}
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
        {children}
      </div>
    </div>
  );
}
