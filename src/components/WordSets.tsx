"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ACADEMIC_SETS, academicQuizKey, type AcademicSet } from "@/content/academic-words";
import { SPELLING_SETS, spellingItems, spellingKey, type SpellingSet } from "@/content/spelling";
import type { DrillItem } from "@/content/types";
import { EMPTY_LESSON, lessonStatus, recordLevelCheck, restartLevel, useProgress } from "@/lib/progress";
import { PageTitle, Zh, ZhCard, ZhGroup } from "./Chinese";
import { DrillSet, type DrillSetProps } from "./LevelPractice";
import { hasRecording, SayButton, useWordPlayer } from "./WordPlayer";

export type SetInfo = { key: string; name: string; length: number };

const ACADEMIC_INFO: SetInfo[] = ACADEMIC_SETS.map((s) => ({ key: academicQuizKey(s.slug), name: s.name, length: s.quiz.length }));
const SPELLING_INFO: SetInfo[] = SPELLING_SETS.map((s) => ({ key: spellingKey(s.slug), name: s.name, length: s.words.length }));

export function PartCard({ href, step, name, chip, what, zh, sets }: { href: string; step: string; name: string; chip: string; what: string; zh?: string; sets: SetInfo[] }) {
  const levels = useProgress().levels;
  const done = sets.filter((s) => lessonStatus(levels?.[s.key], s.length).practised).length;
  return (
    <ZhCard as="li">
      <Link href={href} className="pathcard">
        <span className="step">{step}</span>
        <span>
          <span className="nm">{name}<span className="lvl-chip">{chip}</span></span>
          <Zh zh={zh} />
          <span className={`st ${done === sets.length ? "ok" : ""}`}>{what} · {done} of {sets.length} sets done</span>
        </span>
      </Link>
    </ZhCard>
  );
}

const academicCount = ACADEMIC_SETS.reduce((n, s) => n + s.words.length, 0);
const spellingCount = SPELLING_SETS.reduce((n, s) => n + s.words.length, 0);

const spellingCard = (
  <PartCard href="/vocabulary/listening-spelling" step="✎" name="Listening spelling" chip="Listening" what={`Hear and type ${spellingCount} words`} sets={SPELLING_INFO} />
);

/** The two parts of the Vocabulary section that are not tied to a topic. */
export function VocabParts() {
  return (
    <ul className="path">
      <PartCard href="/vocabulary/academic-words" step="A" name="Academic words" chip="All papers" what={`${academicCount} words with phrases and quizzes`} sets={ACADEMIC_INFO} />
      {spellingCard}
    </ul>
  );
}

/** The link to spelling practice on the Listening page. */
export function SpellingCard() {
  return <ul className="path">{spellingCard}</ul>;
}

/** One menu for every set: dozens of buttons would fill a phone screen. */
function SetPicker({ sets, active, onChoose }: { sets: SetInfo[]; active: number; onChoose: (i: number) => void }) {
  const levels = useProgress().levels;
  const isDone = (s: SetInfo) => lessonStatus(levels?.[s.key], s.length).practised;
  return (
    <div className="setpick">
      <label>
        <b>Choose a set</b>
        <select value={active} onChange={(e) => onChoose(Number(e.target.value))}>
          {sets.map((s, i) => <option key={s.key} value={i}>{i + 1}. {s.name}{isDone(s) ? " ✓ done" : ""}</option>)}
        </select>
      </label>
      <span className="status">{sets.filter(isDone).length} of {sets.length} sets done</span>
    </div>
  );
}

/** One checked set, its result, and the way on. */
export function PracticeSet({ info, items, next, onNext, ...drill }: {
  info: SetInfo;
  items: DrillItem[];
  /** The set to go on to, when the page does not have its own way on. */
  next?: SetInfo;
  onNext?: () => void;
} & Pick<DrillSetProps, "type" | "instructions" | "itemLead" | "retryText">) {
  const progress = useProgress().levels?.[info.key] ?? EMPTY_LESSON;
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;
  const finished = done >= items.length;
  return (
    <>
      <DrillSet
        {...drill}
        key={`${info.key}:${progress.round ?? 0}`}
        id={info.key}
        items={items}
        note={(en) => <Zh en={en} />}
        progress={progress}
        record={(i, v, ok) => recordLevelCheck(info.key, i, v, ok)}
      />
      <p className={`status ${finished && first / items.length >= 0.75 ? "ok" : ""}`}>
        {!done ? `${items.length} questions · not started` : finished ? `${first} of ${items.length} right first time.` : `${done} of ${items.length} done`}
      </p>
      <div className="row start">
        {Object.keys(progress.tries).length > 0 && <button type="button" className="btn" onClick={() => restartLevel(info.key)}>Start this set again</button>}
        {next && <button type="button" className="btn primary" onClick={onNext}>Next set: {next.name}</button>}
      </div>
    </>
  );
}

