import Link from "next/link";
import { PreUnitList } from "@/components/PreIelts";

export const metadata = { title: "Pre-IELTS · Mr Seanie" };

export default function PreIeltsHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Pre-IELTS</h1>
        <p>
          For teenagers who want to build their English before they start IELTS. Each unit has useful words, one grammar point,
          reading, listening, and speaking or writing. Then a short quiz checks what you know.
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
    </div>
  );
}
