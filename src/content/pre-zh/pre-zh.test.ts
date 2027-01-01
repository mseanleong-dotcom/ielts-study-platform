import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { PRE_LEVELS, PRE_SKILLS } from "@/lib/pre-ielts";
import { CHECK_ITEMS } from "../pre-check";
import { PRE_GRAMMAR } from "../pre-grammar";
import { getPreUnit, PRE_UNITS } from "../pre-ielts";
import { PRE_ACADEMIC, PRE_SPELLING } from "../pre-words";
import { PRE_ZH, SHARED_ZH, zhNeeded, type ZhNotes } from ".";
import { PAGE_ZH } from "./pages";

const shared: ZhNotes = SHARED_ZH;

it("has Chinese for every unit", () => {
  expect(Object.keys(PRE_ZH).sort()).toEqual(PRE_UNITS.map((u) => u.slug).sort());
});

it.each(Object.keys(PRE_ZH))("explains every heading, instruction, rule and answer of %s in Chinese, and nothing else", (slug) => {
  const unit = getPreUnit(slug)!;
  const needed = zhNeeded(unit);
  // Speaking points are questions in most units, which stay in English. In role plays they say what to do.
  const allowed = [...needed, ...unit.speaking.points.filter((p) => !p.includes("?"))];
  expect(needed.filter((en) => !PRE_ZH[slug][en] && !shared[en])).toEqual([]);
  expect(Object.keys(PRE_ZH[slug]).filter((en) => !allowed.includes(en))).toEqual([]);
});

it("has Chinese for the lists on the other pages, and nothing else", () => {
  const needed = [
    ...PRE_LEVELS.flatMap((l) => [l.title, l.about, l.choose]),
    ...PRE_SKILLS.flatMap((s) => [s.name, s.blurb]),
    ...PRE_GRAMMAR.flatMap((t) => [t.title, t.blurb]),
    ...[...Object.values(PRE_SPELLING).flat(), ...PRE_ACADEMIC].flatMap((s) => [s.name, s.blurb]),
    ...CHECK_ITEMS.map((c) => c.why),
  ];
  expect(Object.keys(PAGE_ZH).sort()).toEqual([...new Set(needed)].sort());
});

it("uses written Chinese in traditional characters", () => {
  const wrong = /[嘅咗唔哋喺嚟冇啲嗰佢这为们对会没学来现错题说时问词听读写个动选]/;
  for (const zh of [shared, PAGE_ZH, ...Object.values(PRE_ZH)].flatMap((d) => Object.values(d))) expect(zh).not.toMatch(wrong);
  const pages = readdirSync("src/app/pre-ielts", { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx")).map((f) => `src/app/pre-ielts/${f}`);
  for (const f of [...pages, ...["PreIelts", "PreCheck", "PreWords", "WordSets"].map((c) => `src/components/${c}.tsx`)]) expect(readFileSync(f, "utf8")).not.toMatch(wrong);
});
