"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Records a spoken answer. Three things run on the microphone at once:
 * - the browser's speech recognition (Web Speech API) writes the transcript;
 * - a MediaRecorder keeps the audio so the student can listen back (it never leaves the browser);
 * - a level meter times the answer and counts long pauses, for the fluency figures.
 * Browsers without speech recognition (Firefox, for example) fall back to typing.
 */

type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

export const recognitionSupported = () => Boolean(recognitionCtor());

/** A silence this long, after speech has started, counts as a long pause. */
const PAUSE_SEC = 2;
const TICK_MS = 100;

export type Capture = {
  transcript: string;
  seconds: number;
  longPauses: number;
  /** Object URL of the recording, for listening back in this session. */
  audioUrl?: string;
  spoken: boolean;
};

export type CaptureState = "idle" | "starting" | "recording" | "done" | "error";

export function useSpeechCapture() {
  const [state, setState] = useState<CaptureState>("idle");
  const [live, setLive] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  /** Recognition stopped working (no network, blocked): the student can type instead. */
  const [recognitionFailed, setRecognitionFailed] = useState(false);

  const r = useRef<{
    stream?: MediaStream;
    recorder?: MediaRecorder;
    chunks: Blob[];
    rec?: Recognition;
    ctx?: AudioContext;
    timer?: ReturnType<typeof setInterval>;
    finals: string[];
    interim: string;
    started: number;
    heard: boolean;
    silentFor: number;
    pauses: number;
    active: boolean;
  }>({ chunks: [], finals: [], interim: "", started: 0, heard: false, silentFor: 0, pauses: 0, active: false });

  const cleanup = useCallback(() => {
    const s = r.current;
    s.active = false;
    if (s.timer) clearInterval(s.timer);
    s.timer = undefined;
    try {
      s.rec?.abort();
    } catch {
      // Already stopped.
    }
    s.rec = undefined;
    s.stream?.getTracks().forEach((t) => t.stop());
    s.stream = undefined;
    void s.ctx?.close().catch(() => {});
    s.ctx = undefined;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const text = () => {
    const s = r.current;
    return [...s.finals, s.interim].join(" ").replace(/\s+/g, " ").trim();
  };

  const start = useCallback(async () => {
    const s = r.current;
    cleanup();
    Object.assign(s, { chunks: [], finals: [], interim: "", heard: false, silentFor: 0, pauses: 0 });
    setLive("");
    setElapsed(0);
    setError(null);
    setState("starting");
    try {
      s.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      setError("The microphone could not start. Allow microphone access for this site in your browser, then try again.");
      setState("error");
      return false;
    }
    s.active = true;

    if (typeof MediaRecorder !== "undefined") {
      try {
        s.recorder = new MediaRecorder(s.stream);
        s.recorder.ondataavailable = (e) => e.data.size && s.chunks.push(e.data);
        s.recorder.start();
      } catch {
        s.recorder = undefined;
      }
    }

    const Ctor = recognitionCtor();
    if (Ctor && !recognitionFailed) {
      const rec = new Ctor();
      rec.lang = "en-GB";
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (e) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) s.finals.push(res[0].transcript.trim());
          else interim += res[0].transcript;
        }
        s.interim = interim.trim();
        setLive(text());
      };
      rec.onerror = (e) => {
        if (e.error === "no-speech" || e.error === "aborted") return;
        if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "network" || e.error === "language-not-supported")
          setRecognitionFailed(true);
      };
      // Browsers end recognition after a silence: restart it while the answer goes on.
      rec.onend = () => {
        if (s.interim) {
          s.finals.push(s.interim);
          s.interim = "";
        }
        if (s.active && s.rec === rec) {
          try {
            rec.start();
          } catch {
            // Starting twice throws; the next onend tries again.
          }
        }
      };
      s.rec = rec;
      try {
        rec.start();
      } catch {
        setRecognitionFailed(true);
      }
    }

    try {
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      ctx.createMediaStreamSource(s.stream).connect(analyser);
      s.ctx = ctx;
      const buf = new Float32Array(analyser.fftSize);
      let floor = 0.01;
      s.timer = setInterval(() => {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (const v of buf) sum += v * v;
        const rms = Math.sqrt(sum / buf.length);
        // Track the background level so a noisy room does not count as speech.
        floor = rms < floor ? rms : floor * 0.995 + rms * 0.005;
        const speaking = rms > Math.max(0.015, floor * 2.5);
        if (speaking) {
          if (s.heard && s.silentFor >= PAUSE_SEC) s.pauses++;
          s.heard = true;
          s.silentFor = 0;
        } else if (s.heard) s.silentFor += TICK_MS / 1000;
        setLevel(Math.min(1, rms * 12));
        setElapsed(Math.floor((Date.now() - s.started) / 1000));
      }, TICK_MS);
    } catch {
      s.timer = setInterval(() => setElapsed(Math.floor((Date.now() - s.started) / 1000)), 250);
    }

    s.started = Date.now();
    setState("recording");
    return true;
  }, [cleanup, recognitionFailed]);

  /** Stop and return the answer. Waits briefly for the last words to be recognised. */
  const stop = useCallback(async (): Promise<Capture> => {
    const s = r.current;
    const seconds = Math.round((Date.now() - s.started) / 1000);
    const pauses = s.pauses;
    s.active = false;
    const recorded = new Promise<string | undefined>((resolve) => {
      const rec = s.recorder;
      if (!rec || rec.state === "inactive") return resolve(undefined);
      rec.onstop = () => resolve(s.chunks.length ? URL.createObjectURL(new Blob(s.chunks, { type: rec.mimeType || "audio/webm" })) : undefined);
      rec.stop();
    });
    if (s.rec) {
      const rec = s.rec;
      await new Promise<void>((resolve) => {
        const t = setTimeout(resolve, 1200);
        rec.onend = () => {
          clearTimeout(t);
          resolve();
        };
        try {
          rec.stop();
        } catch {
          resolve();
        }
      });
      if (s.interim) {
        s.finals.push(s.interim);
        s.interim = "";
      }
    }
    const audioUrl = await recorded;
    const transcript = text();
    cleanup();
    setLive(transcript);
    setState("done");
    return { transcript, seconds, longPauses: pauses, audioUrl, spoken: true };
  }, [cleanup]);

  const reset = useCallback(() => {
    cleanup();
    setLive("");
    setElapsed(0);
    setState("idle");
  }, [cleanup]);

  return { state, live, elapsed, level, error, recognitionFailed, start, stop, reset };
}
