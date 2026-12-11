"use client";

import { levelKey, levelsFor, LEVELS, isSet, type Level } from "@/content/levels";
import { adviseLevel, isMastered, measuredBand, type LevelAdvice, type SkillName } from "./levels";
import { useProgress, type LessonProgress } from "./progress";
import { useWriting } from "./writing-progress";

/**
 * The recommended level for one lesson, from the student's saved progress.
 * `foundation` is the lesson's own drill progress and length, where Foundation uses it.
 */
export function useLessonLevel(slug: string, skill: SkillName, foundation?: { progress?: LessonProgress; length: number }): LevelAdvice & {
  mastered: Partial<Record<Level, boolean>>;
} {
  const progress = useProgress();
  const writing = useWriting();
  const levels = levelsFor(slug);
  const mastered: Partial<Record<Level, boolean>> = {};
  if (levels) {
    for (const l of LEVELS) {
      const set = levels[l];
      if (isSet(set)) mastered[l] = isMastered(progress.levels?.[levelKey(slug, l)], set.items.length);
      else if (foundation) mastered[l] = isMastered(foundation.progress, foundation.length);
    }
  }
  const measured = measuredBand(skill, progress, writing.attempts.map((a) => a.band));
  return { ...adviseLevel(measured, progress.goal, mastered), mastered };
}
