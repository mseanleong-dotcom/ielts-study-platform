import { JAE_UNITS, jaeKey, type JaeExercise, type JaeUnit } from "@/content/jae";
import { JAE_PAPERS, paperExercises, type JaeMock } from "@/content/jae-paper";
import type { ProgressState } from "./progress";

export type JaeUnitProgress = { done: number; first: number; total: number };

function countSets(progress: ProgressState, base: string, exercises: JaeExercise[]): JaeUnitProgress {
  let done = 0;
  let first = 0;
  let total = 0;
  for (const ex of exercises) {
    const p = progress.levels?.[jaeKey(base, ex.id)];
    done += p ? Math.min(Object.keys(p.ok).length, ex.items.length) : 0;
    first += p ? Object.values(p.first).filter(Boolean).length : 0;
    total += ex.items.length;
  }
  return { done, first, total };
}

/** Questions answered correctly (and right first time) across a unit's checked exercises. */
export function jaeUnitProgress(progress: ProgressState, unit: JaeUnit): JaeUnitProgress {
  return countSets(progress, unit.slug, unit.exercises);
}

/** The same for a full practice paper. */
export function jaePaperProgress(progress: ProgressState, paper: JaeMock): JaeUnitProgress {
  return countSets(progress, paper.slug, paperExercises(paper));
}

export type JaeSummary = { units: { done: number; total: number }; questions: { done: number; total: number }; papers: { done: number; total: number } };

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
  const papers = JAE_PAPERS.filter((paper) => {
    const p = jaePaperProgress(progress, paper);
    return p.done >= p.total;
  }).length;
  return { units: { done: units, total: JAE_UNITS.length }, questions: { done: right, total }, papers: { done: papers, total: JAE_PAPERS.length } };
}
