import { describe, expect, it } from "vitest";
import { VOCAB_BANDS, VOCAB_TOPICS } from "./vocabulary";

describe("vocabulary topics", () => {
  it("have unique slugs", () => {
    expect(new Set(VOCAB_TOPICS.map((t) => t.slug)).size).toBe(VOCAB_TOPICS.length);
  });

  for (const t of VOCAB_TOPICS) {
    describe(t.name, () => {
      it("has a full word bank", () => {
        expect(t.upgrades.length).toBeGreaterThanOrEqual(6);
        for (const u of t.upgrades) {
          expect(u.band5 && u.band6 && u.band7 && u.band8 && u.band9 && u.example, u.band6).toBeTruthy();
        }
      });
      it("has collocations at every band", () => {
        for (const b of VOCAB_BANDS) expect(t.collocations.filter((c) => c.band === b).length, `band ${b}`).toBeGreaterThanOrEqual(5);
        expect(new Set(t.collocations.map((c) => c.phrase)).size).toBe(t.collocations.length);
      });
      it("has paraphrase ladders with every band", () => {
        expect(t.paraphrases.length).toBeGreaterThanOrEqual(5);
        for (const p of t.paraphrases) for (const b of VOCAB_BANDS) expect(p.versions[b], p.original).toBeTruthy();
      });
      it("has a quiz whose answers are among the options", () => {
        expect(t.quiz.length).toBeGreaterThanOrEqual(6);
        for (const q of t.quiz) {
          expect(q.options?.length, q.prompt).toBe(4);
          expect(q.options!.map((o) => o.value), q.prompt).toContain(q.answers[0]);
          expect(q.hint && q.why, q.prompt).toBeTruthy();
        }
      });
    });
  }

  it("spreads quiz answers across A to D", () => {
    const counts: Record<string, number> = {};
    for (const t of VOCAB_TOPICS) for (const q of t.quiz) counts[q.answers[0]] = (counts[q.answers[0]] ?? 0) + 1;
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    for (const l of "ABCD") expect(counts[l] ?? 0, l).toBeGreaterThan(total / 8);
  });
});
