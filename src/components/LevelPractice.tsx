"use client";

import Link from "next/link";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { LEVEL_INFO, LEVELS, levelKey, levelSegmentId, type BandSample, type Level, type LevelSet, type LevelTips } from "@/content/levels";
import { Diagram } from "@/content/diagrams";
import type { DrillItem, Option, QuestionType, ScriptLine, VoiceSpec } from "@/content/types";
import { gapText } from "@/content/types";
import { isCorrect } from "@/lib/scoring";
import { EMPTY_LESSON, recordLevelCheck, restartLevel, useProgress, type LessonProgress } from "@/lib/progress";
import { useLessonLevel } from "@/lib/use-level";
import { isMastered, isTooHard, type SkillName } from "@/lib/levels";
import { AnswerInput } from "./AnswerInput";
import { AudioClip } from "./Audio";

type Feedback = { kind: "ok" | "no" | "hint"; text: string; /** The part of the text that a note can explain. */ about?: string };

/** Everything a practice set needs to show its questions. */
export type DrillSetProps = {
  id: string;
  /** Answer control for every item. Writing and Speaking sets use multiple_choice. */
  type: QuestionType;
  items: DrillItem[];
  instructions: string;
  extract?: string;
  options?: Option[];
  /** Show the shared options as a box above the questions (headings, matching features). */
  showOptions?: boolean;
  diagram?: string;
  audio?: { id: string; script: ScriptLine[]; speakers: Record<string, VoiceSpec> };
  /** A recording for one question only. */
  itemAudio?: (index: number) => { id: string; script: ScriptLine[]; speakers: Record<string, VoiceSpec> } | undefined;
  /** A control before one question's text, such as a button that plays a word. */
  itemLead?: (index: number) => ReactNode;
  /** Extra help under the instructions and the feedback, such as Chinese. Gets the English it explains. */
  note?: (en: string) => ReactNode;
  /** What to say after a first wrong answer. */
  retryText?: string;
  /** A drawing beside one question's text. */
  itemScene?: (index: number) => ReactNode;
  wordLimit?: number;
  progress: LessonProgress;
  record: (index: number, value: string, correct: boolean) => LessonProgress;
  onComplete?: (p: LessonProgress) => void;
};

const PICK_FIRST = "Choose or type an answer first.";

/** A checked practice set: answer, check, hint, and the answer after two tries. */
export function DrillSet(props: DrillSetProps) {
  const { id, type, items, progress, wordLimit } = props;
  const [responses, setResponses] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Record<number, Feedback>>({});

  const retry = props.retryText ?? "Not quite. Look again, or use the hint.";

  function check(i: number) {
    const item = items[i];
    const value = responses[i] ?? progress.ok[i] ?? "";
    if (!value.trim()) {
      setFeedback((f) => ({ ...f, [i]: { kind: "hint", text: PICK_FIRST, about: PICK_FIRST } }));
      return;
    }
    const ok = isCorrect(item.answers, value, wordLimit);
    const p = props.record(i, value, ok);
    let fb: Feedback;
    if (ok) fb = { kind: "ok", text: `Correct. ${item.why}`, about: item.why };
    else if ((p.tries[i] ?? 0) >= 2) fb = { kind: "no", text: `Not this time. The answer is ${item.answers[0]}. ${item.why}`, about: item.why };
    else fb = { kind: "no", text: retry, about: retry };
    setFeedback((f) => ({ ...f, [i]: fb }));
    if (Object.keys(p.ok).length === items.length) props.onComplete?.(p);
  }

  return (
    <>
      <p className="ins">{props.instructions}{props.note?.(props.instructions)}</p>
      {props.extract && <div className="extract">{props.extract}</div>}
      {props.audio && <AudioClip id={props.audio.id} script={props.audio.script} speakers={props.audio.speakers} label="practice recording" />}
      {props.diagram && <Diagram id={props.diagram} />}
      {props.showOptions && props.options && (
        <div className="optbox">
          {props.options.map((o) => <div key={o.value}><b>{o.value}</b><span>{o.label}</span></div>)}
        </div>
      )}
      {items.map((item, i) => {
        const clip = props.itemAudio?.(i);
        const scene = props.itemScene?.(i);
        const lead = props.itemLead?.(i);
        const fb: Feedback | undefined = feedback[i] ?? (progress.ok[i] ? { kind: "ok", text: `Correct. ${item.why}`, about: item.why } : undefined);
        return (
          <div className="q" key={i}>
            <span className="n">{i + 1}</span>
            {type === "matching_headings" ? (
              <div className="extract tight">{item.prompt}</div>
            ) : (
              <span className={lead ? "t led" : "t"}>
                {lead}
                {item.extract && (scene ? <span className="extract qtext scened">{scene}<span>{item.extract}</span></span> : <span className="extract qtext">{item.extract}</span>)}
                {item.prompt}
                {gapText(type, item.tail)}
              </span>
            )}
            {clip && <div className="ctl"><AudioClip id={clip.id} script={clip.script} speakers={clip.speakers} /></div>}
            <div className="ctl">
              <AnswerInput
                id={`${id}-${i}`}
                type={type}
                options={item.options ?? props.options}
                label={`Question ${i + 1}`}
                value={responses[i] ?? progress.ok[i] ?? ""}
                onChange={(v) => setResponses((r) => ({ ...r, [i]: v }))}
              />
            </div>
            <div className="btns">
              <button type="button" className="btn sm primary" onClick={() => check(i)}>Check</button>
              <button type="button" className="btn sm" onClick={() => setFeedback((f) => ({ ...f, [i]: { kind: "hint", text: `Hint: ${item.hint}` } }))}>Hint</button>
            </div>
            <p className={`fb ${fb?.kind ?? ""}`} aria-live="polite">{fb?.text}{fb?.about && props.note?.(fb.about)}</p>
          </div>
        );
      })}
    </>
  );
}

