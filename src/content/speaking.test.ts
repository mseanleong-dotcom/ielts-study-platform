import { describe, expect, it } from "vitest";
import { recordingFor, speakingAudioSegments } from "./audio";
import { lessonSteps, MAX_SEC, SPEAKING_LESSONS, SPEAKING_TESTS, testSteps } from "./speaking";

describe.each(SPEAKING_TESTS.map((t) => [t.id, t] as const))("speaking test %s", (_id, test) => {
  const steps = testSteps(test);

  it("has an exam-length Part 1, a cue card with three points, and a Part 3 discussion", () => {
    const p1 = test.part1.flatMap((t) => t.questions);
    expect(p1.length).toBeGreaterThanOrEqual(9);
    expect(p1.length).toBeLessThanOrEqual(12);
    expect(test.part1[0].topic).toMatch(/work or studies|home/i);
    expect(test.part2.card.points).toHaveLength(3);
    expect(test.part2.card.explain).toMatch(/^and explain/);
    const p3 = test.part3.flatMap((t) => t.questions);
    expect(p3.length).toBeGreaterThanOrEqual(4);
    expect(p3.length).toBeLessThanOrEqual(6);
  });

  it("gives every examiner line a unique key, and every question a time limit", () => {
    expect(new Set(steps.map((s) => s.key)).size).toBe(steps.length);
    for (const s of steps.filter((x) => x.ask)) expect(s.maxSec).toBeGreaterThan(0);
    expect(steps.find((s) => s.card)?.maxSec).toBe(MAX_SEC[2]);
  });

  it("can run one part on its own", () => {
    for (const part of [1, 2, 3] as const) {
      const only = testSteps(test, [part]);
      expect(only.every((s) => s.part === part)).toBe(true);
      expect(only.some((s) => s.ask)).toBe(true);
    }
    expect(testSteps(test, [3])[0].text).not.toMatch(/We've been talking about/);
  });
});

describe("speaking lessons", () => {
  it("has a lesson on marking and one for each part", () => {
    expect(SPEAKING_LESSONS.map((l) => l.part).sort()).toEqual([0, 1, 2, 3]);
  });

  it("gives every lesson practice to record", () => {
    for (const l of SPEAKING_LESSONS) expect(lessonSteps(l).filter((s) => s.ask).length).toBeGreaterThan(0);
  });
});

describe("speaking audio", () => {
  it("has an up-to-date Kokoro recording for every examiner line and model answer", () => {
    const missing = speakingAudioSegments().filter((s) => !recordingFor(s)).map((s) => s.id);
    expect(missing, "run the audio generation steps in the README").toEqual([]);
  });
});
