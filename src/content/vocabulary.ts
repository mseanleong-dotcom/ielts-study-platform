import type { DrillItem } from "./types";

/**
 * Lexical Resource: topic word banks for Academic Writing and Speaking.
 * Static, original content. Every item is tagged with the band it helps a student reach:
 * Band 6 is the baseline target, Band 7 and Band 8 are the upgrades.
 */
export type VocabBand = 6 | 7 | 8;

export const VOCAB_BANDS: VocabBand[] = [6, 7, 8];

export const VOCAB_BAND_INFO: Record<VocabBand, { name: string; blurb: string }> = {
  6: {
    name: "Band 6",
    blurb: "Enough words to discuss the topic clearly. Some attempts at less common words, with a few mistakes that do not block meaning.",
  },
  7: {
    name: "Band 7",
    blurb: "Some less common words and natural collocations, used with an awareness of style. Occasional slips in word choice or form.",
  },
  8: {
    name: "Band 8",
    blurb: "A wide range used fluently and flexibly to give precise meanings. Uncommon words used skilfully, with rare errors.",
  },
};

/** One idea, said three ways: the plain Band 6 word and its Band 7 and Band 8 upgrades. */
export type WordUpgrade = {
  band6: string;
  band7: string;
  band8: string;
  /** A sentence using the Band 8 choice. */
  example: string;
  /** When the upgrade does not fit, or how to use it. */
  note?: string;
};

/** A natural word partnership, tagged with the band it signals. */
export type Collocation = { phrase: string; band: VocabBand; example: string };

/** A task-style sentence, then the same meaning at Band 6, 7 and 8. */
export type ParaphraseLadder = {
  original: string;
  versions: Record<VocabBand, string>;
  /** What changed at the higher bands. */
  how: string;
};

export type VocabTopic = {
  slug: string;
  name: string;
  /** Where it helps most. */
  use: string;
  blurb: string;
  upgrades: WordUpgrade[];
  collocations: Collocation[];
  paraphrases: ParaphraseLadder[];
  /** Multiple-choice quiz: each item has its own options, answered by letter. */
  quiz: DrillItem[];
};

const abc = (...labels: string[]) => labels.map((label, i) => ({ value: "ABCD"[i], label }));

/** Four ways to paraphrase, shown on the Vocabulary hub. */
export const PARAPHRASE_METHODS: { name: string; text: string; from: string; to: string }[] = [
  {
    name: "Swap in a precise synonym",
    text: "Replace a general word with one that means exactly what you want. Only swap words you know how to use.",
    from: "Many young people use social media a lot.",
    to: "Many young people use social media heavily.",
  },
  {
    name: "Change the word form",
    text: "Turn a verb into a noun, or an adjective into a verb. Noun phrases sound more academic in Writing.",
    from: "The number of tourists increased quickly.",
    to: "There was a rapid increase in the number of tourists.",
  },
  {
    name: "Change the structure",
    text: "Switch between active and passive, or move the main idea to the start of the sentence.",
    from: "Governments should fund public libraries.",
    to: "Public libraries ought to be funded by the state.",
  },
  {
    name: "Generalise or make it specific",
    text: "Use an umbrella term for a list, or name a clear example for a general word.",
    from: "Cars, buses and lorries cause pollution.",
    to: "Road vehicles are a major source of air pollution.",
  },
];

/** Habits that hold the Lexical Resource band down, shown on the hub. */
export const VOCAB_TRAPS: string[] = [
  "Forcing in rare words you are not sure of. A wrong uncommon word costs more than a correct common one.",
  "Memorised idioms in Writing, such as \"a double-edged sword\" or \"every coin has two sides\". Examiners notice them, and they sound informal.",
  "Repeating the task's words. Paraphrase the question in your introduction, then keep varying the key nouns.",
  "Wrong word partners, such as \"do a mistake\" or \"make research\". Learn words in collocations, not alone.",
  "Spelling and word form slips, such as \"economical growth\" for \"economic growth\". Leave two minutes to check.",
];

