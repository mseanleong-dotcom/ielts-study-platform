import type { GrammarBand } from "@/content/grammar";
import { vocabFocus } from "./vocabulary";

/**
 * Which band of grammar to focus on. Pure, so it can be tested. Same rule as the Vocabulary focus,
 * but the evidence is the Grammatical Range and Accuracy band: the next whole band up from the lower
 * of the latest marked Writing and Speaking, or from the target band when there is no marked work.
 */
export const grammarFocus = (grammar: number | undefined, target: number | undefined): GrammarBand => vocabFocus(grammar, target);

export type GrammarEvidence = { band: number; from: string };

/** The lower of the latest Writing and Speaking grammar bands, with where it came from. */
export function grammarEvidence(writing: number | undefined, speaking: number | undefined): GrammarEvidence | undefined {
  if (writing == null && speaking == null) return undefined;
  if (speaking == null || (writing != null && writing <= speaking)) return { band: writing!, from: "your latest marked Writing" };
  return { band: speaking, from: "your latest marked Speaking" };
}

export function grammarFocusReason(evidence: GrammarEvidence | undefined, target: number | undefined, focus: GrammarBand): string {
  if (evidence) {
    return `Your Grammatical Range and Accuracy band in ${evidence.from} was ${evidence.band}, so Band ${focus} structures are your next step up.`;
  }
  if (target != null) {
    return `Based on your target of ${target.toFixed(1)}. Once you have AI-marked Writing or Speaking, we use your grammar band instead.`;
  }
  return "Band 6 is the baseline target. Once you have AI-marked Writing or Speaking, we use your grammar band instead.";
}
