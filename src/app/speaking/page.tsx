import Link from "next/link";
import { SpeakingCriteriaSummary, SpeakingLessonList, SpeakingResultsTable, SpeakingTestList } from "@/components/SpeakingSection";
import { SPEAKING_TESTS } from "@/content/speaking";

export const metadata = { title: "Speaking · IELTS Academic Prep" };

export default function SpeakingHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Speaking: learn each part, then get AI feedback</h1>
        <p>
          The Speaking test is an 11 to 14 minute conversation with an examiner in three parts. Learn what each part asks for,
          practise the procedure, then take a test: the examiner asks the questions aloud and you answer into your microphone.
          Works best in Chrome, Edge or Safari.
        </p>
      </section>
      <section>
        <h2>How Speaking is marked</h2>
        <div className="crit4">
          <div><b>Fluency and Coherence</b><span>Can you keep talking at a natural pace, with ideas that connect?</span></div>
          <div><b>Lexical Resource</b><span>Do you have the words for the topic, and can you paraphrase? <Link href="/vocabulary">Build it with the word banks</Link>.</span></div>
          <div><b>Grammatical Range and Accuracy</b><span>Do you mix simple and complex sentences, mostly without errors? <Link href="/grammar">Build it with grammar by band</Link>.</span></div>
          <div><b>Pronunciation</b><span>Are you easy to understand? An accent is fine.</span></div>
        </div>
        <p className="note">
          Each criterion gets a band from 0 to 9. AI feedback gives an estimate to guide your practice, not an official score.{" "}
          <Link href="/criteria#speaking">See what each band looks like</Link>.
        </p>
      </section>
      <section>
        <h2>Get used to the exam, step by step</h2>
        <ol className="path">
          <li>
            <Link href="/speaking/guide" className="pathcard">
              <span className="step">1</span>
              <span><span className="nm">Step-by-step guide</span><span className="st">What happens in each part, timings and what lifts your band</span></span>
            </Link>
          </li>
          <li>
            <Link href={`/speaking/walkthrough/${SPEAKING_TESTS[0].id}`} className="pathcard">
              <span className="step">2</span>
              <span><span className="nm">Guided walkthrough</span><span className="st">The whole test in order, with a coaching note before each stage</span></span>
            </Link>
          </li>
          <li>
            <Link href={`/speaking/mock/${SPEAKING_TESTS[0].id}`} className="pathcard">
              <span className="step">3</span>
              <span><span className="nm">Formal mock test</span><span className="st">ID check and Parts 1 to 3 under exam conditions, then a full AI report</span></span>
            </Link>
          </li>
        </ol>
      </section>
      <section>
        <h2>Speaking lessons</h2>
        <p className="muted">One lesson on how Speaking is marked, then one for each part, with sample answers and a recorded practice with AI feedback.</p>
        <SpeakingLessonList />
      </section>
      <section>
        <h2>Full Speaking tests</h2>
        <p className="muted">Practice lets you take one part at a time; the formal mock runs the whole test under exam conditions.</p>
        <SpeakingTestList />
      </section>
      <section>
        <h2>Your Speaking results</h2>
        <SpeakingCriteriaSummary />
        <SpeakingResultsTable />
      </section>
    </div>
  );
}
