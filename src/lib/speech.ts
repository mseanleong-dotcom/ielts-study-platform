"use client";

import { useCallback, useEffect, useState } from "react";
import type { ScriptLine, VoiceSpec } from "@/content/types";

/**
 * Listening audio comes from the browser's own text-to-speech (the Web Speech API):
 * free, no audio files to host, and it works offline once the page has loaded.
 * Each script line is spoken in sentence-sized pieces, because some browsers stop
 * long utterances part way through.
 */

export type Segment = { speakers: Record<string, VoiceSpec>; script: ScriptLine[] };

export type PlayState = "idle" | "loading" | "playing" | "paused" | "ended";

type Chunk = {
  segment: number;
  /** Index of the line within its segment. */
  line: number;
  text: string;
  voice?: SpeechSynthesisVoice;
  pitch: number;
  rate: number;
  /** Silence after this chunk, in seconds (only on a line's last chunk). */
  pauseAfter: number;
};

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
}

/** Split text into pieces short enough to speak reliably. */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  for (const s of text.split(/(?<=[.!?])\s+/)) {
    if (s.length <= 200) {
      if (s.trim()) out.push(s.trim());
      continue;
    }
    let buf = "";
    for (const piece of s.split(/(?<=,)\s+/)) {
      if (buf && buf.length + piece.length > 180) {
        out.push(buf);
        buf = piece;
      } else buf = buf ? `${buf} ${piece}` : piece;
    }
    if (buf) out.push(buf);
  }
  return out;
}

const FEMALE = /female|woman|samantha|karen|serena|kate|susan|hazel|libby|sonia|fiona|moira|tessa|victoria|zira|catherine|martha|stephanie|emma|amy|olivia|natasha|aria|jenny|maisie|joanna|salli|kendra|ava|allison|nicky|veena|abbie|bella|clara|heather|linda|lisa|mia|sara|sophie|zoe|ada|bethany|hollie|jane|freya|ellie|ruth/i;
const MALE = /\bmale|\bman\b|daniel|arthur|oliver|george|ryan|thomas|alex\b|david|mark|rishi|gordon|james|guy|william|brian|russell|lee\b|aaron|tom\b|noah|liam|jack|harry|ethan|connor|mitchell|nathan|alfie|elliot|ethan|ollie|andrew|christopher|eric|roger|steffan/i;
const LANG_ORDER = ["en-GB", "en-AU", "en-NZ", "en-IE", "en-CA", "en-ZA", "en-US", "en"];

/**
 * Old or novelty voices that sound robotic: macOS joke and "Eloquence" voices, eSpeak,
 * and Windows desktop voices that have a natural online version.
 */
const ROBOTIC = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|princess|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley|espeak|pico)\b/i;

export function voiceSex(v: SpeechSynthesisVoice): VoiceSpec["sex"] | undefined {
  if (FEMALE.test(v.name)) return "female";
  if (MALE.test(v.name)) return "male";
  return undefined;
}

function langRank(v: SpeechSynthesisVoice) {
  const lang = v.lang.replace("_", "-");
  const i = LANG_ORDER.findIndex((l) => lang === l || (l === "en" && lang.startsWith("en")));
  return i < 0 ? 99 : i;
}

/**
 * Higher is better. Neural voices (Edge "Natural", Apple "Premium"/"Enhanced", Google's online voices)
 * sound close to a person; the rest are kept only as a fallback.
 */
export function voiceQuality(v: SpeechSynthesisVoice): number {
  if (ROBOTIC.test(v.name)) return -10;
  let q = 0;
  if (/natural|neural|premium|enhanced|siri/i.test(v.name)) q += 6;
  if (/^google/i.test(v.name)) q += 4;
  if (/microsoft/i.test(v.name) && !/natural|online/i.test(v.name)) q -= 3;
  if (!v.localService) q += 1;
  return q;
}

