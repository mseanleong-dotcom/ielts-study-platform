import { describe, expect, it } from "vitest";
import { CHECK_ITEMS, NOT_SURE } from "@/content/pre-check";
import { PRE_GRAMMAR } from "@/content/pre-grammar";
import { getPreUnit, PRE_UNITS } from "@/content/pre-ielts";
import { checkResult } from "./pre-check";
import { levelOf } from "./pre-ielts";

/** Answers with this many right at each level, and "I'm not sure" for the rest. */
const answers = (a2: number, b1: number) => {
  const left = { a2, b1 };
  return Object.fromEntries(CHECK_ITEMS.map((it, i) => [i, left[it.level]-- > 0 ? it.answer : NOT_SURE.value]));
};

describe("starting check", () => {
  it("has five questions per level, each leading to a unit at that level", () => {
    for (const level of ["a2", "b1"]) expect(CHECK_ITEMS.filter((i) => i.level === level)).toHaveLength(5);
    for (const it of CHECK_ITEMS) {
      expect(it.options.map((o) => o.value)).toContain(it.answer);
      expect(levelOf(getPreUnit(it.unit)!).id, it.unit).toBe(it.level);
    }
    expect(new Set(CHECK_ITEMS.map((i) => i.answer)).size).toBe(3);
  });

  it("suggests the first level that isn't secure", () => {
    expect(checkResult({}).level).toBe("a2");
    expect(checkResult(answers(3, 5)).level).toBe("a2");
    expect(checkResult(answers(4, 0)).level).toBe("b1");
    expect(checkResult(answers(5, 3)).level).toBe("b1");
    expect(checkResult(answers(4, 4)).level).toBe("bridge");
  });

  it("lists the units for the missed questions once each, in order", () => {
    const numbers = checkResult({}).units.map((u) => u.number);
    expect(numbers).toEqual([...new Set(numbers)].sort((a, b) => a - b));
    expect(checkResult(answers(5, 5)).units).toEqual([]);
  });
});

it("puts every unit in one grammar topic", () => {
  expect(PRE_GRAMMAR.flatMap((t) => t.units).sort((a, b) => a - b)).toEqual(PRE_UNITS.map((u) => u.number));
});
