import { FOOD } from "./pre-units/what-shall-we-eat";
import { HOBBIES } from "./pre-units/free-time-fun";
import { TRIP } from "./pre-units/a-trip-to-remember";
import { SHOP } from "./pre-units/can-i-help-you";
import { WAY } from "./pre-units/finding-your-way";
import { HEALTH } from "./pre-units/i-dont-feel-well";
import { abc, BOY, CHOOSE, GIRL, pics } from "./pre-units/kit";
import { ROOM } from "./pre-units/my-room";
import { WEATHER } from "./pre-units/rain-or-shine";
import { RULES } from "./pre-units/rules-at-school";
import { ACTIVE } from "./pre-units/stay-active";
import { OUTFIT } from "./pre-units/the-right-outfit";
import { TRANSPORT } from "./pre-units/getting-there";
import { FEELINGS } from "./pre-units/how-do-you-feel";
import { GREEN } from "./pre-units/our-green-weekend";
import { WORK } from "./pre-units/people-at-work";
import { SCREENS } from "./pre-units/screens-and-songs";
import { TOUCH } from "./pre-units/staying-in-touch";
import { CHOICES } from "./pre-units/healthy-choices";
import { FRIENDS } from "./pre-units/friends-and-feelings";
import { LANGUAGES } from "./pre-units/one-family-three-languages";
import { LEARN } from "./pre-units/ways-to-learn";
import { STRANGE } from "./pre-units/a-strange-evening";
import { THEN } from "./pre-units/then-and-now";
import { INVITED } from "./pre-units/you-are-invited";
import { MARKET } from "./pre-units/from-market-to-table";
import { WEAR } from "./pre-units/what-i-wear-and-why";
import { MATCH } from "./pre-units/the-big-match";
import { MADE } from "./pre-units/how-its-made";
import { FIXED } from "./pre-units/getting-things-fixed";
import { SHOPPING } from "./pre-units/smart-shopping";
import { TRAVEL } from "./pre-units/ready-to-travel";
import { CITY } from "./pre-units/city-on-the-move";
import { WILD } from "./pre-units/wild-places";
import { STORM } from "./pre-units/when-the-storm-came";
import { STEPS } from "./pre-units/small-steps-big-change";
import { NEWS } from "./pre-units/in-the-news";
import { TOGETHER } from "./pre-units/working-it-out-together";
import { FUTURE } from "./pre-units/my-future-job";
import { PARAGRAPH } from "./pre-units/from-sentences-to-a-paragraph";
import { THINK } from "./pre-units/what-do-you-think";
import { CHART } from "./pre-units/reading-a-simple-chart";
import { TWO_CHARTS } from "./pre-units/two-charts-one-story";
import { PASSAGES } from "./pre-units/longer-passages";
import { NOT_SAID } from "./pre-units/true-false-or-not-said";
import { TALK } from "./pre-units/listening-to-a-talk";
import { MINUTE } from "./pre-units/speak-for-a-minute";
import { checkSegments } from "./pre-check";
import { SOUNDS, wordSegment } from "./sounds";
import type { DrillItem, Option, QuestionType, ScriptLine, VoiceSpec } from "./types";
import type { Visual } from "./writing/types";

/**
 * Pre-IELTS: a foundation path for teenagers, before the IELTS lessons.
 *
 * Stage 1 is A2, Stage 2 is B1, and Stage 3 is the bridge to the first IELTS lessons. In Stages 1 and 2, topics, grammar and task types follow the Cambridge English
 * handbooks for A2 Key for Schools and B1 Preliminary for Schools. Every text, recording and
 * question is original: never copy a coursebook or a past paper. There is no score or band here,
 * and nothing feeds the IELTS placement, levels or advice.
 */

export type PreWord = { word: string; meaning: string; example: string };

export type PreRecording = { script: ScriptLine[]; speakers: Record<string, VoiceSpec> };

/** A question; the reading and listening tasks can give each one its own text, recording or pictures. */
export type PreItem = DrillItem & { recording?: PreRecording; /** One word to play, for questions about sounds. */ hear?: string; /** A drawing shown with the text, from scenes.tsx. */ scene?: string };

export type PreSet = {
  type: QuestionType;
  instructions: string;
  /** Texts shown above the questions, each with its own heading. */
  texts?: { title: string; /** Can be empty when there is a chart. */ text: string; scene?: string; visual?: Visual }[];
  recording?: PreRecording;
  options?: Option[];
  /** Show the shared options as a box above the questions. */
  showOptions?: boolean;
  items: PreItem[];
};

/**
 * A tense drawn on a line from past to future. Places run from 0 (past) to 100 (future), and now is 50.
 * Use dots for things that happen again and again or once, and a bar for something that goes on.
 */
export type Timeline = {
  sentence: string;
  dots?: { at: number; label?: string; /** Different from the others. */ other?: boolean }[];
  bar?: { from: number; to: number; label?: string };
  note: string;
};

export type SoundPoint = { title: string; rule: string; groups: { name: string; words: string[] }[] };

/**
 * Stage 1: one sound and its spellings, then a second pronunciation point.
 * Stages 2 and 3: a point about speaking clearly, with a title in place of the sound's symbol.
 * Words use the [marks] from sounds.ts.
 */
export type PreSounds = ({ ipa: string; title?: undefined } | { title: string; ipa?: undefined }) & {
  /** A word everyone knows that has the sound, or shows the point. */
  keyWord: string;
  how: string;
  spellings: { letters: string; words: string[] }[];
  watchOut: string;
  extra: SoundPoint;
  /** A third point, for units with more sounds to cover. */
  more?: SoundPoint;
  practice: PreSet;
};

export type PreProduce = {
  title: string;
  task: string;
  /** Drawings to talk or write about, from scenes.tsx, in order. */
  pictures?: string[];
  /** A chart to describe. */
  visual?: Visual;
  points: string[];
  phrases: string[];
  model: string;
  /** Speaking models are recorded. */
  modelRecording?: PreRecording;
  modelNotes: string[];
  checklist: string[];
  minWords?: number;
};

