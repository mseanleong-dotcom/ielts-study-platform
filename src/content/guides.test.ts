import { describe, expect, it } from "vitest";
import { SCORE_BANDS, SPEAKING_COLUMNS, SPEAKING_ROWS, WRITING_COLUMNS, WRITING_ROWS } from "./criteria";
import { CRITERION_LABEL, SPEAKING_COACH, SPEAKING_GUIDE, WALK_TASK1, WALK_TASK2, WRITING_GUIDE } from "./guides";
import { mockSteps, SPEAKING_LESSONS, SPEAKING_TESTS, testSteps } from "./speaking";
import { WRITING_LESSONS } from "./writing/lessons";

describe("band criteria tables", () => {
  it("have one cell per criterion in every row", () => {
    for (const r of WRITING_ROWS) expect(r.cells).toHaveLength(WRITING_COLUMNS.length);
    for (const r of SPEAKING_ROWS) expect(r.cells).toHaveLength(SPEAKING_COLUMNS.length);
  });

  it("give every Reading and Listening band a score range and a description", () => {
    for (const r of SCORE_BANDS) {
      expect(r.reading).not.toBe("–");
      expect(r.listening).not.toBe("–");
      expect(r.canDo.length).toBeGreaterThan(20);
    }
    expect(SCORE_BANDS.find((r) => r.band === 7)?.reading).toBe("30 to 32");
    expect(SCORE_BANDS.find((r) => r.band === 9)?.listening).toBe("39 to 40");
  });
});

describe("exam guides", () => {
  const columnIds = new Set([...WRITING_COLUMNS, ...SPEAKING_COLUMNS].map((c) => c.id));
  const lessonHrefs = new Set([
    ...WRITING_LESSONS.map((l) => `/writing/learn/${l.slug}`),
    ...SPEAKING_LESSONS.map((l) => `/speaking/learn/${l.slug}`),
  ]);

  it("link every band lift to a criterion in the tables, and every lesson to a real lesson", () => {
    for (const s of [...WRITING_GUIDE.stages, ...SPEAKING_GUIDE.stages]) {
      for (const l of s.lifts) {
        expect(columnIds.has(l.criterion), l.criterion).toBe(true);
        expect(CRITERION_LABEL[l.criterion]).toBeTruthy();
      }
      if (s.lesson) expect(lessonHrefs.has(s.lesson.href), s.lesson.href).toBe(true);
    }
  });

  it("plan Writing stages that add up to 60 minutes", () => {
    const toMin = (t: string) => Number(t.split(" ")[0]);
    expect(WRITING_GUIDE.stages.reduce((n, s) => n + toMin(s.time), 0)).toBe(60);
    expect(WALK_TASK1.reduce((n, s) => n + s.minutes, 0)).toBe(19);
    expect(WALK_TASK2.reduce((n, s) => n + s.minutes, 0)).toBe(40);
  });

  it("tie every walkthrough stage and coaching note to a guide stage", () => {
    const ids = new Set([...WRITING_GUIDE.stages, ...SPEAKING_GUIDE.stages].map((s) => s.id));
    for (const s of [...WALK_TASK1, ...WALK_TASK2]) expect(ids.has(s.stage), s.stage).toBe(true);
    for (const c of Object.values(SPEAKING_COACH)) expect(ids.has(c.stage), c.stage).toBe(true);
  });
});

describe("formal Speaking mock", () => {
  it("starts with the introduction and ID check, then runs the full test", () => {
    for (const t of SPEAKING_TESTS) {
      const steps = mockSteps(t);
      expect(steps.slice(0, 3).map((s) => s.check)).toEqual(["name", "name", "id"]);
      expect(steps.filter((s) => s.check)).toHaveLength(3);
      // Same questions as the test itself, in the same order.
      const asked = (xs: typeof steps) => xs.filter((s) => s.ask && !s.check).map((s) => s.text);
      expect(asked(steps)).toEqual(asked(testSteps(t)));
      expect(new Set(steps.map((s) => s.key)).size).toBe(steps.length);
    }
  });

  it("has a coaching note for steps that exist in every test", () => {
    for (const t of SPEAKING_TESTS) {
      const keys = new Set(mockSteps(t).map((s) => s.key));
      for (const k of ["id-hello", "p1-intro-mock", "p2-intro", "p3-intro"]) expect(keys.has(k), `${t.id} ${k}`).toBe(true);
      expect(Object.keys(SPEAKING_COACH).some((k) => !keys.has(k) && k !== "p1-t1")).toBe(false);
    }
  });
});
