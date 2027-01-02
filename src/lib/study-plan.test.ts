import { describe, expect, it } from "vitest";
import { ALL_LESSONS, lessonForType } from "@/content/lessons";
import { LISTENING_TESTS } from "@/content/listening-tests";
import { SPEAKING_LESSONS, SPEAKING_TESTS } from "@/content/speaking";
import { playableTests } from "@/content/tests";
import type { QuestionType } from "@/content/types";
import { WRITING_LESSONS } from "@/content/writing/lessons";
import { WRITING_TESTS } from "@/content/writing/prompts";
import type { AttemptRecord, ProgressState, SpeakingAttempt } from "./progress";
import { mergeLesson } from "./merge-progress";
import { PLAN_PRACTICE, PLAN_TESTS, studyPlan } from "./study-plan";
import type { WritingAttempt, WritingState } from "./writing-progress";

const today = new Date(2027, 0, 2);
const inWeeks = (n: number) => new Date(Date.UTC(2027, 0, 2 + n * 7)).toISOString().slice(0, 10);
const noWriting: WritingState = { lessons: {}, attempts: [], drafts: {} };
const attempt = (skill: "reading" | "listening", band: number, byType: [QuestionType, number, number][], over: Partial<AttemptRecord> = {}): AttemptRecord => ({
  testId: "placement", skill, submittedAt: "2027-01-01T10:00:00Z", secondsUsed: 1, correct: 1, total: 13, raw40: 20, band,
  byType: byType.map(([type, correct, total]) => ({ type, correct, total })), ...over,
});
const essay = (band: number, criteria = { task: 6, coherence: 5, lexical: 6, grammar: 6 }, over: Partial<WritingAttempt> = {}): WritingAttempt => ({
  promptId: "t2-transport", task: 2, submittedAt: "2027-01-01T11:00:00Z", secondsUsed: 1, words: 260, band, criteria, ...over,
});
const spoken = (band: number): SpeakingAttempt => ({
  kind: "test", id: "speaking-1", parts: [1, 2, 3], submittedAt: "2027-01-01T12:00:00Z", answers: [],
  feedback: { overall: band, criteria: { fluency: { band: band + 1 }, lexical: { band }, grammar: { band }, pronunciation: { band } } } as never,
});
const full: ProgressState = {
  lessons: {},
  attempts: [attempt("reading", 6, [["tfng", 1, 5], ["matching_headings", 3, 4]]), attempt("listening", 7, [["l_matching", 2, 4]])],
  speaking: [spoken(6.5)],
};
const fullWriting: WritingState = { ...noWriting, attempts: [essay(5.5)] };
const doneDrill = (type: QuestionType, at?: string) => ({
  ok: Object.fromEntries(lessonForType(type)!.drill.map((_, i) => [i, "x"])), first: {}, tries: {}, at,
});

