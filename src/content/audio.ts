import type { ScriptLine, VoiceSpec } from "./types";
import { LISTENING_LESSONS } from "./listening-lessons";
import { LISTENING_TESTS, PLACEMENT_LISTENING } from "./listening-tests";
import { preAudioSegments } from "./pre-ielts";
import { preVocabAudioSegments } from "./pre-words";
import { spellingAudioSegments } from "./spelling";
import manifest from "./audio-manifest.json";
import { isSet, LEVELS, levelSegmentId, LISTENING_LEVELS } from "./levels";
import { EXAMINER, lessonSteps, mockSteps, PLACEMENT_SPEAKING, placementSpeakingSteps, SPEAKING_LESSONS, SPEAKING_TESTS, speakingSegmentId, testSteps, type SpeakingLesson } from "./speaking";

/**
 * Recorded audio for listening scripts. MP3s are generated from the scripts with the
 * open-source Kokoro voice model (scripts/generate-audio.py) and served from public/audio.
 * Each file has the timings of its lines, so the player can follow the transcript and
 * show reading-time countdowns. A script with no up-to-date recording falls back to
 * the browser's own voices.
 */

export type AudioSegment = { id: string; speakers: Record<string, VoiceSpec>; script: ScriptLine[] };

export type Recording = {
  src: string;
  hash: string;
  /** Seconds. */
  duration: number;
  /** Start and end of each script line, in seconds. */
  lines: [number, number][];
};

const RECORDINGS = manifest as unknown as Record<string, Recording>;

