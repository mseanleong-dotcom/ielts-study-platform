"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CRITERIA, CRITERION_NAMES, SPEAKING_TESTS, type SpeakingPart } from "@/content/speaking";
import { weeksUntil } from "@/lib/advice";
import { gapToTarget } from "@/lib/placement";
import { recordSpeakingAttempt, useProgress } from "@/lib/progress";
import { LESSON_FOR, speakingPlan, timingNotes, weakOrder } from "@/lib/speaking-advice";
import { MIN_WORDS, totalWords, wordsIn, wordsPerMinute, type SpeakingFeedback, type SpokenAnswer } from "@/lib/speaking-feedback";

type Answered = SpokenAnswer & { audioUrl?: string };

type Status =
  | { kind: "marking" }
  | { kind: "done"; feedback: SpeakingFeedback }
  | { kind: "unavailable"; message: string; code?: string };

async function requestFeedback(kind: "test" | "lesson", id: string, answers: SpokenAnswer[]): Promise<Status> {
  try {
    const res = await fetch("/api/feedback/speaking", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind, id, answers }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { kind: "done", feedback: data as SpeakingFeedback };
    return { kind: "unavailable", message: data.error ?? "Marking failed. Try again.", code: data.code };
  } catch {
    return { kind: "unavailable", message: "Could not reach the marking service. Check your connection and try again.", code: "network" };
  }
}

const SELF_CHECK = [
  "Did each Part 1 answer have a reason and a detail, not just one sentence?",
  "Did your Part 2 talk last close to two minutes?",
  "Did your Part 3 answers talk about people in general, with an example and the other side?",
  "Did you use linking words (because, although, on the other hand) without repeating the same ones?",
  "Listen back: are the important words stressed, and are pauses between ideas rather than in the middle of them?",
];

