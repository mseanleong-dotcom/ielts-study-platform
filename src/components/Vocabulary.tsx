"use client";

import Link from "next/link";
import { useState } from "react";
import { VOCAB_BAND_INFO, VOCAB_BANDS, VOCAB_TOPICS, vocabQuizKey, type VocabBand, type VocabTopic } from "@/content/vocabulary";
import { EMPTY_LESSON, lessonStatus, recordLevelCheck, useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";
import { focusReason, lexicalEvidence, vocabFocus } from "@/lib/vocabulary";
import { DrillSet } from "./LevelPractice";

/** The band of vocabulary to focus on, from the student's latest Lexical Resource bands and target. */
export function useVocabFocus(): { focus: VocabBand; reason: string } {
  const progress = useProgress();
  const writing = useWriting();
  const w = writing.attempts[0]?.criteria?.lexical;
  const s = (progress.speaking ?? []).find((a) => a.feedback)?.feedback?.criteria.lexical.band;
  const evidence = lexicalEvidence(w, s);
  const target = progress.goal?.targetBand;
  const focus = vocabFocus(evidence?.band, target);
  return { focus, reason: focusReason(evidence, target, focus) };
}

export function VocabFocus() {
  const { focus, reason } = useVocabFocus();
  return (
    <p className="lvl-reason"><b>Your focus: {VOCAB_BAND_INFO[focus].name}.</b> {reason} Every band stays open.</p>
  );
}

/** Every topic, with its quiz status. */
export function VocabTopicList() {
  const progress = useProgress();
  return (
    <ol className="path even">
      {VOCAB_TOPICS.map((t, i) => {
        const s = lessonStatus(progress.levels?.[vocabQuizKey(t.slug)], t.quiz.length);
        return (
          <li key={t.slug}>
            <Link href={`/vocabulary/${t.slug}`} className="pathcard">
              <span className="step">{i + 1}</span>
              <span>
                <span className="nm">{t.name}<span className="lvl-chip">{t.use}</span></span>
                <span className={`st ${s.practised ? "ok" : ""}`}>
                  {t.upgrades.length} word upgrades · {t.collocations.length} collocations · quiz {s.label.toLowerCase()}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

const BAND_CLASS: Record<VocabBand, string> = { 5: "b5", 6: "b6", 7: "b7", 8: "b8", 9: "b9" };

function BandTag({ band }: { band: VocabBand }) {
  return <span className={`vtag ${BAND_CLASS[band]}`}>Band {band}</span>;
}

type Filter = VocabBand | "all";

/** A topic page: word upgrades, collocations and paraphrase ladders by band, then the quiz. */
export function VocabTopicView({ topic, next }: { topic: VocabTopic; next: VocabTopic }) {
  const { focus, reason } = useVocabFocus();
  const [filter, setFilter] = useState<Filter>("all");
  const key = vocabQuizKey(topic.slug);
  const progress = useProgress().levels?.[key] ?? EMPTY_LESSON;
  const shows = (b: VocabBand) => filter === "all" || filter === b;
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;

  return (
    <article className="lesson vocab">
      <p className="crumb"><Link href="/ielts">IELTS</Link> · <Link href="/vocabulary">Vocabulary</Link> · {topic.use}</p>
      <h1>{topic.name}</h1>
      <p className="muted">{topic.blurb}</p>
      <p className="lvl-reason"><b>Your focus: {VOCAB_BAND_INFO[focus].name}.</b> {reason}</p>

      <div className="ltabs" role="tablist" aria-label="Show band">
        {(["all", ...VOCAB_BANDS] as Filter[]).map((f) => (
          <button key={f} type="button" role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>
            <span className="lname">{f === "all" ? "All bands" : `Band ${f}`}</span>
            {f === focus && <span className="lrec">Your focus</span>}
          </button>
        ))}
      </div>

      <section>
        <h2>Word upgrades</h2>
        <p className="ins">The same idea at five bands. Move one column to the right of the words you use now. The example uses the Band 8 choice.</p>
        <div className="tablewrap">
          <table className="results vtable">
            <thead>
              <tr>
                {VOCAB_BANDS.filter(shows).map((b) => <th key={b} className={b === focus ? "focus" : ""}>Band {b}</th>)}
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {topic.upgrades.map((u) => (
                <tr key={u.band6}>
                  {shows(5) && <td className={focus === 5 ? "focus" : ""}>{u.band5}</td>}
                  {shows(6) && <td className={focus === 6 ? "focus" : ""}>{u.band6}</td>}
                  {shows(7) && <td className={focus === 7 ? "focus" : ""}><b>{u.band7}</b></td>}
                  {shows(8) && <td className={focus === 8 ? "focus" : ""}><b>{u.band8}</b></td>}
                  {shows(9) && <td className={focus === 9 ? "focus" : ""}><b>{u.band9}</b></td>}
                  <td>{u.example}{u.note && <span className="vnote">{u.note}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Collocations</h2>
        <p className="ins">Words that naturally go together. Examiners reward natural word partners as much as rare words.</p>
        <ul className="vcoll">
          {[...topic.collocations].sort((a, b) => a.band - b.band).filter((c) => shows(c.band)).map((c) => (
            <li key={c.phrase}>
              <BandTag band={c.band} />
              <b>{c.phrase}</b>
              <span className="muted">{c.example}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Paraphrasing ladder</h2>
        <p className="ins">A task-style sentence rewritten at each band. Use this in your Writing introduction and when you answer a Speaking question without repeating it.</p>
        {topic.paraphrases.map((p) => (
          <div className="ladder" key={p.original}>
            <p className="orig"><span className="vtag">Task</span>{p.original}</p>
            {VOCAB_BANDS.filter(shows).map((b) => (
              <p key={b} className={b === focus ? "focus" : ""}><BandTag band={b} />{p.versions[b]}</p>
            ))}
            <p className="how">{p.how}</p>
          </div>
        ))}
      </section>

      <section className="levels">
        <h2>Quick quiz</h2>
        <DrillSet
          key={key}
          id={key}
          type="multiple_choice"
          items={topic.quiz}
          instructions="Choose the best answer, then check it. Use the hint if you are stuck."
          progress={progress}
          record={(i, v, ok) => recordLevelCheck(key, i, v, ok)}
        />
        <p className={`status ${done === topic.quiz.length && first / topic.quiz.length >= 0.75 ? "ok" : ""}`}>
          {!done
            ? `${topic.quiz.length} questions · not started`
            : done < topic.quiz.length
              ? `${done} of ${topic.quiz.length} done`
              : `${first} of ${topic.quiz.length} right first time.`}
        </p>
      </section>

      <section>
        <h2>Use it</h2>
        <p>
          Pick three words or collocations from this page and use them in your next{" "}
          <Link href="/writing">Writing task</Link> or <Link href="/speaking">Speaking practice</Link>. Use only words you are sure of:
          an accurate common word scores better than a wrong rare one.
        </p>
        <div className="row start">
          <Link className="btn" href="/vocabulary">All topics</Link>
          <Link className="btn primary" href={`/vocabulary/${next.slug}`}>Next topic: {next.name}</Link>
        </div>
      </section>
    </article>
  );
}
