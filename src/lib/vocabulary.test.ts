import { describe, expect, it } from "vitest";
import { focusReason, lexicalEvidence, vocabFocus } from "./vocabulary";

describe("vocabFocus", () => {
  it("starts from the target band with no marked work", () => {
    expect(vocabFocus(undefined, undefined)).toBe(6);
    expect(vocabFocus(undefined, 5)).toBe(5);
    expect(vocabFocus(undefined, 5.5)).toBe(5);
    expect(vocabFocus(undefined, 6)).toBe(6);
    expect(vocabFocus(undefined, 6.5)).toBe(6);
    expect(vocabFocus(undefined, 7)).toBe(7);
    expect(vocabFocus(undefined, 7.5)).toBe(7);
    expect(vocabFocus(undefined, 8)).toBe(8);
    expect(vocabFocus(undefined, 9)).toBe(8);
  });
  it("aims one band above the measured Lexical Resource band, from 5 to 9", () => {
    expect(vocabFocus(4, 7)).toBe(5);
    expect(vocabFocus(4.5, 7)).toBe(5);
    expect(vocabFocus(5, undefined)).toBe(6);
    expect(vocabFocus(5.5, undefined)).toBe(6);
    expect(vocabFocus(6, undefined)).toBe(7);
    expect(vocabFocus(6.5, 6)).toBe(7);
    expect(vocabFocus(7, undefined)).toBe(8);
    expect(vocabFocus(7.5, 9)).toBe(8);
    expect(vocabFocus(8, undefined)).toBe(9);
    expect(vocabFocus(9, 9)).toBe(9);
  });
});

describe("lexicalEvidence", () => {
  it("uses the lower of Writing and Speaking", () => {
    expect(lexicalEvidence(undefined, undefined)).toBeUndefined();
    expect(lexicalEvidence(6, undefined)?.band).toBe(6);
    expect(lexicalEvidence(undefined, 5.5)?.from).toContain("Speaking");
    expect(lexicalEvidence(7, 6)).toEqual({ band: 6, from: "your latest marked Speaking" });
    expect(lexicalEvidence(6, 6)?.from).toContain("Writing");
  });
  it("explains the focus", () => {
    expect(focusReason(undefined, undefined, 6)).toContain("baseline");
    expect(focusReason({ band: 6, from: "your latest marked Writing" }, 7, 7)).toContain("was 6");
  });
});
