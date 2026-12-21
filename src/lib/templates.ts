import type { TemplateBand } from "@/content/templates";
import { vocabFocus } from "./vocabulary";

/**
 * Which band of paragraph templates to focus on. Pure, so it can be tested. Same rule as the Vocabulary
 * and Grammar focus, but the evidence is the Coherence and Cohesion band of the latest marked Writing,
 * since templates are about organising an answer. With no marked Writing, the target band decides.
 */
export const templateFocus = (coherence: number | undefined, target: number | undefined): TemplateBand => vocabFocus(coherence, target);

export function templateFocusReason(coherence: number | undefined, target: number | undefined, focus: TemplateBand): string {
  if (coherence != null) {
    return `Your Coherence and Cohesion band in your latest marked Writing was ${coherence}, so Band ${focus} templates are your next step up.`;
  }
  if (target != null) {
    return `Based on your target of ${target.toFixed(1)}. Once you have AI-marked Writing, we use your Coherence and Cohesion band instead.`;
  }
  return "Band 6 is the baseline target. Once you have AI-marked Writing, we use your Coherence and Cohesion band instead.";
}
