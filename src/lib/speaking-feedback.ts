import { z } from "zod";
import type { CriterionScore } from "./ai/bands";
import { CRITERIA, CRITERION_NAMES, type SpeakingCriterion, type SpeakingPart } from "@/content/speaking";

/**
 * What the browser sends for marking, and what comes back. Shared by the
 * /api/feedback/speaking route and the Speaking pages.
 */

export const MAX_ANSWERS = 20;
export const MAX_TRANSCRIPT = 2500;
/** Below this many words in total there is too little to rate. */
export const MIN_WORDS = 25;

export const answerSchema = z.object({
  part: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  question: z.string().min(1).max(600),
  transcript: z.string().max(MAX_TRANSCRIPT),
  /** Seconds from the start of the answer to the end. */
  seconds: z.number().min(0).max(600),
  /** Silences of two seconds or more, after the student started speaking. */
  longPauses: z.number().int().min(0).max(200),
  /** False when the student typed the answer because speech recognition was not available. */
  spoken: z.boolean(),
});

export const requestSchema = z.object({
  kind: z.enum(["test", "lesson"]),
  /** Test id or lesson slug. */
  id: z.string().min(1).max(80),
  answers: z.array(answerSchema).min(1).max(MAX_ANSWERS),
});

export type SpokenAnswer = z.infer<typeof answerSchema>;
export type SpeakingRequest = z.infer<typeof requestSchema>;

const criterion = z.object({
  band: z.number().describe("Whole band from 1 to 9"),
  summary: z.string().describe("One or two sentences on this criterion, addressed to the student as you"),
  strengths: z.array(z.string()).describe("Up to 2 specific strengths, quoting the student's words where useful"),
  improvements: z.array(z.string()).describe("Up to 3 specific, practical things to do next"),
});

/** The shape Claude must answer with. */
export const gradeSchema = z.object({
  fluency: criterion,
  lexical: criterion,
  grammar: criterion,
  pronunciation: criterion,
  priorities: z.array(z.string()).describe("The 3 changes that would raise the band most, most important first"),
  answers: z
    .array(
      z.object({
        index: z.number().int().describe("Index of the answer in the list, from 0"),
        comment: z.string().describe("One or two sentences on this answer"),
        better: z.string().describe("A natural improved version of one sentence or short part of the answer, in the student's own ideas"),
      }),
    )
    .describe("One entry per answer, in order"),
  vocabulary: z
    .array(z.object({ used: z.string(), better: z.string() }))
    .describe("Up to 6 words or phrases the student used, each with a more precise or natural alternative"),
  corrections: z
    .array(z.object({ original: z.string(), corrected: z.string(), why: z.string() }))
    .describe("Up to 6 grammar mistakes quoted from the transcript, corrected, with a short reason"),
});

export type Grade = z.infer<typeof gradeSchema>;

export type SpeakingFeedback = {
  overall: number;
  criteria: Record<SpeakingCriterion, CriterionScore>;
  priorities: string[];
  answers: Grade["answers"];
  vocabulary: Grade["vocabulary"];
  corrections: Grade["corrections"];
};

export const wordsIn = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/** Words per minute, or 0 when the answer is too short to measure. */
export function wordsPerMinute(a: Pick<SpokenAnswer, "transcript" | "seconds">): number {
  return a.seconds >= 5 ? Math.round((wordsIn(a.transcript) / a.seconds) * 60) : 0;
}

export const SYSTEM_PROMPT = `You are an experienced, fair IELTS Speaking examiner giving practice feedback to a self-study student preparing for IELTS Academic.

You receive the examiner's questions and a transcript of each spoken answer, made by the browser's automatic speech recognition, with timing figures. Rate the performance on the four IELTS Speaking criteria using whole bands from 1 to 9, as an examiner would:

- Fluency and coherence: length and flow of answers, hesitation, self-correction, logical development, range of linking words and discourse markers. Use the timing figures: answers far below the expected length, a low speaking rate (below about 90 words per minute) or many long pauses lower this band. Very short Part 1 answers (one sentence) and a Part 2 talk well under 90 seconds keep fluency at band 5 or below.
- Lexical resource: range and precision of vocabulary for the topics, idiomatic and less common items, collocation, paraphrase, repetition.
- Grammatical range and accuracy: variety of structures (complex sentences, conditionals, relative clauses, a range of tenses) and how many sentences are error-free.
- Pronunciation: you cannot hear the audio. Estimate it cautiously from indirect evidence only: words the recogniser got wrong or that make no sense in context suggest unclear pronunciation, while a long, accurate transcript at a natural rate suggests the speaker was easy to understand. Never give pronunciation more than one band above the student's fluency band, and say in its summary that it is an estimate from the transcript.

Calibration:
- Mark what is there, not potential. Most learners are between bands 5 and 7; band 8 and above needs consistently natural, precise and flexible language with rare errors.
- Speech recognition drops fillers (um, er) and may add or remove punctuation, so judge sentence boundaries generously, but do not invent features that are not in the transcript.
- An answer marked as typed was written, not spoken: rate its language, but say that fluency and pronunciation could not be judged from it, and give those two criteria the same band as grammar at most.
- Off-topic, memorised-sounding or very short answers limit the bands, as in the real test.

Feedback style:
- Write to the student as "you", in plain English a band 5 learner can understand. Be specific and kind, and quote their words.
- Each improvement is something they can practise this week.
- The "better" version of an answer keeps the student's own ideas and is only slightly above their level, so they can learn from it.
- Do not use em dashes.`;

/** The user message: every question and answer, with timing figures. */
export function gradingPrompt(req: SpeakingRequest): string {
  const lines = req.answers.map((a, i) => {
    const facts = a.spoken
      ? `${a.seconds} seconds, ${wordsIn(a.transcript)} words, about ${wordsPerMinute(a)} words per minute, ${a.longPauses} pauses of 2 seconds or more`
      : "typed, not spoken";
    return `Answer ${i} (Part ${a.part}; ${facts})\nExaminer: ${a.question}\nStudent: ${a.transcript.trim() || "(no answer)"}`;
  });
  const what = req.kind === "test" ? "a full or partial practice Speaking test" : "a short practice exercise from a lesson";
  return `This is ${what}. Rate it and give feedback.\n\n${lines.join("\n\n")}`;
}

export function totalWords(answers: Pick<SpokenAnswer, "transcript">[]): number {
  return answers.reduce((n, a) => n + wordsIn(a.transcript), 0);
}

export { CRITERIA, CRITERION_NAMES };
export type { SpeakingCriterion, SpeakingPart };
