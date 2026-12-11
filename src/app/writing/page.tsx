import Link from "next/link";
import { WritingLessonList, WritingResults } from "@/components/WritingLists";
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
          <Link className="btn primary" href={`/writing/${p.id}`}>Write</Link>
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
          <div><b>Task Achievement / Response</b><span>Does your answer cover every part of the task, with a clear overview (Task 1) or position (Task 2)?</span></div>
          <div><b>Coherence and Cohesion</b><span>Is it well organised in paragraphs, with ideas linked clearly and naturally?</span></div>
          <div><b>Lexical Resource</b><span>Is your vocabulary wide, precise and correctly spelt?</span></div>
          <div><b>Grammatical Range and Accuracy</b><span>Do you use a mix of sentence structures, mostly without errors?</span></div>
        </div>
        <p className="note">Each criterion gets a band from 0 to 9. AI feedback gives an estimate to guide your practice, not an official score.</p>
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
              <Link className="btn primary" href={`/writing/${t.id}`}>Start</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Your writing</h2>
        <WritingResults />
      </section>
    </div>
  );
}
