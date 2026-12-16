"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { mergeProgress, mergeWriting } from "./merge-progress";
import { clearProfile, pullProfile } from "./profile";
import { clearProgress, getProgress, replaceProgress, subscribeProgress, type ProgressState } from "./progress";
import { getSupabase } from "./supabase";
import { clearWriting, getWriting, KEEP_FULL, replaceWriting, subscribeWriting, type WritingState } from "./writing-progress";

/**
 * Keeps a signed-in student's progress in their account (table `user_state`), so it
 * follows them to any device. Progress still lives in the browser first, so the app is
 * as fast as in guest mode and keeps working offline.
 *
 * - On sign-in: the account copy and this browser's copy (including guest progress) are merged.
 * - While signed in: each change is copied to the account a moment later.
 * - On returning to the tab: the account copy is merged in again, to pick up other devices.
 * - The profile (name, about me, photo) is merged the same way: see profile.ts.
 * - On sign-out: this browser's copy is cleared, so the next person starts fresh.
 */

export type SyncStatus = "off" | "syncing" | "saved" | "error";

let started = false;
let userId: string | null = null;
let pulling = false;
let timer: ReturnType<typeof setTimeout> | null = null;
let status: SyncStatus = "off";
const statusListeners = new Set<(s: SyncStatus) => void>();

function setStatus(s: SyncStatus) {
  status = s;
  statusListeners.forEach((l) => l(s));
}

export function onSyncStatus(listener: (s: SyncStatus) => void) {
  statusListeners.add(listener);
  listener(status);
  return () => void statusListeners.delete(listener);
}

async function pull(sb: SupabaseClient, uid: string) {
  if (pulling) return;
  pulling = true;
  setStatus("syncing");
  try {
    const { data, error } = await sb.from("user_state").select("progress, writing").eq("user_id", uid).maybeSingle();
    if (error) throw error;
    if (userId !== uid) return;
    replaceProgress(mergeProgress((data?.progress as Partial<ProgressState>) ?? null, getProgress()));
    replaceWriting(mergeWriting((data?.writing as Partial<WritingState>) ?? null, getWriting(), KEEP_FULL));
    await push(sb, uid);
    // The profile (name, about, photo) has its own table; a problem there does not stop progress syncing.
    await pullProfile(sb, uid).catch(() => undefined);
  } catch {
    setStatus("error");
  } finally {
    pulling = false;
  }
}

async function push(sb: SupabaseClient, uid: string) {
  setStatus("syncing");
  const { error } = await sb
    .from("user_state")
    .upsert({ user_id: uid, progress: getProgress(), writing: getWriting(), updated_at: new Date().toISOString() });
  setStatus(error ? "error" : "saved");
}

function schedulePush() {
  const sb = getSupabase();
  const uid = userId;
  if (!sb || !uid || pulling) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    if (userId === uid) void push(sb, uid);
  }, 1500);
}

/** Start syncing. Safe to call more than once; does nothing in guest mode. */
export function startCloudSync() {
  const sb = getSupabase();
  if (!sb || started) return;
  started = true;

  subscribeProgress(schedulePush);
  subscribeWriting(schedulePush);

  sb.auth.onAuthStateChange((event, session) => {
    const uid = session?.user.id ?? null;
    if (event === "SIGNED_OUT") {
      userId = null;
      if (timer) clearTimeout(timer);
      clearProgress();
      clearWriting();
      clearProfile();
      setStatus("off");
      return;
    }
    if (!uid || uid === userId) return;
    userId = uid;
    // Run outside the auth callback, as Supabase recommends.
    setTimeout(() => void pull(sb, uid), 0);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && userId) void pull(sb, userId);
  });
}

/** Save any pending change now, then sign out (which clears this browser's copy). */
export async function signOutWithSync() {
  const sb = getSupabase();
  if (!sb) return;
  if (timer && userId) {
    clearTimeout(timer);
    timer = null;
    await push(sb, userId);
  }
  await sb.auth.signOut();
}
