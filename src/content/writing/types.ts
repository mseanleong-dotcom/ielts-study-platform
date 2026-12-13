import type { Option } from "../types";

export type TaskNo = 1 | 2;
export type Task1Kind = "line" | "bar" | "pie" | "table" | "process" | "map";
export type Task2Kind = "opinion" | "discussion" | "adv_disadv" | "problem_solution" | "two_part";

export type Series = { name: string; values: number[] };

/** What a Task 1 prompt shows. Charts are drawn from the data; diagrams are hand-drawn SVGs. */
export type Visual =
  | { kind: "line"; title: string; xLabels: string[]; unit: string; yMax: number; series: Series[] }
  | { kind: "bar"; title: string; categories: string[]; unit: string; yMax: number; series: Series[] }
  | { kind: "pie"; title: string; unit: string; pies: { label: string; slices: { name: string; value: number }[] }[] }
  | { kind: "table"; title: string; unit: string; columns: string[]; rows: { label: string; values: number[] }[] }
  | { kind: "diagram"; id: "paper-recycling" | "harbour-map"; title: string; description: string };

export type WritingPrompt = {
  id: string;
  task: TaskNo;
  kind: Task1Kind | Task2Kind;
  /** Short name for lists. */
  title: string;
  /** The task wording the student answers. Original content written for this platform. */
  question: string;
  visual?: Visual;
  minWords: 150 | 180 | 250;
  minutes: 20 | 40;
  /** The shortened Task 2 of the placement test: 20 minutes, at least 180 words. */
  placement?: boolean;
  /** Slug of the lesson that teaches this kind of task. */
  lesson: string;
};

export type WritingTest = {
  id: string;
  title: string;
  subtitle: string;
  task1: string;
  task2: string;
  minutes: 60;
};

export type WritingDrillItem = {
  prompt: string;
  options: Option[];
  answer: string;
  hint: string;
  why: string;
};

export type WritingLesson = {
  slug: string;
  task: TaskNo | "both";
  name: string;
  what: string;
  /** How this part of the task is marked, in plain words. */
  marking: string;
  steps: string[];
  trap: string;
  /** Useful phrases, grouped. */
  phrases: { label: string; items: string[] }[];
  model: { prompt: string; visual?: Visual; answer: string; notes: string[] };
  drillInstructions: string;
  drill: WritingDrillItem[];
  /** Prompt id for the "write one now" button. */
  practice: string;
  tip: string;
};

export type CriterionId = "task" | "coherence" | "lexical" | "grammar";

export const CRITERIA: CriterionId[] = ["task", "coherence", "lexical", "grammar"];

export function criterionName(id: CriterionId, task: TaskNo): string {
  if (id === "task") return task === 1 ? "Task Achievement" : "Task Response";
  return { coherence: "Coherence and Cohesion", lexical: "Lexical Resource", grammar: "Grammatical Range and Accuracy" }[id];
}
