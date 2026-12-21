import type { JaeExercise, JaeOpenQuestion, JaeSection, JaeUnit } from "@/content/jae";
import { JAE_UNITS } from "@/content/jae";
import type { JaeMock, JaeMockPart } from "@/content/jae-paper";

/** One screen of a JAE unit: Learn, a model, a practice step, or the essay task. */
export type JaeStep = {
  id: string;
  name: string;
  kind: "learn" | "model" | "practice" | "write";
  exercises: JaeExercise[];
  open: JaeOpenQuestion[];
};

/** The unit's steps in order. Exercises sharing a step are shown together; open questions join their passage's step. */
export function unitSteps(unit: JaeUnit): JaeStep[] {
  const steps: JaeStep[] = [{ id: "learn", name: "Learn", kind: "learn", exercises: [], open: [] }];
  if (unit.model) steps.push({ id: "model", name: "Model essay", kind: "model", exercises: [], open: [] });
  const practice: JaeStep[] = [];
  for (const ex of unit.exercises) {
    const id = ex.step ?? ex.id;
    let step = practice.find((s) => s.id === id);
    if (!step) {
      step = { id, name: ex.stepName ?? "", kind: "practice", exercises: [], open: [] };
      practice.push(step);
    }
    step.exercises.push(ex);
  }
  practice.forEach((s, i) => {
    if (!s.name) s.name = practice.length === 1 ? "Practice" : `Practice ${i + 1}`;
  });
  for (const q of unit.open ?? []) {
    const step = practice.find((s) => s.id === q.step) ?? practice.at(-1);
    step?.open.push(q);
  }
  steps.push(...practice);
  if (unit.checklist) steps.push({ id: "write", name: "Write your essay", kind: "write", exercises: [], open: [] });
  return steps;
}

export const stepHref = (unit: JaeUnit, step: JaeStep) => (step.kind === "learn" ? `/jae/${unit.slug}` : `/jae/${unit.slug}/${step.id}`);

export const SECTION_SLUGS: Record<JaeSection, string> = { language: "language", reading: "reading", writing: "writing" };

export const sectionUnits = (section: JaeSection) => JAE_UNITS.filter((u) => u.section === section);

/** The unit that comes after this one in the path, if any. */
export const nextUnit = (unit: JaeUnit) => JAE_UNITS[JAE_UNITS.indexOf(unit) + 1];

/** The practice paper's screens: one per section, then a review. */
export type JaePaperStep = { id: string; name: string; section?: JaeSection; parts: JaeMockPart[] };

export function paperSteps(paper: JaeMock): JaePaperStep[] {
  return [
    ...paper.sections.map((s, i) => ({ id: `section-${i + 1}`, name: `Section ${i + 1}`, section: s.section, parts: s.parts })),
    { id: "section-3", name: "Section 3", section: "writing" as const, parts: [] },
    { id: "review", name: "Review", parts: [] },
  ];
}