const TOPICS: VocabTopic[] = [
  {
    slug: "describing-data",
    name: "Describing trends and data",
    use: "Writing Task 1",
    blurb: "Verbs, nouns and adverbs for charts, tables and graphs, so you never write \"went up\" five times.",
    upgrades: [
      {
        band6: "go up",
        band7: "increase, rise",
        band8: "climb, surge",
        example: "Online sales surged in 2020, almost doubling within twelve months.",
        note: "\"Surge\" means a sudden, large rise. Use \"climb\" for a steady one.",
      },
      {
        band6: "go down",
        band7: "decrease, fall",
        band8: "decline, plummet",
        example: "Coal use plummeted after 2015, while wind power climbed steadily.",
        note: "\"Plummet\" is only for a very sharp fall.",
      },
      {
        band6: "stay the same",
        band7: "remain stable",
        band8: "level off, plateau",
        example: "After a decade of growth, car ownership levelled off at around 60%.",
      },
      {
        band6: "go up and down",
        band7: "fluctuate",
        band8: "fluctuate erratically",
        example: "Visitor numbers fluctuated erratically between 2005 and 2010 before settling at 3 million.",
      },
      {
        band6: "a lot",
        band7: "significantly",
        band8: "substantially, markedly",
        example: "Spending on healthcare was markedly higher in Country A than in the other three countries.",
      },
      {
        band6: "about 30%",
        band7: "approximately 30%",
        band8: "just under a third",
        example: "Just under a third of commuters travelled by bus, compared with over half by car.",
        note: "Band 8 Task 1 answers vary how they express numbers: fractions, proportions and \"just over\" or \"well below\".",
      },
    ],
    collocations: [
      { phrase: "a steady increase in", band: 6, example: "There was a steady increase in the number of students." },
      { phrase: "a slight fall", band: 6, example: "Prices saw a slight fall in March." },
      { phrase: "the proportion of", band: 6, example: "The proportion of older workers grew." },
      { phrase: "reach a peak of", band: 7, example: "Sales reached a peak of 40,000 units in 2018." },
      { phrase: "account for", band: 7, example: "Rice accounted for 45% of exports." },
      { phrase: "a sharp rise", band: 7, example: "A sharp rise in energy prices followed in 2022." },
      { phrase: "hit a low of", band: 8, example: "Unemployment hit a low of 3.5% in the final year." },
      { phrase: "stand in marked contrast to", band: 8, example: "Rural figures stand in marked contrast to urban ones." },
    ],
    paraphrases: [
      {
        original: "The graph shows the number of people who used public transport in three cities between 2000 and 2020.",
        versions: {
          6: "The graph gives information about how many people used public transport in three cities from 2000 to 2020.",
          7: "The line graph illustrates public transport use in three cities over a twenty-year period beginning in 2000.",
          8: "The line graph compares ridership on public transport in three cities over the two decades to 2020.",
        },
        how: "Band 7 names the chart type and turns \"the number of people who used\" into a noun phrase. Band 8 uses the precise term \"ridership\" and compresses the time period.",
      },
      {
        original: "The table shows the percentage of household income spent on food, housing and transport in four countries.",
        versions: {
          6: "The table shows how much of their income families in four countries spent on food, housing and transport.",
          7: "The table compares the share of household income allocated to food, housing and transport in four nations.",
          8: "The table breaks down household expenditure on three essentials, namely food, housing and transport, across four countries.",
        },
        how: "Band 7 swaps \"percentage\" for \"share\" and \"spent\" for \"allocated\". Band 8 groups the three items under \"essentials\" and uses \"breaks down\", which fits a table exactly.",
      },
    ],
    quiz: [
      {
        prompt: "Visitor numbers rose from 2 million to 6 million in a single year. Which verb fits best?",
        options: abc("climbed", "surged", "fluctuated", "levelled off"),
        answers: ["B"],
        hint: "Tripling in one year is sudden and large.",
        why: "\"Surged\" describes a sudden, large rise. \"Climbed\" suggests a steadier one.",
      },
      {
        prompt: "Which phrase is a natural collocation?",
        options: abc("reached a peak of", "arrived at a peak of", "made a peak of", "got a top of"),
        answers: ["A"],
        hint: "The verb that goes with \"peak\" is the same one that goes with \"a total of\".",
        why: "We \"reach a peak\". The other verbs do not go with \"peak\".",
      },
      {
        prompt: "29% of students walked to school. Which is the most precise Band 8 way to say it?",
        options: abc("a lot of students", "just under a third of students", "about half of students", "most students"),
        answers: ["B"],
        hint: "What fraction is a little more than 29%?",
        why: "29% is just under one third (33%). Varying how you express figures is a Band 8 feature.",
      },
      {
        prompt: "Prices went up, then down, then up again, with no clear pattern. Which phrase fits?",
        options: abc("remained stable", "plateaued", "fluctuated erratically", "plummeted"),
        answers: ["C"],
        hint: "No clear pattern, up and down.",
        why: "\"Fluctuated erratically\" means rose and fell irregularly.",
      },
      {
        prompt: "Choose the best paraphrase of \"The chart shows how much money was spent on advertising.\"",
        options: abc(
          "The chart shows how much money was given for advertising.",
          "The chart illustrates advertising expenditure.",
          "The chart proves that advertising is expensive.",
          "The chart talks about money and advertising.",
        ),
        answers: ["B"],
        hint: "Look for a noun phrase that keeps the meaning exactly.",
        why: "\"Advertising expenditure\" turns the clause into a precise noun phrase. \"Proves\" changes the meaning.",
      },
      {
        prompt: "Rice made up 45% of exports. Which verb completes \"Rice ___ 45% of exports\"?",
        options: abc("consisted", "accounted for", "occupied", "took"),
        answers: ["B"],
        hint: "This two-word verb is common for shares and proportions.",
        why: "\"Account for\" is the natural verb for a share of a total.",
      },
    ],
  },
  {
    slug: "education",
    name: "Education",
    use: "Writing Task 2 and Speaking",
    blurb: "Schools, universities, skills and learning: one of the most common essay and Part 3 topics.",
    upgrades: [
      {
        band6: "go to university",
        band7: "enter higher education",
        band8: "pursue a degree",
        example: "An increasing number of school leavers choose to pursue a degree abroad.",
      },
      {
        band6: "learn by heart",
        band7: "memorise",
        band8: "learn by rote",
        example: "Learning by rote may help students pass exams, but it rarely develops critical thinking.",
        note: "\"Rote learning\" is the noun form and is equally useful.",
      },
      {
        band6: "teach (values)",
        band7: "encourage, develop",
        band8: "instil",
        example: "Schools should instil a sense of responsibility in young people, not simply prepare them for tests.",
        note: "Pattern: instil something in someone.",
      },
      {
        band6: "skills for jobs",
        band7: "practical skills",
        band8: "vocational skills",
        example: "Vocational skills, such as plumbing or nursing, are often undervalued compared with academic ones.",
      },
      {
        band6: "a good school",
        band7: "a well-resourced school",
        band8: "a high-performing school",
        example: "Parents often move house to be near a high-performing school.",
      },
      {
        band6: "very important",
        band7: "essential",
        band8: "fundamental",
        example: "Literacy is fundamental to almost every other kind of learning.",
      },
    ],
    collocations: [
      { phrase: "get a qualification", band: 6, example: "She left school to get a qualification in accounting." },
      { phrase: "attend classes", band: 6, example: "Students must attend classes regularly." },
      { phrase: "academic performance", band: 7, example: "Sleep has a clear effect on academic performance." },
      { phrase: "acquire knowledge", band: 7, example: "Children acquire knowledge faster through play." },
      { phrase: "develop critical thinking", band: 7, example: "Debate helps students develop critical thinking." },
      { phrase: "a well-rounded education", band: 8, example: "Sport and art are part of a well-rounded education." },
      { phrase: "lifelong learning", band: 8, example: "Rapid technological change makes lifelong learning a necessity." },
      { phrase: "bridge the gap between theory and practice", band: 8, example: "Internships bridge the gap between theory and practice." },
    ],
    paraphrases: [
      {
        original: "Some people think university education should be free for everyone.",
        versions: {
          6: "Some people believe that nobody should have to pay to study at university.",
          7: "It is sometimes argued that higher education ought to be free of charge for all students.",
          8: "There is a view that tertiary education should be fully state-funded and open to all, regardless of income.",
        },
        how: "Band 7 uses \"higher education\" and an impersonal opening. Band 8 adds \"tertiary\" and \"state-funded\", which say precisely who pays.",
      },
      {
        original: "Children today spend too much time studying and not enough time playing.",
        versions: {
          6: "Nowadays children study too much and do not play enough.",
          7: "Children now devote too many hours to schoolwork and too few to play.",
          8: "Today's children arguably have an excessive academic workload, which leaves little room for unstructured play.",
        },
        how: "Band 7 uses the collocation \"devote hours to\". Band 8 turns the idea into noun phrases (\"academic workload\", \"unstructured play\") and hedges with \"arguably\".",
      },
    ],
    quiz: [
      {
        prompt: "Schools should ___ good manners in children from an early age.",
        options: abc("instil", "insert", "install", "inform"),
        answers: ["A"],
        hint: "This verb means gradually build a quality or value in someone.",
        why: "We \"instil\" values in someone. \"Install\" is for software and machines.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("make knowledge", "acquire knowledge", "take knowledge", "do knowledge"),
        answers: ["B"],
        hint: "The verb means \"gain over time\".",
        why: "\"Acquire knowledge\" is the standard academic collocation.",
      },
      {
        prompt: "Training to become an electrician is an example of ___ education.",
        options: abc("vocational", "vocal", "academical", "professional-like"),
        answers: ["A"],
        hint: "It prepares you for a specific trade.",
        why: "\"Vocational\" means connected with a skill or trade. \"Academical\" is not standard.",
      },
      {
        prompt: "Choose the best paraphrase of \"go to university\".",
        options: abc("visit university", "enter higher education", "make a university", "go in a degree"),
        answers: ["B"],
        hint: "Which phrase is a common academic term?",
        why: "\"Enter higher education\" keeps the meaning in a more formal register.",
      },
      {
        prompt: "Memorising facts without understanding them is called ___ learning.",
        options: abc("route", "rote", "root", "rot"),
        answers: ["B"],
        hint: "It sounds like \"wrote\".",
        why: "\"Rote learning\" means learning by repetition. The others are spelling traps.",
      },
      {
        prompt: "Which sentence uses \"fundamental\" correctly?",
        options: abc(
          "Reading is fundamental to success at school.",
          "Reading is fundamental for to success.",
          "Reading is very fundamental thing.",
          "Reading fundamentals success at school.",
        ),
        answers: ["A"],
        hint: "Check the preposition and the word form.",
        why: "The pattern is \"fundamental to something\". \"Fundamental\" is an adjective, not a verb.",
      },
    ],
  },
  {
    slug: "environment",
    name: "Environment",
    use: "Writing Task 2 and Speaking",
    blurb: "Climate, pollution, energy and waste: the language to explain causes, effects and solutions.",
    upgrades: [
      {
        band6: "pollution from cars",
        band7: "vehicle emissions",
        band8: "exhaust emissions",
        example: "Exhaust emissions are the main cause of poor air quality in city centres.",
      },
      {
        band6: "use up",
        band7: "consume",
        band8: "deplete",
        example: "Intensive farming is depleting groundwater faster than rain can replace it.",
        note: "\"Deplete\" means reduce a supply until little is left.",
      },
      {
        band6: "harm (nature)",
        band7: "damage",
        band8: "degrade",
        example: "Unregulated mining has severely degraded the surrounding forests.",
      },
      {
        band6: "clean energy",
        band7: "renewable energy",
        band8: "low-carbon energy sources",
        example: "Switching to low-carbon energy sources would cut emissions without halting growth.",
      },
      {
        band6: "rubbish",
        band7: "waste",
        band8: "landfill waste",
        example: "Food packaging makes up a large share of landfill waste.",
      },
      {
        band6: "stop (a problem)",
        band7: "tackle",
        band8: "curb, mitigate",
        example: "Planting trees in cities can help mitigate the effects of rising temperatures.",
        note: "\"Mitigate\" means make less severe, not remove completely.",
      },
    ],
    collocations: [
      { phrase: "protect the environment", band: 6, example: "Everyone has a duty to protect the environment." },
      { phrase: "recycle waste", band: 6, example: "Many towns now recycle most household waste." },
      { phrase: "reduce our carbon footprint", band: 7, example: "Flying less is the fastest way to reduce our carbon footprint." },
      { phrase: "endangered species", band: 7, example: "Habitat loss is the main threat to endangered species." },
      { phrase: "fossil fuels", band: 7, example: "Most electricity is still generated from fossil fuels." },
      { phrase: "irreversible damage", band: 8, example: "Rising seas could cause irreversible damage to coastal towns." },
      { phrase: "a sustainable alternative", band: 8, example: "Rail is a sustainable alternative to short-haul flights." },
      { phrase: "impose a levy on", band: 8, example: "Some countries impose a levy on plastic bags." },
    ],
    paraphrases: [
      {
        original: "Pollution is a big problem in many cities around the world.",
        versions: {
          6: "Many cities around the world have serious pollution problems.",
          7: "Poor air quality is a pressing issue in urban areas worldwide.",
          8: "Air pollution has become one of the most acute challenges facing cities across the globe.",
        },
        how: "Band 7 replaces \"big problem\" with \"pressing issue\" and \"cities\" with \"urban areas\". Band 8 adds the precise adjective \"acute\" and a fuller noun phrase.",
      },
      {
        original: "Governments should make people use less plastic.",
        versions: {
          6: "Governments should encourage people to use less plastic.",
          7: "Governments ought to introduce measures to reduce plastic consumption.",
          8: "The state should curb plastic consumption through measures such as levies on single-use packaging.",
        },
        how: "Band 7 turns \"use less\" into \"reduce consumption\". Band 8 uses \"curb\" and names a specific measure.",
      },
    ],
    quiz: [
      {
        prompt: "Overfishing is ___ fish stocks in the North Atlantic.",
        options: abc("depleting", "completing", "deleting", "spending"),
        answers: ["A"],
        hint: "The supply is being used up until little is left.",
        why: "\"Deplete\" means reduce a supply. \"Delete\" is for text and files.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("do our carbon footprint smaller", "reduce our carbon footprint", "cut down our carbon foot", "lower our carbon step"),
        answers: ["B"],
        hint: "The fixed phrase is \"carbon footprint\".",
        why: "We \"reduce\" or \"shrink\" our carbon footprint.",
      },
      {
        prompt: "Sea walls can ___ the effects of flooding, but they cannot remove the risk.",
        options: abc("mitigate", "militate", "migrate", "eliminate"),
        answers: ["A"],
        hint: "The sentence says the risk is reduced, not removed.",
        why: "\"Mitigate\" means make less severe. \"Eliminate\" would contradict the second half.",
      },
      {
        prompt: "Coal, oil and gas are known as ___.",
        options: abc("old fuels", "fossil fuels", "fossil energies", "earth fuels"),
        answers: ["B"],
        hint: "They come from ancient plants and animals.",
        why: "\"Fossil fuels\" is the fixed term.",
      },
      {
        prompt: "Choose the best paraphrase of \"pollution from cars\".",
        options: abc("car dirtiness", "vehicle emissions", "automobile rubbish", "car smoking"),
        answers: ["B"],
        hint: "It is the technical noun phrase.",
        why: "\"Vehicle emissions\" is precise and academic.",
      },
      {
        prompt: "Damage that can never be undone is ___ damage.",
        options: abc("unreversed", "irreversible", "inreversible", "non-returnable"),
        answers: ["B"],
        hint: "Check the negative prefix.",
        why: "\"Irreversible\" is correct. Word form errors like \"inreversible\" lower the band.",
      },
    ],
  },
  {
    slug: "technology",
    name: "Technology",
    use: "Writing Task 2 and Speaking",
    blurb: "The internet, social media, automation and AI: words to discuss benefits and risks precisely.",
    upgrades: [
      {
        band6: "new technology",
        band7: "technological advances",
        band8: "cutting-edge innovation",
        example: "Cutting-edge innovation in medical imaging has made early diagnosis far more common.",
      },
      {
        band6: "use a lot",
        band7: "rely heavily on",
        band8: "become dependent on",
        example: "Many teenagers have become dependent on their phones for directions, news and company.",
      },
      {
        band6: "machines doing jobs",
        band7: "automation",
        band8: "the automation of routine tasks",
        example: "The automation of routine tasks has reduced demand for clerical staff.",
      },
      {
        band6: "get information",
        band7: "access information",
        band8: "retrieve information",
        example: "Search engines let users retrieve information in seconds.",
      },
      {
        band6: "bad effects",
        band7: "drawbacks",
        band8: "detrimental effects",
        example: "Excessive screen time can have detrimental effects on children's sleep.",
      },
      {
        band6: "change a lot",
        band7: "transform",
        band8: "revolutionise",
        example: "Mobile banking has revolutionised how small businesses in rural areas operate.",
      },
    ],
    collocations: [
      { phrase: "go online", band: 6, example: "Most people go online every day." },
      { phrase: "keep in touch", band: 6, example: "Video calls help families keep in touch." },
      { phrase: "a digital divide", band: 7, example: "There is still a digital divide between rich and poor areas." },
      { phrase: "invade privacy", band: 7, example: "Some apps invade users' privacy." },
      { phrase: "screen time", band: 7, example: "Parents worry about their children's screen time." },
      { phrase: "be susceptible to misinformation", band: 8, example: "Users who rely on one source are more susceptible to misinformation." },
      { phrase: "render something obsolete", band: 8, example: "Streaming has rendered DVDs almost obsolete." },
      { phrase: "safeguard personal data", band: 8, example: "Companies have a legal duty to safeguard personal data." },
    ],
    paraphrases: [
      {
        original: "People use smartphones too much nowadays.",
        versions: {
          6: "These days people spend too much time on their smartphones.",
          7: "Many people now rely excessively on their smartphones.",
          8: "Smartphone overuse has become widespread, with many people unable to go more than a few minutes without checking their devices.",
        },
        how: "Band 7 uses \"rely excessively on\". Band 8 makes \"overuse\" the subject and adds a precise example of what overuse looks like.",
      },
      {
        original: "Robots will take many people's jobs in the future.",
        versions: {
          6: "In the future, robots will do many jobs that people do now.",
          7: "Automation is likely to replace a large number of workers in the coming decades.",
          8: "The automation of routine tasks could render many current occupations obsolete within a generation.",
        },
        how: "Band 7 hedges with \"is likely to\". Band 8 uses the collocation \"render obsolete\" and narrows the claim to routine tasks.",
      },
    ],
    quiz: [
      {
        prompt: "Online shopping has ___ the way people buy groceries.",
        options: abc("revolutionised", "revolted", "evolved", "revolved"),
        answers: ["A"],
        hint: "It means changed completely.",
        why: "\"Revolutionise\" means change something completely. \"Evolve\" does not take an object here.",
      },
      {
        prompt: "The gap between people who have internet access and people who do not is the ___.",
        options: abc("digital divide", "online gap", "computer split", "web difference"),
        answers: ["A"],
        hint: "It is a fixed two-word term.",
        why: "\"Digital divide\" is the established term.",
      },
      {
        prompt: "Which phrase is natural?",
        options: abc("render it obsolete", "make it obsoleted", "do it obsolete", "turn it obsoletely"),
        answers: ["A"],
        hint: "Pattern: verb + object + adjective.",
        why: "\"Render something obsolete\" means make it out of date.",
      },
      {
        prompt: "Choose the most precise phrase: \"Too much screen time has ___ on sleep.\"",
        options: abc("bad things", "detrimental effects", "negative affects", "harmful affections"),
        answers: ["B"],
        hint: "\"Affect\" is the verb, \"effect\" is the noun.",
        why: "\"Detrimental effects\" is precise. \"Affects\" is the wrong word form here.",
      },
      {
        prompt: "Young people who read only one news source may be more ___ misinformation.",
        options: abc("susceptible to", "suspicious to", "sensitive at", "subject for"),
        answers: ["A"],
        hint: "It means easily influenced by.",
        why: "\"Susceptible to\" means likely to be affected by.",
      },
      {
        prompt: "Choose the best paraphrase of \"machines doing jobs\".",
        options: abc("mechanics", "automation", "robotising", "machinery working"),
        answers: ["B"],
        hint: "A single noun.",
        why: "\"Automation\" is the precise noun.",
      },
    ],
  },
  {
    slug: "health",
    name: "Health",
    use: "Writing Task 2 and Speaking",
    blurb: "Diet, exercise, healthcare and ageing: language for causes, prevention and public health policy.",
    upgrades: [
      {
        band6: "unhealthy food",
        band7: "processed food",
        band8: "food high in sugar and saturated fat",
        example: "Food high in sugar and saturated fat is often cheaper than fresh produce.",
      },
      {
        band6: "not doing exercise",
        band7: "inactivity",
        band8: "a sedentary lifestyle",
        example: "Office work has led many adults into a sedentary lifestyle.",
      },
      {
        band6: "get ill",
        band7: "develop an illness",
        band8: "be prone to (a condition)",
        example: "People who sleep less than six hours are more prone to heart disease.",
      },
      {
        band6: "stop illness",
        band7: "prevent disease",
        band8: "preventive healthcare",
        example: "Investment in preventive healthcare reduces long-term hospital costs.",
      },
      {
        band6: "being too fat",
        band7: "obesity",
        band8: "rising obesity rates",
        example: "Rising obesity rates among children have prompted some countries to tax sugary drinks.",
        note: "Avoid \"fat\" about people in an essay. \"Obesity\" and \"overweight\" are neutral.",
      },
      {
        band6: "doctors and hospitals",
        band7: "healthcare services",
        band8: "the healthcare system",
        example: "An ageing population is placing a growing strain on the healthcare system.",
      },
    ],
    collocations: [
      { phrase: "keep fit", band: 6, example: "Cycling to work is an easy way to keep fit." },
      { phrase: "a balanced diet", band: 6, example: "A balanced diet includes fruit and vegetables." },
      { phrase: "life expectancy", band: 7, example: "Life expectancy has risen in most countries." },
      { phrase: "mental well-being", band: 7, example: "Time outdoors supports mental well-being." },
      { phrase: "a public health campaign", band: 7, example: "A public health campaign cut smoking rates." },
      { phrase: "place a strain on", band: 8, example: "Long waiting lists place a strain on patients and staff." },
      { phrase: "chronic conditions", band: 8, example: "Diabetes is one of the most common chronic conditions." },
      { phrase: "a deterrent to unhealthy habits", band: 8, example: "Higher taxes on cigarettes act as a deterrent to unhealthy habits." },
    ],
    paraphrases: [
      {
        original: "More and more people are becoming overweight.",
        versions: {
          6: "The number of people who are overweight is increasing.",
          7: "Obesity is becoming increasingly common.",
          8: "Obesity rates have risen steadily, particularly among children and young adults.",
        },
        how: "Band 7 uses the noun \"obesity\". Band 8 adds \"rates\", a precise trend verb and a specific group.",
      },
      {
        original: "The government should spend more money on hospitals.",
        versions: {
          6: "The government should give more money to hospitals.",
          7: "Governments ought to increase funding for healthcare services.",
          8: "Greater public investment in the healthcare system is needed, particularly in preventive care.",
        },
        how: "Band 7 uses \"increase funding for\". Band 8 changes the structure so the noun phrase \"public investment\" is the subject.",
      },
    ],
    quiz: [
      {
        prompt: "Sitting at a desk all day with little exercise is a ___ lifestyle.",
        options: abc("sedentary", "sedimentary", "stationary", "seated"),
        answers: ["A"],
        hint: "It comes from the Latin for \"sit\". The trap is a geology word.",
        why: "\"Sedentary\" means involving little movement. \"Sedimentary\" is about rocks.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("a balanced diet", "a balance food", "an equal diet", "a balanced eating"),
        answers: ["A"],
        hint: "Adjective plus a noun for what you eat.",
        why: "\"A balanced diet\" is the fixed phrase.",
      },
      {
        prompt: "An ageing population ___ the healthcare system.",
        options: abc("places a strain on", "puts a stress at", "makes pressure to", "gives a load for"),
        answers: ["A"],
        hint: "Verb + noun + \"on\".",
        why: "\"Place a strain on\" means create difficulty for.",
      },
      {
        prompt: "Choose the best word: \"Smokers are more ___ lung disease.\"",
        options: abc("prone to", "proven to", "prone for", "probable to"),
        answers: ["A"],
        hint: "It means likely to suffer from.",
        why: "\"Prone to\" + noun means likely to suffer from it.",
      },
      {
        prompt: "Illnesses that last a long time, such as diabetes, are ___ conditions.",
        options: abc("chronic", "chronical", "chronological", "constant"),
        answers: ["A"],
        hint: "Watch the word form.",
        why: "\"Chronic\" means long-lasting. \"Chronological\" means in time order.",
      },
      {
        prompt: "Choose the best paraphrase of \"stop illness before it starts\".",
        options: abc("preventive healthcare", "reactive treatment", "stopping medicine", "cure care"),
        answers: ["A"],
        hint: "It is about prevention.",
        why: "\"Preventive healthcare\" means care that stops illness before it starts.",
      },
    ],
  },
  {
    slug: "work",
    name: "Work and the economy",
    use: "Writing Task 2 and Speaking",
    blurb: "Jobs, careers, salaries and business: language for employment, the workplace and economic change.",
    upgrades: [
      {
        band6: "job",
        band7: "occupation, career",
        band8: "profession",
        example: "Teaching is a demanding profession that is often poorly rewarded.",
        note: "A \"profession\" usually needs advanced training, such as law, medicine or teaching.",
      },
      {
        band6: "pay",
        band7: "salary, wages",
        band8: "remuneration",
        example: "Remuneration in the public sector has not kept pace with inflation.",
        note: "\"Remuneration\" is formal. In Speaking, \"salary\" or \"pay\" sounds more natural.",
      },
      {
        band6: "lose your job",
        band7: "be made redundant",
        band8: "be laid off",
        example: "Thousands of factory workers were laid off when production moved overseas.",
      },
      {
        band6: "people without jobs",
        band7: "unemployment",
        band8: "long-term unemployment",
        example: "Retraining schemes are one way to reduce long-term unemployment.",
      },
      {
        band6: "work too much",
        band7: "work long hours",
        band8: "suffer from burnout",
        example: "Junior doctors who work back-to-back shifts often suffer from burnout.",
      },
      {
        band6: "the economy grows",
        band7: "economic growth",
        band8: "sustained economic growth",
        example: "Sustained economic growth depends on a well-educated workforce.",
        note: "\"Economic\" is about the economy. \"Economical\" means cheap to run.",
      },
    ],
    collocations: [
      { phrase: "apply for a job", band: 6, example: "He applied for a job at a local bank." },
      { phrase: "earn a living", band: 6, example: "Many artists struggle to earn a living." },
      { phrase: "job satisfaction", band: 7, example: "Job satisfaction matters more to some people than salary." },
      { phrase: "work-life balance", band: 7, example: "Flexible hours improve work-life balance." },
      { phrase: "climb the career ladder", band: 7, example: "She climbed the career ladder quickly." },
      { phrase: "a skilled workforce", band: 8, example: "Investors look for a skilled workforce." },
      { phrase: "job security", band: 8, example: "Short-term contracts offer little job security." },
      { phrase: "a competitive labour market", band: 8, example: "Graduates face a competitive labour market." },
    ],
    paraphrases: [
      {
        original: "Some people think a high salary is more important than enjoying your job.",
        versions: {
          6: "Some people believe that earning a lot of money is more important than liking your job.",
          7: "Some argue that a high salary matters more than job satisfaction.",
          8: "One view is that financial reward should take priority over job satisfaction when choosing a career.",
        },
        how: "Band 7 uses the collocation \"job satisfaction\". Band 8 uses \"financial reward\" and \"take priority over\", and adds context.",
      },
      {
        original: "Many people now work from home.",
        versions: {
          6: "A lot of people now do their jobs at home.",
          7: "Remote working has become increasingly common.",
          8: "Remote working has become the norm in many sectors, particularly since 2020.",
        },
        how: "Band 7 turns the clause into the noun phrase \"remote working\". Band 8 adds \"the norm\" and limits the claim to certain sectors.",
      },
    ],
    quiz: [
      {
        prompt: "Building a car engine that uses little fuel makes it more ___.",
        options: abc("economic", "economical", "economy", "economist"),
        answers: ["B"],
        hint: "This word means cheap to run.",
        why: "\"Economical\" means saving money. \"Economic\" is about the economy, as in \"economic growth\".",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("earn a living", "win a living", "gain a life", "make a salary living"),
        answers: ["A"],
        hint: "The verb is the same as in \"earn money\".",
        why: "\"Earn a living\" means make enough money to live on.",
      },
      {
        prompt: "When a company no longer needs your role, you are ___.",
        options: abc("made redundant", "made unemployed off", "done redundant", "fired out"),
        answers: ["A"],
        hint: "\"Made\" + an adjective.",
        why: "\"Be made redundant\" is the standard phrase.",
      },
      {
        prompt: "Exhaustion caused by long-term stress at work is called ___.",
        options: abc("burnout", "breakdown work", "overwork tiredness", "fatigue-out"),
        answers: ["A"],
        hint: "One word, from a phrasal verb.",
        why: "\"Burnout\" is the precise noun.",
      },
      {
        prompt: "Choose the most formal word for pay, suitable for an essay.",
        options: abc("money", "remuneration", "cash", "earnings-pay"),
        answers: ["B"],
        hint: "It is formal and used in contracts.",
        why: "\"Remuneration\" is formal. Save it for Writing; in Speaking, \"pay\" is more natural.",
      },
      {
        prompt: "The balance between time at work and time for family and rest is ___.",
        options: abc("work-life balance", "job-home equal", "life-job balancing", "work-time scale"),
        answers: ["A"],
        hint: "A fixed hyphenated phrase.",
        why: "\"Work-life balance\" is the standard collocation.",
      },
    ],
  },
  {
    slug: "cities",
    name: "Cities and transport",
    use: "Writing Task 2 and Speaking",
    blurb: "Housing, traffic, public transport and urban growth: common in Task 2 and in Part 1 questions about your hometown.",
    upgrades: [
      {
        band6: "cities getting bigger",
        band7: "urban growth",
        band8: "rapid urbanisation",
        example: "Rapid urbanisation has left many cities short of affordable housing.",
      },
      {
        band6: "too many cars",
        band7: "traffic congestion",
        band8: "gridlock",
        example: "Rush-hour gridlock costs commuters hours every week.",
      },
      {
        band6: "buses and trains",
        band7: "public transport",
        band8: "the public transport network",
        example: "Extending the public transport network to the suburbs would reduce car use.",
      },
      {
        band6: "cheap houses",
        band7: "affordable housing",
        band8: "low-cost housing",
        example: "The council has pledged to build 5,000 units of low-cost housing.",
      },
      {
        band6: "crowded",
        band7: "overcrowded",
        band8: "densely populated",
        example: "Densely populated districts need more green space, not less.",
      },
      {
        band6: "roads and bridges",
        band7: "infrastructure",
        band8: "transport infrastructure",
        example: "Investment in transport infrastructure lags far behind population growth.",
      },
    ],
    collocations: [
      { phrase: "rush hour", band: 6, example: "Trains are packed during rush hour." },
      { phrase: "city centre", band: 6, example: "Parking in the city centre is expensive." },
      { phrase: "urban sprawl", band: 7, example: "Urban sprawl swallows farmland." },
      { phrase: "commute to work", band: 7, example: "Most people commute to work by train." },
      { phrase: "green spaces", band: 7, example: "Green spaces improve residents' health." },
      { phrase: "ease congestion", band: 8, example: "A congestion charge helped ease congestion in the centre." },
      { phrase: "a pedestrian-friendly city", band: 8, example: "Wide pavements make a pedestrian-friendly city." },
      { phrase: "a soaring cost of living", band: 8, example: "Young workers are priced out by a soaring cost of living." },
    ],
    paraphrases: [
      {
        original: "Traffic in big cities is getting worse.",
        versions: {
          6: "There is more and more traffic in big cities.",
          7: "Traffic congestion in major cities is worsening.",
          8: "Congestion in large urban centres has reached levels that seriously disrupt daily life.",
        },
        how: "Band 7 uses \"traffic congestion\" and the verb \"worsen\". Band 8 replaces \"big cities\" with \"urban centres\" and explains the impact.",
      },
      {
        original: "Many young people cannot afford to buy a house in the city.",
        versions: {
          6: "Houses in cities are too expensive for many young people.",
          7: "Many young adults are unable to afford property in urban areas.",
          8: "Soaring property prices have priced many young adults out of the urban housing market.",
        },
        how: "Band 7 uses \"unable to afford property\". Band 8 makes the cause the subject and uses the phrase \"price someone out of\".",
      },
    ],
    quiz: [
      {
        prompt: "When traffic is so heavy that nothing moves, it is ___.",
        options: abc("gridlock", "gridline", "grid traffic", "lockdown"),
        answers: ["A"],
        hint: "Imagine a grid of streets, all locked.",
        why: "\"Gridlock\" means traffic that cannot move at all.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("ease congestion", "soften congestion", "loose congestion", "light congestion"),
        answers: ["A"],
        hint: "The verb means make less severe.",
        why: "\"Ease congestion\" is the standard collocation.",
      },
      {
        prompt: "The uncontrolled spread of a city into the countryside is ___.",
        options: abc("urban sprawl", "city spill", "urban crawl", "town stretching"),
        answers: ["A"],
        hint: "It rhymes with \"crawl\", but is not \"crawl\".",
        why: "\"Urban sprawl\" is the fixed term.",
      },
      {
        prompt: "Choose the best paraphrase of \"roads, railways and bridges\".",
        options: abc("transport infrastructure", "transport furniture", "travel buildings", "road stuff"),
        answers: ["A"],
        hint: "An umbrella term for the basic systems a city needs.",
        why: "\"Transport infrastructure\" generalises the list precisely.",
      },
      {
        prompt: "An area where many people live close together is ___.",
        options: abc("densely populated", "thickly people", "heavily populationed", "dense of people"),
        answers: ["A"],
        hint: "Adverb + past participle.",
        why: "\"Densely populated\" is the natural phrase.",
      },
      {
        prompt: "High prices have ___ young people out of the housing market.",
        options: abc("priced", "costed", "paid", "valued"),
        answers: ["A"],
        hint: "Price someone out of something.",
        why: "\"Price someone out of\" means make something too expensive for them.",
      },
    ],
  },
  {
    slug: "society",
    name: "Family and society",
    use: "Writing Task 2 and Speaking",
    blurb: "Families, ageing, generations and community life: frequent in Task 2 and Speaking Part 3.",
    upgrades: [
      {
        band6: "old people",
        band7: "elderly people",
        band8: "older adults, senior citizens",
        example: "Older adults who stay socially active tend to remain independent for longer.",
        note: "\"Old people\" can sound blunt in an essay.",
      },
      {
        band6: "more old people",
        band7: "an ageing population",
        band8: "a demographic shift",
        example: "This demographic shift will increase demand for care workers.",
      },
      {
        band6: "bring up children",
        band7: "raise children",
        band8: "nurture",
        example: "Grandparents often play a key role in nurturing young children.",
      },
      {
        band6: "lonely",
        band7: "isolated",
        band8: "socially isolated",
        example: "Elderly people who live alone are at greater risk of becoming socially isolated.",
      },
      {
        band6: "different ages not understanding each other",
        band7: "a generation gap",
        band8: "intergenerational tension",
        example: "Disagreements about housing and pensions can fuel intergenerational tension.",
      },
      {
        band6: "help each other",
        band7: "support one another",
        band8: "foster a sense of community",
        example: "Local festivals foster a sense of community among neighbours.",
      },
    ],
    collocations: [
      { phrase: "spend time with", band: 6, example: "Children should spend time with their grandparents." },
      { phrase: "close family", band: 6, example: "I live near my close family." },
      { phrase: "extended family", band: 7, example: "In many cultures, the extended family lives together." },
      { phrase: "role model", band: 7, example: "Parents are a child's first role model." },
      { phrase: "peer pressure", band: 7, example: "Teenagers often give in to peer pressure." },
      { phrase: "family ties", band: 8, example: "Family ties have weakened as people move for work." },
      { phrase: "a nuclear family", band: 8, example: "The nuclear family is now the most common household in cities." },
      { phrase: "social cohesion", band: 8, example: "Shared public spaces strengthen social cohesion." },
    ],
    paraphrases: [
      {
        original: "In many countries, the number of old people is increasing.",
        versions: {
          6: "In many countries, there are more and more old people.",
          7: "Many countries have an ageing population.",
          8: "Many nations are undergoing a demographic shift, with a growing proportion of citizens over 65.",
        },
        how: "Band 7 uses the fixed phrase \"ageing population\". Band 8 names the change (\"demographic shift\") and adds a precise figure.",
      },
      {
        original: "Families are less close than they were in the past.",
        versions: {
          6: "Families do not spend as much time together as before.",
          7: "Family relationships have become weaker than in previous generations.",
          8: "Family ties have arguably loosened compared with earlier generations, partly because relatives often live far apart.",
        },
        how: "Band 7 uses \"previous generations\". Band 8 uses the collocation \"family ties\", hedges with \"arguably\" and adds a cause.",
      },
    ],
    quiz: [
      {
        prompt: "A household with parents and children only is a ___ family.",
        options: abc("nuclear", "core", "central", "nucleus"),
        answers: ["A"],
        hint: "The word comes from physics.",
        why: "\"Nuclear family\" means parents and their children. \"Extended family\" includes other relatives.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("foster a sense of community", "grow a sense of community", "build up community senses", "make a community sense"),
        answers: ["A"],
        hint: "The verb means encourage something to develop.",
        why: "\"Foster a sense of\" is the standard collocation.",
      },
      {
        prompt: "Influence from friends of your own age to behave in a certain way is ___.",
        options: abc("peer pressure", "friend force", "age push", "pair pressure"),
        answers: ["A"],
        hint: "A \"peer\" is someone of the same age or status. Watch the spelling.",
        why: "\"Peer pressure\" is the fixed phrase. \"Pair\" is a spelling trap.",
      },
      {
        prompt: "Choose the most suitable phrase for an essay.",
        options: abc("old people", "senior citizens", "old guys", "the olds"),
        answers: ["B"],
        hint: "Formal and respectful.",
        why: "\"Senior citizens\" or \"older adults\" are respectful and formal.",
      },
      {
        prompt: "The connection that makes members of a society work together is social ___.",
        options: abc("cohesion", "coherence", "collision", "cohesive"),
        answers: ["A"],
        hint: "A noun meaning \"sticking together\".",
        why: "\"Social cohesion\" is the collocation. \"Coherence\" is about clear writing.",
      },
      {
        prompt: "Choose the best word: \"Grandparents help ___ young children while parents work.\"",
        options: abc("nurture", "nature", "nourish up", "grow up"),
        answers: ["A"],
        hint: "A verb meaning care for and help to develop.",
        why: "\"Nurture\" is the verb. \"Nature\" is a noun, and \"grow up\" is intransitive.",
      },
    ],
  },
  {
    slug: "crime",
    name: "Crime and the law",
    use: "Writing Task 2 and Speaking",
    blurb: "Crime, punishment, policing and prevention: a classic Task 2 topic with very precise vocabulary.",
    upgrades: [
      {
        band6: "people who commit crimes",
        band7: "criminals",
        band8: "offenders",
        example: "Young offenders are more likely to reoffend after a prison sentence than after community service.",
      },
      {
        band6: "commit a crime again",
        band7: "return to crime",
        band8: "reoffend",
        example: "Education in prison lowers the chance that inmates will reoffend.",
      },
      {
        band6: "punishment",
        band7: "a sentence",
        band8: "a custodial sentence",
        example: "A custodial sentence is not always the most effective response to minor crime.",
        note: "\"Custodial\" means in prison.",
      },
      {
        band6: "stop crime",
        band7: "prevent crime",
        band8: "deter crime",
        example: "Visible policing deters crime more effectively than harsher penalties.",
        note: "\"Deter\" means discourage by making people afraid of the result.",
      },
      {
        band6: "help prisoners change",
        band7: "reform prisoners",
        band8: "rehabilitate offenders",
        example: "Prisons should rehabilitate offenders, not only punish them.",
      },
      {
        band6: "minor crime",
        band7: "petty crime",
        band8: "low-level offending",
        example: "Low-level offending in town centres often rises when youth services are cut.",
      },
    ],
    collocations: [
      { phrase: "break the law", band: 6, example: "Anyone who breaks the law should face the consequences." },
      { phrase: "go to prison", band: 6, example: "He went to prison for five years." },
      { phrase: "serve a sentence", band: 7, example: "She served a two-year sentence." },
      { phrase: "crime rate", band: 7, example: "The crime rate has fallen in most cities." },
      { phrase: "community service", band: 7, example: "First-time offenders often do community service." },
      { phrase: "act as a deterrent", band: 8, example: "Heavy fines act as a deterrent to speeding." },
      { phrase: "the root causes of crime", band: 8, example: "Poverty is one of the root causes of crime." },
      { phrase: "a rehabilitation programme", band: 8, example: "A rehabilitation programme helped him find work." },
    ],
    paraphrases: [
      {
        original: "Some people think prison is the best way to reduce crime.",
        versions: {
          6: "Some people believe that sending criminals to prison is the best way to stop crime.",
          7: "It is often argued that imprisonment is the most effective way to cut crime rates.",
          8: "Some maintain that custodial sentences are the most effective deterrent to offending.",
        },
        how: "Band 7 uses the noun \"imprisonment\" and \"crime rates\". Band 8 uses \"custodial sentences\", \"deterrent\" and the reporting verb \"maintain\".",
      },
      {
        original: "Many prisoners commit more crimes after they leave prison.",
        versions: {
          6: "Many people commit crimes again after they come out of prison.",
          7: "Many former prisoners return to crime after their release.",
          8: "Reoffending rates among released prisoners remain stubbornly high.",
        },
        how: "Band 7 uses \"return to crime\" and the noun \"release\". Band 8 condenses the idea into \"reoffending rates\" and adds the precise adverb \"stubbornly\".",
      },
    ],
    quiz: [
      {
        prompt: "Longer sentences may not ___ young people from committing crime.",
        options: abc("deter", "defer", "detect", "deny"),
        answers: ["A"],
        hint: "It means discourage by fear of the result. Watch the trap that means delay.",
        why: "\"Deter someone from doing something\". \"Defer\" means postpone.",
      },
      {
        prompt: "Which collocation is natural?",
        options: abc("serve a sentence", "do a sentence time", "make a sentence", "sit a sentence"),
        answers: ["A"],
        hint: "The same verb as in \"serve in the army\".",
        why: "Prisoners \"serve a sentence\".",
      },
      {
        prompt: "Choose the most precise word for someone who has committed a crime.",
        options: abc("offender", "offensive", "offence", "offending"),
        answers: ["A"],
        hint: "You need a noun for a person.",
        why: "\"Offender\" is the person. \"Offence\" is the crime.",
      },
      {
        prompt: "Unpaid work for the local area, given instead of prison, is ___.",
        options: abc("community service", "public job", "society work", "town labour"),
        answers: ["A"],
        hint: "A fixed two-word phrase.",
        why: "\"Community service\" is the fixed term.",
      },
      {
        prompt: "Choose the best paraphrase of \"help prisoners change so they do not return to crime\".",
        options: abc("rehabilitate offenders", "rehearse offenders", "reform the crime", "retire prisoners"),
        answers: ["A"],
        hint: "A verb that starts with \"re-\" and means restore to normal life.",
        why: "\"Rehabilitate\" means help someone return to normal, law-abiding life.",
      },
      {
        prompt: "Poverty and lack of education are often called the ___ of crime.",
        options: abc("root causes", "roots reasons", "ground causes", "main roots of causes"),
        answers: ["A"],
        hint: "A fixed phrase about the deepest reasons.",
        why: "\"The root causes of\" is the standard collocation.",
      },
    ],
  },
];

/**
 * Quiz items are written with the answer anywhere; this moves each answer to a set position,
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

const ORDER = [1, 3, 0, 2, 2, 1, 3, 0];

export const VOCAB_TOPICS: VocabTopic[] = TOPICS.map((t, ti) => ({
  ...t,
  quiz: t.quiz.map((q, qi) => spreadAnswer(q, ORDER[(ti + qi) % ORDER.length])),
}));

export const getVocabTopic = (slug: string) => VOCAB_TOPICS.find((t) => t.slug === slug);

/** Progress key for a topic quiz, saved with the lesson level sets so it syncs to the account. */
export const vocabQuizKey = (slug: string) => `vocab-${slug}`;
