import Link from "next/link";
import { LessonList, RecentResults } from "@/components/LessonList";
import { PlacementBanner } from "@/components/PlacementBanner";
import { READING_TESTS } from "@/content/tests";
import { FULL_TESTS } from "@/content/full-tests";
import { LISTENING_TESTS } from "@/content/listening-tests";
import { WritingLessonList, WritingResults } from "@/components/WritingLists";
import { SpeakingCriteriaSummary, SpeakingLessonList, SpeakingResultsTable, SpeakingTestList } from "@/components/SpeakingSection";

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Learn each question type, then test yourself</h1>
        <p>
          Every Reading and Listening question type has a short lesson and a guided drill with hints. When you are ready,
          take a test and get an estimated band. Your weakest type sends you back to its lesson. For Writing and Speaking, learn each task
          type, then get AI feedback on your answers.
        </p>
        <PlacementBanner />
        <p className="note"><Link href="/criteria">What does each band look like?</Link> See the band criteria for all four sections.</p>
      </section>

      <section>
        <h2>Reading lessons</h2>
        <LessonList />
      </section>
      <section>
        <h2>Reading practice</h2>
        <ul className="tests">
          {READING_TESTS.map((t) => (
            <li key={t.id}>
              <div>
                <span className="nm">{t.title}</span>
                <span className="st">{t.subtitle} · {t.durationMin} minutes</span>
              </div>
              <Link className="btn primary" href={`/test/${t.id}`}>Start</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Full Reading tests</h2>
        <p className="muted">Three passages and 40 questions in 60 minutes, as in the real exam.</p>
        <ul className="tests">
          {FULL_TESTS.map((t) => (
            <li key={t.id}>
              <div>
                <span className="nm">{t.title}</span>
                <span className="st">{t.subtitle} · {t.durationMin} minutes</span>
              </div>
              <Link className="btn primary" href={`/test/${t.id}`}>Start</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Listening lessons</h2>
        <p className="muted">Recordings are read aloud by your browser&apos;s built-in voices, so turn your sound on. Microsoft Edge has the most natural voices; Chrome and Safari also work. Each lesson lets you replay and read the transcript.</p>
        <LessonList skill="listening" />
      </section>
      <section>
        <h2>Listening tests</h2>
        <p className="muted">The recording plays once, with reading time before each part and two minutes to check at the end, as in the real exam.</p>
        <ul className="tests">
          {LISTENING_TESTS.map((t) => (
            <li key={t.id}>
              <div>
                <span className="nm">{t.title}</span>
                <span className="st">{t.subtitle} · about {t.audioMin} minutes</span>
              </div>
              <Link className="btn primary" href={`/listening/${t.id}`}>Start</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Writing lessons</h2>
        <p className="muted">Task 1 (charts, tables, processes and maps) and Task 2 (essays), with model answers and drills.</p>
        <WritingLessonList />
      </section>
      <section>
        <h2>Writing practice with AI feedback</h2>
        <p className="muted">Write a Task 1 or Task 2 answer, or a full 60-minute test, and get an estimated band on the four official criteria, corrections and a rewritten paragraph.</p>
        <Link className="btn primary" href="/writing">Choose a writing task</Link>
      </section>
      <section id="speaking">
        <h2>Speaking lessons</h2>
        <p className="muted">One lesson on how Speaking is marked, then one for each part. Each has sample answers to listen to and a recorded practice with AI feedback.</p>
        <SpeakingLessonList />
      </section>
      <section>
        <h2>Get used to the Speaking test</h2>
        <ol className="path">
          <li>
            <Link href="/speaking/guide" className="pathcard">
              <span className="step">1</span>
              <span><span className="nm">Step-by-step guide</span><span className="st">What happens in each part, timings and what lifts your band</span></span>
            </Link>
          </li>
          <li>
            <Link href="/speaking/walkthrough/speaking-1" className="pathcard">
              <span className="step">2</span>
              <span><span className="nm">Guided walkthrough</span><span className="st">The whole test in order, with a coaching note before each stage</span></span>
            </Link>
          </li>
          <li>
            <Link href="/speaking/mock/speaking-1" className="pathcard">
              <span className="step">3</span>
              <span><span className="nm">Formal mock test</span><span className="st">ID check and Parts 1 to 3 under exam conditions, then a full AI report</span></span>
            </Link>
          </li>
        </ol>
        <p className="note"><Link href="/criteria#speaking">See what each Speaking band looks like</Link></p>
      </section>
      <section>
        <h2>Speaking tests</h2>
        <p className="muted">The examiner asks the questions aloud and you answer into your microphone. Practice lets you take one part at a time; the formal mock runs the whole test under exam conditions. An AI examiner then estimates your band on the four criteria and gives feedback on every answer. Works best in Chrome, Edge or Safari.</p>
        <SpeakingTestList />
      </section>
      <section>
        <h2>Your results</h2>
        <RecentResults />
        <h3>Speaking</h3>
        <SpeakingCriteriaSummary />
        <SpeakingResultsTable />
      </section>
      <section>
        <h2>Your writing</h2>
        <WritingResults limit={5} />
      </section>
    </div>
  );
}
