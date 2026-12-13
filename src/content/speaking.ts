import type { VoiceSpec } from "./types";

/**
 * IELTS Speaking: lessons for each part and full practice tests. All questions,
 * cue cards and sample answers are original. The examiner's lines are recorded with
 * Kokoro like the Listening scripts (see audio.ts), with the browser voice as fallback.
 */

export type SpeakingPart = 1 | 2 | 3;

export type SpeakingCriterion = "fluency" | "lexical" | "grammar" | "pronunciation";

export const CRITERIA: SpeakingCriterion[] = ["fluency", "lexical", "grammar", "pronunciation"];

export const CRITERION_NAMES: Record<SpeakingCriterion, string> = {
  fluency: "Fluency and coherence",
  lexical: "Lexical resource",
  grammar: "Grammatical range and accuracy",
  pronunciation: "Pronunciation",
};

export type CueCard = {
  /** "Describe a skill you learned from an older person." */
  topic: string;
  /** The "You should say" points. */
  points: string[];
  /** The last line, starting "and explain". */
  explain: string;
};

export type SpeakingTest = {
  id: string;
  title: string;
  subtitle: string;
  examiner: VoiceSpec;
  /** How the examiner introduces themselves in the formal mock. */
  examinerName: string;
  part1: { topic: string; questions: string[] }[];
  part2: { card: CueCard; followUp: string };
  part3: { theme: string; questions: string[] }[];
};

/** One thing the examiner says, and whether the student answers it. */
export type ExaminerStep = {
  /** Unique within the test or lesson, used for the audio file name. */
  key: string;
  part: SpeakingPart;
  text: string;
  /** A question the student answers (as opposed to an instruction or a topic change). */
  ask: boolean;
  /** Seconds the student may speak before the recording stops. */
  maxSec: number;
  /** Shown above the question: the Part 1 topic or Part 3 theme. */
  topic?: string;
  /** The Part 2 long turn: show the card, give a minute to prepare. */
  card?: CueCard;
  /** Introduction and ID check: answered but never marked. */
  check?: "name" | "id";
};

export type SpeakingLesson = {
  slug: string;
  name: string;
  /** 0 is the lesson on how Speaking is marked. */
  part: 0 | SpeakingPart;
  what: string;
  steps: string[];
  trap: string;
  example: {
    question: string;
    weak: string;
    weakBand: string;
    strong: string;
    strongBand: string;
    notes: string[];
  };
  phrases: { label: string; items: string[] }[];
  practice: { instructions: string; questions: string[]; card?: CueCard };
  tip: string;
};

export const EXAMINER = "Examiner";

/* ------------------------------------------------------------------ Lessons */

