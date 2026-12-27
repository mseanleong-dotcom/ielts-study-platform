import { describe, expect, it } from "vitest";
import { mergeProgress, mergeWriting } from "./merge-progress";
import type { AttemptRecord, ProgressState } from "./progress";
import type { WritingAttempt, WritingState } from "./writing-progress";

const attempt = (testId: string, submittedAt: string, band = 6): AttemptRecord => ({
  testId, submittedAt, band, skill: "reading", secondsUsed: 60, correct: 10, total: 13, raw40: 30, byType: [],
});

describe("mergeProgress", () => {
  it("keeps the newest round of a set that was started again", () => {
    const old = { ok: { 0: "A" }, first: { 0: false }, tries: { 0: 3 } };
    const fresh = { ok: {}, first: {}, tries: {}, round: 1 };
    const state = (p: typeof old | typeof fresh): ProgressState => ({ lessons: {}, attempts: [], levels: { "x:core": p } });
    expect(mergeProgress(state(old), state(fresh)).levels?.["x:core"]).toEqual(fresh);
    expect(mergeProgress(state(fresh), state(old)).levels?.["x:core"]).toEqual(fresh);
    const more = { ok: { 1: "B" }, first: { 1: true }, tries: { 1: 1 }, round: 1 };
    expect(mergeProgress(state(more), state(fresh)).levels?.["x:core"]).toEqual(more);
  });

  it("keeps the browser's progress when the account has none yet", () => {
    const local: ProgressState = { lessons: {}, attempts: [attempt("a", "2026-01-01T00:00:00Z")] };
    expect(mergeProgress(null, local)).toBe(local);
  });

  it("combines tests from both, newest first, without duplicates", () => {
    const shared = attempt("a", "2026-01-02T00:00:00Z");
    const cloud = { lessons: {}, attempts: [shared, attempt("b", "2026-01-01T00:00:00Z")] };
    const local = { lessons: {}, attempts: [attempt("c", "2026-01-03T00:00:00Z"), shared] };
    expect(mergeProgress(cloud, local).attempts.map((a) => a.testId)).toEqual(["c", "a", "b"]);
  });

  it("combines lesson drills and keeps the account's goal and baseline", () => {
    const cloud: Partial<ProgressState> = {
      lessons: { tfng: { ok: { 0: "TRUE" }, first: { 0: true }, tries: { 0: 1 } } },
      goal: { targetBand: 7 },
    };
    const local: ProgressState = {
      lessons: {
        tfng: { ok: { 1: "FALSE" }, first: { 0: false, 1: false }, tries: { 0: 3, 1: 2 } },
        matching_headings: { ok: { 0: "ii" }, first: { 0: true }, tries: { 0: 1 } },
      },
      attempts: [],
      goal: { targetBand: 6 },
      placement: { ...attempt("placement", "2026-01-01T00:00:00Z"), recommended: [] },
    };
    const m = mergeProgress(cloud, local);
    expect(m.lessons.tfng).toEqual({ ok: { 0: "TRUE", 1: "FALSE" }, first: { 0: true, 1: false }, tries: { 0: 3, 1: 2 } });
    expect(m.lessons.matching_headings?.ok).toEqual({ 0: "ii" });
    expect(m.goal).toEqual({ targetBand: 7 });
    expect(m.placement?.testId).toBe("placement");
    expect(m.placementSkipped).toBe(false);
  });
});

describe("mergeWriting", () => {
  const w = (promptId: string, submittedAt: string): WritingAttempt => ({
    promptId, submittedAt, task: 2, secondsUsed: 100, words: 260, band: 6,
    criteria: { task: 6, coherence: 6, lexical: 6, grammar: 6 } as WritingAttempt["criteria"],
    answer: "essay",
  });

  it("combines essays, trims old full feedback and keeps local drafts", () => {
    const cloud: WritingState = { lessons: {}, attempts: [w("p1", "2026-01-01T00:00:00Z")], drafts: { p2: "old", p3: "cloud" } };
    const local: WritingState = { lessons: {}, attempts: [w("p4", "2026-01-02T00:00:00Z")], drafts: { p2: "new", p3: " " } };
    const m = mergeWriting(cloud, local, 1);
    expect(m.attempts.map((a) => a.promptId)).toEqual(["p4", "p1"]);
    expect(m.attempts[1].answer).toBeUndefined();
    expect(m.drafts).toEqual({ p2: "new", p3: "cloud" });
  });
});