/** Shared-option types whose options are shown as a box above the questions. */
const BOXED: QuestionType[] = ["matching_headings", "l_matching"];

/** A Core or Advanced set (or any Speaking set), saved under the lesson and level. */
export function LevelSetPractice({ slug, level, set, type }: { slug: string; level: Level; set: LevelSet; type: QuestionType }) {
  const key = levelKey(slug, level);
  const progress = useProgress().levels?.[key] ?? EMPTY_LESSON;
  return (
    <>
      <DrillSet
        key={`${key}:${progress.round ?? 0}`}
        id={`lvl-${slug}-${level}`}
        type={type}
        items={set.items}
        instructions={set.instructions}
        extract={set.extract}
        options={set.options}
        showOptions={BOXED.includes(type)}
        diagram={set.diagram}
        audio={set.script ? { id: levelSegmentId(slug, level), script: set.script, speakers: set.speakers ?? {} } : undefined}
        wordLimit={set.wordLimit}
        progress={progress}
        record={(i, v, ok) => recordLevelCheck(key, i, v, ok)}
      />
      <SetStatus progress={progress} length={set.items.length} level={level} onRestart={() => restartLevel(key)} />
    </>
  );
}

/** Opens another level of the same lesson. Set by LevelSection. */
const OpenLevel = createContext<(level: Level) => void>(() => undefined);

/** Progress line under a set, and what happens next: up a level, down a level, or the same set again. */
export function SetStatus({ progress, length, level, onRestart }: { progress: LessonProgress; length: number; level: Level; onRestart: () => void }) {
  const open = useContext(OpenLevel);
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;
  const finished = done >= length;
  const i = LEVELS.indexOf(level);
  const again = <button type="button" className="btn" onClick={onRestart}>Start this set again</button>;

  if (isMastered(progress, length)) {
    const next = LEVELS[i + 1];
    return (
      <>
        <p className="status ok">
          {first} of {length} right first time. {next ? `${LEVEL_INFO[level].name} cleared: you can move up to ${LEVEL_INFO[next].name}.` : "Advanced cleared."}
        </p>
        {next && <div className="row start"><button type="button" className="btn" onClick={() => open(next)}>Go to {LEVEL_INFO[next].name}</button></div>}
      </>
    );
  }
  const below = LEVELS[i - 1];
  if (below && isTooHard(progress, length)) {
    return (
      <div className="lvl-tips lvlmove" role="status">
        <p>
          <b>Is this level too hard?</b> That&apos;s fine. {LEVEL_INFO[below].name} practice will help you to build a strong
          base, and you can come back here later.
        </p>
        <div className="row start">
          <button type="button" className="btn primary" onClick={() => open(below)}>Go to {LEVEL_INFO[below].name}</button>
          {again}
        </div>
      </div>
    );
  }
  if (!done) return <p className="status">{length} questions · not started</p>;
  if (!finished) return <p className="status">{done} of {length} done</p>;
  return (
    <>
      <p className="status">
        {first} of {length} right first time. Aim for three quarters right first time to move up. Read the tips, then try the set again.
      </p>
      <div className="row start">{again}</div>
    </>
  );
}

