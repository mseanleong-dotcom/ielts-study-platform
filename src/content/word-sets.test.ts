import { describe, expect, it } from "vitest";
import { ACADEMIC_SETS } from "./academic-words";
import { SPELLING_SETS, spellingItems } from "./spelling";
import { getVocabTopic } from "./vocabulary";
import { isCorrect } from "@/lib/scoring";

describe("academic words", () => {
  const words = ACADEMIC_SETS.flatMap((s) => s.words.map((w) => w.word));
  it("has unique set names for saving progress", () => {
    for (const sets of [ACADEMIC_SETS, SPELLING_SETS]) expect(new Set(sets.map((s) => s.slug)).size).toBe(sets.length);
  });
  it("has no word twice", () => expect(new Set(words).size).toBe(words.length));
  for (const s of ACADEMIC_SETS)
    it(`${s.name} has ten full entries and a sound quiz`, () => {
      expect(s.words.length).toBe(10);
      for (const w of s.words) {
        expect(w.meaning && w.family, w.word).toBeTruthy();
        // Each phrase shows the word itself, in some form.
        for (const p of w.phrases) expect(p.toLowerCase(), w.word).toContain(w.word.slice(0, 5).replace(/[ey]$/, ""));
      }
      expect(s.quiz.length).toBe(6);
      for (const q of s.quiz) {
        expect(new Set(q.options!.map((o) => o.label)).size, q.prompt).toBe(4);
        expect(q.options!.map((o) => o.value), q.prompt).toContain(q.answers[0]);
        expect(q.hint && q.why, q.prompt).toBeTruthy();
      }
    });
  it("spreads quiz answers across A to D", () => {
    const all = ACADEMIC_SETS.flatMap((s) => s.quiz.map((q) => q.answers[0]));
    for (const l of "ABCD") expect(all.filter((a) => a === l).length, l).toBeGreaterThan(all.length / 8);
  });
});

describe("listening spelling", () => {
  const words = SPELLING_SETS.flatMap((s) => s.words);
  it("has ten words a set and no word twice", () => {
    for (const s of SPELLING_SETS) expect(s.words.length, s.name).toBe(10);
    expect(new Set(words.map((w) => w.word.toLowerCase())).size).toBe(words.length);
  });
  it("never gives the word away in its clue or hint", () => {
    for (const w of words) expect(`${w.clue} ${w.hint}`.toLowerCase(), w.word).not.toContain(w.word.toLowerCase());
  });
  it("accepts British and American spellings, and nothing misspelt", () => {
    const items = SPELLING_SETS.flatMap(spellingItems);
    const item = (word: string) => items.find((i) => i.answers[0] === word)!;
    expect(isCorrect(item("neighbour").answers, "Neighbor")).toBe(true);
    expect(isCorrect(item("theatre").answers, "theater")).toBe(true);
    expect(isCorrect(item("accommodation").answers, "accomodation")).toBe(false);
  });
});

it("does not hide a topic page behind the two new pages", () => {
  for (const slug of ["academic-words", "listening-spelling"]) expect(getVocabTopic(slug)).toBeUndefined();
});
