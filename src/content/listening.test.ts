import { describe, expect, it } from "vitest";
import { LISTENING_LESSONS } from "./listening-lessons";
import { LISTENING_TESTS, listeningGroups, listeningQuestions, PLACEMENT_LISTENING } from "./listening-tests";
import { LISTENING_TYPES, SELECT_TYPES, TYPED_TYPES } from "./types";
import { LISTENING_BANDS, scoreTest, wordCount } from "@/lib/scoring";
import { castVoices, splitSentences } from "@/lib/speech";

const ALL = [...LISTENING_TESTS, PLACEMENT_LISTENING];
const lower = (s: string) => s.toLowerCase();

describe.each(ALL.map((t) => [t.id, t] as const))("listening test %s", (_id, test) => {
  const qs = listeningQuestions(test);

  it("numbers questions 1 to N with no gaps", () => {
    expect(qs.map((q) => q.number)).toEqual(qs.map((_, i) => i + 1));
  });

  it("uses only Listening question types, with answers the options and word limits allow", () => {
    for (const g of listeningGroups(test)) {
      for (const q of g.questions) {
        expect(q.type).toBe(g.type);
        expect(LISTENING_TYPES).toContain(q.type);
        const opts = q.options ?? g.options;
        if (q.type === "l_multiple_choice" || SELECT_TYPES.includes(q.type)) expect(opts?.map((o) => o.value)).toContain(q.answers[0]);
        if (TYPED_TYPES.includes(q.type)) {
          expect(q.wordLimit).toBeTruthy();
          for (const a of q.answers) expect(wordCount(a.replace(/%$/, ""))).toBeLessThanOrEqual(q.wordLimit!);
        }
      }
    }
  });

  it("gives every speaker a voice", () => {
    for (const p of test.parts) for (const l of p.script) expect(Object.keys(p.speakers)).toContain(l.speaker);
  });

  it("says every typed answer and every evidence quote in the recording", () => {
    for (const p of test.parts) {
      const text = lower(p.script.map((l) => l.text).join(" "));
      for (const q of p.groups.flatMap((g) => g.questions)) {
        if (TYPED_TYPES.includes(q.type)) expect(q.answers.some((a) => text.includes(lower(a)))).toBe(true);
        expect(q.evidence, `Q${q.number} evidence`).toBeTruthy();
        expect(p.script.some((l) => l.text.includes(q.evidence!)), `Q${q.number} evidence "${q.evidence}"`).toBe(true);
      }
    }
  });

  it("asks questions in the order they are answered in the recording", () => {
    for (const p of test.parts) {
      const lineOf = (e: string) => p.script.findIndex((l) => l.text.includes(e));
      const order = p.groups.flatMap((g) => g.questions).map((q) => lineOf(q.evidence!));
      expect(order).toEqual([...order].sort((a, b) => a - b));
    }
  });

  it("scores band 9 when every answer is right", () => {
    const s = scoreTest(qs, Object.fromEntries(qs.map((q) => [q.number, q.answers[0]])), LISTENING_BANDS);
    expect(s.band).toBe(9);
  });
});

describe("full listening tests", () => {
  it.each(LISTENING_TESTS.filter((t) => t.mode === "full").map((t) => [t.id, t] as const))("%s has 4 parts of 10 questions", (_id, t) => {
    expect(t.parts).toHaveLength(4);
    for (const p of t.parts) expect(p.groups.flatMap((g) => g.questions)).toHaveLength(10);
  });
  it("has three full tests", () => {
    expect(LISTENING_TESTS.filter((t) => t.mode === "full")).toHaveLength(3);
  });
});

describe("listening lessons", () => {
  it("cover all 6 Listening question types once", () => {
    expect(LISTENING_LESSONS.map((l) => l.type).sort()).toEqual([...LISTENING_TYPES].sort());
  });
  it("have a recording for the example and the drill, with the answers in them", () => {
    for (const l of LISTENING_LESSONS) {
      expect(l.example.script?.some((x) => x.text.includes(l.example.evidence))).toBe(true);
      const text = lower(l.drillScript!.map((x) => x.text).join(" "));
      for (const d of l.drill) {
        const opts = d.options ?? l.drillOptions;
        if (opts) expect(opts.map((o) => o.value)).toContain(d.answers[0]);
        if (TYPED_TYPES.includes(l.type)) {
          expect(d.answers.some((a) => text.includes(lower(a)))).toBe(true);
          for (const a of d.answers) expect(wordCount(a)).toBeLessThanOrEqual(l.drillWordLimit ?? 2);
        }
      }
      for (const x of [...l.drillScript!, ...l.example.script!]) expect(Object.keys(l.drillSpeakers!)).toContain(x.speaker);
    }
  });
});

describe("splitSentences", () => {
  it("splits at sentence ends but not inside times or numbers", () => {
    expect(splitSentences("It opens at 8:30. Bring 2.5 kilos! Thanks?")).toEqual(["It opens at 8:30.", "Bring 2.5 kilos!", "Thanks?"]);
  });
  it("breaks very long sentences at commas", () => {
    const long = Array.from({ length: 12 }, (_, i) => `clause number ${i} with several words`).join(", ") + ".";
    const parts = splitSentences(long);
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(p.length).toBeLessThanOrEqual(220);
  });
});

describe("castVoices", () => {
  const v = (name: string, lang = "en-GB", localService = true) => ({ name, lang, localService, default: false, voiceURI: name }) as SpeechSynthesisVoice;
  it("prefers natural voices and never uses novelty or robotic ones", () => {
    const voices = [v("Fred", "en-US"), v("Albert", "en-US"), v("Microsoft George - English (United Kingdom)"), v("Microsoft Sonia Online (Natural) - English (United Kingdom)", "en-GB", false), v("Microsoft Ryan Online (Natural) - English (United Kingdom)", "en-GB", false)];
    const cast = castVoices({ Narrator: { sex: "male" }, Woman: { sex: "female" }, Man: { sex: "male" } }, voices);
    expect(cast.Woman.voice?.name).toContain("Sonia");
    expect(cast.Narrator.voice?.name).toContain("Ryan");
    expect(cast.Man.voice?.name).toContain("Ryan");
    expect(cast.Man.pitch).not.toBe(cast.Narrator.pitch);
    expect(Math.abs(cast.Man.pitch - 1)).toBeLessThan(0.2);
  });
  it("still finds a voice on a device with only basic voices", () => {
    const cast = castVoices({ A: { sex: "female" } }, [v("Fred", "en-US"), v("Microsoft Zira - English (United States)", "en-US")]);
    expect(cast.A.voice?.name).toContain("Zira");
  });
});

describe("recorded audio", () => {
  it("has an up-to-date MP3 for every listening script (run scripts/generate-audio.py after editing one)", async () => {
    const { allAudioSegments, recordingFor } = await import("./audio");
    const fs = await import("node:fs");
    for (const seg of allAudioSegments()) {
      const rec = recordingFor(seg);
      expect(rec, `${seg.id} needs new audio`).toBeTruthy();
      expect(fs.existsSync(`public${rec!.src}`), rec!.src).toBe(true);
      const starts = rec!.lines.map(([s]) => s);
      expect(starts).toEqual([...starts].sort((a, b) => a - b));
    }
  });
});
