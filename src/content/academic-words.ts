import type { DrillItem } from "./types";

/**
 * Academic words: general words that appear in every IELTS topic, grouped by what they do in a text.
 * Static, original content: our own choice of words, meanings, phrases and questions.
 */
export type AcademicWord = {
  word: string;
  /** Part of speech. */
  pos: string;
  meaning: string;
  /** Two phrases that show the words it goes with. */
  phrases: [string, string];
  /** Other forms worth knowing. */
  family: string;
};

export type AcademicSet = { slug: string; name: string; blurb: string; words: AcademicWord[]; quiz: DrillItem[] };

const abc = (...labels: string[]) => labels.map((label, i) => ({ value: "ABCD"[i], label }));
const w = (word: string, pos: string, meaning: string, phrases: [string, string], family: string): AcademicWord => ({ word, pos, meaning, phrases, family });
const q = (prompt: string, options: [string, string, string, string], answer: "A" | "B" | "C" | "D", hint: string, why: string): DrillItem => ({
  prompt, options: abc(...options), answers: [answer], hint, why,
});

export const ACADEMIC_SETS: AcademicSet[] = [
  {
    slug: "cause-and-effect",
    name: "Cause and effect",
    blurb: "Say why something happens and what it leads to.",
    words: [
      w("factor", "noun", "one of the things that cause or influence a result", ["a key factor in academic success", "economic and social factors"], "factor (noun only in this meaning)"),
      w("consequence", "noun", "something that happens because of an action, often something bad", ["the consequences of poor diet", "as a consequence of rising prices"], "consequent (adj), consequently (adv)"),
      w("outcome", "noun", "the final result of a process or event", ["the outcome of the trial", "improve learning outcomes"], "outcome (noun only)"),
      w("impact", "noun", "a strong effect on someone or something", ["have a major impact on health", "the environmental impact of tourism"], "impact (verb), impactful (adj, informal)"),
      w("contribute", "verb", "to be one of the causes of something; to give a part", ["contribute to air pollution", "contribute ideas to a project"], "contribution (n), contributor (n)"),
      w("affect", "verb", "to change or influence something", ["affect children's sleep", "be badly affected by drought"], "effect (n): \"affect\" is the verb, \"effect\" is the noun"),
      w("generate", "verb", "to produce or create something", ["generate electricity from wind", "generate income for local people"], "generation (n), generator (n)"),
      w("enable", "verb", "to make it possible for someone to do something", ["enable students to work remotely", "technology that enables rapid growth"], "able (adj), ability (n)"),
      w("restrict", "verb", "to limit what someone can do, or how much there is", ["restrict access to the site", "restrict the sale of fireworks"], "restriction (n), restrictive (adj)"),
      w("inevitable", "adjective", "certain to happen and impossible to avoid", ["an inevitable result of ageing", "some delays are inevitable"], "inevitably (adv)"),
    ],
    quiz: [
      q("Cheap flights have ______ to the growth of tourism.", ["enabled", "contributed", "affected", "generated"], "B", "Only one of these verbs is followed by \"to\" and a noun.", "We say \"contribute to\" something."),
      q("Lack of sleep can ______ your concentration.", ["effect", "consequence", "outcome", "affect"], "D", "You need the verb.", "\"Affect\" is the verb. \"Effect\" is usually the noun."),
      q("The new bridge will ______ farmers to reach the market in an hour.", ["enable", "generate", "contribute", "restrict"], "A", "The bridge makes it possible.", "\"Enable someone to do something\" means to make it possible."),
      q("Cost is an important ______ when families choose a university.", ["outcome", "consequence", "factor", "impact"], "C", "It is one of the things that influence the choice.", "A factor influences a decision. An outcome or consequence comes after it."),
      q("The city has decided to ______ the number of cars in the centre.", ["enable", "restrict", "contribute", "generate"], "B", "The city wants fewer cars.", "\"Restrict\" means to limit."),
      q("With so few staff, mistakes were ______.", ["inevitable", "consequent", "restrictive", "able"], "A", "Nobody could avoid them.", "\"Inevitable\" means certain to happen."),
    ],
  },
  {
    slug: "comparing",
    name: "Comparing and measuring",
    blurb: "Describe size, amount and difference. Very useful in Writing Task 1.",
    words: [
      w("significant", "adjective", "large or important enough to be noticed", ["a significant increase in sales", "play a significant role"], "significantly (adv), significance (n)"),
      w("considerable", "adjective", "large in size, amount or degree", ["a considerable amount of time", "considerable differences between regions"], "considerably (adv). \"Considerate\" means kind"),
      w("equivalent", "adjective", "equal in value, amount or meaning", ["equivalent to a month's salary", "an equivalent qualification"], "equivalent (n), equivalence (n)"),
      w("approximately", "adverb", "about; not exactly", ["approximately 40 per cent of adults", "last approximately two hours"], "approximate (adj), approximation (n)"),
      w("proportion", "noun", "a part of a whole, compared with the rest", ["a small proportion of students", "the proportion of income spent on food"], "proportional (adj), proportionally (adv)"),
      w("majority", "noun", "more than half of a group", ["the majority of residents", "a large majority of voters"], "major (adj), minority (n, opposite)"),
      w("vary", "verb", "to be different in different cases", ["prices vary from city to city", "vary according to age"], "variation (n), variety (n), various (adj)"),
      w("exceed", "verb", "to be more than a number or limit", ["exceed the speed limit", "costs exceeded one million dollars"], "excess (n), excessive (adj)"),
      w("constant", "adjective", "staying the same, or happening all the time", ["remain constant at 20 degrees", "constant noise from traffic"], "constantly (adv)"),
      w("contrast", "noun", "a clear difference between two things", ["in contrast to rural areas", "a sharp contrast between the two groups"], "contrast (verb), contrasting (adj)"),
    ],
    quiz: [
      q("The ______ of people living alone rose from 10% to 25%.", ["constant", "contrast", "proportion", "majority"], "C", "It is a part of the whole population.", "\"Proportion\" is a part of a whole. 10% and 25% are not majorities."),
      q("In 2020, visitor numbers ______ two million for the first time.", ["exceeded", "varied", "contrasted", "approximated"], "A", "There were more than two million.", "\"Exceed\" means to go above a number."),
      q("The price stayed ______ at $50 throughout the period.", ["considerable", "equivalent", "significant", "constant"], "D", "The price did not change.", "\"Stay constant\" means to stay the same."),
      q("Rainfall ______ from region to region.", ["exceeds", "varies", "equals", "approximates"], "B", "It is not the same everywhere.", "\"Vary from ... to ...\" means to be different in different places."),
      q("______ a third of the students walked to school.", ["Significantly", "Constantly", "Considerably", "Approximately"], "D", "The number is not exact.", "\"Approximately\" means about, and goes before a number."),
      q("One of these sentences uses the right word. Which one?", ["She spent a considerate amount of money.", "She spent a constant of money.", "She spent a considerable amount of money.", "She spent a majority amount of money."], "C", "Look at the endings: one word means kind.", "\"Considerable\" means large. \"Considerate\" means kind to other people."),
    ],
  },
  {
    slug: "arguments",
    name: "Arguments and opinions",
    blurb: "Report views and give your own. Useful in Writing Task 2, and in Reading questions about a writer's views.",
    words: [
      w("argue", "verb", "to give reasons for an opinion", ["some people argue that exams are unfair", "argue against the plan"], "argument (n), arguably (adv)"),
      w("claim", "verb", "to say something is true, often without proof", ["the company claims that the product is safe", "claim to be an expert"], "claim (n)"),
      w("assume", "verb", "to think something is true without checking", ["it is wrong to assume that all teenagers agree", "assume responsibility for a mistake"], "assumption (n)"),
      w("emphasise", "verb", "to show that something is especially important", ["emphasise the need for change", "the report emphasises safety"], "emphasis (n). American spelling: emphasize"),
      w("justify", "verb", "to give or be a good reason for something", ["justify the high cost", "a decision that is hard to justify"], "justification (n), justified (adj)"),
      w("valid", "adjective", "based on good reasons; legally acceptable", ["a valid argument", "a valid passport"], "validity (n), invalid (adj, opposite)"),
      w("perspective", "noun", "a way of thinking about something", ["from a parent's perspective", "a different perspective on ageing"], "perspective (noun only)"),
      w("controversial", "adjective", "causing strong disagreement", ["a controversial decision", "a highly controversial topic"], "controversy (n)"),
      w("evidence", "noun", "facts that show something is true", ["strong evidence that exercise helps", "there is little evidence for this view"], "evident (adj), evidently (adv). No plural: not \"evidences\""),
      w("acknowledge", "verb", "to accept that something is true or exists", ["acknowledge the problem", "it must be acknowledged that costs will rise"], "acknowledgement (n)"),
    ],
    quiz: [
      q("There is not enough ______ to prove that the diet works.", ["perspective", "evidence", "evidences", "claim"], "B", "You need facts, and the noun has no plural.", "\"Evidence\" means facts that show something is true. It is uncountable."),
      q("The plan to close the park was highly ______, and thousands protested.", ["controversial", "valid", "justified", "evident"], "A", "People disagreed strongly.", "\"Controversial\" means causing strong disagreement."),
      q("From an employer's ______, long holidays can be difficult.", ["assumption", "emphasis", "argument", "perspective"], "D", "How does an employer see it?", "\"From someone's perspective\" means in the way they see it."),
      q("Do not ______ that everyone has internet access at home. Check first.", ["justify", "emphasise", "assume", "acknowledge"], "C", "It means to believe without checking.", "\"Assume\" means to think something is true without checking."),
      q("It is hard to ______ spending so much on one building.", ["claim", "justify", "assume", "argue"], "B", "Are there good reasons for it?", "\"Justify\" means to give a good reason for something."),
      q("The manager ______ that mistakes had been made, and apologised.", ["acknowledged", "justified", "assumed", "emphasised"], "A", "The manager accepted it was true.", "\"Acknowledge\" means to accept that something is true."),
    ],
  },
  {
    slug: "research",
    name: "Research and evidence",
    blurb: "Follow how a study was done and what it found. Common in Reading passages and Listening Part 4.",
    words: [
      w("analyse", "verb", "to study something carefully to understand it", ["analyse the data", "analyse the causes of traffic accidents"], "analysis (n), analyst (n). American spelling: analyze"),
      w("method", "noun", "a planned way of doing something", ["a reliable research method", "traditional teaching methods"], "methodical (adj), methodology (n)"),
      w("survey", "noun", "a set of questions asked to many people", ["carry out a survey", "a survey of 2,000 shoppers"], "survey (verb)"),
      w("sample", "noun", "a small group or amount that represents a larger one", ["a random sample of adults", "collect water samples"], "sample (verb)"),
      w("identify", "verb", "to find or recognise something", ["identify the main cause", "identify patients at risk"], "identification (n), identity (n)"),
      w("indicate", "verb", "to show that something is true or likely", ["the results indicate that prices will fall", "as indicated in the table"], "indication (n), indicator (n)"),
      w("demonstrate", "verb", "to show something clearly, with proof", ["the study demonstrates a clear link", "demonstrate how the machine works"], "demonstration (n)"),
      w("conclude", "verb", "to decide something after looking at the facts", ["researchers concluded that sleep improves memory", "it can be concluded that demand is rising"], "conclusion (n), conclusive (adj)"),
      w("hypothesis", "noun", "an idea that has not been proved yet and can be tested", ["test a hypothesis", "the results support this hypothesis"], "plural: hypotheses. hypothetical (adj)"),
      w("reliable", "adjective", "able to be trusted", ["reliable data", "a reliable source of information"], "reliability (n), rely on (verb), unreliable (adj, opposite)"),
    ],
    quiz: [
      q("The team tested the ______ that plants grow faster with music.", ["sample", "survey", "method", "hypothesis"], "D", "It is an idea that is not proved yet.", "You test a hypothesis to see if it is true."),
      q("They chose a random ______ of 500 people from the whole city.", ["sample", "method", "analysis", "indication"], "A", "500 people represent everyone.", "A sample is a small group that represents a larger one."),
      q("After five years, the scientists ______ that the drug was safe.", ["analysed", "identified", "concluded", "surveyed"], "C", "They decided this at the end.", "\"Conclude that\" means to decide after looking at the facts."),
      q("The information was not ______, because the machine was broken.", ["methodical", "reliable", "conclusion", "identified"], "B", "Could you trust it?", "\"Reliable\" means able to be trusted."),
      q("Doctors are trying to ______ the cause of the illness.", ["conclude", "rely", "identify", "sample"], "C", "They want to find it.", "\"Identify the cause\" means to find what it is."),
      q("The students carried out a ______ of 300 bus passengers.", ["survey", "method", "hypothesis", "conclusion"], "A", "They asked many people the same questions.", "We \"carry out a survey\" to ask a group of people questions."),
    ],
  },
  {
    slug: "change",
    name: "Change and process",
    blurb: "Describe how things develop over time and in stages. Useful for process diagrams and maps.",
    words: [
      w("process", "noun", "a series of actions that lead to a result", ["the process of making paper", "a slow and complex process"], "process (verb)"),
      w("establish", "verb", "to start something that will last, such as a company", ["establish a new school", "a company established in 1950"], "establishment (n), well-established (adj)"),
      w("transform", "verb", "to change something completely", ["transform the way we work", "transform a factory into flats"], "transformation (n)"),
      w("adapt", "verb", "to change to suit a new situation", ["adapt to a colder climate", "adapt quickly to change"], "adaptation (n), adaptable (adj). \"Adopt\" is a different word"),
      w("expand", "verb", "to become or make something bigger", ["expand the airport", "the city expanded rapidly"], "expansion (n)"),
      w("maintain", "verb", "to keep something at the same level or in good condition", ["maintain a healthy weight", "maintain old buildings"], "maintenance (n): look at the spelling"),
      w("replace", "verb", "to take the place of something, or put a new thing in its place", ["replace plastic with paper", "robots may replace some workers"], "replacement (n)"),
      w("gradual", "adjective", "happening slowly, over a long time", ["a gradual improvement", "a gradual rise in temperature"], "gradually (adv)"),
      w("temporary", "adjective", "lasting for only a short time", ["a temporary job", "a temporary solution"], "temporarily (adv), permanent (adj, opposite)"),
      w("subsequent", "adjective", "coming after something else", ["in subsequent years", "the discovery and subsequent research"], "subsequently (adv)"),
    ],
    quiz: [
      q("Some animals ______ to city life by feeding at night.", ["adopted", "adapted", "replaced", "expanded"], "B", "They changed to suit a new situation.", "\"Adapt to\" means to change to suit a new situation. \"Adopt\" means to start using something, or to become a child's legal parent."),
      q("The old factory was ______ into a modern art museum.", ["maintained", "established", "expanded", "transformed"], "D", "It changed completely.", "\"Transform something into\" means to change it completely."),
      q("The repair is only ______. A new roof will be built next year.", ["temporary", "gradual", "subsequent", "permanent"], "A", "It will last for a short time.", "\"Temporary\" means lasting for only a short time."),
      q("The charity was ______ in 1985 by two teachers.", ["adapted", "replaced", "established", "maintained"], "C", "They started it.", "\"Establish\" means to start something that will last."),
      q("Sales fell in 2010 but recovered in ______ years.", ["gradual", "temporary", "process", "subsequent"], "D", "Which years? The ones after 2010.", "\"Subsequent\" means coming after something else."),
      q("It costs a lot to ______ old roads in good condition.", ["maintain", "expand", "replace", "transform"], "A", "You want them to stay good.", "\"Maintain\" means to keep something in good condition."),
    ],
  },
  {
    slug: "problems-and-solutions",
    name: "Problems and solutions",
    blurb: "Explain what is wrong and what could be done. Useful in Writing Task 2 and Speaking Part 3.",
    words: [
      w("issue", "noun", "an important problem or topic that people discuss", ["raise an issue with the manager", "a serious social issue"], "issue (verb: to give out officially)"),
      w("approach", "noun", "a way of dealing with something", ["a new approach to teaching maths", "take a different approach"], "approach (verb: to come near), approachable (adj)"),
      w("strategy", "noun", "a long-term plan to reach a goal", ["a strategy for reducing waste", "develop a marketing strategy"], "strategic (adj), strategically (adv)"),
      w("policy", "noun", "an official plan or set of rules", ["government policy on housing", "the school's policy on phones"], "policy-maker (n). \"Police\" is a different word"),
      w("implement", "verb", "to put a plan or rule into action", ["implement a new policy", "implement changes gradually"], "implementation (n)"),
      w("resolve", "verb", "to find an answer to a problem or an argument", ["resolve a conflict", "resolve the issue quickly"], "resolution (n)"),
      w("resource", "noun", "something useful, such as money, water or staff", ["natural resources such as water", "limited financial resources"], "resourceful (adj)"),
      w("effective", "adjective", "working well and giving the result you want", ["an effective way to learn", "a highly effective treatment"], "effectively (adv), effectiveness (n)"),
      w("priority", "noun", "the thing that must be done or dealt with first", ["make safety a priority", "a top priority for the council"], "prioritise (verb)"),
      w("requirement", "noun", "something that you need or must have", ["meet the entry requirements", "a legal requirement"], "require (verb)"),
    ],
    quiz: [
      q("The council will ______ the new parking rules in May.", ["implement", "resolve", "require", "approach"], "A", "The rules will start to be used.", "\"Implement\" means to put a plan or rule into action."),
      q("Clean water should be the top ______ after a flood.", ["policy", "approach", "priority", "strategy"], "C", "It must come first.", "\"Top priority\" is a natural partnership: the thing to do first."),
      q("Students need a score of 6.5 to meet the entry ______.", ["resources", "requirements", "issues", "strategies"], "B", "You must have these.", "We \"meet the requirements\" of a course or job."),
      q("Posters were cheap but not ______: nobody changed their habits.", ["strategic", "required", "resourceful", "effective"], "D", "Did they work?", "\"Effective\" means giving the result you want."),
      q("The two countries met to ______ the conflict peacefully.", ["implement", "resolve", "prioritise", "issue"], "B", "They wanted to end it.", "We \"resolve\" a conflict, a problem or an issue."),
      q("Oil and forests are examples of natural ______.", ["approaches", "policies", "priorities", "resources"], "D", "People can use them.", "\"Natural resources\" are useful things that come from nature."),
    ],
  },
];

export const academicQuizKey = (slug: string) => `vocab-academic-${slug}`;
