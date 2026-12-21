"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FRAME_GROUPS, FRAMES } from "@/content/frames";
import { ABOUT_MAX, checkPhotoFile, NAME_MAX, PHOTO_TYPES, removePhoto, saveProfileDetails, setPhoto, useProfile } from "@/lib/profile";
import { saveGoal, useProgress } from "@/lib/progress";
import { supabaseConfigured } from "@/lib/supabase";
import { FramedPhoto } from "./FramedPhoto";

/** Supabase database errors are plain objects, not Error instances, so read their message too. */
function photoErrorMessage(err: unknown): string {
  const msg = err && typeof err === "object" && "message" in err ? String((err as { message: unknown }).message) : "";
  return msg ? `Could not save that photo: ${msg}` : "Could not save that photo.";
}

const BANDS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

/** Edit the profile: photo and frame, name, about me, target band and exam date. */
export function ProfileEditor({ signedIn, onDone }: { signedIn: boolean; onDone: () => void }) {
  const profile = useProfile();
  const { goal } = useProgress();
  const [name, setName] = useState(profile.displayName);
  const [about, setAbout] = useState(profile.about);
  const [frameId, setFrameId] = useState(profile.frameId);
  const [target, setTarget] = useState(goal?.targetBand ?? 7);
  const [examDate, setExamDate] = useState(goal?.examDate ?? "");
  const [photoState, setPhotoState] = useState<{ busy: boolean; msg?: string; error?: boolean }>({ busy: false });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const problem = checkPhotoFile(file);
    if (problem) return setPhotoState({ busy: false, msg: problem, error: true });
    setPhotoState({ busy: true, msg: "Saving your photo…" });
    try {
      await setPhoto(file);
      setPhotoState({ busy: false, msg: signedIn ? "Photo saved to your account." : "Photo saved in this browser." });
    } catch (err) {
      setPhotoState({ busy: false, msg: photoErrorMessage(err), error: true });
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await Promise.all([
        saveProfileDetails({ displayName: name, about, frameId }),
        saveGoal({ targetBand: target, examDate: examDate || undefined }),
      ]);
      onDone();
    } catch {
      setError("Saved in this browser, but your account could not be reached. Please try again in a moment.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="pedit" onSubmit={onSubmit}>
      <div className="pedit-photo">
        <FramedPhoto photo={profile.photo} frameId={frameId} name={name} size={176} />
        <div className="btns">
          <button type="button" className="btn sm" disabled={photoState.busy} onClick={() => fileRef.current?.click()}>
            {profile.photo ? "Change photo" : "Add a photo"}
          </button>
          {profile.photo && (
            <button type="button" className="btn sm" disabled={photoState.busy} onClick={() => void removePhoto().then(() => setPhotoState({ busy: false }))}>
              Remove
            </button>
          )}
        </div>
        <input ref={fileRef} type="file" accept={PHOTO_TYPES.join(",")} hidden onChange={onPhoto} />
        <p className="note">JPG, PNG or WebP, up to 5 MB. We crop it to a square and remove location data.</p>
        {photoState.msg && <p className={photoState.error ? "errmsg" : "okmsg"} role="status">{photoState.msg}</p>}
      </div>

      <div className="pedit-fields">
        <fieldset className="frames">
          <legend>Photo frame</legend>
          {FRAME_GROUPS.map((g) => (
            <div key={g} className="framegroup">
              <p className="framegroup-name">{g}</p>
              <div className="framepick">
                {FRAMES.filter((f) => f.group === g).map((f) => (
                  <label key={f.id} className={f.id === frameId ? "on" : ""}>
                    <input type="radio" name="frame" value={f.id} checked={f.id === frameId} onChange={() => setFrameId(f.id)} />
                    <FramedPhoto photo={profile.photo} frameId={f.id} name={name} size={72} />
                    <span>{f.name}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </fieldset>

        <label htmlFor="pname">Your name</label>
        <input id="pname" type="text" maxLength={NAME_MAX} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="How we greet you" />

        <label htmlFor="pabout">About me <span className="muted">(optional)</span></label>
        <textarea id="pabout" rows={3} maxLength={ABOUT_MAX} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Why you are taking IELTS, or what you want to improve" />
        <span className="note">{ABOUT_MAX - about.length} characters left</span>

        <div className="pedit-goal">
          <span>
            <label htmlFor="ptarget">Target band</label>
            <select id="ptarget" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
              {BANDS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </span>
          <span>
            <label htmlFor="pexam">Exam date <span className="muted">(optional)</span></label>
            <input id="pexam" type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} />
          </span>
        </div>

        {!signedIn && (
          <p className="note">
            {supabaseConfigured ? (
              <><Link href="/login">Sign in</Link> to keep your profile and progress on any device. </>
            ) : null}
            Until then, your profile is saved in this browser only.
          </p>
        )}
        <div className="btns">
          <button className="btn primary" type="submit" disabled={saving}>{saving ? "Saving" : "Save profile"}</button>
          <button className="btn" type="button" onClick={onDone}>Cancel</button>
        </div>
        {error && <p className="errmsg">{error}</p>}
      </div>
    </form>
  );
}
