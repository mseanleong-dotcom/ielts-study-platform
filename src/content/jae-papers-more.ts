import type { DrillItem, Option } from "./types";
import type { JaeOpenQuestion } from "./jae";
import type { JaeMock } from "./jae-paper";

/**
 * Practice papers 2 to 5, in the same layout as Paper 1. Original content only: the past papers were used for format,
 * question types and level, never for wording. Papers 2 and 4 use a cloze passage in Section 1 Part B, and Papers 3 and
 * 5 use spotting errors, as the real exam alternates between the two.
 */

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

/** A multiple-choice item: prompt, four options, the right letter, a hint and an explanation. */
const q = (prompt: string, options: string[], answer: string, hint: string, why: string): DrillItem => ({
  prompt,
  options: abcd(...options),
  answers: [answer],
  hint,
  why,
});

/** A gap item in Part A or a cloze passage, written with the right answer first (the paper spreads the letters). */
const gap = (n: number, options: string[], hint: string, why: string): DrillItem => q(`Gap ${n}`, options, "A", hint, why);

/** A one-word summary gap. */
const word = (prompt: string, tail: string, answers: string[], hint: string, why: string): DrillItem => ({ prompt, tail, answers, hint, why });

type PaperSpec = {
  slug: string;
  title: string;
  partB: "cloze" | "spotting-errors";
  s1a: { text: string; items: DrillItem[] };
  s1b: { title: string; text: string; items: DrillItem[] };
  s1c: { topic: string; items: DrillItem[] };
  s2a: DrillItem[];
  s2b: { title: string; text: string; items: DrillItem[] };
  s2c: { title: string; text: string; mc: DrillItem[]; summaryOf: string; summary: DrillItem[]; open: JaeOpenQuestion[] };
  topics: string[];
};

const PART_B = {
  cloze: {
    label: "Part B: Cloze passage",
    instructions: "Read the passage and choose the best option for each gap.",
    intro: "Part B of Section 1 is a cloze passage, as in 2017, 2020 and 2023.",
  },
  "spotting-errors": {
    label: "Part B: Spotting errors in context",
    instructions: "Each underlined part is numbered. Choose A (NO CHANGE) if it is correct, or the option that best replaces it.",
    intro: "Part B of Section 1 is spotting errors, as in most recent years.",
  },
};

function paper(s: PaperSpec): JaeMock {
  const b = PART_B[s.partB];
  return {
    slug: s.slug,
    title: s.title,
    intro: `A full paper in the same layout as recent JAE English papers: Section 1 Language Use, Section 2 Reading and Section 3 Writing. ${b.intro} Allow 2 hours if you want to practise under exam conditions. Each answer is checked with an explanation. There is no total score.`,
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
              passage: { text: s.s1a.text },
              type: "multiple_choice",
              items: s.s1a.items,
            },
          },
          {
            id: "s1b",
            unit: s.partB,
            label: b.label,
            marks: "15 marks, 1.5 marks each",
            exercise: { id: "s1b", title: b.label, instructions: b.instructions, passage: { title: s.s1b.title, text: s.s1b.text }, type: "multiple_choice", items: s.s1b.items },
          },
          {
            id: "s1c",
            unit: "joining-sentences",
            label: "Part C: Joining sentences",
            marks: "10 marks, 2 marks each",
            exercise: {
              id: "s1c",
              title: "Part C: Joining sentences",
              instructions: `These five pairs come from one paragraph about ${s.s1c.topic}. Choose the option that joins each pair correctly and logically.`,
              type: "multiple_choice",
              items: s.s1c.items,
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
            exercise: { id: "s2a", title: "Part A: Everyday English", instructions: "Read each sign or message and choose the best answer.", type: "multiple_choice", items: s.s2a },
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
              passage: { title: s.s2b.title, text: s.s2b.text },
              type: "multiple_choice",
              items: s.s2b.items,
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
              passage: { title: s.s2c.title, text: s.s2c.text },
              type: "multiple_choice",
              items: s.s2c.mc,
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
              instructions: `Complete the summary of ${s.s2c.summaryOf} of ${s.s2c.title} by copying ONE WORD from the passage into each gap.`,
              type: "sentence_completion",
              wordLimit: 1,
              items: s.s2c.summary,
            },
            open: s.s2c.open,
          },
        ],
      },
    ],
    topics: s.topics,
  };
}

