import type { Option } from "./types";
import type { PreRecording, PreSegment } from "./pre-ielts";
import { abc, BOY, GIRL } from "./pre-units/kit";

export type CheckLevel = "a2" | "b1";
export type CheckSkill = "grammar" | "words" | "reading" | "listening";

/** One question of the starting check. `unit` teaches the point, so a wrong answer leads somewhere. */
export type CheckItem = {
  level: CheckLevel;
  skill: CheckSkill;
  extract?: string;
  recording?: PreRecording;
  prompt: string;
  options: Option[];
  answer: string;
  why: string;
  unit: string;
};

/** The last choice in every question, so that students don't have to guess. */
export const NOT_SURE: Option = { value: "D", label: "I'm not sure" };

/** Ten questions at each level: four on grammar, and two each on words, reading and listening. */
export const CHECK_ITEMS: CheckItem[] = [
  { level: "a2", skill: "grammar", prompt: "Be quiet, please. The baby ______.", options: abc("sleeps", "is sleeping", "sleep"), answer: "B", why: "It is happening now, so use the present continuous: is sleeping.", unit: "my-day" },
  { level: "a2", skill: "grammar", prompt: "There isn't ______ milk in the fridge. Can you buy some?", options: abc("many", "a", "much"), answer: "C", why: "You can't count milk, so use much.", unit: "what-shall-we-eat" },
  { level: "a2", skill: "grammar", prompt: "We ______ to the beach last Sunday, but it was too cold to swim.", options: abc("went", "go", "have gone"), answer: "A", why: "Last Sunday is finished, so use the past simple: went.", unit: "rain-or-shine" },
  { level: "a2", skill: "grammar", prompt: "This bag is ______ than the blue one, so I'll take it.", options: abc("cheap", "cheapest", "cheaper"), answer: "C", why: "You are comparing two things, so use cheaper than.", unit: "the-right-outfit" },
  { level: "a2", skill: "words", prompt: "My mum's brother is my ______.", options: abc("cousin", "uncle", "grandson"), answer: "B", why: "The brother of your mum or dad is your uncle.", unit: "meet-my-family" },
  { level: "a2", skill: "words", prompt: "It's raining hard. Take your ______.", options: abc("umbrella", "suitcase", "receipt"), answer: "A", why: "An umbrella keeps you dry in the rain.", unit: "rain-or-shine" },
  { level: "a2", skill: "reading", extract: "Hi Ella! Football is at 4 today, not 5, because the gym closes early. Don't bring your ball. Mr Reed has enough for everyone. Just wear your trainers! Sam", prompt: "What does Sam want Ella to do?", options: abc("come earlier than usual", "bring a ball for Mr Reed", "wait for Sam at the gym at 5"), answer: "A", why: "Football starts at 4, not 5, so Ella needs to come earlier.", unit: "stay-active" },
  { level: "a2", skill: "reading", extract: "SCHOOL LIBRARY\nYou can borrow three books for two weeks.\nPlease don't bring food or drinks.\nThe computers are for homework only.", prompt: "What can students do?", options: abc("play games on the computers", "eat in the library if they are quiet", "take three books home"), answer: "C", why: "To borrow books is to take them home and bring them back later.", unit: "rules-at-school" },
  {
    level: "a2", skill: "listening", prompt: "Why doesn't the girl buy the jacket?", options: abc("It's too expensive.", "They don't have her size.", "She doesn't like the colour."), answer: "B", why: "She wants a small one, but they only have medium and large.", unit: "the-right-outfit",
    recording: {
      speakers: { Girl: GIRL, Man: BOY },
      script: [
        { speaker: "Girl", text: "Excuse me. How much is this blue jacket?" },
        { speaker: "Man", text: "It was forty pounds, but today it's only thirty." },
        { speaker: "Girl", text: "That's great! Have you got a small one?" },
        { speaker: "Man", text: "I'm sorry, we only have medium and large." },
        { speaker: "Girl", text: "Oh, what a pity. They're too big for me. I'll look at the scarves." },
      ],
    },
  },
  {
    level: "a2", skill: "listening", prompt: "What does Nina's dad want her to do?", options: abc("meet him at the station", "buy some soup", "give the cat some food"), answer: "C", why: "He asks her to feed the cat. The soup is already in the fridge.", unit: "getting-there",
    recording: {
      speakers: { Dad: BOY },
      script: [
        { speaker: "Dad", text: "Hi, Nina. I'm at the station, but my train is late. I can't be home at six, so please start dinner without me. There's some soup in the fridge." },
        { speaker: "Dad", text: "Oh, and please feed the cat. See you at about eight!" },
      ],
    },
  },
  { level: "b1", skill: "grammar", prompt: "My aunt has worked at the same hospital ______ 2015.", options: abc("for", "since", "from"), answer: "B", why: "2015 is the point when it started, so use since.", unit: "friends-and-feelings" },
  { level: "b1", skill: "grammar", prompt: "These trainers ______ in Portugal, by a small family company.", options: abc("make", "are making", "are made"), answer: "C", why: "The trainers don't do the action, so use the passive: are made.", unit: "how-its-made" },
  { level: "b1", skill: "grammar", prompt: "If I ______ more free time, I would learn the drums.", options: abc("had", "have", "would have"), answer: "A", why: "It isn't real now, so use if + past: If I had.", unit: "healthy-choices" },
  { level: "b1", skill: "grammar", prompt: "Leo said that he ______ tired, so he went home.", options: abc("is being", "was", "has been"), answer: "B", why: "In reported speech, the verb goes one step back: \"I'm tired\" becomes he was tired.", unit: "in-the-news" },
  { level: "b1", skill: "words", prompt: "I was so ______ when I called my teacher \"Mum\" in front of everyone!", options: abc("embarrassed", "reliable", "generous"), answer: "A", why: "You feel embarrassed when you do something silly and people see it.", unit: "friends-and-feelings" },
  { level: "b1", skill: "words", prompt: "The concert was cancelled, so they gave us a ______.", options: abc("bargain", "queue", "refund"), answer: "C", why: "A refund is money that you get back.", unit: "smart-shopping" },
  { level: "b1", skill: "reading", extract: "When our school closed its old library, nobody expected the students to care. Most of us did our homework online. However, within a week, more than two hundred people had written to the head teacher. It wasn't the books that they missed. It was the only quiet room in the building.", prompt: "Why were the students unhappy?", options: abc("They couldn't do their homework online.", "The head teacher didn't answer them.", "They lost a peaceful place."), answer: "C", why: "They didn't miss the books. They missed the only quiet room.", unit: "in-the-news" },
  { level: "b1", skill: "reading", extract: "I used to think that volunteering meant working for nothing. Then my cousin took me to clean a beach near her town. We carried bags of plastic for three hours, and my back hurt for days. But as we were leaving, an old man who walks there every morning stopped to thank us, and he was almost crying. I've been back every month since then.", prompt: "How has the writer changed?", options: abc("The writer now understands why volunteering matters.", "The writer has moved closer to the beach.", "The writer has stopped because the work was too hard."), answer: "A", why: "The old man's thanks changed the writer's opinion, and the writer goes back every month.", unit: "small-steps-big-change" },
  {
    level: "b1", skill: "listening", prompt: "How does the girl feel now?", options: abc("angry that Marta got the part", "happy with a different job in the play", "worried about next year"), answer: "B", why: "She was upset at first, but she is enjoying designing the costumes more than she expected.", unit: "friends-and-feelings",
    recording: {
      speakers: { Boy: BOY, Girl: GIRL },
      script: [
        { speaker: "Boy", text: "Did you get the part in the school play?" },
        { speaker: "Girl", text: "No, they gave it to Marta. I was really upset at first." },
        { speaker: "Boy", text: "I'm sorry. You practised so hard." },
        { speaker: "Girl", text: "It's fine. The teacher asked me to design the costumes, and I'm enjoying it more than I expected!" },
        { speaker: "Boy", text: "So will you try for a part next year?" },
        { speaker: "Girl", text: "I don't know. I might stay behind the stage!" },
      ],
    },
  },
  {
    level: "b1", skill: "listening", prompt: "What will the group do first?", options: abc("walk along the coast", "take a boat to the waterfall", "visit the cave"), answer: "C", why: "The coast path is closed after the storm, so they will start with the cave.", unit: "when-the-storm-came",
    recording: {
      speakers: { Guide: BOY },
      script: [
        { speaker: "Guide", text: "Welcome, everyone. We usually begin with a walk along the coast, but last night's storm damaged the path, so it's closed. Instead, we'll start with the cave, while it's still quiet." },
        { speaker: "Guide", text: "After lunch, we'll take the boat to the waterfall, unless the wind gets stronger. If that happens, we'll go to the museum." },
      ],
    },
  },
];

export const checkSegments = (): PreSegment[] => CHECK_ITEMS.flatMap((it, i) => (it.recording ? [{ id: checkSegmentId(i), ...it.recording }] : []));
export const checkSegmentId = (i: number) => `pre-check-${i + 1}`;
