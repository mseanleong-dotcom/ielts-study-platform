"use client";

import { useSyncExternalStore } from "react";
import { CHECK_ITEMS, type CheckItem } from "@/content/pre-check";
import { getPreUnit, type PreUnit } from "@/content/pre-ielts";

export type CheckLevel = "a2" | "b1" | "bridge";
export type CheckResult = { level: CheckLevel; right: Record<CheckItem["level"], number>; /** Units that teach what went wrong, in order. */ units: PreUnit[] };

/** Right answers needed, of five, to be ready for the level above. */
export const PASS = 4;

/** Suggests the first level that isn't secure yet. Answers are letters, by question. */
export function checkResult(answers: Record<number, string>): CheckResult {
  const right = { a2: 0, b1: 0 };
  const missed = new Set<string>();
  CHECK_ITEMS.forEach((it, i) => {
    if (answers[i] === it.answer) right[it.level] += 1;
    else missed.add(it.unit);
  });
  return {
    level: right.a2 < PASS ? "a2" : right.b1 < PASS ? "b1" : "bridge",
    right,
    units: [...missed].map((slug) => getPreUnit(slug)!).sort((a, b) => a.number - b.number),
  };
}

/** The last suggestion is kept on this device only. It isn't a score, so it stays out of the student's progress. */
const KEY = "pre-ielts:check:v1";
const listeners = new Set<() => void>();
let saved: CheckLevel | null | undefined;

function read(): CheckLevel | null {
  if (saved !== undefined) return saved;
  try {
    const v = localStorage.getItem(KEY);
    saved = v === "a2" || v === "b1" || v === "bridge" ? v : null;
  } catch {
    saved = null;
  }
  return saved;
}

export function saveCheckLevel(level: CheckLevel) {
  saved = level;
  try {
    localStorage.setItem(KEY, level);
  } catch {
    // Storage blocked: the suggestion still shows until the page is closed.
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export const useCheckLevel = () => useSyncExternalStore(subscribe, read, () => null);
