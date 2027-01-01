"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CHECK_ITEMS, checkSegmentId, NOT_SURE, type CheckLevel, type CheckSkill } from "@/content/pre-check";
import { getPreUnit } from "@/content/pre-ielts";
import { zhNotes } from "@/content/pre-zh";
import { checkPart, checkResult, saveCheckLevel, SKILL_NAMES, useCheckLevel } from "@/lib/pre-check";
import { begunLevel, getPreLevel, levelUnits, PRE_LEVELS, preLevelHref, preUnitProgress } from "@/lib/pre-ielts";
import { useProgress } from "@/lib/progress";
import { AnswerInput } from "./AnswerInput";
import { AudioClip } from "./Audio";
import { Zh, ZhGroup } from "./Chinese";
import { ChineseHelp } from "./ChineseHelp";
import { StartCard, StartChoice } from "./StartHere";

type Answers = Record<number, string>;

const REASON = {
  a2: "Some everyday English still needs practice, so begin with the first unit and build it step by step.",
  b1: "Your everyday English is strong, and B1 is the right place to grow.",
  bridge: "You did well at both levels, so you can start to get ready for IELTS.",
};

const REASON_ZH = {
  a2: "有些日常英文仍需練習，所以由第一個單元開始，一步一步打好基礎。",
  b1: "你的日常英文很好，B1 是適合你繼續進步的程度。",
  bridge: "你在兩個程度都做得很好，可以開始為 IELTS 作準備。",
};

const SKILLS_ZH: Record<CheckSkill, string> = { grammar: "文法", words: "生字", reading: "閱讀", listening: "聆聽" };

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
        {done && <p className={`fb ${ok ? "ok" : "no"}`}>{ok ? "Correct." : `The answer is ${it.answer}.`} {it.why}{!ok && <> See <Link href={`/pre-ielts/${unit.slug}`}>Unit {unit.number}</Link>.</>}<Zh en={it.why} /></p>}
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
        <ZhGroup>
        <h2>{r.level === "bridge" ? "You are ready for the Bridge to IELTS" : `Your level is ${level.name}`}</h2><Zh zh={r.level === "bridge" ? "你可以開始學習 Bridge，銜接 IELTS" : `你的程度是 ${level.name}`} head />
        <p>{REASON[r.level]}<Zh zh={REASON_ZH[r.level]} /></p>
        </ZhGroup>
        <p className="checkgo"><Link className="btn primary" href={`/pre-ielts/${r.start.slug}`}>Start with Unit {r.start.number}: {r.start.name}</Link></p>
        <p>
          {r.good.length > 0 && <><b>Going well:</b> {list(r.good.map((s) => SKILL_NAMES[s]))}. </>}
          {r.weak.length > 0 && <><b>Needs work:</b> {list(r.weak.map((s) => SKILL_NAMES[s]))}.</>}
          <Zh zh={[r.good.length && `做得好：${r.good.map((s) => SKILLS_ZH[s]).join("、")}。`, r.weak.length && `需要多練習：${r.weak.map((s) => SKILLS_ZH[s]).join("、")}。`].filter(Boolean).join("")} />
        </p>
        <p className="note">You got {LEVELS.map((l) => `${r.right[l]} of ${checkPart(l).length} right at ${l.toUpperCase()}`).join(", and ")}. This is a suggestion, not a test result, and every unit is open.<Zh zh="這只是建議，不是考試成績，而且所有單元都可以使用。" /></p>
        {r.later.length > 0 && (
          <details className="checklater">
            <summary>Other units for later ({r.later.length})</summary>
            <p>These teach the questions that you missed.<Zh zh="這些是之後可以學習的其他單元，會教你答錯了的題目。" /></p>
            <ul className="tips">{r.later.map((u) => <li key={u.slug}><Link href={`/pre-ielts/${u.slug}`}>Unit {u.number}: {u.name}</Link><ChineseHelp slug={u.slug}><Zh en={u.name} /></ChineseHelp></li>)}</ul>
          </details>
        )}
        <div className="btns"><button type="button" className="btn sm" onClick={onAgain}>Do the questions again</button></div>
      </section>
      <h2>Your answers</h2><Zh zh="你的答案" />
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
        test={{ title: "Find your level", text: "Answer 20 questions in about 10 minutes, and we show you where to start.", href: "/pre-ielts/check", action: "Take the placement test", zh: { title: "找出你的程度", text: "用大約 10 分鐘回答 20 條問題，我們會告訴你從哪裏開始。" } }}
        choose={{ title: "Choose your level", text: "Do you know your level already? Pick A2, B1 or Bridge to IELTS and begin.", href: "#levels", action: "See the levels", zh: { title: "選擇你的程度", text: "已經知道自己的程度？選擇 A2、B1 或 Bridge to IELTS，馬上開始。" } }}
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
      zh={{
        label: level.id === "bridge" ? "你正在銜接 IELTS" : id ? `你的程度是 ${level.name}` : `你正在學習 ${level.name}`,
        title: next ? `下一步：${zhNotes(next.slug)[next.name]}` : `你已經完成 ${level.name} 的所有單元`,
      }}
      bar={finished / units.length}
      text={`${finished} of ${units.length} units finished`}
      href={next ? `/pre-ielts/${next.slug}` : up ? preLevelHref(up.id) : "/start"}
      action={next ? `${preUnitProgress(progress, next).done ? "Go to" : "Start"} Unit ${next.number}` : up ? `Go on to ${up.name}` : "Find your IELTS level"}
      test={{ href: "/pre-ielts/check", label: `Take the placement test${id ? " again" : ""}` }}
    />
  );
}
