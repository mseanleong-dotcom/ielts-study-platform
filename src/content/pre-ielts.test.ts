import { describe, expect, it } from "vitest";
import { recordingFor } from "./audio";
import { hasPicture } from "./pictures";
import { hasScene } from "./scenes";
import { PRE_SETS, PRE_UNITS, preAudioSegments, preSet, soundWords } from "./pre-ielts";
import { TYPED_TYPES } from "./types";
import { CONSONANTS, SOUNDS, VOWELS, wordParts } from "./sounds";
import { levelOf, levelUnits, nextPreUnit, PRE_LEVELS, preSummary, preUnitProgress } from "@/lib/pre-ielts";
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
      if (TYPED_TYPES.includes(set.type)) continue;
      const letters = set.items.map((it) => {
        if (set.type === "tfng") expect(["TRUE", "FALSE", "NOT GIVEN"]).toContain(it.answers[0]);
        else expect((it.options ?? set.options)?.map((o) => o.value), it.prompt).toContain(it.answers[0]);
        return it.answers[0];
      });
      expect(new Set(letters).size, id).toBeGreaterThanOrEqual(3);
    }
  });

  it("draws every picture and casts every speaker", () => {
    for (const it of unit.listening.items) for (const o of it.options ?? []) if (o.picture) expect(hasPicture(o.picture), o.picture).toBe(true);
    for (const s of preAudioSegments()) for (const l of s.script) expect(Object.keys(s.speakers)).toContain(l.speaker);
  });

  it("has a picture with every reading text", () => {
    const scenes = [...(unit.reading.texts ?? []).filter((t) => t.text || !t.visual), ...unit.reading.items.filter((it) => it.extract)].map((t) => t.scene);
    expect(scenes.length).toBeGreaterThan(0);
    for (const s of [...scenes, ...(unit.speaking.pictures ?? []), ...(unit.writing.pictures ?? [])]) expect(s && hasScene(s), s).toBe(true);
  });

  it("shows tenses on a timeline", () => {
    const lines = unit.grammar.points.flatMap((p) => p.timelines ?? []);
    if (/present|past|future|continuous|perfect|will|going to/i.test(unit.grammar.title)) expect(lines.length).toBeGreaterThan(0);
    for (const t of lines) for (const at of [...(t.dots ?? []).map((d) => d.at), ...(t.bar ? [t.bar.from, t.bar.to] : [])]) expect(at >= 0 && at <= 100, t.sentence).toBe(true);
  });

  it("gives a written model that meets its own word count", () => {
    expect(unit.writing.minWords).toBeTruthy();
    expect(unit.writing.model.split(/\s+/).length).toBeGreaterThanOrEqual(unit.writing.minWords!);
  });

  it("marks letters in every sound word", () => {
    for (const w of soundWords(unit)) expect(wordParts(w).some((p) => p.on), w).toBe(true);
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

it("puts every unit in one level, numbered in order, with its own progress", () => {
  expect(PRE_LEVELS.flatMap((l) => levelUnits(l.stage))).toEqual(PRE_UNITS);
  expect(PRE_UNITS.map((u) => u.number)).toEqual(PRE_UNITS.map((_, i) => i + 1));
  expect(PRE_UNITS.map((u) => levelOf(u).name)).toEqual(PRE_UNITS.map((u) => ["A2", "B1", "Bridge"][u.stage - 1]));
  const none: ProgressState = { lessons: {}, attempts: [], levels: {} };
  expect(preSummary(none, levelUnits(2)).units).toEqual({ done: 0, total: levelUnits(2).length });
});

it("goes on to the next unit, also from a copy of a unit", () => {
  expect(PRE_UNITS.map((u) => nextPreUnit(structuredClone(u))?.number)).toEqual([...PRE_UNITS.slice(1).map((u) => u.number), undefined]);
});

it("charts the 44 sounds of English once each: 20 vowels and 24 consonants", () => {
  expect([VOWELS.length, CONSONANTS.length]).toEqual([20, 24]);
  expect(new Set(SOUNDS.map((s) => s.ipa)).size).toBe(44);
  expect(new Set(SOUNDS.map((s) => s.id)).size).toBe(44);
  for (const s of SOUNDS) for (const w of s.words) expect(wordParts(w).some((p) => p.on), w).toBe(true);
  expect(wordParts("l[a]t[e]").filter((p) => p.on).map((p) => p.text)).toEqual(["a", "e"]);
});
