import type { Option } from "./types";
import { abc } from "./pre-units/kit";

/** One question of the starting check. `unit` teaches the point, so a wrong answer leads somewhere. */
export type CheckItem = { level: "a2" | "b1"; extract?: string; prompt: string; options: Option[]; answer: string; why: string; unit: string };

/** The last choice in every question, so that students don't have to guess. */
export const NOT_SURE: Option = { value: "D", label: "I'm not sure" };

/** Five questions at each level, easier ones first. */
export const CHECK_ITEMS: CheckItem[] = [
  { level: "a2", prompt: "Be quiet, please. The baby ______.", options: abc("sleeps", "is sleeping", "sleep"), answer: "B", why: "It is happening now, so use the present continuous: is sleeping.", unit: "my-day" },
  { level: "a2", prompt: "There isn't ______ milk in the fridge. Can you buy some?", options: abc("many", "a", "much"), answer: "C", why: "You can't count milk, so use much.", unit: "what-shall-we-eat" },
  { level: "a2", prompt: "We ______ to the beach last Sunday, but it was too cold to swim.", options: abc("went", "go", "have gone"), answer: "A", why: "Last Sunday is finished, so use the past simple: went.", unit: "rain-or-shine" },
  { level: "a2", prompt: "This bag is ______ than the blue one, so I'll take it.", options: abc("cheap", "cheapest", "cheaper"), answer: "C", why: "You are comparing two things, so use cheaper than.", unit: "the-right-outfit" },
  { level: "a2", extract: "Hi Ella! Football is at 4 today, not 5, because the gym closes early. Don't bring your ball. Mr Reed has enough for everyone. Just wear your trainers! Sam", prompt: "What does Sam want Ella to do?", options: abc("come earlier than usual", "bring a ball for Mr Reed", "wait for Sam at the gym at 5"), answer: "A", why: "Football starts at 4, not 5, so Ella needs to come earlier.", unit: "stay-active" },
  { level: "b1", prompt: "My aunt has worked at the same hospital ______ 2015.", options: abc("for", "since", "from"), answer: "B", why: "2015 is the point when it started, so use since.", unit: "friends-and-feelings" },
  { level: "b1", prompt: "These trainers ______ in Portugal, by a small family company.", options: abc("make", "are making", "are made"), answer: "C", why: "The trainers don't do the action, so use the passive: are made.", unit: "how-its-made" },
  { level: "b1", prompt: "If I ______ more free time, I would learn the drums.", options: abc("had", "have", "would have"), answer: "A", why: "It isn't real now, so use if + past: If I had.", unit: "healthy-choices" },
  { level: "b1", prompt: "Leo said that he ______ tired, so he went home.", options: abc("is being", "was", "has been"), answer: "B", why: "In reported speech, the verb goes one step back: \"I'm tired\" becomes he was tired.", unit: "in-the-news" },
  { level: "b1", extract: "When our school closed its old library, nobody expected the students to care. Most of us did our homework online. However, within a week, more than two hundred people had written to the head teacher. It wasn't the books that they missed. It was the only quiet room in the building.", prompt: "Why were the students unhappy?", options: abc("They couldn't do their homework online.", "The head teacher didn't answer them.", "They lost a peaceful place."), answer: "C", why: "They didn't miss the books. They missed the only quiet room.", unit: "in-the-news" },
];
