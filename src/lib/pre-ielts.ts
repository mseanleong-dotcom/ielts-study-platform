import { PRE_SETS, PRE_UNITS, preKey, preSet, type PreSetId, type PreUnit } from "@/content/pre-ielts";
import { plainWord } from "@/content/sounds";
import type { ProgressState } from "./progress";

/** One screen of a unit. Every unit has the same steps. */
export type PreStep = { id: string; name: string; set?: PreSetId };

export const PRE_STEPS: PreStep[] = [
  { id: "words", name: "Words" },
  { id: "sounds", name: "Sounds", set: "sounds" },
  { id: "grammar", name: "Grammar", set: "grammar" },
  { id: "reading", name: "Reading", set: "reading" },
  { id: "listening", name: "Listening", set: "listening" },
  { id: "speaking", name: "Speaking" },
  { id: "writing", name: "Writing" },
  { id: "quiz", name: "Quiz", set: "quiz" },
];

/** The steps students can open directly from "Practise by skill". */
export const PRE_SKILLS = [
  { id: "listening", name: "Listening", blurb: "Short conversations and messages, with questions to answer." },
  { id: "reading", name: "Reading", blurb: "Messages, posters and short texts." },
  { id: "speaking", name: "Speaking", blurb: "Questions to answer out loud, with a recorded model." },
  { id: "writing", name: "Writing", blurb: "Short messages and emails, with a model and a checklist." },
  { id: "grammar", name: "Grammar", blurb: "One clear point at a time, with practice." },
  { id: "sounds", name: "Sounds", blurb: "Say a sound, then learn the ways to spell it." },
] as const;

/** What a unit covers for one skill, for the lists. */
export const skillTitle = (unit: PreUnit, skill: (typeof PRE_SKILLS)[number]["id"]) =>
  skill === "sounds" ? `/${unit.sounds.ipa}/ as in ${plainWord(unit.sounds.keyWord)}` : unit[skill].title;

/** The first step lives at the unit's own address. */
export const preStepHref = (unit: PreUnit, stepId: string) =>
  stepId === "words" ? `/pre-ielts/${unit.slug}` : `/pre-ielts/${unit.slug}/${stepId}`;

export const nextPreUnit = (unit: PreUnit): PreUnit | undefined => PRE_UNITS[PRE_UNITS.indexOf(unit) + 1];

export type PreProgress = { done: number; first: number; total: number };

/** Questions answered correctly, and right first time, in one checked set. */
export function preSetProgress(progress: ProgressState, unit: PreUnit, id: PreSetId): PreProgress {
  const p = progress.levels?.[preKey(unit.slug, id)];
  const total = preSet(unit, id).items.length;
  return {
    done: p ? Math.min(Object.keys(p.ok).length, total) : 0,
    first: p ? Object.values(p.first).filter(Boolean).length : 0,
    total,
  };
}

export function preUnitProgress(progress: ProgressState, unit: PreUnit): PreProgress {
  return PRE_SETS.map((id) => preSetProgress(progress, unit, id)).reduce((a, b) => ({
    done: a.done + b.done,
    first: a.first + b.first,
    total: a.total + b.total,
  }));
}

/** For the progress page: units with every question answered, and questions answered. */
export function preSummary(progress: ProgressState) {
  const all = PRE_UNITS.map((u) => preUnitProgress(progress, u));
  return {
    units: { done: all.filter((p) => p.done >= p.total).length, total: all.length },
    questions: { done: all.reduce((n, p) => n + p.done, 0), total: all.reduce((n, p) => n + p.total, 0) },
  };
}
