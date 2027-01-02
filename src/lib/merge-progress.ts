import type { AttemptRecord, LessonProgress, ProgressState, SpeakingAttempt } from "./progress";
import type { WritingAttempt, WritingLessonProgress, WritingState } from "./writing-progress";

/**
 * Combine progress saved in this browser with progress saved to the student's account,
 * so nothing is lost when a guest signs in or the same student uses two devices.
 * Pure functions: the account copy wins where the two disagree on a single value.
 */

type Lesson = LessonProgress | WritingLessonProgress;

export function mergeLesson(cloud: Lesson | undefined, local: Lesson | undefined): Lesson {
  if (!cloud) return local ?? { ok: {}, first: {}, tries: {} };
  if (!local) return cloud;
  // A set the student started again replaces the older round instead of mixing with it.
  const round = cloud.round ?? 0;
  if (round !== (local.round ?? 0)) return round > (local.round ?? 0) ? cloud : local;
  const tries: Record<number, number> = { ...local.tries };
  for (const [k, v] of Object.entries(cloud.tries)) tries[+k] = Math.max(v, tries[+k] ?? 0);
  const at = [cloud.at ?? "", local.at ?? ""].sort()[1];
  return { ok: { ...local.ok, ...cloud.ok }, first: { ...local.first, ...cloud.first }, tries, ...(round && { round }), ...(at && { at }) };
}

function mergeLessons<T extends Lesson>(cloud: Partial<Record<string, T>> = {}, local: Partial<Record<string, T>> = {}) {
  const out: Record<string, T> = {};
  for (const key of new Set([...Object.keys(cloud), ...Object.keys(local)])) {
    out[key] = mergeLesson(cloud[key], local[key]) as T;
  }
  return out;
}

/** Union of two newest-first lists, without duplicates, newest first, at most `limit` long. */
export function mergeByTime<T extends { submittedAt: string }>(cloud: T[] = [], local: T[] = [], key: (x: T) => string, limit: number): T[] {
  const seen = new Map<string, T>();
  for (const x of [...cloud, ...local]) if (!seen.has(key(x))) seen.set(key(x), x);
  return [...seen.values()].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, limit);
}

const attemptKey = (a: AttemptRecord) => `${a.testId}|${a.submittedAt}`;
const speakingKey = (a: SpeakingAttempt) => `${a.kind}|${a.id}|${a.submittedAt}`;
const writingKey = (a: WritingAttempt) => `${a.promptId}|${a.submittedAt}`;

export function mergeProgress(cloud: Partial<ProgressState> | null, local: ProgressState): ProgressState {
  if (!cloud) return local;
  const placement = cloud.placement ?? local.placement;
  const merged: ProgressState = {
    lessons: mergeLessons(cloud.lessons, local.lessons) as ProgressState["lessons"],
    attempts: mergeByTime(cloud.attempts, local.attempts, attemptKey, 50),
    goal: cloud.goal ?? local.goal,
    placement,
    placementSkipped: placement ? false : Boolean(cloud.placementSkipped || local.placementSkipped),
  };
  const levels = mergeLessons(cloud.levels, local.levels) as Record<string, LessonProgress>;
  if (Object.keys(levels).length) merged.levels = levels;
  const speaking = mergeByTime(cloud.speaking, local.speaking, speakingKey, 30);
  if (speaking.length) merged.speaking = speaking;
  for (const k of Object.keys(merged) as (keyof ProgressState)[]) if (merged[k] === undefined) delete merged[k];
  return merged;
}

export function mergeWriting(cloud: Partial<WritingState> | null, local: WritingState, keepFull: number): WritingState {
  if (!cloud) return local;
  const attempts = mergeByTime(cloud.attempts, local.attempts, writingKey, 100).map((a, i) =>
    i < keepFull ? a : { ...a, feedback: undefined, answer: undefined },
  );
  // Unsent essays: keep this browser's draft where it has one.
  const drafts = { ...(cloud.drafts ?? {}) };
  for (const [id, text] of Object.entries(local.drafts)) if (text.trim()) drafts[id] = text;
  return { lessons: mergeLessons(cloud.lessons, local.lessons), attempts, drafts };
}
