/**
 * Step-by-step exam guides for Writing and Speaking, and the coaching shown during
 * guided walkthroughs. Original content. Each "lifts" point links to a criterion in the
 * band criteria tables (/criteria#<criterion id>).
 */

export type Lift = { criterion: string; text: string };

export type GuideStage = {
  id: string;
  /** "Task 1", "Part 2" and so on, for grouping. */
  group: string;
  title: string;
  /** Time target, e.g. "3 minutes". */
  time: string;
  does: string[];
  lifts: Lift[];
  lesson?: { href: string; name: string };
};

export type ExamGuide = {
  title: string;
  intro: string;
  rules: string[];
  stages: GuideStage[];
};

export const CRITERION_LABEL: Record<string, string> = {
  "writing-task": "Task Achievement / Response",
  "writing-coherence": "Coherence and Cohesion",
  "writing-lexical": "Lexical Resource",
  "writing-grammar": "Grammar",
  "speaking-fluency": "Fluency and Coherence",
  "speaking-lexical": "Lexical Resource",
  "speaking-grammar": "Grammar",
  "speaking-pronunciation": "Pronunciation",
};

export const WRITING_GUIDE: ExamGuide = {
  title: "Writing, step by step",
  intro:
    "The Academic Writing test is 60 minutes for two tasks, with no separate time for each. Task 1 needs at least 150 words and Task 2 at least 250. Task 2 counts twice as much, so protect its 40 minutes. Follow these stages and time targets until they feel automatic.",
  rules: [
    "You manage your own time: the invigilator will not tell you to move on to Task 2.",
    "On the computer test a word count is shown and you can cut, copy and paste within your answer. On paper, count a few lines and estimate.",
    "Answers under the minimum length lose marks on Task Achievement or Task Response.",
    "Write in full sentences and paragraphs. Bullet points and notes are marked down.",
    "Spell check is not available, and spelling counts under Lexical Resource.",
    "Some students do Task 2 first because it is worth more. Either order is fine; decide before the day.",
  ],
  stages: [
    {
      id: "w-start",
      group: "Before you write",
      title: "Read both tasks and set your clock",
      time: "1 minute",
      does: [
        "Read both questions once so neither surprises you later.",
        "Note the finish times: Task 1 done by 20 minutes, Task 2 by 60.",
      ],
      lifts: [{ criterion: "writing-task", text: "Leaving enough time for both tasks is the simplest way to avoid an under-length penalty." }],
    },
    {
      id: "w1-analyse",
      group: "Task 1 (20 minutes)",
      title: "Analyse the visual",
      time: "3 minutes",
      does: [
        "Check what is measured, the units and the time period.",
        "Find the two or three biggest features: the largest change, the highest and lowest, any crossing point or stage.",
        "Decide which details support those features. You will not use every number.",
      ],
      lifts: [{ criterion: "writing-task", text: "Picking the right key features, not every number, is what separates band 6 from band 7." }],
      lesson: { href: "/writing/learn/task1-trends", name: "Task 1: Line graphs and trends" },
    },
    {
      id: "w1-plan",
      group: "Task 1 (20 minutes)",
      title: "Plan four paragraphs",
      time: "2 minutes",
      does: [
        "Introduction: one sentence that paraphrases the question.",
        "Overview: two sentences with the main trends and no numbers.",
        "Body 1 and Body 2: group the data that behaves alike, with two or three figures each.",
      ],
      lifts: [{ criterion: "writing-coherence", text: "Grouping data logically gives each paragraph a clear purpose." }],
      lesson: { href: "/writing/learn/task1-comparisons", name: "Task 1: Bar charts, pie charts and tables" },
    },
    {
      id: "w1-write",
      group: "Task 1 (20 minutes)",
      title: "Write the introduction, overview and body",
      time: "12 minutes",
      does: [
        "Write the introduction in your own words: change the vocabulary and the sentence pattern.",
        "Write the overview next, so it is never missing if time runs short.",
        "In the body, compare as you describe (whereas, while, twice as many) and give figures with units and years.",
        "Report only what the visual shows: no reasons, opinions or conclusions of your own.",
      ],
      lifts: [
        { criterion: "writing-task", text: "A clear overview is required for band 6 and above in Task Achievement." },
        { criterion: "writing-lexical", text: "Varied trend words (rose steadily, dipped slightly, levelled off) used accurately." },
        { criterion: "writing-grammar", text: "Mix comparatives, clauses with which and while, and the passive for processes." },
      ],
      lesson: { href: "/writing/learn/task1-process-map", name: "Task 1: Processes and maps" },
    },
    {
      id: "w1-check",
      group: "Task 1 (20 minutes)",
      title: "Check and move on",
      time: "2 minutes",
      does: [
        "Check figures, years and units against the visual.",
        "Check tenses (past dates need the past simple), articles and plurals.",
        "Check you have 150 words or more, then move on even if it is not perfect.",
      ],
      lifts: [{ criterion: "writing-grammar", text: "Fixing small, repeated errors raises the share of error-free sentences." }],
    },
    {
      id: "w2-analyse",
      group: "Task 2 (40 minutes)",
      title: "Understand the question",
      time: "3 minutes",
      does: [
        "Underline the topic and every instruction word: to what extent, discuss both views, advantages and disadvantages, problems and solutions, or two separate questions.",
        "Decide your answer to each part. Your view must be clear from the introduction to the conclusion.",
      ],
      lifts: [{ criterion: "writing-task", text: "Answering every part of the question is the first thing examiners check for Task Response." }],
      lesson: { href: "/writing/learn/task2-opinion", name: "Task 2: Opinion essays" },
    },
    {
      id: "w2-plan",
      group: "Task 2 (40 minutes)",
      title: "Plan your paragraphs",
      time: "5 minutes",
      does: [
        "Choose two main ideas, one per body paragraph.",
        "For each, note a reason and a specific example (a type of person, place or situation).",
        "Write your one-sentence position, so the whole essay supports it.",
      ],
      lifts: [
        { criterion: "writing-task", text: "Two well-developed ideas beat four thin ones: development is what lifts Task Response." },
        { criterion: "writing-coherence", text: "A plan gives every paragraph one clear central idea." },
      ],
      lesson: { href: "/writing/learn/task2-discussion", name: "Task 2: Discussion and advantages essays" },
    },
    {
      id: "w2-intro",
      group: "Task 2 (40 minutes)",
      title: "Write the introduction",
      time: "4 minutes",
      does: [
        "One sentence that paraphrases the topic.",
        "One sentence that answers the question and states your position.",
        "Keep it short: two or three sentences is enough.",
      ],
      lifts: [{ criterion: "writing-task", text: "A position stated early and kept throughout is a band 7 feature." }],
    },
    {
      id: "w2-body",
      group: "Task 2 (40 minutes)",
      title: "Write two body paragraphs",
      time: "22 minutes",
      does: [
        "Start each paragraph with a topic sentence that states its main idea.",
        "Explain the idea, then support it with an example, then link it back to the question.",
        "Use linking words where they add meaning (as a result, in contrast), not at the start of every sentence.",
      ],
      lifts: [
        { criterion: "writing-coherence", text: "Clear topic sentences and natural linking make the essay easy to follow." },
        { criterion: "writing-lexical", text: "Precise topic words and natural word partners (pose a risk, widen the gap)." },
        { criterion: "writing-grammar", text: "Conditionals, relative clauses and concession (although, even if) used accurately." },
      ],
      lesson: { href: "/writing/learn/writing-language", name: "Linking, vocabulary and grammar range" },
    },
    {
      id: "w2-conclusion",
      group: "Task 2 (40 minutes)",
      title: "Write the conclusion",
      time: "3 minutes",
      does: [
        "Restate your position in new words and sum up your two main reasons.",
        "Add no new ideas.",
      ],
      lifts: [{ criterion: "writing-task", text: "A conclusion that matches your introduction shows a consistent position." }],
      lesson: { href: "/writing/learn/task2-problem", name: "Task 2: Problem-solution and two-part questions" },
    },
    {
      id: "w2-check",
      group: "Task 2 (40 minutes)",
      title: "Check",
      time: "3 minutes",
      does: [
        "Check your personal error list: articles, subject-verb agreement, plurals, tense.",
        "Check spelling of the topic words you used most.",
        "Check you have 250 words or more.",
      ],
      lifts: [{ criterion: "writing-grammar", text: "Each corrected error raises the share of error-free sentences." }],
    },
  ],
};

