"use client";

import { useState } from "react";
import { daysToExam } from "@/lib/dashboard";
import { useProfile } from "@/lib/profile";
import { useProgress } from "@/lib/progress";
import { useAccountEmail } from "@/lib/use-account";
import { FramedPhoto } from "./FramedPhoto";
import { ProfileEditor } from "./ProfileEditor";
import { ProgressDashboard } from "./ProgressDashboard";

/** The student's own page: who they are, their goal, and how they are getting on. */
export function ProfileView() {
  const profile = useProfile();
  const { goal } = useProgress();
  const email = useAccountEmail();
  const [editing, setEditing] = useState(false);
  const days = daysToExam(goal?.examDate);
  const empty = !profile.displayName && !profile.photo;

  return (
    <div className="home profile">
      {editing ? (
        <section className="pcard">
          <h1>Edit your profile</h1>
          <ProfileEditor signedIn={Boolean(email)} onDone={() => setEditing(false)} />
        </section>
      ) : (
        <section className="pcard phead">
          <FramedPhoto photo={profile.photo} frameId={profile.frameId} name={profile.displayName} size={160} />
          <div>
            <h1>{profile.displayName ? `Hi, ${profile.displayName}` : "Your profile"}</h1>
            {profile.about ? <p className="about">{profile.about}</p> : empty && <p className="muted">Add your name and a photo to make this space yours.</p>}
            <p className="goalline">
              {goal ? <span>Target band <b>{goal.targetBand.toFixed(1)}</b></span> : <span className="muted">No target band yet</span>}
              {goal?.examDate && (
                <span>
                  Exam {new Date(`${goal.examDate}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}
                  {days != null && <b> · {days === 0 ? "today" : `${days} day${days === 1 ? "" : "s"} to go`}</b>}
                </span>
              )}
            </p>
            <p className="note">{email ? `Signed in as ${email}. Your profile and progress follow you to any device.` : "Guest mode: your profile and progress are saved in this browser."}</p>
            <button className="btn primary sm" type="button" onClick={() => setEditing(true)}>{empty ? "Set up your profile" : "Edit profile"}</button>
          </div>
        </section>
      )}
      <ProgressDashboard />
    </div>
  );
}
