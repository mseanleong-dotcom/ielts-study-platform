import Link from "next/link";
import { JaeHomeTiles } from "@/components/Jae";

export const metadata = { title: "JAE English · IELTS Academic Prep" };

export default function JaeHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>JAE English</h1>
        <p>
          The JAE (Joint Admission Examination for Macao Four Higher Education Institutions) is the entrance exam used by the
          University of Macau, Macao Polytechnic University, Macau University of Science and Technology and Kiang Wu Nursing College.
          Most Macau secondary school graduates take it in their final year. English is one of the language papers.
        </p>
        <div className="crit4 ielts-facts">
          <div><b>Section 1: Language Use</b><span>40 marks · grammar and vocabulary in context</span></div>
          <div><b>Section 2: Reading</b><span>30 marks · notices, a short and a long passage</span></div>
          <div><b>Section 3: Writing</b><span>30 marks · one essay of at least 200 words</span></div>
          <div><b>The paper</b><span>2 hours · 100 marks · usually in March</span></div>
        </div>
        <p className="note">
          This path takes you through each part, step by step, with checked practice and explanations, then full practice papers.
          There is no score here: it is for learning.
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
