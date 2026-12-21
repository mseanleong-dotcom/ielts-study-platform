import type { DrillItem } from "./types";
import { VOCAB_BANDS, type VocabBand } from "./vocabulary";

/**
 * Grammatical Range and Accuracy: grammar structures organised by the band they help a student reach.
 * Static, original content, labelled with the same Band 5 to Band 9 scheme as the Vocabulary word banks.
 * Some structures are also tagged with the JAE Language Use part that tests them, for Macau students
 * preparing both exams. JAE has no scoring, and nothing here changes IELTS or JAE scoring.
 */
export type GrammarBand = VocabBand;

export const GRAMMAR_BANDS: GrammarBand[] = VOCAB_BANDS;

/** JAE Section 1 (Language Use) units that test grammar. Slugs match src/content/jae.ts. */
export type JaeLanguageUnit = "vocabulary-grammar" | "cloze" | "spotting-errors" | "joining-sentences";

export const JAE_GRAMMAR_UNITS: Record<JaeLanguageUnit, string> = {
  "vocabulary-grammar": "Vocabulary and grammar in context",
  cloze: "Cloze passage",
  "spotting-errors": "Spotting errors in context",
  "joining-sentences": "Joining sentences",
};

export type GrammarStructure = {
  id: string;
  name: string;
  /** Where it helps most in IELTS. */
  use: string;
  what: string;
  /** The pattern, one line per form, each with a short example. */
  form: string[];
  /** Original example sentences on IELTS-style topics. */
  examples: string[];
  /** A typical error and its correction. */
  mistake: { wrong: string; right: string; why: string };
  /** JAE Language Use parts where this structure is tested. */
  jae?: JaeLanguageUnit[];
};

export type GrammarLevel = {
  band: GrammarBand;
  slug: string;
  /** Short title of what this band adds. */
  title: string;
  /** What an examiner sees at this band, in our own words. */
  blurb: string;
  /** How to get here from the band below. */
  goal: string;
  structures: GrammarStructure[];
  /** Multiple-choice quiz: each item has its own options, answered by letter. */
  quiz: DrillItem[];
};

/** One idea, written with the grammar of each band. */
export type GrammarLadder = { idea: string; versions: Record<GrammarBand, string>; how: string };

