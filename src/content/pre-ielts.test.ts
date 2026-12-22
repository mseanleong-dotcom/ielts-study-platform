import { describe, expect, it } from "vitest";
import { recordingFor } from "./audio";
import { hasPicture } from "./pictures";
import { PRE_SETS, PRE_UNITS, preAudioSegments, preSet } from "./pre-ielts";
import { preSteps, preSummary, preUnitProgress } from "@/lib/pre-ielts";
import type { ProgressState } from "@/lib/progress";

describe.each(PRE_UNITS.map((u) => [u.slug, u] as const))("Pre-IELTS unit %s", (_slug, unit) => {
  it("has 12 to 15 words and an 8-question quiz", () => {
    expect(unit.words.length).toBeGreaterThanOrEqual(12);
    expect(unit.words.length).toBeLessThanOrEqual(15);
    expect(unit.quiz.items).toHaveLength(8);
  });

  it("uses each word in its example", () => {
    for (const w of unit.words) {
      const stem = w.word.split(" ")[0].slice(0, 3).toLowerCase();
      expect(w.example.toLowerCase(), w.word).toContain(stem);
    }
  });

  it("offers every answer as an option, spread over the letters", () => {
    for (const id of PRE_SETS) {
      const set = preSet(unit, id);
      const letters = set.items.map((it) => {
        expect((it.options ?? set.options)?.map((o) => o.value), it.prompt).toContain(it.answers[0]);
        return it.answers[0];
      });
      expect(new Set(letters).size, id).toBeGreaterThanOrEqual(3);
    }
  });

  it("draws every picture and casts every speaker", () => {
    for (const it of unit.listening.items) for (const o of it.options ?? []) if (o.picture) expect(hasPicture(o.picture), o.picture).toBe(true);
    for (const s of preAudioSegments()) for (const l of s.script) expect(Object.keys(s.speakers)).toContain(l.speaker);
  });

  it("gives a written model that meets its own word count", () => {
    if (unit.produce.minWords) expect(unit.produce.model.split(/\s+/).length).toBeGreaterThanOrEqual(unit.produce.minWords);
  });

  it("has a different address for each step", () => {
    const ids = preSteps(unit).map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

it("has an up-to-date recording for every Pre-IELTS script", () => {
  for (const s of preAudioSegments()) expect(recordingFor(s), s.id).toBeTruthy();
});

it("counts a unit as finished only when every question is right", () => {
  const unit = PRE_UNITS[0];
  const levels: ProgressState["levels"] = {};
  for (const id of PRE_SETS) {
    const n = preSet(unit, id).items.length;
    levels[`pre-${unit.slug}-${id}`] = { ok: Object.fromEntries(Array.from({ length: n }, (_, i) => [i, "A"])), first: { 0: true }, tries: {} };
  }
  const state: ProgressState = { lessons: {}, attempts: [], levels };
  expect(preUnitProgress(state, unit).first).toBe(PRE_SETS.length);
  expect(preSummary(state).units.done).toBe(1);
  delete levels[`pre-${unit.slug}-quiz`];
  expect(preSummary(state).units.done).toBe(0);
});
