export type QuestionType =
  | "matching_headings"
  | "matching_information"
  | "tfng"
  | "ynng"
  | "multiple_choice"
  | "sentence_completion"
  | "diagram_labelling";

/** Types answered by typing words from the passage. */
export const TYPED_TYPES: QuestionType[] = ["sentence_completion", "diagram_labelling"];

export type Option = { value: string; label: string };

export type Question = {
  number: number;
  type: QuestionType;
  prompt: string;
  /** Text after the gap, for sentence completion. */
  tail?: string;
  /** Choices for this question only (multiple choice). */
  options?: Option[];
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
  /** Id of a diagram in src/content/diagrams.tsx, for diagram labelling. */
  diagram?: string;
  questions: Question[];
};

export type Paragraph = { label: string; text: string };

export type Passage = { title: string; lede: string; paragraphs: Paragraph[] };

/** One passage with its questions. A full test has three. */
export type TestPart = { passage: Passage; groups: QuestionGroup[] };

export type ReadingTest = {
  id: string;
  title: string;
  subtitle: string;
  mode: "practice" | "full";
  durationMin: number;
  parts: TestPart[];
};

export type DrillItem = {
  prompt: string;
  tail?: string;
  options?: Option[];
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
  drillDiagram?: string;
  /** For matching headings, each item's prompt is a whole paragraph. */
  drill: DrillItem[];
  tip: string;
};