const abc = (...labels: string[]) => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const LEVELS: GrammarLevel[] = [
  {
    band: 5,
    slug: "band-5",
    title: "Accurate basics",
    blurb:
      "Mostly simple sentences. Attempts at longer sentences are less accurate, and errors in tenses, agreement and articles are frequent, sometimes making the meaning unclear.",
    goal: "Get the basic structures right every time: tense, agreement, articles and simple linking. Accurate simple sentences are the foundation for every higher band.",
    structures: [
      {
        id: "present-tenses",
        name: "Present simple and present continuous",
        use: "Writing Task 2 · Speaking Part 1",
        what:
          "Use the present simple for facts, habits and general truths, which is most of a Task 2 essay and Speaking Part 1. Use the present continuous for something happening now, or a change that is in progress.",
        form: [
          "Fact or habit: subject + verb (+s): Many students work part-time.",
          "Happening now or changing: am / is / are + verb-ing: More people are working from home.",
        ],
        examples: [
          "Most teenagers own a smartphone, and many use it for several hours a day.",
          "Cities are becoming more crowded as people move from the countryside.",
          "I usually cycle to work, but this month I'm taking the bus because my bike is broken.",
        ],
        mistake: {
          wrong: "Nowadays many people are believing that exams are too stressful.",
          right: "Nowadays many people believe that exams are too stressful.",
          why: "Verbs of thinking and feeling (believe, know, prefer, need, own) are rarely used in the continuous form.",
        },
        jae: ["vocabulary-grammar"],
      },
      {
        id: "past-and-perfect",
        name: "Past simple and present perfect",
        use: "Writing Task 1 · Speaking Parts 1 and 2",
        what:
          "Use the past simple for a finished time (last year, in 2010, two days ago). Use the present perfect for a period that continues up to now (since, for, so far, yet) or for experience when no time is given.",
        form: [
          "Finished time: past form: Prices rose in 2019.",
          "Up to now: have / has + past participle: Prices have risen since 2019.",
        ],
        examples: [
          "The town built a new library in 2015.",
          "Since then, the number of visitors has almost doubled.",
          "I have never lived abroad, but I spent a month in Beijing last summer.",
        ],
        mistake: {
          wrong: "I have visited Japan two years ago.",
          right: "I visited Japan two years ago.",
          why: "Ago names a finished time, so it needs the past simple.",
        },
        jae: ["vocabulary-grammar", "spotting-errors"],
      },
      {
        id: "agreement",
        name: "Subject-verb agreement",
        use: "Writing Tasks 1 and 2 · Speaking",
        what:
          "The verb must match its real subject. Take care with long subjects, where the subject is far from the verb, and with everyone, each and the number of, which take a singular verb.",
        form: [
          "One thing: The number of cars is rising.",
          "More than one: A number of students are absent today.",
          "Long subject: The cost of houses in big cities is high. (The subject is cost.)",
        ],
        examples: [
          "Everyone in my family enjoys cooking.",
          "The number of people who live alone has increased.",
          "One of the main reasons is the cost of public transport.",
        ],
        mistake: {
          wrong: "The quality of the schools in my area are very good.",
          right: "The quality of the schools in my area is very good.",
          why: "The subject is quality, not schools, so the verb is singular.",
        },
        jae: ["spotting-errors", "vocabulary-grammar"],
      },
      {
        id: "nouns-articles",
        name: "Countable and uncountable nouns, with articles",
        use: "Writing Tasks 1 and 2",
        what:
          "Some nouns cannot be counted and have no plural: information, advice, research, equipment, traffic, homework. Use a or an with one countable noun, the when the reader knows which one, and no article for things in general.",
        form: [
          "Uncountable: much / a lot of / some information (never informations).",
          "One countable thing: a university, an hour.",
          "In general: Children need exercise. (no the)",
          "A specific one: The park near my flat is always busy.",
        ],
        examples: [
          "Teachers can give students useful advice about careers.",
          "There is too much traffic in the city centre during the rush hour.",
          "Governments should invest more in scientific research.",
        ],
        mistake: {
          wrong: "The governments should spend more money on the research.",
          right: "Governments should spend more money on research.",
          why: "When you mean things in general, use a plural or uncountable noun with no article.",
        },
        jae: ["spotting-errors", "cloze"],
      },
      {
        id: "simple-linking",
        name: "Joining ideas with and, but, so and because",
        use: "Writing Tasks 1 and 2 · Speaking",
        what:
          "Two short ideas often read better as one sentence. Use and to add, but to contrast, so for a result and because for a reason. Put a comma before but and so when they join two full sentences.",
        form: [
          "Reason: Many people drive because buses are slow.",
          "Result: Buses are slow, so many people drive.",
          "Contrast: Buses are cheap, but they are often late.",
        ],
        examples: [
          "I enjoy living in a big city because there is always something to do.",
          "The rent was too high, so we moved to a smaller flat.",
          "Online shopping is convenient, but it can be hard to return items.",
        ],
        mistake: {
          wrong: "Because the bus was late. I missed the first class.",
          right: "Because the bus was late, I missed the first class.",
          why: "A because clause cannot stand alone as a sentence. Join it to the main clause with a comma.",
        },
        jae: ["joining-sentences"],
      },
    ],
    quiz: [
      {
        prompt: "Online shopping ___ more popular every year.",
        options: abc("is becoming", "becomes now", "has become since", "was becoming"),
        answers: ["A"],
        hint: "Every year shows a change that is still in progress.",
        why: "A change in progress now takes the present continuous: is becoming.",
      },
      {
        prompt: "My family ___ to this city in 2018.",
        options: abc("moved", "has moved", "have moved", "is moving"),
        answers: ["A"],
        hint: "In 2018 is a finished time.",
        why: "A finished time takes the past simple: moved.",
      },
      {
        prompt: "I ___ in this flat since I started university.",
        options: abc("have lived", "live", "lived", "am living"),
        answers: ["A"],
        hint: "Since links a past start to now.",
        why: "Since + a starting point needs the present perfect: have lived.",
      },
      {
        prompt: "The number of students who study abroad ___ every year.",
        options: abc("increases", "increase", "are increasing", "have increased"),
        answers: ["A"],
        hint: "What is the real subject: number or students?",
        why: "The subject is the number, which is singular, so the verb is increases.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "Teachers gave us some useful advice.",
          "Teachers gave us some useful advices.",
          "Teachers gave us an useful advice.",
          "Teachers gave us many useful advice.",
        ),
        answers: ["A"],
        hint: "Advice is uncountable.",
        why: "Advice has no plural and takes some or a lot of, never an, a or many.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "Children need exercise to stay healthy.",
          "The children need the exercise to stay healthy.",
          "A children need exercise to stay healthy.",
          "Children need an exercise to stay healthy.",
        ),
        answers: ["A"],
        hint: "This is about children and exercise in general.",
        why: "For things in general, use a plural or uncountable noun with no article.",
      },
      {
        prompt: "The library was closed, ___ we studied at a café.",
        options: abc("so", "because", "but", "although"),
        answers: ["A"],
        hint: "The second idea is a result of the first.",
        why: "So introduces a result: the library was closed, so we went somewhere else.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "Because it was raining, the match was cancelled.",
          "Because it was raining. The match was cancelled.",
          "Because it was raining, so the match was cancelled.",
          "It was raining because the match was cancelled.",
        ),
        answers: ["A"],
        hint: "A because clause needs a main clause, and English does not use because and so together.",
        why: "Because + reason, then a comma and the main clause. One linker joins two ideas.",
      },
    ],
  },
  {
    band: 6,
    slug: "band-6",
    title: "A mix of simple and complex sentences",
    blurb:
      "A mix of simple and complex sentences, but with limited flexibility. Errors in grammar and punctuation appear, though they rarely make the meaning unclear.",
    goal: "Use complex sentences regularly: contrast, relative clauses, conditionals and the passive. Keep the errors small enough that the reader never has to guess.",
    structures: [
      {
        id: "contrast-clauses",
        name: "Contrast: although, while and whereas",
        use: "Writing Tasks 1 and 2 · Speaking Part 3",
        what:
          "A contrast clause shows two sides in one sentence. Use although for a surprising contrast, and while or whereas to compare two facts, which is very useful in Task 1.",
        form: [
          "Although + clause, main clause: Although cars are convenient, they cause pollution.",
          "Fact, whereas + fact: Men preferred football, whereas women preferred tennis.",
        ],
        examples: [
          "Although the city is expensive, many young people want to live there.",
          "While some parents want more homework, others think children need free time.",
          "Spending on food fell, whereas spending on transport rose sharply.",
        ],
        mistake: {
          wrong: "Although the city is expensive, but many people want to live there.",
          right: "Although the city is expensive, many people want to live there.",
          why: "Although already links the two ideas. English never uses although and but together.",
        },
        jae: ["joining-sentences", "spotting-errors"],
      },
      {
        id: "defining-relatives",
        name: "Defining relative clauses: who, which, that, where, whose",
        use: "Writing Task 2 · Speaking",
        what:
          "A defining relative clause tells the reader exactly which person or thing you mean. Use who for people, which or that for things, where for places and whose for possession. No commas.",
        form: [
          "People: Students who work part-time learn to manage their time.",
          "Things: Jobs which (that) require a degree are usually better paid.",
          "Places: This is the park where I learned to ride a bike.",
          "Possession: Children whose parents read to them often enjoy books.",
        ],
        examples: [
          "People who exercise regularly tend to sleep better.",
          "The app that I use most is a language-learning app.",
          "I grew up in a small town where everyone knew each other.",
        ],
        mistake: {
          wrong: "Students who they study abroad become more independent.",
          right: "Students who study abroad become more independent.",
          why: "The relative pronoun replaces the subject, so do not repeat it with they.",
        },
        jae: ["joining-sentences", "cloze"],
      },
      {
        id: "conditionals-1-2",
        name: "First and second conditionals",
        use: "Writing Task 2 · Speaking Part 3",
        what:
          "Use the first conditional for a real possibility in the future, and the second for something imagined or unlikely. Both are useful for giving solutions and their results.",
        form: [
          "Real future: If + present, will + verb: If the city builds more cycle lanes, more people will cycle.",
          "Imagined: If + past, would + verb: If I had more free time, I would learn the piano.",
        ],
        examples: [
          "If students get enough sleep, they will concentrate better in class.",
          "If public transport were free, fewer people would drive to work.",
          "What would you do if you won a lot of money?",
        ],
        mistake: {
          wrong: "If the government will raise taxes, people will spend less.",
          right: "If the government raises taxes, people will spend less.",
          why: "After if, use the present simple to talk about the future, not will.",
        },
        jae: ["vocabulary-grammar"],
      },
      {
        id: "passive",
        name: "The passive: present and past",
        use: "Writing Task 1 (processes and maps) · Writing Task 2",
        what:
          "Use the passive when the action matters more than who does it. It is essential for process diagrams and map changes, and it makes Task 2 sound more formal.",
        form: [
          "Present: am / is / are + past participle: The leaves are dried in the sun.",
          "Past: was / were + past participle: A new bridge was built in 1998.",
        ],
        examples: [
          "First, the bottles are collected and taken to a recycling plant.",
          "Between 2000 and 2020, the old factory was replaced by a shopping centre.",
          "Too much food is wasted in wealthy countries.",
        ],
        mistake: {
          wrong: "The fruit is wash and then cut into small pieces.",
          right: "The fruit is washed and then cut into small pieces.",
          why: "The passive needs the past participle (washed), not the base verb.",
        },
        jae: ["vocabulary-grammar", "spotting-errors"],
      },
      {
        id: "comparing",
        name: "Comparing data: comparatives and superlatives",
        use: "Writing Task 1 · Speaking Part 3",
        what:
          "Task 1 is mostly comparison. Use -er or more for two things, the -est or the most for the top of a group, and as ... as or twice as many ... as for exact differences. Add much, far or slightly to show the size of the gap.",
        form: [
          "Two things: Rent was higher than food.",
          "Top of a group: Japan had the highest figure.",
          "Exact difference: Spain received twice as many visitors as Portugal.",
          "Size of gap: Spending on rent was slightly higher than spending on food.",
        ],
        examples: [
          "Coffee was far more popular than tea among young adults.",
          "The smallest group was people over 65.",
          "Women spent almost as much time online as men.",
        ],
        mistake: {
          wrong: "Rice was more cheaper than bread.",
          right: "Rice was cheaper than bread.",
          why: "Use -er or more, never both together.",
        },
        jae: ["vocabulary-grammar", "spotting-errors"],
      },
      {
        id: "modals",
        name: "Modal verbs for advice, duty and possibility",
        use: "Writing Task 2 · Speaking Part 3",
        what:
          "Modal verbs let you give advice (should, ought to), say what is necessary (must, have to) and talk about possibility (may, might, could). A modal is followed by the base verb with no to, except ought to and have to.",
        form: [
          "Advice: Schools should teach cooking.",
          "Necessity: Drivers must wear a seat belt.",
          "Possibility: This policy might reduce traffic.",
        ],
        examples: [
          "Governments should invest more in public transport.",
          "Students have to choose their subjects at the age of 16.",
          "Working from home could save people a great deal of time.",
        ],
        mistake: {
          wrong: "Schools should to teach children how to cook.",
          right: "Schools should teach children how to cook.",
          why: "Should is followed by the base verb, with no to.",
        },
        jae: ["vocabulary-grammar"],
      },
    ],
    quiz: [
      {
        prompt: "___ the hotel was expensive, we really enjoyed our stay.",
        options: abc("Although", "Because", "Despite", "However"),
        answers: ["A"],
        hint: "The second idea is surprising, and a full clause follows the gap.",
        why: "Although + clause shows a surprising contrast. Despite needs a noun, and however cannot join two clauses like this.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "Children who grow up with pets are often more responsible.",
          "Children who they grow up with pets are often more responsible.",
          "Children which grow up with pets are often more responsible.",
          "Children, who grow up with pets are often more responsible.",
        ),
        answers: ["A"],
        hint: "People take who, and the pronoun replaces the subject.",
        why: "Who for people, no extra they, and no comma in a defining clause.",
      },
      {
        prompt: "This is the café ___ I first met my best friend.",
        options: abc("where", "which", "who", "whose"),
        answers: ["A"],
        hint: "The gap introduces a place where something happened.",
        why: "Where introduces a clause about what happened in a place.",
      },
      {
        prompt: "If the council ___ more trees, the streets will be cooler in summer.",
        options: abc("plants", "will plant", "planted", "would plant"),
        answers: ["A"],
        hint: "The main clause uses will, so this is a real future possibility.",
        why: "A first conditional uses the present simple after if: If the council plants ...",
      },
      {
        prompt: "If I ___ in the countryside, I would have a big garden.",
        options: abc("lived", "live", "will live", "would live"),
        answers: ["A"],
        hint: "The main clause has would: this is an imagined situation.",
        why: "A second conditional uses the past simple after if: If I lived ...",
      },
      {
        prompt: "In the next stage, the clay ___ into bricks.",
        options: abc("is shaped", "shapes", "is shape", "has shaping"),
        answers: ["A"],
        hint: "The clay does not do the action. Someone does it to the clay.",
        why: "Process descriptions use the present passive: is + past participle.",
      },
      {
        prompt: "In 2020, car sales in Germany were ___ those in France.",
        options: abc("twice as high as", "twice higher as", "two times more higher than", "twice as higher than"),
        answers: ["A"],
        hint: "The pattern is twice as + adjective + as.",
        why: "Twice as high as is the correct pattern for an exact difference.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "People should drink more water.",
          "People should to drink more water.",
          "People should drinking more water.",
          "People should drinks more water.",
        ),
        answers: ["A"],
        hint: "A modal verb is followed by the base verb.",
        why: "Should + base verb, with no to and no -s.",
      },
    ],
  },
  {
    band: 7,
    slug: "band-7",
    title: "Frequent error-free complex sentences",
    blurb:
      "A variety of complex structures used with some flexibility. Many sentences are completely error-free, and grammar and punctuation are generally well controlled, with only a few errors.",
    goal: "Widen your range with relative and participle clauses, noun phrases and all the conditionals, and make most of your complex sentences error-free.",
    structures: [
      {
        id: "non-defining-relatives",
        name: "Non-defining relative clauses, and which to comment",
        use: "Writing Tasks 1 and 2 · Speaking",
        what:
          "A non-defining clause adds extra information about something already clear, between commas. Which can also comment on a whole idea. Never use that in a non-defining clause.",
        form: [
          "Extra information: My grandmother, who is 85, still swims every day.",
          "Comment on the whole idea: Many graduates cannot find work, which is a waste of their training.",
        ],
        examples: [
          "Macau, which is one of the most densely populated places in the world, has very little space for new parks.",
          "Coal use fell sharply after 2010, which was largely due to the growth of wind power.",
          "My older brother, whose advice I always trust, told me to study engineering.",
        ],
        mistake: {
          wrong: "My hometown which is in the south is famous for its tea.",
          right: "My hometown, which is in the south, is famous for its tea.",
          why: "The clause adds extra information about one known place, so it needs commas.",
        },
        jae: ["joining-sentences"],
      },
      {
        id: "participle-clauses",
        name: "Participle clauses",
        use: "Writing Tasks 1 and 2",
        what:
          "An -ing or -ed clause can replace a full clause, making writing more concise. The participle must describe the subject of the main clause.",
        form: [
          "Active, before: Having finished school, many teenagers take a gap year.",
          "Passive meaning: Built in 1890, the station is the oldest in the city.",
          "Result, at the end (Task 1): Sales rose steadily, reaching a peak of 80 units in June.",
        ],
        examples: [
          "Faced with rising rents, many families are leaving the city centre.",
          "The number of visitors doubled, rising from 2 million to 4 million.",
          "Feeling nervous before my first exam, I went for a long walk.",
        ],
        mistake: {
          wrong: "Walking to school, the rain started.",
          right: "While I was walking to school, it started to rain.",
          why: "The rain was not walking. A participle clause must describe the subject of the main clause.",
        },
        jae: ["joining-sentences"],
      },
      {
        id: "noun-phrases",
        name: "Noun phrases (nominalisation)",
        use: "Writing Tasks 1 and 2",
        what:
          "Turning verbs and adjectives into nouns lets you pack more information into a sentence and gives Writing an academic tone.",
        form: [
          "There was + adjective + noun + in: There was a sharp rise in sales.",
          "The + noun + of: The closure of local shops has changed the high street.",
        ],
        examples: [
          "The rapid growth of online shopping has led to the closure of many small shops.",
          "There was a slight fall in the proportion of students living at home.",
          "A lack of affordable housing is a major concern for young workers.",
        ],
        mistake: {
          wrong: "There was a significantly increase in house prices.",
          right: "There was a significant increase in house prices.",
          why: "A noun is described by an adjective (significant), not an adverb (significantly).",
        },
        jae: ["spotting-errors"],
      },
      {
        id: "conditionals-3-mixed",
        name: "Third and mixed conditionals",
        use: "Speaking Parts 2 and 3 · Writing Task 2",
        what:
          "Use the third conditional to imagine a different past, and a mixed conditional when a different past would change the present. They are natural when you talk about experiences and regrets.",
        form: [
          "Different past: If + had + past participle, would have + past participle: If I had studied harder, I would have passed.",
          "Past changes now: If + had + past participle, would + verb: If I had learned to swim as a child, I would feel safer at the beach now.",
        ],
        examples: [
          "If the city had invested in the metro earlier, traffic would not have become so bad.",
          "If I hadn't joined the drama club, I wouldn't have met my closest friends.",
          "If I had chosen science, I would be a doctor now.",
        ],
        mistake: {
          wrong: "If they would have planned better, the event would have been a success.",
          right: "If they had planned better, the event would have been a success.",
          why: "Would have never goes in the if clause. Use had + past participle there.",
        },
        jae: ["vocabulary-grammar"],
      },
      {
        id: "verb-patterns",
        name: "Verb patterns: -ing or to + verb",
        use: "Writing Task 2 · Speaking",
        what:
          "Some verbs are followed by -ing (avoid, enjoy, consider, suggest, be worth), some by to + verb (decide, refuse, afford, aim), and some by an object + to (encourage, allow, persuade someone to). After a preposition, always use -ing.",
        form: [
          "-ing: Parents should avoid giving children too much sugar.",
          "to + verb: Many families cannot afford to buy a home.",
          "object + to: Schools should encourage pupils to read for pleasure.",
          "preposition + -ing: I'm interested in learning Japanese.",
        ],
        examples: [
          "It is worth spending more on good-quality shoes.",
          "The government aims to cut carbon emissions by half.",
          "I'm looking forward to starting university.",
        ],
        mistake: {
          wrong: "The government should encourage people using public transport.",
          right: "The government should encourage people to use public transport.",
          why: "Encourage is followed by an object + to + verb.",
        },
        jae: ["vocabulary-grammar", "cloze", "spotting-errors"],
      },
      {
        id: "hedging",
        name: "Hedging: tend to, be likely to, it could be argued",
        use: "Writing Task 2 · Speaking Part 3",
        what:
          "Strong claims such as \"all teenagers are addicted to their phones\" are easy to disagree with. Higher-band answers soften claims with grammar, which makes an argument sound careful and fair.",
        form: [
          "tend to + verb: Young people tend to spend more time online.",
          "be likely / unlikely to + verb: Prices are likely to rise again.",
          "It could be argued that + clause: It could be argued that exams test memory more than skill.",
          "may well + verb: This policy may well reduce traffic.",
        ],
        examples: [
          "Students who work part-time tend to manage their time better.",
          "Electric cars are unlikely to solve the problem of congestion.",
          "It could be argued that tourism benefits local people more than anyone else.",
        ],
        mistake: {
          wrong: "Young people are tend to spend more money online.",
          right: "Young people tend to spend more money online.",
          why: "Tend is a verb, so it does not need are.",
        },
      },
    ],
    quiz: [
      {
        prompt: "Which sentence is punctuated correctly?",
        options: abc(
          "Hong Kong, which has a population of over seven million, is very densely populated.",
          "Hong Kong which has a population of over seven million, is very densely populated.",
          "Hong Kong, that has a population of over seven million, is very densely populated.",
          "Hong Kong which has a population of over seven million is very densely populated.",
        ),
        answers: ["A"],
        hint: "Extra information about a named place goes between two commas, and that is not used.",
        why: "A non-defining clause needs a comma at each end and uses which, not that.",
      },
      {
        prompt: "The price of oil rose sharply, ___ caused transport costs to increase.",
        options: abc("which", "that", "what", "it"),
        answers: ["A"],
        hint: "The gap refers to the whole idea before the comma.",
        why: "Which after a comma can comment on a whole clause. That and what cannot, and it would create two sentences joined by a comma.",
      },
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "Having lost his job, my uncle started his own business.",
          "Having lost his job, a new business was started by my uncle.",
          "Having lost his job, the business was started.",
          "Lost his job, my uncle started his own business.",
        ),
        answers: ["A"],
        hint: "Who lost the job? That person must be the subject of the main clause.",
        why: "The participle clause describes my uncle, who is the subject of the main clause.",
      },
      {
        prompt: "Visitor numbers rose steadily, ___ a peak of 5 million in 2019.",
        options: abc("reaching", "reached", "and reaching to", "to reached"),
        answers: ["A"],
        hint: "An -ing clause can add the result at the end of a Task 1 sentence.",
        why: "Reaching a peak of ... is an active participle clause that adds the result.",
      },
      {
        prompt: "There was a ___ in the number of people cycling to work.",
        options: abc("dramatic increase", "dramatically increase", "dramatic increased", "dramatically increasing"),
        answers: ["A"],
        hint: "After a, you need an adjective + noun.",
        why: "A noun phrase: an adjective (dramatic) + a noun (increase).",
      },
      {
        prompt: "If I ___ about the traffic, I would have left home earlier.",
        options: abc("had known", "knew", "would have known", "have known"),
        answers: ["A"],
        hint: "The main clause has would have: this is about a different past.",
        why: "The third conditional uses had + past participle in the if clause.",
      },
      {
        prompt: "My parents always encouraged me ___ a musical instrument.",
        options: abc("to learn", "learning", "learn", "for learning"),
        answers: ["A"],
        hint: "Encourage + person + ...",
        why: "Encourage someone to do something.",
      },
      {
        prompt: "Which sentence makes a careful, hedged claim?",
        options: abc(
          "Children who read regularly tend to do better at school.",
          "Children who read always do better at school.",
          "Every child who reads does better at school.",
          "Reading is the only way children do better at school.",
        ),
        answers: ["A"],
        hint: "Look for the sentence that is hard to disagree with.",
        why: "Tend to softens the claim, so it matches what the evidence can actually show.",
      },
    ],
  },
  {
    band: 8,
    slug: "band-8",
    title: "A wide range, used flexibly",
    blurb:
      "A wide range of structures used flexibly. Most sentences are error-free, and any errors are occasional slips rather than gaps in knowledge.",
    goal: "Use structures that control emphasis and attitude, such as cleft sentences, inversion, reporting passives and past modals, naturally and only where they fit.",
    structures: [
      {
        id: "cleft",
        name: "Cleft sentences for emphasis",
        use: "Speaking Part 3 · Writing Task 2",
        what:
          "A cleft sentence splits one idea into two parts to put the focus on the most important part. It is very natural in Speaking, and useful to state your main point in Writing.",
        form: [
          "What + clause + is / was: What worries many parents is the cost of university.",
          "It is / was ... that / who: It was my aunt who taught me to cook.",
          "The reason why ... is that: The reason why I chose this course is that it includes a work placement.",
        ],
        examples: [
          "What I like most about my city is the street food.",
          "It is not the cost of fuel but the lack of parking that stops people driving into town.",
          "What the government needs to do is make housing more affordable.",
        ],
        mistake: {
          wrong: "What I like it most about my city is the food.",
          right: "What I like most about my city is the food.",
          why: "What is already the object of like, so do not add it.",
        },
      },
      {
        id: "inversion",
        name: "Inversion after negative and limiting words",
        use: "Writing Task 2 · Speaking Part 3 (sparingly)",
        what:
          "After not only, only when, rarely, never and little at the start of a sentence, the auxiliary comes before the subject, as in a question. Use it once or twice in an essay, never in every paragraph.",
        form: [
          "Not only + auxiliary + subject ..., but ... also: Not only does cycling save money, but it also keeps people fit.",
          "Only when / Only after + clause, auxiliary + subject: Only when prices fall will more people buy electric cars.",
          "Rarely / Never / Seldom + auxiliary + subject: Rarely have I seen such a crowded beach.",
        ],
        examples: [
          "Not only are fast-food meals unhealthy, but they are also surprisingly expensive.",
          "Only after the factory closed did residents realise how much the town depended on it.",
          "Never before have so many people worked from home.",
        ],
        mistake: {
          wrong: "Not only cycling saves money, but also it keeps people fit.",
          right: "Not only does cycling save money, but it also keeps people fit.",
          why: "After not only at the start, invert with an auxiliary (does cycling save). Also normally comes after the subject in the second part.",
        },
        jae: ["joining-sentences"],
      },
      {
        id: "reporting-passive",
        name: "Passive reporting structures",
        use: "Writing Task 2",
        what:
          "Reporting what people generally believe, without naming who, sounds objective and academic. There are two patterns, and the second can also refer to the past.",
        form: [
          "It is + believed / thought / estimated + that: It is estimated that a third of all food is wasted.",
          "Subject + is + believed + to + verb: Exercise is thought to improve memory.",
          "About the past: Subject + is + thought + to have + past participle: The temple is believed to have been built in the 16th century.",
        ],
        examples: [
          "It is widely accepted that regular exercise reduces stress.",
          "Social media is said to make young people less patient.",
          "The first coffee plants are thought to have grown in Ethiopia.",
        ],
        mistake: {
          wrong: "Coffee is thought that it originated in Ethiopia.",
          right: "Coffee is thought to have originated in Ethiopia.",
          why: "When the thing is the subject, use to + verb, or to have + past participle for the past. Use that only after It is thought.",
        },
      },
      {
        id: "past-modals",
        name: "Past modals: should have, might have, must have, needn't have",
        use: "Speaking Parts 2 and 3",
        what:
          "Modal + have + past participle lets you talk about regrets, criticism and guesses about the past. It sounds very natural when you tell a story in Part 2.",
        form: [
          "Regret or criticism: should have / shouldn't have: I should have booked earlier.",
          "A guess: might / may / could have: She might have missed the bus.",
          "Sure it happened: must have: You must have been exhausted.",
          "Sure it did not: can't have: He can't have seen the message.",
          "Done but not necessary: needn't have: We needn't have brought umbrellas.",
        ],
        examples: [
          "Looking back, I should have chosen a course with more practical work.",
          "The city might have avoided the floods if it had built better drains.",
          "We needn't have queued for so long, because tickets were available online.",
        ],
        mistake: {
          wrong: "She must have forget her keys.",
          right: "She must have forgotten her keys.",
          why: "Modal + have is followed by the past participle (forgotten).",
        },
        jae: ["vocabulary-grammar", "spotting-errors"],
      },
      {
        id: "concession",
        name: "Advanced concession: despite, even though, however + adjective",
        use: "Writing Task 2 · Speaking Part 3",
        what:
          "Concession admits one side before making your point. Despite and in spite of take a noun or -ing form, even though is stronger than although, and however + adjective means it does not matter how.",
        form: [
          "Despite / In spite of + noun or -ing: Despite the rain, the match went ahead.",
          "Despite the fact that + clause: Despite the fact that it was raining, the match went ahead.",
          "Even though + clause: Even though tickets were expensive, the concert sold out.",
          "However + adjective + subject + verb: However hard I try, I cannot wake up early.",
        ],
        examples: [
          "Despite having a degree, many graduates struggle to find work in their field.",
          "Even though the new law is unpopular, it has made the roads safer.",
          "However useful technology may be, it cannot replace a good teacher.",
        ],
        mistake: {
          wrong: "Despite it was raining, we went to the beach.",
          right: "Despite the rain, we went to the beach.",
          why: "Despite is followed by a noun or -ing form, never a full clause, unless you add the fact that.",
        },
        jae: ["joining-sentences", "spotting-errors"],
      },
    ],
    quiz: [
      {
        prompt: "Which sentence is correct?",
        options: abc(
          "What surprised me most was how friendly everyone was.",
          "What surprised me most it was how friendly everyone was.",
          "What it surprised me most was how friendly everyone was.",
          "That surprised me most was how friendly everyone was.",
        ),
        answers: ["A"],
        hint: "What + clause + was + the focus, with no extra it.",
        why: "A what-cleft: What surprised me most was ... puts the focus on the end.",
      },
      {
        prompt: "It was my teacher ___ persuaded me to apply for the scholarship.",
        options: abc("who", "which", "whom she", "what"),
        answers: ["A"],
        hint: "It was + person + ... introduces the person who did it.",
        why: "An it-cleft about a person uses who (or that).",
      },
      {
        prompt: "Not only ___ the new bridge cut journey times, but it also reduced traffic in the old town.",
        options: abc("did", "is", "was", "it"),
        answers: ["A"],
        hint: "After not only at the start, put an auxiliary before the subject. The main verb cut is in the base form.",
        why: "Not only did the bridge cut ... is the inverted past simple.",
      },
      {
        prompt: "Only when the results came out ___ how much she had improved.",
        options: abc("did she realise", "she realised", "she did realise", "realised she"),
        answers: ["A"],
        hint: "Only when + clause at the start causes inversion in the main clause.",
        why: "After Only when ..., the main clause inverts: did she realise.",
      },
      {
        prompt: "The castle ___ in the 12th century.",
        options: abc("is believed to have been built", "is believed that it was built", "believes to have been built", "is believed to build"),
        answers: ["A"],
        hint: "The castle is the subject, and the building happened in the past.",
        why: "Subject + is believed + to have been + past participle reports a past passive action.",
      },
      {
        prompt: "I failed the driving test. I ___ more lessons first.",
        options: abc("should have taken", "should take", "must have taken", "should have took"),
        answers: ["A"],
        hint: "This is a regret about the past.",
        why: "Should have + past participle (taken) expresses a past regret.",
      },
      {
        prompt: "The streets are wet. It ___ in the night.",
        options: abc("must have rained", "should have rained", "must rain", "can't have rained"),
        answers: ["A"],
        hint: "You are almost sure about what happened.",
        why: "Must have + past participle is a confident guess about the past.",
      },
      {
        prompt: "___ the high cost, more and more students are choosing to study abroad.",
        options: abc("Despite", "Although", "Even though", "However"),
        answers: ["A"],
        hint: "A noun phrase, not a clause, follows the gap.",
        why: "Despite + noun phrase (the high cost). Although and even though need a clause.",
      },
    ],
  },
  {
    band: 9,
    slug: "band-9",
    title: "Full flexibility and control",
    blurb:
      "A wide range of structures used with full flexibility and accuracy. Errors are very rare slips. Structures are chosen for their effect, not to show off.",
    goal: "Use formal and less common structures naturally, vary sentence length for effect, and avoid repetition with substitution and ellipsis. Every structure should serve the meaning.",
    structures: [
      {
        id: "formal-conditionals",
        name: "Formal conditionals: Had, Should and Were",
        use: "Writing Task 2",
        what:
          "In formal writing, the if can be dropped and the auxiliary moved to the front. Use it once in an essay for a precise, formal effect.",
        form: [
          "Had + subject + past participle: Had the council acted sooner, the flooding would have been less severe.",
          "Should + subject + verb: Should you need help, ask a librarian.",
          "Were + subject + to + verb: Were the government to ban cars, the centre would be much quieter.",
        ],
        examples: [
          "Had more funding been available, the project could have been completed on time.",
          "Were tuition to become free, demand for places would rise sharply.",
          "Should the trend continue, half of all shopping will be done online by 2035.",
        ],
        mistake: {
          wrong: "If had the council acted sooner, the flooding would have been less severe.",
          right: "Had the council acted sooner, the flooding would have been less severe.",
          why: "The inversion replaces if. Do not use both.",
        },
        jae: ["joining-sentences"],
      },
      {
        id: "fronting",
        name: "Fronting for cohesion and emphasis",
        use: "Writing Task 2",
        what:
          "Moving a phrase to the front of the sentence links it to the one before, or puts the key idea in focus. The subject and verb then swap places.",
        form: [
          "Of + adjective + concern / importance + is: Of greater concern is the effect on young children.",
          "Adjective first: Equally important is the cost of maintenance.",
          "Such + be + noun + that: Such was the demand that tickets sold out in an hour.",
        ],
        examples: [
          "Of particular concern is the rise in childhood obesity.",
          "Far more worrying are the long-term effects on mental health.",
          "Such is the pace of change that many workers will need to retrain several times.",
        ],
        mistake: {
          wrong: "Such was the demand so the tickets sold out in an hour.",
          right: "Such was the demand that the tickets sold out in an hour.",
          why: "Such ... is completed with that, not so.",
        },
      },
      {
        id: "substitution",
        name: "Substitution and ellipsis",
        use: "Speaking Part 3 · Writing Task 2",
        what:
          "Avoid repeating words by replacing them (do so, one, ones, the former, the latter) or by leaving out words the listener can recover. Fluent speakers do this all the time.",
        form: [
          "do so: Many firms want to cut costs, and some have already done so.",
          "the former / the latter: Trains and planes both link the two cities; the former are cheaper, the latter faster.",
          "if so / if not: Is the plan affordable? If so, it should start next year.",
          "Leaving out words: Some people enjoy city life, but I don't.",
        ],
        examples: [
          "Older people tend to prefer printed newspapers, while younger ones read the news on their phones.",
          "Some argue that homework should be banned. I would not go that far.",
          "Will robots replace teachers? I hope not.",
        ],
        mistake: {
          wrong: "Some people prefer to live alone, but I don't prefer it.",
          right: "Some people prefer to live alone, but I don't.",
          why: "The auxiliary alone (I don't) carries the meaning. Repeating prefer it sounds unnatural.",
        },
      },
      {
        id: "complex-noun-phrases",
        name: "Complex noun phrases and apposition",
        use: "Writing Tasks 1 and 2",
        what:
          "Precise writing often puts information into one well-built noun phrase: a noun with a phrase that renames it (apposition), or with information after it, instead of a chain of short sentences.",
        form: [
          "Apposition: Mr Lam, a retired engineer, volunteers at the library.",
          "Noun + phrase after it: a three-year scheme to train nurses in rural areas.",
          "Instead of a chain of 's: the rise in the employment rate among young people.",
        ],
        examples: [
          "Solar power, once an expensive niche technology, now supplies a large share of the country's electricity.",
          "The proportion of households with at least one car rose to 80%.",
          "A ban on single-use plastic bags, the first of its kind in the region, came into force in 2019.",
        ],
        mistake: {
          wrong: "The city's young people's employment rate's rise was small.",
          right: "The rise in the employment rate among the city's young people was small.",
          why: "A long chain of 's is hard to read. Use of, in and among to build the phrase.",
        },
      },
      {
        id: "subjunctive",
        name: "The formal subjunctive after recommend, insist and essential",
        use: "Writing Task 2",
        what:
          "After verbs and adjectives of importance, formal English uses the base verb for every subject, with no -s. British English often uses should + verb instead, which is also correct.",
        form: [
          "recommend / insist / suggest / demand + that + subject + base verb: The report recommends that every school appoint a counsellor.",
          "It is essential / vital / important + that + subject + base verb: It is essential that every child have access to clean water.",
        ],
        examples: [
          "Doctors recommend that everyone take regular breaks from screens.",
          "It is vital that the policy be reviewed every five years.",
          "The residents insisted that the park remain open to the public.",
        ],
        mistake: {
          wrong: "The doctor recommended that he takes more exercise.",
          right: "The doctor recommended that he take more exercise.",
          why: "After recommend that, use the base verb (take) or should + verb, not -s.",
        },
      },
    ],
    quiz: [
      {
        prompt: "___ the warning earlier, fewer people would have been affected.",
        options: abc("Had the authorities issued", "If had the authorities issued", "The authorities had issued", "Had the authorities issue"),
        answers: ["A"],
        hint: "Drop if and move had to the front.",
        why: "Had + subject + past participle replaces If the authorities had issued.",
      },
      {
        prompt: "___ any problems arise, please contact the course leader.",
        options: abc("Should", "Would", "Had", "If should"),
        answers: ["A"],
        hint: "This is a formal version of If any problems arise.",
        why: "Should + subject + verb is a formal first conditional.",
      },
      {
        prompt: "Of even greater importance ___ the need for affordable childcare.",
        options: abc("is", "are", "it is", "has"),
        answers: ["A"],
        hint: "After fronting, the verb comes before its subject. What is the subject?",
        why: "The subject is the need, which is singular, so the verb is is.",
      },
      {
        prompt: "Such was the noise ___ nobody could hear the speaker.",
        options: abc("that", "so", "which", "as"),
        answers: ["A"],
        hint: "Such ... is completed by one particular word.",
        why: "Such + be + noun + that + result.",
      },
      {
        prompt: "Many cities planned to ban diesel cars, and some have already ___.",
        options: abc("done so", "done it so", "made so", "did so"),
        answers: ["A"],
        hint: "Replace the whole verb phrase ban diesel cars.",
        why: "Have done so replaces the verb phrase and avoids repetition.",
      },
      {
        prompt: "\"Will cash disappear completely?\" Which reply is correct?",
        options: abc("I doubt it.", "I doubt so.", "I am doubt it.", "I doubt about it."),
        answers: ["A"],
        hint: "Doubt is a verb, and it does not take so the way think does.",
        why: "I doubt it replaces the whole idea without repeating it. Unlike I think so, doubt is never followed by so.",
      },
      {
        prompt: "Which sentence is the clearest?",
        options: abc(
          "The fall in the number of bus passengers in rural areas was the largest.",
          "Rural areas' bus passengers' number's fall was the largest.",
          "The rural areas bus passengers number fall was the largest.",
          "The fall was the largest of the number of the bus passengers of rural areas.",
        ),
        answers: ["A"],
        hint: "Build the noun phrase with in and of.",
        why: "The head noun (fall) comes first, followed by in and of phrases that make it precise.",
      },
      {
        prompt: "The committee recommended that the plan ___ before any building starts.",
        options: abc("be reviewed", "is reviewed", "reviews", "will be reviewing"),
        answers: ["A"],
        hint: "After recommend that, formal English uses the base form.",
        why: "The subjunctive base form: that the plan be reviewed (or should be reviewed).",
      },
    ],
  },
];