/** Bridge units: a skill the IELTS lessons expect, in small steps. */
export type PreFocus = {
  title: string;
  text: string;
  visual?: Visual;
  steps: { name: string; text: string; example: string }[];
  /** The same steps put together. */
  together?: string;
};

export type PreUnit = {
  slug: string;
  stage: 1 | 2 | 3;
  number: number;
  name: string;
  topic: string;
  summary: string;
  /** What the student can do by the end. */
  goals: string[];
  aboutYou: string[];
  words: PreWord[];
  focus?: PreFocus;
  realLife: { title: string; text: string };
  sounds: PreSounds;
  grammar: {
    title: string;
    /** Every point that teaches a tense needs a timeline. */
    points: { name: string; rule: string; examples: string[]; timelines?: Timeline[] }[];
    mistakes: { wrong: string; right: string; why: string }[];
    practice: PreSet;
  };
  reading: PreSet & { title: string };
  listening: PreSet & { title: string };
  speaking: PreProduce;
  writing: PreProduce;
  quiz: PreSet;
  /** The IELTS lesson that this unit prepares for. */
  leadsTo?: { href: string; label: string };
};

const FAMILY: PreUnit = {
  slug: "meet-my-family",
  stage: 1,
  number: 1,
  name: "Meet my family",
  topic: "People and personal details",
  summary: "Talk about your family, and ask and answer questions about people.",
  goals: ["use 14 words about family and people", "say and spell the sound in \"uncle\"", "ask and answer questions in the present simple", "find facts about people in short texts", "answer questions about yourself out loud", "write an email about your family"],
  aboutYou: ["How many people are in your family?", "Who are you most like?"],
  words: [
    { word: "parents", meaning: "your mother and father", example: "My parents work in the same office." },
    { word: "grandparents", meaning: "the parents of your mother or father", example: "My grandparents live near the park." },
    { word: "aunt", meaning: "the sister of your mother or father", example: "My aunt has a small shop." },
    { word: "uncle", meaning: "the brother of your mother or father", example: "My uncle drives a taxi." },
    { word: "cousin", meaning: "the child of your aunt or uncle", example: "My cousin is two years older than me." },
    { word: "son", meaning: "someone's male child", example: "Mr Chan has one son and two daughters." },
    { word: "daughter", meaning: "someone's female child", example: "Their daughter goes to my school." },
    { word: "married", meaning: "having a husband or wife", example: "My sister is married and lives in Hong Kong." },
    { word: "teenager", meaning: "a person who is 13 to 19 years old", example: "My brother is twelve, so he isn't a teenager yet." },
    { word: "neighbour", meaning: "a person who lives near you", example: "Our neighbour has a noisy dog." },
    { word: "surname", meaning: "your family name", example: "My first name is Ivy and my surname is Lam." },
    { word: "friendly", meaning: "kind and easy to talk to", example: "Our new teacher is very friendly." },
    { word: "clever", meaning: "able to learn and understand quickly", example: "My cousin is clever. She helps me with maths." },
    { word: "quiet", meaning: "not talking much, or not making much noise", example: "My dad is quiet, but my mum talks a lot." },
  ],
  realLife: {
    title: "One word, many people",
    text: "Chinese has different words for 表哥, 表妹, 堂哥 and 堂妹. In English, they are all \"cousin\". To say more, add a few words: \"my older cousin\", or \"my cousin on my dad's side\". Aunt and uncle work the same way: \"my mum's older sister\".",
  },
  sounds: {
    ipa: "ʌ",
    keyWord: "[u]ncle",
    how: "Open your mouth a little and make a short sound. Do not smile: that makes the sound in \"cat\".",
    spellings: [
      { letters: "u", words: ["[u]ncle", "s[u]n", "f[u]nny"] },
      { letters: "o", words: ["m[o]ther", "br[o]ther", "s[o]n"] },
      { letters: "ou", words: ["c[ou]sin", "y[ou]ng", "c[ou]ntry"] },
    ],
    watchOut: "The same letters can have other sounds. Compare \"young\" with \"mouth\", and \"mother\" with \"phone\". \"Son\" and \"sun\" look different but sound the same.",
    extra: {
      title: "How to say -s with he and she",
      rule: "The -s ending has three sounds. After sounds like p, k and t, it is /s/. After most other sounds, it is /z/. After s, sh, ch and similar sounds, add an extra beat: /ɪz/.",
      groups: [
        { name: "/s/", words: ["work[s]", "like[s]", "cook[s]"] },
        { name: "/z/", words: ["play[s]", "run[s]", "drive[s]"] },
        { name: "/ɪz/", words: ["teach[es]", "wash[es]", "watch[es]"] },
      ],
    },
    practice: {
      type: "multiple_choice",
      instructions: "Listen where there is a recording. Choose the best answer, then check it.",
      items: [
        { prompt: "Which word do you hear?", options: abc("cap", "cup", "cop"), answers: ["B"], hint: "It has the same sound as \"uncle\".", why: "The word is \"cup\", with the sound /ʌ/.", hear: "cup" },
        { prompt: "Which word do you hear?", options: abc("ran", "rain", "run"), answers: ["C"], hint: "The sound is short, and your mouth is not wide.", why: "The word is \"run\", with the sound /ʌ/.", hear: "run" },
        { prompt: "Which word has the sound /ʌ/?", options: abc("mother", "home", "phone"), answers: ["A"], hint: "Say each word slowly. All three have the letter o.", why: "The o in \"mother\" is /ʌ/. In \"home\" and \"phone\" it is /əʊ/." },
        { prompt: "Which letters make the sound /ʌ/ in \"cousin\"?", options: abc("s", "i", "ou"), answers: ["C"], hint: "Two letters work together.", why: "In \"cousin\", ou makes /ʌ/." },
        { prompt: "Which word does NOT have the sound /ʌ/?", options: abc("uniform", "brother", "funny"), answers: ["A"], hint: "One word starts like \"you\".", why: "\"Uniform\" starts with the sounds in \"you\". \"Brother\" and \"funny\" have /ʌ/." },
        { prompt: "How does this word end?", options: abc("/s/, like \"works\"", "/z/, like \"plays\"", "/ɪz/, like \"washes\""), answers: ["C"], hint: "Count the beats. Is there an extra one?", why: "The word is \"teaches\". After ch, the ending is /ɪz/.", hear: "teaches" },
        { prompt: "How does this word end?", options: abc("/s/, like \"works\"", "/z/, like \"plays\"", "/ɪz/, like \"washes\""), answers: ["B"], hint: "There is no extra beat, and the last sound is soft, like a bee.", why: "The word is \"drives\". After v, the ending is /z/.", hear: "drives" },
      ],
    },
  },
  grammar: {
    title: "Present simple and question words",
    points: [
      { name: "Facts and habits", rule: "Use the present simple for things that are true or that happen often. With he, she and it, add -s or -es.", examples: ["I live in Macau.", "My aunt teaches music.", "My cousins visit us every Saturday."],
        timelines: [
          { sentence: "I live in Macau.", bar: { from: 4, to: 96, label: "true all the time" }, note: "A fact is true before now, now and after now." },
          { sentence: "My cousins visit us every Saturday.", dots: [{ at: 8, label: "Sat" }, { at: 24, label: "Sat" }, { at: 40, label: "Sat" }, { at: 60, label: "Sat" }, { at: 76, label: "Sat" }, { at: 92, label: "Sat" }], note: "A habit happens again and again. It does not have to be happening now." },
        ] },
      { name: "Negatives", rule: "Use don't with I, you, we and they. Use doesn't with he, she and it. The main verb has no -s.", examples: ["We don't have a dog.", "My uncle doesn't like football."] },
      { name: "Questions", rule: "Question word + do or does + person + verb.", examples: ["Where do your grandparents live?", "What does your sister study?", "How many cousins do you have?"] },
      { name: "Questions with be", rule: "With am, is and are, do not use do or does.", examples: ["How old is your brother?", "Who are your neighbours?"] },
    ],
    mistakes: [
      { wrong: "My brother play the piano.", right: "My brother plays the piano.", why: "Use -s after he, she, it or one person." },
      { wrong: "Where she lives?", right: "Where does she live?", why: "The question needs does, and the verb loses its -s." },
    ],
    practice: {
      type: "multiple_choice",
      instructions: CHOOSE,
      items: [
        { prompt: "My uncle ______ in a hospital.", options: abc("work", "works", "working"), answers: ["B"], hint: "\"My uncle\" is one person: he.", why: "Use -s with he: he works." },
        { prompt: "______ do your grandparents live?", options: abc("Who", "What", "Where"), answers: ["C"], hint: "The answer could be \"in Taipa\".", why: "Where asks about a place." },
        { prompt: "My parents ______ eat meat.", options: abc("don't", "doesn't", "aren't"), answers: ["A"], hint: "\"My parents\" means they.", why: "They takes don't before a verb." },
        { prompt: "What ______ your aunt do?", options: abc("do", "is", "does"), answers: ["C"], hint: "\"Your aunt\" means she.", why: "She takes does in a question. \"What does she do?\" asks about her job." },
        { prompt: "How old ______ your cousin?", options: abc("is", "does", "has"), answers: ["A"], hint: "We say \"I am 13\", not \"I have 13\".", why: "Ages use be: How old is he?" },
        { prompt: "______ brothers and sisters do you have?", options: abc("How much", "How many", "How old"), answers: ["B"], hint: "You can count brothers and sisters.", why: "How many goes with things or people you can count." },
      ],
    },
  },
  reading: {
    title: "Three teenagers and their families",
    type: "multiple_choice",
    instructions: "Read about Ivy, Marco and Nadia. For each question, choose the right person.",
    texts: [
      { title: "Ivy, 13, Macau", scene: "kitchen", text: "I live in Taipa with my parents and my grandparents. I don't have any brothers or sisters, but our flat is never quiet! My grandmother cooks for all of us every evening, and I help her in the kitchen. At the weekend my cousins visit us and we play board games. My aunt teaches music, so she gives me a free piano lesson on Saturdays." },
      { title: "Marco, 14, Italy", scene: "seaside", text: "I'm from a small town near the sea. I have two older sisters and one younger brother. My brother and I sleep in the same room. He's very funny, but he talks all night! My parents have a café, and my sisters and I work there on Sundays. We don't often see our grandparents because they live in Brazil, but we talk to them online every week." },
      { title: "Nadia, 13, Egypt", scene: "twins", text: "There are four people in my family: my mum, my dad, my brother and me. My brother and I have the same birthday, and this year we are both thirteen! But we're very different. He loves sport, and I prefer books. My mum is a doctor and often works at night, so my dad makes dinner for us. My uncle lives next door. He has three dogs, and I walk them after school." },
    ],
    options: abc("Ivy", "Marco", "Nadia"),
    items: [
      { prompt: "Who shares a bedroom?", answers: ["B"], hint: "Look for \"the same room\".", why: "Marco and his brother \"sleep in the same room\"." },
      { prompt: "Who has lessons from someone in the family?", answers: ["A"], hint: "One person has a relative who is a teacher.", why: "Ivy's aunt gives her a piano lesson on Saturdays." },
      { prompt: "Who has a brother of the same age?", answers: ["C"], hint: "Look for a birthday.", why: "Nadia and her brother have the same birthday and are both thirteen." },
      { prompt: "Who lives with their grandparents?", answers: ["A"], hint: "Two people write about grandparents, but only one lives with them.", why: "Ivy lives \"with my parents and my grandparents\". Marco's grandparents live in Brazil." },
      { prompt: "Who helps their parents at work?", answers: ["B"], hint: "Look for a family business.", why: "Marco works in his parents' café on Sundays." },
      { prompt: "Who looks after a relative's animals?", answers: ["C"], hint: "A relative is a person in your family.", why: "Nadia walks her uncle's three dogs after school." },
      { prompt: "Who is an only child?", answers: ["A"], hint: "An only child has no brothers or sisters.", why: "Ivy says, \"I don't have any brothers or sisters.\"" },
    ],
  },
  listening: {
    title: "Ben's family photos",
    type: "l_matching",
    instructions: "Listen to Ben telling his friend Lily about his family. What does each person like doing now? Choose a letter for each person. You do not need three of the letters.",
    showOptions: true,
    options: abc("camping", "chess", "cooking", "dancing", "football", "painting", "photography", "swimming"),
    recording: {
      speakers: { Lily: { sex: "female" }, Ben: { sex: "male" } },
      script: [
        { speaker: "Lily", text: "Ben, are these photos from your family party?" },
        { speaker: "Ben", text: "Yes, they are. That's my grandfather, by the window. He's eighty next month." },
        { speaker: "Lily", text: "Eighty! Does he do any sport?" },
        { speaker: "Ben", text: "Not now. He played football when he was young. But these days he plays chess in the park every morning. He always wins!" },
        { speaker: "Lily", text: "And who's the woman with short hair?" },
        { speaker: "Ben", text: "That's my aunt Rosa." },
        { speaker: "Lily", text: "Did she make that big cake?" },
        { speaker: "Ben", text: "No, my dad did. Aunt Rosa hates cooking! She paints. The picture on the wall is one of hers." },
        { speaker: "Lily", text: "Wow, it's beautiful. And the girl in the red dress?" },
        { speaker: "Ben", text: "My cousin Kate. She's fifteen." },
        { speaker: "Lily", text: "That's a great dress. Does she like dancing?" },
        { speaker: "Ben", text: "No, she doesn't. She goes swimming before school every day, at six o'clock!" },
        { speaker: "Lily", text: "Six o'clock! And is that man her father?" },
        { speaker: "Ben", text: "Yes, that's my uncle David. He went camping last week, but he didn't enjoy it. He loves taking photos. He has four cameras!" },
        { speaker: "Lily", text: "And this is your sister Amy. She plays the guitar, right?" },
        { speaker: "Ben", text: "Not now. She has dance lessons every Friday, and she practises in the living room. It's very noisy!" },
      ],
    },
    items: [
      { prompt: "Ben's grandfather", answers: ["B"], hint: "He did one thing when he was young. What does he do now?", why: "He \"plays chess in the park every morning\". Football was when he was young." },
      { prompt: "Aunt Rosa", answers: ["F"], hint: "Listen for the picture on the wall.", why: "Ben says, \"She paints.\" She hates cooking." },
      { prompt: "Cousin Kate", answers: ["H"], hint: "She does this before school.", why: "She \"goes swimming before school every day\". She doesn't like dancing." },
      { prompt: "Uncle David", answers: ["G"], hint: "He has four of something.", why: "He \"loves taking photos\" and has four cameras. He didn't enjoy camping." },
      { prompt: "Ben's sister, Amy", answers: ["D"], hint: "She has lessons every Friday.", why: "She has dance lessons every Friday." },
    ],
  },
  speaking: {
    title: "Answer questions about yourself",
    task: "In the A2 Key for Schools speaking test, the examiner first asks you easy questions about yourself. Read each question and answer it out loud. Try to say two sentences each time, not one word.",
    points: ["What's your surname?", "Where do you live?", "Who do you live with?", "Tell me something about a person in your family."],
    phrases: ["My surname is …", "I live in … with …", "There are … people in my family.", "He's / She's … years old.", "I like him / her because …"],
    model: "Examiner: What's your surname?\nStudent: My surname is Lei. My first name is Jason.\nExaminer: Where do you live?\nStudent: I live in Macau, near the library. I really like it there.\nExaminer: Who do you live with?\nStudent: I live with my parents and my little sister. She's eight years old.\nExaminer: Tell me something about a person in your family.\nStudent: My uncle is a cook. He works in a big hotel, and he makes great noodles. I like him because he's funny.",
    modelRecording: {
      speakers: { Examiner: { sex: "female" }, Student: { sex: "male" } },
      script: [
        { speaker: "Examiner", text: "What's your surname?" },
        { speaker: "Student", text: "My surname is Lei. My first name is Jason." },
        { speaker: "Examiner", text: "Where do you live?" },
        { speaker: "Student", text: "I live in Macau, near the library. I really like it there." },
        { speaker: "Examiner", text: "Who do you live with?" },
        { speaker: "Student", text: "I live with my parents and my little sister. She's eight years old." },
        { speaker: "Examiner", text: "Tell me something about a person in your family." },
        { speaker: "Student", text: "My uncle is a cook. He works in a big hotel, and he makes great noodles. I like him because he's funny." },
      ],
    },
    modelNotes: ["Jason adds one more fact to every answer.", "He uses -s with he: works, makes.", "He gives a reason with because."],
    checklist: ["I answered in sentences, not single words.", "I added one more fact each time.", "I used -s with he and she.", "I used because once."],
  },
  writing: {
    title: "Write an email about your family",
    task: "You have a new pen friend, Sofia. She wants to know about your family. Write an email to Sofia. Write 25 words or more. In your email:",
    points: ["say who you live with", "describe one person in your family", "ask Sofia a question about her family"],
    phrases: ["Hi Sofia,", "I live with …", "My … is very …", "He / She likes …", "Do you have …?", "Write soon!"],
    model: "Hi Sofia,\nThank you for your email. I live with my parents and my grandmother. My grandmother is very funny and she makes great cakes! Do you have any brothers or sisters?\nWrite soon!\nIvy",
    modelNotes: ["Ivy answers all three points.", "She uses -s with she: makes.", "Her question has do + you + verb."],
    checklist: ["I wrote about all three points.", "I wrote 25 words or more.", "I used -s with he and she.", "My question ends with a question mark.", "I started with Hi and finished with my name."],
    minWords: 25,
  },
  quiz: {
    type: "multiple_choice",
    instructions: CHOOSE,
    items: [
      { prompt: "My mother's brother is my ______.", options: abc("cousin", "uncle", "son"), answers: ["B"], hint: "He is a man in your parents' generation.", why: "Your mother's or father's brother is your uncle." },
      { prompt: "Leo is fourteen, so he is a ______.", options: abc("teenager", "neighbour", "guest"), answers: ["A"], hint: "Fourteen ends in -teen.", why: "A teenager is 13 to 19 years old." },
      { prompt: "My ______ is Wong and my first name is Anna.", options: abc("daughter", "address", "surname"), answers: ["C"], hint: "It is part of your name.", why: "Your surname is your family name." },
      { prompt: "My sister ______ chess every evening.", options: abc("play", "is play", "plays"), answers: ["C"], hint: "\"My sister\" means she.", why: "She plays: add -s." },
      { prompt: "Where ______ your cousins live?", options: abc("do", "does", "are"), answers: ["A"], hint: "\"Your cousins\" means they.", why: "They takes do in a question." },
      { prompt: "My dad is very ______. He doesn't talk much.", options: abc("married", "quiet", "clever"), answers: ["B"], hint: "Read the second sentence.", why: "A quiet person doesn't talk much." },
      { prompt: "My grandmother ______ like coffee.", options: abc("don't", "isn't", "doesn't"), answers: ["C"], hint: "\"My grandmother\" means she.", why: "She takes doesn't before a verb." },
      { prompt: "\"______ is that boy?\" \"He's my cousin.\"", options: abc("Who", "Where", "What"), answers: ["A"], hint: "The answer is a person.", why: "Who asks about a person." },
    ],
  },
};