export const SPEAKING_LESSONS: SpeakingLesson[] = [
  {
    slug: "speaking-how-it-is-marked",
    name: "How Speaking is marked",
    part: 0,
    what:
      "The Speaking test is an 11 to 14 minute conversation with an examiner in three parts. You get one band for each of four criteria, and your Speaking band is their average.",
    steps: [
      "Fluency and coherence: keep talking without long stops, and link your ideas so they are easy to follow (because, so, on the other hand, for example).",
      "Lexical resource: use a range of words that fit the topic, including some less common words and natural phrases, and paraphrase when you do not know a word.",
      "Grammatical range and accuracy: mix simple and complex sentences (if, when, which, although) and keep mistakes from getting in the way.",
      "Pronunciation: be easy to understand. Stress the important words and let your voice rise and fall; a foreign accent is fine.",
    ],
    trap:
      "Memorised answers are easy for examiners to spot and are marked down, because they do not show how you really speak. Prepare ideas and phrases, never whole scripts.",
    example: {
      question: "Do you enjoy cooking?",
      weak: "Yes, I enjoy cooking. Cooking is good. I cook rice and eggs. I like it.",
      weakBand: "About band 5",
      strong:
        "I do, actually, although I only really got into it when I moved out of my parents' place. At first I could barely boil an egg, but now I'll happily spend a Sunday afternoon trying a new recipe, mostly simple curries because they're hard to get wrong.",
      strongBand: "About band 7",
      notes: [
        "Fluency: the strong answer develops one idea with a past-and-present contrast instead of four short, separate statements.",
        "Vocabulary: “got into it”, “barely boil an egg” and “hard to get wrong” are natural phrases; the weak answer repeats cook and good.",
        "Grammar: it mixes past simple, present perfect meaning (now I'll happily), and a clause with because.",
        "Pronunciation is not visible on paper, but stressing the contrast words (at first, but now) makes an answer easier to follow.",
      ],
    },
    phrases: [
      { label: "Buying a moment to think", items: ["That's an interesting question.", "Let me think about that for a second.", "I've never really thought about it, but…"] },
      { label: "Paraphrasing a word you have forgotten", items: ["It's a kind of…", "It's the thing you use to…", "I can't think of the word, but it's like…"] },
      { label: "Linking ideas", items: ["The main reason is that…", "On top of that,…", "Having said that,…", "So in the end,…"] },
    ],
    practice: {
      instructions:
        "Answer two questions out loud. Aim for three or four sentences each: answer, give a reason, add an example or a contrast. You will get a band estimate on each criterion.",
      questions: ["Tell me about a festival that is important in your country.", "Do you prefer to spend your free time alone or with other people?"],
    },
    tip: "Record yourself once a week and listen back. You will hear your own pauses and repeated words far more clearly than you notice them while speaking.",
  },
  {
    slug: "speaking-part-1",
    name: "Part 1: Short answers that go further",
    part: 1,
    what:
      "Part 1 lasts 4 to 5 minutes. The examiner asks about familiar topics, such as your work or studies, your home and your daily life. Each answer should be two to four sentences.",
    steps: [
      "Answer the question directly in your first sentence. Do not start with a long introduction.",
      "Add a reason: because, mainly since, the thing is.",
      "Add one detail: an example, a time in the past, or a contrast (but, although, whereas).",
      "Stop naturally after about 20 to 30 seconds. The examiner has a list of questions to get through and will move on.",
    ],
    trap:
      "One-word or one-sentence answers (“Yes, I do.”) give the examiner nothing to mark. But very long answers are also a problem: they sound rehearsed and use up time you need for other questions.",
    example: {
      question: "Do you prefer mornings or evenings?",
      weak: "Evenings. I am not a morning person.",
      weakBand: "About band 4 to 5: correct, but too short to show your level",
      strong:
        "Definitely evenings. I find it really hard to concentrate first thing, whereas by about eight at night my mind feels much clearer, so that's usually when I do my studying. Weekends are the exception, though, because I like getting to the market early.",
      strongBand: "About band 7",
      notes: [
        "Direct answer first (Definitely evenings), then the reason, then a contrast with though.",
        "Whereas and so link the ideas without sounding like a list.",
        "First thing and my mind feels clearer are natural phrases rather than textbook vocabulary.",
      ],
    },
    phrases: [
      { label: "Giving a preference", items: ["I'd say I prefer…", "I'm much more of a… person.", "It depends on…, but generally…"] },
      { label: "Talking about habits", items: ["I tend to…", "I usually end up…", "Whenever I get the chance, I…"] },
      { label: "Comparing with the past", items: ["When I was younger, I used to…", "These days, though,…", "That's changed a lot since…"] },
    ],
    practice: {
      instructions: "Answer three Part 1 questions. Use the pattern: answer, reason, one detail. Speak for about 20 to 30 seconds each.",
      questions: ["Do you prefer reading books or watching films?", "What did you do last weekend?", "Is there a food you disliked as a child but enjoy now?"],
    },
    tip: "Every Part 1 topic has a past, a present and a future. If you run out of things to say, compare now with when you were a child, or say how you think it will change.",
  },
  {
    slug: "speaking-part-2",
    name: "Part 2: The long turn",
    part: 2,
    what:
      "In Part 2 you get a task card and one minute to prepare, with paper to make notes. Then you speak for up to two minutes without the examiner interrupting, and they may ask one short question at the end.",
    steps: [
      "In the minute of preparation, write single key words for each point on the card, not sentences. Add one story or example you can tell.",
      "Start with a sentence that names your topic: “I'd like to talk about…”. Then follow the points on the card in order, so you never get lost.",
      "Spend most of your time on the last line (and explain…). That is where you give feelings, reasons and reflection, which show a higher level.",
      "Keep going until the examiner stops you. If you finish early, add a detail: what happened next, how you felt, or what you would do differently.",
    ],
    trap:
      "Stopping after one minute is the most common Part 2 problem. Two minutes is longer than it feels: plan more ideas than you think you need, and use the explain line to keep talking.",
    example: {
      question: "Describe a useful object you own. You should say what it is, when you got it, how you use it, and explain why it is useful to you.",
      weak:
        "I want to talk about my phone. I got it last year. I use it every day for messages and music. It is useful because I can do many things. I like it very much. That's all.",
      weakBand: "About band 5: on topic, but short and repetitive",
      strong:
        "I'd like to talk about something quite ordinary, which is a folding umbrella my aunt gave me when I started university about three years ago. It's tiny, about the size of a water bottle, so it lives permanently at the bottom of my bag. I hardly ever think about it until the sky suddenly turns grey, and then it's a lifesaver. The reason it matters to me is partly practical, because I walk everywhere and the weather here is completely unpredictable, but it's also a bit sentimental. My aunt is the most organised person I know, and every time I open it I think of her telling me that being prepared is half the battle…",
      strongBand: "About band 7 to 8 (the first 40 seconds of the talk)",
      notes: [
        "The opening line names the topic and makes it personal (something quite ordinary).",
        "Each point on the card gets a full sentence or two, with details the listener can picture (the size of a water bottle).",
        "The explain line is developed with two reasons, practical and sentimental, which leads naturally to more to say.",
        "Phrases such as a lifesaver and half the battle are idiomatic but used naturally.",
      ],
    },
    phrases: [
      { label: "Starting", items: ["I'd like to talk about…", "The person I'm going to describe is…", "This happened about… ago, when I was…"] },
      { label: "Moving through the points", items: ["As for how I use it,…", "What I remember most is…", "The reason it's important to me is…"] },
      { label: "Reflecting at the end", items: ["Looking back,…", "If I'm honest,…", "I suppose what I've learned from it is…"] },
    ],
    practice: {
      instructions: "You have one minute to prepare and up to two minutes to speak. Use the note box while you prepare. Try to keep going for the full two minutes.",
      questions: [],
      card: {
        topic: "Describe a place you visited that was different from what you expected.",
        points: ["where it was", "when you went there", "what you expected it to be like"],
        explain: "and explain how it was different from what you expected.",
      },
    },
    tip: "Practise with a timer. Many students who think they spoke for two minutes actually stopped at 70 or 80 seconds.",
  },
  {
    slug: "speaking-part-3",
    name: "Part 3: Discussion",
    part: 3,
    what:
      "Part 3 lasts 4 to 5 minutes. The examiner asks more general, abstract questions linked to the Part 2 topic: about society, the future, and comparing groups of people. Answers are longer than in Part 1.",
    steps: [
      "Give your opinion clearly in the first sentence. It is fine to say it depends, as long as you say what it depends on.",
      "Explain why, using a general reason (cost, time, technology, values) rather than only a personal story.",
      "Support it with an example: something in your country, a trend you have noticed, or a hypothetical situation.",
      "Show the other side or a condition (Having said that…, Unless…, In some cases…), then return to your view.",
    ],
    trap:
      "Answering an abstract question with only personal experience (“I don't do that”) keeps you at a lower band. Part 3 is about people in general: talk about society, groups and trends.",
    example: {
      question: "Do you think people will still read printed books in the future?",
      weak: "Yes, I think so. I like printed books. I read them every night. They are better than phones.",
      weakBand: "About band 5: a personal answer to a general question",
      strong:
        "I think they'll survive, but probably as more of a niche product. The main reason is that screens are simply more convenient: you can carry thousands of books on one device and they're often cheaper. Having said that, a lot of people find it harder to concentrate on a screen, and printed books make good gifts, so I can't imagine them disappearing completely. If anything, they might become something people buy because they want to, rather than because they have to.",
      strongBand: "About band 7 to 8",
      notes: [
        "A clear position with a qualification (survive, but as a niche product).",
        "General reasons (convenience, cost, concentration) instead of only personal habits.",
        "Having said that and If anything signal a balanced, developed argument.",
        "Speculative grammar (might become, I can't imagine) fits a question about the future.",
      ],
    },
    phrases: [
      { label: "Giving a balanced opinion", items: ["On the whole, I'd say…", "It depends largely on…", "There are two sides to this.", "I'd go along with that up to a point."] },
      { label: "Talking about society and trends", items: ["Generally speaking, people tend to…", "There's been a shift towards…", "This is especially true of…"] },
      { label: "Speculating about the future", items: ["I imagine that… will…", "It's quite likely that…", "It wouldn't surprise me if…"] },
    ],
    practice: {
      instructions: "Answer three Part 3 questions. Give an opinion, a general reason, an example, and the other side. Aim for 40 seconds to a minute each.",
      questions: [
        "Why do you think some people enjoy collecting things?",
        "Do advertisements have too much influence on what children want?",
        "How might the way people shop change in the next twenty years?",
      ],
    },
    tip: "If you do not understand a Part 3 question, ask: “Could you rephrase that, please?” The examiner can explain it, and asking does not lower your band.",
  },
];