const PAPER_2 = paper({
  slug: "paper-2",
  title: "Practice paper 2",
  partB: "cloze",
  s1a: {
    text:
      "Text 1: a conversation\nAmy: Have you finished the history project [1]?\nBen: Not yet. I [2] on it all morning, but there's still a lot to do.\nAmy: Do you want some help? I'm quite good [3] finding pictures.\n\n" +
      "Text 2: a notice\nLIBRARY NOTICE\nBooks must be returned [4] two weeks. Students who return books late will have to pay a small [5]. The library will be closed on Friday [6] the public holiday.\n\n" +
      "Text 3: an email\nDear Mr Lee,\nI am writing to ask [7] I could change the date of my oral exam. I have been chosen to represent the school in a swimming competition, [8] takes place on the same day. I would be very grateful if you [9] consider my request.\nYours sincerely,\nAlex Wong\n\n" +
      "Text 4: a social media post\nThe new café near our school is [10] busy that we had to wait 20 minutes for a table! The cakes were delicious, but the drinks were a bit [11] expensive for students. I'd still recommend [12] it a try.\n\n" +
      "Text 5: instructions\nHOW TO SIGN UP FOR SPORTS DAY\n1. Fill in the form and hand it [13] to your class teacher.\n2. Each student can take part in [14] more than three events.\n3. If you are ill on the day, bring a note [15] by a parent.",
    items: [
      gap(1, ["yet", "already", "still", "ever"], "A question about something not finished.", "Yet is used at the end of questions and negatives in the present perfect: Have you finished it yet?"),
      gap(2, ["have been working", "work", "am work", "had worked"], "All morning, up to now.", "An activity that has continued up to now uses the present perfect continuous: have been working."),
      gap(3, ["at", "in", "on", "for"], "Good ... doing something.", "The fixed pattern is good at + noun or -ing: good at finding."),
      gap(4, ["within", "during", "since", "among"], "No later than the end of a period.", "Within two weeks means before two weeks have passed."),
      gap(5, ["fine", "price", "cost", "fare"], "Money you pay as a punishment.", "A fine is money paid for breaking a rule. A fare is money for a journey."),
      gap(6, ["because of", "because", "although", "instead"], "A noun follows: the public holiday.", "Because of + noun gives a reason. Because needs a full clause after it."),
      gap(7, ["whether", "that", "what", "which"], "Ask + a yes/no idea: Can I change it?", "Whether introduces a yes/no question inside a sentence: ask whether I could."),
      gap(8, ["which", "who", "where", "what"], "It refers to the competition, after a comma.", "Use which for a thing after a comma. Who is for people, and what cannot start this kind of clause."),
      gap(9, ["could", "can", "will", "shall"], "I would be grateful if you ...", "A polite request with would uses could in the if part: if you could consider."),
      gap(10, ["so", "such", "too", "very"], "... busy that we had to wait.", "So + adjective + that shows a result. Such needs a noun: such a busy café."),
      gap(11, ["too", "enough", "so", "such"], "More than students want to pay.", "Too + adjective means more than is good or possible: too expensive."),
      gap(12, ["giving", "to give", "give", "gave"], "Recommend + verb.", "Recommend is followed by -ing: recommend giving it a try."),
      gap(13, ["in", "on", "up", "off"], "Give your work to the teacher.", "Hand something in means give it to the person who collects it."),
      gap(14, ["no", "none", "nor", "neither"], "... more than three: three is the limit.", "No more than means a maximum of: no more than three events."),
      gap(15, ["signed", "signing", "sign", "to sign"], "The note is signed by a parent: passive meaning.", "A past participle (signed) describes a note that someone has signed."),
    ],
  },
  s1b: {
    title: "Learning to cook",
    text:
      "Last summer my grandmother offered to teach me how to cook. At first I was not keen, [1] I had never even boiled an egg. However, she was so patient [2] I soon started to enjoy our lessons.\n" +
      "We began with simple dishes such as fried rice and soup. My grandmother never used a recipe book; [3], she measured everything by eye. She told me that cooking is not only about following instructions but also about [4] attention to taste and smell.\n" +
      "By the end of the summer, I could cook a full meal for my family [5] any help. My parents were surprised, and my younger brother, [6] is usually very fussy, asked for a second bowl.\n" +
      "Cooking has changed the way I think about food. I now check the labels on packets to see [7] much sugar and salt they contain. I also waste less, because I know how much [8] goes into every dish.\n" +
      "I am grateful to my grandmother for her time. Next year I hope to learn some of her more [9] dishes, so that one day I can pass [10] her recipes to my own children.",
    items: [
      gap(1, ["because", "so", "but", "unless"], "The second idea is the reason for the first.", "Because gives the reason: I was not keen because I had never cooked."),
      gap(2, ["that", "than", "as", "which"], "So patient ... I started to enjoy it.", "So + adjective + that shows a result."),
      gap(3, ["instead", "despite", "although", "otherwise"], "She did not use a book; she did something else.", "Instead (after a semicolon) introduces the alternative to what came before."),
      gap(4, ["paying", "paid", "pay", "to pay"], "After the preposition about.", "A verb after a preposition takes -ing: about paying attention."),
      gap(5, ["without", "except", "unless", "beside"], "No one helped me.", "Without + noun means not having it: without any help."),
      gap(6, ["who", "which", "whose", "whom"], "It refers to my brother and is the subject of is.", "Who is the subject pronoun for people."),
      gap(7, ["how", "what", "which", "so"], "... much sugar: a quantity.", "How much asks about an amount: to see how much sugar they contain."),
      gap(8, ["effort", "efforts", "effortless", "effortful"], "How much ... : an uncountable noun.", "How much is used with an uncountable noun, and effort is uncountable here."),
      gap(9, ["complicated", "complicate", "complication", "complicating"], "More ... dishes: an adjective.", "An adjective describes the dishes: more complicated dishes."),
      gap(10, ["on", "up", "off", "out"], "Give something to the next generation.", "Pass something on means give it to someone who comes after you."),
    ],
  },
  s1c: {
    topic: "a school recycling project",
    items: [
      q(
        "Our school started a recycling project last year. The aim was to reduce the amount of rubbish we produce.",
        [
          "Our school started a recycling project last year, the aim was to reduce the amount of rubbish we produce.",
          "Our school started a recycling project last year, which the aim was to reduce the amount of rubbish we produce.",
          "Our school started a recycling project last year in order to reduce the amount of rubbish we produce.",
          "Although our school started a recycling project last year, the aim was to reduce the amount of rubbish we produce.",
        ],
        "C",
        "The second sentence gives the purpose.",
        "In order to shows purpose. A is a comma splice, B misuses which, and although shows a contrast that is not there.",
      ),
      q(
        "Each classroom now has three bins. Students can sort their rubbish into paper, plastic and metal.",
        [
          "Each classroom now has three bins so that students can sort their rubbish into paper, plastic and metal.",
          "Each classroom now has three bins, students can sort their rubbish into paper, plastic and metal.",
          "Each classroom now has three bins unless students can sort their rubbish into paper, plastic and metal.",
          "Each classroom now has three bins, which students they can sort their rubbish into paper, plastic and metal.",
        ],
        "A",
        "Why are there three bins?",
        "So that + can shows purpose. B is a comma splice, unless changes the meaning, and D has an extra they.",
      ),
      q(
        "The project was difficult at first. Many students forgot to sort their rubbish.",
        [
          "The project was difficult at first, so that many students forgot to sort their rubbish.",
          "The project was difficult at first, many students forgot to sort their rubbish.",
          "Despite the project was difficult at first, many students forgot to sort their rubbish.",
          "The project was difficult at first because many students forgot to sort their rubbish.",
        ],
        "D",
        "Which fact explains the other?",
        "Students forgetting is the reason it was difficult, so because fits. So that is for purpose, B is a comma splice, and despite cannot take a clause.",
      ),
      q(
        "The student council made colourful posters. The posters reminded everyone which bin to use.",
        [
          "The student council made colourful posters, they reminded everyone which bin to use.",
          "The student council made colourful posters which reminded everyone which bin to use.",
          "The student council made colourful posters, which they reminded everyone which bin to use.",
          "The student council made colourful posters, but they reminded everyone which bin to use.",
        ],
        "B",
        "Use a relative clause for the posters.",
        "Which replaces the posters and is the subject of reminded. A is a comma splice, C has an extra they, and but shows a false contrast.",
      ),
      q(
        "The project has been running for a year. The amount of rubbish has fallen by a third.",
        [
          "Since the project started a year ago, the amount of rubbish has fallen by a third.",
          "The project has been running for a year, the amount of rubbish has fallen by a third.",
          "Although the project has been running for a year, the amount of rubbish has fallen by a third.",
          "Running for a year, the amount of rubbish has fallen by a third.",
        ],
        "A",
        "Show the time link between the two facts.",
        "Since + a past point shows the change from then until now. B is a comma splice, although is a false contrast, and in D the rubbish seems to be running.",
      ),
    ],
  },
  s2a: [
    q("PLEASE DO NOT FEED THE BIRDS\nBread makes them ill.\n\nWhat does the sign ask you to do?", ["Give the birds bread only", "Feed the birds in the morning", "Buy bird food from the shop", "Not give the birds any food"], "D", "Do not feed.", "The sign asks people not to feed the birds, because bread makes them ill."),
    q("Mum, I'll be home late tonight. Basketball practice finishes at 7, not 6. Don't wait for me for dinner.\n\nWhy will the writer be late?", ["Practice finishes an hour later than usual.", "He is having dinner with friends.", "Practice has been cancelled.", "He missed the bus."], "A", "7, not 6.", "Practice ends at 7 instead of 6, one hour later."),
    q("STAFF ONLY BEYOND THIS POINT\n\nWho can go past this sign?", ["Anyone", "Visitors with a ticket", "People who work there", "Children with an adult"], "C", "Staff means the people employed there.", "Only staff, the people who work there, may go further."),
    q("Take two tablets three times a day after meals. Do not take more than six tablets in 24 hours.\n\nWhich is correct?", ["Take the tablets before eating.", "Take two tablets after breakfast, lunch and dinner.", "Take six tablets at one time.", "Take one tablet every hour."], "B", "Two tablets, three times, after meals.", "Two tablets after each of three meals is six a day, the maximum."),
    q("SWIMMING POOL\nClosed for cleaning 12:00 to 14:00 daily.\n\nYou arrive at 13:00. What should you do?", ["Wait an hour or come back later", "Swim in the shallow end", "Ask for a cleaning job", "Come back tomorrow at 13:00"], "A", "When does it open again?", "The pool reopens at 14:00, an hour after you arrive. Tomorrow at 13:00 it will be closed again."),
  ],
  s2b: {
    title: "The return of the paper notebook",
    text:
      "(1) A few years ago, many people predicted that paper notebooks would soon disappear from classrooms. Laptops and tablets were faster, lighter to carry than a pile of books, and could store everything in one place. Yet in many schools and universities, students are picking up pens again.\n" +
      "(2) One reason is research on note-taking. In several studies, students who took notes by hand remembered the ideas from a lecture better than those who typed. Because handwriting is slower, students cannot copy every word. Instead, they have to listen, decide what is important and put it in their own words, and this extra thinking helps them learn.\n" +
      "(3) Distraction is another factor. A laptop gives students access to messages, games and videos, and even a quick look at a notification can break their concentration. A paper notebook offers nothing except the page.\n" +
      "(4) This does not mean that technology has no place in learning. Digital notes are easy to search, share and back up, and some students with learning difficulties find typing much easier. Many teachers now suggest a mix: handwritten notes in class, then a typed summary at home.\n" +
      "(5) The paper notebook, it seems, is not a thing of the past after all.",
    items: [
      q("What did many people predict a few years ago?", ["Schools would ban laptops.", "Students would write more by hand.", "Paper notebooks would disappear from classrooms.", "Tablets would become too expensive."], "C", "Paragraph 1, first sentence.", "Many people predicted that paper notebooks would soon disappear from classrooms."),
      q("According to paragraph 2, why does taking notes by hand help students learn?", ["They must choose the key ideas and use their own words.", "They can copy every word the teacher says.", "Their handwriting improves.", "It is faster than typing."], "A", "Because handwriting is slower ...", "Students cannot copy everything, so they decide what is important and put it in their own words."),
      q("The word \"notification\" in paragraph 3 refers to", ["a note written by a teacher", "a page in a notebook", "a test result", "a message that appears on a screen"], "D", "It is something on a laptop that breaks concentration.", "A notification is an alert or message that appears on a device."),
      q("Which advantage of digital notes is given in paragraph 4?", ["They help students remember more.", "They are easy to search and share.", "They stop distractions.", "They are cheaper than paper."], "B", "Digital notes are easy to ...", "Paragraph 4 says digital notes are easy to search, share and back up."),
      q("What is the writer's main point?", ["Technology should be banned from schools.", "Handwriting is always better than typing.", "Paper notebooks still have value alongside technology.", "Students are lazier than they used to be."], "C", "Read paragraphs 4 and 5 together.", "The writer shows that paper notebooks are still useful, while technology also has a place."),
    ],
  },
  s2c: {
    title: "Farms in the sky",
    text:
      "(1) By 2050, around two out of every three people in the world are expected to live in cities. Feeding them will be a challenge. Most food is grown far away in the countryside and then transported, often over thousands of kilometres, to city shops. This uses large amounts of fuel, and fruit and vegetables can lose freshness and flavour on the way.\n" +
      "(2) One idea that has attracted attention is the vertical farm. Instead of spreading crops across a wide field, a vertical farm grows them in stacked layers inside a building, sometimes an old warehouse or factory. The plants grow under LED lights rather than sunlight, and their roots sit in water containing nutrients instead of soil. Sensors control the temperature and humidity, so crops can be harvested all year round, whatever the weather outside.\n" +
      "(3) Supporters point to several advantages. Because the plants are grown indoors, farmers do not need pesticides to protect them from insects. The water is collected and reused, so a vertical farm can use far less water than a traditional farm. And because the farms are inside cities, vegetables can reach customers within hours of being picked.\n" +
      "(4) However, vertical farms also have serious weaknesses. The biggest is energy. Sunlight is free, but LED lights and climate control systems use a great deal of electricity, and in many places this still comes from burning coal or gas. Building a farm is also expensive, which is why most vertical farms grow leafy greens and herbs that grow quickly and sell at high prices. Staple crops such as rice and wheat need too much space and light to be grown this way at a reasonable cost.\n" +
      "(5) In recent years, several well-known vertical farming companies have closed after failing to make a profit. Critics argue that the industry promised too much, too soon. Others believe the technology simply needs time: as LED lights become more efficient and renewable energy becomes cheaper, the costs should fall.\n" +
      "(6) For now, vertical farms are unlikely to replace traditional agriculture. But in crowded cities with little farmland, they may become one useful part of a wider plan to make food supplies more secure.",
    mc: [
      q("According to paragraph 1, what is one problem with transporting food over long distances?", ["Fruit and vegetables can become less fresh.", "Cities have too many shops.", "Farmers earn less money.", "Most food is grown in cities."], "A", "Read the last sentence of paragraph 1.", "Paragraph 1 says fruit and vegetables can lose freshness and flavour on the way."),
      q("Which of these is NOT mentioned in paragraph 2 as a feature of vertical farms?", ["Plants grow under LED lights.", "Crops grow in stacked layers.", "Sensors control the conditions.", "Soil is brought in from the countryside."], "D", "Check each option against paragraph 2.", "Paragraph 2 says the roots sit in water instead of soil."),
      q("According to paragraph 4, why do most vertical farms grow leafy greens and herbs?", ["They need less light than rice.", "Customers in cities do not eat rice.", "They grow quickly and sell at high prices.", "They need pesticides."], "C", "Building a farm is expensive, which is why ...", "Farms are expensive to build, so they grow crops that grow quickly and sell at high prices."),
    ],
    summaryOf: "paragraphs 3 and 4",
    summary: [
      word("Crops grown indoors do not need", "to protect them from insects.", ["pesticides"], "A plural noun in paragraph 3.", "Paragraph 3: farmers do not need pesticides to protect them from insects."),
      word("Water is collected and", ", so less of it is used.", ["reused"], "A past participle in paragraph 3.", "Paragraph 3: the water is collected and reused."),
      word("The biggest weakness of vertical farms is", ".", ["energy"], "Paragraph 4, second sentence.", "Paragraph 4: The biggest is energy."),
      word("Lights and climate control use a great deal of", ".", ["electricity"], "What do LED lights use?", "Paragraph 4: use a great deal of electricity."),
      word("Rice and wheat need too much space and", "to be grown this way cheaply.", ["light"], "The last sentence of paragraph 4.", "Paragraph 4: need too much space and light."),
    ],
    open: [
      {
        prompt: "Part 3, question 1 (4 marks): using information from the passage, explain TWO advantages of vertical farms.",
        model: "First, because the plants are grown indoors, farmers do not need to use chemicals to protect them from insects. Second, vertical farms are inside cities, so vegetables can reach shops within a few hours of being picked and stay fresh.",
        check: ["You give two separate points from paragraph 3 (no pesticides, less water, or fresh food quickly).", "You answer in full sentences in your own words."],
      },
      {
        prompt: "Part 3, question 2 (4 marks): do you think vertical farms would be a good idea for your city? Explain why or why not.",
        model: "I think a small number of vertical farms would be a good idea for Macao. The city has very little farmland and imports most of its vegetables, so growing some greens locally would mean fresher food. However, electricity is expensive, so I would only support them if they used renewable energy.",
        check: ["You give a clear view.", "You give reasons linked to your own city.", "You may use the weaknesses in paragraphs 4 and 5 to balance your answer."],
      },
    ],
  },
  topics: [
    "Some people think students should wear school uniforms, while others think they should be free to wear what they like. What is your opinion?",
    "Describe a festival or celebration that is important to you, and explain why it is meaningful.",
    "What suggestions can you give to help students at your school spend less time on screens?",
  ],
});