const MY_DAY: PreUnit = {
  slug: "my-day",
  stage: 1,
  number: 2,
  name: "My day, hour by hour",
  topic: "Daily life",
  summary: "Talk about what you usually do and what you are doing now.",
  goals: ["use 14 words about daily life and time", "say and spell the sound in \"day\"", "choose between the present simple and present continuous", "understand short messages and signs", "talk about your day, and write a message to a friend"],
  aboutYou: ["What time do you get up on school days?", "What is your favourite part of the day?"],
  words: [
    { word: "wake up", meaning: "to stop sleeping", example: "I wake up at seven, but I stay in bed." },
    { word: "get dressed", meaning: "to put your clothes on", example: "He gets dressed in two minutes." },
    { word: "shower", meaning: "water that falls on you when you wash your body", example: "I have a shower before breakfast." },
    { word: "breakfast", meaning: "the first meal of the day", example: "We have breakfast together on Sundays." },
    { word: "homework", meaning: "school work that you do at home", example: "I do my homework before dinner." },
    { word: "diary", meaning: "a book where you write what you do or plan to do", example: "She writes in her diary every night." },
    { word: "weekday", meaning: "any day from Monday to Friday", example: "The library opens at nine on weekdays." },
    { word: "midnight", meaning: "twelve o'clock at night", example: "My brother goes to bed at midnight." },
    { word: "early", meaning: "before the usual time", example: "I get up early to walk the dog." },
    { word: "late", meaning: "after the usual or right time", example: "Hurry up! We're late for school." },
    { word: "always", meaning: "every time (100%)", example: "I always eat breakfast." },
    { word: "usually", meaning: "most of the time", example: "I usually walk to school." },
    { word: "sometimes", meaning: "on some days, but not on others", example: "I sometimes cook dinner." },
    { word: "never", meaning: "not at any time (0%)", example: "He never gets up before nine on Sundays." },
  ],
  realLife: {
    title: "Two ways to tell the time",
    text: "Ferry and flight times often use the 24-hour clock. When you speak, use 12 hours. 07:15 is \"quarter past seven\", 18:30 is \"half past six in the evening\", and 20:45 is \"quarter to nine at night\".",
  },
  sounds: {
    ipa: "eɪ",
    keyWord: "d[ay]",
    how: "This sound moves. Start with the sound in \"bed\", then close your mouth a little, as if you are starting to smile.",
    spellings: [
      { letters: "a + e", words: ["w[a]k[e]", "l[a]t[e]", "m[a]k[e]"] },
      { letters: "ay", words: ["d[ay]", "pl[ay]", "alw[ay]s"] },
      { letters: "ai", words: ["r[ai]n", "tr[ai]n"] },
      { letters: "ea, eigh, ey", words: ["br[ea]k", "[eigh]t", "th[ey]"] },
    ],
    watchOut: "The letters ea have the sound /eɪ/ in \"break\", but not in \"breakfast\". There they sound like the e in \"bed\". \"Said\" also has the sound in \"bed\".",
    extra: {
      title: "The strong part of a word",
      rule: "In a word with two or more parts, one part is stronger: it is louder and longer. When two short words join to make one noun, the first part is usually strong.",
      groups: [
        { name: "Strong first part", words: ["[break]fast", "[home]work", "[week]day", "[mid]night"] },
        { name: "Strong second part", words: ["to[day]", "to[night]", "a[gain]"] },
      ],
    },
    practice: {
      type: "multiple_choice",
      instructions: "Listen where there is a recording. Choose the best answer, then check it.",
      items: [
        { prompt: "Which word do you hear?", options: abc("let", "late", "light"), answers: ["B"], hint: "It has the same sound as \"day\".", why: "The word is \"late\", with the sound /eɪ/.", hear: "late" },
        { prompt: "Which word do you hear?", options: abc("wait", "wet", "white"), answers: ["A"], hint: "The sound moves: it is not short.", why: "The word is \"wait\". The letters ai make /eɪ/.", hear: "wait" },
        { prompt: "Which word has the sound /eɪ/?", options: abc("bread", "break", "breakfast"), answers: ["B"], hint: "All three have ea, but only one sounds like \"day\".", why: "\"Break\" has /eɪ/. \"Bread\" and \"breakfast\" have the sound in \"bed\"." },
        { prompt: "Which letters make the sound /eɪ/ in \"eight\"?", options: abc("eigh", "gh", "t"), answers: ["A"], hint: "Four letters work together.", why: "In \"eight\", eigh makes one sound: /eɪ/." },
        { prompt: "Which word does NOT have the sound /eɪ/?", options: abc("they", "rain", "said"), answers: ["C"], hint: "One of these words sounds like \"bed\".", why: "\"Said\" has the same sound as \"bed\"." },
        { prompt: "Which part of \"homework\" is strong?", options: abc("home", "work", "both parts"), answers: ["A"], hint: "Two short words make one noun.", why: "We say HOMEwork, with a strong first part.", hear: "homework" },
        { prompt: "Which word has a strong second part?", options: abc("breakfast", "weekday", "today"), answers: ["C"], hint: "Say each word and clap on the loud part.", why: "We say toDAY, but BREAKfast and WEEKday." },
      ],
    },
  },
  grammar: {
    title: "Present simple or present continuous?",
    points: [
      { name: "Present simple: what you usually do", rule: "Use it for habits. Always, usually, sometimes and never go before the main verb, but after am, is or are.", examples: ["I usually get up at seven.", "She never eats breakfast.", "He is always late."],
        timelines: [{ sentence: "I get up at seven every day.", dots: [{ at: 8, label: "7:00" }, { at: 24, label: "7:00" }, { at: 40, label: "7:00" }, { at: 60, label: "7:00" }, { at: 76, label: "7:00" }, { at: 92, label: "7:00" }], note: "Each dot is one morning. It happens again and again." }] },
      { name: "Present continuous: what is happening now", rule: "Use am, is or are + verb + -ing.", examples: ["I'm doing my homework now.", "They're waiting at the bus stop.", "Are you listening to me?"],
        timelines: [{ sentence: "I'm doing my homework now.", bar: { from: 36, to: 64, label: "doing my homework" }, note: "It started before now, and it is not finished yet." }] },
      { name: "Look for time words", rule: "Every day, usually and on Mondays go with the simple. Now, at the moment and today often go with the continuous.", examples: ["Dad usually drives to work, but today he's walking."],
        timelines: [{ sentence: "Dad usually drives to work, but today he's walking.", dots: [{ at: 8, label: "drives" }, { at: 28, label: "drives" }, { at: 50, label: "is walking", other: true }, { at: 72, label: "drives" }, { at: 92, label: "drives" }], note: "The dark dots are usual days. The orange dot is today: it is different, and it is happening now." }] },
      { name: "Verbs that stay simple", rule: "Like, want, know and need are not usually used with -ing.", examples: ["I want a drink now."] },
    ],
    mistakes: [
      { wrong: "I am get up at seven every day.", right: "I get up at seven every day.", why: "For a habit, use the verb on its own, without am." },
      { wrong: "Be quiet! The baby sleeps.", right: "Be quiet! The baby is sleeping.", why: "It is happening now, so use is + -ing." },
    ],
    practice: {
      type: "multiple_choice",
      instructions: CHOOSE,
      items: [
        { prompt: "Mia ______ a shower every morning.", options: abc("has", "is having", "have"), answers: ["A"], hint: "\"Every morning\" shows a habit.", why: "A habit takes the present simple: Mia has." },
        { prompt: "Please call later. We ______ dinner now.", options: abc("have", "has", "are having"), answers: ["C"], hint: "Look at the last word.", why: "Now shows that it is happening at this moment: are having." },
        { prompt: "I ______ late for school. I leave home at 7.30.", options: abc("am never", "never am", "never"), answers: ["A"], hint: "Where does never go with am?", why: "Never goes after am, is and are." },
        { prompt: "Look! Dad ______ in the kitchen!", options: abc("dances", "is dancing", "dance"), answers: ["B"], hint: "\"Look!\" means you can see it now.", why: "It is happening now: is dancing." },
        { prompt: "What time ______ on Sundays?", options: abc("are you getting up", "you get up", "do you get up"), answers: ["C"], hint: "\"On Sundays\" means every Sunday.", why: "A question about a habit uses do + you + verb." },
        { prompt: "Sam usually takes the bus, but today he ______.", options: abc("walks", "is walking", "walk"), answers: ["B"], hint: "Today is different from usual.", why: "The present continuous shows what is different today." },
      ],
    },
  },
  reading: {
    title: "Short messages and signs",
    type: "multiple_choice",
    instructions: "Read each message or sign. Choose the sentence with the right meaning.",
    items: [
      { scene: "fridge", extract: "Leo,\nI'm at work until 7. Your dinner is in the fridge. Please start your homework before I get home!\nMum", prompt: "What does Mum want Leo to do?", options: abc("make dinner for her", "begin his school work before she arrives", "call her at work"), answers: ["B"], hint: "Look for the word \"please\".", why: "\"Start your homework before I get home\" means begin it before she arrives. His dinner is ready." },
      { scene: "pool", extract: "SWIMMING POOL\nMonday to Friday: 7 a.m. – 9 p.m.\nSaturday and Sunday: 9 a.m. – 6 p.m.", prompt: "What does this sign say?", options: abc("The pool closes earlier at the weekend.", "The pool opens at the same time every day.", "The pool is only open on weekdays."), answers: ["A"], hint: "Compare 9 p.m. with 6 p.m.", why: "It closes at 6 p.m. at the weekend and at 9 p.m. on weekdays." },
      { scene: "bus-stop", extract: "Hi Zoe,\nI'm still waiting for the bus. It's very late today. Start breakfast without me!\nKim", prompt: "What is Kim telling Zoe?", options: abc("She is eating breakfast at the bus stop.", "She wants Zoe to come to the bus stop.", "Zoe should not wait for her to eat."), answers: ["C"], hint: "What does \"without me\" mean?", why: "\"Start breakfast without me\" means do not wait for me." },
      { scene: "easel", extract: "ART CLUB\nMiss Wong is ill, so there is no club after school today. Come at lunchtime tomorrow!", prompt: "What should students in the art club do?", options: abc("go to the art room after school today", "go to the club at a different time", "find Miss Wong at lunchtime today"), answers: ["B"], hint: "Is the club today or tomorrow?", why: "The club is at lunchtime tomorrow, not after school today." },
      { scene: "basketball", extract: "Hi Dad,\nBasketball usually finishes at 5, but we're playing another school today. Can you come at 6.30?\nSam", prompt: "Why is Sam writing to his dad?", options: abc("to say that there is no basketball today", "to ask him to watch the game at 5", "to ask him to come later than usual"), answers: ["C"], hint: "Compare 5 with 6.30.", why: "Basketball usually finishes at 5, but today Sam wants his dad to come at 6.30." },
      { scene: "diary-app", extract: "MY DAY: the diary app\nWrite three lines every night. Too tired? You can add them the next morning.", prompt: "What can you do with this app?", options: abc("write about yesterday", "write only three days a week", "read your friends' diaries"), answers: ["A"], hint: "What can you do \"the next morning\"?", why: "If you add your lines the next morning, you are writing about yesterday." },
    ],
  },
  listening: {
    title: "Five short conversations",
    type: "l_multiple_choice",
    instructions: "Play each recording, then choose the right picture. You can listen as many times as you like.",
    items: [
      {
        prompt: "What time does Leo get up on weekdays?",
        options: pics(["clock-6-45", "a clock showing quarter to seven"], ["clock-7-15", "a clock showing quarter past seven"], ["clock-7-45", "a clock showing quarter to eight"]),
        answers: ["B"], hint: "Two of the times are for the girl and for the weekend.", why: "Leo says, \"On weekdays I get up at quarter past seven.\"",
        recording: { speakers: { Girl: GIRL, Leo: BOY }, script: [
          { speaker: "Girl", text: "I get up at quarter to seven on weekdays. Do you, Leo?" },
          { speaker: "Leo", text: "No, that's too early for me! On weekdays I get up at quarter past seven." },
          { speaker: "Girl", text: "And at the weekend?" },
          { speaker: "Leo", text: "At quarter to eight. I play football on Saturdays and Sundays." },
        ] },
      },
      {
        prompt: "What does Mia usually have for breakfast?",
        options: pics(["egg", "a fried egg"], ["banana", "a banana"], ["cereal", "a bowl of cereal"]),
        answers: ["C"], hint: "She eats the fruit later, at school.", why: "Mia usually has cereal. Her brother has the egg, and she eats the banana at school.",
        recording: { speakers: { Man: BOY, Mia: GIRL }, script: [
          { speaker: "Man", text: "What do you have for breakfast, Mia? An egg?" },
          { speaker: "Mia", text: "No, my brother has an egg every day, but I don't like them. I usually have a bowl of cereal." },
          { speaker: "Man", text: "Do you eat any fruit?" },
          { speaker: "Mia", text: "Yes, but not at breakfast. I take a banana to school and eat it there." },
        ] },
      },
      {
        prompt: "How is Sam going to school today?",
        options: pics(["walk", "a person walking with an umbrella"], ["bike", "a bicycle"], ["bus", "a bus"]),
        answers: ["A"], hint: "Listen to what is different today.", why: "Sam is walking with a big umbrella. He usually rides his bike, and the bus is too full.",
        recording: { speakers: { Mum: GIRL, Sam: BOY }, script: [
          { speaker: "Mum", text: "Sam, it's raining. You can't ride your bike today." },
          { speaker: "Sam", text: "I know, Mum." },
          { speaker: "Mum", text: "Are you taking the bus, then?" },
          { speaker: "Sam", text: "No, it's always full when it rains. I'm walking today. Can I take your big umbrella?" },
        ] },
      },
      {
        prompt: "What is Anna doing now?",
        options: pics(["ball", "a basketball"], ["guitar", "a guitar"], ["book", "a book"]),
        answers: ["B"], hint: "One of these is what she usually does on Saturdays.", why: "Her dad says, \"She's practising the guitar.\" She usually plays basketball, and the book belongs to the library.",
        recording: { speakers: { Girl: GIRL, Dad: BOY }, script: [
          { speaker: "Girl", text: "Hello, Mr Costa. Is Anna playing basketball? She usually plays on Saturdays." },
          { speaker: "Dad", text: "Not today. She's at home. She's practising the guitar in her room, because she has a concert tomorrow." },
          { speaker: "Girl", text: "Oh, OK. Can you give her this book, please? It's from the library." },
          { speaker: "Dad", text: "Of course." },
        ] },
      },
      {
        prompt: "Which day is the swimming club this week?",
        options: pics(["day-Tue", "Tuesday on a calendar"], ["day-Thu", "Thursday on a calendar"], ["day-Sat", "Saturday on a calendar"]),
        answers: ["C"], hint: "The question says \"this week\", not \"usually\".", why: "The club is usually on Tuesday, but this week it is on Saturday. Thursday is the tennis club.",
        recording: { speakers: { Boy: BOY, Girl: GIRL }, script: [
          { speaker: "Boy", text: "Is the swimming club on Tuesday this week?" },
          { speaker: "Girl", text: "It's usually on Tuesday, but the teacher is away until Friday. So this week we're meeting on Saturday." },
          { speaker: "Boy", text: "Not on Thursday?" },
          { speaker: "Girl", text: "No, that's the tennis club." },
        ] },
      },
    ],
  },
  speaking: {
    title: "Talk about your day",
    task: "In the A2 Key for Schools speaking test, the examiner asks about your everyday life. Read each question and answer it out loud. Try to say two sentences each time.",
    points: ["What time do you get up on school days?", "What do you usually have for breakfast?", "How do you go to school?", "Tell me something about your weekends."],
    phrases: ["I usually … at …", "I always … before school.", "I sometimes …, but I never …", "At the weekend I …", "I like … because …"],
    model: "Examiner: What time do you get up on school days?\nStudent: I usually get up at seven. I'm always tired!\nExaminer: What do you usually have for breakfast?\nStudent: I have an egg and some bread. I never drink coffee.\nExaminer: How do you go to school?\nStudent: I usually take the bus with my friend. Sometimes we walk.\nExaminer: Tell me something about your weekends.\nStudent: I get up late on Saturdays. In the afternoon I play table tennis with my sister. I like weekends because I don't have any classes.",
    modelRecording: {
      speakers: { Examiner: { sex: "male" }, Student: { sex: "female" } },
      script: [
        { speaker: "Examiner", text: "What time do you get up on school days?" },
        { speaker: "Student", text: "I usually get up at seven. I'm always tired!" },
        { speaker: "Examiner", text: "What do you usually have for breakfast?" },
        { speaker: "Student", text: "I have an egg and some bread. I never drink coffee." },
        { speaker: "Examiner", text: "How do you go to school?" },
        { speaker: "Student", text: "I usually take the bus with my friend. Sometimes we walk." },
        { speaker: "Examiner", text: "Tell me something about your weekends." },
        { speaker: "Student", text: "I get up late on Saturdays. In the afternoon I play table tennis with my sister. I like weekends because I don't have any classes." },
      ],
    },
    modelNotes: ["The student uses always, usually, sometimes and never.", "She uses the present simple for habits.", "She adds one more fact to every answer."],
    checklist: ["I answered in sentences, not single words.", "I used usually, sometimes or never.", "I said the times clearly.", "I gave a reason with because."],
  },
  writing: {
    title: "Write a message to a friend",
    task: "Your friend Alex wants to visit you on Saturday. Write a message to Alex. Write 25 words or more. In your message:",
    points: ["say what time you get up on Saturdays", "say what you usually do in the afternoon", "say what time Alex can come"],
    phrases: ["Hi Alex,", "On Saturdays I usually …", "In the afternoon I …", "Can you come at …?", "See you soon!"],
    model: "Hi Alex,\nI'm happy that you're coming on Saturday! I usually get up at nine. In the afternoon I play basketball in the park with my cousin. Can you come at two o'clock and play with us?\nSee you soon!\nJason",
    modelNotes: ["Jason answers all three points.", "He uses the present simple for habits: get up, play.", "He starts with Hi and ends with his name."],
    checklist: ["I wrote about all three points.", "I wrote 25 words or more.", "I used the present simple for things I usually do.", "I started with Hi and finished with my name.", "I checked my capital letters and full stops."],
    minWords: 25,
  },
  quiz: {
    type: "multiple_choice",
    instructions: CHOOSE,
    items: [
      { prompt: "I ______ at half past six, but I don't get up until seven.", options: abc("wake up", "get dressed", "have breakfast"), answers: ["A"], hint: "This happens before you get up.", why: "You wake up when you stop sleeping. Then you get up." },
      { prompt: "Wednesday is a ______.", options: abc("weekend", "midnight", "weekday"), answers: ["C"], hint: "Do you go to school on Wednesday?", why: "Monday to Friday are weekdays." },
      { prompt: "He ______ eats meat. He doesn't like it at all.", options: abc("always", "never", "usually"), answers: ["B"], hint: "Read the second sentence.", why: "Never means not at any time." },
      { prompt: "Shh! Grandpa ______ on the sofa.", options: abc("sleeps", "sleep", "is sleeping"), answers: ["C"], hint: "It is happening now.", why: "Use is + -ing for now." },
      { prompt: "My parents ______ to work by bus every day.", options: abc("go", "are going", "goes"), answers: ["A"], hint: "\"Every day\" shows a habit.", why: "They go: present simple for a habit." },
      { prompt: "Which sentence is right?", options: abc("I go usually to bed at ten.", "I usually go to bed at ten.", "Usually I going to bed at ten."), answers: ["B"], hint: "Where does usually go?", why: "Usually goes before the main verb." },
      { prompt: "It's 8.45. It's ______.", options: abc("quarter past eight", "half past eight", "quarter to nine"), answers: ["C"], hint: "In 15 minutes it is nine o'clock.", why: "Fifteen minutes before nine is quarter to nine." },
      { prompt: "Class starts at eight. It's 8.10 now, so I'm ______.", options: abc("early", "late", "tired"), answers: ["B"], hint: "Is 8.10 before or after 8.00?", why: "You are late when you arrive after the right time." },
    ],
  },
};

