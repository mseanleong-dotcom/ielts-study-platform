import { describe, expect, it } from "vitest";
import { allQuestions, PLACEMENT_TEST } from "@/content/tests";
import { scoreTest } from "./scoring";
import { gapToTarget, needsWork, recommendLessonOrder, speakingPlacement, weakestStart, writingPlacement, preIeltsAverage } from "./placement";
import type { WritingFeedback } from "./writing-score";

const PATH = ["matching_headings", "tfng", "sentence_completion"] as const;

describe("recommendLessonOrder", () => {
  it("puts the weakest type first", () => {
    const order = recommendLessonOrder(
      [
        { type: "matching_headings", correct: 4, total: 4 },
        { type: "tfng", correct: 1, total: 4 },
        { type: "sentence_completion", correct: 2, total: 4 },
      ],
      [...PATH],
    );
    expect(order).toEqual(["tfng", "sentence_completion", "matching_headings"]);
  });
  it("puts types the test did not cover last, in path order", () => {
    const order = recommendLessonOrder(
      [{ type: "tfng", correct: 4, total: 4 }],
      ["matching_headings", "tfng", "ynng"],
    );
    expect(order).toEqual(["tfng", "matching_headings", "ynng"]);
  });
  it("keeps path order on ties", () => {
    const order = recommendLessonOrder(
      PATH.map((type) => ({ type, correct: 2, total: 4 })),
      [...PATH],
    );
    expect(order).toEqual([...PATH]);
  });
});

describe("needsWork and gapToTarget", () => {
  it("lists types below full marks", () => {
    expect(needsWork([{ type: "tfng", correct: 3, total: 4 }, { type: "matching_headings", correct: 4, total: 4 }])).toEqual(["tfng"]);
  });
  it("measures the gap in half bands", () => {
    expect(gapToTarget(5.5, 7)).toBe(1.5);
    expect(gapToTarget(7.5, 7)).toBe(0);
    expect(gapToTarget(6, undefined)).toBeNull();
  });
});

describe("placement test content", () => {
  it("covers every Reading question type and scores a full set of right answers as band 9", () => {
    const qs = allQuestions(PLACEMENT_TEST);
    expect(new Set(qs.map((q) => q.type)).size).toBe(3);
    expect(qs.map((q) => q.number)).toEqual(qs.map((_, i) => i + 1));
    const s = scoreTest(qs, Object.fromEntries(qs.map((q) => [q.number, q.answers[0]])));
    expect(s.band).toBe(9);
  });
});

describe("Writing and Speaking placement parts", () => {
  const wf = (bands: [number, number, number, number]): WritingFeedback => ({
    promptId: "placement-t2",
    task: 2,
    words: 200,
    band: 6,
    criteria: (["task", "coherence", "lexical", "grammar"] as const).map((id, i) => ({
      id, name: id, band: bands[i], summary: "", strengths: [], improvements: [`fix ${id}`, `second ${id}`],
    })),
    overview: "", corrections: [], improvedParagraph: { original: "", improved: "", whatChanged: "" }, nextSteps: [],
  });

  it("gives the first fix of the two weakest Writing criteria, and the lesson for the weakest", () => {
    const e = writingPlacement(wf([6, 7, 5, 5]), "task2-opinion", "2026-12-13T00:00:00Z");
    expect(e.points).toEqual(["fix lexical", "fix grammar"]);
    expect(e.lesson.href).toBe("/writing/learn/writing-language");
    expect(e.band).toBe(6);
  });

  it("sends a weak Task Response to the task's own lesson", () => {
    const e = writingPlacement(wf([5, 6, 6, 6]), "task2-opinion", "2026-12-13T00:00:00Z");
    expect(e.points[0]).toBe("fix task");
    expect(e.lesson.href).toBe("/writing/learn/task2-opinion");
  });

  it("gives two Speaking tips and the lesson for the weakest criterion", () => {
    const c = (band: number) => ({ band, summary: "", strengths: [], improvements: [] });
    const f = { overall: 6, criteria: { fluency: c(5), lexical: c(6), grammar: c(6), pronunciation: c(6) }, priorities: ["a", "b", "c"], answers: [], vocabulary: [], corrections: [] };
    const e = speakingPlacement(f, "2026-12-13T00:00:00Z");
    expect(e.points).toEqual(["a", "b"]);
    expect(e.lesson.href).toBe("/speaking/learn/speaking-part-2");
  });

  it("finds the weakest measured skill", () => {
    expect(weakestStart([{ skill: "Reading", band: 6.5 }, { skill: "Listening", band: undefined }, { skill: "Writing", band: 5.5 }])).toEqual({ skill: "Writing", band: 5.5 });
    expect(weakestStart([{ skill: "Reading", band: undefined }])).toBeUndefined();
  });
});

describe("preIeltsAverage", () => {
  it("suggests Pre-IELTS only when the average is below band 5", () => {
    expect(preIeltsAverage([4, undefined])).toBe(4);
    expect(preIeltsAverage([4, 5.5])).toBe(4.75);
    expect(preIeltsAverage([4.5, 5.5])).toBeUndefined();
    expect(preIeltsAverage([5])).toBeUndefined();
    expect(preIeltsAverage([0, 0])).toBe(0);
    expect(preIeltsAverage([undefined])).toBeUndefined();
  });
});
