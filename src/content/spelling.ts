import { wordSegment, type WordSegment } from "./sounds";
import type { DrillItem } from "./types";

/**
 * Listening spelling: everyday words that students hear and type. Original clues and tips.
 * Each word is one recording, made and checked by scripts/word_audio.py and shared with Pre-IELTS.
 */
export type SpellingWord = {
  word: string;
  /** What it means, so that the sound alone is never the only clue. */
  clue: string;
  /** How to remember the spelling. Shown once the word is right, or after two tries. */
  tip: string;
  /** Help that does not give the word away. */
  hint: string;
  /** Another accepted spelling, such as the American one. */
  also?: string;
};

export type SpellingSet = { slug: string; name: string; blurb: string; words: SpellingWord[] };

const s = (word: string, clue: string, hint: string, tip: string, also?: string): SpellingWord => ({ word, clue, hint, tip, also });

export const SPELLING_SETS: SpellingSet[] = [
  {
    slug: "dates-and-numbers",
    name: "Dates and numbers",
    blurb: "Days, months and numbers, as on a booking form.",
    words: [
      s("Wednesday", "A day of the week", "There is a silent d in the middle.", "Say it in three parts as you write: Wed-nes-day."),
      s("Tuesday", "A day of the week", "The vowel sound is written with two letters, u and e.", "Tues-day: u comes before e."),
      s("Thursday", "A day of the week", "The first vowel is written ur.", "Thurs-day: it starts like \"thirsty\" in sound, but with ur."),
      s("Saturday", "A day of the week", "The middle vowel is u.", "Sat-ur-day, not \"Saterday\"."),
      s("January", "A month", "It has two letter a's and ends in -uary.", "Janu-ary: the ending is the same as in \"February\"."),
      s("February", "A month", "There is an r after the b, and many speakers do not say it.", "Feb-ru-ary: write the r after the b."),
      s("September", "A month", "Three of its vowels are the same letter.", "Sep-tem-ber: the only vowel is e."),
      s("forty", "A number, in letters", "It loses a letter from \"four\".", "Four, fourteen, but forty: no u."),
      s("ninety", "A number, in letters", "It keeps the whole of \"nine\".", "Nine + ty. Keep the e, but \"ninth\" has no e."),
      s("century", "One hundred years", "It starts with c, and the middle vowel is u.", "Cent-ury: \"cent\" means a hundred, as in \"per cent\"."),
    ],
  },
  {
    slug: "home-and-travel",
    name: "Home and travel",
    blurb: "Words for renting a room, booking a trip and getting around.",
    words: [
      s("accommodation", "A place to live or stay", "Two letters are doubled.", "Two c's and two m's: there is room for both pairs."),
      s("apartment", "A flat", "It has one p, and \"part\" is inside it.", "A-part-ment: one p."),
      s("furniture", "Chairs, tables and beds", "The first two vowels are u and i, and it ends in -ture.", "Furni-ture ends like \"picture\". It has no plural."),
      s("neighbour", "Someone who lives near you", "It starts with neigh-, with a silent gh.", "Neigh-bour. The American spelling, \"neighbor\", is accepted too.", "neighbor"),
      s("luggage", "Bags and suitcases", "One letter is doubled.", "Lug-gage: two g's together, then -age. It has no plural."),
      s("kitchen", "The room where you cook", "There is a t before ch.", "Kit-chen: t, then ch."),
      s("reception", "The front desk of a hotel or office", "There is a p before the last part, and c comes after the first e.", "Re-cep-tion: the same family as \"receive\" and \"receipt\"."),
      s("passenger", "Someone travelling on a bus, train or plane", "One letter is doubled, and the middle vowel is e.", "Pass-en-ger: \"pass\" plus -enger, not -anger."),
      s("departure", "The time when a plane or train leaves", "It ends in -ture.", "Depart + ure."),
      s("vehicle", "A car, bus or lorry", "There is a silent h in the middle.", "Ve-hi-cle: write the h, and end with -cle."),
    ],
  },
  {
    slug: "study",
    name: "Study",
    blurb: "Words from campus tours, course talks and student services.",
    words: [
      s("library", "A place to borrow books", "There are two r's, one on each side of the a.", "Lib-rary: many people say \"libry\", but write both r's."),
      s("laboratory", "A room for science experiments", "It starts with \"labor\" and ends in -atory.", "Labor-atory: most people do not say every vowel, so learn it in two parts."),
      s("assignment", "A piece of work for a course", "There is a silent g, and one letter is doubled.", "As-sign-ment: \"sign\" is inside it."),
      s("certificate", "A paper that shows you passed a course", "It starts with c, and every middle vowel is i.", "Certif-icate: c at the start, c again before -ate."),
      s("dictionary", "A book of words and meanings", "It ends in -ary.", "Diction-ary: -ary, not -ery."),
      s("professor", "A senior university teacher", "One f, and one doubled letter.", "One f, two s's: pro-fes-sor. It ends in -or."),
      s("knowledge", "What you know", "It starts with a silent letter.", "Know + ledge: the d is there too."),
      s("research", "Detailed study to find new facts", "The second part is a common verb that means to look for.", "Re + search. It has no plural."),
      s("timetable", "A list of class or train times", "It is one word, made of two.", "Time + table, with no space and no hyphen."),
      s("attendance", "Being present at class", "One letter is doubled, and the ending has an a.", "Attend + ance, not -ence."),
    ],
  },
  {
    slug: "work-and-services",
    name: "Work, money and services",
    blurb: "Words from job enquiries, shops and phone calls.",
    words: [
      s("business", "A company, or buying and selling", "It starts with \"bus\", then i.", "Busi-ness: think of \"busy\" with the y changed to i."),
      s("receipt", "Paper that shows you have paid", "There is a silent p, and e comes before i.", "After c, write ei. Then a silent p: recei-pt."),
      s("appointment", "An arranged time to see a doctor or manager", "One letter is doubled.", "Ap-point-ment: two p's, and \"point\" is inside it."),
      s("insurance", "Money you pay in case of accident or theft", "\"Sure\" is almost inside it, and the ending has an a.", "Insure, drop the e, add -ance."),
      s("customer", "Someone who buys something", "The first vowel is u and the second is o.", "Cus-tom-er: \"custom\" plus -er."),
      s("colleague", "Someone you work with", "One letter is doubled, and there are silent letters at the end.", "Col-league: \"league\" is inside it."),
      s("questionnaire", "A form with questions for a survey", "One letter is doubled, and it ends in -aire.", "Question + naire: that gives two n's."),
      s("restaurant", "A place to eat", "There is an au in the middle.", "Rest-au-rant: many people do not say the middle part."),
      s("salary", "Money paid for a job each month", "One l, and it ends in -ary.", "Sal-ary: one l."),
      s("manager", "The person in charge of a shop or team", "The first two vowels are both a.", "Manage + r."),
    ],
  },
  {
    slug: "the-world",
    name: "Places, health and nature",
    blurb: "Words from talks about cities, health and the environment.",
    words: [
      s("environment", "The natural world around us", "There is an n before the m.", "Environ-ment: write the n, even if you cannot hear it."),
      s("government", "The people who run a country", "There is an n before the m.", "Govern + ment: the n is easy to miss."),
      s("temperature", "How hot or cold it is", "There is a \"temper\" at the start.", "Temper-ature: most people do not say the second e, but write it."),
      s("vegetable", "A carrot or a potato, for example", "The letter e comes twice before the t and a.", "Vege-table: \"table\" is at the end."),
      s("medicine", "What you take when you are ill", "The sound in the middle is a c, not an s.", "Medi-cine: the same family as \"medical\"."),
      s("exercise", "Activity that keeps you fit", "There is a c after the r, and no c after the x.", "Ex-er-cise: x, then e."),
      s("island", "Land with water all around it", "There is a silent letter near the start.", "Is-land: a silent s."),
      s("museum", "A place to see old or interesting objects", "It has -eum at the end.", "Mus-eum: e comes before u."),
      s("species", "A type of animal or plant", "There is an ie in the middle, and it ends in s.", "Spec-ies: the same spelling for one or many."),
      s("theatre", "A place to watch plays", "It starts with \"the\".", "Thea-tre. The American spelling, \"theater\", is accepted too.", "theater"),
    ],
  },
  {
    slug: "often-misspelt",
    name: "Words people often misspell",
    blurb: "Double letters and hidden vowels that cost marks in every part of the test.",
    words: [
      s("necessary", "Needed", "One c, and one doubled letter.", "One collar, two sleeves: one c, two s's."),
      s("separate", "Not together (adjective)", "The second vowel is a.", "Sep-a-rate: there is \"a rat\" in it."),
      s("recommend", "To say that something is good", "One c, and one doubled letter.", "Re + commend: one c, two m's."),
      s("beginning", "The start", "One letter is doubled near the end.", "Begin + n + ing: double the n."),
      s("committee", "A group chosen to make decisions", "Three letters are doubled.", "Two m's, two t's, two e's."),
      s("equipment", "Tools and machines for a job", "There is no t before the m.", "Equip + ment. It has no plural."),
      s("maintenance", "Keeping a building or machine in good condition", "It is not \"maintain\" plus an ending: the middle changes.", "Main-ten-ance: \"maintain\" changes to \"mainten\"."),
      s("definitely", "Certainly", "There is no letter a in it.", "De-finite-ly: \"finite\" is inside it."),
      s("opportunity", "A chance to do something", "One letter is doubled, and there is an r before the t.", "Op-port-unity: two p's, and \"port\" is inside it."),
      s("successful", "Having reached a goal", "Two letters are doubled, and the ending has one l.", "Two c's, two s's, one l at the end."),
    ],
  },
];

export const spellingKey = (slug: string) => `vocab-spelling-${slug}`;

export const spellingSegment = (w: SpellingWord): WordSegment => wordSegment(w.word);

/** One recording per word. */
export const spellingAudioSegments = (): WordSegment[] => SPELLING_SETS.flatMap((x) => x.words.map(spellingSegment));

/** The set as drill items: the clue is the question, and the tip explains the answer. */
export const spellingItems = (set: SpellingSet): DrillItem[] =>
  set.words.map((w) => ({ prompt: w.clue, answers: w.also ? [w.word, w.also] : [w.word], hint: w.hint, why: w.tip }));
