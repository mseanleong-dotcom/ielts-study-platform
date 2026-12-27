"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHECK_ITEMS, checkSegmentId, NOT_SURE, type CheckLevel } from "@/content/pre-check";
import { getPreUnit } from "@/content/pre-ielts";
import { checkPart, checkResult, PASS, rightAt, saveCheckLevel, SKILL_NAMES } from "@/lib/pre-check";
import { getPreLevel } from "@/lib/pre-ielts";
import { AnswerInput } from "./AnswerInput";
import { AudioClip } from "./Audio";

type Answers = Record<number, string>;

const REASON = {
  a2: "Some everyday English still needs practice, so begin with the first unit and build it step by step.",
  b1: "Your everyday English is strong, and B1 is the right place to grow.",
  bridge: "You did well at both levels, so you can start to get ready for IELTS.",
};

const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

function Questions({ items, answers, done, onAnswer }: { items: number[]; answers: Answers; done?: boolean; onAnswer?: (i: number, v: string) => void }) {
  return items.map((i) => {
    const it = CHECK_ITEMS[i];
    const ok = answers[i] === it.answer;
    const unit = getPreUnit(it.unit)!;
    return (
      <div className="q" key={i}>
        <span className="n">{i + 1}</span>
        <span className="t">
          {it.extract && <span className="extract qtext">{it.extract}</span>}
          {it.prompt}
        </span>
        {it.recording && <div className="ctl"><AudioClip id={checkSegmentId(i)} {...it.recording} hideTranscript={!done} /></div>}
        <div className="ctl">
          <AnswerInput id={`check-${i}`} type="multiple_choice" options={[...it.options, NOT_SURE]} label={`Question ${i + 1}`} value={answers[i] ?? ""} disabled={done} onChange={(v) => onAnswer?.(i, v)} />
        </div>
        {done && <p className={`fb ${ok ? "ok" : "no"}`}>{ok ? "Correct." : `The answer is ${it.answer}.`} {it.why}{!ok && <> See <Link href={`/pre-ielts/${unit.slug}`}>Unit {unit.number}</Link>.</>}</p>}
      </div>
    );
  });
}

function Result({ answers, onAgain }: { answers: Answers; onAgain: () => void }) {
  const r = checkResult(answers);
  const level = getPreLevel(r.level)!;
  const parts: CheckLevel[] = r.level === "a2" ? ["a2"] : ["a2", "b1"];
  return (
    <>
      <section className="checkres">
        <h2>{r.level === "bridge" ? "You are ready for the Bridge to IELTS" : `Your level is ${level.name}`}</h2>
        <p>{REASON[r.level]}</p>
        <p className="checkgo"><Link className="btn primary" href={`/pre-ielts/${r.start.slug}`}>Start with Unit {r.start.number}: {r.start.name}</Link></p>
        <p>
          {r.good.length > 0 && <><b>Going well:</b> {list(r.good.map((s) => SKILL_NAMES[s]))}. </>}
          {r.weak.length > 0 && <><b>Needs work:</b> {list(r.weak.map((s) => SKILL_NAMES[s]))}.</>}
        </p>
        <p className="note">You got {parts.map((l) => `${r.right[l]} of ${checkPart(l).length} right at ${l.toUpperCase()}`).join(", and ")}. This is a suggestion, not a test result, and every unit is open.</p>
        {r.later.length > 0 && (
          <details className="checklater">
            <summary>Other units for later ({r.later.length})</summary>
            <p>These teach the questions that you missed.</p>
            <ul className="tips">{r.later.map((u) => <li key={u.slug}><Link href={`/pre-ielts/${u.slug}`}>Unit {u.number}: {u.name}</Link></li>)}</ul>
          </details>
        )}
        <div className="btns"><button type="button" className="btn sm" onClick={onAgain}>Do the questions again</button></div>
      </section>
      <h2>Your answers</h2>
      <Questions items={parts.flatMap(checkPart)} answers={answers} done />
    </>
  );
}

/** Up to twenty questions that suggest where to start. Students go on to the B1 part only if they are sure of A2. */
export function PreCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const [screen, setScreen] = useState<CheckLevel | "result">("a2");
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView();
  }, [screen]);

  function next() {
    if (screen === "a2" && rightAt("a2", answers) >= PASS) return setScreen("b1");
    saveCheckLevel(checkResult(answers).level);
    setScreen("result");
  }
  function again() {
    setAnswers({});
    setScreen("a2");
  }

  const items = screen === "result" ? [] : checkPart(screen);
  const answered = items.filter((i) => answers[i]).length;
  const left = items.length - answered;
  return (
    <div className="levels checktop" ref={top} tabIndex={-1}>
      {screen === "result" ? (
        <Result answers={answers} onAgain={again} />
      ) : (
        <>
          <h2>{screen === "a2" ? "Part 1" : "Part 2"}</h2>
          {screen === "b1" && <p>Well done! Here are 10 more questions. They are harder, so &quot;I&apos;m not sure&quot; is a good answer, too.</p>}
          <Questions items={items} answers={answers} onAnswer={(i, v) => setAnswers((a) => ({ ...a, [i]: v }))} />
          <div className="next">
            <p aria-live="polite">{left ? `${answered} of ${items.length} answered. Choose "I'm not sure" if you don't know.` : "All done!"}</p>
            <button type="button" className="btn primary" disabled={left > 0} onClick={next}>{screen === "a2" ? "Continue" : "Show my level"}</button>
          </div>
        </>
      )}
    </div>
  );
}
