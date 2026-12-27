"use client";

import { useSyncExternalStore } from "react";
import { CHECK_ITEMS, type CheckLevel, type CheckSkill } from "@/content/pre-check";
import { getPreUnit, type PreUnit } from "@/content/pre-ielts";
import { getPreLevel, levelUnits } from "./pre-ielts";

export type StartLevel = CheckLevel | "bridge";
export type CheckResult = {
  level: StartLevel;
  /** The first unit of the level: the one place to begin. */
  start: PreUnit;
  right: Record<CheckLevel, number>;
  /** How the student did by skill, at the level that decided the result. */
  good: CheckSkill[];
  weak: CheckSkill[];
  /** Units that teach what went wrong, up to the suggested level and without the first unit. */
  later: PreUnit[];
};

/** Right answers needed, of ten, to be sure of a level. With fewer, the student starts at that level. */
export const PASS = 8;
export const SKILL_NAMES: Record<CheckSkill, string> = { grammar: "grammar", words: "words", reading: "reading", listening: "listening" };

/** Question numbers (from 0) at one level. */
export const checkPart = (level: CheckLevel) => CHECK_ITEMS.flatMap((it, i) => (it.level === level ? [i] : []));
export const rightAt = (level: CheckLevel, answers: Record<number, string>) => checkPart(level).filter((i) => answers[i] === CHECK_ITEMS[i].answer).length;

/** Any doubt about a level means starting there. Answers are letters, by question. */
export function checkResult(answers: Record<number, string>): CheckResult {
  const right = { a2: rightAt("a2", answers), b1: rightAt("b1", answers) };
  const level: StartLevel = right.a2 < PASS ? "a2" : right.b1 < PASS ? "b1" : "bridge";
  const { stage } = getPreLevel(level)!;
  const start = levelUnits(stage)[0];
  const deciding = checkPart(level === "a2" ? "a2" : "b1");
  const share = (skill: CheckSkill) => {
    const of = deciding.filter((i) => CHECK_ITEMS[i].skill === skill);
    return of.filter((i) => answers[i] === CHECK_ITEMS[i].answer).length / of.length;
  };
  const skills = Object.keys(SKILL_NAMES) as CheckSkill[];
  const missed = new Set(CHECK_ITEMS.flatMap((it, i) => (answers[i] === it.answer ? [] : [it.unit])));
  return {
    level,
    start,
    right,
    good: skills.filter((s) => share(s) >= 0.75),
    weak: skills.filter((s) => share(s) < 0.75),
    later: [...missed].map((slug) => getPreUnit(slug)!).filter((u) => u.stage <= stage && u.slug !== start.slug).sort((a, b) => a.number - b.number),
  };
}

/** The last suggestion is kept on this device only. It isn't a score, so it stays out of the student's progress. */
const KEY = "pre-ielts:check:v2";
const listeners = new Set<() => void>();
let saved: StartLevel | null | undefined;

function read(): StartLevel | null {
  if (saved !== undefined) return saved;
  try {
    const v = localStorage.getItem(KEY);
    saved = v === "a2" || v === "b1" || v === "bridge" ? v : null;
  } catch {
    saved = null;
  }
  return saved;
}

export function saveCheckLevel(level: StartLevel) {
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
