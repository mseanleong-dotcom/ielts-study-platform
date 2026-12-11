import { describe, expect, it } from "vitest";
import { overallFromCriteria } from "./ai/bands";
import { speakingPlan, timingNotes, weakOrder } from "./speaking-advice";
import { gradingPrompt, requestSchema, totalWords, wordsPerMinute, type SpokenAnswer } from "./speaking-feedback";

const ans = (part: 1 | 2 | 3, words: number, seconds = 30, longPauses = 0, question = "Q"): SpokenAnswer => ({
  part,
  question,
  transcript: Array(words).fill("word").join(" "),
  seconds,
  longPauses,
  spoken: true,
});

const crit = (band: number) => ({ band, summary: "", strengths: [], improvements: [] });

describe("speaking overall band", () => {
  it("averages the four criteria with IELTS rounding", () => {
    expect(overallFromCriteria([6, 6, 6, 7])).toBe(6.5); // 6.25 rounds up to 6.5
    expect(overallFromCriteria([6, 7, 7, 7])).toBe(7); // 6.75 rounds up to 7
    expect(overallFromCriteria([6, 6, 7, 7])).toBe(6.5);
    expect(overallFromCriteria([5, 5, 6, 6])).toBe(5.5);
  });
});

describe("weakOrder", () => {
  it("puts the weakest criterion first and keeps the official order for ties", () => {
    const order = weakOrder({ criteria: { fluency: crit(6), lexical: crit(5), grammar: crit(5), pronunciation: crit(7) } });
    expect(order).toEqual(["lexical", "grammar", "fluency", "pronunciation"]);
  });
});

describe("timingNotes", () => {
  it("flags short Part 1 answers, a short long turn and short Part 3 answers", () => {
    const notes = timingNotes([
      ans(1, 8), ans(1, 10), ans(1, 30),
      ans(2, 120, 70, 0, "Here is your topic. Describe a place. You should say: where it is"),
      ans(3, 20), ans(3, 25),
    ]);
    expect(notes.map((n) => n.lesson.slug)).toEqual(["speaking-part-1", "speaking-part-2", "speaking-part-3"]);
    expect(notes[1].text).toContain("70 seconds");
  });

  it("flags frequent long pauses but ignores typed answers", () => {
    expect(timingNotes([ans(3, 100, 60, 5)]).some((n) => n.text.includes("paused"))).toBe(true);
    expect(timingNotes([{ ...ans(1, 5), spoken: false }])).toEqual([]);
  });
});

describe("speakingPlan", () => {
  it("covers the weakest criteria first and ends with a full test", () => {
    const plan = speakingPlan(["fluency", "grammar", "lexical", "pronunciation"], 4, "/speaking/test/speaking-1");
    expect(plan.map((w) => w.focus)).toEqual(["fluency", "grammar", "lexical", "mixed"]);
    expect(plan[0].tasks[0].href).toBe("/speaking/learn/speaking-part-2");
  });
});

describe("speaking feedback request", () => {
  it("accepts a valid request and rejects one with too many answers", () => {
    expect(requestSchema.safeParse({ kind: "test", id: "speaking-1", answers: [ans(1, 30)] }).success).toBe(true);
    expect(requestSchema.safeParse({ kind: "test", id: "speaking-1", answers: Array(21).fill(ans(1, 3)) }).success).toBe(false);
  });

  it("gives Claude the timing figures for spoken answers only", () => {
    const prompt = gradingPrompt({ kind: "test", id: "x", answers: [ans(1, 30, 15, 1), { ...ans(3, 40), spoken: false }] });
    expect(prompt).toContain("15 seconds, 30 words, about 120 words per minute, 1 pauses");
    expect(prompt).toContain("typed, not spoken");
    expect(totalWords([ans(1, 30), ans(2, 12)])).toBe(42);
    expect(wordsPerMinute({ transcript: "a b", seconds: 2 })).toBe(0);
  });
});