const PAPER_3 = paper({
  slug: "paper-3",
  title: "Practice paper 3",
  partB: "spotting-errors",
  s1a: {
    text:
      "Text 1: a conversation\nMia: Did you watch the football match [1] night?\nLeo: No, I [2] my homework when it started, so I missed it.\nMia: What a pity! It was the [3] match of the season.\n\n" +
      "Text 2: a notice\nNOTICE TO ALL RESIDENTS\nThe lift [4] repaired on Tuesday morning. During this time, residents [5] use the stairs. We apologise [6] any inconvenience.\n\n" +
      "Text 3: an email\nHi Sam,\nThanks for inviting me to your party. I'd love to come, but I'm not sure [7] I'll get there on time. My piano lesson doesn't finish [8] six o'clock. Could you send me your address so I can find your flat [9]?\nSee you soon,\nJess\n\n" +
      "Text 4: a film review\nI [10] this film last weekend with my sister. The story was interesting, but it was much [11] than I expected: nearly three hours! Still, if you enjoy action films, you [12] love it.\n\n" +
      "Text 5: rules\nSCIENCE LAB RULES\n1. Wear safety glasses at all times [13] you are in the lab.\n2. Never eat or drink in the lab, [14] it is dangerous.\n3. Report any broken equipment to the teacher [15].",
    items: [
      gap(1, ["last", "yesterday", "past", "previous"], "The night before today.", "Last night is the fixed phrase. We say yesterday evening, but not yesterday night."),
      gap(2, ["was doing", "did", "am doing", "have done"], "An action in progress when the match started.", "The past continuous (was doing) is for an action in progress when something else happened."),
      gap(3, ["best", "better", "good", "well"], "The ... match of the season: one compared with all.", "The + superlative compares one with a whole group: the best match of the season."),
      gap(4, ["will be", "will", "is being", "has"], "A future plan, and the lift does not repair itself.", "The future passive will be repaired fits a fixed time in the future."),
      gap(5, ["should", "should to", "ought", "must to"], "A modal verb, followed by use.", "Should is followed by the base form. Ought needs to, and must and should never take to."),
      gap(6, ["for", "about", "of", "to"], "Apologise ... something.", "The pattern is apologise for something."),
      gap(7, ["if", "so", "unless", "because"], "Not sure + a yes/no idea.", "If (or whether) introduces a yes/no idea after not sure."),
      gap(8, ["until", "by", "since", "for"], "The lesson continues up to six and ends then.", "Not ... until shows when something finally happens: it doesn't finish until six."),
      gap(9, ["easily", "easy", "ease", "easier"], "It describes how I find the flat.", "An adverb describes the verb find: find it easily."),
      gap(10, ["saw", "have seen", "see", "had seen"], "Last weekend: a finished time.", "A finished past time needs the past simple: saw."),
      gap(11, ["longer", "long", "longest", "more long"], "Much ... than: a comparison.", "Much + comparative + than. The comparative of long is longer."),
      gap(12, ["will", "would", "had", "did"], "If you enjoy ..., you ... love it: a real possibility.", "The first conditional uses if + present, will + verb."),
      gap(13, ["while", "during", "for", "since"], "A clause follows: you are in the lab.", "While takes a clause. During needs a noun, such as during the lesson."),
      gap(14, ["as", "so", "but", "or"], "It is dangerous: a reason.", "As gives a reason, like because."),
      gap(15, ["immediately", "immediate", "immediacy", "immediateness"], "It describes when you report it.", "An adverb (immediately) describes the verb report."),
    ],
  },
  s1b: {
    title: "My first part-time job",
    text:
      "Last summer I [[1|work]] as a waiter in a small restaurant near Senado Square. I had never had a job before, so I was [[2|nervous]] on my first day. The manager showed me how to set the tables, take orders and [[3|carrying]] plates without dropping them.\n" +
      "There [[4|was]] always lots of customers at lunchtime, and some of them were not very patient. One day, a man complained that his soup was [[5|too much]] cold. I apologised and brought him [[6|other]] bowl. He smiled and said it was the best soup he [[7|had ever tasted]].\n" +
      "By the end of the summer, I had saved enough money [[8|for buying]] a new laptop. More importantly, I learned that every job, [[9|however]] small, deserves respect. I would recommend [[10|to get]] a part-time job to any student who wants to become more independent.",
    items: [
      q("1: work", ["NO CHANGE", "worked", "have worked", "working"], "B", "Last summer.", "A finished past time needs the past simple: worked."),
      q("2: nervous", ["NO CHANGE", "nervously", "nerve", "nervousness"], "A", "After was, describing how I felt.", "An adjective follows be to describe a feeling, so nervous is correct."),
      q("3: carrying", ["NO CHANGE", "carry", "carried", "to carrying"], "B", "Set, take and ... : the list should match.", "The three verbs after how to must be parallel: set, take and carry."),
      q("4: was", ["NO CHANGE", "were", "is", "has been"], "B", "Lots of customers: singular or plural?", "There + be agrees with the noun after it. Customers is plural, so were."),
      q("5: too much", ["NO CHANGE", "too", "so much", "very much"], "B", "Before an adjective (cold).", "Too + adjective: too cold. Too much is used before a noun, such as too much salt."),
      q("6: other", ["NO CHANGE", "another", "others", "the others"], "B", "One more bowl, singular.", "Another means one more: another bowl. Other cannot stand alone before a singular noun."),
      q("7: had ever tasted", ["NO CHANGE", "has ever tasted", "ever tasted", "was ever tasting"], "A", "He said it in the past about all his life before then.", "Reported speech after said moves the present perfect back to the past perfect: had ever tasted."),
      q("8: for buying", ["NO CHANGE", "to buy", "buy", "for buy"], "B", "Enough money ... : the pattern.", "Enough + noun + to + verb: enough money to buy."),
      q("9: however", ["NO CHANGE", "whatever", "although", "even"], "A", "No matter how small.", "However + adjective means no matter how: however small, so it is correct."),
      q("10: to get", ["NO CHANGE", "getting", "get", "got"], "B", "Recommend + verb.", "Recommend is followed by -ing: recommend getting a job."),
    ],
  },
  s1c: {
    topic: "a class trip to a science museum",
    items: [
      q(
        "Our class visited the science museum last month. We wanted to learn more about space.",
        [
          "Our class visited the science museum last month to learn more about space.",
          "Our class visited the science museum last month, we wanted to learn more about space.",
          "Our class visited the science museum last month, so that we wanted to learn more about space.",
          "Unless our class visited the science museum last month, we wanted to learn more about space.",
        ],
        "A",
        "Why did they go?",
        "To + verb shows purpose. B is a comma splice, so that does not go with wanted, and unless makes no sense.",
      ),
      q(
        "The planetarium show lasted forty minutes. It explained how stars are born.",
        [
          "The planetarium show lasted forty minutes, it explained how stars are born.",
          "The planetarium show lasted forty minutes, that explained how stars are born.",
          "The planetarium show, which lasted forty minutes, explained how stars are born.",
          "Although the planetarium show lasted forty minutes, it explained how stars are born.",
        ],
        "C",
        "Add the length of the show as extra information.",
        "A non-defining clause (which lasted ...) adds extra information. A is a comma splice, that cannot follow a comma, and although is a false contrast.",
      ),
      q(
        "The museum was very crowded. We managed to see every exhibition.",
        [
          "Because the museum was very crowded, we managed to see every exhibition.",
          "Although the museum was very crowded, we managed to see every exhibition.",
          "The museum was very crowded, we managed to see every exhibition.",
          "Despite the museum was very crowded, we managed to see every exhibition.",
        ],
        "B",
        "Is the second fact expected or surprising?",
        "Seeing everything is surprising in a crowded museum, so although fits. Because is illogical, C is a comma splice, and despite cannot take a clause.",
      ),
      q(
        "Our guide was a university student. Her knowledge of astronomy impressed everyone.",
        [
          "Our guide was a university student who her knowledge of astronomy impressed everyone.",
          "Our guide was a university student, her knowledge of astronomy impressed everyone.",
          "Our guide was a university student which knowledge of astronomy impressed everyone.",
          "Our guide was a university student whose knowledge of astronomy impressed everyone.",
        ],
        "D",
        "The knowledge belongs to the student.",
        "Whose shows possession: a student whose knowledge. A repeats her, B is a comma splice, and which is not possessive.",
      ),
      q(
        "We returned to school. We wrote a report about what we had learned.",
        [
          "After returning to school, a report was written about what we had learned.",
          "We returned to school, we wrote a report about what we had learned.",
          "After returning to school, we wrote a report about what we had learned.",
          "We returned to school, but we wrote a report about what we had learned.",
        ],
        "C",
        "Who returned? That person must come right after the comma.",
        "After returning ... must be followed by the people who returned: we. In A the report seems to return, B is a comma splice, and but is a false contrast.",
      ),
    ],
  },
  s2a: [
    q("PLATFORM 2\nThe 10:15 train to the airport is delayed by 25 minutes.\n\nWhat time will the train leave?", ["10:15", "10:40", "10:25", "10:50"], "B", "Add 25 minutes.", "10:15 plus 25 minutes is 10:40."),
    q("OUT OF ORDER\nPlease use the machine on the second floor.\n\nWhat does the sign mean?", ["The machine is new.", "The second floor is closed.", "You must queue in order.", "This machine is not working."], "D", "Out of order means broken.", "Out of order means the machine is not working, so use another one."),
    q("Dear parents, Friday's school trip has been moved to next Monday because of the typhoon warning. Students should still bring a packed lunch.\n\nWhat has changed?", ["The date of the trip", "The place of the trip", "The lunch arrangements", "Nothing: the trip is cancelled"], "A", "Moved to next Monday.", "The trip is moved from Friday to Monday. Lunch is the same."),
    q("BUY TWO, GET ONE FREE on all notebooks. Each notebook costs $20.\n\nHow much do you pay for three notebooks?", ["$20", "$60", "$40", "$30"], "C", "You pay for two of the three.", "You pay for two notebooks ($40) and get the third free."),
    q("Dogs must be kept on a lead in this park.\n\nWhat must dog owners do?", ["Leave their dogs outside the park", "Let their dogs run freely", "Carry their dogs", "Hold their dogs with a lead at all times"], "D", "A lead is a strap attached to a dog's collar.", "Owners must keep their dogs on a lead, not let them run free."),
  ],
  s2b: {
    title: "Why do we put things off?",
    text:
      "(1) Almost everyone has left a task until the last minute. You plan to start your essay early, but somehow you tidy your desk, check your phone and make a snack instead. This habit is called procrastination, and it is often blamed on laziness.\n" +
      "(2) Psychologists, however, say that laziness is rarely the real cause. Lazy people do not want to do anything, but people who procrastinate are often very busy, just not with the task they should be doing. Research suggests that procrastination is more about feelings than about time. When a task makes us feel bored, anxious or unsure of ourselves, we avoid it to escape those feelings for a while.\n" +
      "(3) The problem is that the relief does not last. As the deadline gets closer, the stress grows, and the work is often done in a hurry. Students who procrastinate regularly tend to get lower marks and report higher levels of stress.\n" +
      "(4) Fortunately, there are ways to break the habit. One is to make the first step very small: instead of \"write my essay\", the goal becomes \"write one sentence\". Starting is usually the hardest part, and once people begin, they often continue. Another is to be kind to yourself. In one study, students who forgave themselves for putting off revision for one test were less likely to do the same for the next.\n" +
      "(5) So next time you find yourself cleaning your room instead of studying, remember: it is not about being lazy, and a tiny first step may be all you need.",
    items: [
      q("According to paragraph 1, procrastination is often blamed on", ["stress", "phones", "teachers", "laziness"], "D", "The last sentence of paragraph 1.", "Paragraph 1 says it is often blamed on laziness, which paragraph 2 then questions."),
      q("According to paragraph 2, how are people who procrastinate different from lazy people?", ["They get better marks.", "They are often busy, but with other things.", "They do not want to do anything.", "They feel less anxious."], "B", "Lazy people do not want to do anything, but ...", "People who procrastinate are often busy, just not with the task they should be doing."),
      q("According to research, why do people avoid some tasks?", ["To escape unpleasant feelings", "Because they have too much time", "Because the tasks are too easy", "To annoy their teachers"], "A", "Procrastination is more about feelings than about time.", "We avoid tasks that make us feel bored, anxious or unsure, to escape those feelings."),
      q("The word \"relief\" in paragraph 3 is closest in meaning to", ["worry", "energy", "comfort", "delay"], "C", "How do you feel when you escape something unpleasant?", "Relief is the good feeling when something unpleasant stops: comfort."),
      q("Which piece of advice is given in paragraph 4?", ["Work late at night.", "Make the first step very small.", "Punish yourself for being late.", "Give your phone to a parent."], "B", "Write one sentence.", "Paragraph 4 suggests making the first step very small, and being kind to yourself."),
    ],
  },
  s2c: {
    title: "The rise and fall of shared bikes",
    text:
      "(1) In the mid-2010s, a new kind of transport appeared on the streets of many Chinese cities: dockless bike-sharing. Unlike older schemes, which required users to collect and return bicycles at fixed stations, the new bikes could be unlocked with a smartphone app and left almost anywhere. The idea spread quickly to other countries, and within a few years millions of brightly coloured bicycles filled pavements from Beijing to London.\n" +
      "(2) For users, the attraction was obvious. A short ride cost very little, and there was no need to buy, store or repair a bicycle. Commuters used the bikes to cover the \"last kilometre\" between a metro station and their office, a journey that is often too long to walk but too short for a taxi. City governments welcomed the scheme too, hoping it would reduce traffic jams and air pollution.\n" +
      "(3) But the boom soon created problems of its own. Companies competing for customers flooded cities with far more bicycles than were needed. Thousands were parked carelessly, blocking pavements and entrances, while others were vandalised or thrown into rivers. In some cities, huge \"bicycle graveyards\" appeared, where unwanted bikes were piled up in empty fields.\n" +
      "(4) Many of the companies had grown too fast. They relied on money from investors rather than on income from riders, and when that money ran out, several of them went out of business. Some customers lost the deposits they had paid when they signed up.\n" +
      "(5) Today, the industry is smaller and more carefully controlled. Many cities limit the number of bikes each company can operate and require users to park in marked areas, with fines for those who do not. The bikes themselves are stronger and easier to track.\n" +
      "(6) The story of bike-sharing shows that a good idea is not enough on its own. For a new service to succeed in the long term, it needs sensible rules, a realistic business plan and users who treat shared property with respect.",
    mc: [
      q("How were the new bikes different from older bike-sharing schemes?", ["They were more expensive.", "They did not have to be returned to a fixed station.", "They were only for tourists.", "They had no locks."], "B", "Unlike older schemes ...", "Older schemes used fixed stations, but the new bikes could be left almost anywhere."),
      q("What is the \"last kilometre\" in paragraph 2?", ["The final part of a bicycle race", "A route used only by taxis", "The distance between two metro stations", "The short trip between a station and where a person is going"], "D", "Between a metro station and their office.", "It is the short journey from the station to the final destination, too far to walk but too short for a taxi."),
      q("According to paragraph 4, why did several companies go out of business?", ["They depended on investors' money, which ran out.", "Riders refused to pay deposits.", "Governments banned their bikes.", "Their bikes cost too much to build."], "A", "They relied on money from investors ...", "The companies relied on investors rather than riders, and failed when that money ran out."),
    ],
    summaryOf: "paragraphs 3 and 5",
    summary: [
      word("Companies put far too many bikes on the streets because they were", "for customers.", ["competing"], "An -ing verb in paragraph 3.", "Paragraph 3: companies competing for customers flooded cities."),
      word("Some bikes were damaged, or", ", by members of the public.", ["vandalised", "vandalized"], "A past participle in paragraph 3.", "Paragraph 3: others were vandalised or thrown into rivers."),
      word("Unwanted bikes were piled up in empty", ".", ["fields"], "The last sentence of paragraph 3.", "Paragraph 3: piled up in empty fields."),
      word("Today, users who do not park in marked areas have to pay", ".", ["fines"], "A plural noun in paragraph 5.", "Paragraph 5: with fines for those who do not."),
      word("Modern bikes are stronger and easier to", ".", ["track"], "The last sentence of paragraph 5.", "Paragraph 5: stronger and easier to track."),
    ],
    open: [
      {
        prompt: "Part 3, question 1 (4 marks): using information from the passage, explain TWO problems that the bike-sharing boom caused for cities.",
        model: "First, there were far more bikes than people needed, and many were left in the wrong places, so they blocked pavements and doorways. Second, a lot of bikes were damaged or thrown away, and some cities ended up with large piles of unwanted bicycles.",
        check: ["You give two separate problems from paragraph 3.", "You answer in full sentences in your own words."],
      },
      {
        prompt: "Part 3, question 2 (4 marks): would you use a bike-sharing service where you live? Explain why or why not.",
        model: "I probably would not use one very often in Macao. The streets in the old town are narrow and hilly, and pavements are already crowded, so riding there would be difficult. However, I might use shared bikes for fun along the coast in Taipa or Coloane, where there are cycle paths.",
        check: ["You give a clear answer.", "You give reasons linked to where you live.", "You may refer to ideas from the passage, such as parking rules."],
      },
    ],
  },
  topics: [
    "Some people believe that homework should be banned in secondary schools. Do you agree or disagree?",
    "Compare and contrast shopping online with shopping in a shop.",
    "Your school wants to help students become healthier. What suggestions can you give?",
  ],
});

