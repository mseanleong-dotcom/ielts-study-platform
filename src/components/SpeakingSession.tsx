"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { LESSON_EXAMINER, type AudioSegment } from "@/content/audio";
import { EXAMINER, PREP_SEC, speakingSegmentId, type ExaminerStep, type SpeakingPart } from "@/content/speaking";
import type { VoiceSpec } from "@/content/types";
import type { CoachNote } from "@/content/guides";
import { useRecording } from "@/lib/recording";
import { recognitionSupported, useSpeechCapture } from "@/lib/speech-capture";
import type { SpokenAnswer } from "@/lib/speaking-feedback";
import { SpeakingResults } from "./SpeakingResults";

export type Answered = SpokenAnswer & { audioUrl?: string };

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Plays one examiner line as soon as it mounts, then calls onDone. */
function ExaminerLine({ id, step, voice, onDone, formal }: { id: string; step: ExaminerStep; voice: VoiceSpec; onDone: () => void; formal?: boolean }) {
  const segments: AudioSegment[] = useMemo(
    () => [{ id, speakers: { [EXAMINER]: voice }, script: [{ speaker: EXAMINER, text: step.text }] }],
    [id, voice, step.text],
  );
  const done = useRef(false);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone();
  };
  const p = useRecording(segments, finish);
  useEffect(() => {
    void p.play();
    // Play once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!p.supported) finish();
  });
  const playing = p.state === "playing" || p.state === "loading";
  return (
    <div className="examiner">
      <span className={`dot ${playing ? "on" : ""}`} aria-hidden="true" />
      <span>{playing ? "The examiner is speaking…" : "Examiner"}</span>
      {(p.failed || p.state === "paused") && (
        <button type="button" className="btn sm" onClick={() => void p.play()}>Play the question</button>
      )}
      {!formal && <button type="button" className="btn sm" onClick={() => { p.pause(); finish(); }}>Skip</button>}
    </div>
  );
}

