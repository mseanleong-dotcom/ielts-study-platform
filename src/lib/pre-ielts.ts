import { PRE_SETS, PRE_UNITS, preKey, preSet, type PreSetId, type PreUnit } from "@/content/pre-ielts";
import { plainWord } from "@/content/sounds";
import type { ProgressState } from "./progress";

/** One screen of a unit. Every unit has the same steps. */
export type PreStep = { id: string; name: string; set?: PreSetId };

export const PRE_STEPS: PreStep[] = [
  { id: "words", name: "Words" },
  { id: "sounds", name: "Sounds", set: "sounds" },
  { id: "grammar", name: "Grammar", set: "grammar" },
  { id: "reading", name: "Reading", set: "reading" },
  { id: "listening", name: "Listening", set: "listening" },
  { id: "speaking", name: "Speaking" },
  { id: "writing", name: "Writing" },
  { id: "quiz", name: "Quiz", set: "quiz" },
];

/** The steps students can open directly from "Practise by skill". */
export const PRE_SKILLS = [
  { id: "listening", name: "Listening", blurb: "Short conversations and messages, with questions to answer." },
  { id: "reading", name: "Reading", blurb: "Messages, posters and short texts." },
  { id: "speaking", name: "Speaking", blurb: "Questions to answer out loud, with a recorded model." },
  { id: "writing", name: "Writing", blurb: "Short messages and emails, with a model and a checklist." },
  { id: "grammar", name: "Grammar", blurb: "One clear point at a time, by unit or by topic." },
  { id: "sounds", name: "Sounds", blurb: "Learn the sounds of English and their spellings, then how to speak clearly." },
] as const;

/** The page that lists one skill across the units. Grammar has its own page, by unit or by topic. */
export const preSkillHref = (skill: (typeof PRE_SKILLS)[number]["id"]) => (skill === "grammar" ? "/pre-ielts/grammar" : `/pre-ielts/practise/${skill}`);

/** The levels students choose from. All of them are open, and each has its own progress. */
export const PRE_LEVELS: { id: string; stage: PreUnit["stage"]; name: string; title: string; choose: string; about: string }[] = [
  { id: "a2", stage: 1, name: "A2", title: "Everyday English", choose: "You can say simple things about yourself, but you often look for words.", about: "Everyday topics, short texts and clear pronunciation, one sound at a time." },
  { id: "b1", stage: 2, name: "B1", title: "Longer texts, bigger ideas", choose: "You can talk about your day and the past, and you want to say more.", about: "Longer articles and interviews, emails and stories of about 100 words, and speaking clearly in longer sentences." },
  { id: "bridge", stage: 3, name: "Bridge", title: "Bridge to IELTS", choose: "B1 feels comfortable, and IELTS is your next step.", about: "Paragraphs, opinions, charts, long passages, talks and speaking for a minute: the skills that the first IELTS lessons expect." },
];

export const getPreLevel = (id: string) => PRE_LEVELS.find((l) => l.id === id);
export const levelOf = (unit: PreUnit) => PRE_LEVELS.find((l) => l.stage === unit.stage)!;
export const levelUnits = (stage: number) => PRE_UNITS.filter((u) => u.stage === stage);
export const preLevelHref = (id: string) => `/pre-ielts/level/${id}`;

/** Vocabulary practice: a level, or one part of it (a unit's words, "spelling" or "academic-words"). */
export const preVocabHref = (level: string, part?: string) => `/pre-ielts/vocabulary/${level}${part ? `/${part}` : ""}`;

/** What a unit covers for one skill, for the lists. */
export const skillTitle = (unit: PreUnit, skill: (typeof PRE_SKILLS)[number]["id"]) =>
  skill === "sounds" ? unit.sounds.title ?? `/${unit.sounds.ipa}/ as in ${plainWord(unit.sounds.keyWord)}` : unit[skill].title;

/** The first step lives at the unit's own address. */
export const preStepHref = (unit: PreUnit, stepId: string) =>
  stepId === "words" ? `/pre-ielts/${unit.slug}` : `/pre-ielts/${unit.slug}/${stepId}`;

/** Found by number: a unit that came from the server is a copy, so it can't be looked up in the list. */
export const nextPreUnit = (unit: PreUnit): PreUnit | undefined => PRE_UNITS.find((u) => u.number === unit.number + 1);

export type PreProgress = { done: number; first: number; total: number };

/** Questions answered correctly, and right first time, in one checked set. */
export function preSetProgress(progress: ProgressState, unit: PreUnit, id: PreSetId): PreProgress {
  const p = progress.levels?.[preKey(unit.slug, id)];
  const total = preSet(unit, id).items.length;
  return {
    done: p ? Math.min(Object.keys(p.ok).length, total) : 0,
    first: p ? Object.values(p.first).filter(Boolean).length : 0,
    total,
  };
}

export function preUnitProgress(progress: ProgressState, unit: PreUnit): PreProgress {
  return PRE_SETS.map((id) => preSetProgress(progress, unit, id)).reduce((a, b) => ({
    done: a.done + b.done,
    first: a.first + b.first,
    total: a.total + b.total,
  }));
}

/** Units with every question answered, and questions answered: for the whole path, or for one level. */
export function preSummary(progress: ProgressState, units: PreUnit[] = PRE_UNITS) {
  const all = units.map((u) => preUnitProgress(progress, u));
  return {
    units: { done: all.filter((p) => p.done >= p.total).length, total: all.length },
    questions: { done: all.reduce((n, p) => n + p.done, 0), total: all.reduce((n, p) => n + p.total, 0) },
  };
}

/** The highest level that the student has begun, for students who skip the placement test. */
export const begunLevel = (progress: ProgressState) =>
  PRE_LEVELS.findLast((l) => levelUnits(l.stage).some((u) => preUnitProgress(progress, u).done > 0));

export type LevelAdvice = { move: "up" | "back"; label: string; href: string };

/**
 * After the quiz of a level's first unit: go up a level if every answer was right first time,
 * or back one if most weren't. Nothing until every question has been tried.
 */
export function levelAdvice(progress: ProgressState, unit: PreUnit): LevelAdvice | undefined {
  if (levelUnits(unit.stage)[0].number !== unit.number) return;
  const tried = Object.values(progress.levels?.[preKey(unit.slug, "quiz")]?.first ?? {});
  const total = unit.quiz.items.length;
  const right = tried.filter(Boolean).length;
  if (tried.length < total) return;
  const move = right === total ? "up" : right < total / 2 ? "back" : undefined;
  const level = move && PRE_LEVELS.find((l) => l.stage === unit.stage + (move === "up" ? 1 : -1));
  if (move === "up" && !level) return { move, label: "Take the IELTS placement test", href: "/start" };
  if (!move || !level) return;
  const to = levelUnits(level.stage)[0];
  return { move, label: `Go to Unit ${to.number} (${level.name}): ${to.name}`, href: preStepHref(to, "words") };
}
