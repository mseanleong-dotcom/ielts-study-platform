import type { VocabBand } from "@/content/vocabulary";

/**
 * Which band of vocabulary to focus on. Pure, so it can be tested.
 *
 * The evidence is the student's latest Lexical Resource band from AI-marked Writing and
 * Speaking (the lower of the two, since that is where words hold them back). The focus is
 * the next whole band up, from Band 5 (everyday words) to Band 9. With no marked work,
 * a target of 8 or more starts at Band 8, 7 or 7.5 at Band 7, 6 or 6.5 at Band 6, and 5 or 5.5 at Band 5.
 */
export function vocabFocus(lexical: number | undefined, target: number | undefined): VocabBand {
  if (lexical == null) return target == null ? 6 : target < 6 ? 5 : target < 7 ? 6 : target < 8 ? 7 : 8;
  if (lexical < 5) return 5;
  if (lexical < 6) return 6;
  if (lexical < 7) return 7;
  if (lexical < 8) return 8;
  return 9;
}

export type LexicalEvidence = { band: number; from: string };

/** The lower of the latest Writing and Speaking Lexical Resource bands, with where it came from. */
export function lexicalEvidence(writing: number | undefined, speaking: number | undefined): LexicalEvidence | undefined {
  if (writing == null && speaking == null) return undefined;
  if (speaking == null || (writing != null && writing <= speaking)) return { band: writing!, from: "your latest marked Writing" };
  return { band: speaking, from: "your latest marked Speaking" };
}

export function focusReason(evidence: LexicalEvidence | undefined, target: number | undefined, focus: VocabBand): string {
  if (evidence) {
    return `Your Lexical Resource band in ${evidence.from} was ${evidence.band}, so Band ${focus} words are your next step up.`;
  }
  if (target != null) {
    return `Based on your target of ${target.toFixed(1)}. Once you have AI-marked Writing or Speaking, we use your Lexical Resource band instead.`;
  }
  return "Band 6 is the baseline target. Once you have AI-marked Writing or Speaking, we use your Lexical Resource band instead.";
}
