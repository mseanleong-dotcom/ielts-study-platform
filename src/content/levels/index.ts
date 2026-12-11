import { LISTENING_LEVELS } from "./listening";
import { READING_LEVELS } from "./reading";
import { SPEAKING_LEVELS } from "./speaking";
import type { Level, LessonLevels } from "./types";
import { WRITING_LEVELS } from "./writing";

export * from "./types";
export { READING_LEVELS, LISTENING_LEVELS, WRITING_LEVELS, SPEAKING_LEVELS };
export { WRITING_BAND_SAMPLES, SPEAKING_BAND_SAMPLES } from "./band-samples";

export const ALL_LEVELS: Record<string, LessonLevels> = { ...READING_LEVELS, ...LISTENING_LEVELS, ...WRITING_LEVELS, ...SPEAKING_LEVELS };

export const levelsFor = (slug: string): LessonLevels | undefined => ALL_LEVELS[slug];

/** Progress key for a level's practice set. */
export const levelKey = (slug: string, level: Level) => `${slug}:${level}`;

/** Audio id for a Listening level's recording. */
export const levelSegmentId = (slug: string, level: Level) => `lesson-${slug}-${level}`;
