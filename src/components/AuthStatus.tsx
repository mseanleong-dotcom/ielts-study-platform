"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onSyncStatus, signOutWithSync, startCloudSync, type SyncStatus } from "@/lib/cloud-sync";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

const SYNC_LABEL: Record<SyncStatus, string> = {
  off: "",
  syncing: "Saving…",
  saved: "Progress saved to your account",
  error: "Could not reach your account; progress is kept in this browser and will be saved later",
};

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

  if (!supabaseConfigured) return <span className="guest" title="Progress is saved in this browser only">Guest mode</span>;
  if (!email) return <Link className="btn sm" href="/login" title="Sign in to keep your progress on any device">Sign in</Link>;
  return (
    <span className="who">
      <span className={`sync ${sync}`} title={SYNC_LABEL[sync]} aria-label={SYNC_LABEL[sync]} />
      <span className="email">{email}</span>
      <button type="button" className="btn sm" onClick={() => void signOutWithSync()}>Sign out</button>
    </span>
  );
}
