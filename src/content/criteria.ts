import { ACADEMIC_READING_BANDS, LISTENING_BANDS } from "@/lib/scoring";

/**
 * Band criteria in our own plain words, for students. These summarise what examiners
 * look for at each band; they are not the official descriptors, which are linked below.
 */

export const OFFICIAL_DESCRIPTORS = {
  writing: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf",
  speaking: "https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf",
};

export type CriteriaSection = "writing" | "speaking";

export type CriteriaColumn = {
  /** Anchor id, used by the guides to link to one criterion. */
  id: string;
  name: string;
  /** One line: what the criterion is about. */
  about: string;
};

export type CriteriaRow = {
  /** "9", "8", … "3 and below". */
  band: string;
  /** Short label for the level. */
  label: string;
  /** One cell per column, in column order. */
  cells: string[];
};

export const WRITING_COLUMNS: CriteriaColumn[] = [
  {
    id: "writing-task",
    name: "Task Achievement (Task 1) / Task Response (Task 2)",
    about: "Does the answer do everything the task asks, with a clear overview (Task 1) or a clear position (Task 2)?",
  },
  { id: "writing-coherence", name: "Coherence and Cohesion", about: "Is it easy to follow: logical order, clear paragraphs, ideas linked well?" },
  { id: "writing-lexical", name: "Lexical Resource", about: "How wide, precise and natural is the vocabulary, and is it spelt correctly?" },
  { id: "writing-grammar", name: "Grammatical Range and Accuracy", about: "How varied are the sentence structures, and how many errors are there?" },
];

export const WRITING_ROWS: CriteriaRow[] = [
  {
    band: "9",
    label: "Expert",
    cells: [
      "Every part of the task is covered fully and precisely. Task 1: the overview captures exactly what matters and every figure chosen supports it. Task 2: the position is clear throughout, and every idea is developed and supported with no gaps.",
      "The reader never has to work to follow it. Paragraphs fall naturally, and linking is so smooth it is hardly noticed.",
      "Wide, precise and natural vocabulary used with full control. Almost no slips, and any that appear are tiny.",
      "A full range of structures used naturally and accurately. Errors are extremely rare and minor.",
    ],
  },
  {
    band: "8",
    label: "Very good",
    cells: [
      "All parts of the task are covered well. Task 1: a clear overview with well-chosen key figures. Task 2: a clear position with ideas that are well developed and supported; the odd point could go further.",
      "Ideas are in a logical order and each paragraph has a clear purpose. Linking words are used well and are rarely overdone.",
      "A wide range of words used fluently and precisely, including less common words. Occasional small errors in word choice or spelling.",
      "A wide range of structures. Most sentences have no errors at all; the few mistakes are small and rare.",
    ],
  },
  {
    band: "7",
    label: "Good",
    cells: [
      "All parts of the task are addressed. Task 1: a clear overview of the main trends or stages, with key features highlighted. Task 2: your view is clear from start to finish, and the main ideas are explained and backed up, though some may be too general or not taken far enough.",
      "Ideas are in a sensible order and the answer moves forward clearly. A range of linking words is used, sometimes too much or too little. Each paragraph is built around one clear idea.",
      "Vocabulary is wide enough to write flexibly and fairly precisely, with some less common words and natural word partners (heavy traffic, pose a risk). A few errors in word choice, spelling or word endings.",
      "Uses several kinds of complex sentence. Plenty of sentences are completely correct, and grammar and punctuation are well controlled, with a few mistakes.",
    ],
  },
  {
    band: "6",
    label: "Competent",
    cells: [
      "All parts of the task are addressed, but some more fully than others. Task 1: an overview is there, but the key features may not be well chosen, or some details are missing or wrong. Task 2: a relevant position, though it may not always be clear, and some ideas are not developed enough.",
      "The answer is organised and moves forward overall. Linking words work but can feel mechanical, wrong or repetitive. There are paragraphs, but they are not always split logically.",
      "Vocabulary is enough for the task. Tries some less common words, not always accurately. Spelling and word-choice errors appear, but the meaning stays clear.",
      "Mixes simple and complex sentences. Errors in grammar and punctuation appear, but rarely get in the way of the meaning.",
    ],
  },
  {
    band: "5",
    label: "Modest",
    cells: [
      "The task is only partly addressed. Task 1: details are described mechanically with no clear overview, or the data is misread. Task 2: the position is not always clear, ideas are limited or not well developed, and some content may be irrelevant.",
      "There is some organisation, but the answer does not always move forward clearly. Linking words are missing, wrong or used too much. Paragraphs may be missing or split in odd places.",
      "Vocabulary is narrow and the same words keep coming back. Spelling and word-form errors are noticeable and sometimes slow the reader down.",
      "Only a few sentence patterns. Complex sentences are tried but go wrong more often than simple ones. Errors are frequent and sometimes confuse the reader.",
    ],
  },
  {
    band: "4",
    label: "Limited",
    cells: [
      "The task is attempted, but not all key features or parts of the question are covered. Ideas are few, unclear, repeated or irrelevant. The format may be wrong (for example, opinions in Task 1).",
      "Ideas are not in a clear order and the answer does not move forward. Only simple linking words, often wrong or repeated.",
      "Basic vocabulary, used repetitively or not quite right for the task. Spelling and word-formation errors may make the meaning hard to follow.",
      "Mostly short, simple sentences. Errors are everywhere and punctuation is often wrong.",
    ],
  },
  {
    band: "3 and below",
    label: "Extremely limited",
    cells: [
      "Little of the task is addressed, or the answer is largely off topic, memorised, far too short, or does not answer the question.",
      "Little or no control of organisation. Few or no linking words.",
      "Very little vocabulary, with errors that often block the meaning.",
      "Sentence forms are attempted but errors dominate, so the meaning is often lost.",
    ],
  },
];