export const SPEAKING_GUIDE: ExamGuide = {
  title: "Speaking, step by step",
  intro:
    "The Speaking test is a face-to-face conversation with an examiner, or a video call with one at the test centre, lasting 11 to 14 minutes. It is recorded. It has a short introduction and ID check, then three parts that always come in the same order.",
  rules: [
    "Bring the same passport or ID card you registered with. The examiner checks it at the start.",
    "You cannot pause the test or start an answer again. If you make a mistake, correct yourself and keep going.",
    "In Part 1 you can ask the examiner to repeat a question, but they will not explain it. In Part 3 they can rephrase it.",
    "In Part 2 you get paper and a pencil for notes. You can look at your notes while you speak, but you cannot take them away.",
    "The examiner keeps to strict timing and will interrupt to move on. That is normal and does not lower your score.",
    "Answers that sound memorised are marked down. Prepare ideas and phrases, never scripts.",
  ],
  stages: [
    {
      id: "s-id",
      group: "Introduction",
      title: "Introduction and ID check",
      time: "under 1 minute",
      does: [
        "The examiner says their name and asks for your full name, then what they can call you.",
        "They ask to see your ID. Hold it up, then put it away.",
        "Answer briefly. This part is not assessed, so do not give a prepared speech.",
      ],
      lifts: [{ criterion: "speaking-fluency", text: "A calm, natural start sets your pace for the rest of the test." }],
    },
    {
      id: "s-p1",
      group: "Part 1",
      title: "Part 1: Questions about you",
      time: "4 to 5 minutes",
      does: [
        "Expect two or three familiar topics: your work or studies, your home, daily life and interests.",
        "Answer directly, then add a reason and one detail: two to four sentences, about 20 to 30 seconds.",
        "When the examiner moves on, follow. They have a fixed list of questions.",
      ],
      lifts: [
        { criterion: "speaking-fluency", text: "Extending each answer with because, but or for example shows you can speak at length." },
        { criterion: "speaking-lexical", text: "Use the natural words for your own life: your subject, your job, your neighbourhood." },
      ],
      lesson: { href: "/speaking/learn/speaking-part-1", name: "Part 1: Short answers that go further" },
    },
    {
      id: "s-p2prep",
      group: "Part 2",
      title: "Part 2: Prepare your talk",
      time: "1 minute",
      does: [
        "Read the whole card, including the last line that starts “and explain”.",
        "Note key words for each point, not sentences. Pick a real example you can describe in detail.",
        "Plan the order: set the scene, cover the points, finish with the explain point.",
      ],
      lifts: [{ criterion: "speaking-fluency", text: "A simple plan means fewer long pauses and a talk that is easy to follow." }],
      lesson: { href: "/speaking/learn/speaking-part-2", name: "Part 2: The long turn" },
    },
    {
      id: "s-p2talk",
      group: "Part 2",
      title: "Part 2: Talk for up to two minutes",
      time: "1 to 2 minutes, then 1 short question",
      does: [
        "Keep talking until the examiner stops you at two minutes. Aim to use most of the time.",
        "Use your notes to move through each point. Add a story or detail when you have time left.",
        "The examiner may ask one short follow-up question. A one or two sentence answer is enough.",
      ],
      lifts: [
        { criterion: "speaking-fluency", text: "Signpost your talk (the reason it matters is…, looking back…) so it hangs together." },
        { criterion: "speaking-lexical", text: "Describing a real experience gives you specific, less common vocabulary." },
        { criterion: "speaking-grammar", text: "A story lets you mix past tenses naturally (I'd never…, I was…, I've since…)." },
      ],
    },
    {
      id: "s-p3",
      group: "Part 3",
      title: "Part 3: Discussion",
      time: "4 to 5 minutes",
      does: [
        "Questions are more abstract and linked to the Part 2 topic: society, comparisons, the future.",
        "Give your view, explain why, add an example, and consider another side.",
        "Talk about people in general, not only about yourself. It is fine to think aloud for a moment.",
      ],
      lifts: [
        { criterion: "speaking-fluency", text: "Developing a line of argument, not just a list, is a band 7 feature." },
        { criterion: "speaking-grammar", text: "Use conditionals and speculation (it might be that…, if people had…) to discuss ideas." },
        { criterion: "speaking-pronunciation", text: "Stress the key words of your argument so the listener follows your point." },
      ],
      lesson: { href: "/speaking/learn/speaking-part-3", name: "Part 3: Discussion" },
    },
  ],
};

