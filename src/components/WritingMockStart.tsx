"use client";

import Link from "next/link";
import { useState } from "react";
import type { WritingPrompt, WritingTest } from "@/content/writing/types";
import { WritingPlayer } from "./WritingPlayer";

/** Exam rules, then the full Writing test under strict conditions. */
export function WritingMockStart({ test, prompts }: { test: WritingTest; prompts: WritingPrompt[] }) {
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  if (started) return <WritingPlayer test={test} prompts={prompts} formal />;
  return (
    <div className="lesson">
      <p className="crumb"><Link href="/writing">Writing</Link> · <Link href="/writing/guide">Step by step</Link> · Formal mock</p>
      <h1>Formal mock: {test.title}</h1>
      <p className="what">{test.subtitle}</p>
      <p>
        Both tasks in one 60-minute sitting, as in the computer-delivered exam. When time runs out, your answers are collected
        and marked, and you get a band for each task on the four criteria, with corrections and advice.
      </p>
      <h2>Exam conditions</h2>
      <ul className="rules">
        <li>The 60-minute clock starts as soon as you begin and cannot be paused.</li>
        <li>You start from a blank page; drafts from earlier practice are not loaded.</li>
        <li>You choose how to split the time. Aim for about 20 minutes on Task 1 and 40 on Task 2, which counts twice as much.</li>
        <li>Task 1 needs at least 150 words and Task 2 at least 250. A word count is shown, as on the computer test.</li>
        <li>Spell check is off. When time is up, typing stops and both answers are submitted.</li>
        <li>Use no notes, dictionaries or translation tools.</li>
      </ul>
      <label className="toggle">
        <input type="checkbox" checked={ready} onChange={(e) => setReady(e.target.checked)} /> I have 60 minutes free and I&apos;m ready to start
      </label>
      <div className="row start">
        <button type="button" className="btn primary" disabled={!ready} onClick={() => setStarted(true)}>Start the mock test</button>
        <Link className="btn" href="/writing/guide">Read the step-by-step guide first</Link>
      </div>
    </div>
  );
}