export const SPEAKING_COLUMNS: CriteriaColumn[] = [
  { id: "speaking-fluency", name: "Fluency and Coherence", about: "Can you keep talking at a natural pace, with ideas that connect and are easy to follow?" },
  { id: "speaking-lexical", name: "Lexical Resource", about: "Do you have the words for the topic, use them naturally, and paraphrase when stuck?" },
  { id: "speaking-grammar", name: "Grammatical Range and Accuracy", about: "Do you mix simple and complex sentences, and how often do errors appear?" },
  { id: "speaking-pronunciation", name: "Pronunciation", about: "How easy are you to understand? Stress, rhythm and intonation matter; an accent is fine." },
];

export const SPEAKING_ROWS: CriteriaRow[] = [
  {
    band: "9",
    label: "Expert",
    cells: [
      "Talks completely freely. Pauses only to think about what to say, never to find a word. Every answer is fully developed and flows naturally.",
      "Uses vocabulary with full flexibility and precision on every topic, including idiomatic language used naturally.",
      "Uses every kind of structure naturally and accurately; any slips are the sort a fluent speaker also makes.",
      "Effortless to understand throughout. Uses stress, rhythm and intonation with full control to make meaning clear.",
    ],
  },
  {
    band: "8",
    label: "Very good",
    cells: [
      "Fluent, with only the odd repeat or restart. Pauses are mostly for thinking about ideas, not for finding words. Answers are developed and easy to follow.",
      "Has a wide vocabulary to hand and uses it to say exactly what is meant, including less common words and natural idioms, with only occasional slips.",
      "A wide range of structures used flexibly. Most sentences have no errors; occasional small mistakes.",
      "Easy to understand throughout. Uses a wide range of pronunciation features; the accent has little effect on understanding.",
    ],
  },
  {
    band: "7",
    label: "Good",
    cells: [
      "Talks at length easily and stays easy to follow. There is some hesitation, repeating or restarting, and a good range of linking words and phrases (actually, mind you, the thing is).",
      "Talks about many kinds of topic with flexible vocabulary, including some less common words and natural phrases. The odd word choice is slightly off. Paraphrases well.",
      "Uses complex sentences fairly flexibly. Plenty of sentences are error-free, though some mistakes remain.",
      "Easy to understand, with good control of word stress, sentence stress and intonation most of the time. The accent rarely gets in the way.",
    ],
  },
  {
    band: "6",
    label: "Competent",
    cells: [
      "Happy to talk at length, but the thread sometimes gets lost through repeating, restarting or hesitating. Linking words are varied but not always the right ones.",
      "Has the words to talk about topics at length and get the meaning across, even when some word choices are off. Can usually find another way to say something.",
      "Mixes simple and complex sentences, but without much flexibility. Complex sentences often contain errors, but these rarely make the meaning unclear.",
      "Can generally be understood. Uses stress and intonation, but not always with control; some sounds or words are mispronounced, which sometimes makes things less clear.",
    ],
  },
  {
    band: "5",
    label: "Modest",
    cells: [
      "Usually keeps going, but leans on repeating, restarting or slowing down. Uses the same few linking words too often. Simple ideas come out fluently; complex ones bring pauses.",
      "Can talk about familiar and less familiar topics, but the vocabulary is not very flexible. Tries to paraphrase, sometimes successfully.",
      "Simple sentences are mostly correct. Few complex sentences, and those usually contain errors that can make the meaning harder to follow.",
      "Some stress and intonation is right, but control is patchy. Frequent mispronunciations make the listener work to understand.",
    ],
  },
  {
    band: "4",
    label: "Limited",
    cells: [
      "Pauses are noticeable and frequent, and speech is slow, with lots of repeating and restarting. Simple sentences are joined with the same few connectors, and answers often stop making sense.",
      "Has words for familiar topics; on unfamiliar topics only basic meaning comes across. Word-choice errors are common and paraphrasing is rare.",
      "Builds basic sentences, some correct, but rarely uses clauses with which, because or although. Frequent errors can cause misunderstanding.",
      "Little control of stress and intonation. Frequent mispronunciations mean the listener sometimes cannot follow at all.",
    ],
  },
  {
    band: "3 and below",
    label: "Extremely limited",
    cells: [
      "Long pauses before most words. Little ability to link ideas; often gives only simple, very short responses or cannot answer.",
      "Simple vocabulary for personal information only; not enough for less familiar topics.",
      "Attempts basic sentence forms with limited success, or relies on memorised phrases.",
      "Speech is often unintelligible; few features of pronunciation under control.",
    ],
  },
];