/** Coaching shown before a step in a guided walkthrough, keyed by examiner step key. */
export type CoachNote = { title: string; points: string[]; stage: string };

export const SPEAKING_COACH: Record<string, CoachNote> = {
  "id-hello": {
    stage: "s-id",
    title: "First, the introduction and ID check",
    points: [
      "The examiner will introduce themselves and ask your full name. Just say it.",
      "Then they ask what to call you, and ask to see your ID. None of this is marked.",
    ],
  },
  "p1-intro-mock": {
    stage: "s-p1",
    title: "Next: Part 1, questions about you",
    points: [
      "Answer each question directly, then add a reason and a detail.",
      "Two to four sentences each. The examiner will move on when you finish.",
      "Press I've finished my answer when you are done, as if you were stopping to let the examiner speak.",
    ],
  },
  "p1-t1": {
    stage: "s-p1",
    title: "A new Part 1 topic",
    points: [
      "The examiner changes topic without comment. That is normal: it does not mean your last answer was wrong.",
      "Keep the same pattern: answer, reason, detail.",
    ],
  },
  "p2-intro": {
    stage: "s-p2prep",
    title: "Next: Part 2, the long turn",
    points: [
      "You will see a card. You have one minute to make notes: key words only.",
      "Then talk for up to two minutes. Try to keep going until you are stopped.",
      "Use the card's points as your plan, and finish with the explain point.",
    ],
  },
  "p2-follow": {
    stage: "s-p2talk",
    title: "One short follow-up question",
    points: ["After the talk, the examiner may ask one quick question. One or two sentences is enough here."],
  },
  "p3-intro": {
    stage: "s-p3",
    title: "Next: Part 3, the discussion",
    points: [
      "Questions are about society in general, linked to your Part 2 topic.",
      "Give a view, explain why, add an example, and mention the other side.",
      "Longer answers are expected here, around 30 to 60 seconds.",
    ],
  },
};