/** Usable English voices, best first: quality, then accent preference. */
export function rankVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  return voices
    .filter((v) => langRank(v) < 99 && voiceQuality(v) > -10)
    .sort((a, b) => voiceQuality(b) - voiceQuality(a) || langRank(a) - langRank(b));
}

type Cast = { voice?: SpeechSynthesisVoice; pitch: number; rate: number };

/**
 * Give each speaker the best English voice of the right sex. A good voice is shared
 * rather than falling back to a poor one; speakers sharing a voice get a slight pitch
 * difference. Pitch is never pushed far, because that is what makes a voice sound robotic.
 */
export function castVoices(speakers: Record<string, VoiceSpec>, voices: SpeechSynthesisVoice[]): Record<string, Cast> {
  const ranked = rankVoices(voices);
  const best = ranked.length ? voiceQuality(ranked[0]) : 0;
  // Only voices close to the best one on this device are worth using.
  const good = ranked.filter((v) => voiceQuality(v) >= best - 2);
  const uses = new Map<SpeechSynthesisVoice, number>();
  const cast: Record<string, Cast> = {};
  // Narrator first, so it gets the same voice in every part.
  const names = Object.keys(speakers).sort((a, b) => Number(b === "Narrator") - Number(a === "Narrator"));
  for (const name of names) {
    const spec = speakers[name];
    const voice =
      good.find((v) => !uses.has(v) && voiceSex(v) === spec.sex) ??
      good.find((v) => voiceSex(v) === spec.sex) ??
      good.find((v) => !uses.has(v) && voiceSex(v) === undefined) ??
      good.find((v) => !uses.has(v)) ??
      good[0];
    const n = voice ? (uses.get(voice) ?? 0) : 0;
    if (voice) uses.set(voice, n + 1);
    const shift = [0, -0.08, 0.08, -0.14, 0.14][n] ?? 0;
    cast[name] = { voice, pitch: spec.pitch ?? 1 + shift, rate: spec.rate ?? 1 };
  }
  return cast;
}

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => {
      synth.removeEventListener("voiceschanged", done);
      resolve(synth.getVoices());
    };
    synth.addEventListener("voiceschanged", done);
    setTimeout(done, 1500);
  });
}

function buildChunks(segments: Segment[], voices: SpeechSynthesisVoice[]): Chunk[] {
  const chunks: Chunk[] = [];
  segments.forEach((seg, si) => {
    const cast = castVoices(seg.speakers, voices);
    seg.script.forEach((line, li) => {
      const c = cast[line.speaker] ?? { pitch: 1, rate: 1 };
      const pieces = splitSentences(line.text);
      pieces.forEach((text, pi) => {
        chunks.push({
          segment: si,
          line: li,
          text,
          voice: c.voice,
          pitch: c.pitch,
          rate: c.rate,
          pauseAfter: pi === pieces.length - 1 ? (line.pauseAfter ?? 0) : 0,
        });
      });
    });
  });
  return chunks;
}

type Pos = { segment: number; line: number; chunk: number; total: number };
type Ui = {
  setState: (s: PlayState) => void;
  setPos: (p: Pos) => void;
  setWaiting: (n: number) => void;
  onEnd: () => void;
};

const START: Pos = { segment: 0, line: -1, chunk: 0, total: 0 };

/** Speaks chunks one after another, with timed silences. Plain object so callbacks never go stale. */
class Engine {
  chunks: Chunk[] | null = null;
  state: PlayState = "idle";
  speed = 1;
  private token = 0;
  private at = 0;
  private waitLeft = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  /** Kept so the browser does not garbage-collect an utterance before it ends. */
  private current: SpeechSynthesisUtterance | null = null;

  constructor(private ui: Ui) {}

  setOnEnd(onEnd: (() => void) | undefined) {
    this.ui.onEnd = onEnd ?? (() => {});
  }

  setSpeed(v: number) {
    this.speed = v;
  }

  private set(state: PlayState) {
    this.state = state;
    this.ui.setState(state);
  }

