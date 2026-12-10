import type { Question, QuestionType } from "@/content/types";

/** Lowercase, collapse spaces, drop trailing punctuation. */
export function normalize(value: string | undefined | null): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[.,;:!?]+$/, "")
    .replace(/\s+/g, " ");
}

/** Words as IELTS counts them: a hyphenated word is one word. */
export function wordCount(value: string | undefined | null): number {
  const n = normalize(value);
  return n ? n.split(" ").length : 0;
}

export function isCorrect(
  accepted: string[],
  response: string | undefined,
  wordLimit?: number,
): boolean {
  const r = normalize(response);
  if (!r) return false;
  if (wordLimit && wordCount(r) > wordLimit) return false;
  return accepted.some((a) => normalize(a) === r);
}

/**
 * Academic Reading raw score (out of 40) to band.
 * Consistent with the IELTS published benchmarks: 15 = 5, 23 = 6, 30 = 7, 35 = 8.
 * Exact cut-offs vary slightly by test version, so results are always shown as estimates.
 */
export const ACADEMIC_READING_BANDS: [minRaw: number, band: number][] = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5],
  [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0],
];

/**
 * Academic Listening raw score (out of 40) to band.
 * Consistent with the IELTS published benchmarks: 16 = 5, 23 = 6, 30 = 7, 35 = 8.
 */
export const LISTENING_BANDS: [minRaw: number, band: number][] = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5],
  [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0],
];

export function rawToBand(raw40: number, table = ACADEMIC_READING_BANDS): number {
  for (const [min, band] of table) if (raw40 >= min) return band;
  return 0;
}

export type TypeScore = { type: QuestionType; correct: number; total: number; ratio: number };

export type Score = {
  correct: number;
  total: number;
  /** Raw score scaled to a 40-question test. */
  raw40: number;
  band: number;
  byType: TypeScore[];
  weakest: TypeScore | null;
  results: Record<number, boolean>;
};

export function scoreTest(
  questions: Question[],
  answers: Record<number, string>,
  table = ACADEMIC_READING_BANDS,
): Score {
  const results: Record<number, boolean> = {};
  const types = new Map<QuestionType, TypeScore>();
  let correct = 0;
  for (const q of questions) {
    const ok = isCorrect(q.answers, answers[q.number], q.wordLimit);
    results[q.number] = ok;
    if (ok) correct++;
    const t = types.get(q.type) ?? { type: q.type, correct: 0, total: 0, ratio: 0 };
    t.total++;
    if (ok) t.correct++;
    types.set(q.type, t);
  }
  const byType = [...types.values()].map((t) => ({ ...t, ratio: t.correct / t.total }));
  const total = questions.length;
  const raw40 = total ? Math.round((correct / total) * 40) : 0;
  const weakest = [...byType].sort((a, b) => a.ratio - b.ratio)[0] ?? null;
  return {
    correct,
    total,
    raw40,
    band: rawToBand(raw40, table),
    byType,
    weakest: weakest && weakest.ratio < 1 ? weakest : null,
    results,
  };
}
