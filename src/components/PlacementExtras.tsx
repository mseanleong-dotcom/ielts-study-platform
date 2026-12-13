"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { countWords, instructionsFor, PLACEMENT_WRITING } from "@/content/writing/prompts";
import { placementSpeakingSteps, PLACEMENT_SPEAKING } from "@/content/speaking";
import { speakingPlacement, writingPlacement } from "@/lib/placement";
import { recordPlacementExtra, recordSpeakingAttempt, type PlacementExtra } from "@/lib/progress";
import { MIN_WORDS, totalWords, type SpeakingFeedback, type SpokenAnswer } from "@/lib/speaking-feedback";
import { readDraft, recordWritingAttempt, saveDraft } from "@/lib/writing-progress";
import type { WritingFeedback } from "@/lib/writing-score";
import { MicCheck, PrivacyNote } from "./SpeakingBits";
import { SpeakingSession } from "./SpeakingSession";
import { WritingFeedbackView } from "./WritingFeedbackView";

/**
 * The optional, AI-marked Writing and Speaking parts of the placement test. Each one sets a
 * starting band for its skill, the top two things to work on and the lesson to start with.
 * Without AI marking (no key, no credit) they explain that and let the student carry on.
 */

type Failure = { code: string; message: string };

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const DRAFT = `placement:${PLACEMENT_WRITING.id}`;

async function post<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw { code: "network", message: "Could not reach the server. Check your connection and try again." } satisfies Failure;
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw { code: data?.code ?? "upstream", message: data?.error ?? "Marking failed. Try again." } satisfies Failure;
  return data as T;
}

/** What to show when marking failed, with a way to carry on without this part. */
function MarkingFailed({ failure, skill, onRetry, onSkip, skipLabel }: { failure: Failure; skill: string; onRetry?: () => void; onSkip: () => void; skipLabel: string }) {
  const off = failure.code === "not_configured";
  return (
    <div className="wfail" role="alert">
      {off ? (
        <p>
          <b>AI marking is not available right now, so the {skill} part cannot be marked.</b> Nothing is lost: you can
          add this part later from your learning path.
        </p>
      ) : (
        <p className="errmsg">{failure.message}</p>
      )}
      <div className="row start">
        {onRetry && <button type="button" className="btn sm" onClick={onRetry}>Try again</button>}
        <button type="button" className="btn sm" onClick={onSkip}>{skipLabel}</button>
      </div>
    </div>
  );
}

