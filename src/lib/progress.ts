"use client";

import { useSyncExternalStore } from "react";
import type { QuestionType, Question } from "@/content/types";
import type { Score } from "./scoring";
import { getSupabase } from "./supabase";

export type LessonProgress = {
  /** Drill items answered correctly, by index, with the accepted response. */
  ok: Record<number, string>;
  /** Whether each drill item was right on the first try. */
  first: Record<number, boolean>;
  tries: Record<number, number>;
};

export type AttemptRecord = {
  testId: string;
  submittedAt: string;
  secondsUsed: number;
  correct: number;
  total: number;
  raw40: number;
  band: number;
  byType: { type: QuestionType; correct: number; total: number }[];
};

export type ProgressState = {
  lessons: Partial<Record<QuestionType, LessonProgress>>;
  attempts: AttemptRecord[];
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
      state = { lessons: parsed.lessons ?? {}, attempts: parsed.attempts ?? [] };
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
    ok: correct ? { ...prev.ok, [index]: response } : prev.ok,
    first: index in prev.first ? prev.first : { ...prev.first, [index]: correct },
    tries: { ...prev.tries, [index]: (prev.tries[index] ?? 0) + 1 },
  };
  write({ ...s, lessons: { ...s.lessons, [type]: next } });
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

/** Save a submitted test locally, and to Supabase when signed in. */
export async function recordAttempt(
  testId: string,
  score: Score,
  secondsUsed: number,
  questions: Question[],
  answers: Record<number, string>,
) {
  const record: AttemptRecord = {
    testId,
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
  if (!sb) return;
  const { data } = await sb.auth.getUser();
  if (!data.user) return;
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
  if (error || !attempt) return;
  await sb.from("answers").insert(
    questions.map((q) => ({
      attempt_id: attempt.id,
      question_number: q.number,
      question_type_id: q.type,
      response: answers[q.number] ?? null,
      is_correct: score.results[q.number] ?? false,
    })),
  );
}