/* --------------------------------------------- Reading and Listening */

export type ScoreBandRow = { band: number; reading: string; listening: string; canDo: string };

/** "30 to 32" from a sorted [minRaw, band] table. */
function rangeFor(table: [number, number][], band: number): string {
  const i = table.findIndex(([, b]) => b === band);
  if (i < 0) return "–";
  const min = table[i][0];
  const max = i === 0 ? 40 : table[i - 1][0] - 1;
  return min === max ? `${min}` : `${min} to ${max}`;
}

/** What a student at each band can typically do in Reading and Listening (our own estimate). */
const CAN_DO: Record<number, string> = {
  9: "Understands everything, including fine shades of meaning and implied opinion, and makes almost no mistakes even under time pressure.",
  8.5: "Understands almost everything; the odd error comes from a misread detail or a tricky distractor.",
  8: "Follows complex academic texts and fast speech with ease. Catches writers' and speakers' views, and rarely falls for paraphrase traps.",
  7.5: "Reads and listens accurately across all parts; occasional errors on the hardest True/False/Not Given, matching or Part 4 questions.",
  7: "Understands detailed academic arguments and lectures. Recognises paraphrase reliably, but may lose marks on implied meaning or spelling under pressure.",
  6.5: "Handles most question types well, finishes on time most of the time, and gets the main ideas and most details of harder passages.",
  6: "Understands the main ideas and many details of academic texts and talks, but often loses marks on paraphrased answers, distractors and the last section.",
  5.5: "Follows clear, factual texts and everyday conversations; finds longer arguments and fast speech hard, and may run out of time.",
  5: "Understands the main point of familiar topics and finds specific facts that are stated plainly. Struggles when answers are paraphrased.",
  4.5: "Picks out some facts and numbers from simple texts and slow speech; misses much of the detail.",
  4: "Understands simple, familiar information but has frequent difficulty with longer or unfamiliar texts and talks.",
};

/** Bands 4 to 9 with raw-score ranges out of 40. */
export const SCORE_BANDS: ScoreBandRow[] = [9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5, 4.5, 4].map((band) => ({
  band,
  reading: rangeFor(ACADEMIC_READING_BANDS, band),
  listening: rangeFor(LISTENING_BANDS, band),
  canDo: CAN_DO[band],
}));
