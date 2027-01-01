import { describe, expect, it } from "vitest";
import { isCorrect } from "@/lib/scoring";
import { levelUnits, PRE_LEVELS } from "@/lib/pre-ielts";
import { ACADEMIC_SETS } from "./academic-words";
import { recordingFor } from "./audio";
import { getPreUnit, PRE_UNITS } from "./pre-ielts";
import { clueFor, PRE_ACADEMIC, PRE_SPELLING, preVocabAudioSegments, wordQuiz } from "./pre-words";
import { spellingItems } from "./spelling";

const unitWords = new Set(PRE_UNITS.flatMap((u) => u.words.map((w) => w.word)));

describe("Pre-IELTS word bank", () => {
  it.each(PRE_UNITS.map((u) => [u.slug, u] as const))("has a sound quiz for %s", (_s, unit) => {
    const quiz = wordQuiz(unit);
    expect(new Set(quiz.map((q) => q.prompt)).size).toBe(8);
    for (const q of quiz) {
      const right = q.options!.find((o) => o.value === q.answers[0])!.label;
      expect(new Set(q.options!.map((o) => o.label)).size, q.prompt).toBe(4);
      expect(unit.words.find((w) => clueFor(w) === q.prompt)?.word).toBe(right);
      // Whole words only: "sun" may be in the meaning of "sunny".
      expect(` ${q.prompt} ${q.hint} `.toLowerCase(), right).not.toMatch(new RegExp(`\\b${right.toLowerCase()}\\b`));
    }
    expect(new Set(quiz.map((q) => q.answers[0])).size).toBe(4);
  });
});

describe("Pre-IELTS spelling", () => {
  it("has sets for every level, and no set hides a unit", () => {
    expect(Object.keys(PRE_SPELLING)).toEqual(PRE_LEVELS.map((l) => l.id));
    for (const slug of ["vocabulary", "spelling", "academic-words"]) expect(getPreUnit(slug)).toBeUndefined();
  });
  it.each(PRE_LEVELS.map((l) => [l.id, l] as const))("uses only words taught at %s, ten a set, none twice", (id, level) => {
    const taught = new Set(levelUnits(level.stage).flatMap((u) => u.words.map((w) => w.word)));
    const words = PRE_SPELLING[id].flatMap((s) => s.words);
    for (const s of PRE_SPELLING[id]) expect(s.words.length, s.name).toBe(10);
    expect(new Set(words.map((w) => w.word)).size).toBe(words.length);
    for (const w of words) {
      expect(taught.has(w.word), w.word).toBe(true);
      expect(w.clue, w.word).toBeTruthy();
      expect(`${w.clue} ${w.hint}`.toLowerCase(), w.word).not.toContain(w.word.toLowerCase());
    }
  });
  it("accepts American spellings", () => {
    const item = PRE_SPELLING.a2.flatMap(spellingItems).find((i) => i.answers[0] === "neighbour")!;
    expect(isCorrect(item.answers, "Neighbor")).toBe(true);
    expect(isCorrect(item.answers, "nieghbour")).toBe(false);
  });
});

describe("first academic words", () => {
  const words = PRE_ACADEMIC.flatMap((s) => s.words.map((w) => w.word));
  // The IELTS list follows the Academic Word List, so students meet these six again there.
  const again = new Set(["create", "research", "data", "population", "individual", "culture"]);
  it("are new, and all but six are easier than the IELTS ones", () => {
    expect(new Set(words).size).toBe(words.length);
    const harder = new Set(ACADEMIC_SETS.flatMap((s) => s.words.map((w) => w.word)));
    for (const w of words) expect(unitWords.has(w) || (harder.has(w) && !again.has(w)), w).toBe(false);
  });
  it("have phrases that show the word, and a sound quiz", () => {
    for (const s of PRE_ACADEMIC) {
      expect(s.words.length).toBe(8);
      for (const w of s.words) for (const p of w.phrases) expect(p.toLowerCase(), w.word).toContain(w.word.slice(0, -1));
      expect(s.quiz.length).toBe(6);
      for (const q of s.quiz) {
        expect(new Set(q.options!.map((o) => o.label)).size, q.prompt).toBe(4);
        expect(q.options!.map((o) => o.value), q.prompt).toContain(q.answers[0]);
      }
      expect(new Set(s.quiz.map((q) => q.answers[0])).size, s.name).toBe(4);
    }
  });
});

it("has a recording for every word to hear", () => {
  for (const s of preVocabAudioSegments()) expect(recordingFor(s), s.id).toBeDefined();
});
