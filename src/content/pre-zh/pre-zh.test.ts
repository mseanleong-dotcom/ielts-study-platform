import { expect, it } from "vitest";
import { getPreUnit } from "../pre-ielts";
import { PRE_ZH, SHARED_ZH, zhNeeded, type ZhNotes } from ".";

const shared: ZhNotes = SHARED_ZH;

it.each(Object.keys(PRE_ZH))("explains every instruction, rule and answer of %s in Chinese, and nothing else", (slug) => {
  const unit = getPreUnit(slug)!;
  const needed = zhNeeded(unit);
  // Speaking points are questions in most units, which stay in English. In role plays they say what to do.
  const allowed = [...needed, ...unit.speaking.points.filter((p) => !p.includes("?"))];
  expect(needed.filter((en) => !PRE_ZH[slug][en] && !shared[en])).toEqual([]);
  expect(Object.keys(PRE_ZH[slug]).filter((en) => !allowed.includes(en))).toEqual([]);
});

it("uses written Chinese in traditional characters", () => {
  for (const zh of [shared, ...Object.values(PRE_ZH)].flatMap((d) => Object.values(d))) {
    expect(zh).not.toMatch(/[嘅咗唔哋喺嚟冇啲嗰佢这为们对会没学来现错题说时问词听读写个动选]/);
  }
});
