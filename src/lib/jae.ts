import { JAE_UNITS, jaeKey, type JaeUnit } from "@/content/jae";
import type { ProgressState } from "./progress";

export type JaeUnitProgress = { done: number; first: number; total: number };

/** Questions answered correctly (and right first time) across a unit's checked exercises. */
export function jaeUnitProgress(progress: ProgressState, unit: JaeUnit): JaeUnitProgress {
  let done = 0;
  let first = 0;
  let total = 0;
  for (const ex of unit.exercises) {
    const p = progress.levels?.[jaeKey(unit.slug, ex.id)];
    done += p ? Math.min(Object.keys(p.ok).length, ex.items.length) : 0;
    first += p ? Object.values(p.first).filter(Boolean).length : 0;
    total += ex.items.length;
  }
  return { done, first, total };
}

export type JaeSummary = { units: { done: number; total: number }; questions: { done: number; total: number } };

/** JAE progress for the dashboard: units practised (every question answered) and questions right. No score or band. */
export function jaeSummary(progress: ProgressState): JaeSummary {
  let units = 0;
  let right = 0;
  let total = 0;
  for (const u of JAE_UNITS) {
    const p = jaeUnitProgress(progress, u);
    if (p.done >= p.total) units++;
    right += p.done;
    total += p.total;
  }
  return { units: { done: units, total: JAE_UNITS.length }, questions: { done: right, total } };
}
