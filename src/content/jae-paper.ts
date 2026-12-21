import type { Option } from "./types";
import type { JaeExercise, JaeOpenQuestion, JaeSection } from "./jae";
import { MORE_PAPERS } from "./jae-papers-more";
import { spreadAnswers } from "./jae-spread";

/**
 * Full JAE English practice papers in the layout of the real paper (2023 to 2025 format).
 * Original content only. There is no score: each question is checked with an explanation.
 */

export type JaeMockPart = {
  /** Unique inside the paper. Progress is saved under jaeKey(paper slug, id). */
  id: string;
  label: string;
  marks: string;
  /** The JAE unit to revise for this part. */
  unit: string;
  exercise: JaeExercise;
  open?: JaeOpenQuestion[];
};

export type JaeMock = {
  slug: string;
  title: string;
  intro: string;
  sections: { section: JaeSection; parts: JaeMockPart[] }[];
  topics: string[];
};

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const PAPER_1: JaeMock = {
  slug: "paper-1",
  title: "Practice paper 1",
  intro:
    "A full paper in the same layout as recent JAE English papers: Section 1 Language Use, Section 2 Reading and Section 3 Writing. Part B of Section 1 is spotting errors, as in most recent years. Allow 2 hours if you want to practise under exam conditions. Each answer is checked with an explanation. There is no total score.",
  sections: [
    {
      section: "language",
      parts: [
        {
          id: "s1a",
          unit: "vocabulary-grammar",
          label: "Part A: Vocabulary and grammar in context",
          marks: "15 marks, 1 mark each",
          exercise: {
            id: "s1a",
            title: "Part A: Vocabulary and grammar in context",
            instructions: "Read the five short texts and choose the best option for each gap.",
            passage: {
              text:
                "Text 1: a conversation\nKate: Hi Tom, are you free [1] Saturday afternoon?\nTom: I think so. Why?\nKate: My cousin [2] from Lisbon this weekend, and I want to show her around the old town. Would you like to come?\nTom: Sure. I haven't been there [3] last year.\n\n" +
                "Text 2: a notice\nSCHOOL HALL\nThe school hall [4] for the graduation ceremony next week. Students are not allowed to enter the hall [5] they have permission from a teacher. Please [6] the main entrance; use the side door instead.\n\n" +
                "Text 3: an email\nHi Grandma,\nThank you so much for the birthday present! The book you sent me is [7] book I have ever read. I've already finished half of it. I'm looking forward [8] you at Chinese New Year. Mum says we will [9] with you for three days.\nLove, Lily\n\n" +
                "Text 4: a social media post\nJust finished my first 10 km run! I [10] for this for three months, and I'm so proud. My legs are really [11] now, but it was worth it. Thanks to everyone [12] cheered for me at the finish line!\n\n" +
                "Text 5: instructions\nHOW TO USE THE SELF-SERVICE LOCKERS\n1. Choose an empty locker and put your bag [13].\n2. Close the door and enter a four-digit code. Remember it, as staff cannot open the locker [14] you.\n3. To open the locker again, enter the same code. All lockers must be emptied [15] closing time.",
            },
            type: "multiple_choice",
            items: [
              { prompt: "Gap 1", options: abcd("in", "on", "at", "by"), answers: ["B"], hint: "Which preposition goes with days of the week?", why: "Use on with days: on Saturday afternoon." },
              { prompt: "Gap 2", options: abcd("visit", "is visiting", "visited", "has visit"), answers: ["B"], hint: "This is a fixed plan for this weekend.", why: "The present continuous is used for arranged future plans: is visiting." },
              { prompt: "Gap 3", options: abcd("for", "since", "ago", "before"), answers: ["B"], hint: "Last year is a point in time, not a period.", why: "Since + a point in time (since last year). For is used with a period, such as for a year." },
              { prompt: "Gap 4", options: abcd("prepares", "is being prepared", "is preparing", "has prepared"), answers: ["B"], hint: "The hall does not prepare anything; people prepare it.", why: "The hall receives the action now, so the present continuous passive is being prepared fits." },
              { prompt: "Gap 5", options: abcd("if", "unless", "because", "so"), answers: ["B"], hint: "Students cannot enter, except when they have permission.", why: "Unless means except if: not allowed unless they have permission." },
              { prompt: "Gap 6", options: abcd("not use", "don't use", "no use", "not using"), answers: ["B"], hint: "Please + a negative instruction.", why: "A negative imperative is don't + verb: Please don't use." },
              { prompt: "Gap 7", options: abcd("the most exciting", "more exciting", "most exciting", "the more exciting"), answers: ["A"], hint: "... I have ever read.", why: "Ever with the present perfect follows a superlative with the: the most exciting book." },
              { prompt: "Gap 8", options: abcd("see", "to see", "to seeing", "seeing"), answers: ["C"], hint: "In look forward to, to is a preposition.", why: "Look forward to is followed by -ing: looking forward to seeing you." },
              { prompt: "Gap 9", options: abcd("stay", "staying", "stayed", "to stay"), answers: ["A"], hint: "What follows will?", why: "Will is followed by the base form: will stay." },
              { prompt: "Gap 10", options: abcd("trained", "have been training", "am training", "train"), answers: ["B"], hint: "For three months, up to now.", why: "An activity that continued for a period up to now uses the present perfect continuous: have been training." },
              { prompt: "Gap 11", options: abcd("tire", "tiring", "tired", "tiredness"), answers: ["C"], hint: "How do the legs feel?", why: "An -ed adjective describes the feeling: my legs are tired." },
              { prompt: "Gap 12", options: abcd("which", "who", "whose", "where"), answers: ["B"], hint: "Everyone refers to people.", why: "Who is the relative pronoun for people as the subject: everyone who cheered." },
              { prompt: "Gap 13", options: abcd("inside", "into", "onto", "within"), answers: ["A"], hint: "Put your bag ... (at the end of the sentence, with no noun after it).", why: "Inside can stand alone at the end. Into and onto need a noun after them." },
              { prompt: "Gap 14", options: abcd("to", "for", "with", "by"), answers: ["B"], hint: "Staff cannot do it on your behalf.", why: "Open something for someone means do it to help them." },
              { prompt: "Gap 15", options: abcd("until", "by", "since", "at"), answers: ["B"], hint: "A deadline: no later than closing time.", why: "By means no later than. Until is for a state that continues up to a time." },
            ],
          },
        },
        {
          id: "s1b",
          unit: "spotting-errors",
          label: "Part B: Spotting errors in context",
          marks: "15 marks, 1.5 marks each",
          exercise: {
            id: "s1b",
            title: "Part B: Spotting errors in context",
            instructions: "Each underlined part is numbered. Choose A (NO CHANGE) if it is correct, or the option that best replaces it.",
            passage: {
              title: "Volunteering at an animal shelter",
              text:
                "Two years ago, I [[1|start]] volunteering at an animal shelter near my home. Every Sunday I help to clean the cages, feed the animals and [[2|taking]] the dogs for walks. The work is tiring, but I enjoy [[3|it]] very much.\n" +
                "Most of the animals at the shelter [[4|has been]] abandoned by their owners. Some were bought as cute puppies or kittens, but their owners did not realise how much time and money a pet [[5|needs]]. When the animals grew bigger, they were left on the street.\n" +
                "The staff at the shelter work very [[6|hardly]] to find new homes for the animals. Before a family can adopt a pet, they must answer questions about [[7|its]] home and daily routine. This makes sure each animal goes to a family [[8|who]] can look after it properly.\n" +
                "Volunteering has taught me to be more responsible. If I [[9|didn't start]] working there, I would never have learned so much about animals. I would encourage anyone [[10|to try]] it.",
            },
            type: "multiple_choice",
            items: [
              { prompt: "1: start", options: abcd("NO CHANGE", "started", "have started", "starting"), answers: ["B"], hint: "Two years ago.", why: "Ago needs the past simple: started." },
              { prompt: "2: taking", options: abcd("NO CHANGE", "take", "took", "to taking"), answers: ["B"], hint: "Clean, feed and ... : the three verbs should match.", why: "The list after help to must be parallel: clean, feed and take." },
              { prompt: "3: it", options: abcd("NO CHANGE", "them", "its", "that it"), answers: ["A"], hint: "What does the pronoun refer to?", why: "It refers to the work (singular), so it is correct." },
              { prompt: "4: has been", options: abcd("NO CHANGE", "have been", "was", "is"), answers: ["B"], hint: "Most of the animals: singular or plural?", why: "Most of + a plural noun takes a plural verb: have been." },
              { prompt: "5: needs", options: abcd("NO CHANGE", "need", "needing", "are needing"), answers: ["A"], hint: "The subject is a pet.", why: "A pet is singular, so needs is correct." },
              { prompt: "6: hardly", options: abcd("NO CHANGE", "hard", "harder than", "hardest"), answers: ["B"], hint: "Hardly means almost not.", why: "The adverb of hard is hard. Hardly means almost not, which changes the meaning." },
              { prompt: "7: its", options: abcd("NO CHANGE", "their", "it's", "his"), answers: ["B"], hint: "Whose home: the pet's or the family's?", why: "The home belongs to the family (they), so their." },
              { prompt: "8: who", options: abcd("NO CHANGE", "which it", "whom", "whose"), answers: ["A"], hint: "Who is the subject of can look after.", why: "Who is the subject pronoun for people, and a family is a group of people, so it is correct." },
              { prompt: "9: didn't start", options: abcd("NO CHANGE", "hadn't started", "haven't started", "wouldn't start"), answers: ["B"], hint: "The other half says would never have learned.", why: "An imagined past needs the third conditional: If I hadn't started ..., I would never have learned." },
              { prompt: "10: to try", options: abcd("NO CHANGE", "trying", "try", "tried"), answers: ["A"], hint: "Encourage someone ... something.", why: "Encourage someone to do something is the pattern, so to try is correct." },
            ],
          },
        },
        {
          id: "s1c",
          unit: "joining-sentences",
          label: "Part C: Joining sentences",
          marks: "10 marks, 2 marks each",
          exercise: {
            id: "s1c",
            title: "Part C: Joining sentences",
            instructions: "These five pairs come from one paragraph about learning Portuguese. Choose the option that joins each pair correctly and logically.",
            type: "multiple_choice",
            items: [
              {
                prompt: "Macao has two official languages. They are Chinese and Portuguese.",
                options: abcd(
                  "Macao has two official languages, they are Chinese and Portuguese.",
                  "Macao has two official languages, Chinese and Portuguese.",
                  "Macao has two official languages which they are Chinese and Portuguese.",
                  "Although Macao has two official languages, they are Chinese and Portuguese.",
                ),
                answers: ["B"],
                hint: "The second sentence only names the languages.",
                why: "A phrase after a comma can name them directly. A is a comma splice, C has an extra they, and although shows a contrast that is not there.",
              },
              {
                prompt: "Many students start learning Portuguese at secondary school. They find the grammar difficult at first.",
                options: abcd(
                  "Many students start learning Portuguese at secondary school, so that they find the grammar difficult at first.",
                  "Many students start learning Portuguese at secondary school, find the grammar difficult at first.",
                  "Many students, they start learning Portuguese at secondary school, find the grammar difficult at first.",
                  "Many students who start learning Portuguese at secondary school find the grammar difficult at first.",
                ),
                answers: ["D"],
                hint: "Which students find it difficult?",
                why: "A defining relative clause (who start ...) tells us which students. So that is for purpose, B has no link, and C repeats the subject.",
              },
              {
                prompt: "Portuguese verbs change their endings often. Students have to memorise many forms.",
                options: abcd(
                  "Because Portuguese verbs change their endings often, students have to memorise many forms.",
                  "Portuguese verbs change their endings often, despite students have to memorise many forms.",
                  "Although Portuguese verbs change their endings often, students have to memorise many forms.",
                  "Portuguese verbs change their endings often because students have to memorise many forms.",
                ),
                answers: ["A"],
                hint: "Which fact causes the other?",
                why: "The changing endings are the reason students memorise forms. D reverses the cause, although shows a contrast, and despite cannot take a clause.",
              },
              {
                prompt: "Knowing Portuguese can be useful. It can help you find work in law, tourism or government.",
                options: abcd(
                  "Knowing Portuguese can be useful, it can help you find work in law, tourism or government.",
                  "Knowing Portuguese can be useful, which it can help you find work in law, tourism or government.",
                  "Knowing Portuguese can be useful, as it can help you find work in law, tourism or government.",
                  "Knowing Portuguese can be useful unless it can help you find work in law, tourism or government.",
                ),
                answers: ["C"],
                hint: "The second sentence explains why it is useful.",
                why: "As introduces a reason. A is a comma splice, B has an extra it after which, and unless changes the meaning.",
              },
              {
                prompt: "My sister studied Portuguese for six years. She now works as a translator.",
                options: abcd(
                  "My sister studied Portuguese for six years, she now works as a translator.",
                  "After studying Portuguese for six years, my sister now works as a translator.",
                  "After studying Portuguese for six years, a translator is now my sister's job.",
                  "My sister studied Portuguese for six years, but she now works as a translator.",
                ),
                answers: ["B"],
                hint: "Who studied? Make sure that person comes right after the comma.",
                why: "After studying ... must be followed by the person who studied: my sister. C makes it sound as if the job studied, A is a comma splice, and but shows a false contrast.",
              },
            ],
          },
        },
      ],
    },
    {
      section: "reading",
      parts: [
        {
          id: "s2a",
          unit: "everyday-english",
          label: "Part A: Everyday English",
          marks: "5 marks, 1 mark each",
          exercise: {
            id: "s2a",
            title: "Part A: Everyday English",
            instructions: "Read each sign or message and choose the best answer.",
            type: "multiple_choice",
            items: [
              {
                prompt: "MUSEUM GALLERY\nPhotography allowed. No flash.\n\nWhat does the sign mean?",
                options: abcd("You cannot take any photos.", "You can take photos without a flash.", "You must use a flash.", "Only staff can take photos."),
                answers: ["B"],
                hint: "Two short rules.",
                why: "Photos are allowed, but not with a flash.",
              },
              {
                prompt: "LOST: black wallet near the school bus stop on Monday evening. Reward offered. Please contact the school office.\n\nWhat does the writer want?",
                options: abcd("To sell a black wallet", "To find the owner of a wallet", "Someone to return a wallet", "A new wallet as a reward"),
                answers: ["C"],
                hint: "Lost, not found.",
                why: "The writer lost the wallet and offers a reward to whoever returns it.",
              },
              {
                prompt: "Hi team, the meeting room is booked, so we'll meet in the canteen at 3:30 instead of 3:00. See you there!\n\nWhat has changed?",
                options: abcd("The place and the time", "Only the time", "Only the place", "Nothing: the meeting is cancelled"),
                answers: ["A"],
                hint: "Check the room and the time.",
                why: "The meeting moves from the meeting room to the canteen, and from 3:00 to 3:30.",
              },
              {
                prompt: "Wash by hand in cold water. Do not tumble dry.\n\nHow should you clean this item?",
                options: abcd("In a washing machine with hot water", "By hand, then in a dryer", "Only at a dry cleaner", "By hand in cold water, without a dryer"),
                answers: ["D"],
                hint: "Tumble dry means using a clothes dryer.",
                why: "Wash by hand in cold water, and do not use a dryer.",
              },
              {
                prompt: "WEEKEND SPECIAL\n20% off all main dishes. Saturday and Sunday only. Cannot be used with other offers.\n\nA main dish usually costs $150. How much is it on Saturday?",
                options: abcd("$30", "$120", "$130", "$150"),
                answers: ["B"],
                hint: "20% of $150 is $30.",
                why: "$150 minus 20% ($30) is $120.",
              },
            ],
          },
        },
        {
          id: "s2b",
          unit: "reading-passages",
          label: "Part B: Short passage",
          marks: "7.5 marks, 1.5 marks each",
          exercise: {
            id: "s2b",
            title: "Part B: Short passage",
            instructions: "Read the passage and choose the best answer to each question.",
            passage: {
              title: "Talking to strangers",
              text:
                "(1) As children, most of us were told never to talk to strangers. It was good advice for a six-year-old. As adults, however, many people keep following this rule without thinking. On buses and trains, passengers look at their phones and avoid eye contact, and a simple \"good morning\" to the person next to us can feel uncomfortable.\n" +
                "(2) Psychologists who study this behaviour have found something surprising. In one set of experiments, commuters were asked either to start a conversation with the person sitting next to them or to sit in silence. Before the journey, most predicted that talking would be awkward and that the other person would not want to chat. Afterwards, the people who had talked reported a more pleasant journey than those who had stayed quiet. Almost none of them had been rejected.\n" +
                "(3) Why do we get it so wrong? One reason is that we underestimate how much other people want to connect. We assume that strangers are not interested in us, while they assume the same about us, so nobody makes the first move.\n" +
                "(4) Short conversations with strangers will not replace close friendships, but they can add small moments of warmth to an ordinary day. They may also make communities feel safer, because people who greet their neighbours are more likely to help each other in an emergency.\n" +
                "(5) Of course, it is sensible to be careful, and nobody should feel forced to chat. But next time you are waiting in a queue, a friendly comment about the weather might be worth the small risk.",
            },
            type: "multiple_choice",
            items: [
              { prompt: "What does the writer say about the advice never to talk to strangers?", options: abcd("It was always wrong.", "It suits young children, but many adults follow it without thinking.", "Adults need it more than children.", "It only applies on buses and trains."), answers: ["B"], hint: "Paragraph 1: good advice for a six-year-old. As adults, however ...", why: "The writer says it was good advice for young children, but adults keep following it without thinking." },
              { prompt: "Before the journey, what did most commuters expect?", options: abcd("They would enjoy the conversation.", "They would fall asleep.", "The other person would not want to talk.", "They would make a close friend."), answers: ["C"], hint: "Paragraph 2: most predicted that ...", why: "Most predicted talking would be awkward and the other person would not want to chat." },
              { prompt: "The word \"rejected\" in paragraph 2 is closest in meaning to", options: abcd("turned down", "surprised", "thanked", "recognised"), answers: ["A"], hint: "What might a stranger do if they did not want to talk?", why: "To be rejected is to be turned down: the stranger refuses to talk." },
              { prompt: "According to paragraph 3, why do few people start conversations with strangers?", options: abcd("They are too busy.", "Strangers are usually dangerous.", "They do not speak the same language.", "Each side wrongly thinks the other is not interested."), answers: ["D"], hint: "We assume ... while they assume the same.", why: "Both sides underestimate the other's interest, so nobody makes the first move." },
              { prompt: "What is the main purpose of the passage?", options: abcd("To warn readers about strangers", "To encourage short, friendly conversations with strangers", "To explain how psychology experiments work", "To argue that phones are harmful"), answers: ["B"], hint: "Look at the last paragraph.", why: "The writer uses the research to encourage readers to try small, friendly conversations." },
            ],
          },
        },
        {
          id: "s2c1",
          unit: "reading-passages",
          label: "Part C: Long passage · Part 1: Multiple choice",
          marks: "4.5 marks, 1.5 marks each",
          exercise: {
            id: "s2c1",
            title: "Part C: Long passage · Part 1: Multiple choice",
            instructions: "Read the passage carefully and choose the best answer to each question.",
            passage: {
              title: "Cooling the city",
              text:
                "(1) On a summer afternoon, the centre of a large city can be several degrees hotter than the countryside around it. Scientists call this the urban heat island effect. Roads, roofs and pavements absorb the sun's energy during the day and release it slowly at night, while air-conditioners, cars and factories add heat of their own. In dense cities with tall buildings, the warm air is trapped between towers and has little room to escape.\n" +
                "(2) The consequences go beyond discomfort. During heatwaves, hospitals see more patients with heat stroke and breathing problems, and the elderly and outdoor workers are most at risk. Higher temperatures also increase demand for air-conditioning, which raises electricity use and, in turn, releases more heat into the streets: a vicious circle that is difficult to break.\n" +
                "(3) City planners are now looking for ways to cool their streets, and one of the simplest is to plant trees. A mature tree shades the ground beneath it and releases water vapour through its leaves, a process that cools the surrounding air. Studies suggest that streets with plenty of trees can be noticeably cooler than similar streets without them. Some cities have set targets to increase their tree cover by a fixed percentage within the next decade.\n" +
                "(4) Trees are not the only solution. \"Cool roofs\" painted in light colours reflect sunlight instead of absorbing it, and green roofs covered in plants provide both shade and insulation. Some cities have replaced dark car parks with lighter materials that stay cooler in the sun, and others have opened up rivers that had been buried under concrete decades ago.\n" +
                "(5) These measures are not without difficulties. Space in crowded city centres is expensive, and tree roots can damage pipes and pavements if they are not planned carefully. Young trees need years of care before they provide much shade, and some residents complain about falling leaves or fear that branches could fall in typhoons. Critics also point out that planting trees will not solve the underlying problem of rising global temperatures.\n" +
                "(6) Nevertheless, most experts agree that cooling cities is no longer optional. As heatwaves become longer and more frequent, the question for many cities is not whether to act, but how quickly they can make their streets bearable in the hottest months of the year.",
            },
            type: "multiple_choice",
            items: [
              { prompt: "Which of these is NOT given in paragraph 1 as a cause of the urban heat island effect?", options: abcd("Roads and roofs absorbing the sun's energy", "Heat from cars and machines", "Tall buildings trapping warm air", "A lack of rain in cities"), answers: ["D"], hint: "Check each option against paragraph 1.", why: "Paragraph 1 mentions surfaces absorbing energy, heat from machines and air trapped by towers, but not rain." },
              { prompt: "The \"vicious circle\" in paragraph 2 refers to the fact that", options: abcd("hospitals are busier every summer", "using more air-conditioning makes streets hotter, which leads to even more air-conditioning", "elderly people stay inside during heatwaves", "electricity prices rise every year"), answers: ["B"], hint: "A vicious circle is a problem that makes itself worse.", why: "Heat increases air-conditioning, which releases more heat, which increases air-conditioning again." },
              { prompt: "What is the main point of paragraph 5?", options: abcd("Cities should stop planting trees.", "Typhoons are the biggest danger to cities.", "Cooling measures bring practical problems that must be managed.", "Most residents want more trees."), answers: ["C"], hint: "The first sentence of the paragraph gives the main idea.", why: "Paragraph 5 lists difficulties (cost, roots, slow growth, complaints) but does not reject the idea, as paragraph 6 shows." },
            ],
          },
        },
        {
          id: "s2c2",
          unit: "reading-passages",
          label: "Part C · Part 2: Summary",
          marks: "5 marks, 1 mark each",
          exercise: {
            id: "s2c2",
            title: "Part C · Part 2: Summary",
            instructions: "Complete the summary of paragraphs 3 and 4 of Cooling the city by copying ONE WORD from the passage into each gap.",
            type: "sentence_completion",
            wordLimit: 1,
            items: [
              { prompt: "Trees cool streets by giving", tail: "and by releasing water vapour through their leaves.", answers: ["shade"], hint: "The word is a noun in paragraph 4.", why: "Trees provide shade (paragraph 3: shades the ground; paragraph 4: shade and insulation)." },
              { prompt: "Some cities aim to increase their tree", tail: "within ten years.", answers: ["cover"], hint: "End of paragraph 3.", why: "Paragraph 3: increase their tree cover by a fixed percentage within the next decade." },
              { prompt: "Light-coloured roofs", tail: "sunlight rather than absorbing it.", answers: ["reflect"], hint: "A verb in paragraph 4.", why: "Paragraph 4: cool roofs reflect sunlight instead of absorbing it." },
              { prompt: "Green roofs provide both shade and", tail: ".", answers: ["insulation"], hint: "Paragraph 4: green roofs ...", why: "Paragraph 4: green roofs provide both shade and insulation." },
              { prompt: "Some cities have uncovered", tail: "that had been buried under concrete.", answers: ["rivers"], hint: "The last sentence of paragraph 4.", why: "Paragraph 4: others have opened up rivers that had been buried under concrete." },
            ],
          },
          open: [
            {
              prompt: "Part 3, question 1 (4 marks): using information from the passage, explain TWO ways in which heat in cities affects people's health.",
              model: "First, during heatwaves more people go to hospital with heat stroke and breathing problems. Second, some groups suffer more than others: older people and people who work outside are in the most danger.",
              check: ["You give two separate points from paragraph 2.", "You answer in full sentences in your own words."],
            },
            {
              prompt: "Part 3, question 2 (4 marks): which ONE of the cooling methods in the passage do you think would work best in your city? Explain why.",
              model: "I think cool roofs would work best in Macao. The city is very crowded, so there is little space at street level for large trees, but there are many flat roofs on residential buildings. Painting them in light colours is cheap and quick, and it would not cause problems with roots or falling branches during typhoons.",
              check: ["You choose one method that is in the passage.", "You give reasons linked to your own city.", "You may use the problems in paragraph 5 to explain why other methods are harder."],
            },
          ],
        },
      ],
    },
  ],
  topics: [
    "Some people think teenagers should be free to spend their pocket money however they like, while others think parents should decide how it is spent. What is your opinion?",
    "Compare and contrast living in a big city with living in a small town.",
    "What suggestions can you give to a new student who is joining your school this year?",
  ],
};

/** Spread the gap-fill answers in Part A and Part B across A to D. */
function spread(paper: JaeMock): JaeMock {
  // Part B keeps A as NO CHANGE when it is spotting errors.
  const partB = paper.sections.flatMap((s) => s.parts).find((p) => p.id === "s1b");
  const keep: Record<string, boolean> = { s1a: false, s1b: partB?.unit === "spotting-errors" };
  return {
    ...paper,
    sections: paper.sections.map((s) => ({
      ...s,
      parts: s.parts.map((p) => (keep[p.id] == null ? p : { ...p, exercise: spreadAnswers(p.exercise, keep[p.id], paper.slug) })),
    })),
  };
}

export const JAE_PAPERS: JaeMock[] = [PAPER_1, ...MORE_PAPERS].map(spread);

export const getJaePaper = (slug: string) => JAE_PAPERS.find((p) => p.slug === slug);

/** Every checked exercise in a paper, in order. */
export const paperExercises = (paper: JaeMock): JaeExercise[] => paper.sections.flatMap((s) => s.parts.map((p) => p.exercise));
