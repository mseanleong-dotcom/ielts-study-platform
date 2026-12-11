/** Band helpers shared by Writing and Speaking AI feedback. */

export type CriterionScore = {
  /** Whole band, 0 to 9, as examiners award per criterion. */
  band: number;
  summary: string;
  strengths: string[];
  improvements: string[];
};

/** Keep a model-given criterion band inside 0 to 9, in whole bands. */
export function clampCriterion(band: number): number {
  if (!Number.isFinite(band)) return 0;
  return Math.min(9, Math.max(0, Math.round(band)));
}

/**
 * IELTS overall rounding: an average ending in .25 rounds up to .5, one ending in .75
 * rounds up to the next whole band, anything else rounds down to the half band below.
 */
export function roundBand(mean: number): number {
  const whole = Math.floor(mean);
  const frac = mean - whole;
  if (frac >= 0.75 - 1e-9) return whole + 1;
  if (frac >= 0.25 - 1e-9) return whole + 0.5;
  return whole;
}

/** The band for one task (or one Speaking test) from its criterion bands. */
export function overallFromCriteria(bands: number[]): number {
  if (!bands.length) return 0;
  return roundBand(bands.reduce((a, b) => a + b, 0) / bands.length);
}
