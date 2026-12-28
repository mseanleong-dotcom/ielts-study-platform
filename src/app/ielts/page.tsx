import Link from "next/link";
import { IeltsTiles } from "@/components/IeltsTiles";
import { IeltsStart } from "@/components/IeltsStart";

export const metadata = { title: "IELTS · Mr Seanie" };

export default function IeltsHome() {
  return (
    <div className="home clean">
      <section className="intro">
        <h1>IELTS Academic</h1>
        <p>Learn each part of the test step by step, then practise with full tests.</p>
        <IeltsStart />
      </section>

      <section id="lessons">
        <h2>Your learning path</h2>
        <p className="muted">
          Work through the four skills, then build your Vocabulary and Grammar. Each section starts with short lessons; when
          you are ready, take a test or a formal mock there and get an estimated band. Open a card to see its lessons.
        </p>
        <IeltsTiles />
      </section>
      <p className="note">Your test results and band history are on <Link href="/profile">My progress</Link>.</p>
      <section>
        <h2>About the test</h2>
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
      </section>
    </div>
  );
}
