import type { Visual, WritingPrompt, WritingTest } from "./types";

/** Every prompt, chart and diagram here is original content written for this platform. */

export const TASK1_INSTRUCTIONS = "Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.";
export const TASK2_INSTRUCTIONS = "Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.";

export const WRITING_PROMPTS: WritingPrompt[] = [
  {
    id: "t1-cycling",
    task: 1,
    kind: "line",
    title: "Bicycle trips in three cities",
    question: "The graph below shows the average number of bicycle trips made per day in three cities between 2004 and 2024.",
    visual: {
      kind: "line",
      title: "Average bicycle trips per day, 2004–2024",
      unit: "thousand trips per day",
      yMax: 60,
      xLabels: ["2004", "2008", "2012", "2016", "2020", "2024"],
      series: [
        { name: "Harlow Bay", values: [12, 15, 21, 30, 44, 58] },
        { name: "Eastmere", values: [35, 33, 30, 31, 36, 40] },
        { name: "Port Alden", values: [20, 26, 27, 22, 18, 16] },
      ],
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-trends",
  },
  {
    id: "t1-spending",
    task: 1,
    kind: "bar",
    title: "Household spending in 2005 and 2025",
    question: "The chart below shows the average amount that households in one country spent each week on five categories in 2005 and 2025.",
    visual: {
      kind: "bar",
      title: "Average weekly household spending",
      unit: "dollars per week",
      yMax: 300,
      categories: ["Housing", "Food", "Transport", "Leisure", "Technology"],
      series: [
        { name: "2005", values: [180, 120, 70, 60, 20] },
        { name: "2025", values: [260, 115, 85, 55, 65] },
      ],
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-comparisons",
  },
  {
    id: "t1-energy",
    task: 1,
    kind: "pie",
    title: "Sources of electricity in Vandria",
    question: "The pie charts below show the sources of electricity in the country of Vandria in 2000 and 2020.",
    visual: {
      kind: "pie",
      title: "Electricity generation by source",
      unit: "%",
      pies: [
        { label: "2000", slices: [{ name: "Coal", value: 52 }, { name: "Gas", value: 25 }, { name: "Hydro", value: 15 }, { name: "Wind", value: 3 }, { name: "Solar", value: 1 }, { name: "Other", value: 4 }] },
        { label: "2020", slices: [{ name: "Coal", value: 18 }, { name: "Gas", value: 30 }, { name: "Hydro", value: 14 }, { name: "Wind", value: 22 }, { name: "Solar", value: 12 }, { name: "Other", value: 4 }] },
      ],
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-comparisons",
  },
  {
    id: "t1-libraries",
    task: 1,
    kind: "table",
    title: "Library use in four towns",
    question: "The table below gives information about visits to public libraries and e-book loans in four towns in 2015 and 2025.",
    visual: {
      kind: "table",
      title: "Public library use",
      unit: "thousands per year",
      columns: ["Visits 2015", "Visits 2025", "E-book loans 2015", "E-book loans 2025"],
      rows: [
        { label: "Millbrook", values: [120, 95, 8, 46] },
        { label: "Ashford Green", values: [85, 88, 5, 30] },
        { label: "Kelso Point", values: [210, 150, 15, 92] },
        { label: "Danby", values: [60, 72, 2, 18] },
      ],
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-comparisons",
  },
  {
    id: "t1-paper",
    task: 1,
    kind: "process",
    title: "How used paper is recycled",
    question: "The diagram below shows how used paper is recycled to make new paper.",
    visual: {
      kind: "diagram",
      id: "paper-recycling",
      title: "Recycling used paper",
      description:
        "A process diagram with eight stages in order. 1. Used paper is collected from homes and offices in recycling bins and taken by lorry to a recycling centre. 2. The paper is sorted by hand and machine into grades (for example newspaper, office paper and cardboard). 3. In a large tank called a pulper, the paper is mixed with water and chemicals and broken down into a soft pulp. 4. The pulp is screened (passed through screens) to remove staples, plastic and glue. 5. De-inking: air is blown into the pulp, and bubbles carry the ink to the surface, where it is removed as foam. 6. The clean pulp is spread on a moving mesh belt and pressed between rollers to squeeze out water and form a sheet. 7. The sheet passes over heated metal rollers that dry it. 8. The finished paper is wound onto large reels and delivered to manufacturers, who make it into new paper products, which can later be collected again (the process is a cycle).",
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-process-map",
  },
  {
    id: "t1-harbour",
    task: 1,
    kind: "map",
    title: "Changes to Westcliff harbour",
    question: "The maps below show the harbour area of the town of Westcliff in 1995 and today.",
    visual: {
      kind: "diagram",
      id: "harbour-map",
      title: "Westcliff harbour, 1995 and today",
      description:
        "Two maps of the same harbour area. The sea and harbour are at the bottom (south), the town centre is at the top (north). 1995: a railway line ran from the town centre to a goods station beside the harbour on the west side. A fish market stood on the quay in the middle. Two warehouses stood on the east side of the quay. A boatyard was at the eastern end of the harbour. A large car park was in the north-east, near the town. A small beach was in the south-west corner, west of the harbour. Fishing boats were moored in the harbour. Today: the railway line has been removed and replaced by a cycle path; the goods station is now a bus stop. The fish market has become a row of restaurants. The two warehouses have been converted into apartments. The boatyard has been replaced by a marina for yachts. The car park is about half its former size, and a hotel has been built on the rest of the site. A footbridge now crosses the harbour from the west quay to the east side. The beach is still there and has been extended, with a new promenade (a walkway along the seafront) behind it.",
    },
    minWords: 150,
    minutes: 20,
    lesson: "task1-process-map",
  },
  {
    id: "t2-transport",
    task: 2,
    kind: "opinion",
    title: "Free public transport",
    question:
      "Some cities have made buses and trains free for all residents. Others say that this money would be better spent on other public services.\n\nTo what extent do you agree or disagree that public transport should be free?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-opinion",
  },
  {
    id: "t2-museums",
    task: 2,
    kind: "opinion",
    title: "What museums should display",
    question:
      "Museums should mainly display the history and art of their own country, rather than objects from other parts of the world.\n\nTo what extent do you agree or disagree?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-opinion",
  },
  {
    id: "t2-work-study",
    task: 2,
    kind: "discussion",
    title: "Working while at university",
    question:
      "Some people think that university students should have a part-time job during their studies. Others believe students should spend all their time on their courses.\n\nDiscuss both these views and give your own opinion.",
    minWords: 250,
    minutes: 40,
    lesson: "task2-discussion",
  },
  {
    id: "t2-remote",
    task: 2,
    kind: "discussion",
    title: "Working from home or the office",
    question:
      "Some people believe that working from home is better for both employees and employers. Others argue that people work best when they are together in an office.\n\nDiscuss both these views and give your own opinion.",
    minWords: 250,
    minutes: 40,
    lesson: "task2-discussion",
  },
  {
    id: "t2-apps",
    task: 2,
    kind: "adv_disadv",
    title: "Health-tracking apps",
    question:
      "More and more people use phone apps and watches to record their sleep, exercise and diet.\n\nDo the advantages of this outweigh the disadvantages?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-discussion",
  },
  {
    id: "t2-small-towns",
    task: 2,
    kind: "problem_solution",
    title: "Young people leaving small towns",
    question:
      "In many regions, small towns are losing their young people to large cities.\n\nWhat problems does this cause for the towns, and what measures could be taken to solve them?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-problem",
  },
  {
    id: "t2-food-waste",
    task: 2,
    kind: "problem_solution",
    title: "Food thrown away at home",
    question:
      "A large share of the food that households buy is thrown away without being eaten.\n\nWhy does this happen, and what can be done to reduce it?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-problem",
  },
  {
    id: "t2-second-hand",
    task: 2,
    kind: "two_part",
    title: "Buying second-hand clothes",
    question:
      "In some countries, more people are choosing to buy second-hand clothes instead of new ones.\n\nWhy is this happening? Is it a positive or negative development?",
    minWords: 250,
    minutes: 40,
    lesson: "task2-problem",
  },
];

export const WRITING_TESTS: WritingTest[] = [
  { id: "writing-full-1", title: "Full Writing Test 1", subtitle: "Line graph and an opinion essay", task1: "t1-cycling", task2: "t2-transport", minutes: 60 },
  { id: "writing-full-2", title: "Full Writing Test 2", subtitle: "Process diagram and an advantages essay", task1: "t1-paper", task2: "t2-apps", minutes: 60 },
];

/**
 * The optional Writing part of the placement test: one Task 2 essay in 20 minutes instead
 * of 40, so the minimum is 180 words. Kept out of WRITING_PROMPTS so it is not in the practice lists.
 */
export const PLACEMENT_WRITING: WritingPrompt = {
  id: "placement-t2",
  task: 2,
  kind: "opinion",
  title: "Placement test: a year of work before university",
  question:
    "Some people believe that every young person should spend a year working or volunteering before they start university.\n\nTo what extent do you agree or disagree?",
  minWords: 180,
  minutes: 20,
  lesson: "task2-opinion",
  placement: true,
};

export const getPrompt = (id: string) => (id === PLACEMENT_WRITING.id ? PLACEMENT_WRITING : WRITING_PROMPTS.find((p) => p.id === id));
export const getWritingTest = (id: string) => WRITING_TESTS.find((t) => t.id === id);

/** The instructions printed under a prompt. */
export const instructionsFor = (p: WritingPrompt) =>
  p.task === 1 ? TASK1_INSTRUCTIONS : TASK2_INSTRUCTIONS.replace("250", String(p.minWords));

/**
 * The visual written out as text, so the AI marker can check the student's figures
 * against the real data.
 */
export function describeVisual(v: Visual): string {
  switch (v.kind) {
    case "line":
      return [
        `Line graph: ${v.title} (unit: ${v.unit}).`,
        ...v.series.map((s) => `${s.name}: ${s.values.map((x, i) => `${v.xLabels[i]} ${x}`).join(", ")}.`),
      ].join("\n");
    case "bar":
      return [
        `Bar chart: ${v.title} (unit: ${v.unit}).`,
        ...v.series.map((s) => `${s.name}: ${s.values.map((x, i) => `${v.categories[i]} ${x}`).join(", ")}.`),
      ].join("\n");
    case "pie":
      return [
        `Pie charts: ${v.title} (unit: ${v.unit}).`,
        ...v.pies.map((p) => `${p.label}: ${p.slices.map((s) => `${s.name} ${s.value}${v.unit}`).join(", ")}.`),
      ].join("\n");
    case "table":
      return [
        `Table: ${v.title} (unit: ${v.unit}). Columns: ${v.columns.join(", ")}.`,
        ...v.rows.map((r) => `${r.label}: ${r.values.map((x, i) => `${v.columns[i]} ${x}`).join(", ")}.`),
      ].join("\n");
    case "diagram":
      return `${v.title}. ${v.description}`;
  }
}

/** Words as examiners count them: anything between spaces, with hyphenated words as one. */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
