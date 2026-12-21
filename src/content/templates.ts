import type { DrillItem } from "./types";
import { VOCAB_BANDS, type VocabBand } from "./vocabulary";

/**
 * Writing Task 1 and Task 2 paragraph templates, organised by the band they help a student reach.
 * Static, original content, labelled with the same Band 5 to Band 9 scheme as the Vocabulary word banks
 * and Grammar by band. Every band answers the same two tasks, so a student can compare one paragraph
 * across bands. Nothing here changes Writing scoring.
 */
export type TemplateBand = VocabBand;

export const TEMPLATE_BANDS: TemplateBand[] = VOCAB_BANDS;

export type ParagraphId = "t1-intro" | "t1-overview" | "t1-body1" | "t1-body2" | "t2-intro" | "t2-body1" | "t2-body2" | "t2-conclusion";

export type ParagraphPart = { id: ParagraphId; task: 1 | 2; name: string; job: string };

/** The paragraphs of each task, in order, with the job each one does. */
export const PARAGRAPHS: ParagraphPart[] = [
  { id: "t1-intro", task: 1, name: "Introduction", job: "Say what the chart shows, in your own words." },
  { id: "t1-overview", task: 1, name: "Overview", job: "Give the main trends or features, with no numbers." },
  { id: "t1-body1", task: 1, name: "Body paragraph 1", job: "Describe the first group of data, with selected figures." },
  { id: "t1-body2", task: 1, name: "Body paragraph 2", job: "Describe the rest of the data, and compare it with the first group." },
  { id: "t2-intro", task: 2, name: "Introduction", job: "Paraphrase the question and give your answer to it." },
  { id: "t2-body1", task: 2, name: "Body paragraph 1", job: "Give your main reason, explained and supported." },
  { id: "t2-body2", task: 2, name: "Body paragraph 2", job: "Give your second reason, or the other side and how it fits your view." },
  { id: "t2-conclusion", task: 2, name: "Conclusion", job: "Restate your position and sum up the main reasons. No new ideas." },
];

export const partsFor = (task: 1 | 2) => PARAGRAPHS.filter((p) => p.task === task);

/** One paragraph at one band: the moves it makes, a model, why it reaches the band, and a trap. */
export type ParagraphTemplate = {
  /** The moves of the paragraph, in order. Words in [square brackets] are slots for your own content. */
  frame: string[];
  /** A model paragraph answering the sample task. */
  example: string;
  /** What makes this paragraph reach the band. */
  why: string;
  /** A common mistake in this paragraph. */
  avoid: string;
};

export type TemplateLevel = {
  band: TemplateBand;
  slug: string;
  title: string;
  /** What an examiner sees in the organisation and development of an answer at this band, in our own words. */
  blurb: string;
  /** How to get here from the band below. */
  goal: string;
  paragraphs: Record<ParagraphId, ParagraphTemplate>;
  /** Multiple-choice quiz: each item has its own options, answered by letter. */
  quiz: DrillItem[];
};

/** The sample Task 1 every band answers. Original data. */
export const SAMPLE_TASK1 = {
  prompt:
    "The graph below shows the percentage of households in one country that owned a car, a home computer and a mobile phone between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  years: [2000, 2005, 2010, 2015, 2020],
  series: [
    { name: "Car", values: [60, 62, 64, 66, 68] },
    { name: "Home computer", values: [25, 40, 60, 78, 80] },
    { name: "Mobile phone", values: [15, 50, 80, 92, 96] },
  ],
};

/** The sample Task 2 every band answers. Original question. */
export const SAMPLE_TASK2 = {
  prompt:
    "Some people think that all university students should have to complete a period of unpaid work experience before they graduate. To what extent do you agree or disagree?",
};

/** Which paragraphs go where, for every task type. These plans do not change with the band. */
export type ParagraphPlan = { task: 1 | 2; kind: string; plan: string[] };

export const PARAGRAPH_PLANS: ParagraphPlan[] = [
  {
    task: 1,
    kind: "Line or bar graph over time",
    plan: [
      "Introduction: what is measured, where and when.",
      "Overview: the main trends, and the highest and lowest items.",
      "Body 1: the items that changed most, from start to end, with any turning point.",
      "Body 2: the other items, compared with the first group (for example, when one line overtook another).",
    ],
  },
  {
    task: 1,
    kind: "Pie charts, bar chart or table with no time change",
    plan: [
      "Introduction: what is compared, between which groups.",
      "Overview: the largest and smallest categories, and the biggest difference between the groups.",
      "Body 1: the largest categories, with figures and comparisons.",
      "Body 2: the smaller categories, and any surprising contrast.",
    ],
  },
  {
    task: 1,
    kind: "Process diagram",
    plan: [
      "Introduction: what the process makes or does.",
      "Overview: how many stages, where it starts and ends, and whether it is natural or man-made.",
      "Body 1: the first half of the stages, in order, mostly in the passive.",
      "Body 2: the second half of the stages, to the final product.",
    ],
  },
  {
    task: 1,
    kind: "Maps",
    plan: [
      "Introduction: the place and the two years.",
      "Overview: the biggest changes overall (for example, more housing, fewer trees) and what stayed the same.",
      "Body 1: the changes in one area, or in one direction (north and west).",
      "Body 2: the changes in the other area, or the new features.",
    ],
  },
  {
    task: 2,
    kind: "Opinion (agree or disagree)",
    plan: [
      "Introduction: paraphrase the statement and give a clear position.",
      "Body 1: your main reason, explained, with an example.",
      "Body 2: your second reason, or the other view and why it does not change your position.",
      "Conclusion: restate the same position and the main reasons.",
    ],
  },
  {
    task: 2,
    kind: "Discussion (discuss both views and give your opinion)",
    plan: [
      "Introduction: both views in one sentence, then your opinion.",
      "Body 1: the view you agree with less, with its reasons.",
      "Body 2: the view you agree with, with its reasons and why it is stronger.",
      "Conclusion: sum up both views and repeat your opinion.",
    ],
  },
  {
    task: 2,
    kind: "Advantages and disadvantages",
    plan: [
      "Introduction: the topic, and (if asked) whether the advantages outweigh the disadvantages.",
      "Body 1: the advantages, explained and supported.",
      "Body 2: the disadvantages, explained and supported.",
      "Conclusion: which side is stronger, and why.",
    ],
  },
  {
    task: 2,
    kind: "Problem and solution (or cause and solution)",
    plan: [
      "Introduction: the issue, and a one-line answer to both questions.",
      "Body 1: the main problems or causes, with examples.",
      "Body 2: a solution that matches each problem, and who should act.",
      "Conclusion: the key problem and the most effective solution.",
    ],
  },
  {
    task: 2,
    kind: "Two-part question",
    plan: [
      "Introduction: paraphrase the topic and give a short answer to each question.",
      "Body 1: a full answer to the first question.",
      "Body 2: a full answer to the second question.",
      "Conclusion: both answers in one or two sentences.",
    ],
  },
];

