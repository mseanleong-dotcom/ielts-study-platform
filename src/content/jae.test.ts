import { describe, expect, it } from "vitest";
import { JAE_PAPER, JAE_UNITS, jaeKey } from "./jae";
import { jaeSummary, jaeUnitProgress } from "@/lib/jae";
import type { ProgressState } from "@/lib/progress";

describe("JAE content", () => {
  it("has unique unit slugs and exercise ids", () => {
    expect(new Set(JAE_UNITS.map((u) => u.slug)).size).toBe(JAE_UNITS.length);
    for (const u of JAE_UNITS) expect(new Set(u.exercises.map((e) => e.id)).size).toBe(u.exercises.length);
  });

  it("links every paper part to a unit", () => {
    for (const p of JAE_PAPER) expect(JAE_UNITS.some((u) => u.slug === p.unit)).toBe(true);
  });

  it("gives every multiple-choice item four options and an answer among them", () => {
    for (const u of JAE_UNITS) {
      for (const ex of u.exercises) {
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
    }
  });

  it("numbers every gap and underlined part in a passage to match the items", () => {
    for (const u of JAE_UNITS) {
      for (const ex of u.exercises) {
        if (!ex.passage) continue;
        const marks = [...ex.passage.text.matchAll(/\[\[(\d+)\||\[(\d+)\]/g)].map((m) => Number(m[1] ?? m[2]));
        if (!marks.length) continue;
        expect(marks).toEqual(ex.items.map((_, i) => i + 1));
      }
    }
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
  it("counts a unit as practised once every question is answered", () => {
    const u = JAE_UNITS[0];
    const ex = u.exercises[0];
    const ok = Object.fromEntries(ex.items.map((it, i) => [i, it.answers[0]]));
    const first = Object.fromEntries(ex.items.map((_, i) => [i, i > 0]));
    const p: ProgressState = { lessons: {}, attempts: [], levels: { [jaeKey(u.slug, ex.id)]: { ok, first, tries: {} } } };
    expect(jaeUnitProgress(p, u)).toEqual({ done: ex.items.length, first: ex.items.length - 1, total: ex.items.length });
    const s = jaeSummary(p);
    expect(s.units).toEqual({ done: u.exercises.length === 1 ? 1 : 0, total: JAE_UNITS.length });
    expect(s.questions.done).toBe(ex.items.length);
  });

  it("is empty for a new student", () => {
    expect(jaeSummary({ lessons: {}, attempts: [] }).units.done).toBe(0);
  });
});
