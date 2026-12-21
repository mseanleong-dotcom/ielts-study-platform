import { describe, expect, it } from "vitest";
import { PARAGRAPHS, PARAGRAPH_PLANS, TEMPLATE_BANDS, TEMPLATE_LEVELS, modelAnswer, wordCount } from "./templates";

describe("paragraph templates by band", () => {
  it("has one level per band, in order", () => {
    expect(TEMPLATE_LEVELS.map((l) => l.band)).toEqual(TEMPLATE_BANDS);
    expect(new Set(TEMPLATE_LEVELS.map((l) => l.slug)).size).toBe(TEMPLATE_LEVELS.length);
  });

  for (const l of TEMPLATE_LEVELS) {
    describe(`Band ${l.band}`, () => {
      it("has every paragraph of both tasks, complete", () => {
        for (const p of PARAGRAPHS) {
          const t = l.paragraphs[p.id];
          expect(t, p.id).toBeTruthy();
          expect(t.frame.length, p.id).toBeGreaterThanOrEqual(1);
          expect(t.example && t.why && t.avoid, p.id).toBeTruthy();
          expect(t.frame.some((f) => /\[.+\]/.test(f)), p.id).toBe(true);
        }
      });
      it("has model answers that meet the word limits", () => {
        expect(wordCount(modelAnswer(l, 1).join(" "))).toBeGreaterThanOrEqual(150);
        expect(wordCount(modelAnswer(l, 2).join(" "))).toBeGreaterThanOrEqual(250);
      });
      it("has a quiz whose answers are among the options", () => {
        expect(l.quiz.length).toBeGreaterThanOrEqual(6);
        for (const q of l.quiz) {
          expect(q.options?.length, q.prompt).toBe(4);
          expect(new Set(q.options!.map((o) => o.label)).size, q.prompt).toBe(4);
          expect(q.options!.map((o) => o.value), q.prompt).toContain(q.answers[0]);
          expect(q.hint && q.why, q.prompt).toBeTruthy();
          expect(q.why, q.prompt).not.toMatch(/\b(option|answer) [A-D]\b/);
        }
      });
    });
  }

  it("spreads quiz answers across A to D", () => {
    const counts: Record<string, number> = {};
    for (const l of TEMPLATE_LEVELS) for (const q of l.quiz) counts[q.answers[0]] = (counts[q.answers[0]] ?? 0) + 1;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    for (const c of "ABCD") expect(counts[c] ?? 0, c).toBeGreaterThan(total / 8);
  });

  it("has a paragraph plan for every Task 1 and Task 2 type", () => {
    expect(PARAGRAPH_PLANS.filter((p) => p.task === 1).length).toBeGreaterThanOrEqual(4);
    expect(PARAGRAPH_PLANS.filter((p) => p.task === 2).length).toBeGreaterThanOrEqual(5);
  });
});
