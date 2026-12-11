import { describe, expect, it } from "vitest";
import { LESSONS, LISTENING_LESSONS } from "../lessons";
import { SPEAKING_LESSONS } from "../speaking";
import { WRITING_LESSONS } from "../writing/lessons";
import { SELECT_TYPES, TYPED_TYPES, type QuestionType } from "../types";
import { allAudioSegments } from "../audio";
import { wordCount } from "@/lib/scoring";
import { ALL_LEVELS, isSet, LEVELS, levelSegmentId, SPEAKING_BAND_SAMPLES, WRITING_BAND_SAMPLES, type LevelSet } from ".";

const lower = (s: string) => s.toLowerCase();
const RL = [...LESSONS, ...LISTENING_LESSONS];

/** Checks that apply to every set: answers allowed by options and word limits, found in the text. */
function checkSet(set: LevelSet, type: QuestionType) {
  expect(set.tips.length).toBeGreaterThanOrEqual(3);
  for (const item of set.items) {
    expect(item.answers.length).toBeGreaterThan(0);
    const opts = item.options ?? set.options;
    if (type === "multiple_choice" || type === "l_multiple_choice" || SELECT_TYPES.includes(type)) {
      expect(opts?.map((o) => o.value), item.prompt).toContain(item.answers[0]);
    }
    if (TYPED_TYPES.includes(type)) {
      expect(set.wordLimit, item.prompt).toBeTruthy();
      for (const a of item.answers) expect(wordCount(a), a).toBeLessThanOrEqual(set.wordLimit!);
      const text = lower(set.extract ?? set.script!.map((l) => l.text).join(" "));
      expect(item.answers.some((a) => text.includes(lower(a))), item.prompt).toBe(true);
    }
  }
}

describe("lesson levels", () => {
  it("cover every lesson in all four skills", () => {
    const slugs = [...RL, ...WRITING_LESSONS, ...SPEAKING_LESSONS].map((l) => l.slug).sort();
    expect(Object.keys(ALL_LEVELS).sort()).toEqual(slugs);
  });

  it.each(RL.map((l) => [l.slug, l] as const))("%s: Foundation drill plus Core and Advanced sets of at least 5", (_slug, lesson) => {
    const lv = ALL_LEVELS[lesson.slug];
    expect(isSet(lv.foundation)).toBe(false);
    expect(lv.foundation.tips.length).toBeGreaterThanOrEqual(3);
    expect(lesson.drill.length).toBeGreaterThanOrEqual(lesson.type === "diagram_labelling" ? 3 : 4);
    for (const level of ["core", "advanced"] as const) {
      const set = lv[level];
      expect(isSet(set)).toBe(true);
      expect(set.items.length).toBeGreaterThanOrEqual(5);
      checkSet(set, lesson.type);
      if (lesson.skill === "listening") {
        expect(set.script?.length).toBeGreaterThan(2);
        for (const line of set.script!) expect(Object.keys(set.speakers!)).toContain(line.speaker);
      } else if (lesson.type !== "matching_headings") {
        expect(set.extract).toBeTruthy();
      }
    }
  });

  it.each(WRITING_LESSONS.map((l) => [l.slug, l] as const))("%s: Core and Advanced sets of at least 4", (_slug, lesson) => {
    const lv = ALL_LEVELS[lesson.slug];
    for (const level of ["core", "advanced"] as const) {
      expect(lv[level].items.length).toBeGreaterThanOrEqual(4);
      checkSet(lv[level], "multiple_choice");
    }
  });

  it.each(SPEAKING_LESSONS.map((l) => [l.slug, l] as const))("%s: three sets with questions to say aloud", (_slug, lesson) => {
    const lv = ALL_LEVELS[lesson.slug];
    for (const level of LEVELS) {
      const set = lv[level];
      expect(isSet(set)).toBe(true);
      if (!isSet(set)) continue;
      expect(set.items.length).toBeGreaterThanOrEqual(4);
      expect(set.speak?.length).toBeGreaterThan(0);
      checkSet(set, "multiple_choice");
    }
  });

  it("records every Listening level script", () => {
    const ids = new Set(allAudioSegments().map((s) => s.id));
    for (const l of LISTENING_LESSONS) for (const level of ["core", "advanced"] as const) expect(ids).toContain(levelSegmentId(l.slug, level));
  });
});

describe("band samples", () => {
  it("give Writing task lessons bands 5, 6 and 7 (the lesson model is band 8)", () => {
    for (const l of WRITING_LESSONS.filter((x) => x.slug !== "writing-language")) {
      const b = WRITING_BAND_SAMPLES[l.slug];
      expect(b.samples.map((s) => s.band)).toEqual([5, 6, 7]);
      expect(b.band8Next).toBeTruthy();
    }
  });

  it("give every Speaking lesson bands 5 to 8 for its example question", () => {
    for (const l of SPEAKING_LESSONS) {
      const b = SPEAKING_BAND_SAMPLES[l.slug];
      expect(b.question).toBe(l.example.question);
      expect(b.samples.map((s) => s.band)).toEqual([5, 6, 7, 8]);
    }
  });

  it("write band 6 and 7 samples at full length (band 5 may be short, and says so)", () => {
    for (const l of WRITING_LESSONS.filter((x) => x.slug !== "writing-language")) {
      const min = l.task === 1 ? 150 : 250;
      const [b5, b6, b7] = WRITING_BAND_SAMPLES[l.slug].samples;
      for (const s of [b6, b7]) expect(wordCount(s.answer.replace(/\n/g, " ")), `${l.slug} band ${s.band}`).toBeGreaterThanOrEqual(min);
      if (wordCount(b5.answer.replace(/\n/g, " ")) < min) expect(b5.comments.join(" ")).toMatch(/minimum|under 150|under 250/);
    }
  });
});
