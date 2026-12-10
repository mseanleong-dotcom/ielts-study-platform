"use client";

import Link from "next/link";
import type { QuestionGroup, QuestionType, Skill } from "@/content/types";
import { lessonForType, TYPE_NAMES } from "@/content/lessons";
import { diagnose, PATTERN_TEXT, weeklyPlan, weeksUntil } from "@/lib/advice";
import { gapToTarget } from "@/lib/placement";
import { useProgress } from "@/lib/progress";

const PRACTICE: Record<Skill, string> = { reading: "/test/green-roofs", listening: "/listening/listening-practice-1" };
const lessonHref = (t: QuestionType) => `/learn/${lessonForType(t)?.slug ?? ""}`;

export function ImprovePlan({
  groups,
  answers,
  band,
  skill = "reading",
}: {
  groups: QuestionGroup[];
  answers: Record<number, string>;
  band: number;
  skill?: Skill;
}) {
  const { goal } = useProgress();
  const practice = PRACTICE[skill];
  const advice = diagnose(groups, answers)
    .filter((a) => a.correct < a.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
  const weeks = weeksUntil(goal?.examDate, new Date());
  const plan = weeklyPlan(advice.map((a) => a.type), weeks, lessonHref, practice, skill);
  const gap = gapToTarget(band, goal?.targetBand);

  if (!advice.length) {
    return (
      <section className="improve">
        <h2>How to improve</h2>
        <p>No marks lost{skill === "listening" ? "" : " on this passage"}. Keep your level by taking a full test under exam conditions.</p>
        <Link className="btn primary" href={practice}>{skill === "listening" ? "Take a listening test" : "Take a practice passage"}</Link>
      </section>
    );
  }

  return (
    <section className="improve">
      <h2>How to improve</h2>
      <p className="lead">
        {goal
          ? gap
            ? `To move from ${band.toFixed(1)} toward your target of ${goal.targetBand.toFixed(1)}, fix these mistakes first.`
            : `You are at your target of ${goal.targetBand.toFixed(1)}. Fixing these mistakes protects that margin.`
          : "Here is where your marks went and what to do about each."}
      </p>
      <div className="advice">
        {advice.map((a) => (
          <article key={a.type} className="acard">
            <header>
              <h3>{TYPE_NAMES[a.type]}</h3>
              <span className="v">{a.correct} / {a.total}</span>
            </header>
            <ul className="why">
              {a.patterns.map((p) => (
                <li key={p.id}>
                  <b>{PATTERN_TEXT[p.id]}</b> <span className="qs">Q{p.questions.join(", Q")}</span>
                </li>
              ))}
            </ul>
            <ol className="tips">{a.tips.map((t) => <li key={t}>{t}</li>)}</ol>
            <Link className="btn sm" href={lessonHref(a.type)}>Open the lesson and drill</Link>
          </article>
        ))}
      </div>

      <h3 className="planh">
        Your {plan.length}-week plan{goal?.examDate ? ` to your exam on ${new Date(`${goal.examDate}T00:00`).toLocaleDateString()}` : ""}
      </h3>
      {!goal?.examDate && (
        <p className="note">No exam date set, so this is a 4-week plan. <Link href="/start">Set your exam date</Link> to pace it.</p>
      )}
      <ol className="plan">
        {plan.map((w) => (
          <li key={w.week}>
            <span className="wk">Week {w.week}</span>
            <div>
              <b>{w.focus === "mixed" ? "Check your progress" : TYPE_NAMES[w.focus]}</b>
              <ul>{w.tasks.map((t) => <li key={t.label}><Link href={t.href}>{t.label}</Link></li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
