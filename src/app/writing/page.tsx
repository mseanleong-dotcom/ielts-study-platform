import Link from "next/link";
import { WritingLessonList, WritingResults } from "@/components/WritingLists";
import { TemplateBandList } from "@/components/Templates";
import { WRITING_PROMPTS, WRITING_TESTS } from "@/content/writing/prompts";
import type { WritingPrompt } from "@/content/writing/types";

export const metadata = { title: "Writing · IELTS Academic Prep" };

function PromptList({ prompts }: { prompts: WritingPrompt[] }) {
  return (
    <ul className="tests">
      {prompts.map((p) => (
        <li key={p.id}>
          <div>
            <span className="nm">{p.title}</span>
            <span className="st">{KIND[p.kind]} · {p.minutes} minutes · at least {p.minWords} words</span>
          </div>
          <div className="row">
            <Link className="btn" href={`/writing/walkthrough/${p.id}`}>Guided</Link>
            <Link className="btn primary" href={`/writing/${p.id}`}>Write</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

const KIND: Record<WritingPrompt["kind"], string> = {
  line: "Line graph",
  bar: "Bar chart",
  pie: "Pie charts",
  table: "Table",
  process: "Process diagram",
  map: "Maps",
  opinion: "Opinion essay",
  discussion: "Discussion essay",
  adv_disadv: "Advantages and disadvantages",
  problem_solution: "Problem and solution",
  two_part: "Two-part question",
};

export default function WritingHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Writing: learn each task, then get AI feedback</h1>
        <p>
          The Academic Writing test is 60 minutes for two tasks. Task 1 describes a chart, table, process or map in at least 150 words.
          Task 2 is an essay of at least 250 words and counts twice as much. Learn each task type, write an answer, and get an estimated band
          on the four official criteria with corrections and advice.
        </p>
      </section>

      <section>
        <h2>How Writing is marked</h2>
        <div className="crit4">
          <div><b>Task Achievement / Response</b><span>Does your answer cover every part of the task, with a clear overview (Task 1) or position (Task 2)? <Link href="/writing/templates">Plan it with paragraph templates</Link>.</span></div>
          <div><b>Coherence and Cohesion</b><span>Is it well organised in paragraphs, with ideas linked clearly and naturally? <Link href="/writing/templates">Build it with paragraph templates by band</Link>.</span></div>
          <div><b>Lexical Resource</b><span>Is your vocabulary wide, precise and correctly spelt? <Link href="/vocabulary">Build it with the word banks</Link>.</span></div>
          <div><b>Grammatical Range and Accuracy</b><span>Do you use a mix of sentence structures, mostly without errors? <Link href="/grammar">Build it with grammar by band</Link>.</span></div>
        </div>
        <p className="note">
          Each criterion gets a band from 0 to 9. AI feedback gives an estimate to guide your practice, not an official score.{" "}
          <Link href="/criteria#writing">See what each band looks like</Link>.
        </p>
      </section>

      <section>
        <h2>Get used to the exam, step by step</h2>
        <ol className="path">
          <li>
            <Link href="/writing/guide" className="pathcard">
              <span className="step">1</span>
              <span><span className="nm">Step-by-step guide</span><span className="st">What to do in each stage, with time targets and what lifts your band</span></span>
            </Link>
          </li>
          <li>
            <Link href="/writing/walkthrough/t1-cycling" className="pathcard">
              <span className="step">2</span>
              <span><span className="nm">Guided walkthrough</span><span className="st">Write a task one stage at a time, with tips. Or choose Guided on any task below</span></span>
            </Link>
          </li>
          <li>
            <Link href={`/writing/mock/${WRITING_TESTS[0].id}`} className="pathcard">
              <span className="step">3</span>
              <span><span className="nm">Formal mock test</span><span className="st">Both tasks in 60 minutes under exam conditions, then a full AI report</span></span>
            </Link>
          </li>
        </ol>
      </section>

      <section>
        <div className="sechead">
          <h2>Paragraph templates by band</h2>
          <Link className="btn sm" href="/writing/templates">All templates</Link>
        </div>
        <p className="muted">
          A template for every paragraph of Task 1 and Task 2, from Band 5 to Band 9, with a model paragraph, a common mistake and a quiz
          for each band. Learn the moves, then write in your own words.
        </p>
        <TemplateBandList />
      </section>

      <section>
        <h2>Writing lessons</h2>
        <WritingLessonList />
      </section>
      <section>
        <h2>Task 1 practice</h2>
        <PromptList prompts={WRITING_PROMPTS.filter((p) => p.task === 1)} />
      </section>
      <section>
        <h2>Task 2 practice</h2>
        <PromptList prompts={WRITING_PROMPTS.filter((p) => p.task === 2)} />
      </section>
      <section>
        <h2>Full Writing tests</h2>
        <p className="muted">Both tasks in 60 minutes, as in the real exam. Spend about 20 minutes on Task 1 and 40 on Task 2.</p>
        <ul className="tests">
          {WRITING_TESTS.map((t) => (
            <li key={t.id}>
              <div>
                <span className="nm">{t.title}</span>
                <span className="st">{t.subtitle} · {t.minutes} minutes</span>
              </div>
              <div className="row">
                <Link className="btn" href={`/writing/${t.id}`}>Practice</Link>
                <Link className="btn primary" href={`/writing/mock/${t.id}`}>Formal mock</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Your Writing results</h2>
        <WritingResults />
      </section>
    </div>
  );
}
