import { lessonForType } from "@/content/lessons";
import { SPEAKING_LESSONS, type SpeakingCriterion } from "@/content/speaking";
import { LISTENING_TYPES, READING_TYPES, type QuestionType } from "@/content/types";
import { WRITING_LESSONS } from "@/content/writing/lessons";
import { getPrompt } from "@/content/writing/prompts";
import { CRITERIA as WRITING_CRITERIA } from "@/content/writing/types";
import { weeksUntil } from "./advice";
import { daysToExam, SKILLS } from "./dashboard";
import { measuredBand, type SkillName } from "./levels";
import { preIeltsAverage } from "./placement";
import type { AttemptRecord, LessonProgress, ProgressState } from "./progress";
import { DRILL_FOR, LESSON_FOR, weakOrder } from "./speaking-advice";
import type { WritingState } from "./writing-progress";
import { lessonForCriterion } from "./writing-score";

/**
 * The one weekly plan, for all four skills. It is worked out from the saved results each
 * time, never stored, so every page shows the same plan and a new result replaces the old one.
 *
 * Rules that keep it free of overlaps:
 * - a study week has two different skills: a main one (weakest first) and a second one;
 * - a lesson comes back only after every other lesson of that skill has had its turn;
 * - full tests are kept for check weeks, one per skill, and unused tests come first.
 */

export type PlanTask = { skill: SkillName; label: string; href: string };
export type StudyWeek = { week: number; kind: "study" | "check"; skills: SkillName[]; tasks: PlanTask[] };
export type StudyPlan = {
  weeks: StudyWeek[];
  /** Skills with a band, weakest first. */
  measured: { skill: SkillName; band: number }[];
  /** Skills without a band yet. */
  unmeasured: SkillName[];
  /** What to open now: the first new lesson in the plan, or a test when every lesson is done. */
  next: { name: string; href: string; lesson: boolean };
  /** The exam date, when it is set and has not passed. */
  examDate?: string;
  /** The exam is further away than the plan reaches. */
  partial: boolean;
  /** The average band is below the IELTS lessons. */
  low: boolean;
};

/** Tests in the order to take them. Ids only, so pages that show the plan stay small; a test checks them against the content. */
export const PLAN_TESTS: Record<SkillName, { id: string; href: string }[]> = {
  reading: ["full-1", "full-2", "full-3"].map((id) => ({ id, href: `/test/${id}` })),
  listening: ["listening-full-1", "listening-full-2", "listening-full-3"].map((id) => ({ id, href: `/listening/${id}` })),
  writing: ["writing-full-1", "writing-full-2"].map((id) => ({ id, href: `/writing/${id}` })),
  speaking: ["speaking-1", "speaking-2", "speaking-3"].map((id) => ({ id, href: `/speaking/test/${id}` })),
};
/** The short practice tests, used once in a study week. */
export const PLAN_PRACTICE = {
  reading: { id: "green-roofs", href: "/test/green-roofs", label: "Take the timed practice passage" },
  listening: { id: "listening-practice-1", href: "/listening/listening-practice-1", label: "Take the short practice test" },
};

const NAME = Object.fromEntries(SKILLS.map((s) => [s.id, s.name])) as Record<SkillName, string>;

type QueuedLesson = {
  name: string;
  href: string;
  /** Finished at some time, so the plan says "Review". */
  done: boolean;
  /** Still to do: weak in the latest result and not finished since, or never done. */
  pending: boolean;
  practice: { label: string; href: string };
};
type Candidate = Omit<QueuedLesson, "pending"> & { weak: boolean; doneSince: boolean };

/** Weak lessons first, then new ones, then the rest. Each group keeps its order. */
function queue(list: Candidate[]): QueuedLesson[] {
  const rank = (c: Candidate) => (c.weak && !c.doneSince ? 0 : !c.done ? 1 : 2);
  return [...list]
    .sort((a, b) => rank(a) - rank(b))
    .map((c) => ({ name: c.name, href: c.href, done: c.done, practice: c.practice, pending: rank(c) < 2 }));
}

function drillState(p: LessonProgress | undefined, length: number, result: string | undefined) {
  const done = p != null && Object.keys(p.ok).length >= length;
  // Work saved before drills had a date counts as older than any result.
  return { done, doneSince: done && (!result || (p.at ?? "") > result) };
}

