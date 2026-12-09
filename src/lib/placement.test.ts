import { describe, expect, it } from "vitest";
import { allQuestions, PLACEMENT_TEST } from "@/content/tests";
import { scoreTest } from "./scoring";
import { gapToTarget, needsWork, recommendLessonOrder } from "./placement";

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
