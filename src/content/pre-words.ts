import type { AcademicSet } from "./academic-words";
import { PRE_UNITS, type PreUnit, type PreWord } from "./pre-ielts";
import { wordSegment, type WordSegment } from "./sounds";
import type { SpellingSet } from "./spelling";
import type { DrillItem } from "./types";

/**
 * Pre-IELTS vocabulary practice, kept at the student's own level.
 *
 * - The word bank is the words of the units, so a new unit joins it by itself.
 * - Spelling uses only words that students have met in the units of that level. A2 words are all on
 *   Cambridge's A2 Key list, and B1 words on its B1 Preliminary list but not the A2 one.
 * - The first academic words are for Bridge only. All of them are on the B1 Preliminary list, and none
 *   repeats a unit's word. Six of them come back in the IELTS academic words.
 */

/** Words in one unit that mean nearly the same, so they never stand against each other in a question. */
const TOO_CLOSE: string[][] = [
  ["storm", "thunderstorm"],
  ["worried", "nervous", "afraid"],
  ["film", "programme", "cartoon", "comedy", "adventure"],
  ["present", "surprise"],
  ["village", "countryside"],
  ["fever", "flu"],
  ["bargain", "discount", "reduced"],
  ["chart", "line graph", "bar chart"],
  ["argument", "view", "statement", "issue"],
  ["final", "championship"],
  ["environment", "nature"],
  ["cost", "pay", "spend"],
  ["therefore", "in addition"],
  ["work out", "solve", "find out", "deal with"],
  ["support", "agree"],
  ["reduce", "turn down"],
  ["energy", "fitness"],
  ["brave", "proud"],
  ["career", "profession"],
  ["training", "experience", "qualified"],
  ["power", "fuel"],
  ["tidy", "comfortable"],
  ["article", "headline", "review", "advertisement"],
  ["documentary", "series"],
  ["moment", "pause"],
  ["memory", "event"],
  ["course", "qualification", "certificate"],
  ["section", "passage"],
  ["develop", "produce", "design"],
  ["refund", "exchange"],
  ["reasonable", "reduced"],
  ["translation", "translate"],
  ["pronunciation", "pronounce", "accent"],
  ["communicate", "explain"],
  ["realise", "appear"],
  ["cliff", "valley"],
  ["luggage", "suitcase"],
  ["sick", "hurt"],
];
const close = (a: string, b: string) => TOO_CLOSE.some((s) => s.includes(a) && s.includes(b));

/** "To do something" is a verb: a verb stands against verbs where the unit has enough of them. */
const isVerb = (w: PreWord) => w.meaning.startsWith("to ");

const QUIZ_LENGTH = 8;

/** The text with the word taken out, or undefined when the text does not have that form of it. */
function without(text: string, word: string): string | undefined {
  const at = text.toLowerCase().search(new RegExp(`\\b${word.toLowerCase()}\\b`));
  return at < 0 ? undefined : `${text.slice(0, at)}______${text.slice(at + word.length)}`;
}

/** The meaning as a question: with a capital letter, and never with the word itself. */
export const clueFor = ({ word, meaning }: PreWord) => {
  const text = without(meaning, word) ?? meaning;
  return text[0].toUpperCase() + text.slice(1);
};

/** A short check for one topic: read the meaning, choose the word. Always the same questions, so progress can be saved. */
export function wordQuiz(unit: PreUnit): DrillItem[] {
  const { words } = unit;
  return Array.from({ length: QUIZ_LENGTH }, (_, n) => {
    const at = Math.floor((n * words.length) / QUIZ_LENGTH);
    const word = words[at];
    // The unit's other words, starting just after this one, with the same kind of word first.
    const others = words.map((_, i) => words[(at + 1 + i * 3) % words.length]).filter((w) => w !== word && !close(w.word, word.word));
    const wrong = [...others.filter((w) => isVerb(w) === isVerb(word)), ...others.filter((w) => isVerb(w) !== isVerb(word))].slice(0, 3);
    const right = (n * 3 + unit.number) % 4;
    const labels = wrong.map((w) => w.word);
    labels.splice(right, 0, word.word);
    const gap = without(word.example, word.word);
    return {
      prompt: clueFor(word),
      options: labels.map((label, i) => ({ value: "ABCD"[i], label })),
      answers: ["ABCD"[right]],
      hint: gap ?? `It starts with "${word.word[0]}" and has ${word.word.replace(/[^a-z]/gi, "").length} letters.`,
      why: `"${word.example}"`,
    };
  });
}

