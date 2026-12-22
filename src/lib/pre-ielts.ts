import { PRE_SETS, PRE_UNITS, preKey, preSet, type PreSetId, type PreUnit } from "@/content/pre-ielts";
import type { ProgressState } from "./progress";

/** One screen of a unit. */
export type PreStep = { id: string; name: string; set?: PreSetId };

export function preSteps(unit: PreUnit): PreStep[] {
  return [
    { id: "words", name: "Words" },
    { id: "grammar", name: "Grammar", set: "grammar" },
    { id: "reading", name: "Reading", set: "reading" },
    { id: "listening", name: "Listening", set: "listening" },
    unit.produce.kind === "write" ? { id: "write", name: "Writing" } : { id: "speak", name: "Speaking" },
    { id: "quiz", name: "Quiz", set: "quiz" },
  ];
}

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
