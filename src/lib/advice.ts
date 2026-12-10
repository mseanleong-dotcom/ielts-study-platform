import type { Question, QuestionGroup, QuestionType } from "@/content/types";
import { isCorrect, normalize, wordCount } from "./scoring";

/** A recognisable way of losing marks, found from the student's answers. */
export type PatternId =
  | "blank"
  | "false_vs_not_given"
  | "not_given_as_true"
  | "true_false_swapped"
  | "no_vs_not_given"
  | "not_given_as_yes"
  | "yes_no_swapped"
  | "wrong_paragraph"
  | "mc_distractor"
  | "heading_distractor"
  | "heading_other_paragraph"
  | "over_word_limit"
  | "spelling"
  | "wrong_words"
  | "listen_distractor"
  | "listen_matching"
  | "map_position"
  | "listen_spelling"
  | "missed_detail";

export type Pattern = { id: PatternId; count: number; questions: number[] };

export type TypeAdvice = {
  type: QuestionType;
  correct: number;
  total: number;
  /** Most frequent first. */
  patterns: Pattern[];
  /** Two or three tips matched to the patterns found. */
  tips: string[];
};

export const PATTERN_TEXT: Record<PatternId, string> = {
  blank: "Left unanswered",
  false_vs_not_given: "Mixed up FALSE and NOT GIVEN",
  not_given_as_true: "Answered TRUE when the passage does not say",
  true_false_swapped: "Chose the opposite of what the passage says",
  no_vs_not_given: "Mixed up NO and NOT GIVEN",
  not_given_as_yes: "Answered YES when the writer gives no view",
  yes_no_swapped: "Chose the opposite of the writer's view",
  wrong_paragraph: "Chose a paragraph that mentions the topic but not the detail",
  mc_distractor: "Chose an option that does not answer the question",
  heading_distractor: "Chose a heading that fits no paragraph",
  heading_other_paragraph: "Chose a heading that belongs to another paragraph",
  over_word_limit: "Went over the word limit",
  spelling: "Right word, wrong spelling",
  wrong_words: "Copied the wrong part of the passage",
  listen_distractor: "Chose an option the speaker mentioned but then ruled out",
  listen_matching: "Matched a comment to the wrong item",
  map_position: "Lost track of the route or position on the plan",
  listen_spelling: "Heard the right word but misspelt it",
  missed_detail: "Wrote a different detail from the one asked for",
};

const TIPS: Record<PatternId, string[]> = {
  blank: [
    "Never leave a gap: a guess can score, a blank cannot. Fill every answer in the last minute.",
    "Spend about 1 minute per question. If you are stuck after that, flag it and move on.",
  ],
  false_vs_not_given: [
    "Ask: does the passage say the opposite? Then it is FALSE. Does it say nothing either way? Then it is NOT GIVEN.",
    "Underline the exact sentence you are using. If you cannot point to one that contradicts the statement, it is not FALSE.",
  ],
  not_given_as_true: [
    "Matching words are not agreement. Check every part of the statement, including small words like most, only and always.",
    "Ignore what you know about the topic. Only the passage counts.",
  ],
  true_false_swapped: [
    "Read the statement twice and find its key claim before you look back at the passage.",
    "Watch for negatives and opposites: rarely and often, increase and decrease.",
  ],
  no_vs_not_given: [
    "Ask: does the writer disagree? Then it is NO. Does the writer give no opinion on it? Then it is NOT GIVEN.",
    "Point to the sentence where the writer gives their own view. If there is none, the answer is NOT GIVEN.",
  ],
  not_given_as_yes: [
    "A view the writer reports (\u201csome argue\u201d, \u201ccritics say\u201d) is not the writer's own view.",
    "Look for the writer's own voice: I think, in my view, clearly, it is wrong to.",
  ],
  yes_no_swapped: [
    "Check whether the writer agrees with a view or argues against it. Words like however and yet often turn the argument.",
    "Read one sentence beyond the one you found. The writer's real position often comes next.",
  ],
  wrong_paragraph: [
    "Decide what kind of information you need (a reason, an example, a comparison) and look for that, not for the topic.",
    "Remember that statements are not in paragraph order, and a paragraph can be used more than once.",
  ],
  mc_distractor: [
    "Answer the question in your own words before you read the options.",
    "Wrong options are often true facts from the passage that answer a different question. Check each one against the exact question.",
  ],
  heading_distractor: [
    "Distractor headings often repeat a word from the paragraph. Match the main idea, not a word.",
    "Before looking at the list, say the paragraph's main idea in four or five words.",
  ],
  heading_other_paragraph: [
    "Read the first and last sentences of each paragraph and note its idea in the margin before matching.",
    "Do the paragraphs you are sure of first, then cross those headings off.",
  ],
  over_word_limit: [
    "Count your words before moving on. With a two-word limit, three correct words still score zero.",
    "Leave out words the sentence already contains, such as a, the or the noun before the gap.",
  ],
  spelling: [
    "Copy letters exactly from the passage. A misspelt answer is marked wrong.",
    "Keep a list of words you misspell and review it before each test.",
  ],
  wrong_words: [
    "Predict the kind of word that fits the gap (a noun, a number, an adjective) before you scan.",
    "The sentence is a paraphrase. Find the synonym in the passage, then copy the words next to it.",
  ],
  listen_distractor: [
    "Expect every option to be mentioned. Wait for the one the speaker keeps, after but, actually or in the end.",
    "Underline the key words in the question, not only the options, so you know exactly what is being asked.",
  ],
  listen_matching: [
    "Paraphrase each option in the reading time: you will hear synonyms, not the same words.",
    "Use the item names as signposts, and wait until the speaker finishes one item before choosing.",
  ],
  map_position: [
    "In the reading time, find the starting point and imagine yourself standing there, facing the way the speaker faces.",
    "Follow the route with your finger, and learn position words: opposite, beyond, at the far end, in the corner.",
  ],
  listen_spelling: [
    "Names are spelt aloud letter by letter. Practise writing letters as you hear them, including double letters.",
    "In the checking time, read each answer slowly for spelling and plurals.",
  ],
  missed_detail: [
    "Speakers often correct themselves. Write the final answer, not the first one you hear.",
    "Predict the type of answer (a number, a day, a name) in the reading time, so you know what to listen for.",
  ],
};


