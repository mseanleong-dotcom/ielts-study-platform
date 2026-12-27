"use client";

import { levelKey, levelsFor, LEVELS, isSet } from "@/content/levels";
import { adviseLevel, isMastered, isTooHard, measuredBand, type LevelAdvice, type LevelFlags, type SkillName } from "./levels";
import { useProgress, type LessonProgress } from "./progress";
import { useWriting } from "./writing-progress";

/**
 * The recommended level for one lesson, from the student's saved progress.
 * `foundation` is the lesson's own drill progress and length, where Foundation uses it.
 */
export function useLessonLevel(slug: string, skill: SkillName, foundation?: { progress?: LessonProgress; length: number }): LevelAdvice & {
  mastered: LevelFlags;
} {
  const progress = useProgress();
  const writing = useWriting();
  const levels = levelsFor(slug);
  const mastered: LevelFlags = {};
  const tooHard: LevelFlags = {};
  if (levels) {
    for (const l of LEVELS) {
      const set = levels[l];
      const saved = isSet(set) ? { progress: progress.levels?.[levelKey(slug, l)], length: set.items.length } : foundation;
      if (!saved) continue;
      mastered[l] = isMastered(saved.progress, saved.length);
      tooHard[l] = isTooHard(saved.progress, saved.length);
    }
  }
  const measured = measuredBand(skill, progress, writing.attempts.map((a) => a.band));
  return { ...adviseLevel(measured, progress.goal, mastered, tooHard), mastered };
}
