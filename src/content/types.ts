export type QuestionType =
  | "matching_headings"
  | "matching_information"
  | "tfng"
  | "ynng"
  | "multiple_choice"
  | "sentence_completion"
  | "diagram_labelling"
  | "l_form_completion"
  | "l_multiple_choice"
  | "l_matching"
  | "l_map_labelling"
  | "l_sentence_completion"
  | "l_short_answer";

export type Skill = "reading" | "listening";

export const READING_TYPES: QuestionType[] = [
  "matching_headings", "matching_information", "tfng", "ynng", "multiple_choice", "sentence_completion", "diagram_labelling",
];
export const LISTENING_TYPES: QuestionType[] = [
  "l_form_completion", "l_multiple_choice", "l_matching", "l_map_labelling", "l_sentence_completion", "l_short_answer",
];

export const skillOf = (t: QuestionType): Skill => (LISTENING_TYPES.includes(t) ? "listening" : "reading");

/** Types answered by typing words from the passage or recording. */
export const TYPED_TYPES: QuestionType[] = [
  "sentence_completion", "diagram_labelling", "l_form_completion", "l_sentence_completion", "l_short_answer",
];

/** Typed types shown as a line with a gap: prompt ______ tail. */
export const GAP_TYPES: QuestionType[] = ["sentence_completion", "l_form_completion", "l_sentence_completion"];

/** Types answered by choosing a letter or numeral from a list. */
export const SELECT_TYPES: QuestionType[] = ["matching_headings", "matching_information", "l_matching", "l_map_labelling"];

export type Option = {
  value: string;
  label: string;
  /** Id of a picture in src/content/pictures.tsx. The label then describes it for screen readers. */
  picture?: string;
};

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
  /** Reading: the paragraph label. Listening: the part number. */
  paragraph: string;
  explanation: string;
  /** Listening: the words in the recording that give the answer (shown in the review). */
  evidence?: string;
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
  /** A short text for this question only (a message or a sign), shown above it. */
  extract?: string;
  tail?: string;
  options?: Option[];
  answers: string[];
  hint: string;
  why: string;
};

export type Lesson = {
  type: QuestionType;
  /** Defaults to reading. */
  skill?: Skill;
  slug: string;
  name: string;
  what: string;
  steps: string[];
  trap: string;
  /** For listening, text is a short summary and script is what students hear. */
  example: { text: string; evidence: string; question: string; answer: string; why: string; script?: ScriptLine[] };
  drillInstructions: string;
  drillExtract?: string;
  drillOptions?: Option[];
  drillDiagram?: string;
  /** Listening: the recording the drill questions are about. */
  drillScript?: ScriptLine[];
  drillSpeakers?: Record<string, VoiceSpec>;
  drillWordLimit?: number;
  /** Where the "take a practice test" button goes. Defaults to the Reading practice passage. */
  practiceHref?: string;
  /** For matching headings, each item's prompt is a whole paragraph. */
  drill: DrillItem[];
  tip: string;
};

/** One line of a listening script, spoken by one voice. */
export type ScriptLine = {
  speaker: string;
  text: string;
  /** Silence after the line, in seconds (reading time before questions, for example). */
  pauseAfter?: number;
};

/** How a speaker sounds: browser voices are picked to match. */
export type VoiceSpec = { sex: "female" | "male"; pitch?: number; rate?: number };

export type ListeningPart = {
  /** Short description shown above the questions, e.g. "A phone call about booking a course". */
  title: string;
  speakers: Record<string, VoiceSpec>;
  script: ScriptLine[];
  groups: QuestionGroup[];
};

export type ListeningTest = {
  id: string;
  skill: "listening";
  title: string;
  subtitle: string;
  mode: "practice" | "full";
  /** Rough length of the recording, in minutes. */
  audioMin: number;
  /** Time to check answers after the recording ends, in seconds. */
  checkSec: number;
  parts: ListeningPart[];
};

/** The gap and the words after it, for gap-fill prompts. */
export function gapText(type: QuestionType, tail?: string): string {
  if (!GAP_TYPES.includes(type)) return "";
  if (tail) return tail === "." ? " ______." : ` ______ ${tail}`;
  return type === "sentence_completion" ? " ______." : " ______";
}
