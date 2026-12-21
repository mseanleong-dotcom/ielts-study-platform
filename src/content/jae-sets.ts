import type { Option } from "./types";
import type { JaeExercise, JaeOpenQuestion } from "./jae";

/** Second practice sets for each JAE unit, keyed by unit slug. All original. */

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

export const JAE_EXTRA_SETS: Record<string, JaeExercise[]> = {
  "vocabulary-grammar": [
    {
      id: "set2",
      title: "Practice set 2: an advert, instructions and a chat",
      instructions: "Read each text, then choose the best option for each gap.",
      passage: {
        text:
          "Text D: an advert\nSUMMER SWIMMING CLASSES\nClasses for children aged 6 to 12 [1] every Saturday morning in July and August. No experience is needed. Places are limited, so [2] early to avoid disappointment. Ask at the front desk for details.\n\n" +
          "Text E: instructions\nBefore [3] the coffee machine for the first time, fill the water tank and run it once without coffee. Never put your hand under the spout while the machine is [4], as the water is extremely hot.\n\n" +
          "Text F: a chat\nAmy: Have you seen my umbrella? I'm sure I left it here.\nBen: Is it the blue one? I think Ken took it [5] mistake this morning.\nAmy: Oh no. It's going to rain later.\nBen: Don't worry. You can borrow [6]. I've got two.\nAmy: Thanks! I'll give it back tomorrow. I promise I won't [7] it.",
      },
      type: "multiple_choice",
      items: [
        { prompt: "Gap 1", options: abcd("held", "are held", "hold", "are holding"), answers: ["B"], hint: "Do the classes hold something, or does someone hold them?", why: "The classes receive the action, so the present simple passive are held is needed." },
        { prompt: "Gap 2", options: abcd("book", "booking", "to book", "booked"), answers: ["A"], hint: "This is an instruction to the reader.", why: "An instruction uses the imperative, which is the base form: book early." },
        { prompt: "Gap 3", options: abcd("use", "using", "to use", "used"), answers: ["B"], hint: "Before is a preposition here.", why: "After a preposition such as before, after or without, use the -ing form." },
        { prompt: "Gap 4", options: abcd("operate", "operated", "operating", "operation"), answers: ["C"], hint: "While the machine is ... : something happening at that moment.", why: "Is operating is the present continuous: the machine is working at that moment." },
        { prompt: "Gap 5", options: abcd("by", "in", "on", "with"), answers: ["A"], hint: "Which preposition makes a phrase meaning accidentally?", why: "By mistake is a fixed phrase meaning accidentally." },
        { prompt: "Gap 6", options: abcd("my", "mine", "me", "myself"), answers: ["B"], hint: "The gap replaces my umbrella.", why: "A possessive pronoun (mine) stands alone in place of my + noun." },
        { prompt: "Gap 7", options: abcd("lose", "loss", "lost", "loose"), answers: ["A"], hint: "After won't, you need a verb in its base form.", why: "Won't is followed by the base form: lose. Loose is an adjective meaning not tight, and loss is a noun." },
      ],
    },
  ],
  cloze: [
    {
      id: "set2",
      title: "Practice passage 2: Learning to cook",
      instructions: "Read the passage, then choose the best option for each gap.",
      passage: {
        title: "Learning to cook",
        text:
          "Many teenagers leave home for university without knowing how to cook a simple meal. As a result, they often survive [1] instant noodles and takeaway food, [2] are expensive and not very healthy.\n" +
          "Learning to cook does not have to be difficult. [3] you can boil an egg and fry some vegetables, you already have the basic skills. The next step is to learn a few easy dishes and cook them [4] until you feel confident.\n" +
          "Cooking also has benefits beyond saving money. It teaches you to plan ahead, because you need to buy ingredients before you [5] hungry. It can [6] be a good way to make friends: sharing a home-cooked meal is one of the [7] ways to get to know new flatmates.\n" +
          "Of course, there will be mistakes. You may burn the rice or add too [8] salt. [9], every good cook has made these mistakes. The important thing is to keep trying, and to clean the kitchen [10] you finish!",
      },
      type: "multiple_choice",
      items: [
        { prompt: "Gap 1", options: abcd("on", "at", "in", "with"), answers: ["A"], hint: "Which preposition goes with survive when you mean living only on a kind of food?", why: "Survive on (or live on) something means that is all you have to eat." },
        { prompt: "Gap 2", options: abcd("who", "which", "what", "that"), answers: ["B"], hint: "There is a comma, and the gap refers to the food.", why: "After a comma, use which for things. That cannot follow a comma." },
        { prompt: "Gap 3", options: abcd("Unless", "If", "Although", "Until"), answers: ["B"], hint: "The sentence describes a condition.", why: "If introduces a condition: if you can do this, you already have the skills." },
        { prompt: "Gap 4", options: abcd("again and again", "one by one", "now and then", "sooner or later"), answers: ["A"], hint: "How do you become confident? By repeating something.", why: "Again and again means many times, which matches until you feel confident." },
        { prompt: "Gap 5", options: abcd("get", "will get", "got", "getting"), answers: ["A"], hint: "After time words like before, when and until, English uses the present for the future.", why: "In a time clause about the future (before you ...), use the present simple, not will." },
        { prompt: "Gap 6", options: abcd("too", "also", "either", "as well"), answers: ["B"], hint: "The word goes between can and be.", why: "Also goes before the main verb (can also be). Too and as well go at the end, and either is for negatives." },
        { prompt: "Gap 7", options: abcd("best", "better", "good", "well"), answers: ["A"], hint: "One of the ... ways.", why: "One of the is followed by a superlative and a plural noun: one of the best ways." },
        { prompt: "Gap 8", options: abcd("many", "much", "lot", "few"), answers: ["B"], hint: "Can you count salt?", why: "Salt is uncountable, so too much. Many and few are for countable nouns." },
        { prompt: "Gap 9", options: abcd("Therefore", "However", "For example", "Because"), answers: ["B"], hint: "Mistakes are bad, but every good cook makes them. What is the link?", why: "However shows a contrast: mistakes happen, but they are normal." },
        { prompt: "Gap 10", options: abcd("before", "after", "during", "while"), answers: ["B"], hint: "When do you clean the kitchen?", why: "You clean up after you finish cooking." },
      ],
    },
  ],
  "spotting-errors": [
    {
      id: "set2",
      title: "Practice passage 2: A visit to the old town",
      instructions: "Each underlined part is numbered. Choose A (NO CHANGE) if it is correct, or the option that fixes it.",
      passage: {
        title: "A visit to the old town",
        text:
          "Last summer my class [[1|go]] on a trip to the old part of the city. Our teacher, who [[2|teaches]] history for twenty years, was our guide. We started at a small temple that [[3|was built]] more than three hundred years ago. The walls were covered in paintings, and it was [[4|amazed]] to see how bright the colours still were.\n" +
          "After that, we walked through narrow streets [[5|full with]] small shops. I bought a box of almond cookies for my grandmother, [[6|who]] loves traditional snacks. By lunchtime, we [[7|have walked]] for almost three hours, so everyone was hungry and tired.\n" +
          "The trip taught me that history is not only something [[8|we read about it]] in books. [[9|Despite]] the city has changed a lot, many old buildings are still here, and I hope they [[10|will be protected]] in the future.",
      },
      type: "multiple_choice",
      items: [
        { prompt: "1: go", options: abcd("NO CHANGE", "went", "goes", "gone"), answers: ["B"], hint: "Last summer is a finished time.", why: "Last summer needs the past simple: went." },
        { prompt: "2: teaches", options: abcd("NO CHANGE", "has taught", "taught", "is teaching"), answers: ["B"], hint: "Look at for twenty years.", why: "For + a period up to now needs the present perfect: has taught history for twenty years." },
        { prompt: "3: was built", options: abcd("NO CHANGE", "built", "has built", "was building"), answers: ["A"], hint: "Did the temple build something, or was it built?", why: "The temple received the action in the past, so the past passive was built is correct." },
        { prompt: "4: amazed", options: abcd("NO CHANGE", "amazing", "amaze", "amazement"), answers: ["B"], hint: "It was ... to see: the experience, not a person's feeling.", why: "An -ing adjective describes what causes the feeling: it was amazing." },
        { prompt: "5: full with", options: abcd("NO CHANGE", "full of", "filled of", "fully"), answers: ["B"], hint: "Which preposition goes with full?", why: "The fixed pattern is full of (or filled with)." },
        { prompt: "6: who", options: abcd("NO CHANGE", "which", "whom", "whose"), answers: ["A"], hint: "Who is the subject of loves?", why: "Who is the subject pronoun for people, so it is correct." },
        { prompt: "7: have walked", options: abcd("NO CHANGE", "had walked", "walk", "are walking"), answers: ["B"], hint: "By lunchtime, in a story told in the past.", why: "By + a past time, for an action up to that time, needs the past perfect: had walked." },
        { prompt: "8: we read about it", options: abcd("NO CHANGE", "we read about", "we read it about", "what we read about"), answers: ["B"], hint: "Something (that) we read about already refers to history.", why: "In a relative clause the object is not repeated, so drop it: something we read about." },
        { prompt: "9: Despite", options: abcd("NO CHANGE", "Although", "Because of", "In spite"), answers: ["B"], hint: "What follows: a noun, or a full clause with a verb?", why: "A clause (the city has changed) follows although. Despite is followed by a noun or -ing." },
        { prompt: "10: will be protected", options: abcd("NO CHANGE", "will protect", "are protecting", "protect"), answers: ["A"], hint: "The buildings do not protect; people protect them.", why: "The buildings receive the action in the future, so the future passive will be protected is correct." },
      ],
    },
  ],
  "joining-sentences": [
    {
      id: "set2",
      title: "Practice set 2: The beach clean-up",
      instructions: "Choose the option that joins each pair of sentences correctly and logically.",
      type: "multiple_choice",
      items: [
        {
          prompt: "Our school organised a beach clean-up. It took place last Saturday.",
          options: abcd(
            "Our school organised a beach clean-up, it took place last Saturday.",
            "Our school organised a beach clean-up who took place last Saturday.",
            "Our school organised a beach clean-up, which took place last Saturday.",
            "Our school organised a beach clean-up took place last Saturday.",
          ),
          answers: ["C"],
          hint: "The clean-up is a thing.",
          why: "Which, after a comma, adds information about a thing. A is a comma splice, who is for people, and D has two verbs with no link.",
        },
        {
          prompt: "More than sixty students joined. Only forty had signed up.",
          options: abcd(
            "More than sixty students joined, although only forty had signed up.",
            "More than sixty students joined because only forty had signed up.",
            "More than sixty students joined, so only forty had signed up.",
            "More than sixty students joined, only forty had signed up.",
          ),
          answers: ["A"],
          hint: "More people came than expected. Is that a reason, a result or a surprise?",
          why: "The two facts contrast, so although fits. B and C give false causes, and D is a comma splice.",
        },
        {
          prompt: "We wore gloves. We did not want to cut our hands on broken glass.",
          options: abcd(
            "We wore gloves, therefore we did not want to cut our hands on broken glass.",
            "Although we wore gloves, we did not want to cut our hands on broken glass.",
            "We wore gloves because of we did not want to cut our hands on broken glass.",
            "We wore gloves so that we would not cut our hands on broken glass.",
          ),
          answers: ["D"],
          hint: "Why did they wear gloves?",
          why: "So that shows purpose. Therefore reverses the logic, although shows a contrast, and because of cannot be followed by a clause.",
        },
        {
          prompt: "The rubbish was sorted into bags. The bags were then taken away by a recycling company.",
          options: abcd(
            "The rubbish was sorted into bags, they were then taken away by a recycling company.",
            "The rubbish was sorted into bags, which were then taken away by a recycling company.",
            "The rubbish was sorted into bags, which were then taken them away by a recycling company.",
            "The rubbish was sorted into bags who were then taken away by a recycling company.",
          ),
          answers: ["B"],
          hint: "Keep the passive, and do not repeat the bags.",
          why: "Which replaces the bags, and the passive stays. A is a comma splice, C adds an extra them, and who is for people.",
        },
        {
          prompt: "The event was a success. The school plans to hold another one in spring.",
          options: abcd(
            "Since the event was a success, the school plans to hold another one in spring.",
            "The event was a success, but the school plans to hold another one in spring.",
            "Unless the event was a success, the school plans to hold another one in spring.",
            "The event was a success, the school plans to hold another one in spring.",
          ),
          answers: ["A"],
          hint: "The success is the reason for the plan.",
          why: "Since gives the reason. But shows a contrast that is not there, unless means if not, and D is a comma splice.",
        },
      ],
    },
  ],
  "everyday-english": [
    {
      id: "set2",
      title: "Practice set 2: five more short texts",
      instructions: "Read each text and choose the best answer.",
      type: "multiple_choice",
      items: [
        {
          prompt: "PLEASE DO NOT FEED THE BIRDS\nFood left on the ground attracts rats.\n\nWhy should people not feed the birds?",
          options: abcd("The birds are ill.", "Bird food is expensive.", "Leftover food brings other animals.", "Rats eat the birds."),
          answers: ["C"],
          hint: "Read the second line.",
          why: "The notice says food on the ground attracts rats: other, unwanted animals.",
        },
        {
          prompt: "Dear students,\nThe school library will close at 4 p.m. instead of 6 p.m. this Friday because of a staff meeting. Normal hours return on Monday.\n\nWhat is true?",
          options: abcd("The library is closed all day on Friday.", "The library closes two hours early on Friday.", "The library's hours have changed for good.", "The library is closed on Monday."),
          answers: ["B"],
          hint: "Compare 4 p.m. and 6 p.m.",
          why: "It closes at 4 instead of 6, which is two hours early, and only this Friday.",
        },
        {
          prompt: "Take one tablet twice a day after meals. Do not take more than 4 tablets in 24 hours.\n\nHow many tablets should a person usually take in a day?",
          options: abcd("4", "6", "1", "2"),
          answers: ["D"],
          hint: "One tablet, twice a day.",
          why: "One tablet twice a day is two tablets. Four is the maximum, not the normal amount.",
        },
        {
          prompt: "THEME PARK TICKETS\nChild (under 12): $40 · Adult: $80\nFamily ticket (2 adults + 2 children): $200\n\nTwo parents and their children, aged 8 and 10, want to pay as little as possible. What should they do?",
          options: abcd("Buy a family ticket.", "Buy four separate tickets.", "Buy four adult tickets.", "Buy two adult tickets only."),
          answers: ["A"],
          hint: "Add up the separate prices first.",
          why: "Separate tickets cost $80 + $80 + $40 + $40 = $240, so the $200 family ticket is cheaper.",
        },
        {
          prompt: "Hey Jo, practice is cancelled today because the pitch is flooded. Coach says we'll make it up on Sunday morning instead.\n\nWhat does the message say?",
          options: abcd("Practice will be on Sunday instead of today.", "Practice has moved indoors.", "The coach is ill.", "Practice is cancelled for the rest of the season."),
          answers: ["A"],
          hint: "What does make it up mean?",
          why: "To make it up means to do it at another time: Sunday morning instead of today.",
        },
      ],
    },
  ],
  "reading-passages": [
    {
      id: "long-mc",
      step: "long-passage",
      stepName: "Long passage",
      title: "Long passage and multiple choice",
      instructions: "This passage is harder, like Part C of the paper. Read it, then choose the best answer to each question.",
      passage: {
        title: "The return of the repair shop",
        text:
          "(1) For most of the twentieth century, repairing things was simply part of life. When a radio stopped working or a shoe lost its heel, people took it to a local repairer, who could usually fix it in a day. Today, many of those small shops have disappeared. Products have become cheaper, more complicated and harder to open, and it is often easier to throw a broken item away and buy a new one.\n" +
          "(2) This habit comes at a cost. Electronic waste is one of the fastest-growing types of rubbish in the world, and much of it contains metals that are valuable but difficult to recover. Every phone or kettle that ends up in a landfill also represents the energy and raw materials that were used to make it.\n" +
          "(3) In recent years, however, a quiet movement has been growing. In community \"repair cafés\", volunteers with practical skills meet once or twice a month to help neighbours fix broken items free of charge. Visitors are not simply handed back a working toaster; they are encouraged to sit beside the volunteer and learn how the repair is done. Organisers say that about two thirds of the items brought in leave in working order.\n" +
          "(4) Governments have also begun to act. Several have introduced \"right to repair\" rules, which require manufacturers to make spare parts and repair manuals available for a number of years after a product is sold. Supporters argue that such laws save consumers money and reduce waste. Some manufacturers, on the other hand, warn that allowing untrained people to open complex devices could be unsafe and could expose their designs to copying.\n" +
          "(5) Whether repair becomes normal again may depend less on laws than on attitudes. For a generation used to upgrading their phones every two years, a cracked screen can feel like an excuse to buy the latest model rather than a problem to be solved. Yet there are signs of change: online repair videos attract millions of views, and many young people say they would rather own fewer, longer-lasting things.",
      },
      type: "multiple_choice",
      items: [
        { prompt: "According to paragraph 1, why have many repair shops disappeared?", options: abcd("People stopped buying radios and shoes.", "Products became cheaper and harder to fix.", "Most repairers retired.", "Governments closed them."), answers: ["B"], hint: "Look at the last sentence of paragraph 1.", why: "Products became cheaper, more complicated and harder to open, so people replace them instead." },
        { prompt: "What makes repair cafés different from ordinary repair shops?", options: abcd("They charge a small fee.", "They only repair electronics.", "Visitors learn how to do the repair.", "They sell spare parts."), answers: ["C"], hint: "Paragraph 3: Visitors are not simply handed back ...", why: "Visitors sit beside the volunteer and learn how the repair is done, and it is free." },
        { prompt: "What concern do some manufacturers have about right to repair rules?", options: abcd("Repairs would become too cheap.", "Printing manuals costs too much.", "Customers do not want repairs.", "Repairs by untrained people may be unsafe, and designs may be copied."), answers: ["D"], hint: "Paragraph 4: on the other hand.", why: "Manufacturers warn that untrained people opening devices could be unsafe and could expose designs to copying." },
      ],
    },
    {
      id: "long-summary",
      step: "long-passage",
      title: "Summary of the long passage",
      instructions: "Complete the summary of paragraphs 3 and 4 of The return of the repair shop. Write ONE WORD from the passage in each gap.",
      type: "sentence_completion",
      wordLimit: 1,
      items: [
        { prompt: "In repair cafés,", tail: "with practical skills help neighbours fix broken items.", answers: ["volunteers"], hint: "Who does the repairs? Paragraph 3.", why: "Paragraph 3: volunteers with practical skills meet once or twice a month." },
        { prompt: "About two thirds of the items leave in working", tail: ".", answers: ["order"], hint: "A fixed phrase meaning it works.", why: "Paragraph 3: leave in working order." },
        { prompt: "Right to repair rules make manufacturers provide spare parts and repair", tail: ".", answers: ["manuals"], hint: "Paragraph 4, first part.", why: "Paragraph 4: spare parts and repair manuals." },
        { prompt: "Supporters say the laws help consumers save", tail: "and cut waste.", answers: ["money"], hint: "What do consumers save?", why: "Paragraph 4: such laws save consumers money and reduce waste." },
        { prompt: "Some manufacturers say opening complex devices could be", tail: "for untrained people.", answers: ["unsafe"], hint: "An adjective about danger.", why: "Paragraph 4: allowing untrained people to open complex devices could be unsafe." },
      ],
    },
  ],
};

/** Extra open questions for the reading unit, on the long passage. */
export const JAE_EXTRA_OPEN: Record<string, JaeOpenQuestion[]> = {
  "reading-passages": [
    {
      step: "long-passage",
      prompt: "According to the passage, what are TWO reasons why throwing away broken products is a problem?",
      model: "First, electronic waste is growing very quickly and contains useful metals that are hard to get back. Second, when a product is thrown away, all the energy and materials used to make it are wasted too.",
      check: ["You give two separate reasons, both from paragraph 2.", "You use your own words (for example, hard to get back for difficult to recover)."],
    },
    {
      step: "long-passage",
      prompt: "Would you take a broken item to a repair café? Explain why or why not, using ideas from the passage.",
      model: "Yes. I would rather fix my headphones than buy new ones, because it saves money and creates less waste. I would also like to learn how to repair things myself, which is what repair cafés encourage, so next time I might not need help.",
      check: ["You give a clear yes or no.", "You support it with at least one idea from the passage and one from your own life.", "There is no single right answer: your reasons matter."],
    },
  ],
};
