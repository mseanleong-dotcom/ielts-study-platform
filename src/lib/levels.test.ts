import { describe, expect, it } from "vitest";
import { adviseLevel, bandLevel, isMastered, isTooHard, measuredBand, recommendedLevel, startingLevel } from "./levels";
import type { AttemptRecord } from "./progress";

const attempt = (band: number, skill?: "reading" | "listening"): AttemptRecord => ({
  testId: "t", skill, submittedAt: "2026-12-01T00:00:00Z", secondsUsed: 1, correct: 1, total: 1, raw40: 1, band, byType: [],
});

describe("levels", () => {
  it("maps bands to levels", () => {
    expect(bandLevel(4.5)).toBe("foundation");
    expect(bandLevel(5.5)).toBe("foundation");
    expect(bandLevel(6)).toBe("core");
    expect(bandLevel(6.5)).toBe("core");
    expect(bandLevel(7)).toBe("advanced");
  });

  it("starts from the measured band, at the lower level when between two", () => {
    expect(startingLevel(5, 6.5)).toBe("foundation");
    expect(startingLevel(5.5, 7)).toBe("foundation");
    expect(startingLevel(6.5, 7.5)).toBe("core");
    expect(startingLevel(6, 6.5)).toBe("core");
    expect(startingLevel(undefined, 7)).toBe("core");
    expect(startingLevel(undefined, 6)).toBe("foundation");
    expect(startingLevel(undefined, undefined)).toBe("foundation");
  });

  it("needs a finished set with 75% right first time", () => {
    expect(isMastered({ ok: { 0: "a", 1: "b", 2: "c", 3: "d" }, first: { 0: true, 1: true, 2: true, 3: false } }, 4)).toBe(true);
    expect(isMastered({ ok: { 0: "a", 1: "b", 2: "c", 3: "d" }, first: { 0: true, 1: true, 2: false, 3: false } }, 4)).toBe(false);
    expect(isMastered({ ok: { 0: "a" }, first: { 0: true } }, 4)).toBe(false);
    expect(isMastered(undefined, 4)).toBe(false);
  });

  it("moves up past mastered levels and stops at Advanced", () => {
    expect(recommendedLevel("foundation", { foundation: true })).toBe("core");
    expect(recommendedLevel("foundation", { foundation: true, core: true })).toBe("advanced");
    expect(recommendedLevel("core", { foundation: false, core: true, advanced: true })).toBe("advanced");
    expect(recommendedLevel("foundation", { core: true })).toBe("advanced");
  });

  it("is too hard once more than half is certain to be wrong first time", () => {
    const p = (...first: boolean[]) => ({ ok: {}, first: { ...first } });
    expect(isTooHard(p(false, false, false), 4)).toBe(true);
    expect(isTooHard(p(false, false, true, true), 4)).toBe(false);
    expect(isTooHard(p(false, false), 4)).toBe(false);
    expect(isTooHard(p(false, false, false), 5)).toBe(true);
    expect(isTooHard(undefined, 4)).toBe(false);
  });

  it("moves down from a level that is too hard, then back up", () => {
    expect(recommendedLevel("core", {}, { core: true })).toBe("foundation");
    expect(recommendedLevel("advanced", {}, { advanced: true })).toBe("core");
    expect(recommendedLevel("advanced", {}, { advanced: true, core: true })).toBe("foundation");
    expect(recommendedLevel("core", { foundation: true }, { core: true })).toBe("core");
    expect(recommendedLevel("foundation", {}, { foundation: true })).toBe("foundation");
    const m = { band: 6, from: "x" };
    expect(adviseLevel(m, undefined, {}, { core: true }).reason).toContain("Core practice was hard");
    expect(adviseLevel(m, undefined, { foundation: true }, { core: true }).reason).toContain("cleared Foundation");
  });

  it("uses the newest band for the skill, then the placement test", () => {
    const s = { attempts: [attempt(7, "listening"), attempt(6)], placement: { ...attempt(5), recommended: [] } };
    expect(measuredBand("reading", s)?.band).toBe(6);
    expect(measuredBand("listening", s)?.band).toBe(7);
    expect(measuredBand("reading", { attempts: [], placement: s.placement })?.from).toBe("your placement test");
    expect(measuredBand("writing", s, [6.5, 5])?.band).toBe(6.5);
    expect(measuredBand("speaking", s)).toBeUndefined();
  });

  it("explains its advice", () => {
    expect(adviseLevel({ band: 6, from: "your placement test" }, undefined, {}).reason).toContain("band 6.0");
    expect(adviseLevel(undefined, { targetBand: 7 }, {}).level).toBe("core");
    const up = adviseLevel({ band: 5, from: "x" }, undefined, { foundation: true });
    expect(up.level).toBe("core");
    expect(up.reason).toContain("cleared Foundation");
  });
});

describe("placement Writing and Speaking bands", () => {
  const extra = (band: number) => ({ band, submittedAt: "", points: [], lesson: { name: "", href: "" } });
  const placement = { ...attempt(6), recommended: [], writing: extra(5.5), speaking: extra(6.5) };
  it("uses the placement band when there is no other marked work", () => {
    expect(measuredBand("writing", { attempts: [], placement })).toEqual({ band: 5.5, from: "your placement test" });
    expect(measuredBand("speaking", { attempts: [], placement })).toEqual({ band: 6.5, from: "your placement test" });
  });
  it("prefers later marked practice", () => {
    expect(measuredBand("writing", { attempts: [], placement }, [7])?.band).toBe(7);
  });
});