/* ------------------------------------------------------------------- Tests */

export const SPEAKING_TESTS: SpeakingTest[] = [
  {
    id: "speaking-1",
    title: "Speaking Test 1",
    subtitle: "Mornings, bicycles, and a skill you learned from an older person",
    examiner: { sex: "female" },
    examinerName: "Helen Carter",
    part1: [
      {
        topic: "Work or studies",
        questions: [
          "Do you work, or are you a student?",
          "What do you enjoy most about your work or studies?",
          "Is there anything you would like to change about it?",
        ],
      },
      {
        topic: "Mornings",
        questions: [
          "Are you a morning person?",
          "What is the first thing you do after you wake up?",
          "Has your morning routine changed since you were a child?",
          "Do you think breakfast is important?",
        ],
      },
      {
        topic: "Bicycles",
        questions: [
          "How often do you ride a bicycle?",
          "Is cycling popular where you live?",
          "Would you like to cycle more in the future?",
        ],
      },
    ],
    part2: {
      card: {
        topic: "Describe a skill you learned from an older person.",
        points: ["what the skill is", "who taught you", "how you learned it"],
        explain: "and explain why this skill is important to you.",
      },
      followUp: "Do you still use this skill today?",
    },
    part3: [
      {
        theme: "Learning from older generations",
        questions: [
          "What kinds of skills do young people learn from their grandparents?",
          "Is it better to learn a practical skill from a person or from online videos? Why?",
          "Do you think some traditional skills will disappear in the future?",
        ],
      },
      {
        theme: "Teaching",
        questions: [
          "What makes someone a good teacher?",
          "Should schools spend more time teaching practical skills, such as cooking or repairing things?",
        ],
      },
    ],
  },
  {
    id: "speaking-2",
    title: "Speaking Test 2",
    subtitle: "Weather, photographs, and a place to meet friends",
    examiner: { sex: "male" },
    examinerName: "David Morris",
    part1: [
      {
        topic: "Work or studies",
        questions: [
          "Do you work, or are you a student?",
          "Why did you choose that job or subject?",
          "What do you find most difficult about it?",
        ],
      },
      {
        topic: "Weather",
        questions: [
          "What is the weather usually like where you live?",
          "Do you prefer hot or cold weather?",
          "Has the weather ever changed your plans?",
        ],
      },
      {
        topic: "Photographs",
        questions: [
          "Do you like taking photos?",
          "What do you usually take photos of?",
          "Do you prefer to keep photos on your phone or to print them?",
          "Do you like being in photos yourself?",
        ],
      },
    ],
    part2: {
      card: {
        topic: "Describe a place in your town or city where you like to spend time with friends.",
        points: ["where it is", "how often you go there", "what you do there"],
        explain: "and explain why you enjoy spending time there.",
      },
      followUp: "Is it usually busy?",
    },
    part3: [
      {
        theme: "Public spaces",
        questions: [
          "Why do many people prefer to meet friends in cafés rather than at home?",
          "Should cities spend more money on parks and public squares?",
          "How do young people and older people use public places differently?",
        ],
      },
      {
        theme: "Friendship today",
        questions: [
          "Do you think people spend less time with their friends than in the past?",
          "Can friendships that start online be as strong as face-to-face ones?",
        ],
      },
    ],
  },
  {
    id: "speaking-3",
    title: "Speaking Test 3",
    subtitle: "Home, music, and a time you changed your mind",
    examiner: { sex: "female" },
    examinerName: "Ruth Ellison",
    part1: [
      {
        topic: "Your home",
        questions: [
          "Do you live in a house or an apartment?",
          "Which room do you spend the most time in?",
          "What would you change about your home if you could?",
        ],
      },
      {
        topic: "Music",
        questions: [
          "How often do you listen to music?",
          "What kind of music did you like when you were a child?",
          "Have you ever learned to play an instrument?",
        ],
      },
      {
        topic: "Shopping for food",
        questions: [
          "Where do you usually buy food?",
          "Do you prefer markets or supermarkets?",
          "Have you ever bought food online?",
          "Do you think people waste a lot of food where you live?",
        ],
      },
    ],
    part2: {
      card: {
        topic: "Describe a time when you changed your mind about something.",
        points: ["what it was about", "what you thought before", "what made you change your mind"],
        explain: "and explain how you feel about that decision now.",
      },
      followUp: "Do you often change your mind?",
    },
    part3: [
      {
        theme: "Opinions",
        questions: [
          "Why do some people find it hard to admit that they were wrong?",
          "Do you think older people are less willing to change their opinions than young people?",
          "How much do you think social media influences people's opinions?",
        ],
      },
      {
        theme: "Making decisions",
        questions: [
          "Which important decisions should young people be allowed to make for themselves?",
          "Is it better to make decisions quickly or to take a long time? Why?",
        ],
      },
    ],
  },
];

