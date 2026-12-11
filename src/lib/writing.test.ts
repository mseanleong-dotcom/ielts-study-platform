import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { clampCriterion, overallFromCriteria, roundBand } from "./ai/bands";
import { fullWritingBand, lessonForCriterion, weakestCriteria } from "./writing-score";
import { toFeedback, type WritingModelOutput } from "./writing-feedback";
import { getPrompt } from "@/content/writing/prompts";
import { POST } from "@/app/api/feedback/writing/route";

describe("band rounding", () => {
  it("follows the IELTS quarter rule", () => {
    expect(roundBand(6)).toBe(6);
    expect(roundBand(6.125)).toBe(6);
    expect(roundBand(6.25)).toBe(6.5);
    expect(roundBand(6.5)).toBe(6.5);
    expect(roundBand(6.75)).toBe(7);
    expect(overallFromCriteria([6, 6, 5, 6])).toBe(6); // 5.75
    expect(overallFromCriteria([6, 5, 5, 5])).toBe(5.5); // 5.25
    expect(overallFromCriteria([6, 6, 6, 5])).toBe(6); // 5.75
    expect(overallFromCriteria([7, 6, 6, 6])).toBe(6.5); // 6.25
  });

  it("weights Task 2 twice in a full test", () => {
    expect(fullWritingBand(6, 7)).toBe(6.5); // 6.67
    expect(fullWritingBand(5, 6)).toBe(5.5); // 5.67 -> 5.5
    expect(fullWritingBand(7, 6)).toBe(6.5); // 6.33 -> 6.5
  });

  it("keeps criterion bands whole and inside 0 to 9", () => {
    expect(clampCriterion(10)).toBe(9);
    expect(clampCriterion(-1)).toBe(0);
    expect(clampCriterion(6.4)).toBe(6);
    expect(clampCriterion(Number.NaN)).toBe(0);
  });
});

const crit = (band: number) => ({ band, summary: "s", strengths: ["a"], improvements: ["b", "c", "d", "e"] });
const modelOutput = (bands: [number, number, number, number]): WritingModelOutput => ({
  task: crit(bands[0]),
  coherence: crit(bands[1]),
  lexical: crit(bands[2]),
  grammar: crit(bands[3]),
  overview: "o",
  corrections: Array.from({ length: 10 }, (_, i) => ({ original: `x${i}`, improved: `y${i}`, why: "w" })),
  improved_paragraph: { original: "p", improved: "q", what_changed: "r" },
  next_steps: ["1", "2", "3", "4"],
});

describe("toFeedback", () => {
  it("names criteria by task, computes the band and trims long lists", () => {
    const f = toFeedback(getPrompt("t1-cycling")!, 162, modelOutput([5, 6, 6, 7]));
    expect(f.criteria.map((c) => c.name)).toEqual(["Task Achievement", "Coherence and Cohesion", "Lexical Resource", "Grammatical Range and Accuracy"]);
    expect(f.band).toBe(6);
    expect(f.corrections).toHaveLength(8);
    expect(f.nextSteps).toHaveLength(3);
    expect(f.criteria[0].improvements).toHaveLength(3);
    expect(weakestCriteria(f)).toEqual(["task"]);
    expect(lessonForCriterion("task", "task1-trends")).toBe("task1-trends");
    expect(lessonForCriterion("grammar", "task1-trends")).toBe("writing-language");
  });

  it("uses Task Response for Task 2 and clamps wild bands", () => {
    const f = toFeedback(getPrompt("t2-transport")!, 280, modelOutput([12, 6, 6, 6]));
    expect(f.criteria[0].name).toBe("Task Response");
    expect(f.criteria[0].band).toBe(9);
  });
});

describe("writing feedback route", () => {
  const post = (body: unknown) =>
    POST(new Request("http://x/api/feedback/writing", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }));
  const essay = (n: number) => Array.from({ length: n }, () => "word").join(" ");

  afterEach(() => vi.unstubAllEnvs());

  it("rejects unknown prompts and answers that are too short or too long", async () => {
    expect((await post({ promptId: "nope", answer: essay(200) })).status).toBe(400);
    expect((await post({ promptId: "t1-cycling", answer: essay(10) })).status).toBe(400);
    const long = await post({ promptId: "t1-cycling", answer: essay(600) });
    expect(long.status).toBe(400);
    expect((await long.json()).code).toBe("too_long");
  });

  it("answers 503 with a clear code when no API key is set", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    const res = await post({ promptId: "t2-transport", answer: essay(260) });
    expect(res.status).toBe(503);
    expect((await res.json()).code).toBe("not_configured");
  });
});
