export type QuestionType = "matching_headings" | "tfng" | "sentence_completion";

export type Option = { value: string; label: string };

export type Question = {
  number: number;
  type: QuestionType;
  prompt: string;
  /** Text after the gap, for sentence completion. */
  tail?: string;
  /** Every accepted answer. Comparison ignores case, extra spaces and end punctuation. */
  answers: string[];
  /** Word limit for gap-fill answers. */
  wordLimit?: number;
  paragraph: string;
  explanation: string;
};

export type QuestionGroup = {
  type: QuestionType;
  title: string;
  instructions: string;
  options?: Option[];
  questions: Question[];
};

export type Paragraph = { label: string; text: string };

export type ReadingTest = {
  id: string;
  title: string;
  subtitle: string;
  mode: "practice" | "full";
  durationMin: number;
  passage: { title: string; lede: string; paragraphs: Paragraph[] };
  groups: QuestionGroup[];
};

export type DrillItem = {
  prompt: string;
  tail?: string;
  answers: string[];
  hint: string;
  why: string;
};

export type Lesson = {
  type: QuestionType;
  slug: string;
  name: string;
  what: string;
  steps: string[];
  trap: string;
  example: { text: string; evidence: string; question: string; answer: string; why: string };
  drillInstructions: string;
  drillExtract?: string;
  drillOptions?: Option[];
  /** For matching headings, each item's prompt is a whole paragraph. */
  drill: DrillItem[];
  tip: string;
};
