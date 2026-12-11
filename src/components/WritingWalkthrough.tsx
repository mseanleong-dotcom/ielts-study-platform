"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CRITERION_LABEL, WALK_TASK1, WALK_TASK2, WRITING_GUIDE } from "@/content/guides";
import { countWords, instructionsFor } from "@/content/writing/prompts";
import type { WritingPrompt } from "@/content/writing/types";
import { saveDraft } from "@/lib/writing-progress";
import { WritingVisual } from "./WritingVisual";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/**
 * Leads the student through one task stage by stage, with a time target for each.
 * The paragraphs they write become their answer, which they then submit for AI feedback.
 */
export function WritingWalkthrough({ prompt }: { prompt: WritingPrompt }) {
  const stages = prompt.task === 1 ? WALK_TASK1 : WALK_TASK2;
  const router = useRouter();
  const [at, setAt] = useState(0);
  const [texts, setTexts] = useState<string[]>(() => stages.map(() => ""));
  const [ticked, setTicked] = useState<boolean[][]>(() => stages.map((s) => (s.checks ?? []).map(() => false)));
  const [spent, setSpent] = useState<number[]>(() => stages.map(() => 0));

  // Time on the open stage, to compare with its target.
  useEffect(() => {
    const t = setInterval(() => setSpent((sp) => sp.map((v, i) => (i === at ? v + 1 : v))), 1000);
    return () => clearInterval(t);
  }, [at]);

  const stage = stages[at];
  const guide = WRITING_GUIDE.stages.find((g) => g.id === stage.stage);
  const answer = stages
    .map((s, i) => (s.writes === "answer" ? texts[i].trim() : ""))
    .filter(Boolean)
    .join("\n\n");
  const words = countWords(answer);
  const totalTarget = stages.reduce((n, s) => n + s.minutes, 0);
  const over = spent[at] > stage.minutes * 60;

  function finish() {
    saveDraft(prompt.id, answer);
    router.push(`/writing/${prompt.id}`);
  }

  return (
    <div className="walk">
      <div className="pbar">
        <div>
          <h1>Guided walkthrough: Writing Task {prompt.task}</h1>
          <span className="sub">{prompt.title} · {totalTarget} minutes in the exam</span>
        </div>
        <div className="grow" />
        <Link className="btn sm" href="/writing/guide">Step-by-step guide</Link>
      </div>
      <ol className="walksteps" aria-label="Stages">
        {stages.map((s, i) => (
          <li key={s.title} className={i === at ? "on" : i < at ? "done" : ""}>
            <button type="button" onClick={() => setAt(i)}>
              <span className="n">{i + 1}</span> {s.title} <span className="muted">· {s.minutes} min</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="walkbody">
        <div className="wtask">
          <p className="wlabel">Writing Task {prompt.task}</p>
          <p className="wq">{prompt.question}</p>
          {prompt.visual && <WritingVisual visual={prompt.visual} />}
          <p className="wins">{instructionsFor(prompt)}</p>
        </div>
        <div className="walkwork">
          <div className="ghead">
            <h2>Stage {at + 1}: {stage.title}</h2>
            <span className={`time ${over ? "warn" : ""}`} aria-label="Time on this stage">
              {fmt(spent[at])} / {stage.minutes}:00
            </span>
          </div>
          {over && <p className="warnmsg">You are past the target for this stage. In the exam, move on.</p>}
          <ul>{stage.prompts.map((p) => <li key={p}>{p}</li>)}</ul>

          {stage.writes === "check" ? (
            <fieldset className="choices">
              <legend>Checklist</legend>
              {stage.checks!.map((c, j) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    checked={ticked[at][j]}
                    onChange={(e) => setTicked(ticked.map((row, i) => (i === at ? row.map((v, k) => (k === j ? e.target.checked : v)) : row)))}
                  />
                  <span>{c}</span>
                </label>
              ))}
            </fieldset>
          ) : (
            <>
              <label htmlFor={`walk-${at}`} className="wlabel">{stage.writes === "notes" ? "Your notes (not part of your answer)" : "Write this part of your answer"}</label>
              <textarea
                id={`walk-${at}`}
                rows={stage.writes === "notes" ? 6 : 10}
                value={texts[at]}
                spellCheck={false}
                placeholder={stage.placeholder}
                onChange={(e) => setTexts(texts.map((t, i) => (i === at ? e.target.value : t)))}
              />
            </>
          )}

          {guide && (
            <div className="lifts">
              <p className="kicker">What lifts your band</p>
              <ul>
                {guide.lifts.map((l) => (
                  <li key={l.text}>
                    <Link className="critlink" href={`/criteria#${l.criterion}`}>{CRITERION_LABEL[l.criterion]}</Link> {l.text}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="wcount">
            <span className={words >= prompt.minWords ? "okmsg" : ""}>Your answer so far: {words} words</span>
            <span className="muted"> · minimum {prompt.minWords}</span>
          </p>
          <div className="row start">
            {at > 0 && <button type="button" className="btn" onClick={() => setAt(at - 1)}>Back</button>}
            {at < stages.length - 1 ? (
              <button type="button" className="btn primary" onClick={() => setAt(at + 1)}>Next stage</button>
            ) : (
              <button type="button" className="btn primary" disabled={words < 30} onClick={finish}>Review and submit for feedback</button>
            )}
          </div>
          {at === stages.length - 1 && (
            <p className="note">Your paragraphs are joined into one answer and opened in the practice page, where you can make final edits and get AI feedback.</p>
          )}
          <p className="note">See a model answer in the lesson: <Link href={`/writing/learn/${prompt.lesson}`}>{prompt.task === 1 ? "Task 1" : "Task 2"} lesson</Link>.</p>
        </div>
      </div>
    </div>
  );
}
