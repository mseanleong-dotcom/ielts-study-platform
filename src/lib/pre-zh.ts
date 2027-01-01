"use client";

import { useSyncExternalStore } from "react";

/** Chinese help on or off, for the whole of Pre-IELTS. Kept on this device; on until the student turns it off. */
const KEY = "pre-ielts:zh";
const listeners = new Set<() => void>();
let saved: boolean | undefined;

function read(): boolean {
  if (saved !== undefined) return saved;
  try {
    saved = localStorage.getItem(KEY) !== "off";
  } catch {
    saved = true;
  }
  return saved;
}

export function saveChinese(on: boolean) {
  saved = on;
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage blocked: the choice still holds until the page is closed.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export const useChinese = () => useSyncExternalStore(subscribe, read, () => true);