export const PRE_UNITS: PreUnit[] = [FAMILY, MY_DAY, RULES, ROOM, FOOD, HOBBIES, WAY, OUTFIT, SHOP, ACTIVE, HEALTH, WEATHER, TRIP, TRANSPORT, SCREENS, TOUCH, FEELINGS, INVITED, WORK, GREEN, FRIENDS, THEN, LEARN, LANGUAGES, STRANGE, CHOICES, MARKET, WEAR, MATCH, MADE, FIXED, SHOPPING, TRAVEL, CITY, WILD, STORM, STEPS, NEWS, TOGETHER, FUTURE, PARAGRAPH, THINK, CHART, TWO_CHARTS, PASSAGES, NOT_SAID, TALK, MINUTE];

export const getPreUnit = (slug: string) => PRE_UNITS.find((u) => u.slug === slug);

/** Every checked set in a unit, by step. Progress is kept in progress.levels under preKey. */
export const PRE_SETS = ["sounds", "grammar", "reading", "listening", "quiz"] as const;
export type PreSetId = (typeof PRE_SETS)[number];

export const preSet = (unit: PreUnit, id: PreSetId): PreSet => (id === "grammar" || id === "sounds" ? unit[id].practice : unit[id]);
export const preKey = (slug: string, set: PreSetId) => `pre-${slug}-${set}`;