function typeQueue(types: QuestionType[], progress: ProgressState): QueuedLesson[] {
  const results = [...progress.attempts, progress.placement, progress.placement?.listening].filter((a): a is AttemptRecord => a != null);
  const latest = new Map<QuestionType, { ratio: number; at: string }>();
  for (const a of results) {
    for (const t of a.byType) {
      if (t.total && a.submittedAt > (latest.get(t.type)?.at ?? "")) latest.set(t.type, { ratio: t.correct / t.total, at: a.submittedAt });
    }
  }
  const ratio = (t: QuestionType) => latest.get(t)?.ratio ?? 1;
  return queue(
    [...types].sort((a, b) => ratio(a) - ratio(b)).flatMap((t) => {
      const l = lessonForType(t);
      if (!l) return [];
      const href = `/learn/${l.slug}`;
      return [{
        name: l.name,
        href,
        ...drillState(progress.lessons[t], l.drill.length, latest.get(t)?.at),
        weak: ratio(t) < 1,
        practice: { label: "Then do the Core or Advanced practice set in the same lesson", href },
      }];
    }),
  );
}

function writingQueue(writing: WritingState): QueuedLesson[] {
  // The latest answer for each task, weaker task first.
  const latest = ([2, 1] as const)
    .map((task) => writing.attempts.find((a) => a.task === task))
    .filter((a) => a != null)
    .sort((a, b) => a.band - b.band);
  const weak: string[] = [];
  for (const a of latest) {
    const order = [...WRITING_CRITERIA].sort((x, y) => a.criteria[x] - a.criteria[y]);
    for (const c of order) weak.push(lessonForCriterion(c, getPrompt(a.promptId)?.lesson ?? "writing-language"));
  }
  // Practice answers do not reopen a finished lesson; a full or placement test does.
  const test = writing.attempts.find((a) => a.testId || a.promptId.startsWith("placement"))?.submittedAt;
  // Task 2 counts twice as much as Task 1, so its lessons come first.
  const rest = [...WRITING_LESSONS].sort((a, b) => Number(a.task === 1) - Number(b.task === 1)).map((l) => l.slug);
  return queue(
    [...new Set([...weak, ...rest])].flatMap((slug) => {
      const l = WRITING_LESSONS.find((x) => x.slug === slug);
      if (!l) return [];
      return [{
        name: l.name,
        href: `/writing/learn/${slug}`,
        ...drillState(writing.lessons[slug], l.drill.length, test),
        weak: weak.includes(slug),
        practice: { label: `Write a timed answer: ${getPrompt(l.practice)?.title ?? "practice task"}`, href: `/writing/${l.practice}` },
      }];
    }),
  );
}

function speakingQueue(progress: ProgressState): QueuedLesson[] {
  const attempts = progress.speaking ?? [];
  const feedback = attempts.find((a) => a.feedback)?.feedback;
  const order: SpeakingCriterion[] = feedback ? weakOrder(feedback) : [];
  const weak = order.map((c) => LESSON_FOR[c].slug);
  const test = attempts.find((a) => a.kind === "test")?.submittedAt;
  return queue(
    [...new Set([...weak, ...SPEAKING_LESSONS.map((l) => l.slug)])].flatMap((slug) => {
      const l = SPEAKING_LESSONS.find((x) => x.slug === slug);
      if (!l) return [];
      const last = attempts.find((a) => a.kind === "lesson" && a.id === slug)?.submittedAt;
      const criterion = order.find((c) => LESSON_FOR[c].slug === slug);
      const href = `/speaking/learn/${slug}`;
      return [{
        name: l.name,
        href,
        done: last != null,
        doneSince: last != null && (!test || last > test),
        weak: weak.includes(slug),
        practice: { label: criterion ? DRILL_FOR[criterion] : "Record its practice questions again, and listen back to each answer", href },
      }];
    }),
  );
}

/** Tests already taken, with the date of the latest try. */
function testsTaken(progress: ProgressState, writing: WritingState): Map<string, string> {
  const taken = new Map<string, string>();
  const add = (id: string | undefined, at: string) => {
    if (id && at > (taken.get(id) ?? "")) taken.set(id, at);
  };
  for (const a of progress.attempts) add(a.testId, a.submittedAt);
  for (const a of writing.attempts) add(a.testId, a.submittedAt);
  for (const a of progress.speaking ?? []) if (a.kind === "test" && a.parts.length === 3) add(a.id, a.submittedAt);
  return taken;
}

