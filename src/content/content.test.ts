import { describe, expect, it } from "vitest";
import { LESSONS } from "./lessons";
import { allGroups, allQuestions, PLACEMENT_TEST, playableTests } from "./tests";
import { FULL_TESTS } from "./full-tests";
import { TYPED_TYPES } from "./types";
import { scoreTest, wordCount } from "@/lib/scoring";

const ALL = [...playableTests(), PLACEMENT_TEST];

describe.each(ALL.map((t) => [t.id, t] as const))("test %s", (_id, test) => {
  const qs = allQuestions(test);

  it("numbers questions 1 to N with no gaps", () => {
    expect(qs.map((q) => q.number)).toEqual(qs.map((_, i) => i + 1));
  });

  it("has answers that the options and word limits allow", () => {
    for (const g of allGroups(test)) {
      for (const q of g.questions) {
        expect(q.type).toBe(g.type);
        expect(q.answers.length).toBeGreaterThan(0);
        const opts = q.options ?? g.options;
        if (q.type === "matching_headings" || q.type === "matching_information" || q.type === "multiple_choice") {
          expect(opts?.map((o) => o.value)).toContain(q.answers[0]);
        }
        if (TYPED_TYPES.includes(q.type)) {
          for (const a of q.answers) expect(wordCount(a)).toBeLessThanOrEqual(q.wordLimit ?? 2);
        }
        const paras = test.parts.find((p) => p.groups.includes(g))!.passage.paragraphs.map((p) => p.label);
        expect(paras).toContain(q.paragraph);
      }
    }
  });

  it("finds every typed answer in its passage", () => {
    for (const p of test.parts) {
      const text = p.passage.paragraphs.map((x) => x.text).join(" ").toLowerCase();
      for (const q of p.groups.flatMap((g) => g.questions)) {
        if (TYPED_TYPES.includes(q.type)) expect(text).toContain(q.answers[0].toLowerCase());
      }
    }
  });

  it("scores band 9 when every answer is right", () => {
    const s = scoreTest(qs, Object.fromEntries(qs.map((q) => [q.number, q.answers[0]])));
    expect(s.correct).toBe(qs.length);
    expect(s.band).toBe(9);
  });
});

describe("full tests", () => {
  it.each(FULL_TESTS.map((t) => [t.id, t] as const))("%s has 3 passages, 40 questions, 60 minutes", (_id, t) => {
    expect(t.parts).toHaveLength(3);
    expect(allQuestions(t)).toHaveLength(40);
    expect(t.durationMin).toBe(60);
  });

  it.each(FULL_TESTS.flatMap((t) => t.parts.map((p) => [p.passage.title, p] as const)))(
    "passage %s is exam length (700 to 900 words)",
    (_title, p) => {
      const words = p.passage.paragraphs.reduce((n, para) => n + para.text.trim().split(/\s+/).length, 0);
      expect(words).toBeGreaterThanOrEqual(700);
      expect(words).toBeLessThanOrEqual(900);
    },
  );
});

describe("lessons", () => {
  it("cover all 7 Reading question types once", () => {
    expect(new Set(LESSONS.map((l) => l.type)).size).toBe(7);
    expect(LESSONS).toHaveLength(7);
  });
  it("have drill answers that their options allow", () => {
    for (const l of LESSONS)
      for (const d of l.drill) {
        const opts = d.options ?? l.drillOptions;
        if (opts && l.type !== "diagram_labelling") expect(opts.map((o) => o.value)).toContain(d.answers[0]);
      }
  });
});
