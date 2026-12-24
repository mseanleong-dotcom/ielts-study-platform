"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { recordingFor } from "@/content/audio";
import { modelSegmentId, PRE_UNITS, preKey, preSet, setSegmentId, soundsSegment, wordsSegment, type PreProduce, type PreSetId, type PreUnit } from "@/content/pre-ielts";
import { CONSONANTS, plainWord, soundSegment, VOWELS, wordParts, type Sound, type WordSegment } from "@/content/sounds";
import { nextPreUnit, PRE_SKILLS, PRE_STEPS, preSetProgress, preStepHref, preUnitProgress, skillTitle } from "@/lib/pre-ielts";
import { EMPTY_LESSON, recordLevelCheck, useProgress, type ProgressState } from "@/lib/progress";
import { AudioClip } from "./Audio";
import { StepBar } from "./Jae";
import { DrillSet } from "./LevelPractice";

function unitStatus(progress: ProgressState, unit: PreUnit) {
  const p = preUnitProgress(progress, unit);
  if (p.done >= p.total) return { ok: true, label: `Finished · ${p.first} of ${p.total} right first time` };
  return { ok: false, label: p.done ? `In progress · ${p.done} of ${p.total} questions` : `${p.total} questions · not started` };
}

/** The units of one stage, as cards. */
export function PreUnitList({ stage }: { stage: PreUnit["stage"] }) {
  const progress = useProgress();
  return (
    <ol className="path">
      {PRE_UNITS.filter((u) => u.stage === stage).map((u) => {
        const s = unitStatus(progress, u);
        return (
          <li key={u.slug}>
            <Link href={`/pre-ielts/${u.slug}`} className="pathcard">
              <span className="step">{s.ok ? "✓" : u.number}</span>
              <span>
                <span className="nm">{u.name}<span className="lvl-chip">{u.topic}</span></span>
                <span className="jsum">{u.summary}</span>
                <span className={`st ${s.ok ? "ok" : ""}`}>{PRE_STEPS.length} steps · {s.label}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** The units, each linking straight to its step for one skill. */
export function PreSkillUnits({ skill }: { skill: (typeof PRE_SKILLS)[number]["id"] }) {
  const progress = useProgress();
  return (
    <ol className="path">
      {PRE_UNITS.map((u) => {
        const set = PRE_STEPS.find((s) => s.id === skill)?.set;
        const p = set && preSetProgress(progress, u, set);
        const done = Boolean(p && p.done >= p.total);
        return (
          <li key={u.slug}>
            <Link href={preStepHref(u, skill)} className="pathcard">
              <span className="step">{done ? "✓" : u.number}</span>
              <span>
                <span className="nm">{skillTitle(u, skill)}</span>
                <span className="jsum">Stage {u.stage} · Unit {u.number}: {u.name}</span>
                <span className={`st ${done ? "ok" : ""}`}>{p ? `${p.done} of ${p.total} questions done` : "Not marked · with a model answer"}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Plays one line of a recording at a time. */
function useLinePlayer(segment: WordSegment) {
  const rec = recordingFor(segment);
  const audio = useRef<HTMLAudioElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    audio.current?.pause();
  };
  useEffect(() => stop, []);

  async function play(i: number) {
    if (!rec) return;
    stop();
    audio.current ??= new Audio(rec.src);
    const a = audio.current;
    const [start, end] = rec.lines[i];
    setPlaying(i);
    try {
      a.currentTime = start;
      await a.play();
      timer.current = setTimeout(() => {
        a.pause();
        setPlaying(null);
      }, (end - start + 0.25) * 1000);
    } catch {
      setPlaying(null);
    }
  }
  return { ready: Boolean(rec), playing, play };
}

/** A word with the letters that make the sound picked out. */
function MarkedWord({ word }: { word: string }) {
  return <>{wordParts(word).map((p, i) => (p.on ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))}</>;
}

/** Words to tap and hear. `offset` is where they start in the recording. */
function WordChips({ words, player, offset = 0 }: { words: string[]; player: ReturnType<typeof useLinePlayer>; offset?: number }) {
  return (
    <ul className="sndwords">
      {words.map((w, i) => (
        <li key={w}>
          <button type="button" className={player.playing === offset + i ? "on" : ""} aria-label={`Listen to ${plainWord(w)}`} disabled={!player.ready} onClick={() => void player.play(offset + i)}>
            <MarkedWord word={w} />
          </button>
        </li>
      ))}
    </ul>
  );
}

function SoundsIntro({ unit }: { unit: PreUnit }) {
  const s = unit.sounds;
  const segment = useMemo(() => soundsSegment(unit), [unit]);
  const player = useLinePlayer(segment);
  const groups = [...s.spellings, ...s.extra.groups];
  const offset = (n: number) => groups.slice(0, n).reduce((sum, g) => sum + g.words.length, 0);
  return (
    <>
      <section>
        <h2>One sound, many spellings</h2>
        <div className="sndhead">
          <span className="ipa">/{s.ipa}/</span>
          <p>The sound in <b><MarkedWord word={s.keyWord} /></b>. {s.how}</p>
        </div>
        <p className="ins">Tap each word. Listen, say it, and look at the yellow letters: they all make the same sound.</p>
        <div className="sndrows">
          {s.spellings.map((g, i) => (
            <div key={g.letters}><b>{g.letters}</b><WordChips words={g.words} player={player} offset={offset(i)} /></div>
          ))}
        </div>
        <p className="trap"><b>Watch out:</b> {s.watchOut}</p>
        <p><Link href="/pre-ielts/sound-chart">See all 44 sounds of English</Link></p>
      </section>
      <section>
        <h2>{s.extra.title}</h2>
        <p>{s.extra.rule}</p>
        <div className="sndrows wide">
          {s.extra.groups.map((g, i) => (
            <div key={g.name}><b>{g.name}</b><WordChips words={g.words} player={player} offset={offset(s.spellings.length + i)} /></div>
          ))}
        </div>
      </section>
    </>
  );
}

function SoundCard({ sound }: { sound: Sound }) {
  const segment = useMemo(() => soundSegment(sound), [sound]);
  const player = useLinePlayer(segment);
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
      {[{ name: "Vowel sounds", sounds: VOWELS }, { name: "Consonant sounds", sounds: CONSONANTS }].map((g) => (
        <section key={g.name}>
          <h2>{g.name} ({g.sounds.length})</h2>
          <ul className="sndchart">{g.sounds.map((s) => <SoundCard key={s.id} sound={s} />)}</ul>
        </section>
      ))}
    </>
  );
}

function WordsStep({ unit }: { unit: PreUnit }) {
  const segment = useMemo(() => wordsSegment(unit), [unit]);
  const player = useLinePlayer(segment);
  return (
    <>
      <section>
        <h2>In this unit</h2>
        <ul className="tips">{unit.goals.map((g) => <li key={g}>{g}</li>)}</ul>
        <p className="note">There are {PRE_STEPS.length} steps. You do not have to finish them in one day: two or three short visits work well.</p>
      </section>
      <section>
        <h2>About you</h2>
        <p className="ins">Think about these questions, or ask a friend. Use any words you know.</p>
        <ul className="tips">{unit.aboutYou.map((q) => <li key={q}>{q}</li>)}</ul>
      </section>
      <section>
        <h2>Words</h2>
        <p className="ins">Listen to each word and say it. Then read the example.</p>
        <ul className="prewords">
          {unit.words.map((w, i) => (
            <li key={w.word}>
              {player.ready && (
                <button type="button" className={`say ${player.playing === i ? "on" : ""}`} aria-label={`Listen to ${w.word}`} onClick={() => void player.play(i)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                </button>
              )}
              <div>
                <b>{w.word}</b>
                <span>{w.meaning}</span>
                <i>{w.example}</i>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Real life: {unit.realLife.title}</h2>
        <div className="lvl-tips"><p>{unit.realLife.text}</p></div>
      </section>
    </>
  );
}

function GrammarIntro({ unit }: { unit: PreUnit }) {
  const g = unit.grammar;
  return (
    <>
      <section>
        <h2>{g.title}</h2>
        <div className="crit4 two">
          {g.points.map((p) => (
            <div key={p.name}>
              <b>{p.name}</b>
              <span>{p.rule}</span>
              <ul className="egs">{p.examples.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Common mistakes</h2>
        <ul className="fixes">
          {g.mistakes.map((m) => (
            <li key={m.wrong}>
              <p><span className="sr-only">Wrong: </span><del>{m.wrong}</del></p>
              <p><span className="sr-only">Right: </span><ins>{m.right}</ins></p>
              <p className="muted">{m.why}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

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
      <h2>{SET_TITLES[id](unit)}</h2>
      {set.texts?.map((t) => (
        <div className="extract" key={t.title}>
          <b className="jtitle">{t.title}</b>
          {t.text}
        </div>
      ))}
      <DrillSet
        key={key}
        id={key}
        type={set.type}
        items={set.items}
        instructions={set.instructions}
        options={set.options}
        showOptions={set.showOptions}
        audio={set.recording && { id: setSegmentId(unit.slug, id), ...set.recording }}
        itemAudio={(i) => {
          const recording = set.items[i].recording;
          return recording && { id: setSegmentId(unit.slug, id, i), ...recording };
        }}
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
      <textarea aria-label="Your message" rows={7} value={text} onChange={(e) => setText(e.target.value)} placeholder="Write your message here. It is not saved or marked." />
      <p className={`note ${words >= min ? "okc" : ""}`}>{words} words{words < min ? ` · ${min - words} more to reach ${min}` : " · long enough"}</p>
    </div>
  );
}

function ProduceStep({ unit, produce }: { unit: PreUnit; produce: PreProduce }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <section>
        <h2>{produce.title}</h2>
        <p>{produce.task}</p>
        <ul className="tips">{produce.points.map((x) => <li key={x}>{x}</li>)}</ul>
        <h3 className="sub3">Useful phrases</h3>
        <ul className="prephrases">{produce.phrases.map((x) => <li key={x}>{x}</li>)}</ul>
        {produce.minWords && <MessageBox min={produce.minWords} />}
      </section>
      <section>
        <h2>Model answer</h2>
        <p className="ins">Try the task yourself first. Then compare.</p>
        <button type="button" className="btn" aria-expanded={shown} onClick={() => setShown((s) => !s)}>{shown ? "Hide the model answer" : "Show the model answer"}</button>
        {shown && (
          <div className="premodel">
            {produce.modelRecording && <AudioClip id={modelSegmentId(unit.slug)} {...produce.modelRecording} label="model answer" />}
            <div className="extract">{produce.model}</div>
            <h3 className="sub3">Why it works</h3>
            <ul className="tips">{produce.modelNotes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
      </section>
      <section>
        <h2>Check your work</h2>
        <ul className="prechecks">
          {produce.checklist.map((c) => <li key={c}><label><input type="checkbox" /> <span>{c}</span></label></li>)}
        </ul>
      </section>
    </>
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
    <article className="lesson jae">
      <p className="crumb"><Link href="/pre-ielts">Pre-IELTS</Link> · Stage {unit.stage} · Unit {unit.number}</p>
      <h1>{unit.name}</h1>
      <p className={`status ${s.ok ? "ok" : ""}`}>{s.label}</p>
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

      <div className="next">
        <p>{next ? <b>Next: {next.name}.</b> : after ? <><b>Next unit:</b> {after.name}.</> : <><b>That is the last unit for now.</b> More units are on the way.</>}</p>
        {prev && <Link className="btn" href={preStepHref(unit, prev.id)}>Back: {prev.name}</Link>}
        {next ? (
          <Link className="btn primary" href={preStepHref(unit, next.id)}>Next: {next.name}</Link>
        ) : after ? (
          <Link className="btn primary" href={`/pre-ielts/${after.slug}`}>Start Unit {after.number}</Link>
        ) : (
          <Link className="btn primary" href="/pre-ielts">Pre-IELTS home</Link>
        )}
      </div>
    </article>
  );
}
