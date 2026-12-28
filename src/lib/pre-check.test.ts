import { describe, expect, it } from "vitest";
import { CHECK_ITEMS, NOT_SURE } from "@/content/pre-check";
import { PRE_GRAMMAR } from "@/content/pre-grammar";
import { getPreUnit, PRE_UNITS } from "@/content/pre-ielts";
import { checkResult } from "./pre-check";
import { begunLevel, levelAdvice, levelOf } from "./pre-ielts";
import type { ProgressState } from "./progress";

/** Answers with this many right at each level, and "I'm not sure" for the rest. */
const answers = (a2: number, b1: number) => {
  const left = { a2, b1 };
  return Object.fromEntries(CHECK_ITEMS.map((it, i) => [i, left[it.level]-- > 0 ? it.answer : NOT_SURE.value]));
};

describe("starting check", () => {
  it("has ten questions per level across four skills, each leading to a unit at that level", () => {
    for (const level of ["a2", "b1"]) {
      const skills = CHECK_ITEMS.filter((i) => i.level === level).map((i) => i.skill);
      expect(skills).toHaveLength(10);
      expect(skills.filter((s) => s === "grammar")).toHaveLength(4);
      for (const skill of ["words", "reading", "listening"]) expect(skills.filter((s) => s === skill)).toHaveLength(2);
    }
    for (const it of CHECK_ITEMS) {
      expect(it.options.map((o) => o.value)).toContain(it.answer);
      expect(levelOf(getPreUnit(it.unit)!).id, it.unit).toBe(it.level);
      expect(Boolean(it.recording)).toBe(it.skill === "listening");
    }
    for (const letter of ["A", "B", "C"]) expect(CHECK_ITEMS.filter((i) => i.answer === letter).length).toBeGreaterThanOrEqual(5);
  });

  it("starts at the lower level when there is any doubt", () => {
    const start = (a2: number, b1: number) => checkResult(answers(a2, b1)).start.number;
    expect(start(0, 0)).toBe(1);
    expect(start(7, 10)).toBe(1);
    expect(start(8, 0)).toBe(21);
    expect(start(10, 7)).toBe(21);
    expect(start(8, 8)).toBe(41);
  });

  it("says what went well, and lists only units up to the suggested level", () => {
    const none = checkResult({});
    expect(none.good).toEqual([]);
    expect(none.weak).toHaveLength(4);
    expect(none.later.every((u) => u.stage === 1 && u.number !== 1)).toBe(true);
    const b1 = checkResult(answers(10, 4));
    expect(b1.good).toEqual(["grammar"]);
    expect(b1.later.map((u) => u.number)).toEqual([32, 36, 37, 38]);
    expect(checkResult(answers(10, 10)).later).toEqual([]);
  });
});

describe("level of a student who skipped the placement test", () => {
  const begun = (...units: number[]) => begunLevel({
    levels: Object.fromEntries(units.map((n) => [`pre-${PRE_UNITS[n - 1].slug}-quiz`, { ok: { 0: true }, first: { 0: true } }])),
  } as unknown as ProgressState);

  it("is the highest level begun, and nothing for a new student", () => {
    expect(begun()).toBeUndefined();
    expect(begun(1)?.id).toBe("a2");
    expect(begun(1, 22)?.id).toBe("b1");
  });
});

describe("changing level after the first unit", () => {
  const quiz = (slug: string, right: number, tried = 8): ProgressState => ({
    lessons: {},
    attempts: [],
    levels: { [`pre-${slug}-quiz`]: { ok: {}, first: Object.fromEntries(Array.from({ length: tried }, (_, i) => [i, i < right])), tries: {} } },
  });
  const advice = (number: number, right: number, tried?: number) => {
    const unit = PRE_UNITS[number - 1];
    return levelAdvice(quiz(unit.slug, right, tried), unit);
  };

  it("offers the next level only for a perfect quiz", () => {
    expect(advice(1, 8)?.href).toBe(`/pre-ielts/${PRE_UNITS[20].slug}`);
    expect(advice(21, 8)?.href).toBe(`/pre-ielts/${PRE_UNITS[40].slug}`);
    expect(advice(41, 8)?.href).toBe("/start");
    expect(advice(1, 7)).toBeUndefined();
  });

  it("offers the level below when most answers were wrong at first", () => {
    expect(advice(21, 3)?.href).toBe(`/pre-ielts/${PRE_UNITS[0].slug}`);
    expect(advice(41, 3)?.href).toBe(`/pre-ielts/${PRE_UNITS[20].slug}`);
    expect(advice(21, 4)).toBeUndefined();
    expect(advice(1, 0)).toBeUndefined();
  });

  it("waits for the whole quiz, and stays out of other units", () => {
    expect(advice(21, 3, 7)).toBeUndefined();
    expect(advice(2, 8)).toBeUndefined();
  });
});

it("puts every unit in one grammar topic", () => {
  expect(PRE_GRAMMAR.flatMap((t) => t.units).sort((a, b) => a - b)).toEqual(PRE_UNITS.map((u) => u.number));
});