/** The last week is a check week, and so is every fourth week before it, but never one of the first two. */
function isCheckWeek(week: number, weeks: number): boolean {
  return weeks > 1 && (week === weeks || (week >= 3 && (weeks - week) % 4 === 0));
}

/** The student's plan, or null when there is no band in any skill yet. */
export function studyPlan(progress: ProgressState, writing: WritingState, today?: Date): StudyPlan | null {
  const bands = writing.attempts.map((a) => a.band);
  const all = SKILLS.map(({ id }) => ({ skill: id, band: measuredBand(id, progress, bands)?.band }));
  const measured = all.filter((s): s is { skill: SkillName; band: number } => s.band != null).sort((a, b) => a.band - b.band);
  if (!measured.length) return null;
  const unmeasured = all.filter((s) => s.band == null).map((s) => s.skill);
  const ranked = [...measured.map((s) => s.skill), ...unmeasured];

  // Read the clock only when there are results (never while prerendering).
  today ??= new Date();
  const days = daysToExam(progress.goal?.examDate, today);
  const examDate = days == null ? undefined : progress.goal?.examDate;
  const count = weeksUntil(examDate, today);

  const queues: Record<SkillName, QueuedLesson[]> = {
    reading: typeQueue(READING_TYPES, progress),
    listening: typeQueue(LISTENING_TYPES, progress),
    writing: writingQueue(writing),
    speaking: speakingQueue(progress),
  };
  const taken = testsTaken(progress, writing);
  // Tests not taken yet first, then the one taken longest ago.
  const tests = Object.fromEntries(
    SKILLS.map(({ id }) => [id, [...PLAN_TESTS[id]].sort((a, b) => (taken.get(a.id) ?? "").localeCompare(taken.get(b.id) ?? ""))]),
  ) as typeof PLAN_TESTS;
  const used: Record<SkillName, number> = { reading: 0, listening: 0, writing: 0, speaking: 0 };
  const practised = new Set(taken.keys());
  let next: StudyPlan["next"] | undefined;

  const lessonTasks = (skill: SkillName, main: boolean): PlanTask[] => {
    const q = queues[skill];
    const n = used[skill]++;
    const l = q[n % q.length];
    const again = l.done || n >= q.length;
    if (!next && l.pending && n < q.length) next = { name: l.name, href: l.href, lesson: true };
    const tasks: PlanTask[] = [{ skill, label: `${again ? "Review" : "Study"} “${l.name}” and do its practice`, href: l.href }];
    if (main) {
      const short = skill === "reading" || skill === "listening" ? PLAN_PRACTICE[skill] : undefined;
      if (short && !practised.has(short.id)) {
        practised.add(short.id);
        tasks.push({ skill, label: short.label, href: short.href });
      } else tasks.push({ skill, ...l.practice });
    }
    return tasks;
  };

  const weeks: StudyWeek[] = [];
  let study = 0;
  let checks = 0;
  for (let week = 1; week <= count; week++) {
    if (isCheckWeek(week, count)) {
      const tasks = ranked.map((skill) => {
        const t = tests[skill][checks % tests[skill].length];
        const again = taken.has(t.id) || checks >= tests[skill].length;
        return { skill, label: `Take a full ${NAME[skill]} test${again ? " again" : ""}`, href: t.href };
      });
      checks++;
      weeks.push({ week, kind: "check", skills: ranked, tasks });
      continue;
    }
    // Three study weeks pair the main skill with each of the others once. Then the next-weakest skill leads.
    const main = ranked[Math.floor(study / 3) % 2];
    const second = ranked.filter((s) => s !== main)[study % 3];
    study++;
    weeks.push({ week, kind: "study", skills: [main, second], tasks: [...lessonTasks(main, true), ...lessonTasks(second, false)] });
  }

  next ??= { name: `a full ${NAME[ranked[0]]} test`, href: tests[ranked[0]][0].href, lesson: false };
  return { weeks, measured, unmeasured, next, examDate, partial: days != null && Math.floor(days / 7) > count, low: preIeltsAverage(measured.map((m) => m.band)) != null };
}