const PAPER_4 = paper({
  slug: "paper-4",
  title: "Practice paper 4",
  partB: "cloze",
  s1a: {
    text:
      "Text 1: a conversation\nJo: Excuse me, could you tell me [1] the nearest post office is?\nMan: Sure. Go straight [2] and turn left at the traffic lights.\nJo: Thanks. Is it [3] far to walk?\nMan: Not at all. It's about five minutes.\n\n" +
      "Text 2: a notice\nSCHOOL CANTEEN\nFrom next Monday, the canteen [4] at 7:30 instead of 8:00. Students [5] bring their own cups will get a discount on hot drinks. Thank you for helping us [6] plastic waste.\n\n" +
      "Text 3: a message\nHi Nina, I'm so sorry I missed your concert. I [7] a terrible cold all week. My brother said you played [8]! Let me know when your [9] concert is, and I'll be there.\n\n" +
      "Text 4: a blog post\nI've lived in Macao [10] I was born. My favourite place is Coloane, [11] I often go cycling with my dad. It's much [12] than the city centre, and the air feels cleaner.\n\n" +
      "Text 5: instructions\nHOW TO BORROW A SCHOOL LAPTOP\n1. Show your student card [13] the IT office.\n2. Laptops cannot be taken [14] the school building.\n3. You are responsible [15] any damage.",
    items: [
      gap(1, ["where", "what", "which", "how"], "Asking about a place.", "Where asks about a place: tell me where the post office is."),
      gap(2, ["ahead", "forward to", "on to", "along to"], "Go straight ... : keep going in the same direction.", "Go straight ahead is the fixed phrase for directions."),
      gap(3, ["too", "enough", "such", "very much"], "Is it more than is comfortable to walk?", "Too + adjective + to + verb: too far to walk."),
      gap(4, ["will open", "opens to", "opened", "has opened"], "From next Monday: the future.", "Will + verb describes a future change: will open."),
      gap(5, ["who", "which", "whose", "what"], "It refers to students, the subject of bring.", "Who is the subject pronoun for people."),
      gap(6, ["reduce", "reducing to", "reduced", "reduces"], "Help someone ... something.", "Help + person + base form: help us reduce."),
      gap(7, ["have had", "had have", "am having", "have"], "All week, up to now.", "The present perfect (have had) links a period of time to now."),
      gap(8, ["beautifully", "beautiful", "beauty", "beautify"], "It describes how you played.", "An adverb (beautifully) describes the verb played."),
      gap(9, ["next", "last", "latest", "later"], "A concert that has not happened yet.", "Next means the one after this one, in the future."),
      gap(10, ["since", "for", "from", "when"], "I was born: a point in the past.", "Present perfect + since + a starting point: since I was born."),
      gap(11, ["where", "which", "that", "when"], "Coloane is a place, and I go cycling there.", "Where introduces a clause about a place: Coloane, where I go cycling."),
      gap(12, ["quieter", "quiet", "quietest", "more quiet"], "Much ... than: a comparison.", "Much + comparative + than. The comparative of quiet is quieter."),
      gap(13, ["at", "on", "to", "for"], "Show it ... the office: at a place.", "At is used for a place where something happens: at the IT office."),
      gap(14, ["out of", "off", "away", "far"], "Leave the inside of the building.", "Out of + a place means leaving it: taken out of the building."),
      gap(15, ["for", "of", "to", "with"], "Responsible ... something.", "The pattern is responsible for something."),
    ],
  },
  s1b: {
    title: "The power of a walk",
    text:
      "Walking is one of the simplest forms of exercise. It costs nothing, needs no special equipment and can be done [1] anywhere. Doctors recommend that adults walk for at least 30 minutes a day, [2] many people find this difficult to manage.\n" +
      "Research has shown that regular walking can lower blood pressure and improve sleep. It is also good for the mind. People who walk in parks or along the sea often feel [3] stressed than those who walk along busy roads.\n" +
      "One reason walking is so effective is that it is easy to [4] into daily life. Instead of taking the bus for one or two stops, you can get off early and walk the rest of the way. Taking the stairs [5] of the lift is another simple change.\n" +
      "Some people find it hard to stay motivated. Walking with a friend can help, [6] it makes the time pass more quickly. Others use apps that [7] how many steps they take.\n" +
      "Of course, walking alone will not make someone completely fit. However, for people who [8] exercise, it is an excellent way to start. The most important thing is not how fast you walk, [9] how often. As the saying goes, every journey begins [10] a single step.",
    items: [
      gap(1, ["almost", "most", "mostly", "nearly all"], "Nearly any place.", "Almost goes before anywhere, everyone and always. Most and mostly do not."),
      gap(2, ["but", "so", "because", "or"], "Doctors recommend it, yet people find it hard.", "But shows a contrast between the advice and what people do."),
      gap(3, ["less", "fewer", "least", "little"], "... stressed than: a comparison with an adjective.", "Less + adjective + than. Fewer is used with plural nouns."),
      gap(4, ["fit", "fits", "fitting", "fitted"], "Easy to ... : base form after to.", "After to, use the base form: easy to fit into daily life."),
      gap(5, ["instead", "rather", "except", "despite"], "... of the lift: in place of it.", "Instead of means in place of: the stairs instead of the lift."),
      gap(6, ["as", "although", "unless", "so that"], "Why does it help? A reason follows.", "As introduces a reason, like because."),
      gap(7, ["count", "counts", "counting", "to count"], "Apps that ... : the verb agrees with apps.", "Apps is plural, so the verb is count."),
      gap(8, ["rarely", "rare", "rarer", "rarest"], "It describes how often they exercise.", "An adverb (rarely) describes the verb exercise. Rare, rarer and rarest are adjectives."),
      gap(9, ["but", "and", "or", "so"], "Not ... , ... : the pattern.", "Not A but B shows which thing matters: not how fast but how often."),
      gap(10, ["with", "by", "from", "at"], "Begin ... something.", "The phrase is begin with something."),
    ],
  },
  s1c: {
    topic: "a typhoon",
    items: [
      q(
        "A typhoon hit Macao last September. Schools were closed for two days.",
        [
          "A typhoon hit Macao last September, schools were closed for two days.",
          "When a typhoon hit Macao last September, schools were closed for two days.",
          "A typhoon hit Macao last September, which schools were closed for two days.",
          "Although a typhoon hit Macao last September, schools were closed for two days.",
        ],
        "B",
        "Show the time link.",
        "When joins the event and its result in time. A is a comma splice, C misuses which, and although is a false contrast.",
      ),
      q(
        "The wind was very strong. Several trees fell onto the roads.",
        [
          "The wind was such strong that several trees fell onto the roads.",
          "The wind was very strong that several trees fell onto the roads.",
          "The wind was too strong, several trees fell onto the roads.",
          "The wind was so strong that several trees fell onto the roads.",
        ],
        "D",
        "Show cause and result in one sentence.",
        "So + adjective + that shows a result. Such needs a noun, very cannot be followed by that, and C is a comma splice.",
      ),
      q(
        "My family stayed at home. We played board games by candlelight.",
        [
          "My family stayed at home, we played board games by candlelight.",
          "My family stayed at home unless we played board games by candlelight.",
          "My family stayed at home and played board games by candlelight.",
          "My family, who stayed at home, we played board games by candlelight.",
        ],
        "C",
        "The same people did both things.",
        "With the same subject, and can join the two verbs. A is a comma splice, unless changes the meaning, and D has two subjects.",
      ),
      q(
        "The electricity came back the next morning. Many shops were still closed.",
        [
          "Although the electricity came back the next morning, many shops were still closed.",
          "Because the electricity came back the next morning, many shops were still closed.",
          "The electricity came back the next morning, many shops were still closed.",
          "Despite the electricity came back the next morning, many shops were still closed.",
        ],
        "A",
        "Is the second fact expected?",
        "Shops staying closed is a contrast, so although fits. Because is illogical, C is a comma splice, and despite cannot take a clause.",
      ),
      q(
        "Hundreds of volunteers helped to clear the streets. The city returned to normal within a week.",
        [
          "Hundreds of volunteers helped to clear the streets, the city returned to normal within a week.",
          "Thanks to the hundreds of volunteers who helped to clear the streets, the city returned to normal within a week.",
          "Hundreds of volunteers helped to clear the streets, so that the city returned to normal within a week.",
          "Helping to clear the streets, the city returned to normal within a week.",
        ],
        "B",
        "The volunteers' work caused the result.",
        "Thanks to shows a good cause. A is a comma splice, so that shows purpose not result, and in D the city seems to clear the streets.",
      ),
    ],
  },
  s2a: [
    q("KEEP THIS DOOR CLOSED\nAir-conditioning in use.\n\nWhy should the door stay closed?", ["The room is private.", "It is a fire door.", "To keep the cool air inside", "The room is being cleaned."], "C", "Read the second line.", "The air-conditioning is on, so the door stays closed to keep the cool air in."),
    q("Hi! The 7 pm show was sold out, so I got two tickets for 9:30 instead. Is that OK?\n\nWhat does the writer want to know?", ["If the later time is acceptable", "Where to buy tickets", "Which film to see", "If the cinema is open"], "A", "Is that OK?", "The writer asks whether the 9:30 show is acceptable."),
    q("EXACT FARE ONLY. NO CHANGE GIVEN.\n(a sign on a bus)\n\nWhat does it mean?", ["The bus route will not change.", "You can pay by card.", "The price has gone up.", "Pay the right amount, because the driver cannot give money back."], "D", "Change here means money given back.", "The driver gives no change, so you must pay the exact fare."),
    q("SALE ENDS SUNDAY. Up to 50% off.\n\nWhich is true?", ["Everything is half price.", "Some items are reduced by as much as half.", "The shop closes for good on Sunday.", "The sale starts on Sunday."], "B", "Up to means at most.", "Up to 50% off means some items are reduced by as much as half, not all of them."),
    q("Bake for 25 minutes, or until golden brown. Leave to cool before cutting.\n\nWhat should you do after baking?", ["Let it cool down, then cut it.", "Cut it immediately.", "Bake it for another 25 minutes.", "Put it in the fridge for 25 minutes."], "A", "Leave to cool before cutting.", "You let it cool first, and then cut it."),
  ],
  s2b: {
    title: "Is boredom good for you?",
    text:
      "(1) Most of us try hard to avoid boredom. The moment we have nothing to do, we reach for a phone, turn on the television or look for something to keep us busy. Boredom is usually seen as a waste of time.\n" +
      "(2) Some researchers, however, believe that boredom can be useful. In one experiment, one group of people was asked to do a dull task, copying numbers from a long list, before being asked to think of as many uses as possible for a pair of plastic cups. A second group did only the creative task. The people who had been bored first came up with more ideas.\n" +
      "(3) The explanation may be that when the mind has nothing interesting to focus on, it begins to wander. Daydreaming allows the brain to make unusual connections between ideas, which is an important part of creativity. Many writers and scientists have said that their best ideas came to them while they were doing something ordinary, such as walking or taking a shower.\n" +
      "(4) Today, however, many young people are rarely bored, because a smartphone offers endless entertainment. Some experts worry that this means they have fewer chances to daydream.\n" +
      "(5) Boredom is not always pleasant, and too much of it can make people feel low. But a little boredom now and then may be exactly what the mind needs.",
    items: [
      q("According to paragraph 1, what do most people do when they have nothing to do?", ["They quickly find something to keep them busy.", "They go to sleep.", "They start studying.", "They daydream."], "A", "The moment we have nothing to do ...", "We reach for a phone, the TV or something else to keep us busy."),
      q("In the experiment in paragraph 2, the group that did the dull task first", ["finished the creative task faster", "refused to do the creative task", "thought of more ideas", "copied the other group's answers"], "C", "The last sentence of paragraph 2.", "The people who had been bored first came up with more ideas."),
      q("The word \"wander\" in paragraph 3 is closest in meaning to", ["stop working", "move freely from one thought to another", "become tired", "remember"], "B", "The next sentence talks about daydreaming.", "A wandering mind moves from thought to thought without a fixed aim."),
      q("Why are some experts worried, according to paragraph 4?", ["Smartphones are too expensive.", "Smartphones damage eyesight.", "Young people are bored too often.", "Young people have fewer chances to daydream."], "D", "Because a smartphone offers endless entertainment ...", "Experts worry that young people are rarely bored, so they daydream less."),
      q("What is the writer's overall view of boredom?", ["It should always be avoided.", "It is the main cause of sadness.", "A little of it can be good for the mind.", "It only helps scientists."], "C", "The last sentence of the passage.", "The writer says a little boredom now and then may be what the mind needs."),
    ],
  },
  s2c: {
    title: "The pink dolphins of the delta",
    text:
      "(1) The waters of the Pearl River Delta are home to one of the region's best-known animals: the Chinese white dolphin. Despite its name, the adult dolphin often looks pink rather than white. Calves are born dark grey, and their skin gradually becomes lighter as they grow older. The pink colour comes partly from blood vessels close to the surface of the skin.\n" +
      "(2) For local fishing communities, the dolphins were once a common sight. Today, however, researchers who monitor the population report that the number of dolphins seen in some areas has fallen sharply in recent decades.\n" +
      "(3) There are several reasons for this decline. The delta is one of the busiest waterways in the world, and the noise from ships and high-speed ferries makes it difficult for dolphins to communicate and find food, as they rely on sound to find their way. Large construction projects, including bridges, airports and land reclamation, have destroyed or disturbed areas where the dolphins once fed. Waste from cities and factories causes pollution in the water, and overfishing has reduced the supply of fish that the dolphins eat.\n" +
      "(4) Efforts are being made to protect them. Marine parks have been created where fishing and construction are limited, and some ferry routes have speed limits in areas where dolphins are often seen. Researchers use underwater microphones to follow the animals, and photographs to identify individual dolphins by the marks on their fins.\n" +
      "(5) Conservation groups say these steps are helpful but not enough. They argue that the marine parks are too small and too far apart, and that the dolphins must swim between them through busy, dangerous waters. They also call for stricter controls on pollution.\n" +
      "(6) Ordinary people can play a part too. Choosing responsible dolphin-watching tours, reducing plastic waste and supporting conservation groups can all make a difference. If nothing changes, the pink dolphins of the delta may one day become only a memory.",
    mc: [
      q("According to paragraph 1, why do adult dolphins often look pink?", ["They eat pink fish.", "Pollution changes their colour.", "Their skin becomes lighter with age, and blood vessels are close to the surface.", "They are born pink."], "C", "Calves are born dark grey ...", "Their skin gets lighter as they grow, and the pink comes partly from blood vessels near the surface."),
      q("According to paragraph 3, why is noise from ships a problem?", ["Dolphins rely on sound to communicate and find their way.", "It frightens fishermen.", "It damages bridges.", "It makes the water dirty."], "A", "... as they rely on sound ...", "Dolphins use sound to communicate, find food and find their way, and ship noise gets in the way."),
      q("Which of these is NOT mentioned as a way of protecting the dolphins?", ["Creating marine parks", "Speed limits for some ferries", "Using underwater microphones to follow them", "Moving dolphins to an aquarium"], "D", "Check paragraph 4.", "Paragraph 4 mentions marine parks, speed limits and microphones, but not aquariums."),
    ],
    summaryOf: "paragraphs 3 and 4",
    summary: [
      word("Construction projects have destroyed or", "areas where the dolphins fed.", ["disturbed"], "A past participle in paragraph 3.", "Paragraph 3: have destroyed or disturbed areas."),
      word("Waste from cities and factories causes", "in the water.", ["pollution"], "A noun in paragraph 3.", "Paragraph 3: causes pollution in the water."),
      word("There are fewer fish for the dolphins because of", ".", ["overfishing"], "One word for catching too many fish.", "Paragraph 3: overfishing has reduced the supply of fish."),
      word("In marine parks, fishing and", "are limited.", ["construction"], "The first sentence of paragraph 4.", "Paragraph 4: where fishing and construction are limited."),
      word("Researchers recognise individual dolphins by the marks on their", ".", ["fins"], "The last sentence of paragraph 4.", "Paragraph 4: by the marks on their fins."),
    ],
    open: [
      {
        prompt: "Part 3, question 1 (4 marks): using information from the passage, explain TWO ways in which people are trying to protect the dolphins.",
        model: "First, marine parks have been set up where fishing and building work are limited, so the dolphins have safer areas to live in. Second, some ferries must slow down in places where dolphins are often seen, which reduces noise and the risk of hitting them.",
        check: ["You give two separate points from paragraph 4.", "You answer in full sentences in your own words."],
      },
      {
        prompt: "Part 3, question 2 (4 marks): which do you think is more important, building new transport links or protecting wildlife? Explain your view.",
        model: "I think protecting wildlife is more important, but the two do not always have to conflict. New bridges and ferries help people, yet once an animal like the pink dolphin disappears, it cannot be brought back. Governments should still build what is needed, but plan routes and speed limits so that wildlife is protected.",
        check: ["You give a clear view.", "You give at least two reasons.", "You may use examples from the passage or from your own city."],
      },
    ],
  },
  topics: [
    "Some people think that every student should learn a musical instrument at school. What is your opinion?",
    "Describe a person who has influenced you, and explain how.",
    "What suggestions can you give to tourists visiting Macao for the first time?",
  ],
});

