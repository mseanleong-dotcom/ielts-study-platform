"use client";

import { useEffect, useState } from "react";
import { recognitionSupported, useSpeechCapture } from "@/lib/speech-capture";

export function PrivacyNote() {
  return (
    <p className="note">
      Use a quiet room and headphones if you can. Your recording stays in your browser. Your browser turns your speech into
      text (Chrome and Edge use their own online service for this), and only that text is sent to our AI examiner (Claude)
      for marking.
    </p>
  );
}

/** Lets the student test the microphone and speech recognition before starting. */
export function MicCheck() {
  const cap = useSpeechCapture();
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    // Feature detection has to wait for the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSupported(recognitionSupported());
  }, []);
  const on = cap.state === "recording" || cap.state === "starting";
  return (
    <div className="miccheck">
      <div className="row start">
        {on ? (
          <button type="button" className="btn sm" onClick={() => void cap.stop()}>Stop the check</button>
        ) : (
          <button type="button" className="btn sm" onClick={() => void cap.start()}>Check my microphone</button>
        )}
        {on && <span className="meter level" aria-hidden="true"><i style={{ width: `${Math.round(cap.level * 100)}%` }} /></span>}
      </div>
      {!supported && (
        <p className="fb hint">
          This browser cannot turn speech into text, so you will type each answer after saying it. For spoken marking, use
          Chrome, Edge or Safari.
        </p>
      )}
      {cap.state === "error" && <p className="fb no" role="alert">{cap.error}</p>}
      {cap.recognitionFailed && <p className="fb hint">Speech recognition is blocked or offline in this browser. You can still take the test by typing your answers.</p>}
      {(on || cap.state === "done") && supported && (
        <p className="live">{cap.live || (on ? "Say a sentence, for example: My name is… and I'm preparing for IELTS." : "No words were recognised. Check your microphone.")}</p>
      )}
    </div>
  );
}