/* ----------------------------------------------- Writing walkthrough */

export type WalkStage = {
  stage: string;
  title: string;
  /** Target minutes. */
  minutes: number;
  /** Guiding questions or instructions shown beside the box. */
  prompts: string[];
  /** notes: planning only. answer: becomes part of the answer. check: a checklist. */
  writes: "notes" | "answer" | "check";
  placeholder?: string;
  checks?: string[];
};

export const WALK_TASK1: WalkStage[] = [
  {
    stage: "w1-analyse",
    title: "Analyse the visual",
    minutes: 3,
    writes: "notes",
    prompts: ["What is measured, in what units, over what time or in what stages?", "What is the biggest change or difference?", "What is highest, lowest, or where do lines cross?"],
    placeholder: "Units: … Period: … Biggest change: … Highest / lowest: …",
  },
  {
    stage: "w1-plan",
    title: "Plan four paragraphs",
    minutes: 2,
    writes: "notes",
    prompts: ["Overview: which two main features will you give, without numbers?", "Body 1: which data goes together?", "Body 2: which data goes together, and which figures support it?"],
    placeholder: "Overview: …\nBody 1: …\nBody 2: …",
  },
  {
    stage: "w1-write",
    title: "Write the introduction and overview",
    minutes: 5,
    writes: "answer",
    prompts: ["Paraphrase the question in one sentence: change the words and the pattern.", "Start the overview with Overall, and give the two main features with no numbers."],
    placeholder: "The graph compares … \n\nOverall, …",
  },
  {
    stage: "w1-write",
    title: "Write the two body paragraphs",
    minutes: 7,
    writes: "answer",
    prompts: ["Group data that behaves alike.", "Give two or three key figures per paragraph, with units and years.", "Compare as you go: whereas, while, compared with."],
    placeholder: "In 2004, …\n\nBy contrast, …",
  },
  {
    stage: "w1-check",
    title: "Check",
    minutes: 2,
    writes: "check",
    prompts: ["Tick each check once you have done it. Go back and fix anything in the boxes above."],
    checks: [
      "My overview gives the main trends or stages with no numbers.",
      "Every figure, unit and year matches the visual.",
      "I have not given reasons or opinions that the visual does not show.",
      "Tenses, articles and plurals are checked.",
      "I have at least 150 words.",
    ],
  },
];

