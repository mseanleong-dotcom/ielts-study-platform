"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { recordingFor, type AudioSegment, type Recording } from "@/content/audio";
import { useScriptPlayer, type PlayState } from "./speech";

type Pos = { segment: number; line: number; chunk: number; total: number };
type Ui = {
  setState: (s: PlayState) => void;
  setPos: (p: Pos) => void;
  setWaiting: (n: number) => void;
  setFailed: (b: boolean) => void;
};

const START: Pos = { segment: 0, line: -1, chunk: 0, total: 0 };

/** Plays recorded MP3s one after another and works out the current line from their timings. */
class FileEngine {
  state: PlayState = "idle";
  private audio: HTMLAudioElement | null = null;
  private seg = 0;
  private speed = 1;
  private timer: ReturnType<typeof setInterval> | null = null;
  private onEnd: () => void = () => {};
  private readonly total: number;

  constructor(
    private recs: Recording[],
    private segs: AudioSegment[],
    private ui: Ui,
  ) {
    this.total = Math.round(recs.reduce((n, r) => n + r.duration, 0) * 10);
  }

  setOnEnd(onEnd: (() => void) | undefined) {
    this.onEnd = onEnd ?? (() => {});
  }

  setSpeed(v: number) {
    this.speed = v;
    if (this.audio) this.audio.playbackRate = v;
  }

  private set(state: PlayState) {
    this.state = state;
    this.ui.setState(state);
  }

  private element() {
    if (this.audio) return this.audio;
    const a = new Audio();
    a.preload = "auto";
    a.addEventListener("ended", () => {
      if (this.seg + 1 < this.recs.length) {
        this.seg++;
        this.load();
        void this.start();
      } else {
        this.stopTimer();
        this.tick();
        this.ui.setWaiting(0);
        this.set("ended");
        this.onEnd();
      }
    });
    this.audio = a;
    return a;
  }

  private load() {
    const a = this.element();
    a.src = this.recs[this.seg].src;
    a.playbackRate = this.speed;
  }

  private async start() {
    const a = this.element();
    a.playbackRate = this.speed;
    try {
      await a.play();
      this.set("playing");
      this.startTimer();
    } catch {
      this.set("paused");
      this.ui.setFailed(true);
    }
  }

  private startTimer() {
    this.stopTimer();
    this.timer = setInterval(() => this.tick(), 200);
  }

  private stopTimer() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  private tick() {
    const a = this.audio;
    if (!a) return;
    const rec = this.recs[this.seg];
    const script = this.segs[this.seg].script;
    const t = a.currentTime;
    let line = 0;
    rec.lines.forEach(([start], i) => {
      if (t >= start) line = i;
    });
    const [, end] = rec.lines[line];
    const pause = script[line]?.pauseAfter ?? 0;
    const next = rec.lines[line + 1]?.[0] ?? rec.duration;
    const waiting = pause > 1 && t > end ? Math.max(0, Math.ceil(next - t)) : 0;
    this.ui.setWaiting(waiting);
    const before = this.recs.slice(0, this.seg).reduce((n, r) => n + r.duration, 0);
    this.ui.setPos({ segment: this.seg, line, chunk: Math.round((before + t) * 10), total: this.total });
  }

  async play() {
    this.ui.setFailed(false);
    if (this.state === "idle" || this.state === "ended") {
      this.seg = 0;
      this.load();
    }
    this.set("loading");
    await this.start();
  }

  pause() {
    this.audio?.pause();
    this.stopTimer();
    if (this.state !== "idle" && this.state !== "ended") this.set("paused");
  }

  restart() {
    this.pause();
    this.seg = 0;
    if (this.audio) this.audio.currentTime = 0;
    this.ui.setWaiting(0);
    this.ui.setPos(START);
    this.set("idle");
  }

  stop() {
    this.stopTimer();
    if (this.audio) {
      this.audio.pause();
      this.audio.removeAttribute("src");
    }
  }
}

function useFilePlayer(recs: Recording[] | null, segments: AudioSegment[], onEnd?: () => void) {
  const [state, setState] = useState<PlayState>("idle");
  const [pos, setPos] = useState<Pos>(START);
  const [waiting, setWaiting] = useState(0);
  const [speed, setSpeedState] = useState(1);
  const [failed, setFailed] = useState(false);
  const [engine] = useState(() => (recs ? new FileEngine(recs, segments, { setState, setPos, setWaiting, setFailed }) : null));
  useEffect(() => {
    engine?.setOnEnd(onEnd);
  });
  useEffect(() => () => engine?.stop(), [engine]);

  const play = useCallback(async () => {
    await engine?.play();
  }, [engine]);
  const pause = useCallback(() => engine?.pause(), [engine]);
  const restart = useCallback(() => engine?.restart(), [engine]);
  const setSpeed = useCallback((v: number) => {
    engine?.setSpeed(v);
    setSpeedState(v);
  }, [engine]);
  const progress = pos.total ? pos.chunk / pos.total : 0;
  return { state, pos, waiting, supported: true, failed, recorded: true, play, pause, restart, speed, setSpeed, progress };
}

/**
 * Plays listening scripts: the recorded MP3s when every segment has an up-to-date one,
 * otherwise the browser's own voices.
 */
export function useRecording(segments: AudioSegment[], onEnd?: () => void) {
  const recs = useMemo(() => {
    const found = segments.map(recordingFor);
    return found.every(Boolean) ? (found as Recording[]) : null;
  }, [segments]);
  const speech = useScriptPlayer(segments, recs ? undefined : onEnd);
  const file = useFilePlayer(recs, segments, recs ? onEnd : undefined);
  return recs ? file : { ...speech, failed: false, recorded: false };
}
