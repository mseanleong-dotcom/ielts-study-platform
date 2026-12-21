import { describe, expect, it } from "vitest";
import { LESSONS } from "@/content/lessons";
import { FRAMES, getFrame, DEFAULT_FRAME } from "@/content/frames";
import { VOCAB_TOPICS, vocabQuizKey } from "@/content/vocabulary";
import { bandHistory, daysToExam, latestBands, lessonsCompleted, vocabularySummary } from "./dashboard";
import type { AttemptRecord, ProgressState } from "./progress";
import type { WritingState } from "./writing-progress";

const attempt = (over: Partial<AttemptRecord>): AttemptRecord => ({
  testId: "green-roofs", submittedAt: "2026-12-01T10:00:00Z", secondsUsed: 600, correct: 10, total: 13, raw40: 30, band: 7, byType: [], ...over,
});
const noWriting: WritingState = { lessons: {}, attempts: [], drafts: {} };

describe("bandHistory", () => {
  it("splits attempts by skill, oldest first, treating old attempts as Reading", () => {
    const p: ProgressState = {
      lessons: {},
      attempts: [
        attempt({ submittedAt: "2026-12-05T00:00:00Z", band: 7.5 }),
        attempt({ skill: "listening", band: 6 }),
        attempt({ testId: "placement-1", submittedAt: "2026-11-01T00:00:00Z", band: 6 }),
      ],
    };
    const h = bandHistory(p, noWriting);
    expect(h.reading.map((x) => x.band)).toEqual([6, 7.5]);
    expect(h.reading[0].label).toMatch(/^Placement test/);
    expect(h.listening).toHaveLength(1);
    expect(h.writing).toEqual([]);
  });

  it("only counts Speaking attempts that were marked", () => {
    const p: ProgressState = {
      lessons: {},
      attempts: [],
      speaking: [
        { kind: "test", id: "s1", parts: [1, 2, 3], submittedAt: "2026-12-02T00:00:00Z", answers: [] },
        { kind: "test", id: "s1", parts: [2], submittedAt: "2026-12-03T00:00:00Z", answers: [], feedback: { overall: 6.5 } as never },
      ],
    };
    expect(bandHistory(p, noWriting).speaking).toEqual([{ at: "2026-12-03T00:00:00Z", band: 6.5, label: "Test · Part 2" }]);
  });
});

describe("latestBands", () => {
  it("gives an overall band only with all four skills, rounded as IELTS does", () => {
    const pt = (band: number) => [{ at: "x", band, label: "" }];
    expect(latestBands({ reading: pt(7), listening: pt(6), writing: [], speaking: pt(6) }).overall).toBeUndefined();
    // 6.75 average rounds up to 7.
    expect(latestBands({ reading: pt(7.5), listening: pt(7), writing: pt(6), speaking: pt(6.5) }).overall).toBe(7);
  });
});

describe("lessonsCompleted and vocabularySummary", () => {
  it("counts a lesson once its whole drill is right", () => {
    const l = LESSONS[0];
    const ok = Object.fromEntries(l.drill.map((_, i) => [i, "x"]));
    const p: ProgressState = { lessons: { [l.type]: { ok, first: {}, tries: {} } }, attempts: [] };
    expect(lessonsCompleted(p, noWriting).reading).toEqual({ done: 1, total: LESSONS.length });
  });

  it("counts finished topic quizzes and right answers", () => {
    const t = VOCAB_TOPICS[0];
    const ok = Object.fromEntries(t.quiz.map((_, i) => [i, "x"]));
    const v = vocabularySummary({ lessons: {}, attempts: [], levels: { [vocabQuizKey(t.slug)]: { ok, first: {}, tries: {} } } });
    expect(v.topics.done).toBe(1);
    expect(v.questions.done).toBe(t.quiz.length);
  });
});

describe("daysToExam", () => {
  it("counts whole days and hides past dates", () => {
    const today = new Date(2026, 11, 16, 15, 0);
    expect(daysToExam("2026-12-26", today)).toBe(10);
    expect(daysToExam("2026-12-16", today)).toBe(0);
    expect(daysToExam("2026-12-01", today)).toBeNull();
    expect(daysToExam(undefined, today)).toBeNull();
  });
});

describe("frames", () => {
  it("have unique, database-safe ids and windows inside the frame", () => {
    expect(new Set(FRAMES.map((f) => f.id)).size).toBe(FRAMES.length);
    for (const f of FRAMES) {
      expect(f.id).toMatch(/^[a-z0-9-]{1,40}$/);
      expect(f.window.x + f.window.w).toBeLessThanOrEqual(100);
      expect(f.window.y + f.window.h).toBeLessThanOrEqual(100);
    }
    expect(getFrame("gone")).toBe(DEFAULT_FRAME);
  });

  it("all sit in a known group, and every group has at least three", async () => {
    const { FRAME_GROUPS } = await import("@/content/frames");
    for (const f of FRAMES) expect(FRAME_GROUPS).toContain(f.group);
    for (const g of FRAME_GROUPS) expect(FRAMES.filter((f) => f.group === g).length).toBeGreaterThanOrEqual(3);
  });
});

describe("grammarSummary", () => {
  it("counts finished bands and right answers", async () => {
    const { GRAMMAR_LEVELS, grammarQuizKey } = await import("@/content/grammar");
    const { grammarSummary } = await import("./dashboard");
    const l = GRAMMAR_LEVELS[0];
    const ok = Object.fromEntries(l.quiz.map((_, i) => [i, "A"]));
    const g = grammarSummary({ lessons: {}, attempts: [], levels: { [grammarQuizKey(l.slug)]: { ok, first: {}, tries: {} } } });
    expect(g.bands).toEqual({ done: 1, total: GRAMMAR_LEVELS.length });
    expect(g.questions.done).toBe(l.quiz.length);
  });
});

describe("templatesSummary", () => {
  it("counts finished bands and right answers", async () => {
    const { TEMPLATE_LEVELS, templateQuizKey } = await import("@/content/templates");
    const { templatesSummary } = await import("./dashboard");
    const l = TEMPLATE_LEVELS[1];
    const ok = Object.fromEntries(l.quiz.map((_, i) => [i, "A"]));
    const t = templatesSummary({ lessons: {}, attempts: [], levels: { [templateQuizKey(l.slug)]: { ok, first: {}, tries: {} } } });
    expect(t.bands).toEqual({ done: 1, total: TEMPLATE_LEVELS.length });
    expect(t.questions.done).toBe(l.quiz.length);
  });
});
