"use client";

import Link from "next/link";
import { useState } from "react";
import { SPEAKING_COACH, SPEAKING_GUIDE } from "@/content/guides";
import { mockSteps, type SpeakingTest } from "@/content/speaking";
import { SpeakingSession } from "./SpeakingSession";
import { MicCheck, PrivacyNote } from "./SpeakingBits";

const READY = [
  "I am in a quiet room and can speak out loud.",
  "I have my passport or ID card with me.",
  "I have about 15 minutes without interruptions.",
];

/**
 * The full Speaking test as on the day, either as a formal mock (strict: no skipping,
 * no retakes, questions heard not read) or as a guided walkthrough with coaching notes.
 */
export function SpeakingMockStart({ test, mode }: { test: SpeakingTest; mode: "mock" | "walkthrough" }) {
  const [started, setStarted] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(READY.map(() => false));
  const formal = mode === "mock";
  const title = formal ? `Formal mock: ${test.title}` : `Guided walkthrough: ${test.title}`;

  if (started) {
    return (
      <SpeakingSession
        owner={test.id}
        kind="test"
        title={title}
        steps={mockSteps(test)}
        parts={[1, 2, 3]}
        voice={test.examiner}
        examMode={formal}
        formal={formal}
        coach={formal ? undefined : SPEAKING_COACH}
        backHref="/speaking"
      />
    );
  }

  return (
    <div className="lesson">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/speaking">Speaking</Link> · {formal ? "Formal mock" : "Guided walkthrough"}</p>
      <h1>{title}</h1>
      <p className="what">{test.subtitle}</p>
      {formal ? (
        <>
          <p>
            This runs exactly like the real test: an introduction and ID check, then Parts 1, 2 and 3 in order, in 11 to 14
            minutes. At the end you get a full AI report with a band for each criterion and feedback on every answer.
          </p>
          <h2>Exam conditions</h2>
          <ul className="rules">
            <li>The examiner&apos;s questions are spoken only, not shown as text. In Part 2 you see the topic card.</li>
            <li>No skipping, no pausing and no starting an answer again. Correct yourself and keep going, as on the day.</li>
            <li>Part 2: one full minute to prepare, then up to two minutes. The recording stops at the time limit.</li>
            <li>If you end the test early, it is not marked.</li>
          </ul>
        </>
      ) : (
        <>
          <p>
            A practice run of the whole test, in the real order. Before each stage, a short note tells you what is about to
            happen and how to do well. Questions are shown as text, you can skip the examiner and redo an answer. At the end you
            get the same AI report as the formal mock.
          </p>
          <h2>What will happen</h2>
          <ol className="rules">
            {SPEAKING_GUIDE.stages.map((s) => <li key={s.id}><b>{s.title}</b> <span className="muted">· {s.time}</span></li>)}
          </ol>
        </>
      )}
      <fieldset className="choices">
        <legend>Before you start</legend>
        {READY.map((r, i) => (
          <label key={r}>
            <input type="checkbox" checked={ticks[i]} onChange={(e) => setTicks(ticks.map((t, j) => (j === i ? e.target.checked : t)))} />
            <span>{r}</span>
          </label>
        ))}
      </fieldset>
      <MicCheck />
      <PrivacyNote />
      <div className="row start">
        <button type="button" className="btn primary" disabled={formal && !ticks.every(Boolean)} onClick={() => setStarted(true)}>
          {formal ? "Start the mock test" : "Start the walkthrough"}
        </button>
        <Link className="btn" href="/criteria#speaking">Band criteria</Link>
      </div>
    </div>
  );
}
