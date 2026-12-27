"use client";

import { useMemo, useState } from "react";
import type { ScriptLine, VoiceSpec } from "@/content/types";
import { useRecording } from "@/lib/recording";

export const SPEEDS = [0.85, 1, 1.15];

export function NoSpeech() {
  return (
    <p className="fb no" role="alert">
      This browser cannot play the recording, because it has no built-in speech voices. Try Chrome, Edge or Safari on a
      computer or phone. You can still read the transcript below.
    </p>
  );
}

/** Marks the first place `evidence` appears in `text`. */
export function Highlighted({ text, evidence }: { text: string; evidence?: string }) {
  const i = evidence ? text.indexOf(evidence) : -1;
  if (!evidence || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark>{evidence}</mark>
      {text.slice(i + evidence.length)}
    </>
  );
}

export function Transcript({
  script,
  active,
  evidence = [],
}: {
  script: ScriptLine[];
  /** Index of the line being spoken. */
  active?: number;
  /** Phrases to highlight. */
  evidence?: string[];
}) {
  return (
    <div className="transcript">
      {script.map((l, i) => {
        const ev = evidence.find((e) => l.text.includes(e));
        return (
          <p key={i} className={i === active ? "now" : ""}>
            <b>{l.speaker}</b>
            <span><Highlighted text={l.text} evidence={ev} /></span>
          </p>
        );
      })}
    </div>
  );
}

/** A short recording for a lesson: play, pause and replay as often as you like. */
export function AudioFailed() {
  return <p className="fb no" role="alert">The recording could not start. Check your connection, then press play again.</p>;
}

export function AudioClip({
  id,
  script,
  speakers,
  evidence,
  label = "recording",
  hideTranscript,
}: {
  /** Audio segment id, for the recorded MP3. */
  id: string;
  script: ScriptLine[];
  speakers: Record<string, VoiceSpec>;
  evidence?: string[];
  label?: string;
  /** For a check: the words would give the answer away. */
  hideTranscript?: boolean;
}) {
  const segments = useMemo(() => [{ id, speakers, script }], [id, speakers, script]);
  const p = useRecording(segments);
  const [show, setShow] = useState(false);
  const playing = p.state === "playing" || p.state === "loading";
  return (
    <div className="clip">
      <div className="clipbar">
        {playing ? (
          <button type="button" className="btn sm primary" onClick={p.pause}>Pause</button>
        ) : (
          <button type="button" className="btn sm primary" onClick={() => void p.play()}>
            {p.state === "paused" ? "Resume" : p.state === "ended" ? "Play again" : `Play the ${label}`}
          </button>
        )}
        {(p.state === "paused" || p.state === "ended" || playing) && (
          <button type="button" className="btn sm" onClick={p.restart}>Start over</button>
        )}
        <label className="speed">
          Speed
          <select value={p.speed} onChange={(e) => p.setSpeed(Number(e.target.value))}>
            {SPEEDS.map((s) => <option key={s} value={s}>{s === 1 ? "Normal" : s < 1 ? "Slower" : "Faster"}</option>)}
          </select>
        </label>
        <span className="meter clipmeter" aria-hidden="true"><i style={{ width: `${Math.round((p.state === "ended" ? 1 : p.progress) * 100)}%` }} /></span>
        {!hideTranscript && (
          <button type="button" className="btn sm" aria-expanded={show} onClick={() => setShow((s) => !s)}>
            {show ? "Hide transcript" : "Show transcript"}
          </button>
        )}
      </div>
      {!p.supported && <NoSpeech />}
      {p.failed && <AudioFailed />}
      {(show || !p.supported) && <Transcript script={script} active={playing ? p.pos.line : undefined} evidence={evidence} />}
    </div>
  );
}
