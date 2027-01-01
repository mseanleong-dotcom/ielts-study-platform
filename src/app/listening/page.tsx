import Link from "next/link";
import { LessonList, RecentResults } from "@/components/LessonList";
import { SpellingCard } from "@/components/WordSets";
import { ListeningTestList } from "@/components/TestLists";

export const metadata = { title: "Listening · Mr Seanie" };

export default function ListeningHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Listening: learn each question type, then test yourself</h1>
        <p>
          The Listening test has four recordings and 40 questions, and each recording plays once. Each question type has a short
          lesson with a recording you can replay and read. Then take a test under exam timing and get an estimated band.
        </p>
      </section>
      <section>
        <h2>How Listening is marked</h2>
        <p className="muted">
          One mark for each correct answer, and spelling counts. Your score out of 40 is converted to a band, so 30 correct
          answers is about band 7. <Link href="/criteria#reading-listening">See the score needed for each band</Link>.
        </p>
      </section>
      <section>
        <h2>Listening lessons</h2>
        <p className="muted">Recordings are read aloud, so turn your sound on. Each lesson lets you replay and read the transcript.</p>
        <LessonList skill="listening" />
      </section>
      <section>
        <h2>Spelling practice</h2>
        <p className="muted">A word spelt wrongly is marked wrong. Hear everyday words such as days, places and jobs, and type them.</p>
        <SpellingCard />
      </section>
      <section>
        <h2>Listening tests</h2>
        <p className="muted">The recording plays once, with reading time before each part and two minutes to check at the end, as in the real exam.</p>
        <ListeningTestList />
      </section>
      <section>
        <h2>Your Listening results</h2>
        <RecentResults skill="listening" />
      </section>
    </div>
  );
}
