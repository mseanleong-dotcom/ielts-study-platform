import type { Lesson, QuestionType } from "./types";
import { LISTENING_LESSONS } from "./listening-lessons";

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
      { value: "v", label: "A success that others copied" },
      { value: "vi", label: "A problem caused by the weather" },
    ],
    drill: [
      { prompt: "When the first bicycle lanes were proposed in the town, shopkeepers protested that removing parking spaces would drive customers away. Several local newspapers agreed, calling the scheme unrealistic.", answers: ["iv"], hint: "Is this about the end of the plan, or the reaction at the start?", why: "The paragraph describes objections when the lanes were first proposed." },
      { prompt: "Factories that release smoke pay nothing for the illnesses it causes in nearby towns. Those costs are carried instead by hospitals, families and local taxpayers.", answers: ["ii"], hint: "Who pays, according to the second sentence?", why: "The costs of the smoke are paid by people other than the factories." },
      { prompt: "The pocket calculator began as a device for engineers. As prices fell, students adopted it, and manufacturers responded by adding larger buttons and simpler functions.", answers: ["i"], hint: "Follow how the device changed as new people started using it.", why: "The calculator was redesigned as its users changed from engineers to students." },
      { prompt: "After two years, the council quietly removed the new lanes. Few cyclists had used them in winter, and repairing the road surface had cost far more than anyone expected.", answers: ["iii"], hint: "What happened to the lanes in the end, and why?", why: "The lanes were removed, and the paragraph gives the reasons: few users and high repair costs. Winter is a detail, not the main idea." },
      { prompt: "The first school garden was planted in 1995. Within ten years, more than twenty other schools had built gardens of their own, using the first one as a model and borrowing its teachers' lesson plans.", answers: ["v"], hint: "What did the other schools do?", why: "Other schools copied the first garden: a success that others copied." },
    ],
    tip: "Read the first and last sentence of each paragraph, then name its main idea in four words before you look at the list.",
  },
  {
    type: "matching_information",
    slug: "matching-information",
    name: "Matching information",
    what: "You find which paragraph contains a specific piece of information, such as a reason, an example or a comparison. A paragraph can be the answer more than once, or not at all.",
    steps: [
      "Underline the key idea in each statement and note what kind of information it is: a reason, a date, a comparison, an example.",
      "Scan paragraph by paragraph for that kind of information, not for the same words.",
      "Check that the whole detail matches. A paragraph can mention the topic without giving that information.",
    ],
    trap: "The statements are not in paragraph order. Do not assume the next answer comes later in the passage.",
    example: {
      text: "A: The bridge was designed in 1910.\nB: Building was delayed for three years by a shortage of steel.\nC: Today it carries more than 20,000 vehicles a day.",
      evidence: "by a shortage of steel",
      question: "Which paragraph gives a reason for a delay?",
      answer: "B",
      why: "Only B explains why something happened. A and C give a date and a number, not reasons.",
    },
    drillInstructions: "Which paragraph, A, B or C, contains the following information?",
    drillExtract: "A: The lighthouse was built on the island in 1852, after two ships were lost on nearby rocks in a single winter.\nB: For almost a century, keepers lived beside the tower with their families. Supplies arrived by boat every two weeks, weather permitting.\nC: Since the light was automated in 1987, the keepers' cottages have become a small museum, which attracts visitors every summer.",
    drillOptions: [
      { value: "A", label: "Paragraph A" },
      { value: "B", label: "Paragraph B" },
      { value: "C", label: "Paragraph C" },
    ],
    drill: [
      { prompt: "the reason the lighthouse was built", answers: ["A"], hint: "Which paragraph explains why, with an event that came first?", why: "A: it was built after two ships were lost on the rocks." },
      { prompt: "how people on the island received food and other goods", answers: ["B"], hint: "Look for a word that means food and goods.", why: "B: supplies arrived by boat every two weeks." },
      { prompt: "a change in the way the lighthouse works", answers: ["C"], hint: "Which paragraph describes the light working differently?", why: "C: the light was automated in 1987." },
      { prompt: "how long families lived at the lighthouse", answers: ["B"], hint: "Look for a length of time.", why: "B: for almost a century, keepers lived beside the tower with their families." },
      { prompt: "the time of year when the island is busiest", answers: ["C"], hint: "Which paragraph mentions a season?", why: "C: the museum attracts visitors every summer." },
    ],
    tip: "Decide what kind of information you need (a reason, a date, an example), then scan each paragraph for that, not for matching words.",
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
      { prompt: "The ferry is busier at weekends than during the week.", answers: ["TRUE"], hint: "What happens to demand at weekends?", why: "At weekends, demand rises sharply." },
      { prompt: "The operator already runs two vessels.", answers: ["FALSE"], hint: "What does the operator plan to do next year?", why: "The operator plans to add a second vessel, so it has only one now." },
    ],
    tip: "False means the passage says the opposite. Not Given means the passage does not say either way.",
  },
  {
    type: "ynng",
    slug: "yes-no-not-given",
    name: "Yes / No / Not Given",
    what: "You decide whether a statement agrees with the writer's views or claims. It appears with passages that argue a point.",
    steps: [
      "Find where the writer discusses the topic of the statement.",
      "Separate the writer's own view from views the writer reports from other people.",
      "Decide: the writer agrees means YES, the writer disagrees means NO, the writer gives no view means NOT GIVEN.",
    ],
    trap: "A view the writer reports, such as \u201csome critics argue\u201d, is not the writer's own view unless the writer says they agree with it.",
    example: {
      text: "Some economists claim that working from home reduces productivity. In my view, the evidence points the other way: most studies find small gains, not losses.",
      evidence: "In my view, the evidence points the other way",
      question: "Statement: The writer believes that working from home lowers productivity.",
      answer: "NO",
      why: "The writer reports the economists' claim, then disagrees with it.",
    },
    drillInstructions: "Read the extract, then answer YES, NO or NOT GIVEN about the writer's views.",
    drillExtract: "Many towns have replaced their markets with supermarkets, and few people seem to mind. I think this is a mistake. A market gives a town a centre in a way that a car park never can. Supporters of supermarkets point to lower prices, and that argument deserves to be taken seriously.",
    drill: [
      { prompt: "The writer regrets the loss of town markets.", answers: ["YES"], hint: "Look for where the writer says \u201cI think\u201d.", why: "\u201cI think this is a mistake\u201d shows the writer regrets it." },
      { prompt: "The writer believes the price argument for supermarkets should be ignored.", answers: ["NO"], hint: "What does the writer say about the price argument?", why: "The writer says it \u201cdeserves to be taken seriously\u201d." },
      { prompt: "The writer does most of their own shopping at markets.", answers: ["NOT GIVEN"], hint: "Does the writer say where they shop?", why: "The writer's own shopping habits are never mentioned." },
      { prompt: "The writer thinks a car park can give a town a centre.", answers: ["NO"], hint: "What does the writer say a car park never can do?", why: "A market gives a town a centre \u201cin a way that a car park never can\u201d." },
      { prompt: "The writer believes supermarkets will soon close down.", answers: ["NOT GIVEN"], hint: "Does the writer predict the future of supermarkets?", why: "The writer makes no prediction about supermarkets closing." },
    ],
    tip: "Separate the writer's view from views the writer reports. NOT GIVEN means the writer gives no view on it.",
  },
  {
    type: "multiple_choice",
    slug: "multiple-choice",
    name: "Multiple choice",
    what: "You choose the correct answer from three or four options. The wrong options are often mentioned in the passage but do not answer the question.",
    steps: [
      "Read the question and find the part of the passage it refers to, before you read the options.",
      "Answer the question in your own words first.",
      "Check each option against the passage. Rule out options that are wrong, only partly true, or not mentioned.",
    ],
    trap: "An option can be true according to the passage and still not answer the question that was asked.",
    example: {
      text: "The museum moved to its new building in 2015, mainly because the old one could not hold large exhibitions. The new site is also closer to the railway station.",
      evidence: "mainly because the old one could not hold large exhibitions",
      question: "Why did the museum move? A: to be nearer the station. B: the old building was too small for big exhibitions. C: the old building was unsafe.",
      answer: "B",
      why: "A is true, but it is not the main reason. C is not mentioned.",
    },
    drillInstructions: "Read the extract, then choose the correct letter, A, B or C.",
    drillExtract: "Researchers followed 200 city cyclists for a year. They found that the main reason people stopped cycling was not bad weather or the cost of a bike, but feeling unsafe in traffic. Riders who could use separate cycle lanes were twice as likely to still be cycling at the end of the study.",
    drill: [
      { prompt: "What did the researchers study?", options: [{ value: "A", label: "the price of bicycles" }, { value: "B", label: "200 cyclists over twelve months" }, { value: "C", label: "the weather in the city" }], answers: ["B"], hint: "Look at the first sentence.", why: "They \u201cfollowed 200 city cyclists for a year\u201d." },
      { prompt: "According to the study, why did most people stop cycling?", options: [{ value: "A", label: "bad weather" }, { value: "B", label: "the cost of a bike" }, { value: "C", label: "feeling unsafe in traffic" }], answers: ["C"], hint: "The passage mentions all three. Which one is the main reason?", why: "It was \u201cnot bad weather or the cost of a bike, but feeling unsafe in traffic\u201d." },
      { prompt: "What was linked to people continuing to cycle?", options: [{ value: "A", label: "separate cycle lanes" }, { value: "B", label: "cheaper bikes" }, { value: "C", label: "better weather" }], answers: ["A"], hint: "Who was still cycling at the end?", why: "Riders with separate cycle lanes were twice as likely to keep cycling." },
      { prompt: "Which reason for stopping cycling did the study reject?", options: [{ value: "A", label: "feeling unsafe" }, { value: "B", label: "bad weather" }, { value: "C", label: "lack of cycle lanes" }], answers: ["B"], hint: "The main reason was not ... or ...", why: "The main reason was \u201cnot bad weather or the cost of a bike\u201d." },
      { prompt: "Compared with other riders, cyclists with separate lanes were", options: [{ value: "A", label: "half as likely to stop." }, { value: "B", label: "twice as likely to keep cycling." }, { value: "C", label: "three times as likely to keep cycling." }], answers: ["B"], hint: "Find the number in the last sentence.", why: "They were \u201ctwice as likely to still be cycling at the end of the study\u201d." },
    ],
    tip: "Answer the question in your own words before reading the options, then rule out options that are true but answer a different question.",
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
      { prompt: "The canoe is the museum's", tail: "exhibit.", answers: ["oldest"], hint: "What kind of exhibit is it?", why: "“The museum's oldest exhibit is a wooden canoe”." },
      { prompt: "Because of the lack of oxygen, the wood did not", tail: ".", answers: ["rot"], hint: "What did the wood not do?", why: "“The wood did not rot”." },
    ],
    tip: "Copy words exactly from the passage and check the word limit.",
  },
  {
    type: "diagram_labelling",
    slug: "diagram-labelling",
    name: "Diagram labelling",
    what: "You label parts of a diagram with words from the passage, within a word limit. The diagram may show a machine, a building or a process.",
    steps: [
      "Study the diagram first: what it shows, and which parts are already labelled.",
      "Find the part of the passage that describes it. The labels usually follow the order of the description.",
      "Copy the words exactly and check the word limit.",
    ],
    trap: "The labels already on the diagram are your map. Find those words in the passage and the answers will be close by.",
    example: {
      text: "Water enters the tank through a narrow inlet at the top and leaves through a valve near the base.",
      evidence: "inlet",
      question: "Label the opening at the top of the tank, where water enters.",
      answer: "inlet",
      why: "The passage names it: \u201ca narrow inlet at the top\u201d.",
    },
    drillInstructions: "Label the diagram. Choose NO MORE THAN TWO WORDS from the extract for each answer.",
    drillExtract: "Rain falling on the roof runs into a gutter along its lower edge. From there, a downpipe carries the water to a mesh filter, which catches leaves and dirt. The clean water is stored in a large tank. When it is needed, a small pump pushes the water to a tap in the garden.",
    drillDiagram: "rain-harvest",
    drill: [
      { prompt: "Label 1", answers: ["gutter"], hint: "What runs along the lower edge of the roof?", why: "\u201cRain ... runs into a gutter along its lower edge\u201d." },
      { prompt: "Label 2", answers: ["mesh filter", "filter"], hint: "What catches leaves and dirt?", why: "The downpipe carries water \u201cto a mesh filter\u201d." },
      { prompt: "Label 3", answers: ["tank", "large tank"], hint: "Where is the clean water stored?", why: "\u201cThe clean water is stored in a large tank\u201d." },
    ],
    tip: "Use the labels already on the diagram to find the right part of the passage, then copy words exactly within the limit.",
  },
];

export const TYPE_NAMES: Record<QuestionType, string> = {
  matching_headings: "Matching headings",
  matching_information: "Matching information",
  tfng: "True / False / Not Given",
  ynng: "Yes / No / Not Given",
  multiple_choice: "Multiple choice",
  sentence_completion: "Sentence completion",
  diagram_labelling: "Diagram labelling",
  l_form_completion: "Form and note completion",
  l_multiple_choice: "Multiple choice (Listening)",
  l_matching: "Matching (Listening)",
  l_map_labelling: "Plan and map labelling",
  l_sentence_completion: "Sentence completion (Listening)",
  l_short_answer: "Short-answer questions",
};

export { LISTENING_LESSONS };

/** Reading lessons, then Listening lessons. */
export const ALL_LESSONS: Lesson[] = [...LESSONS, ...LISTENING_LESSONS];

/** The lessons of one skill, in path order. */
export function lessonsFor(skill: "reading" | "listening") {
  return skill === "listening" ? LISTENING_LESSONS : LESSONS;
}

export function getLesson(slug: string) {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function lessonForType(type: QuestionType) {
  return ALL_LESSONS.find((l) => l.type === type);
}