/** The same idea written with the grammar of each band, shown on the Grammar hub. */
export const GRAMMAR_LADDERS: GrammarLadder[] = [
  {
    idea: "Cars and air pollution (Writing Task 2)",
    versions: {
      5: "There are many cars in cities. They make the air dirty.",
      6: "Because there are so many cars in cities, the air is becoming more polluted.",
      7: "The growing number of cars in cities, which has risen steadily over the past decade, is a major cause of air pollution.",
      8: "What makes city air so unhealthy is, above all, the sheer number of cars on the road.",
      9: "Were cities to cut car numbers significantly, air quality would almost certainly improve, as several European capitals have already shown.",
    },
    how: "Band 5 uses two simple sentences. Band 6 joins them with because. Band 7 adds a noun phrase and a non-defining relative clause. Band 8 uses a cleft sentence for emphasis. Band 9 uses a formal conditional and supports the claim.",
  },
  {
    idea: "Tablet sales, 2015 to 2020 (Writing Task 1)",
    versions: {
      5: "Tablet sales went up from 2015 to 2020. In 2020 they were 40 million.",
      6: "Tablet sales increased steadily between 2015 and 2020, when they reached 40 million.",
      7: "There was a steady increase in tablet sales between 2015 and 2020, with the figure reaching 40 million by the end of the period.",
      8: "Tablet sales climbed steadily over the period, peaking at 40 million in 2020, which was twice the figure for 2015.",
      9: "Having doubled in five years, tablet sales peaked at 40 million in 2020, a level that no other device reached during the period.",
    },
    how: "Band 6 adds a relative clause (when). Band 7 uses a noun phrase (a steady increase in) and a with + -ing phrase. Band 8 combines a participle clause with which to comment. Band 9 opens with a perfect participle and adds a phrase in apposition.",
  },
  {
    idea: "Learning to cook (Speaking Part 2)",
    versions: {
      5: "I learned to cook when I was at university. It was difficult.",
      6: "I learned to cook when I was at university, because I was living alone for the first time.",
      7: "Having moved out of home at eighteen, I had to learn to cook, which was much harder than I had expected.",
      8: "It was only when I moved out at eighteen that I realised how little I knew about cooking. I really should have paid more attention to my mum.",
      9: "Had I not moved out at eighteen, I'd probably still be living on instant noodles. As it was, I had little choice but to learn, and I'm glad I did.",
    },
    how: "Band 7 uses a participle clause and the past perfect. Band 8 uses an it-cleft and a past modal for regret. Band 9 uses a mixed conditional without if and ellipsis (I'm glad I did), which sounds natural and relaxed.",
  },
  {
    idea: "Free university education (Writing Task 2)",
    versions: {
      5: "University is expensive. The government should pay for it.",
      6: "Although university is expensive, I think the government should pay for it, because education helps the whole country.",
      7: "If university were free, more talented students from poorer families would be able to study, which would benefit society as a whole.",
      8: "Not only would free tuition open doors for poorer students, but it would also give the economy the skilled workers it needs.",
      9: "It is essential that access to university depend on ability rather than income; were it otherwise, a great deal of talent would simply go to waste.",
    },
    how: "Band 6 uses although and because. Band 7 uses a second conditional and which to comment. Band 8 uses inversion with not only. Band 9 uses the subjunctive and a formal conditional, joined with a semicolon.",
  },
  {
    idea: "Studying online (Speaking Part 3)",
    versions: {
      5: "Many students study online now. Some of them feel lonely.",
      6: "Many students who study online feel lonely because they do not meet their classmates.",
      7: "Studying from home, many students feel isolated, so they are likely to lose motivation.",
      8: "Online learners are often thought to lack motivation, but what they actually lack, in many cases, is contact with their classmates.",
      9: "Isolation, rather than the technology itself, is arguably the greatest drawback of online study; where courses build in regular group work, it is far less of a problem.",
    },
    how: "Band 6 adds a defining relative clause. Band 7 uses a participle clause and hedging (likely to). Band 8 uses a reporting passive and a what-cleft. Band 9 uses a precise noun phrase, hedging (arguably) and a where clause to qualify the point.",
  },
];

