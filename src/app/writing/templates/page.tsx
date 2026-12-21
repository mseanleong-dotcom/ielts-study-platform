import Link from "next/link";
import { ParagraphLadders, SampleTask, TemplateBandList, TemplateFocus } from "@/components/Templates";
import { PARAGRAPH_PLANS, TEMPLATE_LEVELS, TEMPLATE_TRAPS } from "@/content/templates";

export const metadata = { title: "Paragraph templates · Writing · IELTS Academic Prep" };

export default function TemplatesHome() {
  return (
    <div className="home templates">
      <section className="intro">
        <p className="crumb"><Link href="/">Learning path</Link> · <Link href="/writing">Writing</Link> · Paragraph templates</p>
        <h1>Writing paragraph templates: Task 1 and Task 2, by band</h1>
        <p>
          A clear plan for every paragraph lifts your Coherence and Cohesion band and keeps your answer on task. Each band below has a
          template for every paragraph of Task 1 and Task 2, a model paragraph, why it reaches that band, a common mistake and a quick quiz.
          Every band answers the same two tasks, so you can see exactly what changes. Band 6 is the baseline target.
        </p>
        <TemplateFocus />
      </section>

      <section>
        <h2>What examiners look for</h2>
        <div className="crit4">
          {TEMPLATE_LEVELS.map((l) => (
            <div key={l.band}><b>Band {l.band}</b><span>{l.blurb}</span></div>
          ))}
        </div>
        <p className="note">
          A summary in our own words of Task Achievement or Response and Coherence and Cohesion.{" "}
          <Link href="/criteria#writing">See the full band criteria</Link>.
        </p>
      </section>

      <section>
        <h2>Use the moves, not the words</h2>
        <p>
          A template here is a list of moves: what each sentence of a paragraph does. Examiners are trained to spot memorised sentences,
          and memorised language is not counted as yours. So learn the moves, then write fresh sentences for each task. The words in each
          model paragraph only show one way to do it.
        </p>
      </section>

      <section>
        <h2>Bands</h2>
        <p className="muted">Start one band above where you are now. Each band builds on the one below it.</p>
        <TemplateBandList />
      </section>

      <section>
        <h2>Paragraph plans for every task type</h2>
        <p className="muted">Which paragraph does what. These plans stay the same at every band: what changes is how well each paragraph does its job.</p>
        {([1, 2] as const).map((task) => (
          <div key={task}>
            <h3>Task {task}</h3>
            <div className="crit4 two">
              {PARAGRAPH_PLANS.filter((p) => p.task === task).map((p) => (
                <div key={p.kind}>
                  <b>{p.kind}</b>
                  <ol className="tplan">{p.plan.map((s) => <li key={s}>{s}</li>)}</ol>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2>One paragraph, five bands</h2>
        <p className="ins">Open a paragraph to read it written at each band, answering these two tasks.</p>
        <details className="youranswer">
          <summary>The two sample tasks</summary>
          <h3>Task 1</h3>
          <SampleTask task={1} />
          <h3>Task 2</h3>
          <SampleTask task={2} />
        </details>
        <ParagraphLadders />
      </section>

      <section>
        <h2>Habits that make templates backfire</h2>
        <ul className="tips">{TEMPLATE_TRAPS.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </div>
  );
}
