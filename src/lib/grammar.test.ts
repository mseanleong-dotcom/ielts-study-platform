import { describe, expect, it } from "vitest";
import { grammarEvidence, grammarFocus, grammarFocusReason } from "./grammar";

describe("grammar focus", () => {
  it("is the next band up from the marked grammar band", () => {
    expect(grammarFocus(4.5, undefined)).toBe(5);
    expect(grammarFocus(5.5, 8)).toBe(6);
    expect(grammarFocus(6, undefined)).toBe(7);
    expect(grammarFocus(7.5, undefined)).toBe(8);
    expect(grammarFocus(8, undefined)).toBe(9);
  });
  it("uses the target when nothing is marked", () => {
    expect(grammarFocus(undefined, undefined)).toBe(6);
    expect(grammarFocus(undefined, 5.5)).toBe(5);
    expect(grammarFocus(undefined, 7)).toBe(7);
    expect(grammarFocus(undefined, 8.5)).toBe(8);
  });
  it("takes the lower of Writing and Speaking", () => {
    expect(grammarEvidence(6, 7)).toEqual({ band: 6, from: "your latest marked Writing" });
    expect(grammarEvidence(7, 5.5)).toEqual({ band: 5.5, from: "your latest marked Speaking" });
    expect(grammarEvidence(undefined, undefined)).toBeUndefined();
    expect(grammarFocusReason(grammarEvidence(6, undefined), undefined, 7)).toContain("Grammatical Range and Accuracy band");
  });
});
