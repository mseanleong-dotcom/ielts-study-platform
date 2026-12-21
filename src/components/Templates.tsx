"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  PARAGRAPHS,
  SAMPLE_TASK1,
  SAMPLE_TASK2,
  TEMPLATE_BANDS,
  TEMPLATE_LEVELS,
  modelAnswer,
  partsFor,
  templateQuizKey,
  wordCount,
  type ParagraphPart,
  type TemplateBand,
  type TemplateLevel,
} from "@/content/templates";
import { EMPTY_LESSON, lessonStatus, recordLevelCheck, useProgress } from "@/lib/progress";
import { useWriting } from "@/lib/writing-progress";
import { templateFocus, templateFocusReason } from "@/lib/templates";
import { DrillSet } from "./LevelPractice";

/** The band of templates to focus on, from the latest Writing Coherence and Cohesion band and the target. */
export function useTemplateFocus(): { focus: TemplateBand; reason: string } {
  const progress = useProgress();
  const writing = useWriting();
  const coherence = writing.attempts[0]?.criteria?.coherence;
  const target = progress.goal?.targetBand;
  const focus = templateFocus(coherence, target);
  return { focus, reason: templateFocusReason(coherence, target, focus) };
}

export function TemplateFocus() {
  const { focus, reason } = useTemplateFocus();
  return (
    <p className="lvl-reason"><b>Your focus: Band {focus} templates.</b> {reason} Every band stays open.</p>
  );
}

