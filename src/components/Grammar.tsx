"use client";

import Link from "next/link";
import {
  GRAMMAR_LEVELS,
  JAE_GRAMMAR_UNITS,
  grammarForJae,
  grammarQuizKey,
  type GrammarBand,
  type GrammarLevel,
  type GrammarStructure,
  type JaeLanguageUnit,
} from "@/content/grammar";
import { EMPTY_LESSON, lessonStatus, recordLevelCheck, useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";
import { grammarEvidence, grammarFocus, grammarFocusReason } from "@/lib/grammar";
import { DrillSet } from "./LevelPractice";

/** The band of grammar to focus on, from the student's latest grammar bands and target. */
export function useGrammarFocus(): { focus: GrammarBand; reason: string } {
  const progress = useProgress();
  const writing = useWriting();
  const w = writing.attempts[0]?.criteria?.grammar;
  const s = (progress.speaking ?? []).find((a) => a.feedback)?.feedback?.criteria.grammar.band;
  const evidence = grammarEvidence(w, s);
  const target = progress.goal?.targetBand;
  const focus = grammarFocus(evidence?.band, target);
  return { focus, reason: grammarFocusReason(evidence, target, focus) };
}

export function GrammarFocus() {
  const { focus, reason } = useGrammarFocus();
  return (
    <p className="lvl-reason"><b>Your focus: Band {focus} grammar.</b> {reason} Every band stays open.</p>
  );
}

/** Every band, with its quiz status. */
export function GrammarBandList() {
  const progress = useProgress();
  const { focus } = useGrammarFocus();
  return (
    <ol className="path">
      {GRAMMAR_LEVELS.map((l) => {
        const s = lessonStatus(progress.levels?.[grammarQuizKey(l.slug)], l.quiz.length);
        return (
          <li key={l.slug}>
            <Link href={`/grammar/${l.slug}`} className="pathcard">
              <span className="step">{l.band}</span>
              <span>
                <span className="nm">Band {l.band}: {l.title}{l.band === focus && <span className="lvl-chip core">Your focus</span>}</span>
                <span className={`st ${s.practised ? "ok" : ""}`}>
                  {l.structures.length} structures · quiz {s.label.toLowerCase()}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

const BAND_CLASS: Record<GrammarBand, string> = { 5: "b5", 6: "b6", 7: "b7", 8: "b8", 9: "b9" };

export function GrammarBandTag({ band }: { band: GrammarBand }) {
  return <span className={`vtag ${BAND_CLASS[band]}`}>Band {band}</span>;
}

function StructureCard({ s }: { s: GrammarStructure }) {
  return (
    <div className="gcard" id={s.id}>
      <h3>{s.name}</h3>
      <p className="gmeta">
        <span className="lvl-chip">{s.use}</span>
        {s.jae?.map((u) => (
          <Link key={u} className="lvl-chip jae" href={`/jae/${u}`}>JAE: {JAE_GRAMMAR_UNITS[u]}</Link>
        ))}
      </p>
      <p>{s.what}</p>
      <h4>Form</h4>
      <ul className="gform">{s.form.map((f) => <li key={f}>{f}</li>)}</ul>
      <h4>Examples</h4>
      <ul className="tips">{s.examples.map((e) => <li key={e}>{e}</li>)}</ul>
      <div className="gfix">
        <span><del>{s.mistake.wrong}</del></span>
        <span><ins>{s.mistake.right}</ins></span>
        <span className="muted">{s.mistake.why}</span>
      </div>
    </div>
  );
}

/** A band page: what examiners see, the structures with forms, examples and a common mistake, then the quiz. */
export function GrammarLevelView({ level }: { level: GrammarLevel }) {
  const { focus, reason } = useGrammarFocus();
  const key = grammarQuizKey(level.slug);
  const progress = useProgress().levels?.[key] ?? EMPTY_LESSON;
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;
  // The level arrives from a server page as a copy, so match by slug, not identity.
  const i = GRAMMAR_LEVELS.findIndex((l) => l.slug === level.slug);
  const next = GRAMMAR_LEVELS[i + 1];

  return (
    <article className="lesson vocab grammar">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/grammar">Grammar</Link> · Band {level.band}</p>
      <h1>Band {level.band} grammar: {level.title}</h1>
      <p className="lvl-reason"><b>Your focus: Band {focus} grammar.</b> {reason}</p>

      <nav className="ltabs" aria-label="Choose a band">
        {GRAMMAR_LEVELS.map((l) => (
          <Link key={l.slug} href={`/grammar/${l.slug}`} aria-current={l.slug === level.slug ? "page" : undefined} className={l.slug === level.slug ? "on" : ""}>
            <span className="lname">Band {l.band}</span>
            {l.band === focus && <span className="lrec">Your focus</span>}
          </Link>
        ))}
      </nav>

      <section>
        <h2>What examiners see at Band {level.band}</h2>
        <p>{level.blurb}</p>
        <p><b>To reach this band:</b> {level.goal}</p>
        <p className="note">A summary in our own words. <Link href="/criteria#writing">See the full band criteria</Link>.</p>
      </section>

      <section>
        <h2>Structures</h2>
        <p className="ins">Learn each structure, then use it in your next answer. Accuracy comes first: a correct simple sentence scores better than a broken complex one.</p>
        {level.structures.map((s) => <StructureCard key={s.id} s={s} />)}
      </section>

      <section className="levels">
        <h2>Quick quiz</h2>
        <DrillSet
          key={key}
          id={key}
          type="multiple_choice"
          items={level.quiz}
          instructions="Choose the best answer, then check it. Use the hint if you are stuck."
          progress={progress}
          record={(n, v, ok) => recordLevelCheck(key, n, v, ok)}
        />
        <p className={`status ${done === level.quiz.length && first / level.quiz.length >= 0.75 ? "ok" : ""}`}>
          {!done
            ? `${level.quiz.length} questions · not started`
            : done < level.quiz.length
              ? `${done} of ${level.quiz.length} done`
              : `${first} of ${level.quiz.length} right first time.`}
        </p>
      </section>

      <section>
        <h2>Use it</h2>
        <p>
          Choose two structures from this page and use each one at least once in your next{" "}
          <Link href="/writing">Writing task</Link> or <Link href="/speaking">Speaking practice</Link>. Then check those sentences
          for the common mistake shown above.
        </p>
        <div className="row start">
          <Link className="btn" href="/grammar">All bands</Link>
          {next && <Link className="btn primary" href={`/grammar/${next.slug}`}>Next: Band {next.band} grammar</Link>}
        </div>
      </section>
    </article>
  );
}

/** For a JAE Language Use unit page: the grammar structures that part tests, linked to their band pages. */
export function JaeGrammarLinks({ unit }: { unit: string }) {
  const items = grammarForJae(unit);
  if (!items.length) return null;
  return (
    <p className="note">
      <b>Revise the grammar:</b>{" "}
      {items.map(({ level, structure }, i) => (
        <span key={structure.id}>
          {i > 0 && " · "}
          <Link href={`/grammar/${level.slug}#${structure.id}`}>{structure.name}</Link>
        </span>
      ))}
      . These pages explain each structure with examples and a quiz. They are labelled with IELTS bands, but JAE practice still has no score.
    </p>
  );
}

/** On the Grammar hub: which structures each JAE Language Use part tests. */
export function JaeGrammarMap() {
  return (
    <div className="crit4 two">
      {(Object.keys(JAE_GRAMMAR_UNITS) as JaeLanguageUnit[]).map((u) => (
        <div key={u}>
          <b><Link href={`/jae/${u}`}>{JAE_GRAMMAR_UNITS[u]}</Link></b>
          <span>
            {grammarForJae(u).map(({ level, structure }, i) => (
              <span key={structure.id}>
                {i > 0 && " · "}
                <Link href={`/grammar/${level.slug}#${structure.id}`}>{structure.name}</Link>
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
