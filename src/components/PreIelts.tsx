"use client";

import Link from "next/link";
import { useState } from "react";
import { PRE_GRAMMAR } from "@/content/pre-grammar";
import { itemSegment, modelSegmentId, PRE_UNITS, preKey, preSet, setSegmentId, type PreProduce, type PreSetId, type PreUnit, type Timeline } from "@/content/pre-ielts";
import { Scene } from "@/content/scenes";
import { hasRecording, useWordPlayer } from "./WordPlayer";
import { CONSONANTS, plainWord, VOWELS, wordParts, type Sound } from "@/content/sounds";
import { levelAdvice, levelOf, levelUnits, nextPreUnit, PRE_LEVELS, PRE_SKILLS, PRE_STEPS, preLevelHref, preVocabHref, preSetProgress, preStepHref, preSummary, preUnitProgress, skillTitle } from "@/lib/pre-ielts";
import { EMPTY_LESSON, recordLevelCheck, useProgress, type ProgressState } from "@/lib/progress";
import { useCheckLevel } from "@/lib/pre-check";
import { AudioClip } from "./Audio";
import { ChineseSwitch, Ins, PageTitle, Zh, ZhCard, ZhGroup } from "./Chinese";
import { ChineseHelp } from "./ChineseHelp";
import { StepBar } from "./Jae";
import { DrillSet } from "./LevelPractice";
import { WordCards } from "./PreWords";
import { WritingVisual } from "./WritingVisual";

function unitStatus(progress: ProgressState, unit: PreUnit) {
  const p = preUnitProgress(progress, unit);
  if (p.done >= p.total) return { ok: true, label: `Finished · ${p.first} of ${p.total} right first time` };
  return { ok: false, label: p.done ? `In progress · ${p.done} of ${p.total} questions` : `${p.total} questions · not started` };
}

/** The levels, as cards. A level with no units yet is shown but can't be opened. */
export function PreLevelCards() {
  const progress = useProgress();
  const suggested = useCheckLevel();
  return (
    <div className="jtiles">
      {PRE_LEVELS.map((l) => {
        const units = levelUnits(l.stage);
        const { done, total } = preSummary(progress, units).units;
        const inside = (
          <>
            <span className="lvlrow"><span className="lvlname">{l.name}</span>{suggested === l.id && <span className="lvlpick">Suggested for you</span>}</span>
            <span><b>{l.title}</b><Zh en={l.title} /></span>
            <span className="muted">{l.about}<Zh en={l.about} /></span>
            <span><b className="pick">Choose this if:</b> {l.choose}<Zh en={l.choose} lead="適合你，如果：" /></span>
            <span className={`st ${total && done === total ? "ok" : ""}`}>{total ? `${done} of ${total} units finished` : "Coming later"}</span>
          </>
        );
        return <ZhCard key={l.id}>{units.length ? <Link href={preLevelHref(l.id)} className="jtile level">{inside}</Link> : <div className="jtile level later">{inside}</div>}</ZhCard>;
      })}
    </div>
  );
}

/** The units of one stage, as cards. */
export function PreUnitList({ stage }: { stage: PreUnit["stage"] }) {
  const progress = useProgress();
  return (
    <ol className="path">
      {levelUnits(stage).map((u) => {
        const s = unitStatus(progress, u);
        return (
          <ChineseHelp key={u.slug} slug={u.slug}><ZhCard as="li">
            <Link href={`/pre-ielts/${u.slug}`} className="pathcard">
              <span className="step">{s.ok ? "✓" : u.number}</span>
              <span>
                <span className="nm">{u.name}<span className="lvl-chip">{u.topic}</span></span>
                <Zh en={u.name} />
                <span className="jsum">{u.summary}<Zh en={u.summary} /></span>
                <span className={`st ${s.ok ? "ok" : ""}`}>{PRE_STEPS.length} steps · {s.label}</span>
              </span>
            </Link>
          </ZhCard></ChineseHelp>
        );
      })}
    </ol>
  );
}

