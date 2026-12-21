import { describe, expect, it } from "vitest";
import { templateFocus, templateFocusReason } from "./templates";

describe("template focus", () => {
  it("goes one band above the latest Coherence and Cohesion band", () => {
    expect(templateFocus(4.5, undefined)).toBe(5);
    expect(templateFocus(5.5, 7)).toBe(6);
    expect(templateFocus(6, undefined)).toBe(7);
    expect(templateFocus(7.5, undefined)).toBe(8);
    expect(templateFocus(8, undefined)).toBe(9);
  });
  it("uses the target when there is no marked Writing", () => {
    expect(templateFocus(undefined, undefined)).toBe(6);
    expect(templateFocus(undefined, 5.5)).toBe(5);
    expect(templateFocus(undefined, 7)).toBe(7);
    expect(templateFocus(undefined, 8.5)).toBe(8);
  });
  it("explains where the focus comes from", () => {
    expect(templateFocusReason(6, 7, 7)).toMatch(/Coherence and Cohesion band .* was 6/);
    expect(templateFocusReason(undefined, 7, 7)).toMatch(/target of 7.0/);
    expect(templateFocusReason(undefined, undefined, 6)).toMatch(/baseline/);
  });
});
