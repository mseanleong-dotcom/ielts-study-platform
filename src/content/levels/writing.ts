import type { Option } from "../types";
import type { LessonLevels } from "./types";

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));

const MC = "Choose the best answer.";

/** Writing levels, by lesson slug. Foundation practice is the lesson's guided drill. */
export const WRITING_LEVELS: Record<string, LessonLevels> = {
  "task1-trends": {
    foundation: {
      focus: "A complete, accurate report: introduction, overview, two body paragraphs, correct figures.",
      tips: [
        "Use the four-paragraph plan every time: introduction, overview, body 1, body 2.",
        "Write the overview with no numbers: what went up, what went down, what was highest.",
        "Check every figure and year against the graph before you finish.",
      ],
    },
    core: {
      focus: "Grouping lines that behave alike and choosing key figures instead of every figure.",
      tips: [
        "Organise body paragraphs by time period or by group of lines, and compare inside each sentence.",
        "Give two or three key figures per paragraph: start, peak, end, or a crossing point.",
        "Vary your trend language: a sharp rise, rose steadily, levelled off, a slight dip.",
      ],
      instructions: MC,
      items: [
        { prompt: "A graph shows three lines: two rise steadily and one falls. What is the best way to organise the body?", options: abcd("One paragraph per line, in the order of the legend.", "One paragraph per year shown on the axis.", "One paragraph for the two rising lines, compared, and one for the falling line.", "One long paragraph with every figure."), answers: ["C"], hint: "Group lines that behave alike.", why: "Grouping similar trends lets you compare inside sentences, which is what Coherence and Task Achievement reward." },
        { prompt: "Which sentence selects key figures best?", options: abcd("It rose steadily from 20 in 2000 to 30 in 2008.", "It was 20 in 2000, 22 in 2002, 25 in 2004, 27 in 2006 and 30 in 2008.", "It went up a lot.", "It rose because more people moved to the city."), answers: ["A"], hint: "Start and end of a steady trend.", why: "A gives the trend with the start and end figures. B lists every number, C has no data, D invents a reason." },
        { prompt: "Choose the most accurate description: 45 in 2010, 46 in 2012, 44 in 2014, 45 in 2016.", options: abcd("rose dramatically", "fell steadily", "doubled", "fluctuated slightly at around 45"), answers: ["D"], hint: "Small ups and downs around one level.", why: "Small changes around the same level are best described as fluctuating slightly around 45." },
        { prompt: "Which sentence compares two lines inside one sentence?", options: abcd("Cars rose to 60%. Buses fell to 20%.", "While car use rose to 60%, the share of buses fell to 20%.", "Cars rose. Buses fell.", "Cars and buses changed."), answers: ["B"], hint: "Look for while, whereas or in contrast.", why: "While links the two trends in one sentence, showing the comparison clearly." },
      ],
    },
    advanced: {
      focus: "A precise overview, exact language for change, and accurate grammar for data.",
      tips: [
        "Make the overview do real work: name the most striking feature and how the lines relate (converged, diverged, overtook).",
        "Use noun phrases to vary structure: there was a sharp rise in ..., ... saw a gradual decline.",
        "Use approximations carefully: just under, roughly, well over. Precise approximation shows control.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which overview would score highest?", options: abcd("Overall, there were many changes in the graph.", "Overall, A overtook B early in the period and the gap between them widened, while C remained by far the least popular throughout.", "Overall, A rose and B fell.", "Overall, A rose from 10 to 50, B fell from 40 to 20 and C stayed at 5."), answers: ["B"], hint: "Relationships between lines, no detailed figures.", why: "B names how the lines relate (overtook, the gap widened) and the most striking feature, without figures." },
        { prompt: "Which noun-phrase structure is correct?", options: abcd("There was a sharp rise of the number of visitors.", "There was a sharp rising of visitors number.", "The visitors had a sharp rise number.", "There was a sharp rise in the number of visitors."), answers: ["D"], hint: "A rise ___ something.", why: "A rise in something is the correct collocation. A rise of is followed by the amount: a rise of 20%." },
        { prompt: "The figure went from 48.7 to 51.2. Which is the most precise and natural?", options: abcd("rose from just under 50 to just over 50", "rose dramatically to 51.2", "remained the same", "rose a lot"), answers: ["A"], hint: "Small change, close to a round number.", why: "Just under and just over 50 describe the values precisely and show a small rise." },
        { prompt: "Which sentence uses tenses correctly for a graph from 2000 to 2020?", options: abcd("By 2010, sales have doubled.", "In 2010, sales double.", "By 2010, sales had doubled, and they continued to rise until 2020.", "Sales will double by 2010."), answers: ["C"], hint: "By + a past year needs the past perfect.", why: "By 2010 points back to a completed change in the past: had doubled." },
      ],
    },
  },

  "task1-comparisons": {
    foundation: {
      focus: "Reporting the biggest and smallest categories correctly, with the right units.",
      tips: [
        "Start by finding the largest and the smallest category.",
        "Use the unit from the chart: percentages are shares, not numbers of people.",
        "Do not write one sentence for every bar.",
      ],
    },
    core: {
      focus: "Grouping categories and comparing with proportion language.",
      tips: [
        "Group categories that rose and categories that fell, or big and small categories.",
        "Use proportion language: just over a quarter, nearly half, the majority of.",
        "For two percentages, the change is in percentage points: from 20% to 25% is a rise of five percentage points.",
      ],
      instructions: MC,
      items: [
        { prompt: "A pie chart shows 26%. Which phrase is accurate?", options: abcd("nearly a third", "about half", "just over a quarter", "26 people"), answers: ["C"], hint: "A quarter is 25%.", why: "26% is just over a quarter. It is a share, not a number of people." },
        { prompt: "Unemployment went from 4% to 6%. Which is accurate?", options: abcd("It rose by two percentage points.", "It rose by 2%.", "It rose by 6%.", "It tripled."), answers: ["A"], hint: "The difference between two percentages.", why: "The difference between two percentages is measured in percentage points. In relative terms it rose by 50%." },
        { prompt: "A table shows spending on five items in two years. Three rose and two fell. Which plan is best?", options: abcd("One paragraph per item.", "Body 1: the first year. Body 2: the second year, item by item.", "One paragraph with all the figures.", "Body 1: the three items that rose. Body 2: the two that fell."), answers: ["D"], hint: "Group by what happened.", why: "Grouping by direction of change lets you compare and keeps the report short." },
        { prompt: "Which sentence compares two categories best?", options: abcd("Food was 30%. Rent was 45%.", "Rent accounted for 45% of spending, half as much again as food (30%).", "Rent was more.", "Rent and food were high."), answers: ["B"], hint: "Compare inside one sentence, with a figure.", why: "B makes the comparison explicit (half as much again) and supports it with figures." },
      ],
    },
    advanced: {
      focus: "Selecting the most significant features from dense tables and mixed charts.",
      tips: [
        "With a large table, do not cover every cell. Choose the extremes, the biggest changes and any surprising exception.",
        "With two different charts, link them in the overview: what does one tell you about the other?",
        "Use a range of comparative structures: twice as many as, the second largest, by far the most, a similar proportion.",
      ],
      instructions: MC,
      items: [
        { prompt: "A table has 6 countries and 4 years (24 figures). What should the report do?", options: abcd("Report all 24 figures in order.", "Choose the highest, the lowest, the biggest changes and any exception, and compare them.", "Describe only the first and last year.", "Report the average of all the figures."), answers: ["B"], hint: "Task Achievement rewards selecting key features.", why: "Selecting and comparing key features is what band 7 and above require; listing everything is a band 5 feature." },
        { prompt: "A bar chart (energy use) and a pie chart (energy sources) are given together. Which overview is best?", options: abcd("The bar chart shows energy use. The pie chart shows energy sources.", "Overall, I think renewables are better.", "Overall, the figures changed.", "Overall, energy use rose steadily, and fossil fuels still supplied the large majority of it, although renewables' share grew."), answers: ["D"], hint: "Link the two charts.", why: "D summarises each chart's main feature and links them in one overview." },
        { prompt: "Choose the most precise sentence.", options: abcd("Japan had by far the highest figure, at 62%, roughly twice that of Korea, the second highest.", "Japan had more than Korea.", "Japan was high and Korea was high too.", "Japan was 62% and Korea was 31% and Chile was 20%."), answers: ["A"], hint: "Ranking and ratio in one sentence.", why: "By far the highest, roughly twice and the second highest show precise, varied comparison." },
        { prompt: "Which sentence uses respectively correctly?", options: abcd("Respectively, bus and train use rose.", "Bus use respectively rose to 24%.", "Bus and train use rose to 24% and 14% respectively.", "Bus and train respectively use rose to 24%."), answers: ["C"], hint: "Respectively goes at the end, after the figures in matching order.", why: "Respectively comes after the list of figures, matching them to the items in order." },
      ],
    },
  },

  "task1-process-map": {
    foundation: {
      focus: "Covering every stage in order with sequence words and the passive.",
      tips: [
        "Count the stages and say the number in your overview.",
        "Use a new sentence for each stage, with first, next, after that, finally.",
        "Use the passive: the paper is collected, the pulp is dried.",
      ],
    },
    core: {
      focus: "Linking stages smoothly and comparing maps area by area.",
      tips: [
        "Combine stages with once, after, and then, where it is cleaned, so not every sentence starts with a sequencer.",
        "Turn label words into verbs: storage becomes is stored, delivery becomes is delivered.",
        "For maps, compare the same area in both maps before moving on: the north, then the south.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which sentence links two stages best?", options: abcd("Next, the beans are dried. Next, they are roasted.", "Drying. Roasting.", "Once the beans have been dried, they are roasted at a high temperature.", "The beans dry and roast."), answers: ["C"], hint: "Use once to join two stages.", why: "Once ... have been dried joins the stages naturally and shows the order." },
        { prompt: "A label says Storage (2 weeks). Which sentence is best?", options: abcd("The cheese is then stored for two weeks.", "Storage 2 weeks.", "Storage is two weeks.", "They store."), answers: ["A"], hint: "Turn the label into a passive verb.", why: "Turning the label into is stored makes a full sentence in your own words." },
        { prompt: "Two maps show a village in 2000 and now. Which plan is best?", options: abcd("Describe map 1 completely, then map 2 completely.", "Describe only what is new.", "List every building.", "Compare area by area: the north of the village in both maps, then the south."), answers: ["D"], hint: "Compare as you go.", why: "Comparing area by area shows the changes directly." },
        { prompt: "A forest in the old map is houses in the new map. Which is best?", options: abcd("The forest replaced the houses.", "The forest was replaced by housing.", "There are houses and a forest.", "The forest is houses."), answers: ["B"], hint: "Which came first?", why: "X was replaced by Y: the forest came first, housing replaced it." },
      ],
    },
    advanced: {
      focus: "A clear overview of a cycle or a transformation, with precise and varied language.",
      tips: [
        "For a cycle, say so in the overview and show how the last stage feeds the first.",
        "For maps, the overview should describe the character of the change: from rural to residential, more facilities for tourists.",
        "Use a range of passive forms: has been converted, was demolished to make way for, is likely to be extended.",
      ],
      instructions: MC,
      items: [
        { prompt: "A process ends where it starts (rainwater is collected, used, treated and returned to the river). Which overview is best?", options: abcd("There are many stages.", "Overall, the process is a cycle of six stages, in which water is taken from the river, used and treated, and then returned to it.", "Overall, water is important.", "First, water is taken from the river."), answers: ["B"], hint: "Name the number of stages and that it is a cycle.", why: "B gives the number of stages and shows that the end feeds back into the beginning." },
        { prompt: "Which overview for two maps of a coastal town is best?", options: abcd("Overall, there were changes.", "Overall, a hotel was built.", "Overall, in 1990 there was a harbour.", "Overall, the town changed from a fishing port into a tourist resort, with most industrial buildings replaced by leisure facilities."), answers: ["D"], hint: "The character of the change.", why: "D describes the overall transformation, not a single change." },
        { prompt: "The old factory was knocked down and a park was built there. Which is most precise?", options: abcd("The factory was demolished to make way for a park.", "The factory became a park.", "A park was there and the factory.", "The factory was replaced a park."), answers: ["A"], hint: "Demolished to make way for.", why: "Was demolished to make way for is precise and grammatically correct." },
        { prompt: "Which sentence about a process uses grammar most effectively?", options: abcd("Clay mix water. Shape bricks. Dry.", "The clay mixes and shapes.", "The clay is mixed with water, after which it is shaped into bricks and left to dry for 48 hours.", "Firstly clay. Secondly water. Thirdly bricks."), answers: ["C"], hint: "Passive and a relative clause.", why: "C combines three stages with the passive and after which, showing grammatical range." },
      ],
    },
  },

  "task2-opinion": {
    foundation: {
      focus: "A clear position, four paragraphs and one main idea per body paragraph.",
      tips: [
        "Say whether you agree or disagree in the introduction.",
        "Give each body paragraph one idea, one reason and one example.",
        "Say the same position again in the conclusion.",
      ],
    },
    core: {
      focus: "Developing ideas fully: claim, explanation, example and link back to the question.",
      tips: [
        "Use a four-step paragraph: topic sentence, explanation, specific example, result linked to the question.",
        "Make examples specific: a student who ..., in cities such as ..., a survey of ... (made up, but realistic).",
        "If you partly agree, say exactly which part in the introduction.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which is the best topic sentence for a body paragraph agreeing that schools should teach cooking?", options: abcd("Cooking is a hobby.", "Many people like food.", "The main benefit of cooking lessons is that they would help young people eat more healthily.", "In this essay I will talk about cooking."), answers: ["C"], hint: "It should state the paragraph's main idea and answer the question.", why: "C gives one clear main idea that supports the writer's position." },
        { prompt: "Which sentence best extends the idea that cooking lessons improve health?", options: abcd("This is because students who can cook rely less on processed food, which is often high in salt and sugar.", "Health is important.", "Cooking is good.", "Many people are healthy."), answers: ["A"], hint: "Explain how or why.", why: "A explains how the lessons lead to better health." },
        { prompt: "Which is the clearest partial agreement?", options: abcd("I agree and disagree.", "It depends.", "Some people agree, others disagree.", "While cooking lessons would benefit most students, I do not think they should be compulsory for those taking exams that year."), answers: ["D"], hint: "Which part do you agree with, and which not?", why: "D says exactly which part the writer accepts and which they reject." },
        { prompt: "Which conclusion is best?", options: abcd("In conclusion, cooking is interesting, and also schools should teach sport.", "In conclusion, I firmly believe schools should teach cooking, because it improves young people's diets and prepares them for independent life.", "In conclusion, there are many opinions.", "To conclude, I have discussed cooking."), answers: ["B"], hint: "Restate the position and the reasons, nothing new.", why: "B restates the position and summarises both reasons. A adds a new idea." },
      ],
    },
    advanced: {
      focus: "A nuanced, consistent position, with counter-arguments answered and precise language.",
      tips: [
        "Address the strongest opposing argument and show why your view still holds. This shows a fully developed position.",
        "Qualify claims precisely: in most cases, for younger pupils, provided that. Over-general claims lose Task Response marks.",
        "Keep vocabulary precise rather than rare: compulsory, nutritional, life skills, timetable pressure.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which sentence answers a counter-argument most effectively?", options: abcd("Some people disagree, but they are wrong.", "Admittedly, timetables are crowded; however, a single term of practical lessons would take little time from academic subjects and could even reinforce them through budgeting and measurement.", "Timetables are crowded.", "Everyone agrees with me."), answers: ["B"], hint: "Concede, then respond with a reason.", why: "B concedes the point fairly and then answers it with a specific reason." },
        { prompt: "Which claim is best qualified?", options: abcd("All teenagers eat badly.", "Nobody cooks any more.", "Cooking always makes people healthy.", "Teenagers who cannot cook are more likely to rely on processed food."), answers: ["D"], hint: "Avoid all, nobody and always unless they are true.", why: "D makes a careful, defensible claim. The others are over-generalisations." },
        { prompt: "Which sentence has the most precise vocabulary?", options: abcd("Practical cooking lessons would equip pupils with an essential life skill.", "Cooking lessons are a very good thing for kids.", "Cooking lessons are good for kids' lives a lot.", "Cooking lessons are superb, magnificent and splendid."), answers: ["A"], hint: "Precise collocations, not intensifiers.", why: "Equip pupils with an essential life skill is precise and natural; D uses rare words without purpose." },
        { prompt: "The question asks whether cooking should be compulsory. Which thesis stays fully on task?", options: abcd("Food is an important part of culture.", "Schools have many problems.", "Cooking should be a compulsory part of the curriculum, at least until the age of fourteen.", "Fast food is unhealthy."), answers: ["C"], hint: "Answer the exact question: compulsory or not.", why: "C answers the exact question and qualifies it precisely." },
      ],
    },
  },

  "task2-discussion": {
    foundation: {
      focus: "Discussing both views and remembering to give your own opinion.",
      tips: [
        "Write one paragraph for each view.",
        "Use some people think and others believe for other people's views.",
        "Give your opinion in the introduction and the conclusion.",
      ],
    },
    core: {
      focus: "Presenting both views fairly and showing clearly which one you hold.",
      tips: [
        "Explain each view with its reason and an example, even the one you disagree with.",
        "Use language that separates voices: supporters argue, opponents point out, in my view.",
        "For outweigh questions, make the stronger side clearly heavier and say so.",
      ],
      instructions: MC,
      items: [
        { prompt: "The question asks you to discuss both views and give your opinion. Which plan is complete?", options: abcd("Intro, view 1, view 2, conclusion with no opinion.", "Intro, my opinion only, conclusion.", "Intro with opinion, view 1, view 2, conclusion with opinion.", "Intro, view 1, conclusion."), answers: ["C"], hint: "Three things to cover: view 1, view 2, your opinion.", why: "C covers both views and states the writer's opinion at the start and end." },
        { prompt: "Which sentence presents an opposing view fairly?", options: abcd("Shop owners, understandably, fear that customers who cannot drive into the centre will shop elsewhere.", "Stupid people think cars should stay.", "Some people are wrong.", "Cars are bad."), answers: ["A"], hint: "Fair, with a reason.", why: "A presents the view respectfully and gives the reason behind it." },
        { prompt: "For do the advantages outweigh the disadvantages?, which body plan is best?", options: abcd("One equal paragraph each, then no judgement.", "Only advantages.", "Three paragraphs of disadvantages and no conclusion.", "A shorter paragraph on the weaker side and a longer, stronger one on the side you think outweighs it."), answers: ["D"], hint: "The essay must reach a judgement.", why: "Weighting the paragraphs supports a clear judgement about which side outweighs the other." },
        { prompt: "Which phrase introduces the writer's own view?", options: abcd("It is said that", "Personally, I find the second argument more convincing because", "Opponents claim that", "Some argue that"), answers: ["B"], hint: "Which one is the writer speaking?", why: "Personally, I find ... is the writer's own view; the others report other people." },
      ],
    },
    advanced: {
      focus: "A balanced but decisive essay, with views evaluated rather than just listed.",
      tips: [
        "Evaluate as you discuss: say how strong each argument is, not only what it is.",
        "Your opinion can combine both views. Explain the conditions: provided that, as long as, only if.",
        "Avoid repeating the question's words. Paraphrase the key terms in each paragraph.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which sentence evaluates an argument, not just reports it?", options: abcd("Some people say cars cause pollution.", "Although the pollution argument is compelling, it applies mainly to the busiest streets, not to every city centre.", "Cars cause pollution.", "Pollution is a problem."), answers: ["B"], hint: "Look for a judgement about how strong the argument is.", why: "B judges the strength and limits of the argument, which shows a more developed position." },
        { prompt: "Which opinion combines both views most effectively?", options: abcd("Both views are right.", "I do not know.", "Cars should be banned and not banned.", "Cars should be banned from city centres, but only once reliable public transport and delivery slots are in place."), answers: ["D"], hint: "A clear view with a condition.", why: "D takes a clear position and explains the condition that answers the other side's concern." },
        { prompt: "The question uses private cars and city centres. Which paraphrase is accurate?", options: abcd("personal vehicles in central urban areas", "all vehicles in cities", "buses in towns", "traffic everywhere"), answers: ["A"], hint: "Keep the meaning exactly.", why: "Personal vehicles in central urban areas keeps both meanings; the others change them." },
        { prompt: "Which conclusion would score highest for Task Response?", options: abcd("In conclusion, both sides have points.", "In conclusion, cars are good and bad.", "In conclusion, while the concerns of local businesses are legitimate, they can be addressed through planning, so I believe the benefits of car-free centres are greater.", "In conclusion, I have written about cars."), answers: ["C"], hint: "Acknowledge, then decide.", why: "C acknowledges the other side and gives a clear, reasoned final answer." },
      ],
    },
  },

  "task2-problem": {
    foundation: {
      focus: "Answering both questions, one in each body paragraph.",
      tips: [
        "Write the two questions in your plan as Q1 and Q2.",
        "Body 1 answers Q1. Body 2 answers Q2.",
        "Make the two body paragraphs about the same length.",
      ],
    },
    core: {
      focus: "Matching solutions to problems and saying who should act.",
      tips: [
        "Each solution should answer a problem you described: work pressure leads to workplace rules.",
        "Say who acts (government, employers, schools, individuals) and how the solution works.",
        "Start each body paragraph with a topic sentence that shows which question it answers.",
      ],
      instructions: MC,
      items: [
        { prompt: "Q1: Why do many people not exercise? Q2: What can be done? Problem in body 1: long working hours. Which solution matches best?", options: abcd("Build more swimming pools.", "People should be healthier.", "Employers could offer flexible hours or short exercise breaks during the working day.", "Ban fast food."), answers: ["C"], hint: "Match the solution to the cause.", why: "C answers the cause given (working hours) and names who acts and how." },
        { prompt: "Which topic sentence opens the solutions paragraph best?", options: abcd("Both employers and local councils could take practical steps to help people become more active.", "Exercise is good.", "There are many problems.", "In conclusion, exercise."), answers: ["A"], hint: "Signal that this paragraph answers Q2.", why: "A shows the paragraph is about solutions and who will act." },
        { prompt: "Which solution is most developed?", options: abcd("The government should help.", "People must exercise.", "Gyms are good.", "Councils could open school sports halls to adults in the evenings, giving people a cheap place to exercise near home."), answers: ["D"], hint: "Who, what, and why it works.", why: "D names who acts, what they do and why it would work." },
        { prompt: "The essay has 180 words on problems and 50 on solutions. What is the risk?", options: abcd("None: problems matter more.", "Task Response is lower because the second question is under-developed.", "Lexical Resource falls.", "The essay is too long."), answers: ["B"], hint: "Both questions need similar attention.", why: "An unbalanced answer under-develops one question, which lowers Task Response." },
      ],
    },
    advanced: {
      focus: "Precise causes, realistic solutions and a judgement on how well they would work.",
      tips: [
        "Explain causes as chains: A leads to B, which in turn means C.",
        "Evaluate solutions: say which is most effective and why, or what its limits are.",
        "For positive or negative questions, give a clear judgement with a condition if needed.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which sentence explains a cause as a chain?", options: abcd("People do not sleep because of phones.", "Because phone screens keep the brain alert, people tend to fall asleep later, which in turn leaves them tired the next day.", "Phones are bad.", "Sleep is important for people."), answers: ["B"], hint: "Look for because ... which in turn.", why: "B shows how one cause leads to the next result, which develops the idea fully." },
        { prompt: "Which sentence evaluates a solution?", options: abcd("Campaigns could help.", "Campaigns are good.", "The government must do campaigns.", "Public campaigns could raise awareness, but on their own they rarely change habits, so they would work best alongside workplace rules."), answers: ["D"], hint: "A judgement about how well it works.", why: "D judges the limits of the solution and how to make it effective." },
        { prompt: "Is this a positive or negative development? Which answer is best?", options: abcd("On balance, it is a positive development, provided that rural areas are not left without services.", "It has positive and negative points.", "I am not sure.", "It is positive and negative."), answers: ["A"], hint: "A clear judgement, possibly with a condition.", why: "A gives a clear answer and qualifies it, which shows a developed position." },
        { prompt: "Which sentence is most precise?", options: abcd("Many people get not enough sleep in nowadays society.", "People sleep little a lot.", "A significant proportion of adults regularly sleep fewer than the recommended seven hours.", "Sleep is a very important thing that people need."), answers: ["C"], hint: "Accurate grammar and specific detail.", why: "C is accurate and specific; A has grammar errors and B and D are vague." },
      ],
    },
  },

  "writing-language": {
    foundation: {
      focus: "Accurate basic grammar and clear paragraphs.",
      tips: [
        "Check articles (a, the), plurals and subject-verb agreement in every essay.",
        "One idea per paragraph, with a first sentence that says what it is.",
        "Use simple linking words correctly before you try new ones.",
      ],
    },
    core: {
      focus: "Linking naturally, avoiding repetition and mixing simple and complex sentences.",
      tips: [
        "Replace repeated nouns with this, these, such, the former and the latter.",
        "Use linking words for meaning, not decoration. Moreover at the start of three sentences looks mechanical.",
        "Combine ideas with which, although, while and if.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which version avoids repetition best? \"Cities are investing in cycle lanes. ___ are cheaper than new roads.\"", options: abcd("Cycle lanes", "Cities' cycle lanes", "These", "The cycle lanes that cities invest in"), answers: ["C"], hint: "Refer back to what you just said.", why: "These refers back clearly without repeating the noun." },
        { prompt: "Which sentence combines ideas correctly?", options: abcd("Although the policy is expensive, it saves money in the long term.", "Although the policy is expensive, but it saves money later.", "The policy is expensive, although, it saves money.", "Although expensive policy, saves money."), answers: ["A"], hint: "Although and but do not go together.", why: "Although introduces the contrast; adding but is an error." },
        { prompt: "Choose the correct sentence.", options: abcd("This lead to a rise in prices.", "This leading to a rise in prices.", "This are leading to a rise in prices.", "This leads to a rise in prices."), answers: ["D"], hint: "This is singular.", why: "This (singular) takes leads." },
        { prompt: "Which linking word fits? \"Many students work part-time. ___, they have less time to study.\"", options: abcd("However", "As a result", "For example", "In contrast"), answers: ["B"], hint: "The second sentence is a consequence.", why: "Less time to study is a result of working, so As a result." },
      ],
    },
    advanced: {
      focus: "Precise vocabulary, flexible grammar and error-free complex sentences.",
      tips: [
        "Aim for collocations, not rare words: pose a risk, a growing proportion, widely accepted.",
        "Use a variety of complex structures: not only ... but also, were ... to, having ..., which.",
        "Accuracy matters most at band 7 and above. Check every long sentence for errors before you submit.",
      ],
      instructions: MC,
      items: [
        { prompt: "Which collocation is natural?", options: abcd("make a crime", "commit a crime", "do a crime", "perform a crime"), answers: ["B"], hint: "Which verb goes with crime?", why: "Commit a crime is the natural collocation." },
        { prompt: "Which sentence is correct?", options: abcd("Not only it reduces traffic, but also it improves health.", "Not only reduces it traffic, but improves health.", "Not only it does reduce traffic, also improves health.", "Not only does it reduce traffic, but it also improves health."), answers: ["D"], hint: "Not only at the start needs inversion.", why: "Not only at the start of a clause is followed by inversion: does it reduce." },
        { prompt: "Which sentence uses a participle clause correctly?", options: abcd("Having finished the course, she found it easier to get a job.", "Having finished the course, the job was easier to find.", "Having finish the course, she found a job.", "Finished the course, she found a job."), answers: ["A"], hint: "Who finished the course?", why: "The subject after the comma must be the person who finished: she." },
        { prompt: "Which word fits best? \"The new law has had a ___ effect on air quality.\"", options: abcd("big", "very", "considerable", "hugeful"), answers: ["C"], hint: "A precise, formal adjective that collocates with effect.", why: "A considerable effect is precise and formal. Big is informal; hugeful is not a word." },
      ],
    },
  },
};
