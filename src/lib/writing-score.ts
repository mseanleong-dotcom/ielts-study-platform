import { overallFromCriteria, roundBand } from "./ai/bands";
import type { CriterionId, TaskNo } from "@/content/writing/types";

/** What the writing feedback route returns for one task. */
export type WritingFeedback = {
  promptId: string;
  task: TaskNo;
  words: number;
  /** Estimated task band, from the four criteria. */
  band: number;
  criteria: { id: CriterionId; name: string; band: number; summary: string; strengths: string[]; improvements: string[] }[];
  overview: string;
  corrections: { original: string; improved: string; why: string }[];
  improvedParagraph: { original: string; improved: string; whatChanged: string };
  nextSteps: string[];
};

export const taskBand = (criterionBands: number[]) => overallFromCriteria(criterionBands);

/** Writing band for a full test: Task 2 counts twice as much as Task 1. */
export const fullWritingBand = (task1: number, task2: number) => roundBand((task1 + 2 * task2) / 3);

/** The lowest criteria, which the student should work on first. Ties keep the official order. */
export function weakestCriteria(f: Pick<WritingFeedback, "criteria">): CriterionId[] {
  const min = Math.min(...f.criteria.map((c) => c.band));
  return f.criteria.filter((c) => c.band === min).map((c) => c.id);
}

/** The lesson that teaches a criterion: task criteria go to the task's own lesson. */
export function lessonForCriterion(id: CriterionId, promptLesson: string): string {
  return id === "task" ? promptLesson : "writing-language";
}
