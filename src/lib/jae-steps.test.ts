import { describe, expect, it } from "vitest";
import { getJaeUnit, JAE_UNITS } from "@/content/jae";
import { JAE_PAPERS } from "@/content/jae-paper";
import { paperSteps, sectionUnits, unitSteps } from "./jae-steps";

describe("unitSteps", () => {
  it("starts every unit with Learn and puts every exercise and open question on exactly one step", () => {
    for (const u of JAE_UNITS) {
      const steps = unitSteps(u);
      expect(steps[0].id).toBe("learn");
      expect(new Set(steps.map((s) => s.id)).size).toBe(steps.length);
      expect(steps.flatMap((s) => s.exercises).map((e) => e.id)).toEqual(u.exercises.map((e) => e.id));
      expect(steps.flatMap((s) => s.open)).toHaveLength(u.open?.length ?? 0);
    }
  });

  it("splits the reading unit into a short and a long passage, each with its own open questions", () => {
    const steps = unitSteps(getJaeUnit("reading-passages")!);
    expect(steps.map((s) => s.name)).toEqual(["Learn", "Short passage", "Long passage"]);
    expect(steps[1].exercises.map((e) => e.id)).toEqual(["mc", "summary"]);
    expect(steps[1].open).toHaveLength(2);
    expect(steps[2].open).toHaveLength(2);
  });

  it("names two-set units Practice 1 and Practice 2, and gives the essay unit a model and a writing step", () => {
    expect(unitSteps(getJaeUnit("cloze")!).map((s) => s.name)).toEqual(["Learn", "Practice 1", "Practice 2"]);
    expect(unitSteps(getJaeUnit("essay-writing")!).map((s) => s.kind)).toEqual(["learn", "model", "practice", "write"]);
  });

  it("covers every unit across the three sections", () => {
    expect(sectionUnits("language").length + sectionUnits("reading").length + sectionUnits("writing").length).toBe(JAE_UNITS.length);
  });
});

describe("paperSteps", () => {
  it("gives each paper three sections and a review", () => {
    for (const p of JAE_PAPERS) {
      expect(paperSteps(p).map((s) => s.id)).toEqual(["section-1", "section-2", "section-3", "review"]);
      expect(paperSteps(p)[2].section).toBe("writing");
    }
  });
});
