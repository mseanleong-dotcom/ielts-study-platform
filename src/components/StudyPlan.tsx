"use client";

import Link from "next/link";
import { SKILLS } from "@/lib/dashboard";
import { useProgress } from "@/lib/progress";
import { studyPlan, type StudyWeek } from "@/lib/study-plan";
import { useWriting } from "@/lib/writing-progress";

const nameOf = (id: string) => SKILLS.find((s) => s.id === id)?.name ?? id;
const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);
/** Weeks shown before "Show the later weeks". */
const OPEN_WEEKS = 4;

/** The one weekly plan across all four skills. The same plan shows after every result and on My progress. */
export function StudyPlan() {
  const progress = useProgress();
  const writing = useWriting();
  const plan = studyPlan(progress, writing);
  if (!plan) return null;
  const { weeks, measured, unmeasured, examDate, partial } = plan;
  const later = weeks.slice(OPEN_WEEKS);
  const date = examDate && new Date(`${examDate}T00:00`).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="studyplan" id="study-plan">
      <h2>Your weekly study plan</h2>
      <p>
        One plan for all four skills, weakest first: {measured.map((m) => `${nameOf(m.skill)} ${m.band.toFixed(1)}`).join(", ")}.{" "}
        {date
          ? partial ? `Your exam is on ${date}. These are your next ${weeks.length} weeks.` : `It runs for ${weeks.length} week${weeks.length === 1 ? "" : "s"}, up to your exam on ${date}.`
          : `It covers the next ${weeks.length} weeks.`}{" "}
        It updates when you finish a lesson or take a test.
      </p>
      {plan.low && (
        <p className="note">Your average is below band 5, so <Link href="/pre-ielts/check">start with Pre-IELTS</Link>. Then come back to this plan.</p>
      )}
      {unmeasured.length > 0 && (
        <p className="note">No band yet for {list(unmeasured.map(nameOf))}, so {unmeasured.length === 1 ? "it starts" : "they start"} with the first lesson.</p>
      )}
      {!date && (
        <p className="note">
          {progress.goal?.examDate ? "Your exam date has passed. " : "No exam date yet. "}
          <Link href="/profile">Set your exam date</Link> to fit the plan to it.
        </p>
      )}
      <Weeks weeks={weeks.slice(0, OPEN_WEEKS)} />
      {later.length > 0 && (
        <details className="tdetails">
          <summary>{later.length === 1 ? `Show week ${later[0].week}` : `Show weeks ${later[0].week} to ${weeks.length}`}</summary>
          <Weeks weeks={later} />
        </details>
      )}
    </div>
  );
}

function Weeks({ weeks }: { weeks: StudyWeek[] }) {
  return (
    <ol className="plan">
      {weeks.map((w) => (
        <li key={w.week}>
          <span className="wk">{w.week === 1 ? "This week" : `Week ${w.week}`}</span>
          <div>
            <b>{w.kind === "check" ? "Check your progress" : list(w.skills.map(nameOf))}</b>
            <ul>
              {w.tasks.map((t) => (
                <li key={t.skill + t.label}>
                  {w.kind === "study" && `${nameOf(t.skill)}: `}<Link href={t.href}>{t.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