/** Marks the answers once, saves the attempt, and shows the feedback. */
export function SpeakingResults({
  kind,
  owner,
  parts,
  answers,
  title,
}: {
  kind: "test" | "lesson";
  owner: string;
  parts: SpeakingPart[];
  answers: Answered[];
  title: string;
}) {
  const clean: SpokenAnswer[] = answers.map(({ part, question, transcript, seconds, longPauses, spoken }) => ({ part, question, transcript, seconds, longPauses, spoken }));
  const enough = totalWords(clean) >= MIN_WORDS;
  const [status, setStatus] = useState<Status>(enough ? { kind: "marking" } : { kind: "unavailable", message: `There is not enough speech to rate (fewer than ${MIN_WORDS} words in total). Try again and answer in full sentences.`, code: "too_short" });
  const [attempt, setAttempt] = useState(0);
  const saved = useRef(false);

  useEffect(() => {
    if (!enough) return;
    let live = true;
    void requestFeedback(kind, owner, clean).then((s) => {
      if (!live) return;
      setStatus(s);
      if (!saved.current && (s.kind === "done" || (s.kind === "unavailable" && s.code === "not_configured"))) {
        saved.current = true;
        void recordSpeakingAttempt({ kind, id: owner, parts, submittedAt: new Date().toISOString(), answers: clean, feedback: s.kind === "done" ? s.feedback : undefined });
      }
    });
    return () => {
      live = false;
    };
    // Mark once per try.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  return (
    <div className="speakres">
      {status.kind === "marking" && (
        <section className="hero">
          <div className="band"><div className="big pulse">…</div><div className="cap">Marking</div></div>
          <div>
            <h1>Marking your answers</h1>
            <p>The examiner AI is reading your {answers.length} answer{answers.length === 1 ? "" : "s"}. This takes up to a minute for a full test.</p>
          </div>
        </section>
      )}
      {status.kind === "unavailable" && (
        <section className="hero">
          <div>
            <h1>{title}: your answers</h1>
            <p className="fb no" role="alert">{status.code === "not_configured" ? "AI marking is not switched on for this site yet, so there is no band estimate. Your answers, timings and a self-check are below." : status.message}</p>
            {status.code !== "not_configured" && status.code !== "too_short" && (
              <button type="button" className="btn primary" onClick={() => { setStatus({ kind: "marking" }); setAttempt((n) => n + 1); }}>Try marking again</button>
            )}
          </div>
        </section>
      )}
      {status.kind === "done" && <FeedbackSummary feedback={status.feedback} title={title} answers={clean} />}

      {status.kind === "unavailable" && status.code === "not_configured" && (
        <section className="review">
          <h2>Check your own answers</h2>
          <ol className="tips">{SELF_CHECK.map((t) => <li key={t}>{t}</li>)}</ol>
        </section>
      )}

      <AnswerReview answers={answers} feedback={status.kind === "done" ? status.feedback : undefined} />
    </div>
  );
}

function FeedbackSummary({ feedback, title, answers }: { feedback: SpeakingFeedback; title: string; answers: SpokenAnswer[] }) {
  const { goal } = useProgress();
  const order = weakOrder(feedback);
  const gap = gapToTarget(feedback.overall, goal?.targetBand);
  const notes = timingNotes(answers);
  const weeks = weeksUntil(goal?.examDate, new Date());
  const plan = speakingPlan(order, weeks, `/speaking/test/${SPEAKING_TESTS[0].id}`);
  return (
    <>
      <section className="hero">
        <div className="band">
          <div className="big">{feedback.overall.toFixed(1)}</div>
          <div className="cap">Estimated Speaking band</div>
        </div>
        <div>
          <h1>{title}</h1>
          <p>
            {goal
              ? gap
                ? `Your target is ${goal.targetBand.toFixed(1)}. The criteria below show where the gap is.`
                : `You are at your target of ${goal.targetBand.toFixed(1)}. Keep practising to protect that margin.`
              : "Each criterion gets a band; your Speaking band is their average."}{" "}
            This is a practice estimate from an AI examiner reading a transcript. Pronunciation in particular is a rough guide.
          </p>
          <div className="types">
            {CRITERIA.map((c) => (
              <div className="type" key={c}>
                <span>{CRITERION_NAMES[c]}</span>
                <span className="meter"><i className={c === order[0] ? "low" : ""} style={{ width: `${(feedback.criteria[c].band / 9) * 100}%` }} /></span>
                <span className="v">{feedback.criteria[c].band}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="improve">
        <h2>How to improve</h2>
        {feedback.priorities.length > 0 && (
          <>
            <p className="lead">Your three priorities, most important first:</p>
            <ol className="prio">{feedback.priorities.map((p) => <li key={p}>{p}</li>)}</ol>
          </>
        )}
        <div className="advice">
          {CRITERIA.map((c) => {
            const s = feedback.criteria[c];
            return (
              <article key={c} className="acard">
                <header>
                  <h3>{CRITERION_NAMES[c]}</h3>
                  <span className={`v ${c === order[0] ? "" : "okv"}`}>Band {s.band}</span>
                </header>
                <p className="sum">{s.summary}</p>
                {s.strengths.length > 0 && <ul className="why">{s.strengths.map((t) => <li key={t}><b>Good:</b> {t}</li>)}</ul>}
                <ol className="tips">{s.improvements.map((t) => <li key={t}>{t}</li>)}</ol>
                <div className="row start">
                  <Link className="btn sm" href={`/speaking/learn/${LESSON_FOR[c].slug}`}>Open the lesson</Link>
                  {c === "lexical" && <Link className="btn sm" href="/vocabulary">Vocabulary word banks</Link>}
                  {c === "grammar" && <Link className="btn sm" href="/grammar">Grammar by band</Link>}
                </div>
              </article>
            );
          })}
        </div>

        {notes.length > 0 && (
          <>
            <h3 className="planh">From your timings</h3>
            <ul className="timing">{notes.map((n) => <li key={n.text}>{n.text} <Link href={`/speaking/learn/${n.lesson.slug}`}>{n.lesson.name}</Link></li>)}</ul>
          </>
        )}

        {(feedback.vocabulary.length > 0 || feedback.corrections.length > 0) && (
          <div className="lang">
            {feedback.vocabulary.length > 0 && (
              <div>
                <h3 className="planh">Better words</h3>
                <table className="results">
                  <thead><tr><th>You said</th><th>Try</th></tr></thead>
                  <tbody>{feedback.vocabulary.map((v) => <tr key={v.used + v.better}><td>{v.used}</td><td><b>{v.better}</b></td></tr>)}</tbody>
                </table>
              </div>
            )}
            {feedback.corrections.length > 0 && (
              <div>
                <h3 className="planh">Grammar to fix</h3>
                <ul className="fixes">
                  {feedback.corrections.map((c) => (
                    <li key={c.original + c.corrected}>
                      <s>{c.original}</s> <b>{c.corrected}</b>
                      <span className="muted"> {c.why}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <h3 className="planh">
          Your {plan.length}-week Speaking plan{goal?.examDate ? ` to your exam on ${new Date(`${goal.examDate}T00:00`).toLocaleDateString()}` : ""}
        </h3>
        {!goal?.examDate && <p className="note">No exam date set, so this is a 4-week plan. <Link href="/start">Set your exam date</Link> to pace it.</p>}
        <ol className="plan">
          {plan.map((w) => (
            <li key={w.week}>
              <span className="wk">Week {w.week}</span>
              <div>
                <b>{w.focus === "mixed" ? "Check your progress" : CRITERION_NAMES[w.focus]}</b>
                <ul>{w.tasks.map((t) => <li key={t.label}><Link href={t.href}>{t.label}</Link></li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function AnswerReview({ answers, feedback }: { answers: Answered[]; feedback?: SpeakingFeedback }) {
  return (
    <section className="review">
      <h2>Your answers</h2>
      {answers.map((a, i) => {
        const fb = feedback?.answers.find((x) => x.index === i);
        return (
          <div className="sa" key={i}>
            <p className="sq"><span className="pill">Part {a.part}</span> {a.question.replace(/^Here is your topic\. /, "")}</p>
            <p className="t">{a.transcript || <span className="muted">(no answer)</span>}</p>
            <p className="facts">
              {a.spoken
                ? `${a.seconds} s · ${wordsIn(a.transcript)} words · ${wordsPerMinute(a) || "–"} words a minute · ${a.longPauses} long pause${a.longPauses === 1 ? "" : "s"}`
                : `Typed · ${wordsIn(a.transcript)} words`}
            </p>
            {a.audioUrl && <audio controls src={a.audioUrl} preload="none" />}
            {fb && (
              <div className="sfb">
                <p>{fb.comment}</p>
                {fb.better && <p className="better"><b>A stronger way to say it:</b> {fb.better}</p>}
              </div>
            )}
          </div>
        );
      })}
      <p className="note">Recordings stay in this browser tab and are not saved or uploaded. Only the text of your answers is sent for marking.</p>
      <div className="row start">
        <Link className="btn" href="/speaking">Back to Speaking</Link>
      </div>
    </section>
  );
}
