"use client";

import Link from "next/link";
import type { PreUnit } from "@/content/pre-ielts";
import { PRE_ACADEMIC, PRE_SPELLING, preAcademicKey, preSpellingKey, wordQuiz, wordQuizKey } from "@/content/pre-words";
import { useCheckLevel } from "@/lib/pre-check";
import { levelOf, levelUnits, PRE_LEVELS, preStepHref, preVocabHref } from "@/lib/pre-ielts";
import { lessonStatus, useProgress } from "@/lib/progress";
import { Ins, PageTitle, Zh, ZhCard, ZhGroup } from "./Chinese";
import { ChineseHelp } from "./ChineseHelp";
import { hasRecording, SayButton, useWordPlayer } from "./WordPlayer";
import { AcademicSets, PartCard, PracticeSet, SpellingSets, type SetInfo } from "./WordSets";

type PreLevel = (typeof PRE_LEVELS)[number];

const wordInfo = (unit: PreUnit): SetInfo => ({ key: wordQuizKey(unit), name: unit.topic, length: wordQuiz(unit).length });
const bankInfo = (level: PreLevel): SetInfo[] => levelUnits(level.stage).map(wordInfo);
const spellingInfo = (level: PreLevel): SetInfo[] => PRE_SPELLING[level.id].map((s) => ({ key: preSpellingKey(level.id, s.slug), name: s.name, length: s.words.length }));
const ACADEMIC_INFO: SetInfo[] = PRE_ACADEMIC.map((s) => ({ key: preAcademicKey(s.slug), name: s.name, length: s.quiz.length }));

const wordCount = (level: PreLevel) => levelUnits(level.stage).reduce((n, u) => n + u.words.length, 0);
const spellingCount = (level: PreLevel) => PRE_SPELLING[level.id].reduce((n, s) => n + s.words.length, 0);
const academicCount = PRE_ACADEMIC.reduce((n, s) => n + s.words.length, 0);

/** Bridge is the only level that is ready for academic words. */
export const hasAcademic = (level: PreLevel) => level.id === "bridge";

/** The three levels of vocabulary, as cards. */
export function PreVocabLevels() {
  const levels = useProgress().levels;
  const suggested = useCheckLevel();
  return (
    <div className="jtiles fit">
      {PRE_LEVELS.map((l) => {
        const sets = [...bankInfo(l), ...spellingInfo(l), ...(hasAcademic(l) ? ACADEMIC_INFO : [])];
        const done = sets.filter((s) => lessonStatus(levels?.[s.key], s.length).practised).length;
        return (
          <ZhCard key={l.id}><Link href={preVocabHref(l.id)} className="jtile level">
            <span className="lvlrow"><span className="lvlname">{l.name}</span>{suggested === l.id && <span className="lvlpick">Suggested for you</span>}</span>
            <span><b>{l.title}</b><Zh en={l.title} /></span>
            <span className="muted">{wordCount(l)} words in {levelUnits(l.stage).length} topics, and {spellingCount(l)} words to hear and spell{hasAcademic(l) ? `. Also your first ${academicCount} academic words` : ""}.<Zh zh={`${levelUnits(l.stage).length} 個題目共 ${wordCount(l)} 個生字，另有 ${spellingCount(l)} 個字練習聆聽和拼寫${hasAcademic(l) ? `，以及最初要學的 ${academicCount} 個學術生字` : ""}。`} /></span>
            <span><b className="pick">Choose this if:</b> {l.choose}<Zh en={l.choose} lead="適合你，如果：" /></span>
            <span className={`st ${done === sets.length ? "ok" : ""}`}>{done} of {sets.length} sets done</span>
          </Link></ZhCard>
        );
      })}
    </div>
  );
}

/** One level: spelling, academic words for Bridge, and the word bank by topic. */
export function PreVocabLevel({ levelId }: { levelId: string }) {
  const level = PRE_LEVELS.find((l) => l.id === levelId)!;
  const levels = useProgress().levels;
  return (
    <>
      <section>
        <h2>Practise</h2><Zh zh="練習" />
        <ul className="path">
          <PartCard href={preVocabHref(level.id, "spelling")} step="✎" name="Spelling" chip={level.name} what={`Hear and type ${spellingCount(level)} words from the ${level.name} units`} zh={`聆聽並拼寫 ${spellingCount(level)} 個 ${level.name} 單元的生字`} sets={spellingInfo(level)} />
          {hasAcademic(level) && (
            <PartCard href={preVocabHref(level.id, "academic-words")} step="A" name="First academic words" chip={level.name} what={`${academicCount} words to get you ready for IELTS`} zh={`最初要學的 ${academicCount} 個學術生字，為 IELTS 作準備`} sets={ACADEMIC_INFO} />
          )}
        </ul>
      </section>
      <section>
        <ZhGroup><h2>Word bank</h2><Zh zh="生字庫" head />
        <p className="ins">{wordCount(level)} words, by topic. Listen, read the meaning and the example, then do a quick quiz.<Zh zh={`按題目分類，共 ${wordCount(level)} 個生字。聆聽讀音，閱讀意思和例句，然後做一個小測。`} /></p></ZhGroup>
        <ul className="path">
          {levelUnits(level.stage).map((u) => {
            const info = wordInfo(u);
            const p = levels?.[info.key];
            const done = Math.min(Object.keys(p?.ok ?? {}).length, info.length);
            const ok = done >= info.length;
            return (
              <ChineseHelp key={u.slug} slug={u.slug}><ZhCard as="li">
                <Link href={preVocabHref(level.id, u.slug)} className="pathcard">
                  <span className="step">{ok ? "✓" : u.number}</span>
                  <span>
                    <span className="nm">{u.topic}</span>
                    <Zh en={u.topic} />
                    <span className="jsum">{u.words.slice(0, 4).map((w) => w.word).join(", ")} and {u.words.length - 4} more</span>
                    <span className={`st ${ok ? "ok" : ""}`}>{done ? `${done} of ${info.length} questions done` : `${u.words.length} words · ${info.length} questions`}</span>
                  </span>
                </Link>
              </ZhCard></ChineseHelp>
            );
          })}
        </ul>
      </section>
    </>
  );
}

