import { JaePaperList, JaeUnitList } from "@/components/Jae";
import { JAE_FACTS, JAE_OFFICIAL, JAE_PART_B_HISTORY, JAE_PAPER, JAE_SECTIONS, JAE_TIMING, JAE_UNITS } from "@/content/jae";
import Link from "next/link";

export const metadata = { title: "JAE English · IELTS Academic Prep" };

export default function JaeHome() {
  return (
    <div className="home">
      <section className="intro">
        <h1>JAE English: learn each part of the paper, then practise</h1>
        <p>
          The English paper of the Macau Four-Universities Joint Admission Examination (JAE) tests grammar, vocabulary, reading and
          essay writing. Each unit below covers one part of the paper: what it tests, how to answer, the grammar you need, a worked
          example and practice questions. Every question is checked with an explanation. There is no score here: this path is for learning.
        </p>
        <ul className="tips">{JAE_FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
      </section>

      <section>
        <h2>JAE learning path</h2>
        <p className="muted">Work through the units in order, or start with the part you find hardest.</p>
        <JaeUnitList />
      </section>

      <section id="papers">
        <h2>Practice papers</h2>
        <p className="muted">A full paper in the real layout, all written by us. Try one after the units, in 2 hours if you want exam conditions.</p>
        <JaePaperList />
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
        <h2>Preparing for IELTS too?</h2>
        <p>
          The grammar, reading and essay skills overlap a lot. JAE practice does not change your IELTS bands or lesson recommendations.
          When you are ready, try the <Link href="/">IELTS learning path</Link>.
        </p>
      </section>
    </div>
  );
}
