import { JAE_FACTS, JAE_OFFICIAL, JAE_PART_B_HISTORY, JAE_PAPER, JAE_SECTIONS, JAE_TIMING, JAE_UNITS } from "@/content/jae";
import Link from "next/link";

export const metadata = { title: "Start here · JAE English · IELTS Academic Prep" };

export default function JaeStart() {
  return (
    <div className="home">
      <section className="intro">
        <p className="crumb"><Link href="/jae">JAE English</Link> · Start here</p>
        <h1>Start here: the JAE English paper</h1>
        <p>
          The English paper of the Macau Four-Universities Joint Admission Examination (JAE) tests grammar, vocabulary, reading and
          essay writing. Here is what is in it and how to plan your time. Then work through the three sections, one part at a time.
        </p>
        <ul className="tips">{JAE_FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
      </section>

      <section>
        <h2>The paper at a glance</h2>
        <div className="tablewrap">
          <table className="results">
            <thead><tr><th>Section</th><th>Part</th><th>What you do</th><th>Level</th><th className="num">Marks</th></tr></thead>
            <tbody>
              {JAE_PAPER.map((p) => {
                const unit = JAE_UNITS.find((u) => u.slug === p.unit);
                return (
                  <tr key={p.part}>
                    <td>{JAE_SECTIONS[p.section].name.split(":")[0]} ({JAE_SECTIONS[p.section].marks})</td>
                    <td>{unit ? <Link href={`/jae/${unit.slug}`}>{p.part}</Link> : p.part}</td>
                    <td>{p.what}</td>
                    <td>{p.level}</td>
                    <td className="num">{p.marks}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="note">
          Marks are from the 2023 to 2025 papers and can change a little. From the <a href={JAE_OFFICIAL.syllabus}>official JE01 syllabus</a> and{" "}
          <a href={JAE_OFFICIAL.timetable}>exam timetable</a>; check them for the current year. All practice here is our own, not taken from past papers.
        </p>
      </section>

      <section>
        <h2>Cloze or spotting errors?</h2>
        <p className="muted">Section 1 Part B changes from year to year. Recent papers have used spotting errors more often, but practise both.</p>
        <div className="crit4">
          {JAE_PART_B_HISTORY.map((h) => <div key={h.year}><b>{h.year}</b><span>{h.part}</span></div>)}
        </div>
      </section>

      <section>
        <h2>A suggested timing plan</h2>
        <p className="muted">Our suggestion for the 2 hours, not an official rule.</p>
        <div className="crit4">
          {JAE_TIMING.map((t) => <div key={t.part}><b>{t.min} minutes</b><span>{t.part}</span></div>)}
        </div>
      </section>

      <section>
        <h2>How to use this path</h2>
        <ol className="tips">
          <li>Go through Section 1, Section 2 and Section 3. Each part has short steps: Learn, then practice sets, then open questions or an essay where the exam has them.</li>
          <li>Every question is checked with an explanation and a hint. There is no score: the aim is to learn.</li>
          <li>When you have done the parts, try a full practice paper and use its review to see what to revise.</li>
        </ol>
        <div className="row start"><Link className="btn primary" href="/jae/section/language">Start Section 1: Language Use</Link></div>
      </section>

      <section>
        <h2>Preparing for IELTS too?</h2>
        <p>
          The grammar, reading and essay skills overlap a lot. JAE practice does not change your IELTS bands or lesson recommendations.
          When you are ready, try the <Link href="/ielts">IELTS learning path</Link>.
        </p>
      </section>
    </div>
  );
}
