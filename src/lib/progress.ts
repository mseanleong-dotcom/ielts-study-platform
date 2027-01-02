"use client";

import { useSyncExternalStore } from "react";
import type { QuestionType, Question, Skill } from "@/content/types";
import type { Score } from "./scoring";
import { getSupabase } from "./supabase";
import type { SpeakingPart } from "@/content/speaking";
import type { SpeakingFeedback, SpokenAnswer } from "./speaking-feedback";

export type LessonProgress = {
  /** Drill items answered correctly, by index, with the accepted response. */
  ok: Record<number, string>;
  /** Whether each drill item was right on the first try. */
  first: Record<number, boolean>;
  tries: Record<number, number>;
  /** How many times the student has started the set again. */
  round?: number;
  /** When the student last answered, so the study plan can tell work done before a result from work done since. */
  at?: string;
};

export type AttemptRecord = {
  testId: string;
  /** Missing on attempts saved before Listening existed: those are Reading. */
  skill?: Skill;
  submittedAt: string;
  secondsUsed: number;
  correct: number;
  total: number;
  raw40: number;
  band: number;
  byType: { type: QuestionType; correct: number; total: number }[];
};

export type Goal = { targetBand: number; examDate?: string };

/** An AI-marked placement part (Writing or Speaking): the band, the two things to work on, and where to start. */
export type PlacementExtra = {
  band: number;
  submittedAt: string;
  /** The top two fixes (Writing) or tips (Speaking). */
  points: string[];
  /** The lesson to start with. */
  lesson: { name: string; href: string };
};

export type PlacementRecord = AttemptRecord & {
  recommended: QuestionType[];
  /** The Listening part of the placement test, when it was taken. */
  listening?: AttemptRecord;
  /** The optional AI-marked Writing part (one Task 2 essay in 20 minutes). */
  writing?: PlacementExtra;
  /** The optional AI-marked Speaking part (one Part 2 long turn). */
  speaking?: PlacementExtra;
};



export type ProgressState = {
  lessons: Partial<Record<QuestionType, LessonProgress>>;
  attempts: AttemptRecord[];
  goal?: Goal;
  /** The entry placement test result: the baseline for progress tracking. */
  placement?: PlacementRecord;
  placementSkipped?: boolean;
  /** Speaking tests and lesson exercises, newest first. */
  speaking?: SpeakingAttempt[];
  /** Practice sets for each lesson level, keyed "slug:level" (Foundation drills stay in lessons). */
  levels?: Record<string, LessonProgress>;
};

const KEY = "ielts:progress:v1";
const EMPTY: ProgressState = { lessons: {}, attempts: [] };
export const EMPTY_LESSON: LessonProgress = { ok: {}, first: {}, tries: {} };

let state: ProgressState | null = null;
const listeners = new Set<() => void>();

function read(): ProgressState {
  if (state) return state;
  state = EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      state = { ...parsed, lessons: parsed.lessons ?? {}, attempts: parsed.attempts ?? [] };
    }
  } catch {
    // Storage blocked or corrupt: start empty.
  }
  return state;
}