/** The band, the two things to work on and the first lesson, after a Writing or Speaking part. */
export function ExtraResult({
  skill,
  extra,
  onContinue,
  continueLabel,
  children,
}: {
  skill: "Writing" | "Speaking";
  extra: PlacementExtra;
  onContinue: () => void;
  continueLabel: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="result">
      <div className="hero">
        <div className="band">
          <div className="big">{extra.band.toFixed(1)}</div>
          <div className="cap">Starting {skill} band</div>
        </div>
        <div>
          <h1>{skill} part done</h1>
          <p>
            This is an AI estimate from one short task, so treat it as a rough guide. It sets your starting level in the{" "}
            {skill} lessons, and your progress is measured against it.
          </p>
          <h2 className="sm">{skill === "Writing" ? "The top two things to fix" : "Two tips for your next answer"}</h2>
          <ol className="recs">{extra.points.map((p) => <li key={p}>{p}</li>)}</ol>
          <p>
            Start with: <Link href={extra.lesson.href}>{extra.lesson.name}</Link>
          </p>
          <div className="row start">
            <button type="button" className="btn primary" onClick={onContinue}>{continueLabel}</button>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

type Done = { onDone: () => void; doneLabel: string };

/* Writing ------------------------------------------------------------------ */

export function PlacementWriting({ onDone, doneLabel }: Done) {
  const p = PLACEMENT_WRITING;
  const limit = p.minutes * 60;
  const [text, setText] = useState("");
  const [left, setLeft] = useState(limit);
  const [phase, setPhase] = useState<{ kind: "writing" } | { kind: "marking" } | { kind: "failed"; failure: Failure } | { kind: "done"; extra: PlacementExtra; feedback: WritingFeedback }>({ kind: "writing" });
  const startedAt = useRef(0);

  useEffect(() => {
    // The draft lives in localStorage, so restore it after mount; the clock starts now.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setText(readDraft(DRAFT));
    startedAt.current = Date.now();
  }, []);

  const running = phase.kind === "writing" || phase.kind === "failed";
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const words = countWords(text);

  async function submit() {
    setPhase({ kind: "marking" });
    const answer = text.trim();
    const used = Math.round((Date.now() - startedAt.current) / 1000);
    try {
      const feedback = await post<WritingFeedback>("/api/feedback/writing", { promptId: p.id, answer });
      const extra = writingPlacement(feedback, p.lesson, new Date().toISOString());
      void recordWritingAttempt(feedback, answer, used);
      saveDraft(DRAFT, "");
      recordPlacementExtra("writing", extra);
      setPhase({ kind: "done", extra, feedback });
      window.scrollTo({ top: 0 });
    } catch (e) {
      setPhase({ kind: "failed", failure: e as Failure });
    }
  }

  if (phase.kind === "done") {
    return (
      <ExtraResult skill="Writing" extra={phase.extra} onContinue={onDone} continueLabel={doneLabel}>
        <details className="tdetails">
          <summary>See the full feedback on your essay</summary>
          <WritingFeedbackView feedback={phase.feedback} answer={text.trim()} />
        </details>
      </ExtraResult>
    );
  }

  return (
    <div className="player wplayer">
      <div className="pbar">
        <div>
          <h1>Placement test: Writing</h1>
          <span className="sub">One Task 2 essay · {p.minutes} minutes · at least {p.minWords} words</span>
        </div>
        <div className="grow" />
        <span className={`clock ${left < 180 ? "warn" : ""}`} aria-label="Time left">{fmt(left)}</span>
        <button type="button" className="btn primary" disabled={phase.kind === "marking" || words < 30} onClick={() => void submit()}>
          {phase.kind === "marking" ? "Marking…" : "Submit for marking"}
        </button>
      </div>
      <div className="panes">
        <div className="pane passage wtask">
          <p className="wlabel">Writing Task 2 (shortened)</p>
          <p className="wq">{p.question}</p>
          <p className="wins">{instructionsFor(p)}</p>
          <p className="note">
            In the exam you have 40 minutes and need 250 words. Here you have {p.minutes} minutes, which is enough to
            estimate your band. Plan for 2 or 3 minutes, then write an introduction, two body paragraphs and a conclusion.
          </p>
        </div>
        <div className="pane questions wanswer">
          <label htmlFor="placement-essay" className="wlabel">Your essay</label>
          <textarea
            id="placement-essay"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              saveDraft(DRAFT, e.target.value);
            }}
            disabled={phase.kind === "marking" || left === 0}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="sentences"
            placeholder="The clock is running. Spell check is off, as in the exam."
          />
          <div className="wcount">
            <span className={words >= p.minWords ? "okmsg" : ""}>{words} words</span>
            <span className="muted"> · aim for at least {p.minWords}</span>
          </div>
          {left === 0 && phase.kind === "writing" && <p className="warnmsg">Time is up. Submit your essay for marking.</p>}
          {phase.kind === "marking" && <p className="okmsg" aria-live="polite">Marking your essay against the four IELTS criteria. This usually takes about a minute.</p>}
          {phase.kind === "failed" && (
            <MarkingFailed
              failure={phase.failure}
              skill="Writing"
              onRetry={phase.failure.code === "too_short" || phase.failure.code === "too_long" ? undefined : () => void submit()}
              onSkip={onDone}
              skipLabel="Skip the Writing part for now"
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* Speaking ----------------------------------------------------------------- */

export function PlacementSpeaking({ onDone, doneLabel }: Done) {
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<
    { kind: "intro" } | { kind: "speaking" } | { kind: "marking" } | { kind: "failed"; failure: Failure; answers: SpokenAnswer[] } | { kind: "done"; extra: PlacementExtra }
  >({ kind: "intro" });

  async function mark(answers: SpokenAnswer[]) {
    if (totalWords(answers) < MIN_WORDS) {
      setPhase({
        kind: "failed",
        answers,
        failure: { code: "too_short", message: `There was not enough speech to rate (fewer than ${MIN_WORDS} words). Try again and keep talking for as long as you can.` },
      });
      return;
    }
    setPhase({ kind: "marking" });
    try {
      const feedback = await post<SpeakingFeedback>("/api/feedback/speaking", { kind: "test", id: PLACEMENT_SPEAKING.id, answers });
      const submittedAt = new Date().toISOString();
      const extra = speakingPlacement(feedback, submittedAt);
      void recordSpeakingAttempt({ kind: "test", id: PLACEMENT_SPEAKING.id, parts: [2], submittedAt, answers, feedback });
      recordPlacementExtra("speaking", extra);
      setPhase({ kind: "done", extra });
      window.scrollTo({ top: 0 });
    } catch (e) {
      setPhase({ kind: "failed", failure: e as Failure, answers });
    }
  }

  if (phase.kind === "done") return <ExtraResult skill="Speaking" extra={phase.extra} onContinue={onDone} continueLabel={doneLabel} />;

  if (phase.kind === "speaking") {
    return (
      <SpeakingSession
        key={run}
        owner={PLACEMENT_SPEAKING.id}
        kind="test"
        title={PLACEMENT_SPEAKING.title}
        steps={placementSpeakingSteps()}
        parts={[2]}
        voice={PLACEMENT_SPEAKING.examiner}
        examMode
        backHref="/"
        onFinished={(answers) => void mark(answers.map(({ part, question, transcript, seconds, longPauses, spoken }) => ({ part, question, transcript, seconds, longPauses, spoken })))}
      />
    );
  }

  if (phase.kind === "marking") {
    return (
      <div className="narrow onboard">
        <h1>Marking your talk</h1>
        <p className="okmsg" aria-live="polite">The AI examiner is rating your answer on the four Speaking criteria. This usually takes under a minute.</p>
      </div>
    );
  }

  return (
    <div className="narrow onboard">
      <h1>Placement test: Speaking</h1>
      <p>
        This is one Part 2 long turn. The examiner gives you a topic card. You have one minute to prepare, then talk for up
        to two minutes. Try to keep going for the full two minutes. It takes about 3 minutes in all.
      </p>
      {phase.kind === "failed" ? (
        <MarkingFailed
          failure={phase.failure}
          skill="Speaking"
          onRetry={
            phase.failure.code === "too_short"
              ? () => {
                  setRun((n) => n + 1);
                  setPhase({ kind: "speaking" });
                }
              : () => void mark(phase.answers)
          }
          onSkip={onDone}
          skipLabel="Skip the Speaking part for now"
        />
      ) : (
        <>
          <MicCheck />
          <PrivacyNote />
          <div className="row start">
            <button type="button" className="btn primary" onClick={() => setPhase({ kind: "speaking" })}>Start the Speaking part</button>
            <button type="button" className="btn" onClick={onDone}>Not now</button>
          </div>
        </>
      )}
    </div>
  );
}
