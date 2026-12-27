import type { QuestionType } from "@/content/types";
import { getWritingLesson } from "@/content/writing/lessons";
import { CRITERIA as WRITING_CRITERIA, type CriterionId } from "@/content/writing/types";
import { LESSON_FOR, weakOrder } from "./speaking-advice";
import type { SpeakingFeedback } from "./speaking-feedback";
import { lessonForCriterion, type WritingFeedback } from "./writing-score";
import type { PlacementExtra } from "./progress";

export type TypeResult = { type: QuestionType; correct: number; total: number };

/**
 * Lesson order after the placement test: tested types first, weakest first
 * (ties keep the learning-path order), then types the test did not cover, in path order.
 */
export function recommendLessonOrder(byType: TypeResult[], pathOrder: QuestionType[]): QuestionType[] {
  const ratio = (t: QuestionType) => {
    const r = byType.find((b) => b.type === t);
    return r && r.total ? r.correct / r.total : Infinity;
  };
  return [...pathOrder].sort((a, b) => {
    const d = ratio(a) - ratio(b);
    return (Number.isNaN(d) ? 0 : d) || pathOrder.indexOf(a) - pathOrder.indexOf(b);
  });
}

/** Types the student should study before moving on (anything below full marks). */
export function needsWork(byType: TypeResult[]): QuestionType[] {
  return byType.filter((b) => b.correct < b.total).map((b) => b.type);
}

/** Half-band steps between the starting band and the target, never negative. */
export function gapToTarget(band: number, target: number | undefined): number | null {
  if (target == null) return null;
  return Math.max(0, Math.round((target - band) * 2) / 2);
}

/** IELTS lessons start at about band 5 (Foundation). */
export const IELTS_START = 5;

/** The average of the measured bands when it is below the IELTS lessons, so Pre-IELTS is the better start. */
export function preIeltsAverage(bands: (number | undefined)[]): number | undefined {
  const measured = bands.filter((b) => b != null);
  if (!measured.length) return undefined;
  const average = measured.reduce((a, b) => a + b, 0) / measured.length;
  return average < IELTS_START ? average : undefined;
}

/* Writing and Speaking parts ---------------------------------------------- */


/** Writing criteria from weakest to strongest; ties keep the official order. */
export function writingWeakOrder(f: Pick<WritingFeedback, "criteria">): CriterionId[] {
  const band = (id: CriterionId) => f.criteria.find((c) => c.id === id)?.band ?? 9;
  return [...WRITING_CRITERIA].sort((a, b) => band(a) - band(b));
}

/**
 * The Writing placement result: the top two fixes (the first improvement of each of the two
 * weakest criteria) and the lesson that trains the weakest one.
 */
export function writingPlacement(f: WritingFeedback, promptLesson: string, submittedAt: string): PlacementExtra {
  const order = writingWeakOrder(f);
  const points = order
    .map((id) => f.criteria.find((c) => c.id === id)?.improvements[0])
    .filter((p): p is string => Boolean(p))
    .slice(0, 2);
  const slug = lessonForCriterion(order[0], promptLesson);
  const lesson = getWritingLesson(slug);
  return { band: f.band, submittedAt, points, lesson: { name: lesson?.name ?? "Writing lessons", href: lesson ? `/writing/learn/${slug}` : "/writing" } };
}

/** The Speaking placement result: the AI's two top priorities and the lesson for the weakest criterion. */
export function speakingPlacement(f: SpeakingFeedback, submittedAt: string): PlacementExtra {
  const lesson = LESSON_FOR[weakOrder(f)[0]];
  return { band: f.overall, submittedAt, points: f.priorities.slice(0, 2), lesson: { name: lesson.name, href: `/speaking/learn/${lesson.slug}` } };
}

/** The lowest starting band among the skills measured so far, and its name, for the gap to target. */
export function weakestStart(bands: { skill: string; band: number | undefined }[]): { skill: string; band: number } | undefined {
  let worst: { skill: string; band: number } | undefined;
  for (const b of bands) if (b.band != null && (!worst || b.band < worst.band)) worst = { skill: b.skill, band: b.band };
  return worst;
}