describe("studyPlan", () => {
  it("shows nothing without a band", () => {
    expect(studyPlan({ lessons: {}, attempts: [] }, noWriting, today)).toBeNull();
  });

  it("starts with the weakest skill and covers all four in the 4-week plan", () => {
    const p = studyPlan(full, fullWriting, today)!;
    expect(p.measured.map((m) => m.skill)).toEqual(["writing", "reading", "speaking", "listening"]);
    expect(p.weeks.map((w) => w.kind)).toEqual(["study", "study", "study", "check"]);
    expect(p.weeks.slice(0, 3).map((w) => w.skills)).toEqual([["writing", "reading"], ["writing", "speaking"], ["writing", "listening"]]);
    expect(p.weeks[3].tasks.map((t) => t.skill).sort()).toEqual(["listening", "reading", "speaking", "writing"]);
    expect(p.weeks[0].tasks[0].href).toBe("/writing/learn/writing-language");
    expect(p.weeks[0].tasks[2].href).toBe("/learn/true-false-not-given");
    expect(p.next.href).toBe(p.weeks[0].tasks[0].href);
  });

  it("never overlaps, whatever the exam date and results", () => {
    const states: [ProgressState, WritingState][] = [
      [full, fullWriting],
      [{ lessons: {}, attempts: [full.attempts[0]] }, noWriting],
      [{ lessons: {}, attempts: [], speaking: [spoken(5)] }, noWriting],
      [{ ...full, attempts: [attempt("listening", 4, [["l_matching", 0, 4]])] }, fullWriting],
    ];
    const lessons: Record<string, number> = {
      reading: ALL_LESSONS.filter((l) => l.skill !== "listening").length, listening: ALL_LESSONS.filter((l) => l.skill === "listening").length,
      writing: WRITING_LESSONS.length, speaking: SPEAKING_LESSONS.length,
    };
    for (const [progress, writing] of states) {
      for (let n = 1; n <= 12; n++) {
        const p = studyPlan({ ...progress, goal: { targetBand: 7, examDate: inWeeks(n) } }, writing, today)!;
        expect(p.weeks.map((w) => w.week)).toEqual(Array.from({ length: n }, (_, i) => i + 1));
        const seen: Record<string, string[]> = { reading: [], listening: [], writing: [], speaking: [] };
        const tests: string[] = [];
        for (const w of p.weeks) {
          expect(new Set(w.skills).size).toBe(w.skills.length);
          expect(new Set(w.tasks.map((t) => t.label)).size).toBe(w.tasks.length);
          if (w.kind === "check") tests.push(...w.tasks.filter((t) => !t.label.endsWith("again")).map((t) => t.href));
          else for (const s of w.skills) seen[s].push(w.tasks.find((t) => t.skill === s)!.href);
        }
        expect(new Set(tests).size).toBe(tests.length);
        for (const [s, hrefs] of Object.entries(seen)) {
          const firstRound = hrefs.slice(0, lessons[s]);
          expect(new Set(firstRound).size).toBe(firstRound.length);
        }
        if (n > 1) expect(p.weeks.at(-1)!.kind).toBe("check");
      }
    }
  });

  it("puts skills without a band last, and says so", () => {
    const p = studyPlan({ lessons: {}, attempts: [full.attempts[0]] }, noWriting, today)!;
    expect(p.unmeasured).toEqual(["listening", "writing", "speaking"]);
    expect(p.weeks[0].skills).toEqual(["reading", "listening"]);
  });

  it("moves on when a weak lesson is finished after the result, but reviews one finished before it", () => {
    const only = { ...full, attempts: [attempt("reading", 5, [["tfng", 1, 5], ["matching_headings", 2, 4]])], speaking: undefined };
    const after = studyPlan({ ...only, lessons: { tfng: doneDrill("tfng", "2027-01-02T09:00:00Z") } }, noWriting, today)!;
    expect(after.weeks[0].tasks[0].href).toBe("/learn/matching-headings");
    for (const at of ["2026-12-20T09:00:00Z", undefined]) {
      const before = studyPlan({ ...only, lessons: { tfng: doneDrill("tfng", at) } }, noWriting, today)!;
      expect(before.weeks[0].tasks[0]).toMatchObject({ href: "/learn/true-false-not-given", label: expect.stringMatching(/^Review/) });
    }
  });

  it("offers tests not taken yet first", () => {
    const p = studyPlan(full, fullWriting, today)!;
    expect(p.weeks[3].tasks.find((t) => t.skill === "speaking")!.href).toBe("/speaking/test/speaking-2");
  });

  it("ignores an exam date in the past, and says when the exam is beyond the plan", () => {
    const past = studyPlan({ ...full, goal: { targetBand: 7, examDate: "2026-12-01" } }, fullWriting, today)!;
    expect(past.examDate).toBeUndefined();
    expect(past.weeks).toHaveLength(4);
    const far = studyPlan({ ...full, goal: { targetBand: 7, examDate: "2027-12-01" } }, fullWriting, today)!;
    expect([far.weeks.length, far.partial]).toEqual([12, true]);
  });

  it("links only to tests that exist", () => {
    const content = { reading: playableTests(), listening: LISTENING_TESTS, writing: WRITING_TESTS, speaking: SPEAKING_TESTS };
    for (const [skill, list] of Object.entries(PLAN_TESTS)) {
      const all: { id: string; mode?: string }[] = content[skill as keyof typeof content];
      expect(list.map((t) => t.id)).toEqual(all.filter((t) => t.mode !== "practice").map((t) => t.id));
    }
    expect(playableTests().some((t) => t.id === PLAN_PRACTICE.reading.id)).toBe(true);
    expect(LISTENING_TESTS.some((t) => t.id === PLAN_PRACTICE.listening.id)).toBe(true);
  });

  it("keeps the newest drill date when two devices are merged", () => {
    const a = { ok: {}, first: {}, tries: {}, at: "2027-01-01T00:00:00Z" };
    expect(mergeLesson(a, { ...a, at: "2027-01-02T00:00:00Z" }).at).toBe("2027-01-02T00:00:00Z");
  });
});
