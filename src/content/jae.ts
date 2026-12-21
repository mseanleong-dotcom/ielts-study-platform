import type { DrillItem, Option } from "./types";
import { JAE_EXTRA_OPEN, JAE_EXTRA_SETS } from "./jae-sets";
import { spreadAnswers } from "./jae-spread";

/**
 * JAE English (Macau Four-Universities Joint Admission Examination, paper JE01).
 *
 * A learning path only: lessons and checked practice with explanations. There is no score,
 * band or mark, and nothing here feeds the IELTS placement, levels, advice or band logic.
 * Every passage and question is original: never copy a past paper.
 *
 * Paper format from the official 2026 syllabus and the 2025 paper (MPU site, checked 2026-12-20).
 */

export type JaeSection = "language" | "reading" | "writing";

export const JAE_SECTIONS: Record<JaeSection, { name: string; marks: number }> = {
  language: { name: "Section 1: Language Use", marks: 40 },
  reading: { name: "Section 2: Reading Comprehension", marks: 30 },
  writing: { name: "Section 3: Writing", marks: 30 },
};

/** One row of the paper overview. */
export type JaePaperPart = { section: JaeSection; part: string; what: string; marks: string; level: string; unit: string };

export const JAE_PAPER: JaePaperPart[] = [
  { section: "language", part: "Part A: Vocabulary and grammar in context", what: "15 gaps in 4 to 7 short texts (chats, notices, emails, adverts). Choose A to D.", marks: "15", level: "A2 to B1", unit: "vocabulary-grammar" },
  { section: "language", part: "Part B: Cloze passage or Spotting errors", what: "One or the other each year, 10 items. Cloze: a 150 to 250 word text with 10 gaps. Spotting errors: 10 underlined parts to keep (NO CHANGE) or fix.", marks: "15", level: "A2 to B2", unit: "cloze" },
  { section: "language", part: "Part C: Joining sentences", what: "5 pairs of sentences from one paragraph. Choose the version that joins each pair correctly and logically.", marks: "10", level: "B1 to B2", unit: "joining-sentences" },
  { section: "reading", part: "Part A: Everyday English", what: "5 questions on signs, notices and short messages. Choose A to D.", marks: "5", level: "A2 to B1", unit: "everyday-english" },
  { section: "reading", part: "Part B: Short passage", what: "5 multiple-choice questions on a 300 to 400 word passage.", marks: "7.5", level: "B1 to B2", unit: "reading-passages" },
  { section: "reading", part: "Part C: Long passage", what: "3 multiple-choice questions, a summary with 5 one-word gaps copied from the passage, and 2 open questions in your own words (4 marks each).", marks: "17.5", level: "B2 to C1", unit: "reading-passages" },
  { section: "writing", part: "Essay", what: "Choose one of three topics and write at least 200 words. Essay format, not a letter.", marks: "30", level: "B2 to C1", unit: "essay-writing" },
];

/** How Part B has alternated in recent papers (from the past papers, 2017 to 2025; 2019 not checked). */
export const JAE_PART_B_HISTORY = [
  { year: 2017, part: "Cloze" }, { year: 2018, part: "Spotting errors" }, { year: 2020, part: "Cloze" },
  { year: 2021, part: "Spotting errors" }, { year: 2022, part: "Spotting errors" }, { year: 2023, part: "Cloze" },
  { year: 2024, part: "Spotting errors" }, { year: 2025, part: "Spotting errors" },
];

export const JAE_FACTS = [
  "One paper, 2 hours, 100 marks.",
  "Multiple choice answers go on an answer sheet in pencil. The summary, open questions and essay are written in pen.",
  "Section 1 Part B is a cloze passage in some years and spotting errors in others, so practise both.",
  "The paper is usually in March. Check the date and rules on the official JAE site every year.",
];

/** A suggestion of ours, not an official rule. */
export const JAE_TIMING = [
  { part: "Section 1: Language Use", min: 35 },
  { part: "Section 2: Reading", min: 40 },
  { part: "Section 3: Writing (plan 5, write 30, check 5)", min: 40 },
  { part: "Final check of the answer sheet", min: 5 },
];

export const JAE_OFFICIAL = {
  syllabus: "https://www.mpu.edu.mo/cntfiles/upload/docs/admission_4schools/exam_paper/JE01_exam_syllabus2026.pdf",
  timetable: "https://www.mpu.edu.mo/en/4schools_examtimetable.php",
};

/**
 * A passage with markers: "[3]" is gap 3, shown as (3) ______, and "[[3|text]]" is underlined
 * part 3. Line breaks are kept.
 */
export type JaePassage = { title?: string; text: string };

export type JaeExercise = {
  /** Unique inside its unit. Progress is saved under jaeKey(unit, id). */
  id: string;
  /** Exercises with the same step are shown together on one step page. Defaults to the id. */
  step?: string;
  /** The step's name in the step bar, set on its first exercise. Defaults to Practice 1, 2 ... */
  stepName?: string;
  title: string;
  instructions: string;
  passage?: JaePassage;
  /** multiple_choice: each item has its own options, answered by letter. sentence_completion: typed words. */
  type: "multiple_choice" | "sentence_completion";
  wordLimit?: number;
  items: DrillItem[];
};

/** An open question: no checking, the student compares with a model answer. */
export type JaeOpenQuestion = {
  prompt: string;
  model: string;
  check: string[];
  /** The step (passage) it belongs to. Defaults to the unit's last practice step. */
  step?: string;
};