/** Levenshtein distance, for spotting spelling slips. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Which pattern explains one wrong answer. */
export function classify(q: Question, response: string | undefined, group?: QuestionGroup): PatternId {
  const r = normalize(response);
  if (!r) return "blank";
  if (q.type === "tfng") {
    const right = normalize(q.answers[0]);
    const pair = new Set([right, r]);
    if (pair.has("false") && pair.has("not given")) return "false_vs_not_given";
    if (right === "not given" && r === "true") return "not_given_as_true";
    if (right === "true" && r === "not given") return "false_vs_not_given";
    return "true_false_swapped";
  }
  if (q.type === "ynng") {
    const right = normalize(q.answers[0]);
    const pair = new Set([right, r]);
    if (pair.has("no") && pair.has("not given")) return "no_vs_not_given";
    if (right === "not given" && r === "yes") return "not_given_as_yes";
    if (right === "yes" && r === "not given") return "no_vs_not_given";
    return "yes_no_swapped";
  }
  if (q.type === "l_multiple_choice") return "listen_distractor";
  if (q.type === "l_matching") return "listen_matching";
  if (q.type === "l_map_labelling") return "map_position";
  if (q.type === "matching_information") return "wrong_paragraph";
  if (q.type === "multiple_choice") return "mc_distractor";
  if (q.type === "matching_headings") {
    const usedElsewhere = group?.questions.some((o) => o.number !== q.number && o.answers.map(normalize).includes(r));
    return usedElsewhere ? "heading_other_paragraph" : "heading_distractor";
  }
  if (q.wordLimit && wordCount(r) > q.wordLimit) return "over_word_limit";
  if (q.answers.some((a) => {
    const n = normalize(a);
    return n !== r && distance(n, r) <= Math.max(1, Math.floor(n.length / 6));
  })) return q.type.startsWith("l_") ? "listen_spelling" : "spelling";
  return q.type.startsWith("l_") ? "missed_detail" : "wrong_words";
}

export function diagnose(groups: QuestionGroup[], answers: Record<number, string>): TypeAdvice[] {
  const byType = new Map<QuestionType, TypeAdvice>();
  for (const g of groups) {
    for (const q of g.questions) {
      const a = byType.get(q.type) ?? { type: q.type, correct: 0, total: 0, patterns: [], tips: [] };
      a.total++;
      if (isCorrect(q.answers, answers[q.number], q.wordLimit)) a.correct++;
      else {
        const id = classify(q, answers[q.number], g);
        const p = a.patterns.find((x) => x.id === id);
        if (p) {
          p.count++;
          p.questions.push(q.number);
        } else a.patterns.push({ id, count: 1, questions: [q.number] });
      }
      byType.set(q.type, a);
    }
  }
  for (const a of byType.values()) {
    a.patterns.sort((x, y) => y.count - x.count);
    const tips: string[] = [];
    for (const p of a.patterns) for (const t of TIPS[p.id]) if (tips.length < 3 && !tips.includes(t)) tips.push(t);
    a.tips = tips;
  }
  return [...byType.values()];
}

export type PlanWeek = {
  week: number;
  focus: QuestionType | "mixed";
  tasks: { label: string; href: string }[];
};

const DAY = 864e5;

/** Whole weeks from today until the exam, at least 1 and at most 12; 4 when no date is set. */
export function weeksUntil(examDate: string | undefined, today: Date): number {
  if (!examDate) return 4;
  const exam = Date.parse(`${examDate}T00:00:00`);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const weeks = Math.floor((exam - start) / (7 * DAY));
  return Math.min(12, Math.max(1, weeks));
}

/**
 * A weekly plan: one weak type per week (weakest first, repeating while weeks remain),
 * each with its lesson, drill and a timed passage; the final week is a full timed test.
 */
export function weeklyPlan(
  weakOrder: QuestionType[],
  weeks: number,
  lessonHref: (t: QuestionType) => string,
  practiceHref: string,
  skill: "reading" | "listening" = "reading",
): PlanWeek[] {
  const timed = skill === "listening"
    ? "Take a practice listening test and check this type's answers against the transcript"
    : "Take a timed practice passage and check this type's answers";
  const plan: PlanWeek[] = [];
  const focusWeeks = weeks > 1 ? weeks - 1 : 1;
  for (let i = 0; i < focusWeeks && weakOrder.length; i++) {
    const t = weakOrder[i % weakOrder.length];
    const repeat = i >= weakOrder.length;
    plan.push({
      week: i + 1,
      focus: t,
      tasks: [
        { label: repeat ? "Review the lesson and redo the drill" : "Study the lesson and finish the guided drill", href: lessonHref(t) },
        { label: timed, href: practiceHref },
      ],
    });
  }
  if (weeks > 1 || !weakOrder.length)
    plan.push({
      week: plan.length + 1,
      focus: "mixed",
      tasks: [{ label: "Take a timed practice test and compare your band with your starting band", href: practiceHref }],
    });
  return plan;
}
