import Link from "next/link";
import { CRITERION_LABEL, type ExamGuide } from "@/content/guides";

/** An exam guide: the rules of the day, then each stage with its time target and what lifts the band. */
export function GuideView({ guide, back, children }: { guide: ExamGuide; back: { href: string; name: string }; children?: React.ReactNode }) {
  const groups = [...new Set(guide.stages.map((s) => s.group))];
  return (
    <div className="lesson guide">
      <p className="crumb"><Link href="/">Learning path</Link> · <Link href={back.href}>{back.name}</Link> · Exam guide</p>
      <h1>{guide.title}</h1>
      <p className="what">{guide.intro}</p>
      {children}

      <h2>Rules to know on the day</h2>
      <ul className="rules">{guide.rules.map((r) => <li key={r}>{r}</li>)}</ul>

      {groups.map((g) => (
        <section key={g}>
          <h2>{g}</h2>
          <ol className="stages">
            {guide.stages.filter((s) => s.group === g).map((s) => (
              <li key={s.id} id={s.id} className="gstage">
                <div className="ghead">
                  <h3>{s.title}</h3>
                  <span className="time">{s.time}</span>
                </div>
                <ul>{s.does.map((d) => <li key={d}>{d}</li>)}</ul>
                <div className="lifts">
                  <p className="kicker">What lifts your band</p>
                  <ul>
                    {s.lifts.map((l) => (
                      <li key={l.text}>
                        <Link className="critlink" href={`/criteria#${l.criterion}`}>{CRITERION_LABEL[l.criterion]}</Link> {l.text}
                      </li>
                    ))}
                  </ul>
                </div>
                {s.lesson && <p className="note">Learn more: <Link href={s.lesson.href}>{s.lesson.name}</Link></p>}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
