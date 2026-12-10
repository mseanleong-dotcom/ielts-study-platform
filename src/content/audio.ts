import type { ScriptLine, VoiceSpec } from "./types";
import { LISTENING_LESSONS } from "./listening-lessons";
import { LISTENING_TESTS, PLACEMENT_LISTENING } from "./listening-tests";
import manifest from "./audio-manifest.json";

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
  for (const t of [...LISTENING_TESTS, PLACEMENT_LISTENING])
    t.parts.forEach((p, i) => out.push({ id: testSegmentId(t.id, i), speakers: p.speakers, script: p.script }));
  return out;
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
