import { CRITERIA, CRITERION_NAMES, lessonForPart, SPEAKING_LESSONS, type SpeakingCriterion, type SpeakingLesson } from "@/content/speaking";
import type { SpeakingAttempt } from "./progress";
import { wordsIn, type SpeakingFeedback, type SpokenAnswer } from "./speaking-feedback";

/** Rule-based advice for Speaking, built on the AI's criterion bands and the timing figures. */

const MARKING = SPEAKING_LESSONS.find((l) => l.part === 0)!;

/** The lesson that best trains each criterion. */
export const LESSON_FOR: Record<SpeakingCriterion, SpeakingLesson> = {
  fluency: lessonForPart(2),
  lexical: lessonForPart(3),
  grammar: lessonForPart(3),
  pronunciation: MARKING,
};

/** A practice drill for each criterion, done between lessons. */
export const DRILL_FOR: Record<SpeakingCriterion, string> = {
  fluency: "Talk for two minutes on a cue card every day without stopping, then listen back and count your long pauses",
  lexical: "Pick one Part 3 topic a day, note five topic phrases, and use them all in a one-minute answer",
  grammar: "Answer three Part 3 questions using an if sentence, a which or who clause, and a contrast (although, whereas)",
  pronunciation: "Record a Part 1 answer, play it back, and repeat it stressing the key words and pausing between ideas",
};

/** Criteria from weakest to strongest; ties keep the official order. */
export function weakOrder(f: Pick<SpeakingFeedback, "criteria">): SpeakingCriterion[] {
  return [...CRITERIA].sort((a, b) => f.criteria[a].band - f.criteria[b].band);
}

export type TimingNote = { text: string; lesson: SpeakingLesson };

/** Simple checks on answer length and pauses, which need no AI. */
export function timingNotes(answers: SpokenAnswer[]): TimingNote[] {
  const notes: TimingNote[] = [];
  const spoken = answers.filter((a) => a.spoken);
  const p1 = spoken.filter((a) => a.part === 1);
  const shortP1 = p1.filter((a) => wordsIn(a.transcript) < 20);
  if (p1.length && shortP1.length / p1.length >= 0.5)
    notes.push({
      text: `${shortP1.length} of your ${p1.length} Part 1 answers were under 20 words. Add a reason and one detail to each.`,
      lesson: lessonForPart(1),
    });
  const card = spoken.find((a) => a.part === 2 && a.seconds >= 0 && /You should say/.test(a.question));
  if (card && card.seconds < 90)
    notes.push({
      text: `Your Part 2 talk lasted ${card.seconds} seconds. Aim for the full two minutes: plan more ideas and develop the last point on the card.`,
      lesson: lessonForPart(2),
    });
  const p3 = spoken.filter((a) => a.part === 3);
  const shortP3 = p3.filter((a) => wordsIn(a.transcript) < 35);
  if (p3.length && shortP3.length / p3.length >= 0.5)
    notes.push({
      text: `${shortP3.length} of your ${p3.length} Part 3 answers were under 35 words. Give a reason, an example and the other side.`,
      lesson: lessonForPart(3),
    });
  const pauses = spoken.reduce((n, a) => n + a.longPauses, 0);
  const minutes = spoken.reduce((n, a) => n + a.seconds, 0) / 60;
  if (minutes >= 1 && pauses / minutes >= 3)
    notes.push({
      text: `You paused for two seconds or more about ${Math.round(pauses / minutes)} times a minute. Use phrases that buy thinking time instead of stopping.`,
      lesson: MARKING,
    });
  return notes;
}

export type SpeakingWeek = { week: number; focus: SpeakingCriterion | "mixed"; tasks: { label: string; href: string }[] };

/**
 * A weekly plan: one criterion per week, weakest first (repeating while weeks remain),
 * each with its lesson and a daily drill; the final week is a full test.
 */
export function speakingPlan(order: SpeakingCriterion[], weeks: number, testHref: string): SpeakingWeek[] {
  const plan: SpeakingWeek[] = [];
  const focusWeeks = weeks > 1 ? weeks - 1 : 1;
  for (let i = 0; i < focusWeeks && order.length; i++) {
    const c = order[i % order.length];
    plan.push({
      week: i + 1,
      focus: c,
      tasks: [
        { label: `Study “${LESSON_FOR[c].name}” and record its practice questions`, href: `/speaking/learn/${LESSON_FOR[c].slug}` },
        { label: DRILL_FOR[c], href: `/speaking/learn/${LESSON_FOR[c].slug}` },
      ],
    });
  }
  if (weeks > 1)
    plan.push({
      week: plan.length + 1,
      focus: "mixed",
      tasks: [{ label: "Take a full Speaking test and compare each criterion with this one", href: testHref }],
    });
  return plan;
}

/** Status of a Speaking lesson, from its saved practice attempts. */
export function speakingLessonStatus(slug: string, attempts: SpeakingAttempt[] = []) {
  const mine = attempts.filter((a) => a.kind === "lesson" && a.id === slug);
  if (!mine.length) return { label: "Not started", practised: false };
  const band = mine.find((a) => a.feedback)?.feedback?.overall;
  return { label: band ? `Practised · latest ${band.toFixed(1)}` : "Practised", practised: true };
}

export { CRITERION_NAMES };
