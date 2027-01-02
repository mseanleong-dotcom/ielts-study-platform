"use client";

import { useSyncExternalStore } from "react";
import type { CriterionId, TaskNo } from "@/content/writing/types";
import { nextRound } from "./progress";
import { getSupabase } from "./supabase";
import type { WritingFeedback } from "./writing-score";

/**
 * Writing progress, kept apart from Reading and Listening progress because essays are
 * marked by criteria, not by right and wrong answers. Saved in the browser, and to
 * Supabase when signed in.
 */

export type WritingLessonProgress = { ok: Record<number, string>; first: Record<number, boolean>; tries: Record<number, number>; round?: number; at?: string };

export type WritingAttempt = {
  promptId: string;
  /** Set when the task was part of a full test. */
  testId?: string;
  task: TaskNo;
  submittedAt: string;
  secondsUsed: number;
  words: number;
  band: number;
  criteria: Record<CriterionId, number>;
  /** The full feedback, so the student can reopen it. Kept for the latest attempts only. */
  feedback?: WritingFeedback;
  answer?: string;
};

export type WritingState = {
  lessons: Record<string, WritingLessonProgress>;
  attempts: WritingAttempt[];
  /** Unsent work, by prompt id, so a refresh does not lose an essay. */
  drafts: Record<string, string>;
};

const KEY = "ielts:writing:v1";
const EMPTY: WritingState = { lessons: {}, attempts: [], drafts: {} };
export const EMPTY_WRITING_LESSON: WritingLessonProgress = { ok: {}, first: {}, tries: {} };
/** Attempts that keep their full feedback and answer; older ones keep only the scores. */
export const KEEP_FULL = 10;

let state: WritingState | null = null;
const listeners = new Set<() => void>();

function read(): WritingState {
  if (state) return state;
  state = EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<WritingState>;
      state = { lessons: p.lessons ?? {}, attempts: p.attempts ?? [], drafts: p.drafts ?? {} };
    }
  } catch {
    // Storage blocked or corrupt: start empty.
  }
  return state;
}

function write(next: WritingState) {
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
export function getWriting(): WritingState {
  return read();
}
export function replaceWriting(next: WritingState) {
  write(next);
}
export function clearWriting() {
  write(EMPTY);
}
export { subscribe as subscribeWriting };

export function useWriting(): WritingState {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function writingLessonStatus(p: WritingLessonProgress | undefined, drillLength: number) {
  const done = p ? Object.keys(p.ok).length : 0;
  const firstTry = p ? Object.values(p.first).filter(Boolean).length : 0;
  if (done >= drillLength) return { label: `Practised · ${firstTry} of ${drillLength} first try`, practised: true };
  return { label: done ? `In progress · ${done} of ${drillLength}` : "Not started", practised: false };
}

export function recordWritingDrill(slug: string, index: number, response: string, correct: boolean) {
  const s = read();
  const prev = s.lessons[slug] ?? EMPTY_WRITING_LESSON;
  const next: WritingLessonProgress = {
    ...prev,
    ok: correct ? { ...prev.ok, [index]: response } : prev.ok,
    first: index in prev.first ? prev.first : { ...prev.first, [index]: correct },
    tries: { ...prev.tries, [index]: (prev.tries[index] ?? 0) + 1 },
    at: new Date().toISOString(),
  };
  write({ ...s, lessons: { ...s.lessons, [slug]: next } });
  return next;
}

export function saveDraft(promptId: string, text: string) {
  const s = read();
  if ((s.drafts[promptId] ?? "") === text) return;
  write({ ...s, drafts: { ...s.drafts, [promptId]: text } });
}

export function readDraft(promptId: string): string {
  return read().drafts[promptId] ?? "";
}

/** Save a marked essay locally, and to Supabase when signed in. Clears its draft. */
export async function recordWritingAttempt(f: WritingFeedback, answer: string, secondsUsed: number, testId?: string) {
  const record: WritingAttempt = {
    promptId: f.promptId,
    testId,
    task: f.task,
    submittedAt: new Date().toISOString(),
    secondsUsed,
    words: f.words,
    band: f.band,
    criteria: Object.fromEntries(f.criteria.map((c) => [c.id, c.band])) as Record<CriterionId, number>,
    feedback: f,
    answer,
  };
  const s = read();
  const attempts = [record, ...s.attempts]
    .slice(0, 100)
    .map((a, i) => (i < KEEP_FULL ? a : { ...a, feedback: undefined, answer: undefined }));
  const drafts = { ...s.drafts };
  delete drafts[f.promptId];
  write({ ...s, attempts, drafts });

  const sb = getSupabase();
  if (!sb) return;
  const { data } = await sb.auth.getUser();
  if (!data.user) return;
  await sb.from("writing_attempts").insert({
    user_id: data.user.id,
    prompt_id: f.promptId,
    test_id: testId ?? null,
    task: f.task,
    answer,
    words: f.words,
    seconds_used: secondsUsed,
    band: f.band,
    criteria: record.criteria,
    feedback: f,
    submitted_at: record.submittedAt,
  });
}

export function restartWritingDrill(slug: string) {
  const s = read();
  write({ ...s, lessons: { ...s.lessons, [slug]: nextRound(s.lessons[slug]) } });
}