/** The top of a page of sets. Pages with Chinese have the switch too. */
type PageInfo = { crumb: ReactNode; title: string; blurb: string; zh?: { title: string; blurb: string } };

function Page({ crumb, title, blurb, zh, sets, children }: PageInfo & { sets: SetInfo[]; children: (active: number, next: number, go: (i: number) => void) => ReactNode }) {
  const [active, setActive] = useState(0);
  const next = (active + 1) % sets.length;
  function go(i: number) {
    setActive(i);
    document.getElementById("sets")?.scrollIntoView();
  }
  return (
    <article className="lesson vocab">
      <p className="crumb">{crumb}</p>
      <ZhGroup>
      {zh ? <PageTitle zh={zh.title}>{title}</PageTitle> : <h1>{title}</h1>}
      <p className="muted">{blurb}<Zh zh={zh?.blurb} /></p>
      </ZhGroup>
      <div id="sets"><SetPicker sets={sets} active={active} onChoose={setActive} /></div>
      {children(active, next, go)}
    </article>
  );
}

const IELTS_CRUMB = <><Link href="/ielts">IELTS</Link> · <Link href="/vocabulary">Vocabulary</Link></>;

/** Academic words: meanings, phrases and word families, then a quiz, one set at a time. */
export function AcademicSets({ sets, info, hear, ...page }: PageInfo & { sets: AcademicSet[]; info: SetInfo[]; /** Show a button to hear each word. */ hear?: boolean }) {
  const player = useWordPlayer();
  return (
    <Page {...page} sets={info}>
      {(active, next, go) => {
        const set = sets[active];
        return (
          <>
            <section>
              <ZhGroup><h2>{set.name}</h2><Zh en={set.name} head />
              <p className="ins">{set.blurb}<Zh en={set.blurb} /></p></ZhGroup>
              <ul className="vcoll">
                {set.words.map((w) => (
                  <li key={w.word} className={hear ? "hears" : undefined}>
                    {hear && hasRecording(w.word) && <SayButton label={`Listen to ${w.word}`} on={player.playing === w.word} onClick={() => void player.play(w.word)} />}
                    <b>{w.word}</b>
                    <span className="vtag">{w.pos}</span>
                    <span className="awmean">{w.meaning}</span>
                    <span className="muted">{w.phrases.map((p) => `“${p}”`).join(" · ")}</span>
                    <span className="muted"><b>Word family:</b> {w.family}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="levels">
              <h2>Quick quiz</h2><Zh zh="小測" />
              <PracticeSet
                info={info[active]}
                items={set.quiz}
                type="multiple_choice"
                instructions="Choose the best answer, then check it. Use the hint if you are stuck."
                next={info[next]}
                onNext={() => go(next)}
              />
            </section>
          </>
        );
      }}
    </Page>
  );
}

/** Spelling practice: hear a word, type it, check it. */
export function SpellingSets({ sets, info, ...page }: PageInfo & { sets: SpellingSet[]; info: SetInfo[] }) {
  const player = useWordPlayer();
  return (
    <Page {...page} sets={info}>
      {(active, next, go) => {
        const set = sets[active];
        return (
          <section className="levels">
            <ZhGroup><h2>{set.name}</h2><Zh en={set.name} head />
            <p className="ins">{set.blurb} British and American spellings are both accepted, and capital letters do not change your result here.<Zh en={set.blurb} /><Zh zh="英式和美式拼法都可以，大小寫也不影響這裏的結果。" /></p></ZhGroup>
            <PracticeSet
              info={info[active]}
              items={spellingItems(set)}
              type="l_short_answer"
              instructions="Listen, type the word, then check it. After two tries you will see the answer and a way to remember it."
              retryText="Not quite. Listen again, or use the hint."
              itemLead={(i) => {
                const word = set.words[i].word;
                return <SayButton label={`Play word ${i + 1}`} on={player.playing === word} onClick={() => void player.play(word)} />;
              }}
              next={info[next]}
              onNext={() => go(next)}
            />
          </section>
        );
      }}
    </Page>
  );
}

/** The IELTS academic words. */
export function AcademicWordsView() {
  return (
    <AcademicSets
      crumb={IELTS_CRUMB}
      title="Academic words"
      blurb="These words are not about one topic. They appear in Reading passages, in lectures and in good essays on any subject. Learn each one in a phrase, and use only the words you are sure of."
      sets={ACADEMIC_SETS}
      info={ACADEMIC_INFO}
    />
  );
}

/** The IELTS Listening spelling. */
export function SpellingView() {
  return (
    <SpellingSets
      crumb={IELTS_CRUMB}
      title="Listening spelling"
      blurb="In the Listening test, a word spelt wrongly is marked wrong. Press the yellow button to hear a word, then type it. Play it as many times as you like."
      sets={SPELLING_SETS}
      info={SPELLING_INFO}
    />
  );
}
