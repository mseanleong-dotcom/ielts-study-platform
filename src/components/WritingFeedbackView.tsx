import Link from "next/link";
import { getPrompt } from "@/content/writing/prompts";
import { getWritingLesson } from "@/content/writing/lessons";
import { lessonForCriterion, weakestCriteria, type WritingFeedback } from "@/lib/writing-score";

/** One task's AI feedback: criterion bands, corrections, a rewritten paragraph and what to practise next. */
export function WritingFeedbackView({ feedback: f, answer, heading }: { feedback: WritingFeedback; answer?: string; heading?: string }) {
  const prompt = getPrompt(f.promptId);
  const weakest = weakestCriteria(f);
  const lessons = [...new Set(weakest.map((id) => lessonForCriterion(id, prompt?.lesson ?? "writing-language")))]
    .map((slug) => getWritingLesson(slug))
    .filter((l) => l !== undefined);
  const under = prompt && f.words < prompt.minWords;

  return (
    <section className="wfb">
      <header className="wfb-head">
        <div>
          <h2>{heading ?? `Task ${f.task}: ${prompt?.title ?? ""}`}</h2>
          <p className={`muted ${under ? "warnmsg" : ""}`}>
            {f.words} words{under ? ` · under the ${prompt.minWords}-word minimum, which lowers the ${f.task === 1 ? "Task Achievement" : "Task Response"} band` : ""}
          </p>
        </div>
        <div className="wfb-band"><span className="big">{f.band.toFixed(1)}</span><span className="cap">estimated task band</span></div>
      </header>

      <p className="wfb-overview">{f.overview}</p>

      <div className="crit">
        {f.criteria.map((c) => (
          <article key={c.id} className={`ccard ${weakest.includes(c.id) ? "weak" : ""}`}>
            <header>
              <h3>{c.name}</h3>
              <span className="v">{c.band}</span>
            </header>
            <div className="meter" aria-hidden="true"><i className={c.band <= 5 ? "low" : ""} style={{ width: `${(c.band / 9) * 100}%` }} /></div>
            <p>{c.summary}</p>
            {c.strengths.length > 0 && (
              <>
                <h4>What works</h4>
                <ul className="good">{c.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
              </>
            )}
            <h4>To improve</h4>
            <ul>{c.improvements.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>

      {f.corrections.length > 0 && (
        <>
          <h3 className="wfb-h">Corrections from your answer</h3>
          <ol className="fixes">
            {f.corrections.map((c, i) => (
              <li key={i}>
                <p><del>{c.original}</del></p>
                <p><ins>{c.improved}</ins></p>
                <p className="muted">{c.why}</p>
              </li>
            ))}
          </ol>
        </>
      )}

      <h3 className="wfb-h">One paragraph, rewritten about one band higher</h3>
      <div className="rewrite">
        <div><h4>Yours</h4><p>{f.improvedParagraph.original}</p></div>
        <div><h4>Improved</h4><p>{f.improvedParagraph.improved}</p></div>
      </div>
      <p>{f.improvedParagraph.whatChanged}</p>

      <h3 className="wfb-h">What to do next</h3>
      <ol className="tips">{f.nextSteps.map((s) => <li key={s}>{s}</li>)}</ol>
      <div className="row start">
        {lessons.map((l) => (
          <Link key={l.slug} className="btn sm" href={`/writing/learn/${l.slug}`}>Lesson: {l.name}</Link>
        ))}
        {weakest.includes("lexical") && (
          <Link className="btn sm" href={f.task === 1 ? "/vocabulary/describing-data" : "/vocabulary"}>
            Vocabulary: {f.task === 1 ? "describing trends and data" : "word banks by band"}
          </Link>
        )}
        {weakest.includes("grammar") && <Link className="btn sm" href="/grammar">Grammar structures by band</Link>}
        {(weakest.includes("coherence") || weakest.includes("task")) && (
          <Link className="btn sm" href="/writing/templates">Paragraph templates by band</Link>
        )}
      </div>

      {answer && (
        <details className="youranswer">
          <summary>Your answer</summary>
          <div className="extract essay">{answer}</div>
        </details>
      )}
    </section>
  );
}
