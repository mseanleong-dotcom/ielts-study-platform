"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LESSONS, lessonForType, TYPE_NAMES } from "@/content/lessons";
import { allQuestions, PLACEMENT_TEST } from "@/content/tests";
import { gapToTarget, recommendLessonOrder } from "@/lib/placement";
import { recordPlacement, saveGoal, skipPlacement, useProgress } from "@/lib/progress";
import { Result, TestPlayer, type Submitted } from "./TestPlayer";

const BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const PATH = LESSONS.map((l) => l.type);

export function Onboarding() {
  const router = useRouter();
  const progress = useProgress();
  const [step, setStep] = useState<"goal" | "test">("goal");
  const [target, setTarget] = useState<number>(progress.goal?.targetBand ?? 7);
  const [examDate, setExamDate] = useState(progress.goal?.examDate ?? "");

  async function onGoal(e: React.FormEvent, take: boolean) {
    e.preventDefault();
    await saveGoal({ targetBand: target, examDate: examDate || undefined });
    if (take) setStep("test");
    else {
      skipPlacement();
      router.push("/");
    }
  }

  if (step === "test") {
    return (
      <TestPlayer
        test={PLACEMENT_TEST}
        onSubmitted={(r) => {
          const order = recommendLessonOrder(r.score.byType, PATH);
          void recordPlacement(PLACEMENT_TEST.id, r.score, r.used, allQuestions(PLACEMENT_TEST), r.answers, order);
        }}
        renderResult={(r) => <PlacementResult r={r} target={target} />}
      />
    );
  }

  return (
    <form className="narrow onboard" onSubmit={(e) => onGoal(e, true)}>
      <h1>Set your goal, then find your starting point</h1>
      <p>
        A 15-minute placement test gives you a starting band and tells you which lessons to do first. It is optional:
        you can skip it and start learning straight away.
      </p>
      <label htmlFor="target">Target band</label>
      <select id="target" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
        {BANDS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
      </select>
      <label htmlFor="exam">Exam date (optional)</label>
      <input id="exam" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
      <div className="row start">
        <button className="btn primary" type="submit">Take the placement test</button>
        <button className="btn" type="button" onClick={(e) => onGoal(e, false)}>Skip for now</button>
      </div>
      <p className="note">The test has 12 Reading questions covering matching headings, True/False/Not Given and sentence completion.</p>
    </form>
  );
}

function PlacementResult({ r, target }: { r: Submitted; target: number }) {
  const order = recommendLessonOrder(r.score.byType, PATH);
  const gap = gapToTarget(r.score.band, target);
  const first = lessonForType(order[0])!;
  const perfect = r.score.correct === r.score.total;
  return (
    <>
      <div className="result">
        <div className="hero">
          <div className="band">
            <div className="big">{r.score.band.toFixed(1)}</div>
            <div className="cap">Starting Reading band</div>
          </div>
          <div>
            <h1>
              {gap ? `${gap.toFixed(1)} bands to your target of ${target.toFixed(1)}` : `You are already at your target of ${target.toFixed(1)}`}
            </h1>
            <p>
              {r.score.correct} of {r.score.total} correct, about {r.score.raw40} / 40 on a full test. This is your baseline: your
              progress is measured against it. A short test is a rough guide, so expect it to move as you practise.
            </p>
            <h2 className="sm">{perfect ? "Suggested next step" : "Do these lessons in this order"}</h2>
            <ol className="recs">
              {order.map((t) => {
                const tr = r.score.byType.find((b) => b.type === t);
                const l = lessonForType(t)!;
                return (
                  <li key={t}>
                    <Link href={`/learn/${l.slug}`}>{TYPE_NAMES[t]}</Link>
                    <span className="v">{tr ? `${tr.correct} / ${tr.total}` : "not tested yet"}</span>
                  </li>
                );
              })}
            </ol>
            <div className="row start">
              {perfect ? (
                <Link className="btn primary" href="/test/green-roofs">Take a practice passage</Link>
              ) : (
                <Link className="btn primary" href={`/learn/${first.slug}`}>Start with {first.name}</Link>
              )}
              <Link className="btn" href="/">Go to my learning path</Link>
            </div>
          </div>
        </div>
      </div>
      <Result test={PLACEMENT_TEST} result={r} answers={r.answers} hideHero />
    </>
  );
}
