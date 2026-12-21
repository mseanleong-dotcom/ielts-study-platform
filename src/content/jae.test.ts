import { describe, expect, it } from "vitest";
import { JAE_PAPER, JAE_UNITS, jaeKey, type JaeExercise } from "./jae";
import { JAE_PAPERS, paperExercises } from "./jae-paper";
import { jaePaperProgress, jaeSummary, jaeUnitProgress } from "@/lib/jae";
import type { ProgressState } from "@/lib/progress";

describe("JAE content", () => {
  it("has unique unit slugs and exercise ids", () => {
    expect(new Set(JAE_UNITS.map((u) => u.slug)).size).toBe(JAE_UNITS.length);
    for (const u of JAE_UNITS) expect(new Set(u.exercises.map((e) => e.id)).size).toBe(u.exercises.length);
  });

  it("links every paper part to a unit", () => {
    for (const p of JAE_PAPER) expect(JAE_UNITS.some((u) => u.slug === p.unit)).toBe(true);
  });

  const allSets: JaeExercise[] = [...JAE_UNITS.flatMap((u) => u.exercises), ...JAE_PAPERS.flatMap(paperExercises)];

  it("gives every multiple-choice item four options and an answer among them", () => {
    for (const ex of allSets) {
      for (const item of ex.items) {
        expect(item.hint && item.why).toBeTruthy();
        if (ex.type === "multiple_choice") {
          expect(item.options).toHaveLength(4);
          expect(item.options!.map((o) => o.value)).toContain(item.answers[0]);
        } else {
          expect(item.answers[0].split(/\s+/).length).toBeLessThanOrEqual(ex.wordLimit ?? 3);
        }
      }
    }
  });

  it("numbers every gap and underlined part in a passage to match the items", () => {
    for (const ex of allSets) {
      if (!ex.passage) continue;
      const marks = [...ex.passage.text.matchAll(/\[\[(\d+)\||\[(\d+)\]/g)].map((m) => Number(m[1] ?? m[2]));
      if (!marks.length) continue;
      expect(marks).toEqual(ex.items.map((_, i) => i + 1));
    }
  });

  it("does not put every answer on the same letter in a set", () => {
    for (const ex of allSets) {
      if (ex.type !== "multiple_choice" || ex.items.length < 4) continue;
      expect(new Set(ex.items.map((i) => i.answers[0])).size).toBeGreaterThan(1);
    }
  });

  it("matches the real paper's question counts", () => {
    for (const paper of JAE_PAPERS) {
      const counts = Object.fromEntries(paper.sections.flatMap((s) => s.parts.map((p) => [p.id, p.exercise.items.length])));
      expect(counts).toEqual({ s1a: 15, s1b: 10, s1c: 5, s2a: 5, s2b: 5, s2c1: 3, s2c2: 5 });
      expect(paper.sections.flatMap((s) => s.parts).flatMap((p) => p.open ?? [])).toHaveLength(2);
      expect(paper.topics).toHaveLength(3);
    }
  });

  it("alternates Part B between cloze and spotting errors across the papers", () => {
    const partB = JAE_PAPERS.map((p) => p.sections.flatMap((s) => s.parts).find((x) => x.id === "s1b")!);
    expect(new Set(partB.map((p) => p.unit))).toEqual(new Set(["cloze", "spotting-errors"]));
    for (const p of partB) if (p.unit === "spotting-errors") expect(p.exercise.items.every((i) => i.options![0].label === "NO CHANGE")).toBe(true);
    expect(new Set(JAE_PAPERS.map((p) => p.slug)).size).toBe(JAE_PAPERS.length);
  });

  it("keeps unit and paper slugs apart, so progress keys never clash", () => {
    const units = new Set(JAE_UNITS.map((u) => u.slug));
    for (const p of JAE_PAPERS) expect(units.has(p.slug)).toBe(false);
  });

  it("never uses an IELTS progress key", () => {
    for (const u of JAE_UNITS) for (const ex of u.exercises) {
      const k = jaeKey(u.slug, ex.id);
      expect(k.startsWith("jae-")).toBe(true);
      expect(k).not.toContain(":");
    }
  });
});

describe("jaeSummary", () => {
  it("counts a unit as practised once every question in every set is answered", () => {
    const u = JAE_UNITS[0];
    const levels: NonNullable<ProgressState["levels"]> = {};
    for (const ex of u.exercises) {
      levels[jaeKey(u.slug, ex.id)] = {
        ok: Object.fromEntries(ex.items.map((it, i) => [i, it.answers[0]])),
        first: Object.fromEntries(ex.items.map((_, i) => [i, i > 0])),
        tries: {},
      };
    }
    const total = u.exercises.reduce((n, ex) => n + ex.items.length, 0);
    const p: ProgressState = { lessons: {}, attempts: [], levels };
    expect(jaeUnitProgress(p, u)).toEqual({ done: total, first: total - u.exercises.length, total });
    const s = jaeSummary(p);
    expect(s.units).toEqual({ done: 1, total: JAE_UNITS.length });
    expect(s.questions.done).toBe(total);
    // One set alone does not complete the unit.
    const one: ProgressState = { lessons: {}, attempts: [], levels: { [jaeKey(u.slug, u.exercises[0].id)]: levels[jaeKey(u.slug, u.exercises[0].id)] } };
    expect(jaeSummary(one).units.done).toBe(0);
  });

  it("is empty for a new student", () => {
    const s = jaeSummary({ lessons: {}, attempts: [] });
    expect(s.units.done).toBe(0);
    expect(s.papers).toEqual({ done: 0, total: JAE_PAPERS.length });
    expect(jaePaperProgress({ lessons: {}, attempts: [] }, JAE_PAPERS[0]).total).toBe(48);
  });
});