/** The level picker and the tips for the chosen level. Children render the practice set. */
export function LevelSection({
  slug,
  skill,
  foundation,
  intro,
  children,
}: {
  slug: string;
  skill: SkillName;
  foundation?: { progress?: LessonProgress; length: number };
  intro?: string;
  children: (level: Level) => ReactNode;
}) {
  const advice = useLessonLevel(slug, skill, foundation);
  const [chosen, setChosen] = useState<Level | null>(null);
  const active = chosen ?? advice.level;
  const top = useRef<HTMLElement>(null);
  function openLevel(level: Level) {
    setChosen(level);
    top.current?.scrollIntoView();
  }
  return (
    <section ref={top} className="levels" aria-label="Practice by level">
      <h2>Practise at your level</h2>
      <p className="ins">{intro ?? "Every lesson has three levels. We recommend one for you, and you can open any of them."}</p>
      <p className="lvl-reason"><b>Recommended: {LEVEL_INFO[advice.level].name}.</b> {advice.reason}</p>
      <div className="ltabs" role="tablist" aria-label="Level">
        {LEVELS.map((l) => (
          <button key={l} type="button" role="tab" aria-selected={active === l} onClick={() => setChosen(l)}>
            <span className="lname">
              {LEVEL_INFO[l].name}
              {advice.mastered[l] && <span className="tick" aria-label="cleared"> ✓</span>}
            </span>
            <span className="lband">{LEVEL_INFO[l].bands}</span>
            {advice.level === l && <span className="lrec">Recommended</span>}
          </button>
        ))}
      </div>
      {/* Once the student starts a set, stay on it: a new recommendation must not swap the questions they are looking at. */}
      <div className="lpanel" role="tabpanel" onFocusCapture={() => setChosen(active)} onClickCapture={() => setChosen(active)}>
        <OpenLevel value={openLevel}>{children(active)}</OpenLevel>
      </div>
    </section>
  );
}

/** Focus line and tips at the top of a level panel. */
export function LevelTipsBox({ tips, level }: { tips: LevelTips; level: Level }) {
  return (
    <div className="lvl-tips">
      <p className="lvl-focus"><b>{LEVEL_INFO[level].name} ({LEVEL_INFO[level].bands}):</b> {tips.focus}</p>
      <ul>{tips.tips.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

/** A small label for lesson lists: the recommended level for that lesson. */
export function LevelChip({ slug, skill, foundation }: { slug: string; skill: SkillName; foundation?: { progress?: LessonProgress; length: number } }) {
  const { level } = useLessonLevel(slug, skill, foundation);
  return <span className={`lvl-chip ${level}`}>{LEVEL_INFO[level].name}</span>;
}

/** Sample answers at bands 5 to 8, one at a time, with what lifts each one. */
export function BandSamples({ samples, criteriaHref, render }: { samples: BandSample[]; criteriaHref: string; render?: (s: BandSample) => ReactNode }) {
  const [band, setBand] = useState(samples[samples.length - 1]?.band ?? 8);
  const s = samples.find((x) => x.band === band) ?? samples[0];
  return (
    <div className="bands">
      <div className="ltabs" role="tablist" aria-label="Band">
        {samples.map((x) => (
          <button key={x.band} type="button" role="tab" aria-selected={x.band === band} onClick={() => setBand(x.band)}>
            <span className="lname">Band {x.band}</span>
          </button>
        ))}
      </div>
      <div className="lpanel" role="tabpanel">
        {render ? render(s) : <div className="extract essay">{s.answer}</div>}
        <h3 className="sub3">Why it is band {s.band}</h3>
        <ul className="notes">{s.comments.map((c) => <li key={c}>{c}</li>)}</ul>
        <p className="lvl-next"><b>{s.band < 8 ? `To reach band ${s.band + 1}:` : "From band 8 to 9:"}</b> {s.next}</p>
        <p className="note"><Link href={criteriaHref}>Compare with the band criteria</Link>. Bands are estimates, written to match the criteria in our own words.</p>
      </div>
    </div>
  );
}