/** Recordings -------------------------------------------------------------- */

export type PreSegment = { id: string } & PreRecording;

/** The words in the Sounds step: the spellings first, then the second point. */
export const soundWords = (unit: PreUnit) => [...unit.sounds.spellings, ...unit.sounds.extra.groups, ...(unit.sounds.more?.groups ?? [])].flatMap((g) => g.words);

/** What a question plays: a single word or its own recording. */
export function itemSegment(slug: string, set: PreSetId, item: PreItem, i: number): PreSegment | undefined {
  if (item.hear) return wordSegment(item.hear);
  return item.recording && { id: setSegmentId(slug, set, i), ...item.recording };
}

/** The recording for a whole set, or for one question in it. */
export const setSegmentId = (slug: string, set: PreSetId, item?: number) => `pre-${slug}-${set}${item === undefined ? "" : `-${item + 1}`}`;
export const modelSegmentId = (slug: string) => `pre-${slug}-model`;

export function preAudioSegments(): PreSegment[] {
  const units = PRE_UNITS.flatMap((u) => [
    ...PRE_SETS.flatMap((id) => {
      const set = preSet(u, id);
      return [
        ...(set.recording ? [{ id: setSegmentId(u.slug, id), ...set.recording }] : []),
        ...set.items.flatMap((it, i) => itemSegment(u.slug, id, it, i) ?? []),
      ];
    }),
    ...(u.speaking.modelRecording ? [{ id: modelSegmentId(u.slug), ...u.speaking.modelRecording }] : []),
  ]);
  const words = [...PRE_UNITS.flatMap((u) => [...u.words.map((w) => w.word), ...soundWords(u)]), ...SOUNDS.flatMap((s) => s.words)];
  // The same word can be in several places but has one recording.
  return [...new Map([...units, ...checkSegments(), ...words.map(wordSegment)].map((s) => [s.id, s])).values()];
}