/** The units, each linking straight to its step for one skill. */
export function PreSkillUnits({ skill }: { skill: (typeof PRE_SKILLS)[number]["id"] }) {
  const progress = useProgress();
  return PRE_LEVELS.filter((l) => levelUnits(l.stage).length).map((l) => (
    <section key={l.id}>
      <h2>{l.name}</h2><Zh en={l.title} />
      <ol className="path level">
        {levelUnits(l.stage).map((u) => {
          const set = PRE_STEPS.find((s) => s.id === skill)?.set;
          const p = set && preSetProgress(progress, u, set);
          const done = Boolean(p && p.done >= p.total);
          return (
            <ChineseHelp key={u.slug} slug={u.slug}><ZhCard as="li">
              <Link href={preStepHref(u, skill)} className="pathcard">
                <span className="step">{done ? "✓" : u.number}</span>
                <span>
                  <span className="nm">{skillTitle(u, skill)}</span>
                  {skill === "sounds" && !u.sounds.title ? <Zh zh={`${plainWord(u.sounds.keyWord)} 裏的音：/${u.sounds.ipa}/`} /> : <Zh en={skillTitle(u, skill)} />}
                  <span className="jsum">Unit {u.number}: {u.name}</span>
                  <span className={`st ${done ? "ok" : ""}`}>{p ? `${p.done} of ${p.total} questions done` : "Not marked · with a model answer"}</span>
                </span>
              </Link>
            </ZhCard></ChineseHelp>
          );
        })}
      </ol>
    </section>
  ));
}

/** A word with the letters that make the sound picked out. */
function MarkedWord({ word }: { word: string }) {
  return <>{wordParts(word).map((p, i) => (p.on ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))}</>;
}