const abc = (...labels: string[]) => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const LEVELS: TemplateLevel[] = [
  {
    band: 5,
    slug: "band-5",
    title: "A clear basic shape",
    blurb:
      "There is some organisation, but the answer does not always move forward clearly. Linking words are basic or repeated (firstly, also, then), the introduction stays close to the task's words, and a Task 1 overview is often missing or unclear.",
    goal: "Use the same shape every time: an introduction, an overview (Task 1) or your opinion (Task 2), two body paragraphs, and a conclusion for Task 2. Give each paragraph one job.",
    paragraphs: {
      "t1-intro": {
        frame: [
          "What it shows: The [graph / chart / table] shows [what is measured] in [place] from [year] to [year].",
          "Extra detail (optional): It shows the figures [every five years / for men and women].",
        ],
        example:
          "The graph shows the percentage of households in one country that had a car, a computer and a mobile phone from 2000 to 2020. It shows the figures every five years.",
        why: "Saying what the chart shows is the first job of every Task 1 answer. Band 5 changes only a few of the task's words (owned to had, between to from), which is a start but limited.",
        avoid: "Copying the task sentence word for word. Copied words are not counted towards your 150 words.",
      },
      "t1-overview": {
        frame: [
          "Main change: In general, [the items that changed most] [went up / went down] a lot.",
          "Contrast: [Another item] did not change much.",
        ],
        example:
          "In general, more households had all three things at the end of the period. The biggest change was for mobile phones and computers, but the percentage for cars did not change much.",
        why: "A short overview of the main change, in its own paragraph, is the step that moves a Task 1 answer from Band 5 towards Band 6.",
        avoid: "Putting numbers in the overview. Keep it general: the numbers go in the body paragraphs.",
      },
      "t1-body1": {
        frame: [
          "Start: Firstly, in [first year] only [figure] of [group] had [item A].",
          "Change: This went up to [figure] in [year] and then to [figure] in [year].",
          "Second item: [Item B] also went up. In [year] the figure was [figure], and in [year] it was [figure].",
        ],
        example:
          "Firstly, in 2000 only 15% of households had a mobile phone. This went up to 50% in 2005 and then to 80% in 2010. In 2020 it was 96%. Computers also went up a lot. In 2000 the figure was 25%, and in 2020 it was 80%.",
        why: "Each sentence gives one figure with its year, in time order. This is clear, but the linking (firstly, then, also) is basic and repeated.",
        avoid: "Listing every number on the graph. Choose the start, the end and any big change.",
      },
      "t1-body2": {
        frame: [
          "Next item: Secondly, [figure] of [group] had [item C] in [year].",
          "Change: This figure went up [slowly / a little] to [figure] in [year].",
          "Compare: At the start, [item C] was the [most common], but at the end it was the [least common].",
        ],
        example:
          "Secondly, 60% of households had a car in 2000, so cars were the most common of the three things at the start. This figure went up slowly to 68% in 2020. At the end of the period, cars were the least common of the three things.",
        why: "One comparison sentence at the end of the paragraph shows the reader what the numbers mean.",
        avoid: "Explaining why the figures changed. Task 1 only reports what the chart shows.",
      },
      "t2-intro": {
        frame: [
          "Topic: Some people think that [the statement in the task, in simple words].",
          "Your opinion: I agree / disagree with this idea because [short reason].",
          "Plan (optional): In this essay I will explain my opinion.",
        ],
        example:
          "Some people think that all university students should do unpaid work experience before they graduate. I agree with this idea because it has many advantages for students, but I think there are also some problems. In this essay I will explain my opinion.",
        why: "Your opinion is in the first paragraph, so the reader knows your answer to the question. Task Response needs this at every band.",
        avoid: "A long, general introduction about the topic (\"Nowadays education is very important\") that never answers the question.",
      },
      "t2-body1": {
        frame: [
          "Point: Firstly, [your first reason].",
          "Explain: For example, [a short example].",
          "More: Also, [a second, smaller point].",
          "Result: If [situation], [result].",
        ],
        example:
          "Firstly, work experience is good for students because they can learn useful skills. For example, they can learn how to work in a team and how to talk to customers. These skills are not taught in many university classes. Also, students can find out if they like the job. If they do not like it, they can change their plan before they finish university. My cousin did work experience in a hotel, and now he knows that he wants to work in tourism.",
        why: "One main reason per paragraph, with an example, gives each paragraph a clear point. At Band 5 the ideas are relevant but not fully developed.",
        avoid: "Three or four reasons in one paragraph with no explanation of any of them.",
      },
      "t2-body2": {
        frame: [
          "Point: Secondly, [the problem, or the other side].",
          "Explain: [Who] [situation], so [result].",
          "More: Also, [another problem].",
          "Link back: This is [not fair / a problem] for [who].",
        ],
        example:
          "Secondly, there are some problems with unpaid work. Many students do not have much money, and they need a part-time job to pay for their food and rent. If they work for free, they cannot earn money. For example, a student who works in a shop at the weekend will lose this money if he has to do a placement for three months. Also, some companies may use students as free workers and not teach them anything. This is not fair for the students.",
        why: "The second paragraph has a different job from the first, so the essay moves forward instead of repeating itself.",
        avoid: "Forgetting your opinion in the body. Each body paragraph should connect to the position in your introduction.",
      },
      "t2-conclusion": {
        frame: [
          "Restate: In conclusion, I [agree / disagree] that [statement] because [main reason].",
          "Final point: However, [the condition or problem from body paragraph 2].",
        ],
        example:
          "In conclusion, I agree that students should do work experience before they graduate because it helps them to learn skills and choose a job. However, the government or universities should help students who do not have enough money. Then every student can do it.",
        why: "The conclusion gives the same position as the introduction. A position that stays the same from start to finish is essential.",
        avoid: "Adding a new idea or example in the conclusion.",
      },
    },
    quiz: [
      {
        prompt: "Which plan is the safest for a Task 1 answer?",
        options: abc(
          "Introduction, overview, two body paragraphs",
          "Introduction, two body paragraphs, your opinion",
          "One long paragraph with every number",
          "Introduction, body paragraphs, reasons for the changes",
        ),
        answers: ["A"],
        hint: "Task 1 describes. It never asks what you think.",
        why: "An overview in its own paragraph near the start is easy for the examiner to find. Task 1 needs no opinion and no reasons.",
      },
      {
        prompt: "Which sentence is the best Task 1 overview?",
        options: abc(
          "In general, more households had phones and computers, but car ownership changed little.",
          "In 2000, 15% of households had a mobile phone.",
          "The graph shows three things from 2000 to 2020.",
          "I think phones became popular because they got cheaper.",
        ),
        answers: ["A"],
        hint: "An overview gives the main change in general words.",
        why: "The overview sums up the main changes without numbers. The others give a single figure, repeat the introduction, or give an opinion.",
      },
      {
        prompt: "What should a Task 2 introduction include?",
        options: abc(
          "The question in your own words, and your answer to it",
          "A long description of the topic in general",
          "All of your examples",
          "A question for the reader",
        ),
        answers: ["A"],
        hint: "The examiner wants to know your answer from the start.",
        why: "Paraphrase the question, then give your position. Examples belong in the body paragraphs.",
      },
      {
        prompt: "Which sentence belongs in a Task 2 conclusion?",
        options: abc(
          "In conclusion, I agree that students should do work experience because it teaches useful skills.",
          "Another reason is that companies can find new workers.",
          "For example, my cousin worked in a hotel.",
          "Nowadays, many people go to university.",
        ),
        answers: ["A"],
        hint: "A conclusion repeats. It does not add.",
        why: "The conclusion restates your position and main reason. A new reason or example belongs in a body paragraph.",
      },
      {
        prompt: "A paragraph has Firstly, Secondly, Thirdly and Fourthly, with one short sentence after each. What is the problem?",
        options: abc(
          "Too many points, and none of them is explained",
          "The paragraph is too short to count",
          "These words are not allowed in IELTS",
          "It needs more numbers",
        ),
        answers: ["A"],
        hint: "Think about development, not words.",
        why: "One point that is explained and supported is worth more than four that are only listed.",
      },
      {
        prompt: "In a Task 1 body paragraph, which figures should you give?",
        options: abc(
          "The start, the end and any big change",
          "Every figure on the graph",
          "Only the highest figure",
          "None: describe the trend only",
        ),
        answers: ["A"],
        hint: "The task says: select and report the main features.",
        why: "Select the key figures. Listing every number hides the main features, and giving none leaves the trend unsupported.",
      },
    ],
  },
  {
    band: 6,
    slug: "band-6",
    title: "An overview and a clear progression",
    blurb:
      "Information is arranged so the reader can follow it, with a clear overall progression. A Task 1 overview is there, and the Task 2 position is clear, though some ideas are not fully developed. Linking words are used well but can feel mechanical.",
    goal: "Give the overview its own paragraph, select the key figures instead of listing them all, and give each Task 2 body paragraph one main idea with an explanation and a specific example.",
    paragraphs: {
      "t1-intro": {
        frame: ["Paraphrase: The [line graph] illustrates [the proportion of …] in [place] between [year] and [year]."],
        example:
          "The line graph illustrates the proportion of households in a particular country that owned a car, a home computer and a mobile phone between 2000 and 2020.",
        why: "Changes the task's words with synonyms (shows to illustrates, percentage to proportion), so the introduction is in your own language.",
        avoid: "Adding the overview to the end of the introduction sentence. Keep it separate so the examiner can find it.",
      },
      "t1-overview": {
        frame: [
          "Overall trend: Overall, [all / most items] [increased / decreased] over the period.",
          "Main feature: [Items A and B] saw the most [dramatic growth / sharp fall], while [item C] [rose only slightly / remained stable].",
        ],
        example:
          "Overall, ownership of all three items increased over the period. Mobile phones and computers saw the most dramatic growth, while car ownership rose only slightly.",
        why: "Starts with Overall, so the examiner can see the overview at once, and names the main trends without numbers.",
        avoid: "An overview that only repeats the introduction (\"Overall, the graph shows three items\").",
      },
      "t1-body1": {
        frame: [
          "Start and change: In [year], just [figure] of [group] had [item A], but this figure rose [rapidly] to [figure] by [year].",
          "Later change: After that, [the increase slowed], and the figure reached [figure] in [year].",
          "Similar item: Similarly, [item B] grew from [figure] to [figure] between [year] and [year], and then it [remained stable] at around [figure].",
        ],
        example:
          "In 2000, just 15% of households had a mobile phone, but this figure rose rapidly to 80% by 2010. After that, the increase slowed, and the figure reached 96% in 2020. Similarly, the percentage of homes with a computer grew from 25% to 78% between 2000 and 2015, and then it remained stable at around 80%.",
        why: "The two items that behave in the same way are grouped together, and similarly links them. Figures are selected: the start, the turning point and the end.",
        avoid: "Giving each item a separate paragraph, which hides the comparison between them.",
      },
      "t1-body2": {
        frame: [
          "Contrast: In contrast, [item C] changed very little.",
          "Figures: It stood at [figure] in [year] and increased gradually by about [amount] every [period], finishing at [figure].",
          "Result: As a result, [item C] was the most [common] item at the beginning of the period but the least [common] at the end.",
        ],
        example:
          "In contrast, car ownership changed very little. It stood at 60% in 2000 and increased gradually by about 2% every five years, finishing at 68%. As a result, cars were the most common item at the beginning of the period but the least common at the end.",
        why: "In contrast and as a result show how this paragraph relates to the one before, which gives the answer a clear overall progression.",
        avoid: "Using the same verb again and again (increased, increased, increased). Vary it: rose, grew, climbed, edged up.",
      },
      "t2-intro": {
        frame: [
          "Paraphrase: It is sometimes argued that [the statement in your own words].",
          "Position: I mostly agree with this view, because [main reason], although I believe that [condition].",
        ],
        example:
          "It is sometimes argued that every university student should be required to do a period of unpaid work experience before graduating. I mostly agree with this view, because work experience prepares young people for their careers, although I believe that students who cannot afford to work for free should receive some support.",
        why: "A clear position with a reason and a condition tells the reader what both body paragraphs will say.",
        avoid: "Writing \"I partly agree\" and then never explaining which part.",
      },
      "t2-body1": {
        frame: [
          "Topic sentence: The main reason why I support this idea is that [reason].",
          "Example: For example, [a specific person or situation] [what happens].",
          "Second point: In addition, [related point].",
          "Develop: If [situation], [result].",
        ],
        example:
          "The main reason why I support this idea is that work experience teaches practical skills that are difficult to learn in a classroom. For example, a business student who works in a real office for a few months learns how to communicate with colleagues, meet deadlines and solve problems. In addition, work experience helps students decide whether a career is right for them. If they discover that they do not enjoy the work, they still have time to change direction before they graduate.",
        why: "The topic sentence states the paragraph's one main idea. The example is specific, which is what makes an idea developed rather than just mentioned.",
        avoid: "An example that is too general (\"for example, many people think this\").",
      },
      "t2-body2": {
        frame: [
          "Other side: On the other hand, [the problem with the statement].",
          "Explain: [Group] often [situation], so they may not be able to [result].",
          "Second point: Furthermore, [another problem], such as [example].",
          "Answer it: For these reasons, [what should be done].",
        ],
        example:
          "On the other hand, making this work unpaid could cause problems. Students from poorer families often depend on part-time jobs to pay their living costs, so they may not be able to spend several months working without a salary. Furthermore, some employers might take advantage of the system and give students only simple tasks, such as making coffee or photocopying, instead of useful training. For these reasons, universities should check that placements are useful and offer grants to students who need them.",
        why: "The paragraph gives the limit on your position and ends with what should be done, so it still supports the opinion in your introduction.",
        avoid: "A body paragraph that argues the opposite of your position without saying how it fits your view.",
      },
      "t2-conclusion": {
        frame: [
          "Restate: In conclusion, I agree that [statement], since [two main reasons].",
          "Condition: However, it should be [organised] [how] so that [result].",
        ],
        example:
          "In conclusion, I agree that work experience should be a part of every degree, since it gives students valuable skills and helps them to choose a career. However, it should be organised carefully so that it is fair to all students.",
        why: "The conclusion sums up both body paragraphs in two sentences and matches the introduction.",
        avoid: "Ending with a question or a vague warning (\"Only time will tell\").",
      },
    },
    quiz: [
      {
        prompt: "Which overview would do most to lift a Task 1 answer to Band 6?",
        options: abc(
          "Overall, ownership of all three items increased, with the sharpest growth in mobile phones.",
          "Overall, the graph shows three items over twenty years.",
          "Overall, 96% of households had a mobile phone in 2020.",
          "Overall, the graph is very interesting.",
        ),
        answers: ["A"],
        hint: "An overview gives the main trends, not one figure.",
        why: "It names the overall trend and the main feature. The others repeat the introduction, give one figure, or give an opinion.",
      },
      {
        prompt: "Task: \"The chart shows the number of visitors to three museums between 2010 and 2020.\" Which introduction is best?",
        options: abc(
          "The bar chart illustrates how many people visited three museums from 2010 to 2020.",
          "The chart shows the number of visitors to three museums between 2010 and 2020.",
          "This chart is about museums.",
          "The bar chart illustrates that museums became more popular, which is good for culture.",
        ),
        answers: ["A"],
        hint: "Same meaning, your own words, nothing extra.",
        why: "It paraphrases every part of the task. The others copy it, leave information out, or add an opinion.",
      },
      {
        prompt: "Two lines on a graph rise in a similar way. How should you organise the body?",
        options: abc(
          "Describe both in the same paragraph and compare them",
          "Give each line its own paragraph",
          "Describe only the higher line",
          "Put all their figures in the overview",
        ),
        answers: ["A"],
        hint: "The task asks you to make comparisons.",
        why: "Grouping items that behave alike lets you compare them directly, which is what logical organisation means in Task 1.",
      },
      {
        prompt: "Which is the best topic sentence for a Task 2 body paragraph?",
        options: abc(
          "The main reason why I support this idea is that work experience teaches practical skills.",
          "There are many things to say about work experience.",
          "For example, my friend worked in a bank for a month.",
          "Work experience is a topic that many people talk about.",
        ),
        answers: ["A"],
        hint: "A topic sentence states the paragraph's main idea.",
        why: "It gives one clear idea that the rest of the paragraph can explain. The others are vague or start with an example.",
      },
      {
        prompt: "\"Phone ownership rose sharply. ___, car ownership changed very little.\" Which linker fits?",
        options: abc("In contrast", "Similarly", "As a result", "For example"),
        answers: ["A"],
        hint: "The two sentences describe opposite trends.",
        why: "In contrast introduces a different trend. Similarly needs a similar trend, and the other two show a result or an example.",
      },
      {
        prompt: "Your introduction says you mostly agree. What should your conclusion do?",
        options: abc(
          "Say that you mostly agree, and sum up why",
          "Switch to disagree, to show balance",
          "Introduce a new reason",
          "Avoid giving an opinion",
        ),
        answers: ["A"],
        hint: "A clear position stays the same from start to finish.",
        why: "The conclusion matches the introduction and sums up the body paragraphs. A changing position lowers Task Response.",
      },
    ],
  },
  {
    band: 7,
    slug: "band-7",
    title: "Main trends and a developed position",
    blurb:
      "Ideas are logically organised and the answer moves forward clearly throughout, with a clear central topic in each paragraph. The Task 1 overview presents the main trends; the Task 2 position is clear and developed. A range of linking devices is used, with some over- or under-use.",
    goal: "Make the overview compare the main trends, open every paragraph with a topic sentence that states its central idea, and extend Task 2 ideas with consequences (which means, in turn, as a result).",
    paragraphs: {
      "t1-intro": {
        frame: ["Paraphrase with a new structure: The [graph] compares [what], namely [items], in [place] over [a twenty-year period starting in year]."],
        example:
          "The line graph compares the percentage of households in one country that owned three items, namely a car, a home computer and a mobile phone, over a twenty-year period starting in 2000.",
        why: "Rewrites the task with a different structure, not only synonyms: a twenty-year period starting in 2000 instead of between 2000 and 2020.",
        avoid: "Overusing rare synonyms you are not sure of. Precise and natural is better than unusual.",
      },
      "t1-overview": {
        frame: [
          "Contrast the trends: Overall, while [item C] [changed little], [items A and B] [grew dramatically].",
          "Biggest result: As a result, [item A] went from being the [least common] to the [most common], whereas [item C] ended the period in [last place].",
        ],
        example:
          "Overall, while car ownership rose only slightly, the proportion of homes with a mobile phone or a computer grew dramatically. As a result, mobile phones went from being the least common item to the most common, whereas cars ended the period in last place.",
        why: "The overview compares trends in one sentence (while) and then gives the most important result. This is the clear overview of main trends that Band 7 needs.",
        avoid: "An overview that describes each item in turn without comparing them.",
      },
      "t1-body1": {
        frame: [
          "Topic sentence: [Item A] saw the most striking [growth].",
          "Detail: Only [figure] of [group] had one in [year], but this figure [more than tripled] to [figure] within [period] and reached [figure] by [year].",
          "Change of pace: Growth then slowed, with [ownership] levelling off at [figure] in [year].",
          "Similar pattern: [Item B] followed a similar but less dramatic pattern, climbing from [figure] to [figure] in [year] before stabilising at [figure].",
        ],
        example:
          "Mobile phones saw the most striking growth. Only 15% of households had one in 2000, but this figure more than tripled to 50% within five years and reached 80% by 2010. Growth then slowed, with ownership levelling off at 96% in 2020. Computer ownership followed a similar but less dramatic pattern, climbing from a quarter of households to 78% in 2015 before stabilising at 80%.",
        why: "The topic sentence gives the paragraph's central idea before any number. Figures are compared (more than tripled, a quarter), not only listed.",
        avoid: "Starting the paragraph with a number. Lead with the point that the numbers prove.",
      },
      "t1-body2": {
        frame: [
          "Topic sentence: [Item C], by contrast, was relatively stable throughout.",
          "Detail: At [figure], it was the highest of the [three] figures in [year], yet it increased by only [amount] over [period], to [figure].",
          "Key comparison: [Item B] overtook [item C] at some point between [year] and [year], while [item A] had already done so by [year].",
        ],
        example:
          "Car ownership, by contrast, was relatively stable throughout. At 60%, it was the highest of the three figures in 2000, yet it increased by only eight percentage points over the next two decades, to 68%. Computers overtook cars at some point between 2010 and 2015, while mobile phones had already done so by 2010.",
        why: "The last sentence ties the two body paragraphs together by showing when the lines crossed, a key feature that a Band 7 answer picks out.",
        avoid: "Writing \"percent\" when you mean percentage points. A rise from 60% to 68% is eight percentage points.",
      },
      "t2-intro": {
        frame: [
          "Frame the issue: Whether [issue] is a question that divides opinion.",
          "Position with a limit: In my view, [what you accept], but [what you reject], so [your conclusion].",
        ],
        example:
          "Whether universities should make unpaid work placements compulsory is a question that divides opinion. In my view, a period of work experience would benefit almost every student, but making it unpaid would exclude those from less wealthy backgrounds, so the requirement should come with financial support.",
        why: "The position is precise: it says which part of the statement you accept and which part you do not, and both body paragraphs follow from it.",
        avoid: "A position so careful that it is unclear (\"there are good and bad points\").",
      },
      "t2-body1": {
        frame: [
          "Topic sentence: The strongest argument for [proposal] is that it [central benefit].",
          "Explain the gap: Many [people] [have X] but [lack Y].",
          "Develop: [Proposal] gives them [benefit], which in turn [consequence].",
          "Second angle: It can also [second benefit]: [specific example].",
        ],
        example:
          "The strongest argument for compulsory work experience is that it bridges the gap between academic study and employment. Many graduates have a good theoretical understanding of their subject but have never had to manage their time, take instructions from a supervisor or work with clients. A placement of even two or three months gives them these skills, which in turn makes them far more attractive to employers. It can also save students from an expensive mistake: someone who discovers during a placement that accounting does not suit them can still choose a different career path.",
        why: "One central idea, developed in steps: the problem, how the proposal solves it, and a consequence (which in turn). A colon introduces a specific example.",
        avoid: "A linker at the start of every sentence. Linking inside sentences (which, so, but) reads more naturally.",
      },
      "t2-body2": {
        frame: [
          "Turn: However, [the specific part of the statement] is where the proposal becomes problematic.",
          "Effect: [Group] would effectively [consequence], and many would [result].",
          "Second problem: There is also a risk that [problem].",
          "Way forward: If [the scheme] is to be fair, [condition].",
        ],
        example:
          "However, the word \"unpaid\" is where the proposal becomes problematic. Students who rely on part-time jobs to cover rent and food would effectively be asked to choose between their degree and their income, and many would end up in debt. There is also a risk that some companies would treat placement students as free labour rather than trainees. If the scheme is to be fair, universities would need to approve each placement and provide grants for students who cannot afford to work without pay.",
        why: "It opens by naming exactly which part of the statement is the problem, so the paragraph supports the limited position in the introduction.",
        avoid: "Mixing advantages and disadvantages in the same paragraph.",
      },
      "t2-conclusion": {
        frame: [
          "Restate: In conclusion, I largely agree that [statement], as [main benefit].",
          "Condition: Nevertheless, it should only [happen] if [conditions].",
        ],
        example:
          "In conclusion, I largely agree that work experience should be part of every degree, as its practical benefits are considerable. Nevertheless, it should only become compulsory if universities ensure that placements are worthwhile and that no student is excluded for financial reasons.",
        why: "The conclusion restates the qualified position exactly, which keeps the position clear throughout.",
        avoid: "Copying your introduction sentence for sentence. Restate the position in new words.",
      },
    },
    quiz: [
      {
        prompt: "Which Task 1 overview compares the main trends?",
        options: abc(
          "Overall, while car ownership rose only slightly, phone and computer ownership grew dramatically.",
          "Overall, car ownership rose. Phone ownership rose. Computer ownership rose.",
          "Overall, phone ownership reached 96% in 2020.",
          "Overall, there are some changes in the graph.",
        ),
        answers: ["A"],
        hint: "Look for a sentence that sets one trend against another.",
        why: "While compares a slow trend with a fast one in a single sentence. The others list, give one figure or say nothing specific.",
      },
      {
        prompt: "Ownership rose from 60% to 68%. Which description is accurate?",
        options: abc(
          "It rose by eight percentage points.",
          "It rose by eight percent.",
          "It rose by 68%.",
          "It nearly doubled.",
        ),
        answers: ["A"],
        hint: "Both figures are already percentages.",
        why: "The difference between two percentages is measured in percentage points. In relative terms, 8 out of 60 is a rise of about 13%.",
      },
      {
        prompt: "What does every paragraph of a Band 7 answer need?",
        options: abc(
          "A clear central topic",
          "At least five linking words",
          "At least one rare word",
          "A number in every sentence",
        ),
        answers: ["A"],
        hint: "Think about Coherence and Cohesion, not vocabulary.",
        why: "A clear central topic in each paragraph is part of the Band 7 description. More linkers or rare words do not make a paragraph coherent.",
      },
      {
        prompt: "Which sentence extends an idea with a consequence?",
        options: abc(
          "A placement gives them these skills, which in turn makes them more attractive to employers.",
          "A placement gives them these skills. Also, it is good.",
          "A placement gives them skills, and many students do placements.",
          "Placements are common in many countries.",
        ),
        answers: ["A"],
        hint: "Look for a result of the idea, not just another idea.",
        why: "Which in turn adds a consequence, so the idea is extended. The others add a separate or vague point.",
      },
      {
        prompt: "Which Task 2 position is clearest?",
        options: abc(
          "Work experience would benefit almost every student, but it should not be unpaid.",
          "There are good points and bad points about work experience.",
          "Work experience is an important issue in today's society.",
          "Some people agree with this and some people disagree.",
        ),
        answers: ["A"],
        hint: "Which one tells you what the writer thinks?",
        why: "It accepts one part of the statement and rejects another. The others describe the debate without taking a position.",
      },
      {
        prompt: "Which is the best first sentence for a Task 1 body paragraph?",
        options: abc(
          "Mobile phones saw the most striking growth.",
          "15% of households had a mobile phone in 2000.",
          "Firstly, let's look at the numbers.",
          "There are many numbers in the graph.",
        ),
        answers: ["A"],
        hint: "A topic sentence gives the point before the numbers.",
        why: "It states the paragraph's central idea, and the figures that follow prove it. The others start with a number or say nothing.",
      },
    ],
  },
  {
    band: 8,
    slug: "band-8",
    title: "Skilful paragraphing and well-chosen detail",
    blurb:
      "Ideas are sequenced logically and every part of cohesion is well managed, with paragraphs used well. Task 1 key features are clearly presented and illustrated. In Task 2, ideas are relevant, well extended and supported.",
    goal: "Choose details that prove your point, and let ideas link through reference (this figure, these abilities, such a policy) rather than through extra linking words.",
    paragraphs: {
      "t1-intro": {
        frame: ["Concise paraphrase: The graph charts [changes in what] in [place] at [interval] between [year] and [year]."],
        example:
          "The graph charts changes in household ownership of cars, home computers and mobile phones in one country at five-year intervals between 2000 and 2020.",
        why: "Short and exact: the measure, the place and the time interval in one sentence, which leaves more words for analysis.",
        avoid: "Padding the introduction to reach 150 words. Extra words belong in the body.",
      },
      "t1-overview": {
        frame: [
          "Most notable feature: The most notable feature is [main pattern]: [A and B] [rose steeply], whereas [C] [edged up only gradually].",
          "Big picture: Consequently, [what this means overall, for example the ranking was reversed].",
        ],
        example:
          "The most notable feature is the rapid spread of digital devices: mobile phone and computer ownership rose steeply, whereas car ownership edged up only gradually. Consequently, the ranking of the three items was almost completely reversed by the end of the period.",
        why: "The colon lets one sentence state the main feature and then prove it. The second sentence gives the result an examiner should notice, with no numbers.",
        avoid: "Calling something the most notable feature when it is a small detail.",
      },
      "t1-body1": {
        frame: [
          "Topic with figures: [Item A] went from being the [least widely owned] item, at [figure] in [year], to the [most widely owned], at [figure] in [year].",
          "Phases: Most of this growth took place in [period], during which the figure [rose more than fivefold], to [figure]; thereafter, it increased only modestly.",
          "Qualified comparison: [Item B] followed a similar trajectory, if less steeply: [detail], after which it remained virtually unchanged.",
        ],
        example:
          "Mobile phones went from being the least widely owned item, at 15% of households in 2000, to the most widely owned, at 96% in 2020. Most of this growth took place in the first decade, during which the figure rose more than fivefold, to 80%; thereafter, it increased only modestly. Computers followed a similar trajectory, if less steeply: ownership more than tripled from 25% to 78% by 2015, after which it remained virtually unchanged.",
        why: "Figures are grouped into phases (most of this growth, thereafter), so the reader sees the shape of the line rather than a list. If less steeply qualifies the comparison precisely.",
        avoid: "Using a semicolon or colon where a full stop is clearer. Use them only where the two parts are closely linked.",
      },
      "t1-body2": {
        frame: [
          "Topic sentence: [Item C], meanwhile, showed little variation, rising steadily from [figure] to [figure] over [period].",
          "Turning points: Although this was the highest figure in [year], it was overtaken first by [A], [when], and then by [B], [when], leaving [C] as the [least common] in [year].",
        ],
        example:
          "Car ownership, meanwhile, showed little variation, rising steadily from 60% to 68% over the two decades. Although this was the highest figure in 2000, it was overtaken first by mobile phones, before 2010, and then by computers, between 2010 and 2015, leaving cars as the least common of the three items in 2020.",
        why: "Meanwhile links the paragraphs without a heavy linker. The final sentence tracks both overtakes in order, which completes the comparison.",
        avoid: "Adding a Task 1 conclusion that repeats the overview. It is not needed.",
      },
      "t2-intro": {
        frame: [
          "Context: The idea that [statement] has gained support as [why it is discussed now].",
          "Nuanced position: While I agree that [what you accept], I would argue that [what you reject] would [consequence].",
        ],
        example:
          "The idea that every undergraduate should complete a period of unpaid work before graduating has gained support as employers increasingly complain that graduates lack practical skills. While I agree that work experience should be a standard part of higher education, I would argue that requiring students to do it without pay would undermine the very fairness that universities should protect.",
        why: "It opens with why the issue matters now, then gives a position that is both clear and nuanced in one complex sentence.",
        avoid: "A context sentence that could fit any essay (\"In today's world, technology is everywhere\").",
      },
      "t2-body1": {
        frame: [
          "Topic sentence: There is a compelling case for [proposal].",
          "Explain by contrast: [What study does], however [quality], rarely [what it lacks], yet these are precisely [what employers value].",
          "Claim: [Proposal] develops them in a way that no [alternative] can.",
          "Second benefit: Just as importantly, it allows [people] to [benefit]; [a vivid comparison].",
        ],
        example:
          "There is a compelling case for making work placements part of every degree. Academic study, however rigorous, rarely requires students to negotiate with a client, prioritise competing deadlines or accept criticism from a manager, yet these are precisely the abilities that employers value most. A placement develops them in a way that no seminar can. Just as importantly, it allows students to test their career plans before committing to them; discovering at twenty that one dislikes laboratory work is far less costly than discovering it at thirty.",
        why: "Reference words (these, them) carry the ideas from one sentence to the next, so cohesion is managed without stacking linkers. The final comparison makes the point memorable.",
        avoid: "Vague support. A specific action (negotiate with a client) is more convincing than \"learn many skills\".",
      },
      "t2-body2": {
        frame: [
          "Concession: That said, [the specific part] is difficult to justify.",
          "Chain of consequences: For [group], [situation] could mean [result], so a measure intended to [aim] would, in practice, [opposite result].",
          "Second problem: It would also [problem].",
          "Solution: These problems could be avoided if [solution].",
        ],
        example:
          "That said, the requirement that this work be unpaid is difficult to justify. For students who fund their studies through part-time jobs, several months without income could mean taking on considerable debt or even abandoning their course, so a measure intended to improve employability would, in practice, favour those who are already advantaged. It would also hand employers a steady supply of free labour with little obligation to provide genuine training. These problems could be avoided if placements were paid, or at least funded through university bursaries, and if each one were assessed against clear learning goals.",
        why: "The paragraph follows a logical chain from cause to consequence to solution, and reaches a striking result: a measure meant to help that does the opposite.",
        avoid: "Making the other side weak on purpose. A fair, well-supported counter-argument shows a well-developed response.",
      },
      "t2-conclusion": {
        frame: [
          "Restate: To conclude, [proposal] offers benefits that justify [what you accept].",
          "Condition and stakes: However, unless [condition], such a policy would [negative result] rather than [intended result].",
        ],
        example:
          "To conclude, work experience offers benefits that justify making it a compulsory part of university education. However, unless students are paid or financially supported during their placements, such a policy would widen inequality rather than reduce it.",
        why: "Unless and rather than state the condition and what is at stake, so the final sentence sums up the whole argument.",
        avoid: "Hedging the conclusion so much that the position becomes unclear.",
      },
    },
    quiz: [
      {
        prompt: "Which sentence links ideas through reference instead of a linking word?",
        options: abc(
          "Employers value teamwork and time management, and a placement develops these abilities.",
          "Employers value teamwork. Moreover, a placement develops teamwork.",
          "Firstly, employers value teamwork. Secondly, placements help.",
          "Employers value teamwork. Furthermore, in addition, placements help.",
        ),
        answers: ["A"],
        hint: "Look for a word that points back to something already said.",
        why: "These abilities refers back to teamwork and time management, so the ideas connect without an added linker.",
      },
      {
        prompt: "\"Computers followed a similar trajectory, if less steeply.\" What does \"if less steeply\" do?",
        options: abc(
          "It qualifies the comparison: the pattern is similar, but the rise is less sharp",
          "It gives a condition for the rise",
          "It shows that the rise happened later",
          "It introduces a new item",
        ),
        answers: ["A"],
        hint: "Here if does not mean a condition.",
        why: "If + adjective or adverb adds a small limit to what was just said. It makes a comparison precise.",
      },
      {
        prompt: "Which detail best supports the overview \"the ranking was almost completely reversed\"?",
        options: abc(
          "Cars were the most owned item in 2000 but the least owned in 2020.",
          "Car ownership rose by eight points.",
          "Phone ownership was 50% in 2005.",
          "Computer ownership was stable after 2015.",
        ),
        answers: ["A"],
        hint: "A ranking is about which item is first and last.",
        why: "It shows the order of the items changing from start to end, which is exactly what the overview claims.",
      },
      {
        prompt: "Which counter-argument would impress an examiner most?",
        options: abc(
          "A fair, well-supported problem with the proposal, followed by a solution",
          "A weak argument that is easy to reject",
          "Three problems, with one short sentence each",
          "A problem that is not related to the question",
        ),
        answers: ["A"],
        hint: "Band 8 ideas are relevant, extended and supported.",
        why: "A fair counter-argument that is developed and answered shows a well-developed response. A weak or listed one does not.",
      },
      {
        prompt: "Which is the best opening sentence for a Task 2 introduction?",
        options: abc(
          "Compulsory placements have gained support as employers complain that graduates lack practical skills.",
          "In today's world, education is more important than ever before.",
          "It is an undeniable fact that this is a controversial topic.",
          "Since the dawn of time, people have worked.",
        ),
        answers: ["A"],
        hint: "Which one could only belong to this essay?",
        why: "It gives real context for this question. The others are memorised openings that could fit any essay, and examiners ignore them.",
      },
      {
        prompt: "Does a Task 1 answer need a conclusion paragraph?",
        options: abc(
          "No: the overview already sums up the main features",
          "Yes, with your opinion on the data",
          "Yes, with reasons for the changes",
          "Yes, with a prediction for the future",
        ),
        answers: ["A"],
        hint: "Task 1 describes. What does a summary add if the overview is there?",
        why: "The overview does the summing up. Opinions, reasons and predictions are not in the chart, so they do not belong in Task 1.",
      },
    ],
  },
  {
    band: 9,
    slug: "band-9",
    title: "Seamless and fully developed",
    blurb:
      "Cohesion is so natural that it attracts no attention, and paragraphs are skilfully managed. Task 1 fully meets the task with a clear, well-chosen overview; Task 2 is a fully developed response with a clear position and well-supported, extended ideas.",
    goal: "Open each paragraph with its point, let sentences flow through ideas rather than linkers, and land the conclusion in one clear sentence. At this level a template is a way of thinking, not a set of words.",
    paragraphs: {
      "t1-intro": {
        frame: ["Precise paraphrase: The [graph] tracks [measure] in [place], measured [interval] from [year] to [year]."],
        example:
          "The line graph tracks the proportion of households in one country that owned a car, a home computer and a mobile phone, measured every five years from 2000 to 2020.",
        why: "Every word is exact: tracks suits a line over time, and measured every five years says where the data points are. No word is there just to sound formal.",
        avoid: "Trying to make the introduction impressive. It is the least important paragraph.",
      },
      "t1-overview": {
        frame: [
          "Main point first: What stands out is how [main change], while [contrast].",
          "Consequence: The [ranking / pattern] was therefore [reversed]: [the reversal, without numbers].",
        ],
        example:
          "What stands out is how quickly the two digital devices became near-universal, while car ownership barely moved. The order of the three items was therefore reversed: cars, initially the most widely owned, ended the period in last place, and mobile phones rose from last to first.",
        why: "A what-clause puts the main point first, and therefore links the two sentences through logic. The overview alone tells a reader the whole story of the graph.",
        avoid: "Anything in the overview that the body paragraphs do not support.",
      },
      "t1-body1": {
        frame: [
          "Topic sentence: The rise of [item A] was the most dramatic.",
          "The story in figures: [Owned by] just [figure] in [year], [A] [were found in half of all homes] [five years later] and in [four out of five] by [year].",
          "Read the shape: Growth inevitably slowed as ownership approached saturation, reaching [figure] in [year].",
          "Comparison: [Item B] followed a comparable, if gentler, path, [detail].",
        ],
        example:
          "The rise of the mobile phone was the most dramatic. Owned by just 15% of households in 2000, phones were found in half of all homes five years later and in four out of five by 2010. Growth inevitably slowed as ownership approached saturation, reaching 96% in 2020. Computers followed a comparable, if gentler, path, climbing from 25% to 78% by 2015 before levelling off at 80%.",
        why: "Figures are expressed in varied ways (half of all homes, four out of five) and woven into a story. Saturation explains the shape of the line from the data itself, not from outside knowledge.",
        avoid: "Giving causes the chart does not show, such as cheaper phones. That is speculation, not description.",
      },
      "t1-body2": {
        frame: [
          "Topic sentence with data: [Item C], by comparison, rose by a modest [amount] across the whole period, from [figure] to [figure].",
          "Pace: It increased by roughly [amount] every [period].",
          "Link to the overview: This steady but slow growth meant that [C] was overtaken by [A] [when] and by [B] [when].",
        ],
        example:
          "Car ownership, by comparison, rose by a modest eight percentage points across the whole period, from 60% to 68%, increasing by roughly two points every five years. This steady but slow growth meant that cars were overtaken by mobile phones in the second half of the 2000s and by computers between 2010 and 2015.",
        why: "This steady but slow growth sums up the paragraph and connects it back to the overview's main point about the reversed order.",
        avoid: "Ending on a minor detail. Finish each paragraph on the point that matters most.",
      },
      "t2-intro": {
        frame: [
          "Context: [Who] [is under growing pressure to aim], and [proposal] is one proposed response.",
          "Position: I strongly support [what you accept]; what I reject is [what you reject], since [precise reason].",
        ],
        example:
          "Universities are under growing pressure to show that their graduates are ready for work, and compulsory work placements are one proposed response. I strongly support the principle of making work experience part of every degree; what I reject is the assumption that it should be unpaid, since that condition would turn an opportunity into a privilege.",
        why: "The semicolon and the what-clause separate the two halves of the position sharply, so the reader knows exactly what will be argued.",
        avoid: "A position that is clever but unclear. Clarity always comes first.",
      },
      "t2-body1": {
        frame: [
          "Topic sentence: The case for [proposal] rests on [central idea].",
          "Show the gap: [Study] can teach [X], but it seldom teaches [Y].",
          "Develop: These are learned by [method], and [proposal] provides exactly that.",
          "Extra value: It also offers something less tangible but equally valuable: [benefit].",
        ],
        example:
          "The case for placements rests on the limits of classroom learning. A degree can teach a student to analyse a balance sheet or design an experiment, but it seldom teaches them to manage a client's expectations, work to someone else's deadline or recover from a mistake in front of colleagues. These are learned by doing, and a placement of a few months provides exactly that. It also offers something less tangible but equally valuable: the chance to discover, before graduation rather than after, whether a chosen career actually suits them.",
        why: "Each sentence picks up from the one before (these, exactly that, also), so the paragraph reads as one developed argument.",
        avoid: "Listing benefits with firstly, secondly and thirdly inside one paragraph.",
      },
      "t2-body2": {
        frame: [
          "Turn: [The specific part], however, would undermine [its purpose].",
          "Consequence: [Group] would face [a stark choice], and the predictable result is that [result].",
          "Big picture: Far from [intended aim], the policy would [opposite].",
          "Alternative: A fairer model would [solution].",
        ],
        example:
          "Making such placements unpaid, however, would undermine their purpose. Students who support themselves through part-time work would face a stark choice between income and qualification, and the predictable result is that the most valuable placements, often in expensive cities, would go to those who can afford to work for nothing. Far from improving social mobility, the policy would entrench existing advantages. A fairer model would require employers to pay at least a modest wage, with universities subsidising placements in sectors, such as charities, that cannot afford to do so.",
        why: "However sits inside the sentence, which sounds natural. Far from shows the policy defeating its own aim: the idea is fully extended.",
        avoid: "Ending a counter-argument without saying what should happen instead.",
      },
      "t2-conclusion": {
        frame: [
          "Restate in brief: In short, [proposal] deserves [what you accept], but only on terms that [condition].",
          "Final line: [One short sentence that sums up the argument in a fresh way.]",
        ],
        example:
          "In short, work experience deserves a place in every degree, but only on terms that every student can accept. A compulsory placement that only some can afford is not a requirement; it is a filter.",
        why: "Two short sentences. The final line restates the whole position in a fresh way, which works only because it follows naturally from this essay.",
        avoid: "A memorised \"clever\" ending. If the last line could fit any essay, cut it.",
      },
    },
    quiz: [
      {
        prompt: "At Band 9, cohesion \"attracts no attention\". Which sentence fits that best?",
        options: abc(
          "This steady but slow growth meant that cars were overtaken by both devices.",
          "Furthermore, moreover, cars grew slowly, and therefore they were overtaken.",
          "Firstly, cars grew. Secondly, they were overtaken.",
          "In addition to this, it is also worth noting that cars were overtaken.",
        ),
        answers: ["A"],
        hint: "Which sentence links through meaning, not through linkers?",
        why: "This steady but slow growth refers back to the last point and leads into the next one, so the link is invisible. The others pile up linkers.",
      },
      {
        prompt: "Which phrase accurately describes 50% of households?",
        options: abc("half of all homes", "most homes", "a small minority of homes", "nearly all homes"),
        answers: ["A"],
        hint: "Varied wording must still be exact.",
        why: "Half is exactly 50%. Most suggests more than half, and the other two are far from 50%.",
      },
      {
        prompt: "A student writes: \"Phone ownership grew because phones became cheaper.\" Why does this lose marks in Task 1?",
        options: abc(
          "It gives a cause that the chart does not show",
          "It uses the wrong tense",
          "It is too short",
          "It has no linking word",
        ),
        answers: ["A"],
        hint: "What information does the chart actually give?",
        why: "Task 1 reports what the data shows. A cause from outside the chart is speculation, which takes words away from the key features.",
      },
      {
        prompt: "What is the right way to use a paragraph template?",
        options: abc(
          "As a plan of moves, written in your own words for each task",
          "As memorised sentences copied into every answer",
          "As a list of advanced words to include",
          "As a fixed word count for each paragraph",
        ),
        answers: ["A"],
        hint: "Examiners can spot memorised language.",
        why: "A template tells you what each sentence should do. Memorised wording is not counted as evidence of your own language and can lower your band.",
      },
      {
        prompt: "Which final sentence of a Task 2 conclusion works best?",
        options: abc(
          "A compulsory placement that only some can afford is not a requirement; it is a filter.",
          "Only time will tell what the future holds.",
          "This is a very complex issue with many sides.",
          "In the end, everyone must decide for themselves.",
        ),
        answers: ["A"],
        hint: "Which one could only end this essay?",
        why: "It restates the essay's position in a fresh way. The others are general lines that could end any essay and say nothing.",
      },
      {
        prompt: "\"Making such placements unpaid, however, would undermine their purpose.\" Why is however in the middle?",
        options: abc(
          "It keeps the topic at the start of the sentence and reads more naturally",
          "Because however can never start a sentence",
          "To make the sentence longer",
          "Because the sentence is a conditional",
        ),
        answers: ["A"],
        hint: "However can start a sentence too. What does moving it change?",
        why: "Putting the topic first and the linker after it is a natural way to signal a contrast without drawing attention to the linker.",
      },
    ],
  },
];

