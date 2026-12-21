"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onSyncStatus, signOutWithSync, startCloudSync, type SyncStatus } from "@/lib/cloud-sync";
import { useProfile } from "@/lib/profile";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { BRAND } from "@/content/brand";
import { FramedPhoto } from "./FramedPhoto";

const SYNC_LABEL: Record<SyncStatus, string> = {
  off: "",
  syncing: "Saving…",
  saved: "Progress saved to your account",
  error: "Could not reach your account; progress is kept in this browser and will be saved later",
};

/** The student's framed photo and name, linking to their profile and progress. */
function ProfileLink() {
  const profile = useProfile();
  return (
    <Link href="/profile" className="mepill" title="Your profile and progress">
      {profile.photo ? (
        <FramedPhoto photo={profile.photo} frameId={profile.frameId} name={profile.displayName} size={40} />
      ) : (
        // Until the student adds their own photo, Mr Seanie stands in (decoration only).
        // eslint-disable-next-line @next/next/no-img-element
        <img src={BRAND.bust} alt="" className="me-mascot" width={40} height={40} />
      )}
      <span>{profile.displayName || "My profile"}</span>
    </Link>
  );
}

export function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);
  const [sync, setSync] = useState<SyncStatus>("off");

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    startCloudSync();
    const off = onSyncStatus(setSync);
    sb.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data } = sb.auth.onAuthStateChange((_e, session) => setEmail(session?.user.email ?? null));
    return () => {
      off();
      data.subscription.unsubscribe();
    };
  }, []);

  if (!supabaseConfigured)
    return (
      <span className="who">
        <ProfileLink />
        <span className="guest" title="Progress is saved in this browser only">Guest mode</span>
      </span>
    );
  if (!email)
    return (
      <span className="who">
        <ProfileLink />
        <Link className="btn sm" href="/login" title="Sign in to keep your progress on any device">Sign in</Link>
      </span>
    );
  return (
    <span className="who">
      <ProfileLink />
      <span className={`sync ${sync}`} title={SYNC_LABEL[sync]} aria-label={SYNC_LABEL[sync]} />
      <span className="email">{email}</span>
      <button type="button" className="btn sm" onClick={() => void signOutWithSync()}>Sign out</button>
    </span>
  );
}