export type JaeUnit = {
  slug: string;
  name: string;
  section: JaeSection;
  /** CEFR range, from the syllabus. */
  level: string;
  /** One line for the unit's card. */
  summary: string;
  /** Where it sits in the paper. */
  inExam: string;
  what: string;
  steps: string[];
  /** Grammar and language points this part tests, each with a short example. */
  language: { point: string; example: string }[];
  example: { text: string; question: string; answer: string; why: string };
  trap: string;
  /** Essay unit: what each level of essay looks like, in our words. */
  levels?: { level: string; marks: string; looks: string }[];
  /** Essay unit: original practice topics in the style of the paper. */
  topics?: { type: string; topic: string }[];
  /** Extra reading for the essay unit: a model essay and the checklist. */
  model?: { title: string; essay: string; notes: string[] };
  checklist?: string[];
  exercises: JaeExercise[];
  open?: JaeOpenQuestion[];
  tip: string;
  /** An IELTS page that trains the same skill, for students preparing both exams. */
  bridge?: { href: string; label: string };
};

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const BASE_UNITS: JaeUnit[] = [
  {
    slug: "vocabulary-grammar",
    level: "A2 to B1",
    summary: "Choose the right word or form for gaps in short everyday texts.",
    name: "Vocabulary and grammar in context",
    section: "language",
    inExam: "Section 1, Part A · 15 gaps in short texts · 15 marks",
    what:
      "You read short everyday texts, such as a chat, a notice or an email, and choose the word or phrase that fits each gap. Each gap tests one grammar point or one word choice.",
    steps: [
      "Read the whole short text first, so you know who is writing, to whom, and when.",
      "Look at the words just before and after the gap. They usually decide the grammar (a time word, a subject, a preposition).",
      "Name what is being tested: tense, word form, preposition, linker or meaning.",
      "Cross out the options that break the grammar, then choose between the rest by meaning.",
      "Read the sentence again with your answer in it.",
    ],
    language: [
      { point: "Present perfect with yet, already, since, for", example: "I haven't finished my project yet." },
      { point: "First conditional: if + present, will + verb", example: "If it rains, we will stay inside." },
      { point: "Passive, including continuous forms", example: "The hall is being repainted this week." },
      { point: "-ed and -ing adjectives", example: "The film was boring, so I felt bored." },
      { point: "Indirect questions with whether or if", example: "Could you tell me whether the shop is open?" },
      { point: "Prepositions of time", example: "from Monday to Friday · on 3 March · in the evening" },
    ],
    example: {
      text: "Reminder: all library books must be returned [1] Friday, so that we can check them before the holiday.",
      question: "[1]  A since   B by   C until   D during",
      answer: "B",
      why: "By means no later than a time, which fits a deadline. Until is for something that continues up to a time (keep a book until Friday), and since and during do not fit a deadline.",
    },
    trap: "Choosing the option that sounds familiar without checking the time word. Yet, since and for usually need the present perfect, and last week or ago needs the past simple.",
    exercises: [
      {
        id: "set1",
        title: "Practice set 1: three short texts",
        instructions: "Read each text, then choose the best option for each gap.",
        passage: {
          text:
            "Text A: a chat\nMia: Are you coming to the basketball match tonight?\nLeo: I'd love to, but I [1] my history project yet. It's due tomorrow.\nMia: Oh no! How much is left?\nLeo: Only the conclusion. If I finish by seven, I [2] you at the stadium.\n\n" +
            "Text B: a notice\nLIBRARY NOTICE\nThe second-floor reading room will be closed [3] Monday 3 March to Friday 7 March while new lights [4]. Students who need a quiet place to study [5] use Room G04 on the ground floor.\n\n" +
            "Text C: an email\nDear Ms Chan,\nThank you for organising last week's trip to the science museum. The workshop on solar energy was the most [6] part of the day for many of us. I was especially [7] by the solar car race. Could you tell me [8] the museum runs courses in the summer?\nBest wishes,\nKelvin",
        },
        type: "multiple_choice",
        items: [
          { prompt: "Gap 1", options: abcd("haven't finished", "didn't finish", "don't finish", "wasn't finishing"), answers: ["A"], hint: "Look at the word yet at the end of the sentence.", why: "Yet with a negative needs the present perfect: the project is still not finished now." },
          { prompt: "Gap 2", options: abcd("meet", "will meet", "would meet", "met"), answers: ["B"], hint: "If + present simple (If I finish) is a real future plan.", why: "This is a first conditional: if + present simple, then will + verb." },
          { prompt: "Gap 3", options: abcd("since", "from", "during", "between"), answers: ["B"], hint: "Which word goes with to later in the sentence?", why: "From ... to ... gives the start and end of a period. Between would need and." },
          { prompt: "Gap 4", options: abcd("install", "are installing", "are being installed", "have installed"), answers: ["C"], hint: "Do the lights do the action, or does someone do it to them?", why: "The lights receive the action and it is happening during that week, so the present continuous passive fits." },
          { prompt: "Gap 5", options: abcd("may", "must to", "should to", "are able"), answers: ["A"], hint: "Modal verbs are followed by a verb with no to.", why: "May + verb gives permission. Must and should never take to, and are able needs to." },
          { prompt: "Gap 6", options: abcd("interest", "interested", "interesting", "interestingly"), answers: ["C"], hint: "The gap describes the workshop, not a person's feeling.", why: "An -ing adjective describes the thing that causes the feeling: an interesting workshop." },
          { prompt: "Gap 7", options: abcd("impressing", "impressed", "impressive", "impression"), answers: ["B"], hint: "After I was ... by, you need a feeling.", why: "An -ed adjective describes how a person feels: I was impressed by the race." },
          { prompt: "Gap 8", options: abcd("that", "whether", "what", "which"), answers: ["B"], hint: "The real question is a yes/no question: Does the museum run courses?", why: "A yes/no question inside another question uses whether (or if), with normal word order." },
        ],
      },
    ],
    tip: "Keep a list of the grammar points you get wrong. In this part the same few points come up again and again.",
    bridge: { href: "/vocabulary", label: "IELTS Vocabulary word banks" },
  },
  {
    slug: "cloze",
    level: "A2 to B2",
    summary: "Fill ten gaps in one passage, using grammar and meaning.",
    name: "Cloze passage",
    section: "language",
    inExam: "Section 1, Part B in some years (2017, 2020, 2023) · 10 gaps · 15 marks",
    what:
      "One longer text has ten gaps. Some gaps test grammar, such as relative pronouns and comparatives. Others test linkers and fixed phrases, so you need to follow the meaning of the whole passage.",
    steps: [
      "Read the whole passage once without stopping at the gaps, to get the main idea.",
      "For each gap, decide what kind of word is missing: a verb form, a linker, a preposition or part of a fixed phrase.",
      "For linkers, ask how the two ideas relate: adding, contrasting, giving a result or giving a reason.",
      "Check the punctuation: a comma before the gap often means a non-defining clause (which, not that).",
      "Read the full passage again at the end. It should sound natural from start to finish.",
    ],
    language: [
      { point: "Relative pronouns: which, who, where, whose; no that after a comma", example: "The market, which opens at six, is very busy." },
      { point: "Comparatives with than", example: "Street food is often cheaper than restaurant food." },
      { point: "Linkers: however, though, as a result, despite", example: "It was raining. As a result, the match was cancelled." },
      { point: "whether to report a yes/no idea", example: "They want to see whether people will buy it." },
      { point: "Fixed phrases", example: "take the chance · as a result · a taste of" },
    ],
    example: {
      text: "The new bus route is faster [1] the old one, and it stops right outside the school.",
      question: "[1]  A as   B then   C than   D that",
      answer: "C",
      why: "A comparative (faster) is followed by than. Then is about time, and as is used in as fast as.",
    },
    trap: "Choosing a linker by how formal it sounds. However, though and although all show contrast, but they sit in different places: although starts a clause, though can end one, and however usually needs a full stop or semicolon before it.",
    exercises: [
      {
        id: "set1",
        title: "Practice passage 1: Night markets",
        instructions: "Read the passage, then choose the best option for each gap.",
        passage: {
          title: "Night markets",
          text:
            "Night markets have become popular with both locals and tourists in many Asian cities. Unlike shopping malls, [1] often close in the early evening, these markets stay open until midnight. Visitors can [2] a wide range of street food, from grilled squid to egg tarts, usually at a much lower price [3] in a restaurant.\n" +
            "However, the markets are not only about food. Many young people [4] the chance to sell handmade jewellery, clothes and artwork. For them, a small stall is a low-cost way to find out [5] their products will sell before they open a shop.\n" +
            "Not everyone is happy, [6]. Residents who live nearby sometimes complain about noise and rubbish. As a [7], some city governments have introduced rules on opening hours and waste collection. Stall owners who break these rules [8] fined.\n" +
            "Despite these problems, night markets remain an important part of city life. They bring people together and give visitors a [9] of local culture that they cannot find [10] else.",
        },
        type: "multiple_choice",
        items: [
          { prompt: "Gap 1", options: abcd("that", "which", "who", "where"), answers: ["B"], hint: "There is a comma before the gap, and it refers to shopping malls (things).", why: "After a comma, use which for things. That cannot follow a comma, who is for people, and where is for places as locations." },
          { prompt: "Gap 2", options: abcd("taste", "tasting", "tasted", "to taste"), answers: ["A"], hint: "What form of the verb follows can?", why: "Can is followed by the base form of the verb." },
          { prompt: "Gap 3", options: abcd("as", "than", "then", "that"), answers: ["B"], hint: "Lower is a comparative.", why: "A comparative (a lower price) is followed by than." },
          { prompt: "Gap 4", options: abcd("take", "make", "do", "give"), answers: ["A"], hint: "Which verb forms a common phrase with the chance?", why: "Take the chance (to do something) is the fixed phrase." },
          { prompt: "Gap 5", options: abcd("whether", "what", "unless", "although"), answers: ["A"], hint: "Find out + a yes/no idea: Will the products sell?", why: "Whether introduces a yes/no idea after verbs like find out, decide and ask." },
          { prompt: "Gap 6", options: abcd("although", "though", "despite", "even"), answers: ["B"], hint: "The gap is at the end of the sentence.", why: "Though can end a sentence to show contrast. Although and despite must come before the idea they introduce." },
          { prompt: "Gap 7", options: abcd("result", "reason", "cause", "effect"), answers: ["A"], hint: "The rules come after the complaints.", why: "As a result introduces a consequence of what came before." },
          { prompt: "Gap 8", options: abcd("can", "are", "have", "being"), answers: ["B"], hint: "Fined is a past participle, so the verb is passive.", why: "The passive needs be + past participle: are fined. Can fined has no be." },
          { prompt: "Gap 9", options: abcd("taste", "tasty", "tasting", "tasted"), answers: ["A"], hint: "After a, you need a noun.", why: "A taste of something means a small experience of it. Tasty is an adjective." },
          { prompt: "Gap 10", options: abcd("anywhere", "somewhere", "nowhere", "everywhere"), answers: ["A"], hint: "The sentence already has cannot.", why: "In a negative sentence (cannot find), use anywhere. Nowhere would make a double negative." },
        ],
      },
    ],
    tip: "If two options both look possible, read the sentence before and after the gap. The passage around it usually rules one out.",
  },
  {
    slug: "spotting-errors",
    level: "A2 to B2",
    summary: "Keep or fix ten underlined parts of a passage.",
    name: "Spotting errors in context",
    section: "language",
    inExam: "Section 1, Part B in most recent years (2021, 2022, 2024, 2025) · 10 underlined parts · 15 marks",
    what:
      "A passage has ten underlined parts. Some are already correct, so you choose NO CHANGE. Others have one mistake, and you choose the option that fixes it. The passage must stay consistent in tense and meaning.",
    steps: [
      "Read the sentence, not just the underlined words. The mistake often depends on a word elsewhere in the sentence.",
      "Check the usual suspects: tense and time words, subject-verb agreement, word form, comparatives and confused words (whose and who's).",
      "Say the sentence to yourself with each option. Choose NO CHANGE only if the original is fully correct.",
      "Keep the tense of the passage: a story about last year stays in the past.",
    ],
    language: [
      { point: "Past simple with finished time (last year, ago)", example: "Last year my parents decided to move." },
      { point: "be used to + -ing (a habit) and used to + verb (the past)", example: "I'm used to getting up early. · I used to live in Taipa." },
      { point: "Gerund subjects take a singular verb", example: "Walking to school takes an hour." },
      { point: "Comparatives: earlier, not more earlier", example: "I arrive earlier than before." },
      { point: "because + clause, because of + noun", example: "because I cycle · because of the traffic" },
      { point: "whose (possession) and who's (who is)", example: "My friend, whose sister is a nurse, ..." },
    ],
    example: {
      text: "Every student in our class [have] a laptop.",
      question: "A NO CHANGE   B has   C having   D are having",
      answer: "B",
      why: "Every student is singular, so the verb is has.",
    },
    trap: "Choosing NO CHANGE because the underlined words look fine alone. Always read the whole sentence, because the error is often a clash with a time word or subject elsewhere.",
    exercises: [
      {
        id: "set1",
        title: "Practice passage 1: Why I started cycling to school",
        instructions: "Each underlined part is numbered. Choose A (NO CHANGE) if it is correct, or the option that fixes it.",
        passage: {
          title: "Why I started cycling to school",
          text:
            "Last year, my parents [[1|has decided]] to sell our second car. At first I was annoyed, because I [[2|used to]] being driven to school every morning. My school is about four kilometres from our flat, so walking there [[3|take]] almost an hour.\n" +
            "In the end, I borrowed my cousin's old bicycle. The first week was hard, but I soon [[4|got used to]] the hills. Now I arrive at school [[5|more earlier]] than before, and I feel more awake in class. I also save money [[6|because of]] I no longer need the bus.\n" +
            "Of course, cycling in a busy city can be dangerous. [[7|Wearing]] a helmet and bright clothes is essential. My friends, [[8|who's]] parents were worried at first, have now started cycling too.",
        },
        type: "multiple_choice",
        items: [
          { prompt: "1: has decided", options: abcd("NO CHANGE", "decided", "have decide", "deciding"), answers: ["B"], hint: "Look at the first two words of the sentence.", why: "Last year is a finished time, so the past simple decided is needed." },
          { prompt: "2: used to", options: abcd("NO CHANGE", "was used to", "use to", "am used to"), answers: ["B"], hint: "It is followed by being, an -ing form, and the story is in the past.", why: "Be used to + -ing means a habit you are familiar with. The story is in the past, so was used to." },
          { prompt: "3: take", options: abcd("NO CHANGE", "takes", "taking", "taken"), answers: ["B"], hint: "What is the subject of this verb?", why: "The subject walking there is a gerund, which is singular: walking takes." },
          { prompt: "4: got used to", options: abcd("NO CHANGE", "get use to", "used to", "got use to"), answers: ["A"], hint: "Is this a change that happened in the past?", why: "Got used to + noun means became familiar with something. It is correct here." },
          { prompt: "5: more earlier", options: abcd("NO CHANGE", "earliest", "earlier", "more early"), answers: ["C"], hint: "Short adjectives make the comparative with -er.", why: "Early becomes earlier. Never use more and -er together." },
          { prompt: "6: because of", options: abcd("NO CHANGE", "because", "due to", "despite"), answers: ["B"], hint: "What comes after the gap: a noun or a full clause with a verb?", why: "A clause (I no longer need the bus) follows because. Because of and due to are followed by a noun." },
          { prompt: "7: Wearing", options: abcd("NO CHANGE", "Wear", "To wearing", "Worn"), answers: ["A"], hint: "The verb of the sentence is is essential.", why: "A gerund can be the subject of a sentence: Wearing a helmet is essential." },
          { prompt: "8: who's", options: abcd("NO CHANGE", "whose", "who", "whom"), answers: ["B"], hint: "Who's means who is. Does that make sense here?", why: "The parents belong to my friends, so the possessive whose is needed." },
        ],
      },
    ],
    tip: "In the real paper, about a quarter to a third of the items are often correct. Do not be afraid to choose NO CHANGE when the sentence is right.",
  },
  {
    slug: "joining-sentences",
    level: "B1 to B2",
    summary: "Pick the correct, logical way to join two sentences.",
    name: "Joining sentences",
    section: "language",
    inExam: "Section 1, Part C · 5 pairs of sentences · 10 marks",
    what:
      "You see two sentences and four ways to join them. The right answer is correct in grammar and keeps the logical link between the ideas: cause, contrast, purpose, time or extra information.",
    steps: [
      "Before you look at the options, ask how the two ideas are related.",
      "Cross out options with grammar errors: two full sentences joined only by a comma, a relative pronoun plus an extra it or he, or the wrong relative pronoun.",
      "Cross out options that change the meaning, such as a contrast linker for two ideas that agree, or a cause that runs the wrong way.",
      "Check that the punctuation and tense still work in your choice.",
    ],
    language: [
      { point: "Relative clauses: who, which, whose (no extra pronoun)", example: "Mr Lam, who studied in Taiwan, runs the club." },
      { point: "which for a whole idea", example: "The team won, which nobody had expected." },
      { point: "Reason: since, because, as", example: "Since there are few computers, members share." },
      { point: "Purpose: to + verb, so that", example: "They meet to practise coding." },
      { point: "No comma splice: a comma cannot join two full sentences", example: "✗ It rained, we stayed in. ✓ It rained, so we stayed in." },
    ],
    example: {
      text: "The concert was cancelled. The singer was ill.",
      question:
        "A The concert was cancelled, the singer was ill.\nB The concert was cancelled because the singer was ill.\nC The singer was ill because the concert was cancelled.\nD Although the singer was ill, the concert was cancelled.",
      answer: "B",
      why: "The illness is the reason, so because goes before it. A is a comma splice, C reverses the cause, and D uses a contrast linker for ideas that do not contrast.",
    },
    trap: "Picking the longest or most formal option. A simple, logical join is often the right one.",
    exercises: [
      {
        id: "set1",
        title: "Practice set 1: The coding club",
        instructions: "Choose the option that joins each pair of sentences correctly and logically.",
        type: "multiple_choice",
        items: [
          {
            prompt: "Our school started a coding club last year. The club now has over fifty members.",
            options: abcd(
              "Our school started a coding club last year, it now has over fifty members.",
              "The coding club which our school started last year now has over fifty members.",
              "Although our school started a coding club last year, it now has over fifty members.",
              "Our school started a coding club last year, so that it now has over fifty members.",
            ),
            answers: ["B"],
            hint: "Two options are wrong in grammar or purpose, and one uses a contrast linker.",
            why: "A relative clause joins the ideas correctly. A is a comma splice, C shows a contrast that is not there, and so that is for purpose, not result.",
          },
          {
            prompt: "Members meet every Friday. They learn to build simple apps.",
            options: abcd(
              "Members meet every Friday to learn how to build simple apps.",
              "Members meet every Friday, learning to build simple apps were.",
              "Members meet every Friday unless they learn to build simple apps.",
              "Members meeting every Friday, they learn to build simple apps.",
            ),
            answers: ["A"],
            hint: "What is the purpose of the meetings?",
            why: "To + verb shows purpose. B and D are broken sentences, and unless means if not, which changes the meaning.",
          },
          {
            prompt: "The club has very few computers. Members often have to share.",
            options: abcd(
              "The club has very few computers because members often have to share.",
              "The club has very few computers despite members often have to share.",
              "The club has very few computers; however, members often have to share.",
              "Since the club has very few computers, members often have to share.",
            ),
            answers: ["D"],
            hint: "Which idea is the cause, and which is the result?",
            why: "Few computers is the reason members share, so since goes before it. A reverses the cause, B is wrong after despite, and however shows a contrast.",
          },
          {
            prompt: "The club won a regional competition last month. Nobody had expected this.",
            options: abcd(
              "The club won a regional competition last month, that nobody had expected.",
              "The club won a regional competition last month, which nobody had expected.",
              "Nobody had expected, the club won a regional competition last month.",
              "The club won a regional competition last month because nobody had expected it.",
            ),
            answers: ["B"],
            hint: "This refers to the whole first sentence.",
            why: "Which, after a comma, can refer to a whole idea. That cannot follow a comma, C is broken, and D gives a false reason.",
          },
          {
            prompt: "The teacher in charge is Mr Lam. He studied computer science in Taiwan.",
            options: abcd(
              "Mr Lam, he studied computer science in Taiwan, is the teacher in charge.",
              "Mr Lam, which studied computer science in Taiwan, is the teacher in charge.",
              "Mr Lam, who studied computer science in Taiwan, is the teacher in charge.",
              "Mr Lam is the teacher in charge, studied computer science in Taiwan.",
            ),
            answers: ["C"],
            hint: "Mr Lam is a person.",
            why: "Who is the relative pronoun for people, and no extra he is needed. Which is for things, and D has no subject for studied.",
          },
        ],
      },
    ],
    tip: "Read your chosen option as one sentence, out loud in your head. If you need to take a breath in the wrong place, the grammar is probably broken.",
  },
  {
    slug: "everyday-english",
    level: "A2 to B1",
    summary: "Understand signs, notices and short messages.",
    name: "Everyday English: notices and messages",
    section: "reading",
    inExam: "Section 2, Part A · 5 questions on signs and notices · 5 marks",
    what:
      "You read short real-life texts, such as signs, notices, text messages and adverts, and choose what they mean. The questions test whether you understand the main message, not every word.",
    steps: [
      "Ask what the text is for: a warning, an instruction, a change of plan or an offer.",
      "Find the key words: dates, times, who it is for, and words like only, not, must and until.",
      "Read all four options. The wrong ones often repeat words from the notice but change the meaning.",
      "Choose the option that says the same thing in different words.",
    ],
    language: [
      { point: "Notice language", example: "out of order · staff only · until further notice · due to" },
      { point: "Offer language", example: "buy one get one free · half price · while stocks last" },
      { point: "Change of plan", example: "has been moved to · postponed · rescheduled" },
    ],
    example: {
      text: "SWIMMING POOL\nClosed for cleaning until further notice.",
      question: "When will the pool open again?\nA Tomorrow   B After cleaning, but the date is not known   C Never   D This afternoon",
      answer: "B",
      why: "Until further notice means until the people in charge announce it, so no date is given yet.",
    },
    trap: "Choosing an option because it uses the same words as the notice. The right answer usually paraphrases.",
    exercises: [
      {
        id: "set1",
        title: "Practice set 1: five short texts",
        instructions: "Read each text and choose the best answer.",
        type: "multiple_choice",
        items: [
          {
            prompt: "LIFT OUT OF ORDER\nPlease use the stairs or the lift in Block B. We apologise for any inconvenience.\n\nWhat does the notice tell people to do?",
            options: abcd("Wait for the lift to be repaired", "Use a different way to go up", "Stay out of Block B", "Avoid the stairs"),
            answers: ["B"],
            hint: "What two choices does the notice give?",
            why: "The notice offers the stairs or another lift: a different way up.",
          },
          {
            prompt: "STAFF ONLY BEYOND THIS POINT\n\nWho can go past this sign?",
            options: abcd("Visitors with a ticket", "Anyone at all", "Students on a tour", "People who work there"),
            answers: ["D"],
            hint: "What does staff mean?",
            why: "Staff are the people who work in a place. Nobody else may pass.",
          },
          {
            prompt: "Hi Sam, the dentist rang. Your appointment on Thursday has been moved to Friday at the same time. Call back if that's a problem. Mum\n\nWhat has happened?",
            options: abcd("Sam must call the dentist today", "The appointment is now one day later", "The time of the appointment has changed", "Mum will go to the dentist instead"),
            answers: ["B"],
            hint: "Look at the day and the time separately.",
            why: "Thursday has become Friday, at the same time. Sam only needs to call if Friday is a problem.",
          },
          {
            prompt: "BUS 33\nBecause of road works, this bus will not stop at Harbour Road from 1 to 14 May. Please use the stop 200 metres further along.\n\nWhat should passengers do from 1 to 14 May?",
            options: abcd("Take a different bus", "Walk to another stop nearby", "Travel after 14 May only", "Get off at Harbour Road"),
            answers: ["B"],
            hint: "The bus is still running.",
            why: "The bus still runs, but passengers should use the stop 200 metres away.",
          },
          {
            prompt: "T-SHIRT SALE\nBuy any two, get a third half price. The discount is taken off the cheapest item.\n\nYou buy three T-shirts at $100, $80 and $60. How much do you pay?",
            options: abcd("$120", "$180", "$210", "$240"),
            answers: ["C"],
            hint: "Half price applies only to the cheapest one.",
            why: "The $60 T-shirt is half price ($30), so $100 + $80 + $30 = $210.",
          },
        ],
      },
    ],
    tip: "These questions are quick marks. Spend about a minute on each and save time for the longer passages.",
  },
  {
    slug: "reading-passages",
    level: "B1 to C1",
    summary: "Multiple choice, summary gaps and open questions on a short and a long passage.",
    name: "Reading passages",
    section: "reading",
    inExam: "Section 2, Parts B and C · a short passage (7.5 marks) and a long passage (17.5 marks)",
    what:
      "You read a medium-length passage and a harder one. Questions include multiple choice (main idea, detail, a word's meaning in context, the writer's attitude), a summary where you copy one word from the passage into each gap, and open questions you answer in your own words.",
    steps: [
      "Read the title and the first sentence of each paragraph to get the plan of the passage.",
      "Read each question and underline its key words, then find the paragraph that matches.",
      "For vocabulary questions, read the whole sentence around the word and replace it with each option.",
      "For the summary, decide what kind of word fits each gap (noun, verb, adjective), then copy it exactly from the passage, spelled correctly.",
      "For open questions, find the information, then write it in your own words. Copying long parts of the passage loses marks.",
    ],
    language: [
      { point: "Question words for attitude", example: "supportive · critical · balanced · doubtful" },
      { point: "NOT questions", example: "Which is NOT mentioned? Three options are in the text; find the one that is not." },
      { point: "Paraphrase", example: "lack of sleep = not sleeping enough · rose = went up" },
    ],
    example: {
      text: "Although the new library is popular with students, some residents say it has made parking in the area impossible.",
      question: "What is the writer's attitude to the library?\nA Very positive   B Very negative   C Balanced   D Not stated",
      answer: "C",
      why: "The sentence gives one benefit (popular) and one problem (parking), which is a balanced view.",
    },
    trap: "In open questions, copying a whole sentence from the passage. Show that you understood it by using your own words and keeping only the key facts.",
    exercises: [
      {
        id: "mc",
        step: "short-passage",
        stepName: "Short passage",
        title: "Short passage and multiple choice",
        instructions: "Read the passage, then choose the best answer to each question.",
        passage: {
          title: "Why teenagers are always tired",
          text:
            "(1) Many parents complain that their teenage children stay up late and are almost impossible to wake in the morning. It is easy to blame phones or laziness, but scientists say the real reason is biological.\n" +
            "(2) During the teenage years, the body starts releasing melatonin, the hormone that makes us feel sleepy, about two hours later than it does in younger children. As a result, a typical sixteen-year-old does not feel tired until around eleven at night, even if they go to bed earlier. At the same time, teenagers still need between eight and ten hours of sleep a night.\n" +
            "(3) This creates a problem when school starts early. A student who falls asleep at eleven and gets up at half past six is losing at least an hour of sleep every night. Over a school week, this adds up to a \"sleep debt\" that cannot be fully repaid at the weekend.\n" +
            "(4) The effects of this debt are serious. Studies have linked a lack of sleep to poorer memory, lower exam results and a higher risk of road accidents among young drivers. Tired teenagers are also more likely to feel anxious or low.\n" +
            "(5) Some schools have responded by starting lessons later. In one trial, a group of secondary schools moved their start time from 8:00 to 8:50. After two years, attendance rose and students reported feeling less sleepy in class. Not everyone supports the idea, however. Parents who work early may find transport hard to organise, and later finishing times can clash with sports and part-time jobs.\n" +
            "(6) Experts agree that school timetables are only part of the answer. Teenagers can help themselves by keeping regular bedtimes, avoiding screens in the hour before sleep and getting daylight in the morning.",
        },
        type: "multiple_choice",
        items: [
          { prompt: "According to paragraph 2, teenagers go to sleep late mainly because", options: abcd("they use their phones in bed", "their bodies release the sleep hormone later", "they need less sleep than children", "they do not want to get up"), answers: ["B"], hint: "Paragraph 1 says the real reason is biological.", why: "Paragraph 2 explains that melatonin is released about two hours later in teenagers." },
          { prompt: "In paragraph 3, \"sleep debt\" means", options: abcd("money spent on a better bed", "sleep lost over several nights", "sleeping late at the weekend", "a medical illness"), answers: ["B"], hint: "Read the sentence before: losing an hour every night ... adds up.", why: "The lost hours add up over the week, like money you owe." },
          { prompt: "Which of these is NOT given as an effect of too little sleep?", options: abcd("Weaker memory", "Lower exam results", "Putting on weight", "Feeling anxious"), answers: ["C"], hint: "Check each option against paragraph 4.", why: "Paragraph 4 mentions memory, exam results, road accidents and anxiety, but not weight." },
          { prompt: "What is the writer's view of later school start times?", options: abcd("They solve the problem completely.", "They have no real benefits.", "They help, but they also cause difficulties.", "They are only popular with parents."), answers: ["C"], hint: "Paragraph 5 has a However.", why: "Paragraph 5 gives benefits (attendance, less sleepiness) and problems (transport, sports, jobs), and paragraph 6 says timetables are only part of the answer." },
        ],
      },
      {
        id: "summary",
        step: "short-passage",
        title: "Summary of the short passage",
        instructions: "Complete the summary of paragraphs 5 and 6. Write ONE WORD from the passage in each gap.",
        type: "sentence_completion",
        wordLimit: 1,
        items: [
          { prompt: "When the schools in the trial started later, student", tail: "went up.", answers: ["attendance"], hint: "Paragraph 5: After two years, ... rose.", why: "Attendance rose after two years: rose means went up." },
          { prompt: "Parents who start work early may find", tail: "hard to organise.", answers: ["transport"], hint: "What do parents need to get children to school?", why: "Paragraph 5: Parents who work early may find transport hard to organise." },
          { prompt: "Finishing later can also clash with sports and part-time", tail: ".", answers: ["jobs"], hint: "The last words of paragraph 5.", why: "Later finishing times can clash with sports and part-time jobs." },
          { prompt: "Teenagers should avoid", tail: "in the hour before bed.", answers: ["screens"], hint: "Paragraph 6.", why: "Paragraph 6: avoiding screens in the hour before sleep." },
          { prompt: "Getting", tail: "in the morning also helps.", answers: ["daylight"], hint: "The last word of the passage.", why: "Paragraph 6: getting daylight in the morning." },
        ],
      },
    ],
    open: [
      {
        step: "short-passage",
        prompt: "In your own words, explain why a sixteen-year-old who goes to bed at nine may still lie awake.",
        model: "Their body produces the hormone that makes people sleepy about two hours later than a child's body does, so they do not start to feel tired until about eleven, whatever time they go to bed.",
        check: ["You mention the body clock or the sleep hormone coming later.", "You give the time they start to feel tired (about eleven).", "You used your own words and did not copy whole sentences."],
      },
      {
        step: "short-passage",
        prompt: "The passage gives several ways to help tired teenagers. Which one do you think would work best for students in your school, and why?",
        model: "I think keeping a regular bedtime and avoiding screens before sleep would work best. Changing the school timetable would affect parents' work and after-school activities, so it is hard to agree on. But students can change their own habits tonight, at no cost, and the passage says these habits help the body get ready for sleep.",
        check: ["You chose one idea that is in the passage (later start times, regular bedtimes, no screens, morning daylight).", "You gave at least one clear reason, linked to real life.", "You used your own words. Questions like this ask for your view, so there is no single right answer."],
      },
    ],
    tip: "Answer the questions in order. In this part they usually follow the order of the passage, so each answer helps you find the next.",
    bridge: { href: "/learn/multiple-choice", label: "IELTS Reading lesson: multiple choice" },
  },
  {
    slug: "essay-writing",
    level: "B2 to C1",
    summary: "Plan and write a 200-word essay in the JAE style.",
    name: "Essay writing",
    section: "writing",
    inExam: "Section 3 · One essay from three topics · at least 200 words · 30 marks",
    what:
      "You choose one of three topics and write an essay of at least 200 words. Essays are marked on ideas, organisation, clarity, vocabulary, sentence structure and grammar. It must be an essay, not a letter, and it must answer the topic you chose. Memorised or off-topic essays get no marks.",
    steps: [
      "Spend two minutes choosing the topic you have the most ideas and words for. Most papers give one opinion topic, one suggestions topic, and one compare-and-contrast or describe topic, usually about school, teenage life, technology or Macao.",
      "Decide the essay type: arguing for or against, describing a process or event, comparing, or suggesting improvements.",
      "Plan for five minutes: your main opinion in one sentence, two or three main points, and one example for each.",
      "Write four or five paragraphs: an introduction with your opinion, a body paragraph for each main point, and a short conclusion.",
      "Leave five minutes to check tenses, subject-verb agreement, articles and spelling. Count your words roughly: about 10 words a line means 20 lines is 200 words.",
    ],
    language: [
      { point: "Giving an opinion", example: "In my view, ... · I strongly believe that ..." },
      { point: "Adding and ordering points", example: "Firstly, ... · In addition, ... · Finally, ..." },
      { point: "Contrast and concession", example: "Although some people argue that ..., ... · However, ..." },
      { point: "Examples and results", example: "For example, ... · As a result, ... · This means that ..." },
      { point: "Suggestions", example: "The government should ... · One solution would be to ..." },
      { point: "Concluding", example: "In conclusion, ... · Overall, ..." },
    ],
    example: {
      text: "Topic: Some people think students should wear school uniforms. Others think they should wear what they like. Discuss both views and give your opinion.",
      question: "Which essay type is this, and what must the introduction include?",
      answer: "Arguing for or against, with both views.",
      why: "The topic asks for both sides and your opinion, so the introduction should name the issue and state your view, for example: \"Although uniforms limit personal style, I believe their benefits are greater.\"",
    },
    trap: "Starting with Dear Sir or Madam, or ending with Yours faithfully. The task asks for an essay, and letter format can lose marks.",
    model: {
      title: "Model essay: Should secondary students have to do community service?",
      essay:
        "In some places, secondary students must spend a number of hours each year volunteering in their community, for example helping in elderly homes or cleaning beaches. Although this takes time away from study, I believe it should be required, because it teaches skills that schools alone cannot.\n\n" +
        "Firstly, community service helps young people understand the society they live in. Many students spend most of their time at school or at home and rarely meet people from different backgrounds. By helping in a care home, for instance, they learn about the needs of older people and become more patient and caring.\n\n" +
        "Secondly, volunteering builds practical skills. Students have to arrive on time, work in teams and solve problems without a teacher telling them what to do. These are exactly the skills that universities and employers look for.\n\n" +
        "Some people argue that students are already under pressure from exams, and that extra duties will make their results worse. This is a fair concern. However, if schools limit service to a few hours a month and avoid exam periods, the effect on study should be small.\n\n" +
        "In conclusion, while community service must be planned carefully, its benefits for both students and society make it worth requiring.",
      notes: [
        "About 230 words: over the minimum without padding.",
        "The opinion is clear in the introduction and repeated in the conclusion.",
        "Each body paragraph starts with a topic sentence (Firstly, ... / Secondly, ...) and gives an example.",
        "The fourth paragraph answers the other side, then explains why the writer still disagrees.",
        "A mix of simple and complex sentences, with linkers that show how ideas connect.",
      ],
    },
    levels: [
      { level: "A1", marks: "up to 6", looks: "Some attempt at paragraphs, but ideas are not developed. Spelling, punctuation and grammar errors often make the meaning hard to follow." },
      { level: "A2", marks: "up to 12", looks: "A basic introduction, body and conclusion. Simple sentences, repeated words and frequent errors. Ideas are listed rather than explained." },
      { level: "B1", marks: "up to 18", looks: "Clear paragraphs with a main idea each. Some reasons and examples. Errors are noticeable but the meaning is usually clear." },
      { level: "B2", marks: "up to 24", looks: "Well organised, with developed points and relevant examples. A good range of vocabulary and sentence types, with fewer errors. Avoids memorised phrases." },
      { level: "C1", marks: "up to 30", looks: "Ideas are developed in depth and connected smoothly. Precise, natural vocabulary and varied, accurate sentences. Reads as the writer's own voice." },
    ],
    topics: [
      { type: "Opinion", topic: "Some people think secondary students should be allowed to use AI tools for homework. Do you agree or disagree? Explain your opinion." },
      { type: "Compare and contrast", topic: "Compare and contrast studying in a library with studying at home." },
      { type: "Suggestions", topic: "What suggestions can you give to help secondary students spend less time on their phones?" },
      { type: "Describe", topic: "Describe a teacher, coach or older relative who has influenced you, and explain how." },
      { type: "Opinion", topic: "Should secondary schools make sport compulsory for every student? Explain your opinion." },
      { type: "Advantages and disadvantages", topic: "What are the advantages and disadvantages of living in a small, busy city?" },
    ],
    checklist: [
      "I answered the topic I chose, not a memorised essay.",
      "My opinion is clear in the introduction and the conclusion.",
      "Each body paragraph has one main point, a reason and an example.",
      "I used linkers to connect ideas, not only and and but.",
      "I wrote at least 200 words, in essay format, not a letter.",
      "I checked tenses, subject-verb agreement, articles (a, an, the) and spelling.",
    ],
    exercises: [
      {
        id: "set1",
        title: "Practice set: building an essay",
        instructions: "Choose the best answer to each question about planning and writing an essay.",
        type: "multiple_choice",
        items: [
          {
            prompt: "Topic: Should mobile phones be banned in secondary schools? Which is the best thesis statement for the introduction?",
            options: abcd(
              "Mobile phones are very common nowadays.",
              "I will talk about phones in this essay.",
              "Although phones can be useful for research, I believe they should be banned during lessons because they distract students.",
              "Phones, phones, phones are everywhere and everyone has one.",
            ),
            answers: ["C"],
            hint: "A thesis gives your opinion and the main reason.",
            why: "C states a clear opinion and a reason, and even admits the other side. A is a general fact, B announces instead of arguing, and D is not academic.",
          },
          {
            prompt: "Which linker best completes the sentence? \"Public transport in our city is cheap. ___, it is often crowded at rush hour.\"",
            options: abcd("Therefore", "However", "For example", "In addition"),
            answers: ["B"],
            hint: "Is the second idea a result, an example, an extra point or a contrast?",
            why: "Crowded is a problem that contrasts with cheap, so However fits.",
          },
          {
            prompt: "Which opening would lose marks in the JAE essay?",
            options: abcd(
              "Dear Sir or Madam, I am writing to tell you about my opinion on tourism.",
              "Tourism has brought great wealth to many cities, but it has also created problems.",
              "In recent years, the number of tourists in small cities has risen sharply.",
              "Whether tourism does more good than harm is a question many cities now face.",
            ),
            answers: ["A"],
            hint: "Look at the format, not the ideas.",
            why: "The JAE asks for an essay. Letter format, such as Dear Sir or Madam, can lose marks.",
          },
          {
            prompt: "Which sentence is the best topic sentence for a body paragraph about the benefits of learning a second language?",
            options: abcd(
              "My cousin speaks French.",
              "One major benefit of learning a second language is that it opens up more career opportunities.",
              "Languages are interesting and there are many of them in the world.",
              "In conclusion, languages are good.",
            ),
            answers: ["B"],
            hint: "A topic sentence states the main point of the paragraph.",
            why: "B states one clear main point that the rest of the paragraph can explain and support. A is an example, C is too general, and D is a conclusion.",
          },
          {
            prompt: "Which version is the most suitable for an essay?",
            options: abcd(
              "Lots of kids are glued to their phones and it's kinda bad.",
              "Many young people spend too much time on their phones, which can harm their sleep.",
              "Young people phones too much, bad for sleep.",
              "Many young people spends too much time on their phone's.",
            ),
            answers: ["B"],
            hint: "Look for formal words and correct grammar.",
            why: "B is formal and correct. A is too informal, C is not a full sentence, and D has an agreement error (spends) and a wrong apostrophe (phone's).",
          },
        ],
      },
    ],
    tip: "Learn useful linkers and phrases, not whole essays. Examiners give zero to memorised essays, but a good set of phrases helps with any topic.",
    bridge: { href: "/writing/learn/task2-opinion", label: "IELTS Writing Task 2 lesson: opinion essays" },
  },
];

/** Gap-fill units whose answers are spread across A to D (true: keep A as NO CHANGE). */
const SPREAD: Record<string, boolean> = { "vocabulary-grammar": false, cloze: false, "spotting-errors": true };

/** Every unit, with its extra practice sets from jae-sets.ts. */
export const JAE_UNITS: JaeUnit[] = BASE_UNITS.map((u) => {
  const open = [...(u.open ?? []), ...(JAE_EXTRA_OPEN[u.slug] ?? [])];
  const exercises = [...u.exercises, ...(JAE_EXTRA_SETS[u.slug] ?? [])].map((ex) => (SPREAD[u.slug] == null ? ex : spreadAnswers(ex, SPREAD[u.slug], u.slug)));
  return { ...u, exercises, open: open.length ? open : undefined };
});

export const getJaeUnit = (slug: string) => JAE_UNITS.find((u) => u.slug === slug);

/** Where a JAE exercise's progress is saved in progress.levels. Never collides with IELTS keys ("slug:level", "vocab-..."). */
export const jaeKey = (unit: string, exercise: string) => `jae-${unit}-${exercise}`;
