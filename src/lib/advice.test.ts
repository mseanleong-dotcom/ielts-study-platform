import { describe, expect, it } from "vitest";
import { getTest } from "@/content/tests";
import { classify, diagnose, weeklyPlan, weeksUntil } from "./advice";

const test = getTest("green-roofs")!;
const [mh, tf, sc] = test.parts[0].groups;
const q = (n: number) => test.parts[0].groups.flatMap((g) => g.questions).find((x) => x.number === n)!;

describe("classify", () => {
  it("spots FALSE / NOT GIVEN confusion both ways", () => {
    expect(classify(q(6), "NOT GIVEN", tf)).toBe("false_vs_not_given"); // answer FALSE
    expect(classify(q(8), "FALSE", tf)).toBe("false_vs_not_given"); // answer NOT GIVEN
  });
  it("spots TRUE given for a NOT GIVEN statement", () => {
    expect(classify(q(9), "TRUE", tf)).toBe("not_given_as_true");
  });
  it("separates distractor headings from another paragraph's heading", () => {
    expect(classify(q(1), "vi", mh)).toBe("heading_distractor");
    expect(classify(q(1), "iii", mh)).toBe("heading_other_paragraph");
  });
  it("spots word-limit, spelling and wrong-word mistakes", () => {
    expect(classify(q(12), "the bare sand", sc)).toBe("over_word_limit");
    expect(classify(q(10), "evapotranspiraton", sc)).toBe("spelling");
    expect(classify(q(11), "concrete", sc)).toBe("wrong_words");
  });
  it("treats empty answers as blank", () => {
    expect(classify(q(5), "", tf)).toBe("blank");
  });
});

describe("classify, newer question types", () => {
  const yn = { number: 1, type: "ynng" as const, prompt: "", answers: ["NOT GIVEN"], paragraph: "A", explanation: "" };
  it("spots YES given when the writer gives no view, and NO / NOT GIVEN confusion", () => {
    expect(classify(yn, "YES")).toBe("not_given_as_yes");
    expect(classify(yn, "NO")).toBe("no_vs_not_given");
  });
  it("names matching-information and multiple-choice mistakes", () => {
    expect(classify({ ...yn, type: "matching_information", answers: ["B"] }, "C")).toBe("wrong_paragraph");
    expect(classify({ ...yn, type: "multiple_choice", answers: ["A"] }, "B")).toBe("mc_distractor");
  });
  it("treats diagram labels like other typed answers", () => {
    expect(classify({ ...yn, type: "diagram_labelling", answers: ["gutter"], wordLimit: 2 }, "guttter")).toBe("spelling");
  });
});

describe("diagnose", () => {
  it("groups patterns per type, most frequent first, with up to 3 tips", () => {
    const advice = diagnose(test.parts[0].groups, { 5: "TRUE", 6: "NOT GIVEN", 7: "NOT GIVEN", 8: "FALSE", 9: "TRUE" });
    const t = advice.find((a) => a.type === "tfng")!;
    expect(t.correct).toBe(1);
    expect(t.patterns[0]).toEqual({ id: "false_vs_not_given", count: 3, questions: [6, 7, 8] });
    expect(t.tips.length).toBeGreaterThanOrEqual(2);
    expect(t.tips.length).toBeLessThanOrEqual(3);
  });
});

describe("weeksUntil", () => {
  const today = new Date(2026, 11, 9);
  it("counts whole weeks to the exam, capped at 12", () => {
    expect(weeksUntil("2027-01-06", today)).toBe(4);
    expect(weeksUntil("2028-01-01", today)).toBe(12);
  });
  it("uses at least 1 week, and 4 when no date is set", () => {
    expect(weeksUntil("2026-12-10", today)).toBe(1);
    expect(weeksUntil(undefined, today)).toBe(4);
  });
});

describe("weeklyPlan", () => {
  const href = (t: string) => `/learn/${t}`;
  it("covers weak types first and ends with a full practice test", () => {
    const plan = weeklyPlan(["tfng", "matching_headings"], 4, href, "/test/x");
    expect(plan.map((w) => w.focus)).toEqual(["tfng", "matching_headings", "tfng", "mixed"]);
    expect(plan[2].tasks[0].label).toMatch(/Review/);
  });
  it("fits a one-week runway", () => {
    expect(weeklyPlan(["tfng"], 1, href, "/test/x").map((w) => w.focus)).toEqual(["tfng"]);
  });
});

describe("listening patterns", () => {
  const base = { number: 1, paragraph: "1", explanation: "" };
  it("names listening mistakes in listening terms", () => {
    expect(classify({ ...base, type: "l_multiple_choice", prompt: "", answers: ["B"] }, "A")).toBe("listen_distractor");
    expect(classify({ ...base, type: "l_map_labelling", prompt: "", answers: ["B"] }, "A")).toBe("map_position");
    expect(classify({ ...base, type: "l_matching", prompt: "", answers: ["B"] }, "A")).toBe("listen_matching");
    expect(classify({ ...base, type: "l_form_completion", prompt: "", answers: ["Lindqvist"], wordLimit: 1 }, "Lindquist")).toBe("listen_spelling");
    expect(classify({ ...base, type: "l_form_completion", prompt: "", answers: ["Saturday"], wordLimit: 1 }, "Sunday")).toBe("missed_detail");
  });
});