/** Habits that hold the Grammatical Range and Accuracy band down, shown on the hub. */
export const GRAMMAR_TRAPS: string[] = [
  "Chasing complex structures you cannot control. Range only helps when it is accurate: frequent errors in long sentences keep you at Band 6.",
  "Making every sentence long. High-band answers mix short and long sentences, and a short sentence after a long one adds emphasis.",
  "Memorised openings such as \"It is an undeniable fact that\". Examiners ignore them, and they add nothing to your range.",
  "Joining two sentences with only a comma (\"Prices rose, people bought less\"). Use a linker, a semicolon or a full stop.",
  "Using inversion or cleft sentences in every paragraph. Once or twice, where they fit the meaning, is enough.",
  "Small, repeated slips: missing articles, missing plural -s and third-person -s. Leave two minutes to check for your own common errors.",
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

const ORDER = [2, 0, 3, 1, 1, 3, 0, 2];

export const GRAMMAR_LEVELS: GrammarLevel[] = LEVELS.map((l, li) => ({
  ...l,
  quiz: l.quiz.map((q, qi) => spreadAnswer(q, ORDER[(li * 3 + qi) % ORDER.length])),
}));

export const getGrammarLevel = (slug: string) => GRAMMAR_LEVELS.find((l) => l.slug === slug);

export const grammarLevelFor = (band: GrammarBand) => GRAMMAR_LEVELS.find((l) => l.band === band)!;

/** Progress key for a band's quiz, saved with the lesson level sets so it syncs to the account. */
export const grammarQuizKey = (slug: string) => `grammar-${slug}`;

/** Every structure tagged for a JAE Language Use unit, with the band page it is on. */
export function grammarForJae(unit: string): { level: GrammarLevel; structure: GrammarStructure }[] {
  return GRAMMAR_LEVELS.flatMap((level) =>
    level.structures.filter((s) => s.jae?.includes(unit as JaeLanguageUnit)).map((structure) => ({ level, structure })),
  );
}