export const WALK_TASK2: WalkStage[] = [
  {
    stage: "w2-analyse",
    title: "Understand the question",
    minutes: 3,
    writes: "notes",
    prompts: ["What is the topic, in your own words?", "What exactly are you asked to do? List every part.", "What is your answer to each part?"],
    placeholder: "Topic: …\nParts to answer: …\nMy position: …",
  },
  {
    stage: "w2-plan",
    title: "Plan two body paragraphs",
    minutes: 5,
    writes: "notes",
    prompts: ["Main idea for each body paragraph.", "A reason and a specific example for each."],
    placeholder: "Body 1: idea … reason … example …\nBody 2: idea … reason … example …",
  },
  {
    stage: "w2-intro",
    title: "Write the introduction",
    minutes: 4,
    writes: "answer",
    prompts: ["One sentence that paraphrases the topic.", "One sentence that gives your position clearly."],
  },
  {
    stage: "w2-body",
    title: "Write body paragraph 1",
    minutes: 11,
    writes: "answer",
    prompts: ["Topic sentence with the main idea.", "Explain it, then give your example.", "Link it back to the question."],
  },
  {
    stage: "w2-body",
    title: "Write body paragraph 2",
    minutes: 11,
    writes: "answer",
    prompts: ["A new main idea, introduced with a clear link (In addition, On the other hand).", "Explain, example, link back."],
  },
  {
    stage: "w2-conclusion",
    title: "Write the conclusion",
    minutes: 3,
    writes: "answer",
    prompts: ["Restate your position in new words.", "Sum up your two reasons. No new ideas."],
    placeholder: "In conclusion, …",
  },
  {
    stage: "w2-check",
    title: "Check",
    minutes: 3,
    writes: "check",
    prompts: ["Tick each check once you have done it. Go back and fix anything in the boxes above."],
    checks: [
      "Every part of the question is answered.",
      "My position is the same in the introduction, body and conclusion.",
      "Each body paragraph has one main idea with an explanation and an example.",
      "Articles, subject-verb agreement, plurals and tenses are checked.",
      "I have at least 250 words.",
    ],
  },
];