/** Words to tap and hear. */
function WordChips({ words, player }: { words: string[]; player: ReturnType<typeof useWordPlayer> }) {
  return (
    <ul className="sndwords">
      {words.map((w) => (
        <li key={w}>
          <button type="button" className={player.playing === w ? "on" : ""} aria-label={`Listen to ${plainWord(w)}`} disabled={!hasRecording(w)} onClick={() => void player.play(w)}>
            <MarkedWord word={w} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function SoundsIntro({ unit }: { unit: PreUnit }) {
  const s = unit.sounds;
  const player = useWordPlayer();
  return (
    <>
      <section>
        {s.title ? (
          <>
            <h2>{s.title}</h2><Zh en={s.title} />
            <div className="sndhead long">
              <span className="ipa"><MarkedWord word={s.keyWord} /></span>
              <p>{s.how}<Zh en={s.how} /></p>
            </div>
            <Ins text="Tap each one. Listen and say it, and look at the yellow letters." />
          </>
        ) : (
          <>
            <h2>One sound, many spellings</h2><Zh zh="一個音，多種拼法" />
            <div className="sndhead">
              <span className="ipa">/{s.ipa}/</span>
              <p>The sound in <b><MarkedWord word={s.keyWord} /></b>. {s.how}<Zh en={s.how} /></p>
            </div>
            <Ins text="Tap each word. Listen, say it, and look at the yellow letters: they all make the same sound." />
          </>
        )}
        <div className="sndrows">
          {s.spellings.map((g) => (
            <div key={g.letters}><b>{g.letters}</b><WordChips words={g.words} player={player} /></div>
          ))}
        </div>
        <p className="trap"><b>Watch out:</b> {s.watchOut}<Zh en={s.watchOut} /></p>
        <p><Link href="/pre-ielts/sound-chart">See all 44 sounds of English</Link></p>
      </section>
      {[s.extra, ...(s.more ? [s.more] : [])].map((x) => (
        <section key={x.title}>
          <ZhGroup><h2>{x.title}</h2><Zh en={x.title} head />
          <p>{x.rule}<Zh en={x.rule} /></p></ZhGroup>
          <div className="sndrows wide">
            {x.groups.map((g) => (
              <div key={g.name}><b>{g.name}</b><WordChips words={g.words} player={player} /></div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function SoundCard({ sound }: { sound: Sound }) {
  const player = useWordPlayer();
  return (
    <li>
      <span className="ipa">/{sound.ipa}/</span>
      <WordChips words={sound.words} player={player} />
    </li>
  );
}

/** Every sound of English with common spellings. */
export function SoundChart() {
  return (
    <>
      {[{ name: "Vowel sounds", zh: "母音", sounds: VOWELS }, { name: "Consonant sounds", zh: "子音", sounds: CONSONANTS }].map((g) => (
        <section key={g.name}>
          <h2>{g.name} ({g.sounds.length})</h2><Zh zh={`${g.zh}（${g.sounds.length} 個）`} />
          <ul className="sndchart">{g.sounds.map((s) => <SoundCard key={s.id} sound={s} />)}</ul>
        </section>
      ))}
    </>
  );
}

const STEPS_NOTE = `There are ${PRE_STEPS.length} steps. You do not have to finish them in one day: two or three short visits work well.`;

function WordsStep({ unit }: { unit: PreUnit }) {
  return (
    <>
      <section>
        <ZhGroup><h2>In this unit</h2><Zh zh="這個單元會學到" head />
        <ul className="tips">{unit.goals.map((g) => <li key={g}>{g}<Zh en={g} /></li>)}</ul>
        <p className="note">{STEPS_NOTE}<Zh en={STEPS_NOTE} /></p></ZhGroup>
      </section>
      <section>
        <ZhGroup><h2>About you</h2><Zh zh="關於你" head />
        <Ins text="Think about these questions, or ask a friend. Use any words you know." /></ZhGroup>
        <ul className="tips">{unit.aboutYou.map((q) => <li key={q}>{q}</li>)}</ul>
      </section>
      <section>
        <ZhGroup><h2>Words</h2><Zh zh="生字" head />
        <Ins text="Listen to each word and say it. Then read the example." /></ZhGroup>
        <WordCards unit={unit} />
        <p><Link href={preVocabHref(levelOf(unit).id)}>Revise all the {levelOf(unit).name} words, and practise their spelling</Link></p>
      </section>
      {unit.focus && (
        <section>
          <ZhGroup><h2>{unit.focus.title}</h2><Zh en={unit.focus.title} head />
          <p>{unit.focus.text}<Zh en={unit.focus.text} /></p>
          {unit.focus.visual && <WritingVisual visual={unit.focus.visual} big />}
          <ol className="prefocus">
            {unit.focus.steps.map((s) => <li key={s.name}><span><b>{s.name}</b><Zh en={s.name} /></span><span>{s.text}<Zh en={s.text} /></span><i>{s.example}</i></li>)}
          </ol></ZhGroup>
          {unit.focus.together && <><h3 className="sub3">Now put it together</h3><Zh zh="現在合起來" /><div className="extract">{unit.focus.together}</div></>}
        </section>
      )}
      <section>
        <ZhGroup><h2>Real life: {unit.realLife.title}</h2><Zh en={unit.realLife.title} lead="生活英文：" head />
        <div className="lvl-tips"><p>{unit.realLife.text}<Zh en={unit.realLife.text} /></p></div></ZhGroup>
      </section>
    </>
  );
}

/** A tense on a line from past to future. */
function TimelineFigure({ t }: { t: Timeline }) {
  const x = (at: number) => 14 + at * 3.32;
  return (
    <figure className="tline">
      <b>{t.sentence}</b>
      <svg viewBox="0 0 360 104" aria-hidden="true">
        <path d="M8 58h340M340 51l9 7-9 7" className="axis" />
        <path d="M180 34v48" className="nowline" />
        <text x={180} y={98} className="now">Now</text>
        <text x={8} y={98} className="end">Past</text>
        <text x={350} y={98} className="end last">Future</text>
        {t.bar && (
          <>
            <rect x={x(t.bar.from)} y={50} width={x(t.bar.to) - x(t.bar.from)} height={16} rx={8} className="bar" />
            <text x={(x(t.bar.from) + x(t.bar.to)) / 2} y={24} className="lab">{t.bar.label}</text>
          </>
        )}
        {t.dots?.map((d) => (
          <g key={d.at} className={d.other ? "other" : ""}>
            <circle cx={x(d.at)} cy={58} r={d.other ? 11 : 9} className="dot" />
            {d.label && <text x={x(d.at)} y={d.other ? 24 : 40} className="lab">{d.label}</text>}
          </g>
        ))}
      </svg>
      <figcaption>{t.note}<Zh en={t.note} /></figcaption>
    </figure>
  );
}

function GrammarPoints({ unit }: { unit: PreUnit }) {
  return (
    <div className="crit4 two">
      {unit.grammar.points.map((p) => (
        <div key={p.name}>
          <ZhGroup><div><b>{p.name}</b><Zh en={p.name} head /></div>
          <span>{p.rule}<Zh en={p.rule} /></span></ZhGroup>
          {p.timelines?.map((t) => <TimelineFigure key={t.sentence} t={t} />)}
          <ul className="egs">{p.examples.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function GrammarMistakes({ unit }: { unit: PreUnit }) {
  return (
    <ul className="fixes">
      {unit.grammar.mistakes.map((m) => (
        <li key={m.wrong}>
          <p><span className="sr-only">Wrong: </span><del>{m.wrong}</del></p>
          <p><span className="sr-only">Right: </span><ins>{m.right}</ins></p>
          <p className="muted">{m.why}<Zh en={m.why} /></p>
        </li>
      ))}
    </ul>
  );
}

function GrammarIntro({ unit }: { unit: PreUnit }) {
  return (
    <>
      <section>
        <h2>{unit.grammar.title}</h2><Zh en={unit.grammar.title} />
        <GrammarPoints unit={unit} />
      </section>
      <section>
        <h2>Common mistakes</h2><Zh zh="常見錯誤" />
        <GrammarMistakes unit={unit} />
      </section>
      <p><Link href="/pre-ielts/grammar/topics">See all the grammar in one place</Link></p>
    </>
  );
}

/** The top of the grammar page, with the choice of how to list it. Each view has its own address, so Back returns to it. */
const GRAMMAR_INTRO = {
  unit: "Learn the grammar step by step, in the order of the units. Do the unit's words first if the topic is new.",
  topic: "Revise one grammar topic at a time. Open a point to see the rules, examples and common mistakes, then practise it in its unit.",
};

export function PreGrammarHead({ view }: { view: "unit" | "topic" }) {
  return (
    <section className="intro">
      <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link></p>
      <ZhGroup><PageTitle en="Grammar">Grammar</PageTitle>
      <p>{GRAMMAR_INTRO[view]}<Zh en={GRAMMAR_INTRO[view]} /></p></ZhGroup>
      <nav className="settabs" aria-label="Show the grammar">
        <Link href="/pre-ielts/grammar" className="btn" aria-current={view === "unit" ? "page" : undefined}>By unit</Link>
        <Link href="/pre-ielts/grammar/topics" className="btn" aria-current={view === "topic" ? "page" : undefined}>By topic</Link>
      </nav>
    </section>
  );
}

/** The grammar of every unit, by topic. Each point opens in place, and links to its practice. */
export function PreGrammarRevision() {
  const progress = useProgress();
  return (
    <>
      <nav className="gjump" aria-label="Grammar topics">
        {PRE_GRAMMAR.map((t) => <a key={t.id} href={`#${t.id}`}>{t.title}</a>)}
      </nav>
      {PRE_GRAMMAR.map((t) => (
        <section key={t.id} id={t.id} className="gtopic">
          <ZhGroup><h2>{t.title}</h2><Zh en={t.title} head />
          <p>{t.blurb}<Zh en={t.blurb} /></p></ZhGroup>
          {PRE_UNITS.filter((u) => t.units.includes(u.number)).map((u) => {
            const p = preSetProgress(progress, u, "grammar");
            return (
              <ChineseHelp key={u.slug} slug={u.slug}><ZhCard>
              <details className="grev">
                <summary>
                  <b>{u.grammar.title}</b>
                  <span className="lvl-chip">{levelOf(u).name}</span>
                  <Zh en={u.grammar.title} />
                  <span className={`st ${p.done >= p.total ? "ok" : ""}`}>{p.done >= p.total ? `✓ Practised · ${p.first} of ${p.total} right first time` : p.done ? `${p.done} of ${p.total} questions done` : "Not practised yet"}</span>
                </summary>
                <ChineseHelp slug={u.slug}>
                  <GrammarPoints unit={u} />
                  <h3 className="sub3">Common mistakes</h3><Zh zh="常見錯誤" />
                  <GrammarMistakes unit={u} />
                </ChineseHelp>
                <p className="gmore"><Link className="btn primary" href={preStepHref(u, "grammar")}>Practise in Unit {u.number}: {u.name}</Link></p>
              </details>
              </ZhCard></ChineseHelp>
            );
          })}
        </section>
      ))}
    </>
  );
}

/** The Chinese of the set titles that are the same in every unit. */
const SET_TITLES_ZH: Partial<Record<PreSetId, string>> = { sounds: "練習", grammar: "練習", quiz: "單元小測" };

const SET_TITLES: Record<PreSetId, (unit: PreUnit) => string> = {
  sounds: () => "Practise",
  grammar: () => "Practise",
  reading: (u) => u.reading.title,
  listening: (u) => u.listening.title,
  quiz: () => "Unit quiz",
};

function CheckedSet({ unit, id }: { unit: PreUnit; id: PreSetId }) {
  const key = preKey(unit.slug, id);
  const all = useProgress();
  const p = preSetProgress(all, unit, id);
  const set = preSet(unit, id);
  return (
    <section className="levels">
      <h2>{SET_TITLES[id](unit)}</h2><Zh en={SET_TITLES[id](unit)} zh={SET_TITLES_ZH[id]} />
      {set.texts?.filter((t) => t.text).map((t) => (
        <div className={`extract ${t.scene ? "scened" : ""}`} key={t.title}>
          {t.scene && <Scene id={t.scene} />}
          <span><b className="jtitle">{t.title}</b>{t.text}</span>
        </div>
      ))}
      {set.texts?.map((t) => t.visual && <WritingVisual key={t.title} visual={t.visual} big />)}
      <DrillSet
        key={key}
        id={key}
        type={set.type}
        items={set.items}
        instructions={set.instructions}
        note={(en) => <Zh en={en} />}
        options={set.options}
        showOptions={set.showOptions}
        audio={set.recording && { id: setSegmentId(unit.slug, id), ...set.recording }}
        itemScene={(i) => {
          const { scene } = set.items[i];
          return scene && <Scene id={scene} />;
        }}
        itemAudio={(i) => itemSegment(unit.slug, id, set.items[i], i)}
        progress={all.levels?.[key] ?? EMPTY_LESSON}
        record={(i, v, ok) => recordLevelCheck(key, i, v, ok)}
      />
      <p className={`status ${p.done === p.total ? "ok" : ""}`}>
        {!p.done ? `${p.total} questions · not started` : p.done < p.total ? `${p.done} of ${p.total} done` : `Done · ${p.first} of ${p.total} right first time.`}
      </p>
    </section>
  );
}

function MessageBox({ min }: { min: number }) {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="jopen">
      <textarea aria-label="Your message" rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write here. It is not saved or marked." />
      <p className={`note ${words >= min ? "okc" : ""}`}>{words} words{words < min ? ` · ${min - words} more to reach ${min}` : " · long enough"}</p>
    </div>
  );
}

function ProduceStep({ unit, produce }: { unit: PreUnit; produce: PreProduce }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <section>
        <ZhGroup><h2>{produce.title}</h2><Zh en={produce.title} head />
        <p>{produce.task}<Zh en={produce.task} /></p>
        {produce.pictures && <div className="prestory">{produce.pictures.map((id) => <Scene id={id} key={id} />)}</div>}
        {produce.visual && <WritingVisual visual={produce.visual} big />}
        <ul className="tips">{produce.points.map((x) => <li key={x}>{x}<Zh en={x} /></li>)}</ul></ZhGroup>
        <h3 className="sub3">Useful phrases</h3><Zh zh="常用句子" />
        <ul className="prephrases">{produce.phrases.map((x) => <li key={x}>{x}</li>)}</ul>
        {produce.minWords && <MessageBox min={produce.minWords} />}
      </section>
      <section>
        <ZhGroup><h2>Model answer</h2><Zh zh="示範答案" head />
        <Ins text="Try the task yourself first. Then compare." /></ZhGroup>
        <button type="button" className="btn" aria-expanded={shown} onClick={() => setShown((s) => !s)}>{shown ? "Hide the model answer" : "Show the model answer"}</button>
        {shown && (
          <div className="premodel">
            {produce.modelRecording && <AudioClip id={modelSegmentId(unit.slug)} {...produce.modelRecording} label="model answer" />}
            <div className="extract">{produce.model}</div>
            <ZhGroup><h3 className="sub3">Why it works</h3><Zh zh="好在哪裏" head />
            <ul className="tips">{produce.modelNotes.map((n) => <li key={n}>{n}<Zh en={n} /></li>)}</ul></ZhGroup>
          </div>
        )}
      </section>
      <section>
        <ZhGroup><h2>Check your work</h2><Zh zh="檢查自己的作答" head />
        <ul className="prechecks">
          {produce.checklist.map((c) => <li key={c}><label><input type="checkbox" /> <span>{c}</span></label><Zh en={c} /></li>)}
        </ul></ZhGroup>
      </section>
    </>
  );
}

const MOVE_TEXT = {
  up: "You got every quiz question right first time. If the rest of this unit was easy too, you can go up a level. If not, carry on here.",
  back: "That's fine. The level below will help you to build a strong base, and you can come back here later.",
};

/** After the first unit of a level: a way to change level if it was very easy or too hard. */
function LevelMove({ unit }: { unit: PreUnit }) {
  const advice = levelAdvice(useProgress(), unit);
  if (!advice) return null;
  return (
    <div className="lvl-tips lvlmove">
      <p>
        <b>{advice.move === "up" ? "Was that easy?" : "Was that too hard?"}</b> {MOVE_TEXT[advice.move]}<Zh en={MOVE_TEXT[advice.move]} />
      </p>
      <p><Link className="btn" href={advice.href}>{advice.label}</Link></p>
    </div>
  );
}

/** One step of a unit, with the step bar above and the next step below. */
export function PreUnitStepView({ unit, stepId }: { unit: PreUnit; stepId: string }) {
  const progress = useProgress();
  const steps = PRE_STEPS;
  const i = Math.max(0, steps.findIndex((s) => s.id === stepId));
  const step = steps[i];
  const prev = steps[i - 1];
  const next = steps[i + 1];
  const after = nextPreUnit(unit);
  const s = unitStatus(progress, unit);
  return (
    <ChineseHelp slug={unit.slug}>
    <article className="lesson jae">
      <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link> · <Link href={preLevelHref(levelOf(unit).id)}>{levelOf(unit).name}</Link> · Unit {unit.number}</p>
      <h1>{unit.name}</h1><Zh en={unit.name} />
      <div className="unitbar">
        <p className={`status ${s.ok ? "ok" : ""}`}>{s.label}</p>
        <ChineseSwitch />
      </div>
      <StepBar
        items={steps.map((st) => {
          const p = st.set && preSetProgress(progress, unit, st.set);
          return { id: st.id, name: st.name, href: preStepHref(unit, st.id), done: Boolean(p && p.done >= p.total), current: st.id === step.id };
        })}
      />

      {step.id === "words" && <WordsStep unit={unit} />}
      {step.id === "sounds" && <SoundsIntro unit={unit} />}
      {step.id === "grammar" && <GrammarIntro unit={unit} />}
      {step.set && <CheckedSet unit={unit} id={step.set} />}
      {(step.id === "speaking" || step.id === "writing") && <ProduceStep key={step.id} unit={unit} produce={unit[step.id]} />}

      {step.id === "quiz" && <LevelMove unit={unit} />}
      {step.id === "quiz" && unit.leadsTo && <div className="lvl-tips"><p><b>Ready for more?</b> This unit leads to <Link href={unit.leadsTo.href}>{unit.leadsTo.label}</Link>. It is harder, so {after ? "finish the bridge units first if you like" : "take the IELTS placement test first if you like"}.<Zh zh={`這個單元之後，可以學習 IELTS 的 ${unit.leadsTo.label}。內容較難，${after ? "可以先完成其餘的 Bridge 單元" : "可以先做 IELTS 分級測試"}。`} /></p></div>}

      <div className="next">
        <p>{next ? <b>Next: {next.name}.</b> : after ? <><b>Next unit:</b> {after.name}.</> : <><b>That is the last unit. Well done!</b> Now find out where to start in IELTS. The IELTS placement test takes about 15 minutes.<Zh zh="這是最後一個單元，做得好！現在看看應該從哪裏開始學習 IELTS。IELTS 分級測試大約需要 15 分鐘。" /></>}</p>
        {prev && <Link className="btn" href={preStepHref(unit, prev.id)}>Back: {prev.name}</Link>}
        {next ? (
          <Link className="btn primary" href={preStepHref(unit, next.id)}>Next: {next.name}</Link>
        ) : after ? (
          <Link className="btn primary" href={`/pre-ielts/${after.slug}`}>Start Unit {after.number}</Link>
        ) : (
          <Link className="btn primary" href="/start">Take the IELTS placement test</Link>
        )}
      </div>
    </article>
    </ChineseHelp>
  );
}
