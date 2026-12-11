import type { Option } from "../types";
import type { WritingLesson } from "./types";

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

/** Writing lessons in learning-path order. Original content written for this platform. */
export const WRITING_LESSONS: WritingLesson[] = [
  {
    slug: "task1-trends",
    task: 1,
    name: "Task 1: Line graphs and trends",
    what: "In Task 1 you describe a chart in at least 150 words, in about 20 minutes. A line graph shows change over time, so your job is to report the main trends and compare them, not to list every number.",
    marking:
      "Task Achievement rewards a clear overview of the main trends, key figures that support it, and accurate data. You lose marks for no overview, for listing every number, for wrong figures, and for giving opinions or reasons that are not in the graph.",
    steps: [
      "Spend 3 minutes looking. Find the biggest change, the highest and lowest lines, and any point where lines cross.",
      "Write a one-sentence introduction that paraphrases the question: change the words, keep the meaning.",
      "Write an overview of two sentences with the main trends and no numbers. This is the most important paragraph.",
      "Write two body paragraphs. Group the lines that behave alike, and support each trend with two or three key figures.",
      "Leave 2 minutes to check figures, years and tenses. Past dates need the past simple.",
    ],
    trap: "Do not explain why something happened. If the graph does not say it, you cannot say it. Guessing reasons costs Task Achievement marks.",
    phrases: [
      { label: "Going up", items: ["rose / increased / grew", "a rise / an increase / growth in", "climbed steadily to", "peaked at"] },
      { label: "Going down", items: ["fell / declined / dropped", "a fall / a decline / a drop in", "reached a low of", "dipped slightly"] },
      { label: "No change", items: ["remained stable at", "levelled off at", "stayed at around", "fluctuated between 30,000 and 36,000"] },
      { label: "How much", items: ["sharply / dramatically", "steadily / gradually", "slightly / marginally", "rose from 20 to 35 / rose by 15"] },
    ],
    model: {
      prompt: "The graph below shows the average number of people who visited a city aquarium and a science museum each month between 2016 and 2024.",
      visual: {
        kind: "line",
        title: "Average monthly visitors, 2016–2024",
        unit: "thousand visitors per month",
        yMax: 80,
        xLabels: ["2016", "2018", "2020", "2022", "2024"],
        series: [
          { name: "Aquarium", values: [40, 46, 55, 61, 64] },
          { name: "Science museum", values: [70, 66, 58, 52, 50] },
        ],
      },
      answer:
        "The graph compares the average number of people who visited a city aquarium and a science museum each month between 2016 and 2024.\n\nOverall, the two attractions moved in opposite directions. The aquarium became steadily more popular, while visitor numbers at the science museum fell throughout the period, so the aquarium, which started well behind, had overtaken the museum by the end.\n\nIn 2016, the science museum was clearly the more popular attraction, with around 70,000 visitors a month, compared with 40,000 at the aquarium. Over the next four years, the museum's figure declined to 58,000, whereas the aquarium's rose sharply to 55,000.\n\nAfter 2020, both trends continued, but more slowly. The aquarium overtook the museum shortly afterwards, and its monthly visitors increased gradually to 64,000 in 2024. The museum, in contrast, saw a further, smaller drop to 50,000. As a result, the aquarium finished the period around 14,000 visitors a month ahead.",
      notes: [
        "The introduction paraphrases the question: \"shows the average number of people who visited\" stays accurate, but the sentence is in the writer's own words.",
        "The overview has no numbers. It gives the two main trends and the crossing point, which is what an examiner looks for first.",
        "Each body paragraph covers one time period and compares the two lines, instead of describing one line and then the other.",
        "Linking words show contrast (whereas, in contrast) and result (as a result) without being overused.",
      ],
    },
    drillInstructions: "These questions are about the Bicycle trips graph on the practice task (Harlow Bay rose from 12 to 58, Eastmere dipped then recovered from 35 to 40, Port Alden rose to 27 then fell to 16). Choose the best answer.",
    drill: [
      {
        prompt: "Which sentence is the best overview?",
        options: abcd(
          "In 2004, Harlow Bay had 12,000 trips a day and in 2024 it had 58,000.",
          "Overall, cycling grew dramatically in Harlow Bay, which became the busiest city for cycling, while Port Alden ended the period with fewer trips than it started with.",
          "Overall, Harlow Bay built more cycle lanes, so cycling became more popular there.",
          "The graph shows the number of bicycle trips made per day in three cities.",
        ),
        answer: "B",
        hint: "An overview gives the big picture without detailed figures, and stays inside the data.",
        why: "B states the main trends and the most striking feature. A is detail, C invents a reason, and D is only an introduction.",
      },
      {
        prompt: "Choose the correct words: Trips in Harlow Bay rose ___ 12,000 in 2004 ___ 58,000 in 2024.",
        options: abcd("by ... to", "from ... to", "at ... by", "from ... at"),
        answer: "B",
        hint: "One word for the starting point, one for the end point.",
        why: "Use from for the starting figure and to for the final figure. Rose by gives the size of the change: rose by 46,000.",
      },
      {
        prompt: "Eastmere went from 35,000 in 2004 to 33,000 in 2008. Which description fits best?",
        options: abcd("plummeted", "fell dramatically", "dipped slightly", "remained exactly the same"),
        answer: "C",
        hint: "How big is a change of 2,000 out of 35,000?",
        why: "A small fall is dipped slightly or fell marginally. Plummeted and fell dramatically are for very large drops.",
      },
      {
        prompt: "Which sentence should NOT appear in a Task 1 answer?",
        options: abcd(
          "Port Alden's figure peaked at 27,000 in 2012.",
          "By 2024, Harlow Bay had overtaken Eastmere.",
          "In my opinion, Port Alden should invest more in cycle paths.",
          "Eastmere's trips fell slightly before recovering to 40,000.",
        ),
        answer: "C",
        hint: "Task 1 is a report of the data.",
        why: "Task 1 never asks for your opinion. Personal views and advice lose Task Achievement marks.",
      },
    ],
    practice: "t1-cycling",
    tip: "Write the overview straight after the introduction, with no numbers. If you only have time to perfect one paragraph, make it this one.",
  },
  {
    slug: "task1-comparisons",
    task: 1,
    name: "Task 1: Bar charts, pie charts and tables",
    what: "Bar charts, pie charts and tables often compare categories rather than show one clear trend. The skill is choosing which numbers matter and grouping them so the reader can see the comparison.",
    marking:
      "Task Achievement rewards selecting the key features: the biggest and smallest categories, the largest changes and any striking similarities. Copying every figure in order is the most common reason for a band 5.",
    steps: [
      "Find the largest and smallest categories, and which ones changed most between the years or groups.",
      "Plan two body paragraphs by grouping: for example, categories that rose and categories that fell, or the big categories and the small ones.",
      "In your overview, name the main pattern in one or two sentences, without figures.",
      "Use comparison language: twice as much as, the highest proportion, slightly lower than.",
      "Use the unit correctly. A percentage is a proportion or share, not a number of people.",
    ],
    trap: "Do not write one sentence per bar or one sentence per row of a table. Compare inside each sentence instead.",
    phrases: [
      { label: "Comparing", items: ["twice as much as / three times as many as", "far higher than / slightly lower than", "the largest share of", "X, compared with Y"] },
      { label: "Proportions", items: ["the proportion of / the percentage of", "a quarter / just over half / nearly a third", "accounted for 30%", "made up the majority of"] },
      { label: "Two years", items: ["rose from 20% to 35%", "more than doubled", "halved", "was unchanged at"] },
    ],
    model: {
      prompt: "The chart below shows how people travelled to work in one city in 2010 and 2020, as a percentage of all journeys.",
      visual: {
        kind: "bar",
        title: "Journeys to work by type of transport",
        unit: "% of journeys",
        yMax: 60,
        categories: ["Car", "Bus", "Train", "Bicycle", "Walking"],
        series: [
          { name: "2010", values: [55, 20, 10, 5, 10] },
          { name: "2020", values: [42, 24, 14, 12, 8] },
        ],
      },
      answer:
        "The bar chart compares the share of journeys to work that people in one city made by five types of transport in 2010 and 2020.\n\nOverall, the car remained the most common way to travel to work, but its share fell noticeably, while public transport and especially cycling became more popular.\n\nIn 2010, more than half of all journeys (55%) were made by car, which was almost three times the proportion made by bus (20%). Ten years later, the car's share had dropped to 42%. Walking also became slightly less common, falling from 10% to 8%.\n\nIn contrast, every other type of transport grew. The most striking change was in cycling, which more than doubled from 5% to 12% of journeys. Bus and train use both rose by four percentage points, to 24% and 14% respectively, so in 2020 public transport together accounted for well over a third of trips to work.",
      notes: [
        "The writer groups the categories: those that fell (car, walking) in one paragraph, those that rose in the other.",
        "Comparisons are made inside sentences: almost three times the proportion, more than doubled.",
        "Percentage points is the accurate way to describe the difference between two percentages.",
        "Respectively lets the writer give two figures in one sentence without repeating the verb.",
      ],
    },
    drillInstructions: "These questions are about the household spending chart on the practice task (2005 and 2025: Housing 180 to 260, Food 120 to 115, Transport 70 to 85, Leisure 60 to 55, Technology 20 to 65 dollars a week). Choose the best answer.",
    drill: [
      {
        prompt: "Which is the best way to organise the two body paragraphs?",
        options: abcd(
          "Paragraph 1: Housing and Food. Paragraph 2: Transport, Leisure and Technology, in the order of the chart.",
          "Paragraph 1: categories that rose (Housing, Transport, Technology). Paragraph 2: categories that fell slightly (Food, Leisure).",
          "Paragraph 1: everything about 2005. Paragraph 2: everything about 2025.",
          "One paragraph for each of the five categories.",
        ),
        answer: "B",
        hint: "Group the categories that behave the same way.",
        why: "Grouping by trend lets you compare inside each paragraph. Splitting by year or by bar leads to a list.",
      },
      {
        prompt: "Technology rose from 20 to 65 dollars. Which phrase is accurate?",
        options: abcd("doubled", "more than tripled", "rose slightly", "increased by 65 dollars"),
        answer: "B",
        hint: "Multiply 20 by 3.",
        why: "Three times 20 is 60, and 65 is more, so it more than tripled. It rose by 45 dollars, not 65.",
      },
      {
        prompt: "Choose the correct sentence.",
        options: abcd(
          "The number of Housing was the highest in both years.",
          "Housing was the largest expense in both years, at 180 dollars a week in 2005 and 260 dollars in 2025.",
          "Housing is the largest expense in both years.",
          "Housing was largest expense in both year.",
        ),
        answer: "B",
        hint: "Check the tense for past years, articles and the noun.",
        why: "Past years need the past simple, and the largest needs the article. Housing is an expense, not a number.",
      },
      {
        prompt: "In a pie chart task, Coal fell from 52% to 18%. Which sentence is correct?",
        options: abcd(
          "The number of coal fell from 52% to 18%.",
          "The proportion of electricity generated from coal fell from just over half to less than a fifth.",
          "Coal fell by 34%.",
          "Coal people decreased from 52% to 18%.",
        ),
        answer: "B",
        hint: "Percentages describe a share of a whole.",
        why: "Proportion or share is right for percentages. A fall from 52% to 18% is 34 percentage points, not 34%.",
      },
    ],
    practice: "t1-spending",
    tip: "Circle the biggest and the most changed categories before you write. They belong in your overview.",
  },
  {
    slug: "task1-process-map",
    task: 1,
    name: "Task 1: Processes and maps",
    what: "Some Task 1 questions show a process (how something is made or works) or two maps (how a place changed). There are no numbers, so you describe stages or changes in a clear order.",
    marking:
      "For a process, Task Achievement rewards covering every stage in order with an overview of how many stages there are and where it starts and ends. For maps, it rewards the main changes and an overview of how the area developed overall.",
    steps: [
      "Process: count the stages and find the start and the end. Note whether it is a cycle.",
      "Process: use the passive voice for man-made processes (the paper is sorted) and sequencers (first, next, after that, finally).",
      "Maps: compare the two maps area by area, for example north, then south, or the west side, then the east side.",
      "Maps: use past tenses for changes (was replaced by, has been converted into) and location phrases (to the north of, next to).",
      "Overview: for a process, the number of stages and start to finish. For maps, the general change, such as from industrial to residential.",
    ],
    trap: "Do not skip small stages or copy the labels as a list. Every stage needs a full sentence, and you should turn label words into your own phrases where you can.",
    phrases: [
      { label: "Sequence", items: ["First, / To begin with,", "Next, / After that, / Following this,", "Once the pulp is clean,", "Finally, / In the last stage,"] },
      { label: "Passive", items: ["is collected and taken to", "is mixed with water", "is then dried", "are removed"] },
      { label: "Map changes", items: ["was replaced by", "was converted into", "was demolished to make way for", "was extended / was reduced in size"] },
      { label: "Location", items: ["to the north of", "on the eastern side of the harbour", "next to / opposite", "in the south-west corner"] },
    ],
    model: {
      prompt:
        "The diagram below shows how honey is collected and prepared for sale. (Stages: 1 the beekeeper removes frames full of honey from the hive; 2 the wax caps are sliced off the frames; 3 the frames are spun in an extractor; 4 the honey is filtered; 5 it is left to settle in a tank for two days; 6 it is poured into jars and labelled; 7 the jars are delivered to shops.)",
      answer:
        "The diagram illustrates the stages involved in collecting honey from a beehive and preparing it for sale.\n\nOverall, there are seven stages in the process, which begins with removing honey-filled frames from the hive and ends with jars of honey being delivered to shops.\n\nFirst, the beekeeper takes the frames that are full of honey out of the hive. The thin layer of wax that covers the honey is then sliced off each frame, so that the honey can flow out. Next, the frames are placed in a machine called an extractor, where they are spun quickly and the honey is forced out.\n\nAfter that, the honey is filtered to remove any small pieces of wax, and it is left to settle in a tank for two days. Once it has settled, it is poured into jars, which are labelled. In the final stage, the jars are delivered to shops, where they are sold.",
      notes: [
        "The overview gives the number of stages and the start and end points.",
        "Nearly every sentence uses the passive, because the process matters more than who does it.",
        "Sequencers vary (first, then, next, after that, once, in the final stage) and do not start every sentence.",
        "Labels like \"wax caps\" are explained in the writer's own words: the thin layer of wax that covers the honey.",
      ],
    },
    drillInstructions: "The first two questions are about the paper recycling diagram, the last two about the Westcliff harbour maps on the practice tasks.",
    drill: [
      {
        prompt: "Choose the best sentence for stage 3 of the paper recycling process.",
        options: abcd(
          "Pulper, water, chemicals.",
          "They put the paper in the pulper.",
          "Next, the sorted paper is mixed with water and chemicals in a large tank and broken down into pulp.",
          "The pulper mixes.",
        ),
        answer: "C",
        hint: "A full sentence, the passive, and a sequencer.",
        why: "C uses a sequencer, the passive and the detail from the diagram. A is a list of labels and B uses an unclear they.",
      },
      {
        prompt: "Which is the best overview for the paper recycling diagram?",
        options: abcd(
          "Recycling paper is good for the environment.",
          "Overall, there are eight stages, from collecting used paper to delivering new rolls of paper, and the process forms a cycle because the new paper can be recycled again.",
          "First, paper is collected.",
          "The diagram shows paper.",
        ),
        answer: "B",
        hint: "Number of stages, start, end, and anything special about its shape.",
        why: "B gives the stages, the start and end and the cycle. A is an opinion and C is the first stage, not an overview.",
      },
      {
        prompt: "In 1995 there was a boatyard; today there is a marina. Which sentence is best?",
        options: abcd(
          "The boatyard was replaced by a marina for yachts.",
          "The boatyard replaced the marina.",
          "There is marina now.",
          "The boatyard has been replacing by a marina.",
        ),
        answer: "A",
        hint: "Which came first? The new thing replaces the old thing.",
        why: "X was replaced by Y means Y is new. B reverses the meaning and D has a grammar error.",
      },
      {
        prompt: "Which is the best overview for the harbour maps?",
        options: abcd(
          "The harbour has changed.",
          "Overall, the harbour has changed from a working fishing and industrial area into a place for tourism, leisure and housing.",
          "The fish market became restaurants and the warehouses became apartments.",
          "I think the new harbour is nicer.",
        ),
        answer: "B",
        hint: "Sum up the general direction of all the changes.",
        why: "B describes the overall development. A is too vague, C is detail for a body paragraph and D is an opinion.",
      },
    ],
    practice: "t1-paper",
    tip: "For a process, count the stages and write that number in your overview. For maps, decide your route around the map before you write.",
  },
  {
    slug: "task2-opinion",
    task: 2,
    name: "Task 2: Opinion essays",
    what: "Task 2 is an essay of at least 250 words, in about 40 minutes. It is worth twice as much as Task 1. Opinion questions ask \"To what extent do you agree or disagree?\" and need a clear position that stays the same from start to finish.",
    marking:
      "Task Response rewards answering the exact question, a clear position throughout, and main ideas that are extended and supported with reasons and examples. Ideas that are general, unclear or off the topic keep you at band 5 or 6.",
    steps: [
      "Underline the topic and the exact claim. Free public transport for all residents is narrower than public transport in general.",
      "Decide your position before you plan: agree, disagree, or agree in part. Partly agreeing is fine if you say which part.",
      "Plan two body paragraphs, each with one main idea, a reason and a specific example.",
      "Introduction: paraphrase the question in one sentence and give your position in the second.",
      "Conclusion: repeat your position in new words and summarise the two main reasons. Add no new ideas.",
    ],
    trap: "Do not change your opinion halfway through, and do not write an essay about the general topic. Every paragraph must answer the question as it is asked.",
    phrases: [
      { label: "Position", items: ["I completely agree that", "I disagree with this view because", "While I accept that ..., I believe", "In my view, the benefits clearly outweigh"] },
      { label: "Developing an idea", items: ["The main reason is that", "This means that", "For example, / For instance,", "As a result,"] },
      { label: "Conceding", items: ["Admittedly,", "It is true that ..., but", "Although some people argue that", "Even so,"] },
    ],
    model: {
      prompt: "Some people think that every young person should be taught how to cook at school. To what extent do you agree or disagree?",
      answer:
        "Cooking used to be learned at home, but many families today rarely prepare meals from scratch. For this reason, some people believe that schools should teach every young person how to cook. I strongly agree with this view, because cooking is a basic life skill that affects both health and money.\n\nThe main reason is that young people who can cook are likely to eat more healthily. Ready meals and takeaways often contain large amounts of salt, sugar and fat, and teenagers who cannot cook have little choice but to rely on them. A short course at school, covering simple dishes such as soups, stir-fries and salads, would give students the confidence to make cheap, fresh meals. Habits formed at this age often last for life, so the benefit to public health could be considerable.\n\nCooking lessons also teach practical skills that go beyond the kitchen. Planning a meal involves budgeting, comparing prices and reducing waste, all of which young adults need when they leave home. For instance, a student who knows how to turn leftover vegetables into a meal will spend less and throw away less food. In this way, cooking classes can support mathematics and environmental education at the same time.\n\nAdmittedly, school timetables are already crowded, and some parents may feel that cooking should be taught at home. However, a few hours of practical lessons each term would not replace academic subjects, and they would help the many children whose families do not have time to cook.\n\nIn conclusion, I firmly believe that cooking should be part of every young person's education, as it leads to healthier diets and develops useful skills for independent life.",
      notes: [
        "The position appears at the end of the introduction and again in the conclusion, in different words.",
        "Each body paragraph has one main idea, explained and then supported with a specific example.",
        "A short paragraph answers the opposing view (Admittedly ... However ...), which strengthens the argument without changing position.",
        "Vocabulary is precise and topic-related: from scratch, ready meals, budgeting, reducing waste.",
      ],
    },
    drillInstructions: "These questions are about the practice question on free public transport. Choose the best answer.",
    drill: [
      {
        prompt: "What exactly does the question ask you to decide?",
        options: abcd(
          "Whether public transport is good or bad.",
          "Whether public transport should be free for all residents, or whether the money is better spent on other public services.",
          "How to improve buses and trains.",
          "Whether people should drive less.",
        ),
        answer: "B",
        hint: "Read the last sentence of the question and its key words.",
        why: "The question is about making transport free, compared with spending the money elsewhere. A, C and D drift to the general topic.",
      },
      {
        prompt: "Which sentence gives the clearest position for the introduction?",
        options: abcd(
          "There are many advantages and disadvantages of free public transport.",
          "This essay will discuss this topic.",
          "I agree that public transport should be free, because it cuts traffic and pollution and helps people on low incomes.",
          "Public transport is very important in modern life.",
        ),
        answer: "C",
        hint: "The examiner should know your answer after the introduction.",
        why: "C states a position and previews the two reasons. The others avoid answering.",
      },
      {
        prompt: "Which is the best support for the idea that free transport helps people on low incomes?",
        options: abcd(
          "Everyone knows this is true.",
          "For example, a cleaner who spends a large part of her wages on bus fares would have more money for food and rent.",
          "Low incomes are a big problem in the world.",
          "Free transport is free, so it is cheaper.",
        ),
        answer: "B",
        hint: "Good support is specific and shows how the idea works.",
        why: "B gives a concrete example that explains the effect. A is not evidence, C is off the point and D repeats itself.",
      },
      {
        prompt: "What belongs in the conclusion?",
        options: abcd(
          "A new reason you did not have space for.",
          "Your position again, in different words, with a short summary of your main reasons.",
          "A question to the reader.",
          "The introduction copied again.",
        ),
        answer: "B",
        hint: "A conclusion closes the argument.",
        why: "Restate your position and reasons. New ideas belong in the body, and copying the introduction does not help.",
      },
    ],
    practice: "t2-transport",
    tip: "Spend 5 minutes planning. An essay with a clear plan and 270 words scores better than a rushed one with 350.",
  },
  {
    slug: "task2-discussion",
    task: 2,
    name: "Task 2: Discussion and advantages essays",
    what: "Discussion questions ask you to \"discuss both views and give your own opinion\". Advantages questions ask whether the advantages outweigh the disadvantages. Both need a balanced essay that still reaches a clear answer.",
    marking:
      "Task Response needs every part of the question answered: both views discussed fairly and your own opinion stated. Forgetting your opinion, or only discussing one side, limits Task Response to about band 5.",
    steps: [
      "Discussion: plan one body paragraph for each view, then make your own opinion clear in the introduction and conclusion (or in a short third body paragraph).",
      "Advantages: decide which side is stronger. Write one paragraph for each side, and make the stronger side clearly heavier.",
      "Present the other view fairly: explain why people hold it, with a reason and an example.",
      "Use phrases that separate other people's views from yours: some argue that, supporters believe, in my view.",
      "In the conclusion, answer the question directly: I believe ... / the advantages clearly outweigh ...",
    ],
    trap: "\"Outweigh\" questions need a judgement. An essay that lists advantages and disadvantages without saying which is greater has not answered the question.",
    phrases: [
      { label: "Other people's views", items: ["Some people argue that", "Supporters of this idea believe that", "Those who disagree point out that", "From this point of view,"] },
      { label: "Your view", items: ["Personally, I believe", "In my opinion, the second view is more convincing because", "On balance, I would argue that", "For me, the advantages are more significant"] },
      { label: "Weighing", items: ["far more important than", "this drawback is relatively minor", "can easily be avoided by", "a more serious problem is"] },
    ],
    model: {
      prompt: "Some people think city centres should be closed to private cars. Others believe this would harm local businesses. Discuss both these views and give your own opinion.",
      answer:
        "Many city centres are crowded with traffic, and some people argue that private cars should be banned from these areas altogether. Others worry that such a ban would drive shoppers away and damage local businesses. In my view, closing city centres to cars brings greater benefits, as long as good public transport is provided.\n\nThose who support a ban point to the effect of traffic on health and quality of life. Cars produce noise and air pollution, which are especially harmful in busy streets where people live, work and walk. When cars are removed, the space can be used for pavements, trees and cycle lanes, making the centre safer and more pleasant. For example, several European cities that have pedestrianised their main streets have seen a sharp fall in accidents.\n\nOn the other hand, shop and restaurant owners fear that customers will go elsewhere if they cannot drive into the centre. This concern is understandable, particularly for people who carry heavy shopping or have limited mobility, and for businesses that depend on deliveries. If a ban is introduced suddenly, without alternatives, some small businesses could lose income.\n\nPersonally, I believe these problems can be solved with careful planning. Frequent buses, park-and-ride car parks and delivery time slots allow people and goods to reach the centre without private cars. In fact, a quieter and cleaner centre is likely to attract more visitors, who stay longer and spend more.\n\nIn conclusion, although I understand why businesses are worried, I think the benefits of car-free centres for health and safety are greater, provided that cities invest in transport alternatives.",
      notes: [
        "Each view gets a full paragraph with a reason and an example, so the discussion is balanced.",
        "The writer's opinion appears in the introduction, in its own paragraph and in the conclusion.",
        "Phrases like those who support and shop owners fear show clearly whose view is being described.",
        "The opinion is qualified (as long as, provided that), which shows a mature position.",
      ],
    },
    drillInstructions: "Choose the best answer.",
    drill: [
      {
        prompt: "The question is \"Discuss both these views and give your own opinion\". Which plan answers every part?",
        options: abcd(
          "Body 1: why students should work. Body 2: more reasons why students should work.",
          "Body 1: why some people think students should work. Body 2: why others think they should only study. Opinion in the introduction and conclusion.",
          "Body 1: the history of universities. Body 2: my opinion.",
          "Body 1: both views. Body 2: other problems students face.",
        ),
        answer: "B",
        hint: "Count the parts: view one, view two, your opinion.",
        why: "B covers both views in separate paragraphs and states an opinion. A is one-sided and C and D miss parts of the task.",
      },
      {
        prompt: "Which sentence presents another person's view, not the writer's?",
        options: abcd(
          "I believe working from home saves time.",
          "Supporters of office work argue that colleagues share ideas more easily face to face.",
          "In my opinion, offices are unnecessary.",
          "Personally, I prefer working at home.",
        ),
        answer: "B",
        hint: "Look for who is speaking.",
        why: "Supporters ... argue that reports a view without saying the writer agrees. The others are the writer's own opinions.",
      },
      {
        prompt: "For \"Do the advantages outweigh the disadvantages?\", which conclusion answers the question?",
        options: abcd(
          "In conclusion, health apps have advantages and disadvantages.",
          "In conclusion, technology is changing our lives.",
          "In conclusion, although health apps raise concerns about privacy, I believe their benefits for motivation and early warning of health problems clearly outweigh these drawbacks.",
          "In conclusion, people should be careful.",
        ),
        answer: "C",
        hint: "The question asks which side is greater.",
        why: "C weighs the two sides and makes a judgement. A only lists, and B and D do not answer.",
      },
      {
        prompt: "Which is the best example to support \"part-time work teaches time management\"?",
        options: abcd(
          "Time is very important for everyone.",
          "A student who works two evenings a week in a café must plan study time carefully, a skill employers value later.",
          "Many students work.",
          "Working is good and studying is also good.",
        ),
        answer: "B",
        hint: "Specific, realistic, and linked back to the idea.",
        why: "B shows exactly how the job builds the skill and why it matters. The others are too general.",
      },
    ],
    practice: "t2-work-study",
    tip: "Write the words \"my opinion\" in your plan in a box. It reminds you that a discussion essay without your view is incomplete.",
  },
  {
    slug: "task2-problem",
    task: 2,
    name: "Task 2: Problem-solution and two-part questions",
    what: "Some questions ask two direct questions, such as \"What problems does this cause, and what can be done?\" or \"Why is this happening? Is it positive or negative?\". You must answer both questions, usually in one body paragraph each.",
    marking:
      "Task Response checks that both questions are answered with relevant, developed ideas. Solutions should match the problems you described, and the second question deserves as much attention as the first.",
    steps: [
      "Copy the two questions into your plan and label them Q1 and Q2.",
      "Choose one or two strong ideas for each question rather than many weak ones.",
      "Body 1 answers Q1 and Body 2 answers Q2. Start each paragraph with a topic sentence that clearly shows which question it answers.",
      "For solutions, say who should act (government, schools, individuals) and how the solution works.",
      "In the introduction, give a short answer to both questions. In the conclusion, summarise both answers.",
    ],
    trap: "Do not spend 200 words on the problems and 50 on the solutions. Unbalanced answers lose Task Response marks even when the writing is good.",
    phrases: [
      { label: "Causes and problems", items: ["One major reason is that", "This leads to / This results in", "As a consequence,", "A further problem is"] },
      { label: "Solutions", items: ["One effective solution would be to", "Governments could", "This would encourage people to", "If ..., then ..."] },
      { label: "Positive or negative", items: ["On the whole, this is a positive development because", "The main drawback is", "The benefits outweigh"] },
    ],
    model: {
      prompt: "Many adults today do not get enough sleep. Why is this the case? What can be done about it?",
      answer:
        "Doctors generally recommend seven to nine hours of sleep a night, yet many adults regularly get far less. In my view, this is mainly the result of long working hours and the use of screens late at night, and it can be tackled by both employers and individuals.\n\nThe first reason is pressure at work. Many people work long or irregular hours, commute for a long time, or answer work messages in the evening, which leaves little time to rest. Many also care for children or elderly relatives in the evening, which shortens the night even further. A second cause is technology. Phones, tablets and televisions keep the brain alert, and the light from screens can delay the body's natural sleep signals. As a result, people go to bed later than they intend and wake up tired.\n\nSeveral measures could improve the situation. Employers could set clear limits on contacting staff outside working hours, as some companies have already done, and offer flexible start times so that employees with long journeys do not need to wake so early. Individuals, meanwhile, could create simple routines, such as switching off screens an hour before bed and keeping phones out of the bedroom. Public health campaigns could also explain how lack of sleep increases the risk of accidents and illness, which might persuade people to take rest more seriously.\n\nIn conclusion, adults sleep too little mainly because of work demands and late-night screen use. Clear workplace rules, flexible hours and better personal habits would help people get the rest they need.",
      notes: [
        "The introduction gives a short answer to both questions.",
        "Body 1 answers why, and Body 2 answers what can be done, with similar length and detail.",
        "Each solution matches a cause: work pressure leads to workplace rules, screens lead to personal routines.",
        "Solutions name who should act and how, which makes them specific.",
      ],
    },
    drillInstructions: "These questions are about the practice question on young people leaving small towns. Choose the best answer.",
    drill: [
      {
        prompt: "How many questions must your essay answer?",
        options: abcd("One: whether this is good or bad.", "Two: the problems for the towns, and the measures to solve them.", "Three: causes, problems and solutions.", "One: what young people want."),
        answer: "B",
        hint: "Count the question marks and the word \"and\".",
        why: "It asks for problems and for measures. Causes are not asked, so a paragraph on them would be partly off task.",
      },
      {
        prompt: "Which topic sentence best opens the solutions paragraph?",
        options: abcd(
          "Cities are very exciting places for young people.",
          "There are several ways in which local governments could encourage young people to stay in or return to small towns.",
          "Young people like technology.",
          "In conclusion, there are solutions.",
        ),
        answer: "B",
        hint: "It should tell the reader exactly what the paragraph does.",
        why: "B signals that the paragraph answers the second question, and says who will act.",
      },
      {
        prompt: "Which solution is best developed?",
        options: abcd(
          "The government should do something.",
          "Towns should be better.",
          "Councils could offer cheaper rents to young people who start businesses in the town, which would create jobs and give others a reason to stay.",
          "Young people should not go to cities.",
        ),
        answer: "C",
        hint: "Who acts, what they do, and what the result is.",
        why: "C names who acts, what they do and why it would work. The others are vague or unrealistic.",
      },
      {
        prompt: "For \"Why is this happening? Is it a positive or negative development?\", where should your opinion on the second question appear?",
        options: abcd(
          "Only in the last sentence of the essay.",
          "Nowhere: it is a discussion.",
          "In the introduction, in the second body paragraph, and in the conclusion.",
          "Only in the first body paragraph.",
        ),
        answer: "C",
        hint: "The examiner should see your answer early and see it developed.",
        why: "State it briefly in the introduction, develop it in its own paragraph and confirm it in the conclusion.",
      },
    ],
    practice: "t2-small-towns",
    tip: "Make the two body paragraphs roughly equal in length. If one is twice as long as the other, move an idea across.",
  },
  {
    slug: "writing-language",
    task: "both",
    name: "Linking, vocabulary and grammar range",
    what: "Three of the four criteria are about language, in both tasks: Coherence and Cohesion (organisation and linking), Lexical Resource (vocabulary) and Grammatical Range and Accuracy. Small, regular improvements here lift your band in every essay.",
    marking:
      "Higher bands need clear paragraphs with one central idea each, linking words that are used naturally and not mechanically, precise vocabulary with few spelling errors, and a mix of simple and complex sentences that are mostly error-free.",
    steps: [
      "One idea per paragraph, and start each paragraph with a sentence that tells the reader its point.",
      "Use linking words where they add meaning. Firstly, Secondly, Moreover at the start of every sentence looks mechanical.",
      "Avoid repeating the same word: use pronouns (it, this, these), synonyms, and different word forms (to grow, growth).",
      "Combine ideas with relative clauses (which, who), conditionals (if, unless) and subordinate clauses (although, because, while).",
      "Check the errors you make most often: articles, subject-verb agreement, plurals and tense.",
    ],
    trap: "Rare or long words used wrongly score lower than simple words used precisely. Use vocabulary you are sure of, and aim for accuracy first.",
    phrases: [
      { label: "Reference instead of repetition", items: ["this trend / this problem", "these changes", "the former / the latter", "such measures"] },
      { label: "Complex sentences", items: ["Although X, Y.", "X, which means that Y.", "If X were introduced, Y would", "Not only does X, but it also"] },
      { label: "Precise words", items: ["a significant rise (not a big rise)", "residents (not people who live there)", "harmful (not very bad)", "affordable (not cheap enough for people)"] },
    ],
    model: {
      prompt: "Compare a band 5 paragraph with an improved version of the same ideas.",
      answer:
        "Band 5 version:\nFirstly, people use phone a lot. Secondly, phone make people sleep late. Moreover, people is tired at work. Moreover, it is very bad for people health.\n\nImproved version:\nOne major cause of poor sleep is the use of phones late at night. Because the screen keeps the brain alert, people often go to bed later than they intend, which means they arrive at work tired. Over time, this lack of rest can seriously harm their health.",
      notes: [
        "The improved paragraph has a topic sentence that states its main idea.",
        "Mechanical linkers (Firstly, Secondly, Moreover, Moreover) are replaced by meaningful links: because, which means, over time.",
        "Repetition of people and phone is reduced with pronouns and reference: the screen, they, this lack of rest.",
        "Grammar errors are fixed (phones, makes, are, people's) and the sentences combine ideas with clauses.",
      ],
    },
    drillInstructions: "Choose the best answer.",
    drill: [
      {
        prompt: "Choose the correct sentence.",
        options: abcd(
          "The number of tourists have increased.",
          "The number of tourists has increased.",
          "The number of tourist has increased.",
          "Number of tourists has increased.",
        ),
        answer: "B",
        hint: "What is the subject of the verb: the number, or tourists?",
        why: "The subject is the number (singular), so has. Tourists stays plural, and the needs the article.",
      },
      {
        prompt: "Which linking word fits? \"Free transport is expensive for cities. ___, it may reduce the cost of road repairs and pollution.\"",
        options: abcd("Therefore", "As a result", "On the other hand", "For example"),
        answer: "C",
        hint: "Is the second sentence a result, an example, or a contrasting point?",
        why: "The second sentence gives a contrasting benefit, so On the other hand. Therefore and As a result would show a result.",
      },
      {
        prompt: "Which sentence uses the most precise vocabulary?",
        options: abcd(
          "Pollution is a very big bad thing for cities.",
          "Air pollution poses a serious risk to the health of urban residents.",
          "Pollution is bad for people in cities a lot.",
          "Pollution is extremely terribly harmful.",
        ),
        answer: "B",
        hint: "Precise nouns and verbs, natural collocations.",
        why: "Poses a serious risk and urban residents are precise, natural collocations. The others are vague or unnatural.",
      },
      {
        prompt: "Which version avoids repetition best? \"Many young people leave small towns. ___ move to cities for work.\"",
        options: abcd("Many young people", "They", "Young people of small towns", "Many young people who leave small towns"),
        answer: "B",
        hint: "Use a pronoun for something you have just mentioned.",
        why: "They refers back clearly and avoids repeating the noun phrase.",
      },
    ],
    practice: "t2-food-waste",
    tip: "Keep a list of the errors your AI feedback points out. Check your next essay for exactly those errors before you submit.",
  },
];

export const getWritingLesson = (slug: string) => WRITING_LESSONS.find((l) => l.slug === slug);
