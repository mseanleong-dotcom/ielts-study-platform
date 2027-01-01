"use client";

import { useEffect, useRef, useState } from "react";
import { recordingFor } from "@/content/audio";
import { wordSegment } from "@/content/sounds";

export const hasRecording = (word: string) => Boolean(recordingFor(wordSegment(word)));

/** Plays one recorded word at a time. */
export function useWordPlayer() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => () => audio.current?.pause(), []);

  async function play(word: string) {
    const rec = recordingFor(wordSegment(word));
    if (!rec) return;
    audio.current?.pause();
    const a = new Audio(rec.src);
    audio.current = a;
    // A newer word may have started by the time this one ends.
    const done = () => audio.current === a && setPlaying(null);
    a.onended = done;
    setPlaying(word);
    try {
      await a.play();
    } catch {
      done();
    }
  }
  return { playing, play };
}

/** The round loudspeaker button. */
export function SayButton({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`say ${on ? "on" : ""}`} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
    </button>
  );
}