function Crumb({ level }: { level: PreLevel }) {
  return <><Link href="/pre-ielts">Pre-IELTS</Link> · <Link href="/pre-ielts/vocabulary">Vocabulary</Link> · <Link href={preVocabHref(level.id)}>{level.name}</Link></>;
}

/** The words of one unit, to listen to, with their meanings and examples. */
export function WordCards({ unit }: { unit: PreUnit }) {
  const player = useWordPlayer();
  return (
    <ul className="prewords">
      {unit.words.map((w) => (
        <li key={w.word}>
          {hasRecording(w.word) && (
            <SayButton label={`Listen to ${w.word}`} on={player.playing === w.word} onClick={() => void player.play(w.word)} />
          )}
          <div>
            <b>{w.word}</b>
            <span>{w.meaning}</span>
            <i>{w.example}</i>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** One topic of the word bank. */
export function PreTopicWords({ unit }: { unit: PreUnit }) {
  const level = levelOf(unit);
  const units = levelUnits(unit.stage);
  const next = units[units.findIndex((u) => u.number === unit.number) + 1];
  return (
    <ChineseHelp slug={unit.slug}>
    <article className="lesson vocab">
      <p className="crumb"><Crumb level={level} /></p>
      <ZhGroup>
      <PageTitle en={unit.topic}>{unit.topic}</PageTitle>
      <p className="muted">{unit.words.length} {level.name} words from <Link href={preStepHref(unit, "words")}>Unit {unit.number}: {unit.name}</Link>.<Zh zh={`這 ${unit.words.length} 個 ${level.name} 生字來自單元 ${unit.number}。`} /></p>
      </ZhGroup>
      <section>
        <ZhGroup><h2>Words</h2><Zh zh="生字" head />
        <Ins text="Listen to each word and say it. Then read the example." /></ZhGroup>
        <WordCards unit={unit} />
      </section>
      <section className="levels">
        <h2>Quick quiz</h2><Zh zh="小測" />
        <PracticeSet
          info={wordInfo(unit)}
          items={wordQuiz(unit)}
          type="multiple_choice"
          instructions="Read the meaning and choose the word. Try not to look at the list above. Use the hint if you are stuck."
        />
      </section>
      <div className="next">
        <p>{next ? <><b>Next topic:</b> {next.topic}.</> : <><b>That is the last topic.</b> Now try the spelling.<Zh zh="這是最後一個題目。現在試試拼寫。" /></>}</p>
        <Link className="btn" href={preVocabHref(level.id)}>All {level.name} topics</Link>
        <Link className="btn primary" href={preVocabHref(level.id, next?.slug ?? "spelling")}>{next ? `Next: ${next.topic}` : "Go to spelling"}</Link>
      </div>
    </article>
    </ChineseHelp>
  );
}

export function PreSpelling({ levelId }: { levelId: string }) {
  const level = PRE_LEVELS.find((l) => l.id === levelId)!;
  return (
    <SpellingSets
      crumb={<Crumb level={level} />}
      title={`${level.name} spelling`}
      blurb={`These words come from the ${level.name} units. Press the yellow button to hear a word, then type it. Play it as many times as you like.`}
      zh={{ title: `${level.name} 拼寫`, blurb: `這些字來自 ${level.name} 的單元。按黃色按鈕聆聽，然後輸入英文字。可以重複播放，次數不限。` }}
      sets={PRE_SPELLING[level.id]}
      info={spellingInfo(level)}
    />
  );
}

export function PreAcademic() {
  const level = PRE_LEVELS.find((l) => l.id === "bridge")!;
  return (
    <AcademicSets
      crumb={<Crumb level={level} />}
      title="First academic words"
      blurb="You will see these words in many IELTS texts, on any topic. Start with these. The harder academic words come later, in the IELTS lessons."
      zh={{ title: "最初要學的學術生字", blurb: "無論甚麼題目，很多 IELTS 文章都會出現這些字，所以先學這一批。較難的學術生字會在 IELTS 課堂才出現。" }}
      sets={PRE_ACADEMIC}
      info={ACADEMIC_INFO}
      hear
    />
  );
}