export const wordQuizKey = (unit: PreUnit) => `pre-${unit.slug}-words`;

/** The word, a hint that does not give it away, and a way to remember it. The clue is the meaning from the unit. */
type Spell = [word: string, hint: string, tip: string, also?: string];

const CLUES = Object.fromEntries(([1, 2, 3] as const).map((s) => [s, new Map(PRE_UNITS.filter((u) => u.stage === s).flatMap((u) => u.words.map((w) => [w.word, clueFor(w)])))]));

const set = (stage: PreUnit["stage"], slug: string, name: string, blurb: string, words: Spell[]): SpellingSet => ({
  slug,
  name,
  blurb,
  words: words.map(([word, hint, tip, also]) => ({ word, clue: CLUES[stage].get(word) ?? "", hint, tip, also })),
});

export const PRE_SPELLING: Record<string, SpellingSet[]> = {
  a2: [
    set(1, "family-and-home", "Family and home", "People you know and things in your home.", [
      ["daughter", "The middle is -augh-, and you can't hear the gh.", "d + augh + ter. The gh is silent."],
      ["cousin", "The first vowel sound is written with two letters, o and u.", "cou + sin. The ou sounds like the u in \"cup\"."],
      ["neighbour", "It starts with n, e, i. You can't hear the gh.", "neigh + bour. The American spelling, \"neighbor\", is correct too.", "neighbor"],
      ["friendly", "There is an i before the e.", "friend + ly. A friend to the end: fri-end."],
      ["quiet", "It has five letters and starts with qu.", "qui + et. Be careful: \"quite\" is a different word."],
      ["furniture", "It has the letter u two times, and it ends in -ture.", "fur + ni + ture. It ends like \"picture\"."],
      ["cupboard", "It is made of two short words. You can't hear the p.", "cup + board. Write both words, but don't say the p."],
      ["mirror", "One letter is doubled, and it ends in -or.", "mir + ror. There are three r's in all."],
      ["comfortable", "It has four parts when you write it, but only three when you say it.", "com + for + table. You can see a \"table\" at the end."],
      ["downstairs", "It is made of two words, and the second one has ai.", "down + stairs. Write it as one word."],
    ]),
    set(1, "school-and-every-day", "School and every day", "Words for your day and your lessons.", [
      ["breakfast", "The first vowel sound is written ea.", "break + fast. You \"break\" your \"fast\", the time without food."],
      ["diary", "The vowels are i and a, and it ends in y.", "di + a + ry. Don't mix it up with \"dairy\", which means milk and cheese."],
      ["midnight", "The second part has a silent gh.", "mid + night. \"Mid\" means \"in the middle of\"."],
      ["usually", "It ends in two l's and y.", "usual + ly. Write \"usual\" first, then add -ly."],
      ["always", "It has only one l.", "al + ways. One l, not two."],
      ["uniform", "It starts with the letters u, n, i.", "uni + form. \"Uni\" means \"one\": everyone wears one kind of clothes."],
      ["subject", "There is a b before the j.", "sub + ject. You say the b very quietly, but you must write it."],
      ["lesson", "One letter is doubled, and it ends in -on.", "les + son. Two s's."],
      ["dictionary", "It ends in -ary, and the middle is -tion-.", "dic + tion + ary."],
      ["library", "There are two r's. People often say only one.", "li + bra + ry. Write the r after the b."],
    ]),
    set(1, "food-and-shopping", "Food and shopping", "Words for cafés, restaurants and shops.", [
      ["hungry", "It has the letter u, not a.", "hun + gry. \"Angry\" ends the same way, but it starts with a."],
      ["thirsty", "The first vowel sound is written ir.", "thir + sty. It starts like \"thirteen\"."],
      ["vegetable", "There is an e in the middle that you can't hear.", "ve + ge + table. You can see a \"table\" at the end."],
      ["dessert", "One letter is doubled.", "des + sert. Two s's, because you want two of them! \"Desert\" is a dry place."],
      ["delicious", "It ends in -cious.", "de + li + cious. The sound \"sh\" is written ci."],
      ["receipt", "There is a letter p that you can't hear.", "re + ceipt. After c, write ei. The p is silent."],
      ["customer", "The first vowel is u, and it ends in -er.", "cus + tom + er."],
      ["cheap", "The vowel sound is written ea.", "ch + eap. It has ea, like \"eat\"."],
      ["expensive", "It starts with ex and ends in -sive.", "ex + pen + sive. There is a \"pen\" in the middle."],
      ["envelope", "It has the letter e three times.", "en + ve + lope. Don't forget the e at the end."],
    ]),
    set(1, "town-and-travel", "Town and travel", "Places, and words for your trips.", [
      ["bridge", "There is a d before the g.", "br + idge. \"Fridge\" ends in the same way."],
      ["castle", "You can't hear the t.", "cas + tle. The t is silent, as in \"listen\"."],
      ["museum", "The middle vowels are e and u.", "mu + se + um. It starts like \"music\" and ends in -eum."],
      ["hospital", "The last vowel is a.", "hos + pit + al."],
      ["straight", "It has a silent gh, and the vowel sound is written ai.", "str + aight. \"Eight\" sounds the same at the end, but it has ei."],
      ["opposite", "One letter is doubled.", "op + po + site. Two p's and one s."],
      ["passport", "It is made of two words.", "pass + port. Two s's in the middle."],
      ["island", "There is a letter s that you can't hear.", "is + land. It is land, and the s is silent."],
      ["tourist", "The first vowel sound is written ou.", "tour + ist. A tourist goes on a \"tour\"."],
      ["luggage", "One letter is doubled, and it ends in -age.", "lug + gage. Two g's in the middle. It has no plural."],
    ]),
    set(1, "health-sport-and-weather", "Health, sport and weather", "How you feel, games, and the sky.", [
      ["headache", "It is made of two words, and the sound \"k\" is written ch.", "head + ache."],
      ["temperature", "There is an e in the middle that you often can't hear.", "tem + per + a + ture. It ends like \"picture\"."],
      ["medicine", "The middle vowel is i, and the sound \"s\" is written c.", "me + di + cine. People say it fast, but write both i's."],
      ["dentist", "It has the vowels e and i.", "dent + ist. Many jobs end in -ist: \"artist\", \"scientist\"."],
      ["appointment", "One letter is doubled, near the start.", "ap + point + ment. You can see \"point\" in the middle."],
      ["competition", "The second vowel is e, and it ends in -tion.", "com + pe + ti + tion."],
      ["throw", "The vowel sound is written ow.", "th + row. \"Through\" and \"threw\" are different words."],
      ["catch", "There is a t before ch.", "ca + tch. The past is different: \"caught\"."],
      ["cloudy", "The vowel sound is written ou.", "cloud + y."],
      ["umbrella", "One letter is doubled, near the end.", "um + brel + la. Two l's."],
    ]),
    set(1, "feelings-work-and-free-time", "Feelings, work and free time", "How you feel, what you do, and what people do for work.", [
      ["message", "One letter is doubled, and it ends in -age.", "mes + sage. Two s's in the middle."],
      ["language", "After the g there is a u, then an a.", "lan + gu + age. Write u before a."],
      ["mistake", "It has one s.", "mis + take. Only one s: don't make a mistake!"],
      ["laugh", "The sound \"f\" is written gh.", "l + augh."],
      ["surprised", "There is an r before the p. Many people forget it.", "sur + prised. There are two r's."],
      ["worried", "One letter is doubled, and y has changed to i.", "wor + ried. \"Worry\" changes its y to i."],
      ["festival", "The vowels are e, i, a.", "fes + ti + val."],
      ["engineer", "It ends in -eer.", "en + gi + neer. Two e's together at the end."],
      ["photographer", "The sound \"f\" is written ph, two times.", "photo + graph + er."],
      ["environment", "There is an n before the m. It is hard to hear.", "en + viron + ment. Write the n before -ment."],
    ]),
  ],
  b1: [
    set(2, "people-and-feelings", "People and feelings", "Words to describe people and how they feel.", [
      ["generous", "It starts with g, and it ends in -ous.", "gen + er + ous."],
      ["honest", "The first letter is silent.", "h + on + est. The h is silent, as in \"hour\"."],
      ["reliable", "It comes from a verb that ends in y, and the y has changed.", "rely becomes reli-, then -able."],
      ["confident", "The last vowel is e.", "con + fi + dent. It ends in -ent, not -ant."],
      ["cheerful", "It ends with one l.", "cheer + ful. The word \"full\" loses one l."],
      ["lonely", "There is an e before -ly.", "lone + ly. Keep the e."],
      ["embarrassed", "Two letters are doubled.", "em + bar + rassed. Two r's and two s's."],
      ["disappointed", "It has one s and two p's.", "dis + appointed. \"Dis\" has one s, then \"appoint\" has two p's."],
      ["jealous", "The first vowel sound is written ea.", "jeal + ous. The ea sounds like the e in \"bed\"."],
      ["apologise", "It has one p and one l.", "a + po + lo + gise. The spelling with z, \"apologize\", is correct too.", "apologize"],
    ]),
    set(2, "learning-and-language", "Learning and language", "Words for courses, exams and languages.", [
      ["qualification", "It starts with qua-, and it has an i before the f.", "quali + fi + ca + tion. The verb is \"qualify\"."],
      ["certificate", "The sound \"s\" at the start is written c.", "cer + ti + fi + cate. It ends like \"late\", but you say it \"-kit\"."],
      ["knowledge", "It starts with a silent k, and there is a d near the end.", "know + ledge. First \"know\", then \"ledge\"."],
      ["concentrate", "The sound \"s\" in the middle is written c.", "con + cen + trate. You can see most of \"centre\" in it."],
      ["encourage", "It has \"courage\" inside it.", "en + courage. To give someone courage."],
      ["absent", "It has one b and one s.", "ab + sent. The opposite is \"present\", and it also ends in -sent."],
      ["pronounce", "The second vowel sound is written ou.", "pro + nounce. This is the verb, with ou."],
      ["pronunciation", "The second part is -nun-, not like the verb.", "pro + nun + ci + a + tion. The verb has ou, but this noun has only u."],
      ["communicate", "One letter is doubled, near the start.", "com + mu + ni + cate. Two m's and one n."],
      ["translation", "It ends in -lation.", "trans + la + tion. The verb is \"translate\"."],
    ]),
    set(2, "home-health-and-stories", "Home, health and stories", "Words for homes, illness and things that happen in stories.", [
      ["neighbourhood", "It begins with the word for a person who lives near you.", "neighbour + hood. The American spelling, \"neighborhood\", is correct too.", "neighborhood"],
      ["cottage", "One letter is doubled, and it ends in -age.", "cot + tage. Two t's."],
      ["balcony", "It has one l and ends in y.", "bal + co + ny."],
      ["shadow", "It ends in -ow.", "sha + dow. One d, and the same ending as \"window\"."],
      ["thief", "The vowel sound is written ie.", "th + ief. i before e, as in \"believe\". The plural is \"thieves\"."],
      ["disappear", "It has one s and two p's.", "dis + appear. One s, two p's."],
      ["fortunately", "There is an e before -ly.", "fortunate + ly. Keep the whole word, then add -ly."],
      ["bandage", "It ends in -age.", "band + age. It starts like a music \"band\"."],
      ["operation", "It has one p.", "opera + tion. You can see \"opera\" at the start."],
      ["painful", "The vowel sound is written ai, and it ends with one l.", "pain + ful. One l at the end."],
    ]),
    set(2, "food-clothes-and-shopping", "Food, clothes and shopping", "Words for meals, style and good prices.", [
      ["flavour", "It ends in -our.", "fla + vour. The American spelling, \"flavor\", is correct too.", "flavor"],
      ["spicy", "There is no e before the y.", "\"Spice\" loses its e, then add y."],
      ["frozen", "It has a z, and it ends in -en.", "fro + zen. It comes from \"freeze, froze, frozen\"."],
      ["sour", "The vowel sound is written ou.", "s + our. It looks like \"our\" with s in front."],
      ["cotton", "One letter is doubled, and it ends in -on.", "cot + ton. Two t's."],
      ["fashionable", "The sound \"sh\" is written sh, then there is -ion-.", "fashion + able. Write the whole of \"fashion\" first."],
      ["bargain", "It ends in -ain.", "bar + gain. You \"gain\" something, so it ends in -gain."],
      ["reasonable", "The first vowel sound is written ea.", "reason + able."],
      ["quality", "After qu comes an a.", "qua + li + ty. You hear o, but you write a."],
      ["queue", "After the first letter there are four vowels.", "q + ue + ue. Only the q makes a sound!"],
    ]),
    set(2, "travel-and-transport", "Travel and transport", "Words for trips, cities and roads.", [
      ["destination", "The middle vowel is i.", "des + ti + na + tion."],
      ["abroad", "The vowel sound is written oa.", "a + broad. It is one word."],
      ["currency", "One letter is doubled, and it ends in -ency.", "cur + ren + cy. Two r's."],
      ["customs", "It ends in s, and the first vowel is u.", "cus + toms. At the airport, it always has an s."],
      ["tunnel", "One letter is doubled, and it ends in -el.", "tun + nel. Two n's and one l."],
      ["pavement", "There is an e before -ment.", "pave + ment. Keep the e."],
      ["pedestrian", "It starts with ped-, and it ends in -ian.", "ped + es + tri + an. \"Ped\" means \"foot\", as in \"pedal\"."],
      ["convenient", "It ends in -ient.", "con + ve + ni + ent. After the n, write i, then ent."],
      ["route", "The vowel sound is written ou, and there is an e at the end.", "r + oute. It sounds like \"root\"."],
      ["valley", "One letter is doubled, and it ends in -ey.", "val + ley. Two l's, then -ey."],
    ]),
    set(2, "nature-news-and-work", "Nature, news and work", "Words for the natural world, the media and jobs.", [
      ["lightning", "There is no e in it.", "light + ning. \"Lightening\", with an e, is a different word."],
      ["rescue", "It ends in -ue.", "res + cue."],
      ["pollution", "One letter is doubled.", "pol + lu + tion. Two l's."],
      ["volunteer", "It ends in -eer.", "vo + lun + teer. It ends like \"engineer\"."],
      ["headline", "It is made of two words, and the first has ea.", "head + line. The line at the head of a story."],
      ["audience", "It starts with au and ends in -ience.", "au + di + ence. \"Audio\" starts in the same way."],
      ["documentary", "It ends in -ary.", "document + ary."],
      ["salary", "It has one l and ends in -ary.", "sal + a + ry. One l."],
      ["profession", "It has one f and two s's.", "pro + fes + sion. One f, two s's."],
      ["ambition", "It ends in -ition.", "am + bi + tion."],
    ]),
  ],
  bridge: [
    set(3, "ideas-and-opinions", "Ideas and opinions", "Words for paragraphs and opinions.", [
      ["benefit", "The middle vowel is e.", "ben + e + fit. Only one t at the end."],
      ["responsible", "It ends in -ible.", "re + spon + sible. It ends in -ible, not -able."],
      ["independent", "Every vowel after the i is an e.", "in + de + pen + dent. It ends in -ent."],
      ["therefore", "It ends with an e.", "there + fore. \"There\" and \"fore\", both with a final e."],
      ["advantage", "There is a d near the start, and it ends in -age.", "ad + van + tage."],
      ["argument", "The verb ends in e, but this noun loses it.", "\"Argue\" loses its e: argu + ment."],
      ["necessary", "It has one c and two s's.", "ne + ces + sary. One c, two s's."],
      ["disagree", "It has one s and ends in two e's.", "dis + agree."],
      ["result", "It has one s and one l.", "re + sult."],
      ["influence", "It ends in -ence.", "in + flu + ence. You can see \"flu\" in the middle."],
    ]),
    set(3, "charts-and-numbers", "Charts and numbers", "Words for describing charts and comparing groups.", [
      ["average", "There is an e in the middle that is hard to hear.", "av + er + age. Three parts, and it ends in -age."],
      ["period", "The vowels are e, i, o.", "pe + ri + od."],
      ["slightly", "It has a silent gh.", "slight + ly. \"Light\" is inside it."],
      ["figure", "It ends in -ure.", "fig + ure. You hear only a short sound at the end, but write -ure."],
      ["compare", "It ends in -are.", "com + pare. It ends like \"care\"."],
      ["majority", "It starts like the word \"major\".", "major + ity."],
      ["overall", "It is one word, made of two.", "over + all. Write it as one word with two l's."],
      ["reach", "The vowel sound is written ea.", "r + each. The word \"each\" is inside it."],
      ["whereas", "It is one word, made of two.", "where + as. Write it as one word."],
      ["quarter", "After qu comes an a, and there are two r's.", "quar + ter. Write the r in the middle."],
    ]),
    set(3, "reading-and-listening", "Reading and listening", "Words from longer texts and talks.", [
      ["ancient", "The sound \"sh\" is written ci.", "an + cient. i before e, even after c."],
      ["purpose", "The first vowel sound is written ur, and it ends in -ose.", "pur + pose."],
      ["destroy", "The first vowel is e, and it ends in -oy.", "de + stroy."],
      ["tradition", "It has one d in the middle.", "tra + di + tion. One d."],
      ["community", "One letter is doubled, near the start.", "com + mu + ni + ty. Two m's and one n."],
      ["evidence", "It ends in -ence.", "ev + i + dence. The adjective is \"evident\"."],
      ["intelligent", "One letter is doubled, and after it comes an i.", "in + tel + li + gent. Two l's, then i."],
      ["neither", "The first vowel sound is written ei.", "n + either. Put n in front of \"either\"."],
      ["lecture", "It ends in -ture.", "lec + ture. It ends like \"picture\"."],
      ["distance", "It ends in -ance.", "dis + tance."],
    ]),
    set(3, "experiences-and-stories", "Experiences and stories", "Words for speaking about your life, and for stories.", [
      ["achieve", "The vowel sound in the middle is written ie.", "a + chieve. i before e, as in \"believe\"."],
      ["challenge", "One letter is doubled, and it ends in -enge.", "chal + lenge. Two l's."],
      ["atmosphere", "The sound \"f\" is written ph.", "at + mo + sphere. It ends like \"sphere\", which means a ball."],
      ["unforgettable", "One letter is doubled, in the middle.", "un + forget + t + able. \"Forget\" doubles its t."],
      ["imagine", "It has one m, and it ends with a silent e.", "i + ma + gine. One m. It is the verb for \"image\"."],
      ["admire", "It ends in -ire.", "ad + mire. It ends like \"fire\"."],
      ["pause", "The vowel sound is written au.", "p + ause. It looks like \"because\" without bec-."],
      ["predict", "It starts with pre-, and there is a c before the t.", "pre + dict. \"Pre\" means \"before\"."],
      ["enemy", "The middle vowel is e.", "en + e + my."],
      ["creature", "The first vowel sound is written ea, and it ends in -ture.", "crea + ture. It starts like \"create\"."],
    ]),
  ],
};

