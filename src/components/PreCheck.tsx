"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHECK_ITEMS, checkSegmentId, NOT_SURE, type CheckLevel } from "@/content/pre-check";
import { getPreUnit } from "@/content/pre-ielts";
import { checkPart, checkResult, saveCheckLevel, SKILL_NAMES, useCheckLevel } from "@/lib/pre-check";
import { begunLevel, getPreLevel, levelUnits, PRE_LEVELS, preLevelHref, preUnitProgress } from "@/lib/pre-ielts";
import { useProgress } from "@/lib/progress";
import { AnswerInput } from "./AnswerInput";
import { AudioClip } from "./Audio";
import { StartCard, StartChoice } from "./StartHere";

type Answers = Record<number, string>;

const REASON = {
  a2: "Some everyday English still needs practice, so begin with the first unit and build it step by step.",
  b1: "Your everyday English is strong, and B1 is the right place to grow.",
  bridge: "You did well at both levels, so you can start to get ready for IELTS.",
};

const LEVELS: CheckLevel[] = ["a2", "b1"];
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
        <p className="note">You got {LEVELS.map((l) => `${r.right[l]} of ${checkPart(l).length} right at ${l.toUpperCase()}`).join(", and ")}. This is a suggestion, not a test result, and every unit is open.</p>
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
      <Questions items={ALL} answers={answers} done />
    </>
  );
}

const ALL = CHECK_ITEMS.map((_, i) => i);

/** Twenty questions that suggest where to start. */
export function PreCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const [asked, setAsked] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView();
  }, [done]);

  const missing = ALL.filter((i) => !answers[i]);

  function finish() {
    if (missing.length) {
      setAsked(true);
      document.getElementById(`check-${missing[0]}-A`)?.focus();
      return;
    }
    saveCheckLevel(checkResult(answers).level);
    setDone(true);
  }
  function again() {
    setAnswers({});
    setAsked(false);
    setDone(false);
  }

  return (
    <div className="levels checktop" ref={top} tabIndex={-1}>
      {done ? (
        <Result answers={answers} onAgain={again} />
      ) : (
        <>
          <Questions items={ALL} answers={answers} onAnswer={(i, v) => setAnswers((a) => ({ ...a, [i]: v }))} />
          <div className="next">
            <p aria-live="polite">
              {!missing.length ? "All 20 questions answered!"
                : asked ? `Still to answer: ${missing.length === 1 ? "question" : "questions"} ${list(missing.map((i) => String(i + 1)))}.`
                : `${ALL.length - missing.length} of ${ALL.length} questions answered. Choose "I'm not sure" if you don't know.`}
            </p>
            <button type="button" className="btn primary" onClick={finish}>Show my level</button>
          </div>
        </>
      )}
    </div>
  );
}

/** For the Pre-IELTS home page: two ways to begin, or the student's level and next unit. */
export function PreStart() {
  const id = useCheckLevel();
  const progress = useProgress();
  const level = id ? getPreLevel(id)! : begunLevel(progress);
  if (!level) {
    return (
      <StartChoice
        test={{ title: "Find your level", text: "Answer 20 questions in about 10 minutes, and we show you where to start.", href: "/pre-ielts/check", action: "Take the placement test" }}
        choose={{ title: "Choose your level", text: "Do you know your level already? Pick A2, B1 or Bridge to IELTS and begin.", href: "#levels", action: "See the levels" }}
      />
    );
  }
  const units = levelUnits(level.stage);
  const left = units.filter((u) => {
    const p = preUnitProgress(progress, u);
    return p.done < p.total;
  });
  const next = left.at(0);
  const up = PRE_LEVELS.find((l) => l.stage === level.stage + 1);
  const finished = units.length - left.length;
  return (
    <StartCard
      label={level.id === "bridge" ? "You are at the Bridge to IELTS" : id ? `Your level is ${level.name}` : `You are learning at ${level.name}`}
      title={next ? `Next: Unit ${next.number}: ${next.name}` : `You have finished every ${level.name} unit`}
      bar={finished / units.length}
      text={`${finished} of ${units.length} units finished`}
      href={next ? `/pre-ielts/${next.slug}` : up ? preLevelHref(up.id) : "/start"}
      action={next ? `${preUnitProgress(progress, next).done ? "Go to" : "Start"} Unit ${next.number}` : up ? `Go on to ${up.name}` : "Find your IELTS level"}
    >
      <p>Not the right level? <Link href="/pre-ielts/check">Take the placement test{id && " again"}</Link></p>
    </StartCard>
  );
}
