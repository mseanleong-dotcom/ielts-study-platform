import type { QuestionType } from "@/content/types";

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
