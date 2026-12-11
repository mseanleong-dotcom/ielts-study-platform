import { describe, expect, it } from "vitest";
import { countWords, describeVisual, getPrompt, WRITING_PROMPTS, WRITING_TESTS } from "./prompts";
import { getWritingLesson, WRITING_LESSONS } from "./lessons";

describe("writing prompts", () => {
  it("have unique ids, a known lesson, and the right length rules", () => {
    expect(new Set(WRITING_PROMPTS.map((p) => p.id)).size).toBe(WRITING_PROMPTS.length);
    for (const p of WRITING_PROMPTS) {
      expect(getWritingLesson(p.lesson), p.id).toBeDefined();
      expect(p.minWords).toBe(p.task === 1 ? 150 : 250);
      expect(p.minutes).toBe(p.task === 1 ? 20 : 40);
      expect(Boolean(p.visual), p.id).toBe(p.task === 1);
    }
  });

  it("chart data is complete and fits the axis", () => {
    for (const p of WRITING_PROMPTS.map((x) => x.visual).concat(WRITING_LESSONS.map((l) => l.model.visual))) {
      if (!p) continue;
      if (p.kind === "line") for (const s of p.series) { expect(s.values).toHaveLength(p.xLabels.length); expect(Math.max(...s.values)).toBeLessThanOrEqual(p.yMax); }
      if (p.kind === "bar") for (const s of p.series) { expect(s.values).toHaveLength(p.categories.length); expect(Math.max(...s.values)).toBeLessThanOrEqual(p.yMax); }
      if (p.kind === "pie") for (const pie of p.pies) expect(pie.slices.reduce((a, s) => a + s.value, 0)).toBe(100);
      if (p.kind === "table") for (const r of p.rows) expect(r.values).toHaveLength(p.columns.length);
    }
  });

  it("describes every visual as text for the marker", () => {
    for (const p of WRITING_PROMPTS) if (p.visual) expect(describeVisual(p.visual).length, p.id).toBeGreaterThan(60);
    expect(describeVisual(getPrompt("t1-cycling")!.visual!)).toContain("Harlow Bay: 2004 12, 2008 15");
  });

  it("full tests pair a Task 1 with a Task 2", () => {
    for (const t of WRITING_TESTS) {
      expect(getPrompt(t.task1)?.task).toBe(1);
      expect(getPrompt(t.task2)?.task).toBe(2);
    }
  });
});

describe("writing lessons", () => {
  it("drill answers are among the options and practice prompts exist", () => {
    expect(new Set(WRITING_LESSONS.map((l) => l.slug)).size).toBe(WRITING_LESSONS.length);
    for (const l of WRITING_LESSONS) {
      expect(getPrompt(l.practice), l.slug).toBeDefined();
      for (const d of l.drill) expect(d.options.map((o) => o.value), d.prompt).toContain(d.answer);
    }
  });

  it("model answers meet the word minimum for their task", () => {
    for (const l of WRITING_LESSONS) {
      if (l.task === "both") continue;
      expect(countWords(l.model.answer), l.slug).toBeGreaterThanOrEqual(l.task === 1 ? 150 : 250);
    }
  });
});

describe("countWords", () => {
  it("counts words, not spaces or punctuation", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("  The graph   shows a well-known trend.\n\nIt rose - sharply. ")).toBe(9);
    expect(countWords("In 2004, 12,000 trips")).toBe(4);
  });
});