export const getSpeakingTest = (id: string) => SPEAKING_TESTS.find((t) => t.id === id);
export const getSpeakingLesson = (slug: string) => SPEAKING_LESSONS.find((l) => l.slug === slug);

/** The lesson that teaches a part. */
export const lessonForPart = (part: SpeakingPart) => SPEAKING_LESSONS.find((l) => l.part === part)!;

/* ------------------------------------------------------- Examiner scripts */

/** Up to how long a student may speak, by part. Part 2 is the long turn. */
export const MAX_SEC: Record<SpeakingPart, number> = { 1: 60, 2: 120, 3: 90 };
export const PREP_SEC = 60;

function cardText(card: CueCard) {
  return `${card.topic} You should say: ${card.points.join("; ")}; ${card.explain}`;
}

/** Everything the examiner says in a test, in order. `parts` limits it to some parts. */
export function testSteps(test: SpeakingTest, parts: SpeakingPart[] = [1, 2, 3]): ExaminerStep[] {
  const steps: ExaminerStep[] = [];
  const say = (key: string, part: SpeakingPart, text: string) => steps.push({ key, part, text, ask: false, maxSec: 0 });
  const ask = (key: string, part: SpeakingPart, text: string, topic?: string) =>
    steps.push({ key, part, text, ask: true, maxSec: MAX_SEC[part], topic });

  if (parts.includes(1)) {
    say("p1-intro", 1, "Good morning. In this first part, I'd like to ask you some questions about yourself.");
    test.part1.forEach((t, i) => {
      if (i > 0) say(`p1-t${i}`, 1, `Now, let's talk about ${t.topic.toLowerCase()}.`);
      t.questions.forEach((q, j) => ask(`p1-t${i}-q${j}`, 1, q, t.topic));
    });
  }
  if (parts.includes(2)) {
    const c = test.part2.card;
    say(
      "p2-intro",
      2,
      "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish.",
    );
    steps.push({ key: "p2-card", part: 2, text: `Here is your topic. ${cardText(c)}`, ask: true, maxSec: MAX_SEC[2], card: c });
    ask("p2-follow", 2, test.part2.followUp);
    steps[steps.length - 1].maxSec = 30;
  }
  if (parts.includes(3)) {
    const theme = test.part3[0].theme.toLowerCase();
    say(
      "p3-intro",
      3,
      parts.includes(2)
        ? `We've been talking about ${test.part2.card.topic.replace(/^Describe /, "").replace(/\.$/, "")}, and I'd like to discuss with you one or two more general questions related to this. Let's consider, first of all, ${theme}.`
        : `In this part, I'd like to discuss some general questions with you. Let's consider, first of all, ${theme}.`,
    );
    test.part3.forEach((t, i) => {
      if (i > 0) say(`p3-t${i}`, 3, `Now let's move on to talk about ${t.theme.toLowerCase()}.`);
      t.questions.forEach((q, j) => ask(`p3-t${i}-q${j}`, 3, q, t.theme));
    });
    say("p3-end", 3, "Thank you. That is the end of the speaking test.");
  }
  return steps;
}

