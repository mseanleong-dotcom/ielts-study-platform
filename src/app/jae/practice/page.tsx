import Link from "next/link";
import { JaePaperList } from "@/components/Jae";

export const metadata = { title: "Practice papers · JAE English · IELTS Academic Prep" };

export default function JaePracticeHome() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/jae">JAE English</Link> · Practice papers</p>
        <h1>JAE practice papers</h1>
        <p>
          Full papers in the real layout, all written by us. Do one section at a time, or all three in 2 hours for exam conditions.
          Each question is checked as you go, and a review at the end shows which parts to go back to. There is no total score.
        </p>
      </section>
      <section>
        <h2>Papers</h2>
        <JaePaperList />
      </section>
    </div>
  );
}