/** Every band, with its quiz status. */
export function TemplateBandList() {
  const progress = useProgress();
  const { focus } = useTemplateFocus();
  return (
    <ol className="path">
      {TEMPLATE_LEVELS.map((l) => {
        const s = lessonStatus(progress.levels?.[templateQuizKey(l.slug)], l.quiz.length);
        return (
          <li key={l.slug}>
            <Link href={`/writing/templates/${l.slug}`} className="pathcard">
              <span className="step">{l.band}</span>
              <span>
                <span className="nm">Band {l.band}: {l.title}{l.band === focus && <span className="lvl-chip core">Your focus</span>}</span>
                <span className={`st ${s.practised ? "ok" : ""}`}>
                  {PARAGRAPHS.length} paragraph templates · quiz {s.label.toLowerCase()}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

const BAND_CLASS: Record<TemplateBand, string> = { 5: "b5", 6: "b6", 7: "b7", 8: "b8", 9: "b9" };

export function TemplateBandTag({ band }: { band: TemplateBand }) {
  return <span className={`vtag ${BAND_CLASS[band]}`}>Band {band}</span>;
}

/** One move of a frame: "Label: text with [slots]". */
function FrameLine({ line }: { line: string }) {
  const i = line.indexOf(": ");
  const label = i > 0 ? line.slice(0, i) : "";
  const text = i > 0 ? line.slice(i + 2) : line;
  return (
    <li>
      {label && <b>{label}: </b>}
      {text.split(/(\[[^\]]+\])/).map((part, k) =>
        part.startsWith("[") ? <span key={k} className="slot">{part.slice(1, -1)}</span> : part,
      )}
    </li>
  );
}

/** The sample tasks every band answers. */
export function SampleTask({ task }: { task: 1 | 2 }) {
  if (task === 2) return <div className="extract"><p>{SAMPLE_TASK2.prompt}</p><p className="muted">Write at least 250 words.</p></div>;
  return (
    <div className="extract">
      <p>{SAMPLE_TASK1.prompt}</p>
      <table className="ttable">
        <caption>Households owning each item (%)</caption>
        <thead>
          <tr><th scope="col">Item</th>{SAMPLE_TASK1.years.map((y) => <th key={y} scope="col">{y}</th>)}</tr>
        </thead>
        <tbody>
          {SAMPLE_TASK1.series.map((s) => (
            <tr key={s.name}><th scope="row">{s.name}</th>{s.values.map((v, i) => <td key={i}>{v}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p className="muted">The data from the line graph, shown as a table. Write at least 150 words.</p>
    </div>
  );
}

function ParagraphCard({ level, part }: { level: TemplateLevel; part: ParagraphPart }) {
  const t = level.paragraphs[part.id];
  return (
    <div className="gcard" id={part.id}>
      <h3>{part.name}</h3>
      <p className="muted">{part.job}</p>
      <h4>Template</h4>
      <ul className="gform tframe">{t.frame.map((f) => <FrameLine key={f} line={f} />)}</ul>
      <h4>Model paragraph</h4>
      <p className="tmodel">{t.example}</p>
      <p><b>Why it reaches Band {level.band}:</b> {t.why}</p>
      <div className="gfix"><span><b>Avoid:</b> {t.avoid}</span></div>
      <p className="note"><Link href={`/writing/templates#cmp-${part.id}`}>Compare this paragraph across Bands 5 to 9</Link></p>
    </div>
  );
}

function WholeAnswer({ level, task }: { level: TemplateLevel; task: 1 | 2 }) {
  const paras = modelAnswer(level, task);
  return (
    <details className="youranswer">
      <summary>Read the whole Band {level.band} answer ({wordCount(paras.join(" "))} words)</summary>
      <div className="extract essay">{paras.map((p) => <p key={p}>{p}</p>)}</div>
    </details>
  );
}

/** A band page: what examiners see, every paragraph of both tasks with its template and model, then the quiz. */
export function TemplateLevelView({ level }: { level: TemplateLevel }) {
  const { focus, reason } = useTemplateFocus();
  const key = templateQuizKey(level.slug);
  const progress = useProgress().levels?.[key] ?? EMPTY_LESSON;
  const done = Object.keys(progress.ok).length;
  const first = Object.values(progress.first).filter(Boolean).length;
  // The level arrives from a server page as a copy, so match by slug, not identity.
  const i = TEMPLATE_LEVELS.findIndex((l) => l.slug === level.slug);
  const next = TEMPLATE_LEVELS[i + 1];

  return (
    <article className="lesson vocab grammar templates">
      <p className="crumb">
        <Link href="/">Learning path</Link> · <Link href="/writing">Writing</Link> · <Link href="/writing/templates">Paragraph templates</Link> · Band {level.band}
      </p>
      <h1>Band {level.band} paragraph templates: {level.title}</h1>
      <p className="lvl-reason"><b>Your focus: Band {focus} templates.</b> {reason}</p>

      <nav className="ltabs" aria-label="Choose a band">
        {TEMPLATE_LEVELS.map((l) => (
          <Link key={l.slug} href={`/writing/templates/${l.slug}`} aria-current={l.slug === level.slug ? "page" : undefined} className={l.slug === level.slug ? "on" : ""}>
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

      <p className="ins">
        Each template is a list of moves: what each sentence does. Words in <span className="slot">highlighted slots</span> are for your
        own content. Learn the moves, not the wording: memorised sentences are easy for examiners to spot and are not counted as your language.
      </p>

      {([1, 2] as const).map((task) => (
        <section key={task}>
          <h2>Task {task}</h2>
          <p className="muted">Every band answers the same task, so you can compare.</p>
          <SampleTask task={task} />
          {partsFor(task).map((p) => <ParagraphCard key={p.id} level={level} part={p} />)}
          <WholeAnswer level={level} task={task} />
        </section>
      ))}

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
          Plan your next <Link href="/writing">Writing task</Link> with these moves before you write: one line per paragraph, saying what
          each one will do. Then write the sentences in your own words, and check each paragraph against its job.
        </p>
        <div className="row start">
          <Link className="btn" href="/writing/templates">All bands</Link>
          {next && <Link className="btn primary" href={`/writing/templates/${next.slug}`}>Next: Band {next.band} templates</Link>}
        </div>
      </section>
    </article>
  );
}

/** On the hub: one paragraph, written at every band. */
export function ParagraphLadders() {
  // A "Compare across bands" link lands on #cmp-<paragraph>: open that one.
  useEffect(() => {
    const open = () => {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return (
    <>
      {PARAGRAPHS.map((p) => (
        <details className="ladder" key={p.id} id={`cmp-${p.id}`}>
          <summary><b>Task {p.task}: {p.name}</b> <span className="muted">· {p.job}</span></summary>
          {TEMPLATE_BANDS.map((b) => {
            const level = TEMPLATE_LEVELS.find((l) => l.band === b)!;
            return (
              <p key={b}>
                <TemplateBandTag band={b} />
                {level.paragraphs[p.id].example}{" "}
                <Link href={`/writing/templates/${level.slug}#${p.id}`}>Template</Link>
              </p>
            );
          })}
        </details>
      ))}
    </>
  );
}
