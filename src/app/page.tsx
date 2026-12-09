import Link from "next/link";
import { LessonList, RecentResults } from "@/components/LessonList";
import { PlacementBanner } from "@/components/PlacementBanner";
import { READING_TESTS } from "@/content/tests";
import { FULL_TESTS } from "@/content/full-tests";

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Learn each question type, then test yourself</h1>
        <p>
          Every Reading question type has a short lesson and a guided drill with hints. When you are ready, take a timed
          passage and get an estimated band. Your weakest type sends you back to its lesson.
        </p>
        <PlacementBanner />
      </section>

      <section>
        <h2>Reading lessons</h2>
        <LessonList />
      </section>

      <section>
        <h2>Practice tests</h2>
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
        <h2>Full tests</h2>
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
        <h2>Your results</h2>
        <RecentResults />
      </section>
    </div>
  );
}