const PAPER_5 = paper({
  slug: "paper-5",
  title: "Practice paper 5",
  partB: "spotting-errors",
  s1a: {
    text:
      "Text 1: a conversation\nKen: How long [1] you been learning the guitar?\nElla: About two years. I practise [2] day after school.\nKen: You must be really good [3] now.\n\n" +
      "Text 2: a notice\nSWIMMING CLUB\nNew members are welcome! Training takes place [4] Tuesdays and Thursdays. Swimmers must be able to swim at least 50 metres [5] stopping. For more information, please speak [6] Mr Chan.\n\n" +
      "Text 3: an email\nDear Sir or Madam,\nI ordered a pair of headphones from your online shop last week, but they [7] yet. Could you tell me when I [8] expect them? If they do not arrive by Friday, I would like [9] a refund.\nYours faithfully,\nMichael Ho\n\n" +
      "Text 4: a social media post\nOur school basketball team won the final, [10] we were losing at half-time! Everyone played [11] than ever before. The coach said she had never been [12] proud of us.\n\n" +
      "Text 5: instructions\nHOW TO USE THE LIBRARY PRINTER\n1. Log in [13] your student number.\n2. Each student can print up to 50 pages [14] week.\n3. Collect your printing at once. Papers [15] are left in the tray will be thrown away.",
    items: [
      gap(1, ["have", "did", "are", "were"], "How long ... been learning: up to now.", "The present perfect continuous needs have: How long have you been learning?"),
      gap(2, ["every", "all", "each of", "some"], "Once a day, on all days.", "Every + singular noun: every day. All day means for the whole of one day."),
      gap(3, ["by", "until", "since", "at"], "Not later than now.", "By now means at some time before now: you must be good by now."),
      gap(4, ["on", "at", "in", "by"], "With days of the week.", "Use on with days: on Tuesdays."),
      gap(5, ["without", "with no", "unless", "except"], "Before an -ing verb, meaning not stopping.", "Without + -ing: without stopping."),
      gap(6, ["to", "at", "for", "on"], "Speak ... a person.", "Speak to someone means talk with them."),
      gap(7, ["haven't arrived", "didn't arrive", "don't arrive", "aren't arriving"], "The sentence ends with yet.", "Yet goes with the present perfect in negatives: they haven't arrived yet."),
      gap(8, ["can", "should to", "must to", "am"], "A modal verb, followed by expect.", "Can is followed by the base form: when I can expect them."),
      gap(9, ["to ask for", "asking for", "ask for", "asked for"], "Would like + verb.", "Would like is followed by to + verb: I would like to ask for a refund."),
      gap(10, ["even though", "despite", "in spite", "however"], "A full clause follows: we were losing.", "Even though takes a clause. Despite and in spite of need a noun or -ing, and however does not join clauses."),
      gap(11, ["better", "good", "best", "well"], "... than ever before: a comparison of how they played.", "The comparative of the adverb well is better: played better than ever."),
      gap(12, ["so", "such", "too", "very much"], "Never been ... proud: how proud.", "So + adjective adds emphasis: never been so proud. Such needs a noun."),
      gap(13, ["with", "by", "at", "of"], "Log in using your number.", "Log in with something means use it to log in."),
      gap(14, ["a", "the", "one", "per the"], "How often: once in each week.", "A can mean per: 50 pages a week."),
      gap(15, ["that", "what", "who", "whose"], "It refers to papers, the subject of are left.", "That (or which) is used for things. What cannot follow a noun."),
    ],
  },
  s1b: {
    title: "A day without my phone",
    text:
      "Last month, our class [[1|take]] part in a challenge: one full day without phones. At first, I thought it [[2|will]] be easy. However, by ten o'clock in the morning I [[3|had already reached]] for my pocket five times. Without my phone, I couldn't check the time, listen to music [[4|or]] message my friends.\n" +
      "During lunch, something surprising [[5|happen]]. Instead of looking at our screens, my friends and I actually talked to [[6|each other]]. We laughed more than we [[7|have]] for weeks.\n" +
      "In the evening, I read a book [[8|who]] my aunt had given me months ago. I went to bed earlier than usual and slept [[9|good]]. The challenge taught me that I depend on my phone much [[10|more as]] I realised.",
    items: [
      q("1: take", ["NO CHANGE", "took", "have taken", "taking"], "B", "Last month.", "A finished past time needs the past simple: took."),
      q("2: will", ["NO CHANGE", "would", "shall", "is going"], "B", "I thought ... : the main verb is past.", "After a past reporting verb (thought), will becomes would."),
      q("3: had already reached", ["NO CHANGE", "have already reached", "already reach", "was already reaching"], "A", "By ten o'clock, before a past time.", "By + a past time takes the past perfect: had already reached. It is correct."),
      q("4: or", ["NO CHANGE", "and not", "nor not", "but"], "A", "A list after couldn't.", "In a negative list, or joins the last item: couldn't check, listen or message. It is correct."),
      q("5: happen", ["NO CHANGE", "happened", "was happened", "has happen"], "B", "During lunch, on that day.", "The story is in the past, so happened. Happen has no passive form."),
      q("6: each other", ["NO CHANGE", "ourselves", "themselves", "one other"], "A", "We talked: I talked to them and they talked to me.", "Each other shows a two-way action between people, so it is correct."),
      q("7: have", ["NO CHANGE", "had", "did have", "were"], "B", "More than we ... for weeks, before that lunch.", "A comparison with the time before a past event uses the past perfect: had (laughed)."),
      q("8: who", ["NO CHANGE", "which", "whom", "whose"], "B", "It refers to a book.", "Who is for people. For a thing, use which or that."),
      q("9: good", ["NO CHANGE", "well", "goodly", "better than"], "B", "It describes how I slept.", "An adverb describes the verb slept: slept well."),
      q("10: more as", ["NO CHANGE", "more than", "most than", "as more"], "B", "A comparison: much more ... .", "More is followed by than: much more than I realised."),
    ],
  },
  s1c: {
    topic: "a family bakery",
    items: [
      q(
        "My grandparents opened a small bakery in 1985. It is still in the same street today.",
        [
          "My grandparents opened a small bakery in 1985, it is still in the same street today.",
          "My grandparents opened a small bakery in 1985, which it is still in the same street today.",
          "Although my grandparents opened a small bakery in 1985, it is still in the same street today.",
          "The small bakery that my grandparents opened in 1985 is still in the same street today.",
        ],
        "D",
        "Make the bakery the subject and describe it.",
        "A defining clause (that my grandparents opened ...) identifies the bakery. A is a comma splice, B has an extra it, and although is a false contrast.",
      ),
      q(
        "My grandmother gets up at four every morning. She has to bake the bread before the shop opens.",
        [
          "My grandmother gets up at four every morning because she has to bake the bread before the shop opens.",
          "My grandmother gets up at four every morning, so she has to bake the bread before the shop opens.",
          "My grandmother gets up at four every morning, she has to bake the bread before the shop opens.",
          "My grandmother gets up at four every morning unless she has to bake the bread before the shop opens.",
        ],
        "A",
        "Which fact is the reason?",
        "Baking the bread is the reason she gets up early, so because fits. So reverses the cause, C is a comma splice, and unless changes the meaning.",
      ),
      q(
        "Her egg tarts are famous. People queue outside the shop every weekend.",
        [
          "Her egg tarts are such famous that people queue outside the shop every weekend.",
          "Her egg tarts are famous, people queue outside the shop every weekend.",
          "Her egg tarts are so famous that people queue outside the shop every weekend.",
          "Her egg tarts are famous, although people queue outside the shop every weekend.",
        ],
        "C",
        "Show a result.",
        "So + adjective + that shows a result. Such needs a noun, B is a comma splice, and although is a false contrast.",
      ),
      q(
        "Many small shops in the area have closed. Rents have risen sharply.",
        [
          "Many small shops in the area have closed, rents have risen sharply.",
          "Many small shops in the area have closed as a result of sharp rises in rent.",
          "Many small shops in the area have closed in spite of rents have risen sharply.",
          "Many small shops in the area have closed, which rents have risen sharply.",
        ],
        "B",
        "Rising rents caused the closures.",
        "As a result of + noun gives the cause. A is a comma splice, in spite of cannot take a clause and shows contrast, and D misuses which.",
      ),
      q(
        "My grandparents are getting older. They hope that my father will take over the bakery.",
        [
          "My grandparents are getting older, they hope that my father will take over the bakery.",
          "Getting older, the bakery will be taken over by my father, my grandparents hope.",
          "Unless my grandparents are getting older, they hope that my father will take over the bakery.",
          "As my grandparents are getting older, they hope that my father will take over the bakery.",
        ],
        "D",
        "The first sentence gives the reason.",
        "As introduces a reason. A is a comma splice, in B the bakery seems to be getting older, and unless changes the meaning.",
      ),
    ],
  },
  s2a: [
    q("QUIET PLEASE\nExam in progress.\n\nWhere would you see this sign?", ["Outside an exam room", "At a concert", "At a swimming pool", "On a bus"], "A", "Exam in progress.", "The sign asks for quiet because an exam is taking place inside."),
    q("Running 10 mins late. Start without me! Sara\n\nWhat does Sara want?", ["To cancel the meeting", "To meet somewhere else", "The others to begin before she arrives", "Someone to pick her up"], "C", "Start without me.", "Sara wants the others to start before she arrives."),
    q("TICKETS\nAdults $80 · Students (with card) $40 · Children under 6 free\n\nA student with a card and her 5-year-old sister buy tickets. How much do they pay?", ["$80", "$40", "$120", "Nothing"], "B", "Is the sister under 6?", "The student pays $40 and the 5-year-old is free."),
    q("Best before: 15 March\n\nWhat does it mean?", ["It was made on 15 March.", "The shop opens on 15 March.", "You must buy it before 15 March.", "It is best to eat it by 15 March."], "D", "Best before is about quality, not buying.", "The food is at its best if you eat it by that date."),
    q("Lost property can be collected from Reception between 9 am and 5 pm, Monday to Friday.\n\nYou lost your umbrella on Saturday. When can you collect it?", ["Saturday afternoon", "Sunday at 10 am", "Monday at 11 am", "Monday at 7 pm"], "C", "Check the days and the hours.", "Reception is open Monday to Friday, 9 to 5, so Monday at 11 am."),
  ],
  s2b: {
    title: "Learning from mistakes",
    text:
      "(1) Most students feel bad when they get a question wrong. A red cross on a test can feel like a sign of failure. But many education researchers now argue that mistakes, if handled well, are one of the most powerful ways to learn.\n" +
      "(2) When we make an error and then find out the correct answer, the brain pays special attention. In one study, students who tried to answer questions before being taught the material, and got most of them wrong, later remembered the information better than students who simply studied it first. The effort of guessing, even incorrectly, seemed to prepare their minds to learn.\n" +
      "(3) The key is what happens next. A mistake only helps if we look at it carefully and understand why it happened. Students who check the answer, notice their error and correct it learn far more than those who simply look at their mark and put the test away.\n" +
      "(4) Attitude matters too. Students who believe that ability can grow with practice tend to see mistakes as useful information. Those who believe that ability is fixed are more likely to see mistakes as proof that they are \"not good at\" a subject, and they may give up.\n" +
      "(5) None of this means that mistakes are fun. But the next time you get something wrong, it may be worth asking not \"Why am I so bad at this?\" but \"What can this teach me?\"",
    items: [
      q("How do most students feel about getting a question wrong, according to paragraph 1?", ["Excited", "Unhappy", "Bored", "Confused"], "B", "Most students feel ...", "They feel bad, and a red cross can feel like failure."),
      q("In the study in paragraph 2, which students remembered more later?", ["Those who studied the material first", "Those who got every answer right", "Those who did not take the test", "Those who guessed before being taught"], "D", "Students who tried to answer before being taught ...", "The students who guessed first, even wrongly, remembered the information better."),
      q("According to paragraph 3, when does a mistake help us learn?", ["When we examine it and understand the cause", "When we get a low mark", "When we hide the test", "When the teacher marks it"], "A", "A mistake only helps if ...", "It helps when we look at it carefully and understand why it happened."),
      q("The word \"fixed\" in paragraph 4 is closest in meaning to", ["repaired", "improved", "unable to change", "easy"], "C", "It is the opposite of ability that can grow.", "Here fixed means it cannot change, the opposite of growing with practice."),
      q("What is the writer's main message?", ["Mistakes can help us learn if we use them well.", "Tests should not have marks.", "Guessing is always better than studying.", "Some students are naturally better at learning."], "A", "Read the first and last paragraphs.", "The writer argues that mistakes are useful when we learn from them."),
    ],
  },
  s2c: {
    title: "The true cost of cheap clothes",
    text:
      "(1) Clothes have never been cheaper. A T-shirt can cost less than a cup of coffee, and some high-street brands release new designs every week. This business model, known as fast fashion, has changed the way many people shop: instead of buying a few items that last for years, shoppers buy more clothes and wear them fewer times.\n" +
      "(2) The appeal is easy to understand. Fast fashion allows young people on small budgets to follow the latest trends, and online shopping makes it possible to order a new outfit in seconds. Social media adds to the pressure, as some users feel they cannot be photographed in the same clothes twice.\n" +
      "(3) Yet the true cost of cheap clothing is high. The fashion industry uses enormous amounts of water: growing the cotton for a single pair of jeans can need thousands of litres. Dyes used to colour fabric often end up in rivers, and many cheap clothes are made from polyester, a type of plastic that releases tiny fibres into the water each time it is washed. Because the clothes are poorly made and quickly go out of style, millions of tonnes are thrown away every year, and most end up in landfill or are burned.\n" +
      "(4) There is also a human cost. To keep prices low, many garments are made in factories where workers earn very little and work long hours, sometimes in unsafe conditions.\n" +
      "(5) In response, a growing number of people are changing their habits. Second-hand shops and clothes-swapping events have become popular with young people, and some brands now offer repair services or take back old clothes for recycling. Campaigners encourage shoppers to ask a simple question before buying anything new: \"Will I wear this at least thirty times?\"\n" +
      "(6) Fast fashion is unlikely to disappear soon. But if enough customers decide to buy less and choose better, the industry may be forced to change.",
    mc: [
      q("According to paragraph 1, how has fast fashion changed shopping?", ["People buy fewer clothes.", "Clothes last longer.", "Shops only sell online.", "People buy more clothes and wear them fewer times."], "D", "Instead of buying a few items ...", "Shoppers now buy more clothes and wear them fewer times."),
      q("Which reason for the popularity of fast fashion is given in paragraph 2?", ["The clothes are well made.", "Young people with little money can follow trends.", "It is good for the environment.", "Factory workers are well paid."], "B", "Small budgets ...", "It lets young people on small budgets follow the latest trends."),
      q("What is the main purpose of paragraph 5?", ["To describe how clothes are made", "To argue that fast fashion will soon end", "To show how people are responding to the problem", "To explain why clothes are cheap"], "C", "In response ...", "Paragraph 5 describes changes people and brands are making, such as second-hand shopping and repairs."),
    ],
    summaryOf: "paragraph 3",
    summary: [
      word("Growing the", "for one pair of jeans can need thousands of litres of water.", ["cotton"], "A material in paragraph 3.", "Paragraph 3: growing the cotton for a single pair of jeans."),
      word("Chemicals called", "colour fabric and often end up in rivers.", ["dyes"], "A plural noun in paragraph 3.", "Paragraph 3: dyes used to colour fabric often end up in rivers."),
      word("Polyester is a type of", ".", ["plastic"], "What is polyester, according to the passage?", "Paragraph 3: polyester, a type of plastic."),
      word("Washing polyester releases tiny", "into the water.", ["fibres", "fibers"], "A plural noun after tiny.", "Paragraph 3: releases tiny fibres into the water."),
      word("Most clothes that are thrown away go to", "or are burned.", ["landfill"], "The last sentence of paragraph 3.", "Paragraph 3: most end up in landfill or are burned."),
    ],
    open: [
      {
        prompt: "Part 3, question 1 (4 marks): using information from the passage, explain TWO ways in which fast fashion harms the environment.",
        model: "First, making clothes uses a huge amount of water, especially for growing cotton. Second, many cheap clothes are thrown away after a short time, and most of them are buried in landfill or burned.",
        check: ["You give two separate points from paragraph 3.", "You answer in full sentences in your own words."],
      },
      {
        prompt: "Part 3, question 2 (4 marks): would you be willing to buy second-hand clothes? Explain why or why not.",
        model: "Yes, I would. Second-hand clothes are cheaper, so I could spend my money on other things, and buying them means fewer new clothes have to be made. I would only buy items in good condition, and I would wash them before wearing them.",
        check: ["You give a clear answer.", "You give at least two reasons.", "You may refer to ideas from the passage."],
      },
    ],
  },
  topics: [
    "Some people think that young people today spend too much money on clothes and fashion. What is your opinion?",
    "Compare and contrast studying alone with studying in a group.",
    "What suggestions can you give to students who want to improve their English outside the classroom?",
  ],
});

export const MORE_PAPERS: JaeMock[] = [PAPER_2, PAPER_3, PAPER_4, PAPER_5];
