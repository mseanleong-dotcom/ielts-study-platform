import { describe, expect, it } from "vitest";
import { GRAMMAR_BANDS, GRAMMAR_LADDERS, GRAMMAR_LEVELS, JAE_GRAMMAR_UNITS, grammarForJae } from "./grammar";
import { JAE_UNITS } from "./jae";

describe("grammar by band", () => {
  it("has one level per band, in order", () => {
    expect(GRAMMAR_LEVELS.map((l) => l.band)).toEqual(GRAMMAR_BANDS);
    expect(new Set(GRAMMAR_LEVELS.map((l) => l.slug)).size).toBe(GRAMMAR_LEVELS.length);
  });

  it("has unique structure ids", () => {
    const ids = GRAMMAR_LEVELS.flatMap((l) => l.structures.map((s) => s.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const l of GRAMMAR_LEVELS) {
    describe(`Band ${l.band}`, () => {
      it("has at least 5 full structures", () => {
        expect(l.structures.length).toBeGreaterThanOrEqual(5);
        for (const s of l.structures) {
          expect(s.what && s.use && s.mistake.wrong && s.mistake.right && s.mistake.why, s.id).toBeTruthy();
          expect(s.form.length, s.id).toBeGreaterThanOrEqual(2);
          expect(s.examples.length, s.id).toBeGreaterThanOrEqual(3);
          expect(s.mistake.wrong, s.id).not.toBe(s.mistake.right);
        }
      });
      it("has a quiz whose answers are among the options", () => {
        expect(l.quiz.length).toBeGreaterThanOrEqual(8);
        for (const q of l.quiz) {
          expect(q.options?.length, q.prompt).toBe(4);
          expect(new Set(q.options!.map((o) => o.label)).size, q.prompt).toBe(4);
          expect(q.options!.map((o) => o.value), q.prompt).toContain(q.answers[0]);
          expect(q.hint && q.why, q.prompt).toBeTruthy();
          // Answers are moved between letters, so explanations must not name one.
          expect(q.why, q.prompt).not.toMatch(/\b(option|answer) [A-D]\b/);
        }
      });
    });
  }

  it("spreads quiz answers across A to D", () => {
    const counts: Record<string, number> = {};
    for (const l of GRAMMAR_LEVELS) for (const q of l.quiz) counts[q.answers[0]] = (counts[q.answers[0]] ?? 0) + 1;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    for (const c of "ABCD") expect(counts[c] ?? 0, c).toBeGreaterThan(total / 8);
  });

  it("has ladders with every band", () => {
    expect(GRAMMAR_LADDERS.length).toBeGreaterThanOrEqual(5);
    for (const g of GRAMMAR_LADDERS) for (const b of GRAMMAR_BANDS) expect(g.versions[b], g.idea).toBeTruthy();
  });

  it("tags only real JAE Language Use units, and covers each one", () => {
    const slugs = new Set(JAE_UNITS.map((u) => u.slug));
    for (const u of Object.keys(JAE_GRAMMAR_UNITS)) {
      expect(slugs.has(u), u).toBe(true);
      expect(grammarForJae(u).length, u).toBeGreaterThanOrEqual(2);
    }
  });
});