/**
 * The full test as in the exam: the examiner's introduction and ID check, then Parts 1 to 3.
 * Used by the formal mock and the guided walkthrough.
 */
export function mockSteps(test: SpeakingTest): ExaminerStep[] {
  const intro: ExaminerStep[] = [
    { key: "id-hello", part: 1, text: `Good morning. My name is ${test.examinerName}, and I'm your examiner today. Can you tell me your full name, please?`, ask: true, maxSec: 20, check: "name" },
    { key: "id-call", part: 1, text: "Thank you. And what can I call you?", ask: true, maxSec: 10, check: "name" },
    { key: "id-card", part: 1, text: "Can I see your identification, please?", ask: true, maxSec: 0, check: "id" },
  ];
  const rest = testSteps(test).map((s) =>
    s.key === "p1-intro" ? { ...s, key: "p1-intro-mock", text: "Thank you, that's fine. Now, in this first part, I'd like to ask you some questions about yourself." } : s,
  );
  return [...intro, ...rest];
}

/** The practice questions of a lesson, as examiner steps. */
export function lessonSteps(lesson: SpeakingLesson): ExaminerStep[] {
  const part: SpeakingPart = lesson.part === 0 ? 1 : lesson.part;
  if (lesson.practice.card)
    return [{ key: "card", part: 2, text: `Here is your topic. ${cardText(lesson.practice.card)}`, ask: true, maxSec: MAX_SEC[2], card: lesson.practice.card }];
  return lesson.practice.questions.map((q, i) => ({ key: `q${i}`, part, text: q, ask: true, maxSec: MAX_SEC[part] }));
}

export const speakingSegmentId = (owner: string, key: string) => `${owner}-${key}`;

/* ------------------------------------------------------------ Placement */

/**
 * The optional Speaking part of the placement test: one Part 2 long turn, with one
 * minute to prepare and up to two minutes to talk. Original cue card.
 */
export const PLACEMENT_SPEAKING = {
  id: "placement-speaking",
  title: "Placement test: Speaking",
  examiner: { sex: "female" } as VoiceSpec,
  card: {
    topic: "Describe a useful piece of advice that someone gave you.",
    points: ["who gave you the advice", "when they gave it to you", "what the advice was"],
    explain: "and explain why this advice was useful to you.",
  } satisfies CueCard,
};

export function placementSpeakingSteps(): ExaminerStep[] {
  const c = PLACEMENT_SPEAKING.card;
  return [
    {
      key: "p2-intro",
      part: 2,
      text: "I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish.",
      ask: false,
      maxSec: 0,
    },
    { key: "p2-card", part: 2, text: `Here is your topic. ${cardText(c)}`, ask: true, maxSec: MAX_SEC[2], card: c },
  ];
}
