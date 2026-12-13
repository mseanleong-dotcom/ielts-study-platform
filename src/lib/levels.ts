import { LEVELS, LEVEL_INFO, type Level } from "@/content/levels/types";
import type { AttemptRecord, Goal, PlacementRecord, SpeakingAttempt } from "./progress";

/**
 * Which level of a lesson to recommend. Pure functions, so they can be tested and used
 * on any page. All three levels always stay open; this only decides where to start.
 *
 * 1. Starting level: from the student's latest measured band in that skill (a test,
 *    the placement test, or AI-marked Writing or Speaking), stretched up one level when
 *    their target is 7 or more and they are within half a band of the next level.
 *    With no measured band, a target of 7 or more starts at Core, otherwise Foundation.
 * 2. Moving up: once a level's practice set is finished with at least 75% right first
 *    time, the next level is recommended.
 */

const PLACEMENT_SPEAKING_ID = "placement-speaking";

export type SkillName = "reading" | "listening" | "writing" | "speaking";

export type DrillProgress = { ok: Record<number, string>; first: Record<number, boolean> } | undefined;

export const MASTERY = 0.75;

export function bandLevel(band: number): Level {
  if (band < 6) return "foundation";
  if (band < 7) return "core";
  return "advanced";
}

export function startingLevel(measured: number | undefined, target: number | undefined): Level {
  if (measured == null) return target != null && target >= 7 ? "core" : "foundation";
  const level = bandLevel(measured);
  if (target != null && target >= 7 && level !== "advanced") {
    const nextAt = level === "foundation" ? 6 : 7;
    if (measured >= nextAt - 0.5) return LEVELS[LEVELS.indexOf(level) + 1];
  }
  return level;
}

/** Finished, with at least 75% right first time. */
export function isMastered(p: DrillProgress, length: number): boolean {
  if (!p || length === 0) return false;
  const done = Object.keys(p.ok).length;
  const first = Object.values(p.first).filter(Boolean).length;
  return done >= length && first / length >= MASTERY;
}

/** The start level, moved up past every level the student has mastered from there. */
export function recommendedLevel(start: Level, mastered: Partial<Record<Level, boolean>>): Level {
  let i = LEVELS.indexOf(start);
  while (i < LEVELS.length - 1 && mastered[LEVELS[i]]) i++;
  return LEVELS[i];
}

export type BandSource = { band: number; from: string };

/** The student's latest measured band in a skill, newest evidence first. */
export function measuredBand(
  skill: SkillName,
  s: { attempts: AttemptRecord[]; placement?: PlacementRecord; speaking?: SpeakingAttempt[] },
  writingBands: number[] = [],
): BandSource | undefined {
  if (skill === "reading" || skill === "listening") {
    const latest = s.attempts.find((a) => (a.skill ?? "reading") === skill);
    if (latest) return { band: latest.band, from: `your latest ${skill === "reading" ? "Reading" : "Listening"} test` };
    const p = skill === "reading" ? s.placement : s.placement?.listening;
    if (p) return { band: p.band, from: "your placement test" };
    return undefined;
  }
  if (skill === "writing") {
    if (writingBands.length) return { band: writingBands[0], from: "your latest marked Writing task" };
    return s.placement?.writing ? { band: s.placement.writing.band, from: "your placement test" } : undefined;
  }
  const marked = (s.speaking ?? []).find((a) => a.feedback);
  if (marked?.feedback) {
    return { band: marked.feedback.overall, from: marked.id === PLACEMENT_SPEAKING_ID ? "your placement test" : "your latest marked Speaking practice" };
  }
  return s.placement?.speaking ? { band: s.placement.speaking.band, from: "your placement test" } : undefined;
}

export type LevelAdvice = { level: Level; reason: string; start: Level };

/** The level to recommend for one lesson, and a one-line reason the student can read. */
export function adviseLevel(measured: BandSource | undefined, goal: Goal | undefined, mastered: Partial<Record<Level, boolean>>): LevelAdvice {
  const target = goal?.targetBand;
  const start = startingLevel(measured?.band, target);
  const level = recommendedLevel(start, mastered);
  let reason: string;
  if (level !== start) {
    const below = LEVELS[LEVELS.indexOf(level) - 1];
    reason = `You cleared ${LEVEL_INFO[below].name} practice, so we moved you up.`;
  } else if (measured) {
    reason = `Based on band ${measured.band.toFixed(1)} in ${measured.from}${target ? ` and your target of ${target.toFixed(1)}` : ""}.`;
  } else if (target) {
    reason = `Based on your target of band ${target.toFixed(1)}. Take a test to fine-tune this.`;
  } else {
    reason = "A good place to start. Take the placement test or set a target band to tailor this.";
  }
  if (level === "advanced" && mastered.advanced) reason = "You have cleared every level of this lesson. Keep Advanced practice going before your exam.";
  return { level, reason, start };
}
