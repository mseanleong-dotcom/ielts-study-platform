import Link from "next/link";
import { PreCheckBanner } from "@/components/PreCheck";
import { PreLevelCards } from "@/components/PreIelts";
import { PRE_SKILLS } from "@/lib/pre-ielts";

export const metadata = { title: "Pre-IELTS · Mr Seanie" };

export default function PreIeltsHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Pre-IELTS</h1>
        <p>
          For teenagers who want to build their English before they start IELTS. Each unit has useful words, pronunciation, one grammar
          point, and all four skills: reading, listening, speaking and writing. Then a short quiz checks what you know.
        </p>
        <p className="note">Topics and task types follow the A2 Key for Schools and B1 Preliminary for Schools exams. The Bridge units then lead to the first IELTS lessons. All texts and questions are our own, and this site is not connected with Cambridge. There is no score here: it is for learning.</p>
        <PreCheckBanner />
        <p className="ordiv">or</p>
      </section>
      <section>
        <h2>Choose your level</h2>
        <PreLevelCards />
        <p className="note">Not sure? Take the <Link href="/pre-ielts/check">placement test</Link>. You don&apos;t have to: every level is open, so you can change at any time, and your progress is kept in each one. Ready for IELTS now? Go to the <Link href="/ielts">IELTS lessons</Link>.</p>
      </section>
      <section>
        <h2>Practise by skill</h2>
        <div className="jtiles short">
          {PRE_SKILLS.map((s) => (
            <Link key={s.id} href={`/pre-ielts/practise/${s.id}`} className="jtile">
              <b>{s.name}</b>
              <span className="muted">{s.blurb}</span>
            </Link>
          ))}
          <Link href="/pre-ielts/sound-chart" className="jtile">
            <b>Sound chart</b>
            <span className="muted">All 44 sounds of English, with words to tap and hear.</span>
          </Link>
          <Link href="/pre-ielts/grammar" className="jtile">
            <b>Grammar revision</b>
            <span className="muted">The grammar of all the units in one place, by topic.</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
