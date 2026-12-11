import type { DrillItem, Option, ScriptLine, VoiceSpec } from "../types";

/**
 * Every lesson is layered by band. All three levels stay open; the student's placement
 * result, target band and practice scores pick the one we recommend (src/lib/levels.ts).
 */
export type Level = "foundation" | "core" | "advanced";

export const LEVELS: Level[] = ["foundation", "core", "advanced"];

export const LEVEL_INFO: Record<Level, { name: string; bands: string; blurb: string }> = {
  foundation: { name: "Foundation", bands: "Band 5 to 6", blurb: "Short texts, clear answers and step-by-step hints." },
  core: { name: "Core", bands: "Band 6 to 7", blurb: "Exam-style texts with paraphrase and believable distractors." },
  advanced: { name: "Advanced", bands: "Band 7 and above", blurb: "Exam-hard texts: academic language, subtle traps and tight word limits." },
};

/** What a level teaches: one line, then the tips that matter most at that level. */
export type LevelTips = { focus: string; tips: string[] };

/**
 * A practice set for one level. Reading sets carry an extract, Listening sets a recording.
 * Writing and Speaking sets are multiple choice (each item has its own options).
 */
export type LevelSet = LevelTips & {
  instructions: string;
  extract?: string;
  options?: Option[];
  diagram?: string;
  script?: ScriptLine[];
  speakers?: Record<string, VoiceSpec>;
  wordLimit?: number;
  items: DrillItem[];
  /** Speaking: questions to answer out loud at this level. */
  speak?: string[];
};

/**
 * Foundation practice is the lesson's own guided drill for Reading, Listening and Writing,
 * so Foundation has tips only there. Speaking lessons have no drill, so all three are sets.
 */
export type LessonLevels = {
  foundation: LevelTips | LevelSet;
  core: LevelSet;
  advanced: LevelSet;
};

export const isSet = (x: LevelTips | LevelSet): x is LevelSet => "items" in x;

/** An annotated sample answer at one band. */
export type BandSample = {
  band: 5 | 6 | 7 | 8;
  answer: string;
  /** What the answer does at this band, criterion by criterion. */
  comments: string[];
  /** What would lift it to the next band. Band 8 says what keeps it from 9. */
  next: string;
};
