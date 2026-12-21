import Link from "next/link";
import { JaeHomeTiles } from "@/components/Jae";

export const metadata = { title: "JAE English · IELTS Academic Prep" };

export default function JaeHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>JAE English</h1>
        <p>
          A step-by-step path for the English paper of the Macau Four-Universities Joint Admission Examination. Learn each part of
          the paper, practise it with checked questions and explanations, then try a full practice paper. There is no score: this path is for learning.
        </p>
        <div className="row start">
          <Link className="btn primary" href="/jae/start">Start here</Link>
          <Link className="btn" href="/jae/section/language">Go to Section 1</Link>
        </div>
      </section>
      <section>
        <h2>Your path</h2>
        <JaeHomeTiles />
      </section>
    </div>
  );
}