export const preSpellingKey = (level: string, slug: string) => `pre-spelling-${level}-${slug}`;

const w = (word: string, pos: string, meaning: string, phrases: [string, string], family: string) => ({ word, pos, meaning, phrases, family });
const q = (prompt: string, options: [string, string, string, string], answer: "A" | "B" | "C" | "D", hint: string, why: string): DrillItem => ({
  prompt, options: options.map((label, i) => ({ value: "ABCD"[i], label })), answers: [answer], hint, why,
});

export const PRE_ACADEMIC: AcademicSet[] = [
  {
    slug: "changes-and-results",
    name: "Changes and results",
    blurb: "Say what changes, and what happens because of it.",
    words: [
      w("increase", "noun", "when something gets bigger", ["an increase in the price of food", "a big increase in the number of buses"], "increase (verb): say the second part strongly in the verb"),
      w("decrease", "noun", "when something gets smaller", ["a decrease in traffic at night", "a small decrease in the number of students"], "decrease (verb): say the second part strongly in the verb"),
      w("effect", "noun", "a change that happens because of something", ["the effect of music on learning", "have a good effect on your health"], "effective (adjective)"),
      w("create", "verb", "to make something new", ["create a website", "create new jobs in the town"], "creative (adjective), creation (noun)"),
      w("require", "verb", "to need something (more formal than \"need\")", ["Plants require water and light.", "This job requires good English."], "requirement (noun)"),
      w("solution", "noun", "the answer to a problem", ["find a solution", "a simple solution to the problem"], "solve (verb)"),
      w("avoid", "verb", "to stay away from something, or to try not to do it", ["avoid the busy roads", "avoid making the same mistake"], "We say avoid + -ing: avoid eating late"),
      w("progress", "noun", "when you get better at something, or get nearer to finishing it", ["make good progress in English", "check your progress every week"], "progress (noun) has no plural: make progress, not \"a progress\""),
    ],
    quiz: [
      q("Eating fruit every day has a good ______ on your health.", ["solution", "effect", "progress", "increase"], "B", "It is a change that happens because of something.", "We say \"have an effect on\" something."),
      q("There was a big ______ in the number of visitors, from 200 to 400.", ["solution", "decrease", "increase", "progress"], "C", "400 is more than 200.", "An \"increase\" is when something gets bigger."),
      q("Some students walk to school to ______ the traffic.", ["avoid", "create", "require", "increase"], "A", "They want to stay away from it.", "\"Avoid\" means to stay away from something."),
      q("This sport does not ______ expensive equipment. You only need a ball.", ["avoid", "progress", "decrease", "require"], "D", "It is a formal word for \"need\".", "\"Require\" means \"need\"."),
      q("A new bus route could be a good ______ to the traffic problem.", ["effect", "solution", "progress", "decrease"], "B", "It is the answer to a problem.", "We say \"a solution to a problem\"."),
      q("You are making good ______ in Maths this term.", ["effects", "solution", "progress", "create"], "C", "You are getting better.", "We say \"make progress\", with no \"a\" and no plural."),
    ],
  },
  {
    slug: "finding-things-out",
    name: "Finding things out",
    blurb: "Words for science and study. You will meet them in many IELTS texts.",
    words: [
      w("research", "noun", "careful study to find out new facts", ["do research on sleep", "New research shows that we need eight hours."], "researcher (a person)"),
      w("experiment", "noun", "a test that you do to see what happens", ["do an experiment in science class", "the results of the experiment"], "experiment (also a verb)"),
      w("data", "noun", "facts or numbers that you collect and study", ["collect data about the weather", "The data is in the table."], "data has no -s: some data"),
      w("discovery", "noun", "when somebody finds or learns something for the first time", ["make an important discovery", "the discovery of a new planet"], "discover (verb)"),
      w("prove", "verb", "to show that something is true", ["prove that the idea is right", "Nobody can prove it."], "proof (noun)"),
      w("measure", "verb", "to find out how big, long, hot or fast something is", ["measure the length of the room", "measure the temperature"], "measurement (noun)"),
      w("scientific", "adjective", "connected with science", ["a scientific study", "scientific equipment"], "science (noun), scientist (a person)"),
      w("amount", "noun", "how much there is of something", ["a large amount of water", "the amount of time you spend online"], "amount of + water, time, money. Number of + people, cars"),
    ],
    quiz: [
      q("The students used a ruler to ______ the plants every day.", ["prove", "measure", "amount", "experiment"], "B", "They wanted to know how tall the plants were.", "\"Measure\" means to find out how big something is."),
      q("The class did an ______ to see if plants grow without light.", ["amount", "data", "discovery", "experiment"], "D", "It is a test to see what happens.", "We say \"do an experiment\"."),
      q("We use a small ______ of sugar in this cake.", ["amount", "number", "measure", "data"], "A", "You can't count sugar.", "Use \"amount of\" with things you can't count, like sugar or water."),
      q("She says she saw a lion in the park, but she can't ______ it.", ["measure", "collect", "prove", "create"], "C", "She can't show that it is true.", "\"Prove\" means to show that something is true."),
      q("Scientists made an exciting ______ under the sea: a new kind of fish.", ["research", "discovery", "amount", "data"], "B", "Nobody knew about the fish before.", "We say \"make a discovery\"."),
      q("The university is doing ______ on how teenagers sleep.", ["research", "discovery", "scientific", "experiment"], "A", "It is careful study, and the word has no \"a\" or \"an\" before it.", "We say \"do research on\" something. \"Research\" has no plural."),
    ],
  },
  {
    slug: "people-and-society",
    name: "People and society",
    blurb: "Words for writing about how people live, in any country.",
    words: [
      w("society", "noun", "all the people who live together in a country or area", ["the role of sport in society", "a modern society"], "social (adjective)"),
      w("population", "noun", "the number of people who live in a place", ["a population of 700,000", "The population is growing."], "population: We say \"a large population\", not \"many population\""),
      w("government", "noun", "the group of people who control a country", ["The government built a new hospital.", "a government office"], "govern (verb)"),
      w("individual", "noun", "one person, not a group", ["Every individual is different.", "the needs of each individual"], "individual (also an adjective): individual lessons"),
      w("public", "adjective", "for everyone to use", ["a public library", "public places such as parks"], "the public (noun): all the people. Opposite: private"),
      w("culture", "noun", "the way of life, ideas and art of a group of people", ["learn about another culture", "food is part of our culture"], "cultural (adjective)"),
      w("traditional", "adjective", "done in the same way for a long time", ["traditional food", "a traditional wedding"], "tradition (noun)"),
      w("behaviour", "noun", "the way that somebody acts", ["good behaviour in class", "a change in animal behaviour"], "behave (verb). American spelling: behavior"),
    ],
    quiz: [
      q("The ______ of the village is only 300.", ["society", "culture", "population", "government"], "C", "It is the number of people.", "\"Population\" is the number of people who live in a place."),
      q("Every ______ in the team has a different job.", ["individual", "public", "society", "behaviour"], "A", "It means one person.", "An \"individual\" is one person, not a group."),
      q("The ______ has decided to spend more money on schools.", ["population", "behaviour", "culture", "government"], "D", "This group controls the country.", "The \"government\" decides how to spend a country's money."),
      q("You can't smoke in ______ places such as stations.", ["individual", "public", "traditional", "society"], "B", "Everyone uses these places.", "\"Public\" means for everyone to use."),
      q("My grandmother makes ______ soup in the same way as her grandmother.", ["public", "individual", "traditional", "culture"], "C", "People have made it like this for a long time.", "\"Traditional\" means done in the same way for a long time."),
      q("The teacher was pleased with the children's good ______ on the school trip.", ["behaviour", "population", "society", "public"], "A", "It is the way they acted.", "\"Behaviour\" is the way that somebody acts."),
    ],
  },
];

export const preAcademicKey = (slug: string) => `pre-academic-${slug}`;

/** One recording per word. Most of them are shared with the units or the IELTS spelling lists. */
export const preVocabAudioSegments = (): WordSegment[] => [
  ...Object.values(PRE_SPELLING).flatMap((sets) => sets.flatMap((s) => s.words.map((x) => wordSegment(x.word)))),
  ...PRE_ACADEMIC.flatMap((s) => s.words.map((x) => wordSegment(x.word))),
];
