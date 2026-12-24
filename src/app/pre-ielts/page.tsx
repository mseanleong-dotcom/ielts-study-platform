import Link from "next/link";
import { PreUnitList } from "@/components/PreIelts";
import { PRE_SKILLS } from "@/lib/pre-ielts";

export const metadata = { title: "Pre-IELTS · Mr Seanie" };

export default function PreIeltsHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Pre-IELTS</h1>
        <p>
          For teenagers who want to build their English before they start IELTS. Each unit has useful words, one sound, one grammar
          point, and all four skills: reading, listening, speaking and writing. Then a short quiz checks what you know.
        </p>
        <div className="crit4 ielts-facts">
          <div><b>Stage 1</b><span>A2 · everyday topics and short texts</span></div>
          <div><b>Stage 2</b><span>B1 · longer texts, emails and stories</span></div>
          <div><b>Stage 3</b><span>The bridge to your first IELTS lessons</span></div>
        </div>
        <p className="note">Topics and task types follow the A2 Key for Schools and B1 Preliminary for Schools exams. All texts and questions are our own, and this site is not connected with Cambridge. There is no score here: it is for learning.</p>
      </section>
      <section>
        <h2>Stage 1: A2</h2>
        <PreUnitList stage={1} />
        <p className="note">More units are on the way. Ready for IELTS now? Go to the <Link href="/ielts">IELTS lessons</Link>.</p>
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
        </div>
      </section>
    </div>
  );
}
