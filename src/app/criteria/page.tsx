import Link from "next/link";
import { CriteriaTable, ScoreBandTable } from "@/components/CriteriaTable";
import { OFFICIAL_DESCRIPTORS, SCORE_BANDS, SPEAKING_COLUMNS, SPEAKING_ROWS, WRITING_COLUMNS, WRITING_ROWS } from "@/content/criteria";

export const metadata = { title: "Band criteria · IELTS Academic Prep" };

export default function CriteriaPage() {
  return (
    <div className="home criteriapage">
      <section className="intro">
        <h1>What each band looks like</h1>
        <p>
          Writing and Speaking are marked on four criteria, each from 0 to 9, and your band is their average. Reading and Listening
          are marked by counting correct answers out of 40, then converting the score to a band. Use these tables to see what is
          expected at your target band and what the next band up asks for.
        </p>
        <nav className="jump" aria-label="Sections">
          <a href="#writing">Writing</a>
          <a href="#speaking">Speaking</a>
          <a href="#reading-listening">Reading and Listening</a>
        </nav>
      </section>

      <section id="writing">
        <h2>Writing</h2>
        <p className="muted">
          Task 1 and Task 2 are each marked on these four criteria. Task 2 counts twice as much as Task 1 in your Writing band.
          Read across a row to see a band; read down a column to see how one criterion grows.
        </p>
        <CriteriaTable columns={WRITING_COLUMNS} rows={WRITING_ROWS} caption="Writing band criteria" />
        <p className="note">
          Written in our own plain words to help you learn; this is not the official wording. Read the{" "}
          <a href={OFFICIAL_DESCRIPTORS.writing} target="_blank" rel="noreferrer">official Writing band descriptors (PDF)</a>.{" "}
          <Link href="/writing/guide">Writing step by step</Link>
        </p>
      </section>

      <section id="speaking">
        <h2>Speaking</h2>
        <p className="muted">The examiner gives a band for each criterion across the whole test, not for each part.</p>
        <CriteriaTable columns={SPEAKING_COLUMNS} rows={SPEAKING_ROWS} caption="Speaking band criteria" />
        <p className="note">
          Written in our own plain words to help you learn; this is not the official wording. Read the{" "}
          <a href={OFFICIAL_DESCRIPTORS.speaking} target="_blank" rel="noreferrer">official Speaking band descriptors (PDF)</a>.{" "}
          <Link href="/speaking/guide">Speaking step by step</Link>
        </p>
      </section>

      <section id="reading-listening">
        <h2>Reading and Listening</h2>
        <p className="muted">
          There are no examiner criteria for Reading and Listening: each correct answer is one mark, and the total out of 40 is
          converted to a band. The scores below are the ones this site uses. Real cut-offs move slightly from one test version to
          the next, and the descriptions of what students can do are our own estimates, so treat both as a guide.
        </p>
        <ScoreBandTable rows={SCORE_BANDS} />
      </section>
    </div>
  );
}
