import { describe, expect, it } from "vitest";
import { allQuestions, getTest } from "@/content/tests";
import { isCorrect, LISTENING_BANDS, normalize, rawToBand, scoreTest, wordCount } from "./scoring";

describe("normalize and wordCount", () => {
  it("ignores case, spaces and end punctuation", () => {
    expect(normalize("  Bare   Sand. ")).toBe("bare sand");
  });
  it("counts a hyphenated word as one", () => {
    expect(wordCount("climate-controlled")).toBe(1);
    expect(wordCount("a peat bog")).toBe(3);
  });
});

describe("isCorrect", () => {
  it("accepts any listed answer", () => {
    expect(isCorrect(["bare sand", "sand"], "Sand")).toBe(true);
  });
  it("rejects answers over the word limit", () => {
    expect(isCorrect(["peat bog"], "the peat bog", 2)).toBe(false);
  });
  it("rejects empty answers", () => {
    expect(isCorrect(["TRUE"], "")).toBe(false);
  });
});

describe("rawToBand", () => {
  it("matches the IELTS published benchmarks", () => {
    expect(rawToBand(15)).toBe(5);
    expect(rawToBand(23)).toBe(6);
    expect(rawToBand(30)).toBe(7);
    expect(rawToBand(35)).toBe(8);
  });
  it("covers the ends of the scale", () => {
    expect(rawToBand(40)).toBe(9);
    expect(rawToBand(0)).toBe(0);
  });
});

describe("listening bands", () => {
  it("match the IELTS published Listening benchmarks", () => {
    expect(rawToBand(16, LISTENING_BANDS)).toBe(5);
    expect(rawToBand(15, LISTENING_BANDS)).toBe(4.5);
    expect(rawToBand(23, LISTENING_BANDS)).toBe(6);
    expect(rawToBand(30, LISTENING_BANDS)).toBe(7);
    expect(rawToBand(35, LISTENING_BANDS)).toBe(8);
    expect(rawToBand(40, LISTENING_BANDS)).toBe(9);
  });
});

describe("scoreTest", () => {
  const test = getTest("green-roofs")!;
  const qs = allQuestions(test);

  it("gives band 9 for all correct", () => {
    const answers = Object.fromEntries(qs.map((q) => [q.number, q.answers[0]]));
    const s = scoreTest(qs, answers);
    expect(s.correct).toBe(13);
    expect(s.band).toBe(9);
    expect(s.weakest).toBeNull();
  });

  it("finds the weakest question type", () => {
    const answers: Record<number, string> = {};
    for (const q of qs) if (q.type !== "matching_headings") answers[q.number] = q.answers[0];
    const s = scoreTest(qs, answers);
    expect(s.correct).toBe(9);
    expect(s.raw40).toBe(28);
    expect(s.band).toBe(6.5);
    expect(s.weakest?.type).toBe("matching_headings");
  });
});
