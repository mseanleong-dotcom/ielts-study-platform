import type { Option } from "../types";
import type { LessonLevels } from "./types";

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const MC = "Choose the best answer. Then say the questions below out loud, using what you have just practised.";

/** Speaking levels, by lesson slug. Speaking has no drill, so every level is a full set. */
export const SPEAKING_LEVELS: Record<string, LessonLevels> = {
  "speaking-how-it-is-marked": {
    foundation: {
      focus: "Keep talking, use clear words and correct basic grammar.",
      tips: [
        "Answer in full sentences, not single words.",
        "Use simple linkers you are sure of: and, but, because, so.",
        "If you forget a word, describe it: it's a kind of ...",
      ],
      instructions: MC,
      items: [
        { prompt: "How many criteria is Speaking marked on?", options: abcd("One: grammar", "Two: fluency and pronunciation", "Four: fluency and coherence, vocabulary, grammar, pronunciation", "Three: content, vocabulary, accent"), answers: ["C"], hint: "The same four for every part.", why: "Speaking is marked on four criteria, and your band is their average." },
        { prompt: "You forget the word umbrella. What should you do?", options: abcd("Say: it's the thing you open over your head when it rains.", "Stop and say nothing.", "Switch to your own language.", "Change the subject."), answers: ["A"], hint: "Paraphrase keeps you fluent.", why: "Describing the word keeps you talking and shows vocabulary skill." },
        { prompt: "Does a foreign accent lower your Pronunciation band?", options: abcd("Yes, always.", "Only in Part 3.", "Only if you speak quickly.", "No. What matters is that you are easy to understand."), answers: ["D"], hint: "Clarity, not accent.", why: "An accent is fine. Examiners mark how easy you are to understand." },
        { prompt: "Which answer to Do you like music? shows more of your level?", options: abcd("Yes.", "Yes, I do, especially pop music, because I listen to it on the bus every morning.", "Music.", "Yes, I like music, I like music very much."), answers: ["B"], hint: "Answer, detail, reason.", why: "B adds a detail and a reason, which gives the examiner something to mark." },
      ],
      speak: ["Do you like music?", "What do you usually do in the evening?"],
    },
    core: {
      focus: "Linking ideas, paraphrasing and mixing simple and complex sentences.",
      tips: [
        "Use a few complex structures every answer: when, if, which, although.",
        "Vary your linkers. Use on top of that, the main reason is and having said that instead of and and but every time.",
        "Correct yourself quickly if you notice a mistake, then keep going.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which answer shows grammatical range best?", options: abcd("I like cooking. I cook rice. I cook eggs.", "I enjoy cooking, especially when I have time at the weekend, although I'm not very good at baking.", "Cooking good. I like.", "I like cooking very very much."), answers: ["B"], hint: "Look for clauses with when and although.", why: "B combines ideas with when and although, which shows range." },
        { prompt: "Which linker shows a contrast?", options: abcd("On top of that", "The main reason is", "For example", "Having said that"), answers: ["D"], hint: "It introduces the other side.", why: "Having said that introduces a contrasting point." },
        { prompt: "You say I go to the cinema yesterday. What is the best thing to do?", options: abcd("Quickly correct it: I went to the cinema yesterday, and carry on.", "Stop and apologise for a long time.", "Ignore it and stop talking.", "Start the answer again from the beginning."), answers: ["A"], hint: "Quick self-correction is natural.", why: "A quick self-correction shows control and does not interrupt fluency." },
        { prompt: "Why are memorised answers a problem?", options: abcd("They are too short.", "They have too many linkers.", "Examiners recognise them, and they do not show how you really speak.", "They are always off topic."), answers: ["C"], hint: "What does the examiner want to hear?", why: "Memorised answers are easy to spot and are marked down because they are not natural speech." },
      ],
      speak: ["Tell me about a festival that is important in your country.", "Do you prefer to spend your free time alone or with other people?"],
    },
    advanced: {
      focus: "Natural, idiomatic language, flexible grammar and stress that guides the listener.",
      tips: [
        "Use idiomatic phrases only when they fit naturally: got into it, hard to get wrong, a lifesaver.",
        "Stress the words that carry meaning, especially contrasts: at FIRST ..., but NOW ...",
        "Show flexibility: speculate (I'd imagine), hypothesise (if I had more time, I'd ...) and qualify (to some extent).",
      ],
      instructions: MC,
      items: [
        { prompt: "Which answer sounds most natural at band 8?", options: abcd("I am extremely fond of culinary activities.", "Cooking is a very good and interesting hobby for me.", "I'm really into cooking these days, though I only got into it when I moved out.", "I like the cooking so much."), answers: ["C"], hint: "Natural, not formal or bookish.", why: "Really into and got into it are natural spoken phrases; A sounds like a written text." },
        { prompt: "In At first I hated it, but now I love it, which words should you stress?", options: abcd("first, hated, now, love", "I, it, I, it", "at, but", "every word equally"), answers: ["A"], hint: "Stress the contrast.", why: "Stressing the contrast words makes the meaning clear and sounds natural." },
        { prompt: "Which sentence shows flexible grammar?", options: abcd("If I would have time, I learn the piano.", "I have time, I learn piano.", "If I have had time, I would learned piano.", "If I had more time, I'd probably take up the piano again."), answers: ["D"], hint: "Second conditional.", why: "If I had ..., I'd ... is an accurate hypothetical structure." },
        { prompt: "Which idiom is used naturally?", options: abcd("Learning English is a piece of cake, it's raining cats and dogs.", "My aunt always says being prepared is half the battle, and she's right.", "I am over the moon about the weather report.", "Break a leg with my homework."), answers: ["B"], hint: "Idioms must fit the meaning.", why: "B uses an idiom accurately and naturally; the others are forced or wrong." },
      ],
      speak: ["How has the way people spend their free time changed in your country?", "What would you do with an extra hour every day?"],
    },
  },

  "speaking-part-1": {
    foundation: {
      focus: "Two or three sentences: answer, reason, one detail.",
      tips: [
        "Say yes, no or your choice in the first sentence.",
        "Add because and one reason.",
        "Add one example or detail, then stop.",
      ],
      instructions: MC,
      items: [
        { prompt: "Do you like your home town? Which answer follows the pattern best?", options: abcd("Yes.", "Yes, I do, because it's quiet and close to the sea. I often walk on the beach after work.", "My home town is a town.", "Yes, I like it, I like it a lot, it is nice, I like it."), answers: ["B"], hint: "Answer, reason, detail.", why: "B answers, gives a reason and adds a detail." },
        { prompt: "How long should a Part 1 answer usually be?", options: abcd("One word", "Two minutes", "As long as possible", "About 20 to 30 seconds"), answers: ["D"], hint: "Short but developed.", why: "About 20 to 30 seconds is enough to show your level without taking too long." },
        { prompt: "Which is a good way to add a detail?", options: abcd("Give an example: for example, last weekend I ...", "Repeat the question.", "Say I don't know.", "Change the topic."), answers: ["A"], hint: "Something specific.", why: "An example adds a specific detail." },
        { prompt: "Do you work or are you a student? What should your first sentence do?", options: abcd("Give a long introduction about your life.", "Ask the examiner a question.", "Answer directly: I'm a student. I'm studying ...", "Say: that is a good question."), answers: ["C"], hint: "Direct answer first.", why: "Answer directly first, then add details." },
      ],
      speak: ["Do you like your home town?", "What did you do last weekend?"],
    },
    core: {
      focus: "Contrasts, past and present, and natural everyday phrases.",
      tips: [
        "Every topic has a past: compare now with when you were younger (I used to ..., but these days ...).",
        "Use whereas, although and though to add a contrast.",
        "Use phrases like I tend to, I usually end up, whenever I get the chance.",
      ],
      instructions: MC,
      items: [
        { prompt: "Do you read much? Which answer uses past and present best?", options: abcd("Yes, I read.", "I read books and magazines and newspapers.", "Not as much as I used to. When I was at school I read every night, but these days I mostly listen to podcasts on the train.", "Reading is important."), answers: ["C"], hint: "Used to ... but these days.", why: "C compares past and present, which develops the answer naturally." },
        { prompt: "Which phrase is natural for a habit?", options: abcd("I tend to go to the gym after work.", "I am going usually to the gym.", "I go to gym usually always.", "I have gone to the gym every day."), answers: ["A"], hint: "Tend to + verb.", why: "I tend to is a natural way to describe a habit." },
        { prompt: "Which sentence uses whereas correctly?", options: abcd("Whereas I like summer.", "I like summer whereas.", "Whereas, I like summer, my sister winter.", "I like summer, whereas my sister prefers winter."), answers: ["D"], hint: "Whereas joins two contrasting clauses.", why: "Whereas joins two contrasting clauses in one sentence." },
        { prompt: "What is a problem with very long Part 1 answers?", options: abcd("Nothing: longer is always better.", "They can sound rehearsed and use up time the examiner needs for other questions.", "They lower your Pronunciation band.", "They are not allowed."), answers: ["B"], hint: "Part 1 has many short questions.", why: "Very long answers sound rehearsed and take time from other questions." },
      ],
      speak: ["Do you prefer reading books or watching films?", "Is there a food you disliked as a child but enjoy now?"],
    },
    advanced: {
      focus: "Effortless, natural answers with precise vocabulary and a light personal touch.",
      tips: [
        "Use precise words instead of general ones: cosy instead of nice, hectic instead of busy.",
        "Add a light comment or reflection at the end: which is probably why I ..., funnily enough ...",
        "Keep the answer short. At band 8, quality and naturalness matter more than length.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which word is most precise for a small, warm, comfortable flat?", options: abcd("nice", "cosy", "good", "big"), answers: ["B"], hint: "Small, warm and comfortable.", why: "Cosy describes exactly that kind of place." },
        { prompt: "Which ending adds a natural reflection?", options: abcd("That is all.", "Thank you for your question.", "I have finished my answer.", "Funnily enough, that's probably why I ended up studying biology."), answers: ["D"], hint: "A comment that links to your life.", why: "Funnily enough ... adds a natural, personal reflection." },
        { prompt: "Do you like rainy days? Which answer sounds most like band 8?", options: abcd("I actually quite like them, as long as I don't have to go out. There's something calming about being curled up with a book while it's pouring outside.", "Yes, I like rainy days because they are nice.", "Rainy days are days with rain.", "I like rain. Rain is good. I like it."), answers: ["A"], hint: "Natural phrases, a condition and a picture.", why: "A uses natural phrases (curled up, pouring), a condition and a clear image." },
        { prompt: "Which is the most natural way to say you are very busy?", options: abcd("My schedule is very full of many things.", "I am busy very much.", "Things have been pretty hectic lately.", "I have a big busyness."), answers: ["C"], hint: "A natural spoken phrase.", why: "Pretty hectic lately is natural, idiomatic spoken English." },
      ],
      speak: ["Do you like rainy days?", "How do you usually celebrate your birthday?"],
    },
  },

  "speaking-part-2": {
    foundation: {
      focus: "Covering every point on the card and speaking for at least one minute.",
      tips: [
        "Write one or two key words for each point in your minute of preparation.",
        "Follow the points on the card in order.",
        "Start with: I'd like to talk about ...",
      ],
      instructions: MC,
      items: [
        { prompt: "What should you write in the minute of preparation?", options: abcd("Full sentences for your whole talk.", "Nothing.", "Key words for each point on the card.", "A list of difficult words."), answers: ["C"], hint: "One minute is short.", why: "Key words are fast to write and easy to glance at while you speak." },
        { prompt: "How long should you speak in Part 2?", options: abcd("Up to two minutes, until the examiner stops you", "30 seconds", "Five minutes", "As short as possible"), answers: ["A"], hint: "Keep going.", why: "Speak for up to two minutes; the examiner will stop you." },
        { prompt: "Which is a good first sentence?", options: abcd("Hello.", "I don't know what to say.", "My answer is my grandmother.", "I'd like to talk about my grandmother, who taught me how to cook."), answers: ["D"], hint: "Name your topic clearly.", why: "D names the topic and adds a detail straight away." },
        { prompt: "You finish the points after one minute. What should you do?", options: abcd("Stop and wait.", "Add a detail: what happened next, how you felt, what you learned.", "Ask the examiner a question.", "Repeat what you said."), answers: ["B"], hint: "More details, not repetition.", why: "Adding feelings, results or reflections keeps you going naturally." },
      ],
      speak: ["Describe a person who has helped you. You should say who they are, how you know them, what they did, and explain why you are grateful."],
    },
    core: {
      focus: "Using the full two minutes, with a story and a developed explain line.",
      tips: [
        "Plan one short story or example in your preparation. Stories make it easy to keep talking.",
        "Spend the most time on the explain line: give two reasons, such as practical and personal.",
        "Use past tenses accurately for stories: was walking, had never seen, ended up.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which part of the card should get the most time?", options: abcd("The first point", "The last line, and explain ...", "None: all equal", "The title"), answers: ["B"], hint: "Feelings and reasons show a higher level.", why: "The explain line is where you give reasons and reflection, which show a higher level." },
        { prompt: "Which sentence uses narrative tenses best?", options: abcd("I walk in the park and I see a fox.", "I walked in the park and I seen a fox.", "I am walking in the park, I saw fox.", "I was walking through the park when I saw a fox, which I had never seen in the city before."), answers: ["D"], hint: "Past continuous, past simple, past perfect.", why: "D uses was walking, saw and had never seen accurately." },
        { prompt: "What is the best preparation note for and explain why it was useful?", options: abcd("practical: walk everywhere, weather / personal: aunt, being prepared", "useful", "I will explain why it was useful.", "nothing"), answers: ["A"], hint: "Two reasons, in key words.", why: "Two reasons noted in key words give you plenty to say." },
        { prompt: "Which phrase helps you move between points on the card?", options: abcd("Next question.", "The end.", "As for how I use it, ...", "Point two."), answers: ["C"], hint: "A natural signpost.", why: "As for ... moves to the next point smoothly." },
      ],
      speak: ["Describe a place you visited that was different from what you expected. You should say where it was, when you went there, what you expected it to be like, and explain how it was different."],
    },
    advanced: {
      focus: "A well-shaped talk with vivid detail, reflection and controlled, natural language.",
      tips: [
        "Give your talk a shape: set the scene, tell the key moment, then reflect on what it meant.",
        "Use vivid, specific detail the listener can picture: the size of a water bottle, the smell of fresh paint.",
        "End with reflection: looking back, if I'm honest, I suppose what I learned is ...",
      ],
      instructions: MC,
      items: [
        { prompt: "Which detail is most vivid?", options: abcd("It was a nice room.", "The room was good and big.", "The room smelt of fresh paint and had one tiny window looking out over the harbour.", "It was a room."), answers: ["C"], hint: "Can the listener picture it?", why: "Specific sensory detail makes the description vivid." },
        { prompt: "Which ending reflects at a band 8 level?", options: abcd("Looking back, I suppose what that trip really taught me was not to judge a place before I've given it a chance.", "That's all I want to say.", "It was a good trip.", "Thank you."), answers: ["A"], hint: "What did it mean to you?", why: "A reflects on the meaning of the experience with natural language." },
        { prompt: "Which is the best structure for a two-minute talk?", options: abcd("Answer only the first point in detail.", "List all points in one sentence each.", "Talk about a different topic you prepared.", "Set the scene, tell the key moment, then reflect."), answers: ["D"], hint: "Like a short story.", why: "A clear shape keeps the talk coherent and easy to follow." },
        { prompt: "The examiner asks a short follow-up question. How should you answer?", options: abcd("Continue your talk for another minute.", "Answer briefly, in one or two sentences.", "Say nothing.", "Ask to start again."), answers: ["B"], hint: "It is a quick question.", why: "The follow-up question needs a short, direct answer." },
      ],
      speak: ["Describe a decision you made that changed your life. You should say what the decision was, when you made it, what you considered, and explain how it changed your life."],
    },
  },

  "speaking-part-3": {
    foundation: {
      focus: "Giving an opinion and one general reason.",
      tips: [
        "Start with your opinion: I think ..., In my opinion ...",
        "Give a reason about people in general, not only about you.",
        "Add one example from your country.",
      ],
      instructions: MC,
      items: [
        { prompt: "Do people in your country read less than before? Which answer is best for Part 3?", options: abcd("I don't read.", "I think so. Many people spend their free time on phones now, so they read fewer books than their parents did.", "Yes.", "Reading is reading."), answers: ["B"], hint: "Talk about people in general.", why: "B gives an opinion and a general reason about society." },
        { prompt: "What is Part 3 mainly about?", options: abcd("Your personal life only", "Describing a picture", "Reading a text aloud", "General, abstract questions about society, trends and the future"), answers: ["D"], hint: "It is a discussion.", why: "Part 3 asks about people and society in general." },
        { prompt: "You don't understand a question. What can you do?", options: abcd("Ask: Could you rephrase that, please?", "Guess and talk about anything.", "Stay silent.", "Leave the room."), answers: ["A"], hint: "It is allowed in Part 3.", why: "You can ask the examiner to rephrase, and it does not lower your band." },
        { prompt: "Which phrase gives an opinion?", options: abcd("For example", "First of all", "In my opinion", "Finally"), answers: ["C"], hint: "Your view.", why: "In my opinion introduces your view." },
      ],
      speak: ["Do people in your country read less than they used to?", "Is it important for children to play sports?"],
    },
    core: {
      focus: "Opinion, reason, example and the other side.",
      tips: [
        "Use the four steps: opinion, general reason, example, other side.",
        "It depends is fine if you say what it depends on.",
        "Use general language: people tend to, generally speaking, there's been a shift towards.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which answer covers all four steps?", options: abcd("I think so, because it's cheaper.", "Online shopping is popular.", "I think so, mainly because online shopping is cheaper and faster. For example, most of my friends buy clothes online now. Having said that, people still like to see food before they buy it.", "I shop online."), answers: ["C"], hint: "Opinion, reason, example, other side.", why: "C gives an opinion, a reason, an example and the other side." },
        { prompt: "Which use of it depends is best?", options: abcd("It depends largely on age. Younger people tend to ..., whereas older people ...", "It depends.", "It depends on many things.", "It depends, I don't know."), answers: ["A"], hint: "Say what it depends on.", why: "A says what it depends on and develops both cases." },
        { prompt: "Which phrase talks about a trend?", options: abcd("I went shopping.", "I like shops.", "Shops are buildings.", "There's been a shift towards working from home."), answers: ["D"], hint: "A change in society.", why: "There's been a shift towards ... describes a trend in society." },
        { prompt: "Which phrase introduces the other side?", options: abcd("For example", "Having said that", "The main reason is", "In my opinion"), answers: ["B"], hint: "A contrast.", why: "Having said that introduces the other side." },
      ],
      speak: ["Why do you think some people enjoy collecting things?", "Do advertisements have too much influence on what children want?"],
    },
    advanced: {
      focus: "Nuanced, abstract arguments with speculation, hypothesis and careful qualification.",
      tips: [
        "Qualify your opinion precisely: up to a point, in most cases, for some groups more than others.",
        "Speculate about the future and hypothetical situations: it wouldn't surprise me if ..., if governments were to ...",
        "Compare groups and causes: it's less about X than about Y, partly because ... and partly because ...",
      ],
      instructions: MC,
      items: [
        { prompt: "Which answer is most nuanced?", options: abcd("Technology is good.", "Up to a point, yes. Technology has made information far easier to find, but I'd argue it's less about access than about attention: people can find anything, but they struggle to focus on it.", "Technology is bad for people.", "I use technology every day."), answers: ["B"], hint: "A qualified opinion and a distinction.", why: "B qualifies the view and draws a precise distinction (access versus attention)." },
        { prompt: "Which sentence speculates naturally about the future?", options: abcd("In the future cars will be flying, it is sure.", "Future is cars.", "I will buy a car in future.", "It wouldn't surprise me if most city centres were car-free within twenty years."), answers: ["D"], hint: "Tentative, not certain.", why: "It wouldn't surprise me if ... is natural, tentative speculation." },
        { prompt: "Which sentence uses a hypothetical structure accurately?", options: abcd("If governments were to restrict advertising aimed at children, it might reduce pressure on parents.", "If governments would ban advertising, children are happier.", "If governments ban, children happy.", "If governments will restrict, it reduces."), answers: ["A"], hint: "Were to ... might ...", why: "If ... were to ..., it might ... is an accurate hypothetical structure." },
        { prompt: "Which sentence compares two causes?", options: abcd("There are many reasons.", "Cost is a reason.", "It's partly a question of cost and partly a question of habit, although I suspect habit matters more.", "It's because of reasons."), answers: ["C"], hint: "Partly ... partly ...", why: "C weighs two causes and says which matters more." },
      ],
      speak: ["How might the way people shop change in the next twenty years?", "Is it the government's responsibility to make sure people live healthy lives?"],
    },
  },
};
