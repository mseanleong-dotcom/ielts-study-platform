import type { Lesson, QuestionType } from "./types";

/** Lessons in learning-path order. Original content written for this platform. */
export const LESSONS: Lesson[] = [
  {
    type: "matching_headings",
    slug: "matching-headings",
    name: "Matching headings",
    what: "You choose the heading that sums up a whole paragraph. It tests whether you can find the main idea, not a detail.",
    steps: [
      "Read the paragraph's first and last sentences, then skim the middle.",
      "Say its main idea to yourself in four or five words before you look at the list.",
      "Pick the heading that covers the whole paragraph, not just one sentence of it.",
    ],
    trap: "A heading that repeats a word from the paragraph is often a distractor. Match the idea, not the vocabulary.",
    example: {
      text: "Many people assume that learning a second language is easiest in childhood. Yet studies of adult learners show that motivated adults often progress faster in the early stages, because they can use grammar rules and study strategies that young children lack.",
      evidence: "motivated adults often progress faster in the early stages",
      question: "Which heading fits? A: Why children learn languages quickly. B: An advantage of learning later in life.",
      answer: "B",
      why: "The paragraph mentions children only to disagree with the assumption. Its main point, highlighted, is what adults do better.",
    },
    drillInstructions: "Choose the best heading for each paragraph. There is one extra heading.",
    drillOptions: [
      { value: "i", label: "A tool that changed with its users" },
      { value: "ii", label: "Costs that fall on others" },
      { value: "iii", label: "Why the plan was abandoned" },
      { value: "iv", label: "Early doubts about a new idea" },
    ],
    drill: [
      { prompt: "When the first bicycle lanes were proposed in the town, shopkeepers protested that removing parking spaces would drive customers away. Several local newspapers agreed, calling the scheme unrealistic.", answers: ["iv"], hint: "Is this about the end of the plan, or the reaction at the start?", why: "The paragraph describes objections when the lanes were first proposed." },
      { prompt: "Factories that release smoke pay nothing for the illnesses it causes in nearby towns. Those costs are carried instead by hospitals, families and local taxpayers.", answers: ["ii"], hint: "Who pays, according to the second sentence?", why: "The costs of the smoke are paid by people other than the factories." },
      { prompt: "The pocket calculator began as a device for engineers. As prices fell, students adopted it, and manufacturers responded by adding larger buttons and simpler functions.", answers: ["i"], hint: "Follow how the device changed as new people started using it.", why: "The calculator was redesigned as its users changed from engineers to students." },
    ],
    tip: "Read the first and last sentence of each paragraph, then name its main idea in four words before you look at the list.",
  },
  {
    type: "tfng",
    slug: "true-false-not-given",
    name: "True / False / Not Given",
    what: "You decide whether a statement agrees with the passage, contradicts it, or is not covered. It tests careful reading of exact meaning.",
    steps: [
      "Scan for the part of the passage the statement is about. Look for synonyms, not only the same words.",
      "Compare meaning closely. Watch small words such as all, most, some, always and only.",
      "Decide: agrees means TRUE, says the opposite means FALSE, says nothing either way means NOT GIVEN.",
    ],
    trap: "Never use your own knowledge. If the passage does not say it, the answer is NOT GIVEN, even if you know it is true.",
    example: {
      text: "Most of the city's libraries now open on Sundays, although opening hours are shorter than on weekdays.",
      evidence: "Most of the city's libraries",
      question: "Statement: All of the city's libraries open on Sundays.",
      answer: "FALSE",
      why: "“Most” contradicts “all”, so the passage says the opposite of the statement.",
    },
    drillInstructions: "Read the extract, then answer TRUE, FALSE or NOT GIVEN.",
    drillExtract: "The ferry service, which began in 1998, carries mainly commuters during the week. At weekends, demand rises sharply as tourists visit the island's beaches. The operator plans to add a second vessel next year.",
    drill: [
      { prompt: "The ferry service started operating in the 1990s.", answers: ["TRUE"], hint: "Find the year the service began.", why: "It began in 1998, which is in the 1990s." },
      { prompt: "Commuters make up most of the weekend passengers.", answers: ["FALSE"], hint: "Who travels at weekends?", why: "Commuters travel mainly during the week; at weekends demand comes from tourists." },
      { prompt: "Ticket prices are higher at weekends.", answers: ["NOT GIVEN"], hint: "Does the extract mention prices at all?", why: "Demand rises at weekends, but prices are never mentioned." },
    ],
    tip: "False means the passage says the opposite. Not Given means the passage does not say either way.",
  },
  {
    type: "sentence_completion",
    slug: "sentence-completion",
    name: "Sentence completion",
    what: "You complete a sentence with words copied from the passage, within a word limit. It tests scanning and accuracy.",
    steps: [
      "Read the sentence and predict the kind of word that is missing: a noun, a number, an adjective.",
      "Scan for the matching part of the passage. It is usually worded differently from the sentence.",
      "Copy the words exactly, check the spelling, and count them against the word limit.",
    ],
    trap: "Three words when the limit is two loses the mark, even if the words are right.",
    example: {
      text: "Volunteers recorded the birds at dawn, when they are most active.",
      evidence: "dawn",
      question: "Birds were counted at ______ because they are most active then.",
      answer: "dawn",
      why: "“Recorded” is paraphrased as “counted”. The missing word is a time: dawn.",
    },
    drillInstructions: "Complete each sentence with NO MORE THAN TWO WORDS from the extract.",
    drillExtract: "The museum's oldest exhibit is a wooden canoe found in a peat bog. Because the bog contained very little oxygen, the wood did not rot. Visitors can now see it in a climate-controlled glass case.",
    drill: [
      { prompt: "The canoe was discovered in a", answers: ["peat bog"], hint: "Where was it found? Two words.", why: "“Found in a peat bog”." },
      { prompt: "The wood survived because the bog had little", answers: ["oxygen"], hint: "What did the bog contain very little of?", why: "“The bog contained very little oxygen”." },
      { prompt: "Today the canoe is kept in a", tail: "glass case.", answers: ["climate-controlled", "climate controlled"], hint: "Which word describes the glass case? A hyphenated word counts as one.", why: "“A climate-controlled glass case”. A hyphenated word counts as one word." },
    ],
    tip: "Copy words exactly from the passage and check the word limit.",
  },
];

export const TYPE_NAMES: Record<QuestionType, string> = {
  matching_headings: "Matching headings",
  tfng: "True / False / Not Given",
  sentence_completion: "Sentence completion",
};

export function getLesson(slug: string) {
  return LESSONS.find((l) => l.slug === slug);
}

export function lessonForType(type: QuestionType) {
  return LESSONS.find((l) => l.type === type);
}
