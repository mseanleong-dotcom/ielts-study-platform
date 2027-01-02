"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WritingPrompt, WritingTest } from "@/content/writing/types";
import { countWords, instructionsFor, WRITING_PROMPTS } from "@/content/writing/prompts";
import { readDraft, recordWritingAttempt, saveDraft } from "@/lib/writing-progress";
import { fullWritingBand, type WritingFeedback } from "@/lib/writing-score";
import { WritingVisual } from "./WritingVisual";
import { StudyPlan } from "./StudyPlan";
import { WritingFeedbackView } from "./WritingFeedbackView";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

type Failure = { code: string; message: string };
type Phase = { kind: "writing" } | { kind: "marking" } | { kind: "failed"; failure: Failure } | { kind: "done"; results: WritingFeedback[] };

async function requestFeedback(promptId: string, answer: string): Promise<WritingFeedback> {
  let res: Response;
  try {
    res = await fetch("/api/feedback/writing", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ promptId, answer }),
    });
  } catch {
    throw { code: "network", message: "Could not reach the server. Check your connection and try again." } satisfies Failure;
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw { code: data?.code ?? "upstream", message: data?.error ?? "Marking failed. Try again." } satisfies Failure;
  return data as WritingFeedback;
}

/** Write one task, or both tasks of a full test, then get AI feedback. */
export function WritingPlayer({ prompts, test, formal = false }: { prompts: WritingPrompt[]; test?: WritingTest; formal?: boolean }) {
  const limit = (test?.minutes ?? prompts[0].minutes) * 60;
  const draftKey = (p: WritingPrompt) => (formal ? `mock:${test?.id}:${p.id}` : test ? `${test.id}:${p.id}` : p.id);
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);
  const [left, setLeft] = useState(limit);
  const [running, setRunning] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [phase, setPhase] = useState<Phase>({ kind: "writing" });
  const [tab, setTab] = useState<"task" | "answer">("task");
  const startedAt = useRef<number | null>(null);

  // Restore drafts after mount (they live in localStorage).
  useEffect(() => {
    if (formal) {
      // A formal mock always starts from a blank page, with the clock running.
      for (const p of prompts) saveDraft(draftKey(p), "");
      startedAt.current = Date.now();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- start the exam clock on mount
      setRunning(true);
      setLoaded(true);
      return;
    }
    const restored = Object.fromEntries(prompts.map((p) => [p.id, readDraft(draftKey(p))]));
    setTexts(restored);
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  // Formal mock: when time is up, the answers are collected, as in the exam.
  useEffect(() => {
    if (formal && left === 0 && phase.kind === "writing") void submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formal, left]);

  const prompt = prompts[active];
  const words = (p: WritingPrompt) => countWords(texts[p.id] ?? "");
  const short = prompts.filter((p) => words(p) < p.minWords);

  function onType(p: WritingPrompt, value: string) {
    setTexts((t) => ({ ...t, [p.id]: value }));
    saveDraft(draftKey(p), value);
    if (!running && left > 0 && value.trim()) {
      setRunning(true);
      startedAt.current ??= Date.now();
    }
  }

  async function submit() {
    setConfirming(false);
    setRunning(false);
    setPhase({ kind: "marking" });
    const used = startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : 0;
    try {
      const results = await Promise.all(prompts.map((p) => requestFeedback(p.id, (texts[p.id] ?? "").trim())));
      for (const r of results) void recordWritingAttempt(r, (texts[r.promptId] ?? "").trim(), used, test?.id);
      setPhase({ kind: "done", results });
      window.scrollTo({ top: 0 });
    } catch (e) {
      setPhase({ kind: "failed", failure: e as Failure });
    }
  }

  if (phase.kind === "done") return <Results results={phase.results} texts={texts} test={test} formal={formal} />;

  const empty = prompts.some((p) => words(p) < 30);

  return (
    <div className="player wplayer">
      <div className="pbar">
        <div>
          <h1>{formal && test ? `Formal mock: ${test.title}` : test ? test.title : `Writing Task ${prompt.task}: ${prompt.title}`}</h1>
          <span className="sub">
            {formal
              ? `Exam conditions · ${test?.minutes ?? 60} minutes · the clock cannot be paused`
              : test ? `Task 1 and Task 2 · ${test.minutes} minutes` : `About ${prompt.minutes} minutes · at least ${prompt.minWords} words`}
          </span>
        </div>
        <div className="grow" />
        <span className={`clock ${left < 300 ? "warn" : ""}`} aria-label="Time left">{fmt(left)}</span>
        <button type="button" className="btn primary" disabled={phase.kind === "marking" || empty} onClick={() => (short.length ? setConfirming(true) : submit())}>
          {phase.kind === "marking" ? "Marking…" : formal ? "Finish and submit" : "Submit for feedback"}
        </button>
      </div>
      {test && (
        <div className="wtabs" role="tablist" aria-label="Tasks">
          {prompts.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>
              Task {p.task} <span className="muted">· {words(p)} / {p.minWords} words</span>
            </button>
          ))}
        </div>
      )}
      <div className="tabs" role="tablist" aria-label="View">
        <button type="button" role="tab" aria-selected={tab === "task"} onClick={() => setTab("task")}>Task</button>
        <button type="button" role="tab" aria-selected={tab === "answer"} onClick={() => setTab("answer")}>Your answer</button>
      </div>
      <div className="panes" data-tab={tab === "task" ? "passage" : "questions"}>
        <div className="pane passage wtask">
          <p className="wlabel">Writing Task {prompt.task}</p>
          <p className="wq">{prompt.question}</p>
          {prompt.visual && <WritingVisual visual={prompt.visual} />}
          <p className="wins">{instructionsFor(prompt)}</p>
          {test && <p className="note">Spend about {prompt.minutes} minutes on this task. Task 2 counts for twice as much as Task 1.</p>}
        </div>
        <div className="pane questions wanswer">
          <label htmlFor={`ans-${prompt.id}`} className="wlabel">Your answer</label>
          <textarea
            key={prompt.id}
            id={`ans-${prompt.id}`}
            value={texts[prompt.id] ?? ""}
            onChange={(e) => onType(prompt, e.target.value)}
            disabled={!loaded || phase.kind === "marking" || (formal && left === 0)}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="sentences"
            placeholder={formal ? "The clock is running. Spell check is off, as in the exam." : "Start writing here. The timer starts when you type. Spell check is off, as in the exam."}
          />
          <div className="wcount">
            <span className={words(prompt) >= prompt.minWords ? "okmsg" : ""}>{words(prompt)} words</span>
            <span className="muted"> · minimum {prompt.minWords} · saved in this browser</span>
          </div>
          {!formal && left === 0 && phase.kind === "writing" && <p className="warnmsg">Time is up. In the exam you would stop now. You can still submit for feedback.</p>}
          {phase.kind === "marking" && <p className="okmsg" aria-live="polite">Marking your writing against the four IELTS criteria. This usually takes about a minute.</p>}
          {phase.kind === "failed" && <FailureNote failure={phase.failure} onRetry={submit} />}
        </div>
      </div>

      {confirming && (
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="wconfirm">
          <div className="card">
            <h2 id="wconfirm">Under the word count</h2>
            <p>
              {short.map((p) => `Task ${p.task} has ${words(p)} of ${p.minWords} words`).join(". ")}. Short answers lose marks. Submit anyway?
            </p>
            <div className="row">
              <button type="button" className="btn" onClick={() => setConfirming(false)}>Keep writing</button>
              <button type="button" className="btn primary" onClick={submit}>Submit anyway</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FailureNote({ failure, onRetry }: { failure: Failure; onRetry: () => void }) {
  if (failure.code === "not_configured") {
    return (
      <div className="wfail">
        <p><b>AI feedback is not switched on for this site yet.</b> Your answer is saved in this browser, so nothing is lost.</p>
        <p>Until it is, check your answer yourself:</p>
        <ul>
          <li>Does it answer every part of the question? Task 1: is there an overview without numbers? Task 2: is your position clear from start to finish?</li>
          <li>Does each paragraph have one clear main idea?</li>
          <li>Are linking words used where they add meaning, not at the start of every sentence?</li>
          <li>Have you checked articles, plurals, subject-verb agreement and tenses?</li>
        </ul>
      </div>
    );
  }
  return (
    <div className="wfail">
      <p className="errmsg">{failure.message}</p>
      {failure.code !== "too_short" && failure.code !== "too_long" && failure.code !== "refused" && (
        <button type="button" className="btn sm" onClick={onRetry}>Try again</button>
      )}
    </div>
  );
}

function Results({ results, texts, test, formal }: { results: WritingFeedback[]; texts: Record<string, string>; test?: WritingTest; formal?: boolean }) {
  const t1 = results.find((r) => r.task === 1);
  const t2 = results.find((r) => r.task === 2);
  const overall = test && t1 && t2 ? fullWritingBand(t1.band, t2.band) : results[0].band;
  const same = WRITING_PROMPTS.filter((p) => p.task === results[0].task);
  const another = same[(same.findIndex((p) => p.id === results[0].promptId) + 1) % same.length];
  return (
    <div>
      <section className="hero">
        <div className="band">
          <div className="big">{overall.toFixed(1)}</div>
          <div className="cap">{test ? "estimated Writing band" : `estimated Task ${results[0].task} band`}</div>
        </div>
        <div>
          <h1>{formal && test ? `Formal mock: ${test.title}` : test ? test.title : "Your feedback"}</h1>
          <p>
            {test && t1 && t2
              ? `Task 1 scored ${t1.band.toFixed(1)} and Task 2 scored ${t2.band.toFixed(1)}. Task 2 counts twice as much, so your Writing band is ${overall.toFixed(1)}.`
              : "Your band is the average of the four criteria below, rounded as IELTS does."}{" "}
            This is an AI estimate to guide your practice, not an official score.
          </p>
          <div className="row start">
            <Link className="btn" href="/writing">Back to Writing</Link>
            {!test && another && <Link className="btn primary" href={`/writing/${another.id}`}>Try another Task {another.task}</Link>}
          </div>
        </div>
      </section>
      <div className="review">
        {results.map((r) => (
          <WritingFeedbackView key={r.promptId} feedback={r} answer={(texts[r.promptId] ?? "").trim()} />
        ))}
        <StudyPlan />
      </div>
    </div>
  );
}
