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

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Learn each part of the exam, then test yourself</h1>
        <p>
          Each of the four sections starts with short lessons. Reading and Listening lessons cover every question type, with a
          guided drill. Writing and Speaking lessons cover every task and part, with model answers and AI feedback. When you are
          ready, take a test or a formal mock and get an estimated band.
        </p>
        <PlacementBanner />
        <p className="note">Studying in Macau? <Link href="/jae">JAE English</Link> has a learning path for the Joint Admission Examination English paper.</p>
        <p className="note"><Link href="/criteria">What does each band look like?</Link> See the band criteria for all four sections.</p>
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