function write(next: ProgressState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Ignore: progress still lives for this session.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** For account sync: read, replace and watch the whole saved state. */
export function getProgress(): ProgressState {
  return read();
}
export function replaceProgress(next: ProgressState) {
  write(next);
}
export function clearProgress() {
  write(EMPTY);
}
export { subscribe as subscribeProgress };

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function lessonStatus(p: LessonProgress | undefined, drillLength: number) {
  const done = p ? Object.keys(p.ok).length : 0;
  const firstTry = p ? Object.values(p.first).filter(Boolean).length : 0;
  if (done >= drillLength) return { label: `Practised · ${firstTry} of ${drillLength} first try`, practised: true };
  return { label: done ? `In progress · ${done} of ${drillLength}` : "Not started", practised: false };
}

/** Record one drill check. Returns whether it was correct. */
export function recordDrillCheck(type: QuestionType, index: number, response: string, correct: boolean) {
  const s = read();
  const prev = s.lessons[type] ?? EMPTY_LESSON;
  const next: LessonProgress = {
    ...prev,
    ok: correct ? { ...prev.ok, [index]: response } : prev.ok,
    first: index in prev.first ? prev.first : { ...prev.first, [index]: correct },
    tries: { ...prev.tries, [index]: (prev.tries[index] ?? 0) + 1 },
    at: new Date().toISOString(),
  };
  write({ ...s, lessons: { ...s.lessons, [type]: next } });
  return next;
}

/** A cleared set, one round on, so the student can try it again. */
export const nextRound = (p: LessonProgress | undefined): LessonProgress => ({ ...EMPTY_LESSON, round: (p?.round ?? 0) + 1 });

export function restartDrill(type: QuestionType) {
  const s = read();
  write({ ...s, lessons: { ...s.lessons, [type]: nextRound(s.lessons[type]) } });
}

export function restartLevel(key: string) {
  const s = read();
  write({ ...s, levels: { ...s.levels, [key]: nextRound(s.levels?.[key]) } });
}

/** Record one check in a lesson level's practice set. */
export function recordLevelCheck(key: string, index: number, response: string, correct: boolean) {
  const s = read();
  const prev = s.levels?.[key] ?? EMPTY_LESSON;
  const next: LessonProgress = {
    ...prev,
    ok: correct ? { ...prev.ok, [index]: response } : prev.ok,
    first: index in prev.first ? prev.first : { ...prev.first, [index]: correct },
    tries: { ...prev.tries, [index]: (prev.tries[index] ?? 0) + 1 },
    at: new Date().toISOString(),
  };
  write({ ...s, levels: { ...s.levels, [key]: next } });
  return next;
}

export async function syncLessonPractised(type: QuestionType, bestScore: number) {
  const sb = getSupabase();
  if (!sb) return;
  const { data } = await sb.auth.getUser();
  if (!data.user) return;
  await sb.from("lesson_progress").upsert({
    user_id: data.user.id,
    question_type_id: type,
    step: "practised",
    best_score: bestScore,
    practised_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });
}

async function currentUser() {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user ? { sb, user: data.user } : null;
}

export async function saveGoal(goal: Goal) {
  const s = read();
  write({ ...s, goal });
  const ctx = await currentUser();
  if (!ctx) return;
  await ctx.sb.from("profiles").update({ target_band: goal.targetBand, exam_date: goal.examDate ?? null }).eq("id", ctx.user.id);
}

export function skipPlacement() {
  write({ ...read(), placementSkipped: true });
}

/** Save the placement result as the student's baseline. */
export async function recordPlacement(
  testId: string,
  score: Score,
  secondsUsed: number,
  questions: Question[],
  answers: Record<number, string>,
  recommended: QuestionType[],
) {
  // recordAttempt saves locally before its first await, so the baseline is set at once.
  const saving = recordAttempt(testId, score, secondsUsed, questions, answers);
  const s = read();
  const [latest] = s.attempts;
  write({ ...s, placement: { ...latest, recommended }, placementSkipped: false });
  const attemptId = await saving;
  const ctx = await currentUser();
  if (!ctx || !attemptId) return;
  await ctx.sb.from("profiles").update({ baseline_attempt_id: attemptId }).eq("id", ctx.user.id);
}

/** Add the Listening part of the placement test to the saved baseline, with the combined lesson order. */
export function recordPlacementListening(
  testId: string,
  score: Score,
  secondsUsed: number,
  questions: Question[],
  answers: Record<number, string>,
  recommended: QuestionType[],
) {
  void recordAttempt(testId, score, secondsUsed, questions, answers, "listening");
  const s = read();
  if (!s.placement) return;
  write({ ...s, placement: { ...s.placement, recommended, listening: s.attempts[0] } });
}

/** Add the Writing or Speaking part of the placement test to the saved baseline. */
export function recordPlacementExtra(skill: "writing" | "speaking", extra: PlacementExtra) {
  const s = read();
  if (!s.placement) return;
  write({ ...s, placement: { ...s.placement, [skill]: extra } });
}

/** Save a submitted test locally, and to Supabase when signed in. */
export async function recordAttempt(
  testId: string,
  score: Score,
  secondsUsed: number,
  questions: Question[],
  answers: Record<number, string>,
  skill: Skill = "reading",
): Promise<string | null> {
  const record: AttemptRecord = {
    testId,
    skill,
    submittedAt: new Date().toISOString(),
    secondsUsed,
    correct: score.correct,
    total: score.total,
    raw40: score.raw40,
    band: score.band,
    byType: score.byType.map(({ type, correct, total }) => ({ type, correct, total })),
  };
  const s = read();
  write({ ...s, attempts: [record, ...s.attempts].slice(0, 50) });

  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  if (!data.user) return null;
  const { data: attempt, error } = await sb
    .from("attempts")
    .insert({
      user_id: data.user.id,
      test_id: testId,
      started_at: new Date(Date.now() - secondsUsed * 1000).toISOString(),
      submitted_at: record.submittedAt,
      seconds_used: secondsUsed,
      correct: score.correct,
      total: score.total,
      raw40: score.raw40,
      band: score.band,
    })
    .select("id")
    .single();
  if (error || !attempt) return null;
  await sb.from("answers").insert(
    questions.map((q) => ({
      attempt_id: attempt.id,
      question_number: q.number,
      question_type_id: q.type,
      response: answers[q.number] ?? null,
      is_correct: score.results[q.number] ?? false,
    })),
  );
  return attempt.id as string;
}

/* Speaking ------------------------------------------------------------------ */

export type SpeakingAttempt = {
  kind: "test" | "lesson";
  /** Speaking test id or lesson slug. */
  id: string;
  parts: SpeakingPart[];
  submittedAt: string;
  answers: SpokenAnswer[];
  /** Missing when AI marking was not available. */
  feedback?: SpeakingFeedback;
};

/** Save a Speaking test or lesson exercise locally, and to Supabase when signed in. */
export async function recordSpeakingAttempt(attempt: SpeakingAttempt) {
  const s = read();
  write({ ...s, speaking: [attempt, ...(s.speaking ?? [])].slice(0, 30) });
  const ctx = await currentUser();
  if (!ctx) return;
  const f = attempt.feedback;
  await ctx.sb.from("speaking_attempts").insert({
    user_id: ctx.user.id,
    kind: attempt.kind,
    source_id: attempt.id,
    parts: attempt.parts,
    submitted_at: attempt.submittedAt,
    band: f?.overall ?? null,
    fluency: f?.criteria.fluency.band ?? null,
    lexical: f?.criteria.lexical.band ?? null,
    grammar: f?.criteria.grammar.band ?? null,
    pronunciation: f?.criteria.pronunciation.band ?? null,
    answers: attempt.answers,
    feedback: f ?? null,
  });
}