  private clearTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  private speakFrom(i: number) {
    const list = this.chunks!;
    const t = ++this.token;
    this.at = i;
    if (i >= list.length) {
      this.set("ended");
      this.ui.setWaiting(0);
      this.ui.onEnd();
      return;
    }
    const c = list[i];
    this.ui.setPos({ segment: c.segment, line: c.line, chunk: i, total: list.length });
    const u = new SpeechSynthesisUtterance(c.text);
    if (c.voice) {
      u.voice = c.voice;
      u.lang = c.voice.lang;
    } else u.lang = "en-GB";
    u.pitch = c.pitch;
    u.rate = c.rate * this.speed;
    const next = () => {
      if (t !== this.token) return;
      if (c.pauseAfter > 0) this.wait(c.pauseAfter, i + 1, t);
      else this.speakFrom(i + 1);
    };
    u.onend = next;
    u.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") return;
      next();
    };
    this.current = u;
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(u);
  }

  private wait(seconds: number, then: number, t: number) {
    this.at = then;
    this.waitLeft = seconds;
    this.ui.setWaiting(seconds);
    this.clearTimer();
    this.timer = setInterval(() => {
      if (t !== this.token) return this.clearTimer();
      this.waitLeft -= 1;
      this.ui.setWaiting(this.waitLeft);
      if (this.waitLeft <= 0) {
        this.clearTimer();
        this.speakFrom(then);
      }
    }, 1000);
  }

  async play(segments: Segment[]) {
    if (!this.chunks) {
      this.set("loading");
      this.chunks = buildChunks(segments, await loadVoices());
    }
    const resuming = this.state === "paused";
    const from = resuming ? this.at : 0;
    const waitFor = resuming ? this.waitLeft : 0;
    this.set("playing");
    window.speechSynthesis.cancel();
    const t = ++this.token;
    // Give the browser a moment after cancel before speaking again.
    setTimeout(() => {
      if (t !== this.token) return;
      if (waitFor > 0) this.wait(waitFor, from, t);
      else this.speakFrom(from);
    }, 60);
  }

  pause() {
    this.token++;
    this.clearTimer();
    if (speechSupported()) window.speechSynthesis.cancel();
    if (this.state !== "idle" && this.state !== "ended") this.set("paused");
  }

  restart() {
    this.stop();
    this.at = 0;
    this.waitLeft = 0;
    this.ui.setWaiting(0);
    this.ui.setPos(START);
    this.set("idle");
  }

  stop() {
    this.token++;
    this.clearTimer();
    this.current = null;
    if (speechSupported()) window.speechSynthesis.cancel();
  }
}

/** Plays one or more script segments in order, e.g. the four parts of a test. */
export function useScriptPlayer(segments: Segment[], onEnd?: () => void) {
  const [state, setState] = useState<PlayState>("idle");
  const [pos, setPos] = useState<Pos>(START);
  const [waiting, setWaiting] = useState(0);
  const [speed, setSpeedState] = useState(1);
  const [supported, setSupported] = useState(true);
  const [engine] = useState(() => new Engine({ setState, setPos, setWaiting, onEnd: () => {} }));
  useEffect(() => {
    engine.setOnEnd(onEnd);
  });

  useEffect(() => {
    // Feature detection has to wait for the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(speechSupported());
    return () => engine.stop();
  }, [engine]);

  const play = useCallback(async () => {
    if (!speechSupported()) {
      setSupported(false);
      return;
    }
    await engine.play(segments);
  }, [engine, segments]);
  const pause = useCallback(() => engine.pause(), [engine]);
  const restart = useCallback(() => engine.restart(), [engine]);
  const setSpeed = useCallback((v: number) => {
    engine.setSpeed(v);
    setSpeedState(v);
  }, [engine]);

  const progress = pos.total ? pos.chunk / pos.total : 0;
  return { state, pos, waiting, supported, play, pause, restart, speed, setSpeed, progress };
}
