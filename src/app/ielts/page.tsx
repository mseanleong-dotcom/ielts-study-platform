import Link from "next/link";
import { LessonList, RecentResults } from "@/components/LessonList";
import { PlacementBanner } from "@/components/PlacementBanner";
import { WritingLessonList, WritingResults } from "@/components/WritingLists";
import { VocabTopicList } from "@/components/Vocabulary";
import { GrammarBandList } from "@/components/Grammar";
import { SpeakingCriteriaSummary, SpeakingLessonList, SpeakingResultsTable } from "@/components/SpeakingSection";

/** One section of the learning path: its lessons, and a link to the section page with its tests, guide and mocks. */
function Section({ id, name, blurb, children }: { id: string; name: string; blurb: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      <div className="sechead">
        <h2>{name}</h2>
        <Link className="btn sm" href={`/${id}`}>Go to {name}</Link>
      </div>
      <p className="muted">{blurb}</p>
      {children}
    </section>
  );
}

export const metadata = { title: "IELTS · IELTS Academic Prep" };

export default function IeltsHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>IELTS Academic</h1>
        <p>
          IELTS (International English Language Testing System) is an English test for study, work and migration, used by
          universities around the world. The Academic test is the one for university entry. It has four sections, and each gets a
          band from 0 to 9. Your overall band is the average of the four.
        </p>
        <div className="crit4 ielts-facts">
          <div><b>Listening</b><span>About 30 minutes · 4 recordings · 40 questions</span></div>
          <div><b>Reading</b><span>60 minutes · 3 long passages · 40 questions</span></div>
          <div><b>Writing</b><span>60 minutes · Task 1 (a chart or diagram) and Task 2 (an essay)</span></div>
          <div><b>Speaking</b><span>11 to 14 minutes · a face-to-face interview in 3 parts</span></div>
        </div>
        <p className="note">Most universities ask for an overall band of 6.0 to 7.0. <Link href="/criteria">See what each band looks like</Link>.</p>
        <PlacementBanner />
      </section>

      <section>
        <h2>Your learning path</h2>
        <p className="muted">
          Each section starts with short lessons. Reading and Listening lessons cover every question type, with a guided drill.
          Writing and Speaking lessons cover every task and part, with model answers and AI feedback. When you are ready, take a
          test or a formal mock and get an estimated band.
        </p>
      </section>

      <Section id="reading" name="Reading" blurb="60 minutes, three passages, 40 questions. Start with the lessons, in order.">
        <LessonList />
      </Section>
      <Section id="listening" name="Listening" blurb="Four recordings, 40 questions, each recording played once. Turn your sound on.">
        <LessonList skill="listening" />
      </Section>
      <Section id="writing" name="Writing" blurb="60 minutes for Task 1 (a chart, table, process or map) and Task 2 (an essay), marked on four criteria.">
        <WritingLessonList />
      </Section>
      <Section id="speaking" name="Speaking" blurb="11 to 14 minutes with an examiner in three parts, marked on four criteria.">
        <SpeakingLessonList />
      </Section>
      <Section id="vocabulary" name="Vocabulary" blurb="Topic word banks for Writing and Speaking: plain words beside their Band 7, 8 and 9 upgrades, collocations, paraphrasing and a quiz.">
        <VocabTopicList />
      </Section>
      <Section id="grammar" name="Grammar" blurb="Grammar structures for Writing and Speaking, grouped by the band they help you reach, with examples, common mistakes and a quiz for each band.">
        <GrammarBandList />
      </Section>

      <section>
        <h2>Your results</h2>
        <h3>Reading and Listening</h3>
        <RecentResults />
        <h3>Writing</h3>
        <WritingResults limit={5} />
        <h3>Speaking</h3>
        <SpeakingCriteriaSummary />
        <SpeakingResultsTable />
      </section>
    </div>
  );
}