/** FNV-1a hash of what is spoken, so an edited script is never played with old audio. */
export function scriptHash(seg: Pick<AudioSegment, "speakers" | "script">): string {
  const text = JSON.stringify([seg.speakers, seg.script]);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

export function recordingFor(seg: AudioSegment): Recording | undefined {
  const r = RECORDINGS[seg.id];
  return r && r.hash === scriptHash(seg) && r.lines.length === seg.script.length ? r : undefined;
}

export const lessonSegmentId = (slug: string, part: "example" | "drill") => `lesson-${slug}-${part}`;
export const testSegmentId = (testId: string, part: number) => `${testId}-part-${part + 1}`;

/** Every listening script in the app, for audio generation and checks. */
export function allAudioSegments(): AudioSegment[] {
  const out: AudioSegment[] = [];
  for (const l of LISTENING_LESSONS) {
    const speakers = l.drillSpeakers ?? {};
    if (l.example.script) out.push({ id: lessonSegmentId(l.slug, "example"), speakers, script: l.example.script });
    if (l.drillScript) out.push({ id: lessonSegmentId(l.slug, "drill"), speakers, script: l.drillScript });
  }
  for (const [slug, levels] of Object.entries(LISTENING_LEVELS))
    for (const level of LEVELS) {
      const set = levels[level];
      if (isSet(set) && set.script) out.push({ id: levelSegmentId(slug, level), speakers: set.speakers ?? {}, script: set.script });
    }
  for (const t of [...LISTENING_TESTS, PLACEMENT_LISTENING])
    t.parts.forEach((p, i) => out.push({ id: testSegmentId(t.id, i), speakers: p.speakers, script: p.script }));
  // The same word can be in several lists, and has one recording.
  const words = new Map([...spellingAudioSegments(), ...preVocabAudioSegments(), ...preAudioSegments()].map((s) => [s.id, s]));
  return [...out, ...words.values(), ...speakingAudioSegments()];
}

const MALE = ["bm_george", "bm_lewis", "bm_daniel", "bm_fable"];
const FEMALE = ["bf_emma", "bf_isabella", "bf_alice", "bf_lily"];

/** Kokoro voice for each speaker: the narrator is always the same voice. */
export function kokoroCast(speakers: Record<string, VoiceSpec>): Record<string, string> {
  const cast: Record<string, string> = {};
  let m = 1;
  let f = 0;
  for (const [name, spec] of Object.entries(speakers)) {
    if (name === "Narrator") cast[name] = MALE[0];
    else if (spec.sex === "male") cast[name] = MALE[m++ % MALE.length];
    else cast[name] = FEMALE[f++ % FEMALE.length];
  }
  return cast;
}

/** The Pre-IELTS cast. "bm_lewis" swallows sounds (his "stomach ache" is hard to follow), so the narrator's clearer voice plays the boys and men.
 * The girls and women have a voice with more rise and fall, recorded by scripts/lively_voice.py. Chosen by ear in December 2026. */
export function preKokoroCast(speakers: Record<string, VoiceSpec>): Record<string, string> {
  return Object.fromEntries(Object.entries(kokoroCast(speakers)).map(([name, voice]) => [name, voice === "bm_lewis" ? "bm_george" : voice.startsWith("bf_") ? "qwen_lily" : voice]));
}

/**
 * The Speaking examiner's Kokoro voice: a blend of two British voices (weights after "*"),
 * a little slower than normal, with a longer pause between sentences, so it sounds less
 * synthetic. Chosen by ear in December 2026. Changing these re-records every examiner line.
 */
export const EXAMINER_VOICE = { female: "bf_emma*0.6+bf_isabella*0.4", male: "bm_lewis*0.6+bm_george*0.4" } as const;
export const EXAMINER_DELIVERY = { speed: 0.9, sentencePause: 0.7 };

/** Pre-IELTS recordings are a little slower than the IELTS ones, for A2 and B1 students, with the long a in words like "class". */
export const PRE_DELIVERY = { speed: 0.88, longA: true };

/** Kokoro voices for a Speaking segment: the examiner gets the blended voice, anyone else the usual cast. */
export function speakingKokoroCast(speakers: Record<string, VoiceSpec>): Record<string, string> {
  const cast = kokoroCast(speakers);
  if (speakers[EXAMINER]) cast[EXAMINER] = EXAMINER_VOICE[speakers[EXAMINER].sex === "male" ? "male" : "female"];
  return cast;
}

/** Default Speaking examiner voice, for lesson practice questions. */
export const LESSON_EXAMINER: VoiceSpec = { sex: "female" };

/** One recording per thing the Speaking examiner says. */
export function speakingAudioSegments(): AudioSegment[] {
  const out: AudioSegment[] = [];
  for (const t of SPEAKING_TESTS) {
    const keys = new Set<string>();
    // The formal mock adds the introduction and ID check to the test's own lines.
    for (const s of [...testSteps(t), ...mockSteps(t)]) {
      if (keys.has(s.key)) continue;
      keys.add(s.key);
      out.push({ id: speakingSegmentId(t.id, s.key), speakers: { [EXAMINER]: t.examiner }, script: [{ speaker: EXAMINER, text: s.text }] });
    }
  }
  for (const s of placementSpeakingSteps())
    out.push({ id: speakingSegmentId(PLACEMENT_SPEAKING.id, s.key), speakers: { [EXAMINER]: PLACEMENT_SPEAKING.examiner }, script: [{ speaker: EXAMINER, text: s.text }] });
  for (const l of SPEAKING_LESSONS) {
    out.push(modelAnswerSegment(l));
    for (const s of lessonSteps(l))
      out.push({ id: speakingSegmentId(l.slug, s.key), speakers: { [EXAMINER]: LESSON_EXAMINER }, script: [{ speaker: EXAMINER, text: s.text }] });
  }
  return out;
}

/** The lesson's stronger sample answer, read aloud as a model. */
export function modelAnswerSegment(l: SpeakingLesson): AudioSegment {
  return {
    id: speakingSegmentId(l.slug, "model"),
    speakers: { [EXAMINER]: LESSON_EXAMINER, Candidate: { sex: "male" } },
    script: [
      { speaker: EXAMINER, text: l.example.question },
      { speaker: "Candidate", text: l.example.strong.replace(/\u2026$|…$/, ".") },
    ],
  };
}
