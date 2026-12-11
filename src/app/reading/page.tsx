import Link from "next/link";
import { LessonList, RecentResults } from "@/components/LessonList";
import { FullReadingList, ReadingPracticeList } from "@/components/TestLists";

export const metadata = { title: "Reading · IELTS Academic Prep" };

export default function ReadingHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Reading: learn each question type, then test yourself</h1>
        <p>
          The Academic Reading test is 60 minutes for three long passages and 40 questions. Each question type has a short lesson
          and a guided drill with hints. Then take a timed test and get an estimated band. Your weakest question type sends you
          back to its lesson.
        </p>
      </section>
      <section>
        <h2>How Reading is marked</h2>
        <p className="muted">
          One mark for each correct answer. Your score out of 40 is converted to a band, so 30 correct answers is about band 7.{" "}
          <Link href="/criteria#reading-listening">See the score needed for each band</Link>.
        </p>
      </section>
      <section>
        <h2>Reading lessons</h2>
        <LessonList />
      </section>
      <section>
        <h2>Reading practice</h2>
        <ReadingPracticeList />
      </section>
      <section>
        <h2>Full Reading tests</h2>
        <p className="muted">Three passages and 40 questions in 60 minutes, as in the real exam.</p>
        <FullReadingList />
      </section>
      <section>
        <h2>Your Reading results</h2>
        <RecentResults skill="reading" />
      </section>
    </div>
  );
}
