"use client";

import { useSyncExternalStore } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_FRAME } from "@/content/frames";
import { getSupabase } from "./supabase";
import { blobToDataUrl, cropToSquareJpeg, dataUrlToBlob } from "./photo";

/**
 * The student's profile: name, a short "about me", a photo and the frame it is shown in.
 *
 * Like progress, it lives in the browser first, so guests can set up a profile too. When
 * signed in, it is copied to the `profiles` table and the photo to the private `avatars`
 * bucket, so it follows the student to any device. The photo is kept in the browser as a
 * small JPEG data URL, so it shows at once and offline.
 */

export type Profile = {
  displayName: string;
  about: string;
  frameId: string;
  /** A small square JPEG, as a data URL. */
  photo?: string;
  /** Where the full photo is stored in the account; unset in guest mode or before upload. */
  photoPath?: string;
  updatedAt?: string;
};

export const NAME_MAX = 40;
export const ABOUT_MAX = 200;
/** Photos chosen by the student: these types only, up to this size. */
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
/** Size of the copy kept in the browser, and of the copy uploaded to the account. */
const LOCAL_PX = 320;
const UPLOAD_PX = 512;

const KEY = "ielts:profile:v1";
const EMPTY: Profile = { displayName: "", about: "", frameId: DEFAULT_FRAME.id };

let state: Profile | null = null;
const listeners = new Set<() => void>();

function read(): Profile {
  if (state) return state;
  state = EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<Profile>) };
  } catch {
    // Storage blocked or corrupt: start empty.
  }
  return state;
}

function write(next: Profile) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Ignore: the profile still lives for this session.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function useProfile(): Profile {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function clearProfile() {
  write(EMPTY);
}

/** Check a chosen photo before reading it. Returns a message for the student, or null when it is fine. */
export function checkPhotoFile(file: { type: string; size: number }): string | null {
  if (!PHOTO_TYPES.includes(file.type)) return "Please choose a JPG, PNG or WebP photo.";
  if (file.size > PHOTO_MAX_BYTES) return "That photo is over 5 MB. Please choose a smaller one.";
  return null;
}

async function signedIn(): Promise<{ sb: SupabaseClient; uid: string } | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user ? { sb, uid: data.user.id } : null;
}

function cleanText(s: string, max: number) {
  return s.replace(/\s+/g, " ").trim().slice(0, max);
}

/** Save the name, about text and frame. Throws when the account copy could not be saved. */
export async function saveProfileDetails(details: Pick<Profile, "displayName" | "about" | "frameId">) {
  const updatedAt = new Date().toISOString();
  const next = {
    ...read(),
    displayName: cleanText(details.displayName, NAME_MAX),
    about: cleanText(details.about, ABOUT_MAX),
    frameId: details.frameId,
    updatedAt,
  };
  write(next);
  const ctx = await signedIn();
  if (!ctx) return;
  const { error } = await ctx.sb.from("profiles").upsert({
    id: ctx.uid,
    display_name: next.displayName || null,
    about: next.about || null,
    frame_id: next.frameId,
    updated_at: updatedAt,
  });
  if (error) throw error;
}

async function uploadPhoto(sb: SupabaseClient, uid: string, blob: Blob): Promise<string> {
  const path = `${uid}/photo-${Date.now()}.jpg`;
  const { error } = await sb.storage.from("avatars").upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (error) throw error;
  const old = read().photoPath;
  const { error: rowError } = await sb.from("profiles").upsert({ id: uid, avatar_path: path, updated_at: new Date().toISOString() });
  if (rowError) throw rowError;
  if (old && old !== path) void sb.storage.from("avatars").remove([old]);
  return path;
}

/** Crop the chosen photo to a square, keep a small copy here and upload a larger one when signed in. */
export async function setPhoto(file: File) {
  const problem = checkPhotoFile(file);
  if (problem) throw new Error(problem);
  const local = await blobToDataUrl(await cropToSquareJpeg(file, LOCAL_PX));
  write({ ...read(), photo: local, photoPath: undefined });
  const ctx = await signedIn();
  if (!ctx) return;
  const path = await uploadPhoto(ctx.sb, ctx.uid, await cropToSquareJpeg(file, UPLOAD_PX));
  write({ ...read(), photoPath: path });
}

export async function removePhoto() {
  const old = read().photoPath;
  write({ ...read(), photo: undefined, photoPath: undefined });
  const ctx = await signedIn();
  if (!ctx) return;
  await ctx.sb.from("profiles").upsert({ id: ctx.uid, avatar_path: null, updated_at: new Date().toISOString() });
  if (old) await ctx.sb.storage.from("avatars").remove([old]);
}

type ProfileRow = {
  display_name: string | null;
  about: string | null;
  frame_id: string | null;
  avatar_path: string | null;
};

/**
 * On sign-in and on returning to the tab: bring the account's profile into this browser.
 * Fields set in the account win; fields only set here (for example as a guest) are copied up.
 */
export async function pullProfile(sb: SupabaseClient, uid: string) {
  const { data, error } = await sb.from("profiles").select("display_name, about, frame_id, avatar_path").eq("id", uid).maybeSingle();
  if (error) throw error;
  const row = (data as ProfileRow | null) ?? { display_name: null, about: null, frame_id: null, avatar_path: null };
  const here = read();
  const merged: Profile = {
    ...here,
    displayName: row.display_name ?? here.displayName,
    about: row.about ?? here.about,
    frameId: row.frame_id ?? here.frameId,
  };
  write(merged);

  const missing = (!row.display_name && here.displayName) || (!row.about && here.about) || (!row.frame_id && here.frameId !== DEFAULT_FRAME.id);
  if (missing) {
    await sb.from("profiles").upsert({
      id: uid,
      display_name: merged.displayName || null,
      about: merged.about || null,
      frame_id: merged.frameId,
      updated_at: new Date().toISOString(),
    });
  }

  if (row.avatar_path && row.avatar_path !== here.photoPath) {
    // A photo set on another device (or before this browser was signed out).
    const { data: blob } = await sb.storage.from("avatars").download(row.avatar_path);
    if (blob) write({ ...read(), photo: await blobToDataUrl(await cropToSquareJpeg(blob, LOCAL_PX)), photoPath: row.avatar_path });
  } else if (!row.avatar_path && here.photo) {
    // A photo chosen as a guest: keep it in the account.
    const path = await uploadPhoto(sb, uid, dataUrlToBlob(here.photo));
    write({ ...read(), photoPath: path });
  }
}