function CueCardView({ card }: { card: NonNullable<ExaminerStep["card"]> }) {
  return (
    <div className="cuecard">
      <p className="topic">{card.topic}</p>
      <p>You should say:</p>
      <ul>{card.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <p>{card.explain}</p>
    </div>
  );
}

type Phase = "coach" | "examiner" | "check" | "prep" | "answer" | "typed";

/**
 * Runs a Speaking test or lesson practice: the examiner asks each question aloud,
 * the student answers into the microphone, and the answers are marked at the end.
 */
export function SpeakingSession({
  owner,
  kind,
  title,
  steps,
  parts,
  voice = LESSON_EXAMINER,
  examMode = false,
  backHref = "/",
  formal = false,
  coach,
  onFinished,
}: {
  /** Test id or lesson slug. */
  owner: string;
  kind: "test" | "lesson";
  title: string;
  steps: ExaminerStep[];
  parts: SpeakingPart[];
  voice?: VoiceSpec;
  /** Tests: no re-recording, as in the exam. */
  examMode?: boolean;
  backHref?: string;
  /** Formal mock: questions are heard, not read; no skipping; leaving ends the test. */
  formal?: boolean;
  /** Guided walkthrough: a note shown before the steps it names, by step key. */
  coach?: Record<string, CoachNote>;
  /** Hand the answers to the caller instead of showing the full results page (the placement test). */
  onFinished?: (answers: Answered[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const firstPhase = (i: number): Phase => (coach?.[steps[i].key] ? "coach" : "examiner");
  const [phase, setPhase] = useState<Phase>(() => firstPhase(0));
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [started] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [answers, setAnswers] = useState<Answered[]>([]);
  const [prepLeft, setPrepLeft] = useState(PREP_SEC);
  const [notes, setNotes] = useState("");
  const [typed, setTyped] = useState("");
  const [showText, setShowText] = useState(!formal);
  const [finished, setFinished] = useState(false);
  const [canRecognise, setCanRecognise] = useState(true);
  const cap = useSpeechCapture();
  const step = steps[index];
  const stopping = useRef(false);

  useEffect(() => {
    // Feature detection has to wait for the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanRecognise(recognitionSupported());
  }, []);
  const typing = !canRecognise || cap.recognitionFailed;

  // Total time on the clock, as the examiner would see it.
  useEffect(() => {
    if (!formal || finished) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [formal, finished]);

  function next() {
    stopping.current = false;
    cap.reset();
    setTyped("");
    if (index + 1 >= steps.length) setFinished(true);
    else {
      setIndex(index + 1);
      setPhase(firstPhase(index + 1));
    }
  }

  async function beginAnswer() {
    if (typing) {
      setPhase("typed");
      return;
    }
    setPhase("answer");
    const ok = await cap.start();
    if (!ok) setPhase("typed");
  }

  function examinerDone() {
    if (!step.ask) {
      setTimeout(next, 500);
      return;
    }
    if (step.check) {
      setPhase("check");
      return;
    }
    if (step.card) {
      setPrepLeft(PREP_SEC);
      setNotes("");
      setPhase("prep");
    } else void beginAnswer();
  }

  // Part 2 preparation countdown: speaking starts when it runs out.
  useEffect(() => {
    if (phase !== "prep") return;
    const t = setTimeout(() => {
      if (prepLeft <= 1) void beginAnswer();
      else setPrepLeft(prepLeft - 1);
    }, 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, prepLeft]);

  async function finishAnswer() {
    if (stopping.current) return;
    stopping.current = true;
    const c = await cap.stop();
    const answer: Answered = { part: step.part, question: step.text, transcript: c.transcript, seconds: c.seconds, longPauses: c.longPauses, spoken: true, audioUrl: c.audioUrl };
    setAnswers((a) => [...a, answer]);
    // Recognition stopped part way: let the student finish the transcript by typing.
    if (cap.recognitionFailed) {
      setTyped(c.transcript);
      setAnswers((a) => a.slice(0, -1));
      setPhase("typed");
      stopping.current = false;
      return;
    }
    next();
  }

  // The examiner stops the answer at the time limit.
  useEffect(() => {
    if (phase !== "answer" || cap.state !== "recording") return;
    const t = setTimeout(() => void finishAnswer(), step.maxSec * 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cap.state, phase, index]);

  function submitTyped() {
    setAnswers((a) => [...a, { part: step.part, question: step.text, transcript: typed.trim(), seconds: 0, longPauses: 0, spoken: false }]);
    next();
  }

  async function redo() {
    cap.reset();
    stopping.current = false;
    await beginAnswer();
  }

  useEffect(() => {
    if (finished && onFinished) onFinished(answers);
    // Once, when the last answer is in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  if (finished) {
    if (onFinished) return null;
    return <SpeakingResults kind={kind} owner={owner} parts={parts} answers={answers} title={title} />;
  }

  const asked = steps.filter((s) => s.ask && !s.check);
  const qNumber = asked.indexOf(step) + 1;
  const left = Math.max(0, step.maxSec - cap.elapsed);

  return (
    <div className="speak">
      <div className="speakbar">
        <div>
          <h1>{title}</h1>
          <span className="sub">
            {step.check ? "Introduction and ID check" : `Part ${step.part}${qNumber > 0 ? ` · question ${qNumber} of ${asked.length}` : ""}`}
            {formal && ` · ${clock(Math.floor((now - started) / 1000))} elapsed`}
          </span>
        </div>
        {!formal && (
          <label className="toggle">
            <input type="checkbox" checked={showText} onChange={(e) => setShowText(e.target.checked)} /> Show questions as text
          </label>
        )}
        {formal ? (
          <button type="button" className="btn sm" onClick={() => setConfirmLeave(true)}>End test</button>
        ) : (
          <Link className="btn sm" href={backHref}>Leave</Link>
        )}
      </div>

      {confirmLeave && (
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="endmock">
          <div className="card">
            <h2 id="endmock">End the mock test?</h2>
            <p>In the real test you cannot stop and come back. If you leave now, this attempt is not marked.</p>
            <div className="row">
              <button type="button" className="btn" onClick={() => setConfirmLeave(false)}>Keep going</button>
              <Link className="btn primary" href={backHref}>End without marking</Link>
            </div>
          </div>
        </div>
      )}

      <div className="stage">
        {step.topic && !formal && <p className="topicline">{step.topic}</p>}
        {phase === "coach" && coach?.[step.key] && (
          <div className="coach">
            <p className="kicker">Guided walkthrough</p>
            <h2>{coach[step.key].title}</h2>
            <ul>{coach[step.key].points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="row start">
              <button type="button" className="btn primary" onClick={() => setPhase("examiner")}>Continue</button>
            </div>
          </div>
        )}
        {phase === "examiner" && <ExaminerLine key={step.key} id={speakingSegmentId(owner, step.key)} step={step} voice={voice} onDone={examinerDone} formal={formal} />}
        {phase === "check" && (
          <div className="answer">
            <p className="ins">
              {step.check === "id"
                ? "Hold up the passport or ID card you registered with, as you would for the examiner. This is not marked."
                : "Answer the examiner out loud, briefly. The introduction is not marked."}
            </p>
            <div className="row start">
              <button type="button" className="btn primary" onClick={next}>
                {step.check === "id" ? "I've shown my ID" : "I've answered"}
              </button>
            </div>
          </div>
        )}
        {phase === "coach" ? null : step.card && phase !== "examiner" ? (
          <CueCardView card={step.card} />
        ) : (
          showText && step.ask && <p className="question">{step.text}</p>
        )}
        {!step.ask && showText && phase !== "coach" && <p className="said">{step.text}</p>}

        {phase === "prep" && (
          <div className="prep">
            <p className="clock">{clock(prepLeft)}</p>
            <p className="ins">You have one minute to prepare. Write key words, not sentences. You will then speak for up to two minutes.</p>
            <label htmlFor="notes" className="sr-only">Your notes</label>
            <textarea id="notes" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" />
            {formal ? (
              <p className="note">As in the exam, you have the full minute. The examiner will ask you to start when it is over.</p>
            ) : (
              <button type="button" className="btn primary" onClick={() => void beginAnswer()}>I&apos;m ready to speak</button>
            )}
          </div>
        )}

        {phase === "answer" && (
          <div className="answer">
            {step.card && notes && <pre className="notes">{notes}</pre>}
            {cap.state === "error" ? (
              <p className="fb no" role="alert">{cap.error}</p>
            ) : (
              <>
                <div className="rec">
                  <span className="recdot" aria-hidden="true" />
                  <span>Recording</span>
                  <span className="clock sm">{clock(cap.elapsed)}</span>
                  <span className="meter level" aria-hidden="true"><i style={{ width: `${Math.round(cap.level * 100)}%` }} /></span>
                  <span className="muted">{left <= 15 ? `${left} s left` : `up to ${clock(step.maxSec)}`}</span>
                </div>
                <p className="live" aria-live="polite">{cap.live || "Start speaking. Your words will appear here."}</p>
                <div className="row start">
                  <button type="button" className="btn primary" onClick={() => void finishAnswer()} disabled={cap.state !== "recording"}>
                    I&apos;ve finished my answer
                  </button>
                  {!examMode && <button type="button" className="btn" onClick={() => void redo()}>Start this answer again</button>}
                </div>
              </>
            )}
          </div>
        )}

        {phase === "typed" && (
          <div className="answer">
            <p className="ins">
              {cap.recognitionFailed
                ? "Speech recognition stopped working in this browser. Type or finish what you said, as you said it."
                : "This browser cannot turn speech into text (Chrome, Edge and Safari can). Say your answer out loud, then type what you said, as you said it."}{" "}
              Typed answers get feedback on vocabulary and grammar, but fluency and pronunciation cannot be judged.
            </p>
            <label htmlFor="typed" className="sr-only">Your answer</label>
            <textarea id="typed" rows={6} value={typed} onChange={(e) => setTyped(e.target.value)} />
            <div className="row start">
              <button type="button" className="btn primary" onClick={submitTyped}>Next question</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
