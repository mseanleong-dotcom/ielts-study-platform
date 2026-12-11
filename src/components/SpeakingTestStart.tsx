"use client";

import Link from "next/link";
import { useState } from "react";
import { testSteps, type SpeakingPart, type SpeakingTest } from "@/content/speaking";
import { SpeakingSession } from "./SpeakingSession";
import { MicCheck, PrivacyNote } from "./SpeakingBits";

const CHOICES: { label: string; parts: SpeakingPart[]; time: string }[] = [
  { label: "Full test", parts: [1, 2, 3], time: "11 to 14 minutes" },
  { label: "Part 1 only", parts: [1], time: "4 to 5 minutes" },
  { label: "Part 2 only", parts: [2], time: "3 to 4 minutes" },
  { label: "Part 3 only", parts: [3], time: "4 to 5 minutes" },
];

export function SpeakingTestStart({ test }: { test: SpeakingTest }) {
  const [parts, setParts] = useState<SpeakingPart[] | null>(null);
  const [choice, setChoice] = useState(0);
  if (parts) {
    const label = CHOICES.find((c) => c.parts.join() === parts.join())?.label ?? "";
    return (
      <SpeakingSession
        owner={test.id}
        kind="test"
        title={parts.length === 3 ? test.title : `${test.title}: ${label}`}
        steps={testSteps(test, parts)}
        parts={parts}
        voice={test.examiner}
        examMode
        backHref="/speaking"
      />
    );
  }
  return (
    <div className="lesson">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/speaking">Speaking</Link></p>
      <h1>{test.title}</h1>
      <p className="what">{test.subtitle}</p>
      <p>
        The examiner asks each question out loud. Answer into your microphone, then press <b>I&apos;ve finished my answer</b>.
        In Part 2 you get one minute to prepare and up to two minutes to talk. At the end, an AI examiner gives you a band
        estimate on the four Speaking criteria, with feedback on every answer.
      </p>
      <fieldset className="choices">
        <legend>What would you like to take?</legend>
        {CHOICES.map((c, i) => (
          <label key={c.label}>
            <input type="radio" name="parts" checked={choice === i} onChange={() => setChoice(i)} />
            <span><b>{c.label}</b> <span className="muted">· {c.time}</span></span>
          </label>
        ))}
      </fieldset>
      <MicCheck />
      <PrivacyNote />
      <div className="row start">
        <button type="button" className="btn primary" onClick={() => setParts(CHOICES[choice].parts)}>Start</button>
      </div>
    </div>
  );
}
