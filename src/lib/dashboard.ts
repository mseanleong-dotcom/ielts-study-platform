import { LESSONS, LISTENING_LESSONS } from "@/content/lessons";
import { SPEAKING_LESSONS } from "@/content/speaking";
import { ACADEMIC_SETS, academicQuizKey } from "@/content/academic-words";
import { SPELLING_SETS, spellingKey } from "@/content/spelling";
import { VOCAB_TOPICS, vocabQuizKey } from "@/content/vocabulary";
import { GRAMMAR_LEVELS, grammarQuizKey } from "@/content/grammar";
import { TEMPLATE_LEVELS, templateQuizKey } from "@/content/templates";
import { WRITING_LESSONS } from "@/content/writing/lessons";
import { overallFromCriteria } from "./ai/bands";
import type { SkillName } from "./levels";
import type { ProgressState } from "./progress";
import type { WritingState } from "./writing-progress";

/** One estimated band on the student's timeline. */
export type BandPoint = { at: string; band: number; label: string };

export const SKILLS: { id: SkillName; name: string }[] = [
  { id: "reading", name: "Reading" },
  { id: "listening", name: "Listening" },
  { id: "writing", name: "Writing" },
  { id: "speaking", name: "Speaking" },
];

const byTime = (a: BandPoint, b: BandPoint) => a.at.localeCompare(b.at);

/** Every estimated band per skill, oldest first: tests, placement parts and AI-marked work. */
export function bandHistory(progress: ProgressState, writing: WritingState): Record<SkillName, BandPoint[]> {
  const out: Record<SkillName, BandPoint[]> = { reading: [], listening: [], writing: [], speaking: [] };
  for (const a of progress.attempts) {
    const skill = a.skill ?? "reading";
    if (skill !== "reading" && skill !== "listening") continue;
    const kind = a.testId.startsWith("placement") ? "Placement test" : a.total >= 40 ? "Full test" : "Practice test";
    out[skill].push({ at: a.submittedAt, band: a.band, label: `${kind} · ${a.correct} of ${a.total}` });
  }
  for (const a of writing.attempts) {
    out.writing.push({ at: a.submittedAt, band: a.band, label: a.promptId.startsWith("placement") ? "Placement test · Task 2" : `Task ${a.task}${a.testId ? " in a full test" : ""}` });
  }
  for (const a of progress.speaking ?? []) {
    const band = a.feedback?.overall;
    if (band == null) continue;
    const parts = a.parts.length === 3 ? "Parts 1 to 3" : `Part ${a.parts.join(" and ")}`;
    out.speaking.push({ at: a.submittedAt, band, label: `${a.id.startsWith("placement") ? "Placement test" : a.kind === "lesson" ? "Lesson exercise" : "Test"} · ${parts}` });
  }
  for (const s of SKILLS) out[s.id].sort(byTime);
  return out;
}

export type Count = { done: number; total: number };

function practised(p: { ok: Record<number, string> } | undefined, length: number) {
  return p ? Object.keys(p.ok).length >= length : false;
}

/** Lessons whose drill (or, for Speaking, exercise) has been finished, per skill. */
export function lessonsCompleted(progress: ProgressState, writing: WritingState): Record<SkillName, Count> {
  const speakingDone = new Set((progress.speaking ?? []).filter((a) => a.kind === "lesson").map((a) => a.id));
  return {
    reading: { done: LESSONS.filter((l) => practised(progress.lessons[l.type], l.drill.length)).length, total: LESSONS.length },
    listening: {
      done: LISTENING_LESSONS.filter((l) => practised(progress.lessons[l.type], l.drill.length)).length,
      total: LISTENING_LESSONS.length,
    },
    writing: { done: WRITING_LESSONS.filter((l) => practised(writing.lessons[l.slug], l.drill.length)).length, total: WRITING_LESSONS.length },
    speaking: { done: SPEAKING_LESSONS.filter((l) => speakingDone.has(l.slug)).length, total: SPEAKING_LESSONS.length },
  };
}

/** Every checked set in the Vocabulary section: topic quizzes, academic word quizzes and spelling sets. */
const VOCAB_SETS: { key: string; length: number }[] = [
  ...VOCAB_TOPICS.map((t) => ({ key: vocabQuizKey(t.slug), length: t.quiz.length })),
  ...ACADEMIC_SETS.map((s) => ({ key: academicQuizKey(s.slug), length: s.quiz.length })),
  ...SPELLING_SETS.map((s) => ({ key: spellingKey(s.slug), length: s.words.length })),
];

export type VocabSummary = {
  sets: Count;
  /** Questions answered correctly, across every set. */
  questions: Count;
  started: number;
};

export function vocabularySummary(progress: ProgressState): VocabSummary {
  let setsDone = 0;
  let started = 0;
  let right = 0;
  let total = 0;
  for (const t of VOCAB_SETS) {
    const p = progress.levels?.[t.key];
    const ok = p ? Object.keys(p.ok).length : 0;
    if (ok >= t.length) setsDone++;
    if (ok > 0) started++;
    right += Math.min(ok, t.length);
    total += t.length;
  }
  return { sets: { done: setsDone, total: VOCAB_SETS.length }, questions: { done: right, total }, started };
}

/** Grammar bands whose quiz is fully answered, and questions right across every band. */
export function grammarSummary(progress: ProgressState): { bands: Count; questions: Count } {
  let bandsDone = 0;
  let right = 0;
  let total = 0;
  for (const l of GRAMMAR_LEVELS) {
    const p = progress.levels?.[grammarQuizKey(l.slug)];
    const ok = p ? Object.keys(p.ok).length : 0;
    if (ok >= l.quiz.length) bandsDone++;
    right += Math.min(ok, l.quiz.length);
    total += l.quiz.length;
  }
  return { bands: { done: bandsDone, total: GRAMMAR_LEVELS.length }, questions: { done: right, total } };
}

/** Paragraph template bands whose quiz is fully answered, and questions right across every band. */
export function templatesSummary(progress: ProgressState): { bands: Count; questions: Count } {
  let bandsDone = 0;
  let right = 0;
  let total = 0;
  for (const l of TEMPLATE_LEVELS) {
    const p = progress.levels?.[templateQuizKey(l.slug)];
    const ok = p ? Object.keys(p.ok).length : 0;
    if (ok >= l.quiz.length) bandsDone++;
    right += Math.min(ok, l.quiz.length);
    total += l.quiz.length;
  }
  return { bands: { done: bandsDone, total: TEMPLATE_LEVELS.length }, questions: { done: right, total } };
}

/** Whole days from today to the exam date, or null when there is none or it has passed. */
export function daysToExam(examDate: string | undefined, today?: Date): number | null {
  if (!examDate) return null;
  // Read the clock only when there is a date (never while prerendering, where there is no goal).
  today ??= new Date();
  const exam = new Date(`${examDate}T00:00:00`);
  if (Number.isNaN(exam.getTime())) return null;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round((exam.getTime() - start.getTime()) / 86_400_000);
  return days >= 0 ? days : null;
}

/** The student's latest band per skill, and the overall band as IELTS rounds the average. */
export function latestBands(history: Record<SkillName, BandPoint[]>) {
  const latest = Object.fromEntries(SKILLS.map((s) => [s.id, history[s.id].at(-1)?.band])) as Record<SkillName, number | undefined>;
  const have = SKILLS.map((s) => latest[s.id]).filter((b): b is number => b != null);
  const overall = have.length === 4 ? overallFromCriteria(have) : undefined;
  return { latest, overall };
}
