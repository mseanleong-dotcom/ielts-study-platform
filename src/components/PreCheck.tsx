"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHECK_ITEMS, NOT_SURE } from "@/content/pre-check";
import { getPreUnit } from "@/content/pre-ielts";
import { checkResult, saveCheckLevel } from "@/lib/pre-check";
import { getPreLevel, preLevelHref } from "@/lib/pre-ielts";
import { AnswerInput } from "./AnswerInput";

const REASON = {
  a2: "Some everyday grammar still needs practice, and A2 builds it step by step.",
  b1: "Your everyday English is strong. B1 is the right place to grow.",
  bridge: "You did well at both levels, so you can start to get ready for IELTS.",
};

/** Ten questions that suggest a level. Nothing is marked by AI, and every level stays open. */
export function PreCheck() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);
  const top = useRef<HTMLElement>(null);
  const answered = Object.keys(answers).length;
  const left = CHECK_ITEMS.length - answered;
  const result = checkResult(answers);
  const level = getPreLevel(result.level)!;

  useEffect(() => {
    if (!done) return;
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView();
  }, [done]);

  function finish() {
    saveCheckLevel(result.level);
    setDone(true);
  }
  function again() {
    setAnswers({});
    setDone(false);
    window.scrollTo(0, 0);
  }

  return (
    <div className="levels">
      {done && (
        <section className="checkres gtopic" ref={top} tabIndex={-1}>
          <h2>Start with {level.stage === 3 ? level.title : `${level.name}: ${level.title}`}</h2>
          <p>{REASON[result.level]}</p>
          <p>You got {result.right.a2} of 5 right at A2, and {result.right.b1} of 5 at B1.</p>
          {result.units.length > 0 && (
            <>
              <h3 className="sub3">These units will help you with the questions you missed</h3>
              <ul className="tips">{result.units.map((u) => <li key={u.slug}><Link href={`/pre-ielts/${u.slug}`}>Unit {u.number}: {u.name}</Link></li>)}</ul>
            </>
          )}
          <p className="note">This is a suggestion from ten questions, not a test result. Every level is open, so choose another one if you like.</p>
          <div className="btns">
            <Link className="btn primary" href={preLevelHref(level.id)}>Go to {level.stage === 3 ? "the Bridge units" : level.name}</Link>
            <button type="button" className="btn" onClick={again}>Do it again</button>
          </div>
        </section>
      )}
      {done && <h2>Your answers</h2>}
      {CHECK_ITEMS.map((it, i) => {
        const ok = answers[i] === it.answer;
        const unit = getPreUnit(it.unit)!;
        return (
          <div className="q" key={it.prompt}>
            <span className="n">{i + 1}</span>
            <span className="t">
              {it.extract && <span className="extract qtext">{it.extract}</span>}
              {it.prompt}
            </span>
            <div className="ctl">
              <AnswerInput id={`check-${i}`} type="multiple_choice" options={[...it.options, NOT_SURE]} label={`Question ${i + 1}`} value={answers[i] ?? ""} disabled={done} onChange={(v) => setAnswers((a) => ({ ...a, [i]: v }))} />
            </div>
            {done && <p className={`fb ${ok ? "ok" : "no"}`}>{ok ? "Correct." : `The answer is ${it.answer}.`} {it.why}{!ok && <> See <Link href={`/pre-ielts/${unit.slug}`}>Unit {unit.number}</Link>.</>}</p>}
          </div>
        );
      })}
      {!done && (
        <div className="next">
          <p aria-live="polite">{left ? `${answered} of ${CHECK_ITEMS.length} answered. Choose "I'm not sure" if you don't know.` : "All done. Let's see where to start."}</p>
          <button type="button" className="btn primary" disabled={left > 0} onClick={finish}>Show my level</button>
        </div>
      )}
    </div>
  );
}