/** Habits that make templates backfire, shown on the hub. */
export const TEMPLATE_TRAPS: string[] = [
  "Memorising whole sentences. Examiners recognise memorised language and do not count it as yours. Learn the moves, then write your own sentences each time.",
  "Copying the task in your introduction. Copied words do not count towards the word limit.",
  "Task 1: leaving out the overview, or hiding it in the middle of the numbers. Start it with Overall so the examiner can find it.",
  "Task 1: giving reasons, opinions or predictions. Report only what the chart shows.",
  "Task 2: a position that is unclear, or that changes between the introduction and the conclusion.",
  "Starting every sentence with a linker (Firstly, Moreover, Furthermore). Linking this often feels mechanical and keeps Coherence and Cohesion at Band 6.",
  "A new idea or example in the conclusion. If it matters, it belongs in a body paragraph.",
];

/**
 * Quiz items are written with the answer first; this moves each answer to a set position,
 * so answers are spread across A to D and students cannot guess from the pattern.
 */
function spreadAnswer(item: DrillItem, pos: number): DrillItem {
  const opts = item.options ?? [];
  const correct = opts.find((o) => o.value === item.answers[0]);
  if (!correct) return item;
  const others = opts.filter((o) => o !== correct);
  const at = pos % opts.length;
  const labels = [...others.slice(0, at), correct, ...others.slice(at)].map((o) => o.label);
  return { ...item, options: abc(...labels), answers: ["ABCD"[at]] };
}

const ORDER = [1, 3, 0, 2, 2, 0, 3, 1];

export const TEMPLATE_LEVELS: TemplateLevel[] = LEVELS.map((l, li) => ({
  ...l,
  quiz: l.quiz.map((q, qi) => spreadAnswer(q, ORDER[(li * 3 + qi) % ORDER.length])),
}));

export const getTemplateLevel = (slug: string) => TEMPLATE_LEVELS.find((l) => l.slug === slug);

/** Progress key for a band's quiz, saved with the lesson level sets so it syncs to the account. */
export const templateQuizKey = (slug: string) => `templates-${slug}`;

export const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/** The whole model answer for one task at one band, paragraph by paragraph. */
export const modelAnswer = (level: TemplateLevel, task: 1 | 2) => partsFor(task).map((p) => level.paragraphs[p.id].example);
