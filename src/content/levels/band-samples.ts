import type { BandSample } from "./types";

/**
 * Sample answers at bands 5, 6 and 7 for each Writing lesson's model question. Band 8 is
 * the lesson's own model answer (lesson.model), so only what would lift it to 9 is here.
 * Bands are estimates written to match the paraphrased criteria on /criteria.
 */
export const WRITING_BAND_SAMPLES: Record<string, { samples: BandSample[]; band8Next: string }> = {
  "task1-trends": {
    samples: [
      {
        band: 5,
        answer:
          "The graph shows the number of visitors of aquarium and science museum from 2016 to 2024.\n\nIn 2016 the aquarium had 40 thousand visitors and the museum had 70 thousand visitors. In 2018 the aquarium had 46 thousand and the museum had 66 thousand. In 2020 the aquarium increase to 55 thousand and museum decrease to 58 thousand.\n\nIn 2022 the aquarium was 61 thousand and the museum was 52 thousand. In 2024 aquarium was 64 thousand and museum was 50 thousand. I think the aquarium become more popular because people like fish more than science.\n\nIn conclusion, the aquarium increased and the museum decreased.",
        comments: [
          "Task Achievement: there is no overview after the introduction, and every figure is listed year by year instead of the key features being selected. The reason about fish is invented, which the task does not allow. At about 100 words, it is also under the 150-word minimum.",
          "Coherence and Cohesion: the paragraphs follow the years mechanically, so the reader has to find the trends for themselves.",
          "Lexical Resource: had, was and thousand are repeated; there is almost no language for describing change.",
          "Grammar: frequent errors with tense and articles (increase, become, aquarium was 61 thousand).",
        ],
        next: "Write a two-sentence overview with no numbers, straight after the introduction. Then group the years into two periods and choose two or three key figures for each. Delete any reason that is not in the graph.",
      },
      {
        band: 6,
        answer:
          "The line graph illustrates the average monthly number of visitors to an aquarium and a science museum in a city between 2016 and 2024.\n\nOverall, the number of visitors to the aquarium increased, while the science museum became less popular.\n\nIn 2016, at the start of the period, the science museum had about 70,000 visitors per month, which was much higher than the aquarium with 40,000. After that, the museum's visitors decreased steadily to 58,000 in 2020. On the other hand, the aquarium increased quickly to 55,000 in the same year. This means that the gap between the two attractions became much smaller.\n\nFrom 2020 to 2024, the aquarium continued to rise and it reached 64,000 at the end of the period. Moreover, the museum continued to fall and it was 50,000 in 2024. Moreover, the aquarium had more visitors than the museum after 2020. By 2024, the difference between them was about 14,000 visitors.",
        comments: [
          "Task Achievement: there is an overview and the figures are accurate, but the overview misses the most striking feature: the aquarium overtook the museum.",
          "Coherence and Cohesion: clear paragraphs by period, but Moreover is used twice where a contrast is needed, which makes the linking mechanical and sometimes wrong.",
          "Lexical Resource: adequate trend words, with some imprecision (the aquarium increased means its visitor numbers increased).",
          "Grammar: mostly accurate, but sentences are simple and similar in shape.",
        ],
        next: "Put the crossing point in the overview, use linkers that match the meaning (while, whereas, by contrast), and combine sentences with by, as and compared with so the comparisons happen inside sentences.",
      },
      {
        band: 7,
        answer:
          "The line graph compares the average number of people who visited a city aquarium and a science museum each month from 2016 to 2024.\n\nOverall, the two attractions followed opposite trends. Visitor numbers at the aquarium grew throughout the period, whereas the museum steadily lost visitors, and as a result the aquarium had become the more popular attraction by 2024.\n\nIn 2016, the museum attracted around 70,000 visitors a month, compared with only 40,000 at the aquarium. By 2020, however, the gap had narrowed considerably, as the museum's figure fell to 58,000 while the aquarium's rose to 55,000, leaving the museum only slightly ahead.\n\nShortly after 2020, the aquarium overtook the museum. Its visitor numbers continued to climb, reaching 64,000 in 2024, while the museum's figure dropped to 50,000. By the end of the period, therefore, the aquarium was attracting around 14,000 more visitors a month than the museum, a complete reversal of the position in 2016.",
        comments: [
          "Task Achievement: a clear overview of the main trends, and well-chosen figures that support it.",
          "Coherence and Cohesion: logical progression by period, with linkers that show contrast and result accurately.",
          "Lexical Resource: good range (narrowed considerably, overtook, climb), with only a little repetition of figure.",
          "Grammar: a mix of complex structures (By 2020 ... had narrowed, as ... while ...) with very few errors.",
        ],
        next: "Make every detail work harder: describe the speed of change (rose sharply at first, then more gradually), and vary the vocabulary so that figure and visitors are not repeated.",
      },
    ],
    band8Next: "This answer is close to band 9. The last few marks come from complete precision in every sentence and fully natural phrasing, with no slightly safe or repeated expressions.",
  },

  "task1-comparisons": {
    samples: [
      {
        band: 5,
        answer:
          "The chart shows how people go to work in 2010 and 2020.\n\nIn 2010 car was 55%, bus was 20%, train was 10%, bicycle was 5% and walking was 10%. In 2020 car was 42%, bus was 24%, train was 14%, bicycle was 12% and walking was 8%.\n\nThe car is the most popular and bicycle is the less popular in 2010. Car decreased and bus increased. Train increased also. Bicycle increase a lot and walking decrease a little. Maybe people use bicycle because it is good for health.\n\nIn conclusion, car is the most popular in both year.",
        comments: [
          "Task Achievement: every figure is copied in order, there is no real overview, and a reason is guessed (good for health). At about 100 words, it is also under the 150-word minimum.",
          "Coherence and Cohesion: the information is listed, not organised or compared.",
          "Lexical Resource: the same verbs (was, increased, decreased) throughout.",
          "Grammar: errors with articles, tense and plurals (car is, increase, both year); mostly simple sentences.",
        ],
        next: "Write an overview (the car stayed most popular but fell; cycling grew most), then group the categories that fell and the ones that rose, comparing inside each sentence.",
      },
      {
        band: 6,
        answer:
          "The bar chart shows the percentage of journeys to work made by five different types of transport in a city in 2010 and 2020.\n\nOverall, the car was the most popular way to travel in both years, although it fell. In contrast, most other types of transport increased.\n\nIn 2010, 55% of journeys were by car, while 20% were by bus. In other words, the car was used for more than half of all journeys. Train and walking were both 10%, and only 5% of people cycled, so the bicycle was the least popular. In 2020 the car fell to 42% and the bus rose to 24%.\n\nThe train also increased to 14%. The biggest change was the bicycle, which more than doubled to 12%. However, walking decreased slightly from 10% to 8%. Overall, public transport became more popular, as more people chose to take the bus or the train instead of driving.",
        comments: [
          "Task Achievement: there is an overview and the key change (cycling) is identified, but the body is organised by year, so the comparison is partly lost.",
          "Coherence and Cohesion: clear but the second body paragraph mixes rising and falling categories.",
          "Lexical Resource: some comparison language (more than doubled), but 5% of people confuses journeys with people.",
          "Grammar: generally accurate, with limited range.",
        ],
        next: "Group the categories by what happened to them (fell or rose), use percentage points for changes, and keep the unit accurate: a share of journeys, not of people.",
      },
      {
        band: 7,
        answer:
          "The bar chart compares the proportion of journeys to work that were made by car, bus, train, bicycle and on foot in one city in 2010 and 2020.\n\nOverall, although the car remained the most common way to commute, its share declined significantly, while cycling and public transport became more popular.\n\nThe car accounted for more than half of all journeys in 2010 (55%), but this figure had fallen to 42% by 2020. Walking also became slightly less common, dropping from 10% to 8%.\n\nBy contrast, the other three types of transport all grew. Cycling saw the most dramatic change, more than doubling from 5% to 12%. Bus and train use also rose, by four percentage points each, reaching 24% and 14% respectively. As a result, the bus, the train and the bicycle together accounted for half of all journeys to work in 2020, compared with just 35% ten years earlier.",
        comments: [
          "Task Achievement: a clear overview and well-grouped key features, with accurate figures.",
          "Coherence and Cohesion: the grouping (fell, then rose) makes the comparison easy to follow.",
          "Lexical Resource: accurate proportion language (accounted for, percentage points, respectively).",
          "Grammar: a good mix of structures with very few errors.",
        ],
        next: "Use a wider range of comparison structures (almost three times as many, the second most common) and avoid repeating rose and fell, so the language shows more flexibility.",
      },
    ],
    band8Next: "To reach band 9, every comparison would need to be fully precise and natural, and the overview would capture the significance of the change in a single, perfectly judged sentence.",
  },

  "task1-process-map": {
    samples: [
      {
        band: 5,
        answer:
          "The diagram shows how to make honey.\n\nFirst the beekeeper take the frames from the hive. Then he cut the wax. Then the frames go in extractor and spin. Then the honey is filter. Then it stay in a tank for two days. Then it put in jars and label. Then the jars go to shops.\n\nIn conclusion, there are seven stages to make honey.",
        comments: [
          "Task Achievement: all the stages are mentioned, but there is no overview after the introduction and the answer is well under 150 words, which is penalised.",
          "Coherence and Cohesion: Then starts almost every sentence.",
          "Lexical Resource: the labels are copied rather than turned into the writer's own phrases.",
          "Grammar: frequent errors with the passive and subject-verb agreement (is filter, it stay, take).",
        ],
        next: "Add an overview (seven stages, from the hive to the shops), use the passive correctly (is filtered, is left), and give each stage a full sentence with a little detail.",
      },
      {
        band: 6,
        answer:
          "The diagram illustrates the process of collecting honey from a beehive and preparing it so that it can be sold.\n\nOverall, there are seven stages, starting with the beekeeper taking the frames out of the hive and finishing with the jars being sent to shops.\n\nFirst, the beekeeper removes frames which are full of honey from the hive. Next, the wax caps are sliced off the frames so that the honey can be removed. After that, the frames are spun in a machine called an extractor and the honey come out of them. This machine spins the frames very quickly.\n\nThen, the honey is filtered so that it is clean. Next, it is left in a tank to settle for two days. After that, the honey is poured into jars and the jars are labelled. Finally, the jars are delivered to shops, where customers can buy them. The whole process takes at least two days.",
        comments: [
          "Task Achievement: a clear overview and every stage covered in order.",
          "Coherence and Cohesion: clear, but a sequencer opens almost every sentence, which is mechanical.",
          "Lexical Resource: adequate, though close to the labels.",
          "Grammar: the passive is mostly accurate, with an occasional error (the honey come out).",
        ],
        next: "Join stages with once, where and so that, explain why a stage happens when the diagram shows it, and vary the sequencing language.",
      },
      {
        band: 7,
        answer:
          "The diagram shows how honey is collected from a beehive and prepared for sale in shops.\n\nOverall, the process consists of seven stages, beginning with the removal of honey-filled frames from the hive and ending with the delivery of jars to shops.\n\nTo begin with, the beekeeper opens the hive and takes out the frames that are full of honey, and the wax caps that seal them are sliced off. The frames are then placed in an extractor, where they are spun so that the honey is forced out.\n\nFollowing this, the honey is filtered to remove any remaining pieces of wax and transferred to a tank, where it is left to settle for two days. Once it has settled, it is poured into jars, which are then labelled. Finally, the jars are delivered to shops to be sold. In total, the process takes a minimum of two days, most of which is spent waiting for the honey to settle.",
        comments: [
          "Task Achievement: all stages, a clear overview using noun phrases, and accurate detail.",
          "Coherence and Cohesion: stages are joined naturally (where, once, which), so the process flows.",
          "Lexical Resource: the writer turns labels into their own phrases (honey-filled frames, transferred).",
          "Grammar: a range of passive forms and relative clauses with very few errors.",
        ],
        next: "Vary sentence openings a little more, and use a few more precise verbs (extracted, decanted) where they fit, to show full flexibility.",
      },
    ],
    band8Next: "To reach band 9, every stage would be described with complete precision and the sequencing would be entirely natural, with no repeated patterns.",
  },

  "task2-opinion": {
    samples: [
      {
        band: 5,
        answer:
          "Nowadays, many people think that young people should learn cooking at school. I agree with this idea because cooking is important.\n\nFirstly, cooking is very important for health. If young people can not cook, they will eat fast food every day. Fast food is not healthy and it make people fat. So schools should teach cooking. For example, my friend eat fast food everyday and he is not healthy.\n\nSecondly, cooking can save money. Restaurant food is very expensive and cooking at home is cheap. Young people do not have a lot of money so they need to cook. Also cooking is fun and people can cook for there family.\n\nHowever, some people think that cooking is not important for school because students must study maths and english. They think parents can teach cooking at home. I think this is true, but many parents are busy.\n\nIn conclusion, I agree that schools should teach young people cooking because it is good for health and saving money. Also it is fun.",
        comments: [
          "Task Response: a position is given, but ideas are general, the example is a single friend, and I think this is true makes the position unclear. The conclusion adds a new idea (fun), and at about 170 words the essay is under the 250-word minimum.",
          "Coherence and Cohesion: Firstly, Secondly, Also and So are used mechanically.",
          "Lexical Resource: very repetitive (cooking, important, healthy), with spelling errors (there, english).",
          "Grammar: frequent errors (it make, my friend eat) and few complex sentences.",
        ],
        next: "Keep one clear position, explain each idea with how and why before you give an example, and answer the opposing view instead of agreeing with it.",
      },
      {
        band: 6,
        answer:
          "In recent years, fewer families cook meals at home, and some people believe that schools should teach every young person how to cook. I mostly agree with this opinion, because cooking is a useful skill for health and for money.\n\nThe first reason is that cooking helps young people to have a healthier diet. Many teenagers eat takeaways and ready meals, which contain a lot of salt and sugar. If they learn to cook simple dishes at school, they can prepare fresh food for themselves. For example, a student who can make a simple pasta dish or a vegetable soup does not need to buy fast food every evening. This will be good for their health in the future.\n\nAnother reason is that cooking can help young people save money. When students leave home and go to university, they have a limited budget. Cooking at home is much cheaper than eating in restaurants. Moreover, they can learn how to plan meals and buy only the food they need, so they waste less.\n\nOn the other hand, some people argue that school timetables are already full and that cooking should be taught by parents. This is a fair point, because students need time for important subjects like maths and science. However, I think a few lessons each term would not take too much time.\n\nIn conclusion, I agree that young people should learn to cook at school because it improves their diet and helps them manage money. Schools should find time for these lessons, even if it is only a few hours each term.",
        comments: [
          "Task Response: relevant ideas and a position, but mostly agree is never explained, and the examples stay general.",
          "Coherence and Cohesion: clear paragraphing; linkers are correct but predictable (The first reason, Another reason, Moreover, On the other hand).",
          "Lexical Resource: adequate for the task, with some repetition (cook, cooking, lessons).",
          "Grammar: a mix of simple and complex sentences with only minor errors.",
        ],
        next: "Say exactly what you partly disagree with, add a specific example to each body paragraph, and show how each idea connects back to the question.",
      },
      {
        band: 7,
        answer:
          "As fewer families prepare meals from scratch, it has been suggested that cooking should be taught to every young person at school. I largely agree, since cooking is a basic life skill with clear benefits for health and personal finances, although I do not think it needs to be taught every year.\n\nThe strongest argument for cooking lessons concerns diet. Teenagers who cannot cook are likely to depend on takeaways and ready meals, which tend to be high in salt, sugar and fat. A course covering a handful of simple dishes, such as soups and stir-fries, would give students the confidence to cook fresh food, and habits formed at this age often continue into adulthood.\n\nCooking lessons would also prepare young people for independent life. Planning meals involves budgeting, comparing prices and using leftovers, skills that students rarely practise elsewhere. This kind of practical numeracy is rarely taught in such a direct way. For instance, a student who knows how to turn a few vegetables into a meal is likely to spend less and waste less food when living alone for the first time.\n\nAdmittedly, school timetables are already crowded, and some argue that this responsibility belongs to parents. However, many parents work long hours and have little time to teach these skills themselves, and a short course in the early years of secondary school would take little time from academic subjects.\n\nIn conclusion, I believe that schools should teach cooking, because it leads to healthier diets and develops practical skills, provided that the lessons are concentrated in a short course rather than spread across every year.",
        comments: [
          "Task Response: a clear, qualified position kept throughout, with well-developed and supported ideas.",
          "Coherence and Cohesion: logical progression and a good range of cohesive devices used naturally.",
          "Lexical Resource: precise collocations (prepare meals from scratch, high in salt), with occasional repetition of skills.",
          "Grammar: a wide range of structures, mostly error-free.",
        ],
        next: "Push each idea one step further (what the wider effect is, for example on public health), and choose slightly more precise, less common vocabulary where it fits naturally.",
      },
    ],
    band8Next: "To reach band 9, the argument would need to be fully extended at every point, and the language completely natural and precise, with no slightly general sentences.",
  },

  "task2-discussion": {
    samples: [
      {
        band: 5,
        answer:
          "Nowadays there are many cars in city centres. Some people think that cars should be banned from city centre but other people think that this will be bad for shops. In this essay I will discuss both views.\n\nFirstly, cars make a lot of pollution. The air in the city is very dirty because of the cars and people get sick. Also cars make noise and it is dangerous for people who walk. If there are no cars, the city will be more clean and quiet.\n\nSecondly, shops need customers. If people can not drive to the city centre, they will go to big shopping centres outside the city. Then the small shops will lose money and maybe close. Also old people can not carry heavy bags on the bus.\n\nIn conclusion, both views have good points. Cars make pollution but shops need customers. The government should think about this problem carefully.",
        comments: [
          "Task Response: both views are mentioned, but the writer never gives their own opinion, which the question asks for. The essay is also under 250 words.",
          "Coherence and Cohesion: Firstly, Secondly and Also are used mechanically.",
          "Lexical Resource: limited and repetitive (cars, make, shops).",
          "Grammar: errors such as more clean and city centre without an article; mostly simple sentences.",
        ],
        next: "State your opinion in the introduction and conclusion, develop each view with a reason and an example, and write at least 250 words.",
      },
      {
        band: 6,
        answer:
          "Traffic in city centres has become a serious problem in many countries. While some people believe that private cars should not be allowed in city centres, others think that this would damage local businesses. In my opinion, cars should be banned, but only if there is good public transport.\n\nOn the one hand, there are many reasons to close city centres to cars. The main reason is pollution. Cars produce harmful gases which make the air dirty and cause health problems such as asthma. In addition, cars are noisy and dangerous for pedestrians, especially children. For instance, in many large cities the air quality is worst in the busiest shopping streets. If cars are removed, the streets will be safer and more pleasant for people to walk and shop.\n\nOn the other hand, many shop owners are worried that they will lose customers. Some people prefer to drive to the city centre because it is more convenient, especially when they buy a lot of things. If they cannot use their cars, they may go to shopping malls outside the city instead. Delivery companies may also find it harder to bring goods to the shops. As a result, small businesses in the centre could lose money.\n\nIn my opinion, the advantages of closing city centres to cars are more important. However, the government should provide more buses and car parks outside the centre so that people can still come to the shops easily.\n\nIn conclusion, although banning cars may cause some problems for businesses, I believe it is a good idea because it reduces pollution and makes the city safer.",
        comments: [
          "Task Response: both views and an opinion are present, but the opinion paragraph is thin and the examples are general.",
          "Coherence and Cohesion: clear, but formulaic (On the one hand, On the other hand, In my opinion twice).",
          "Lexical Resource: adequate, with some good items (pedestrians, convenient).",
          "Grammar: mostly accurate, with a reasonable mix of complex sentences.",
        ],
        next: "Develop your own view as fully as the two other views: explain why it is stronger and how the problems could be solved, with a concrete example.",
      },
      {
        band: 7,
        answer:
          "In many cities, central streets are congested with traffic, and some argue that private cars should be banned from these areas entirely. Others, however, fear that such a ban would drive customers away from local shops. I believe that the benefits of car-free centres outweigh the risks, provided that the change is carefully planned.\n\nSupporters of a ban focus mainly on health and safety. Vehicle exhaust is a major source of air pollution in busy streets, where large numbers of people live and work, and traffic noise and accidents further reduce the quality of life. Removing cars frees up space for wider pavements, trees and cycle lanes, which makes the centre more attractive to visitors. Several cities that have pedestrianised their main shopping streets report fewer accidents and more people on foot.\n\nOpponents, particularly shop owners, point out that many customers prefer the convenience of driving, especially when buying heavy or bulky goods. Those with limited mobility, such as elderly shoppers, may also find public transport difficult. If access becomes difficult, these shoppers may switch to out-of-town retail parks, and small businesses with tight margins could struggle to survive.\n\nIn my view, this concern is real but can be managed. Frequent buses, park-and-ride schemes and delivery time windows would allow both shoppers and goods to reach the centre, and a cleaner, quieter environment is likely to encourage people to stay longer.\n\nIn conclusion, although local businesses have legitimate worries, I think closing city centres to private cars is the better choice, as long as reliable alternatives are put in place first.",
        comments: [
          "Task Response: both views are discussed fairly and the writer's qualified opinion is clear throughout.",
          "Coherence and Cohesion: each paragraph has a clear focus, and voices are separated naturally (supporters, opponents, in my view).",
          "Lexical Resource: precise topic vocabulary (congested, pedestrianised, tight margins).",
          "Grammar: a wide range of complex structures with very few errors.",
        ],
        next: "Evaluate the arguments more explicitly (how strong each one is, and why), so the final opinion grows out of the discussion rather than following it.",
      },
    ],
    band8Next: "To reach band 9, the evaluation of each view would be fully developed and every sentence would be completely natural and precise.",
  },

  "task2-problem": {
    samples: [
      {
        band: 5,
        answer:
          "Nowadays many adults do not sleep enough. There are some reasons for this and also some solutions.\n\nThe first reason is work. People work very long hours and they are very tired but they can not sleep because they think about work. Also people use phone in the bed. They watch videos and play games until late. This is very bad for sleep.\n\nThere are some solutions for this problem. Firstly, people should not use phone before sleep. Secondly, the government should make a law that people work less hours. Thirdly, people can do exercise and drink milk before sleep.\n\nIn conclusion, adults do not sleep enough because of work and phone. They should stop using phone and work less.",
        comments: [
          "Task Response: both questions are answered, but solutions are listed without explanation and the essay is well under 250 words.",
          "Coherence and Cohesion: Firstly, Secondly, Thirdly list ideas without developing them.",
          "Lexical Resource: limited (phone, sleep, work repeated).",
          "Grammar: errors with articles and plurals (use phone, less hours).",
        ],
        next: "Choose two solutions and explain each: who acts, what they do, and why it would work. Match each solution to a cause.",
      },
      {
        band: 6,
        answer:
          "These days, many adults do not get enough sleep, which can affect their health and their work. In this essay, I will explain the main reasons for this problem and suggest some solutions.\n\nThe main reason why adults sleep less is their busy lifestyle. Many people work long hours and also spend a lot of time commuting, so they get home late in the evening. This is especially common in large cities, where house prices force many people to live far from their workplace. After that, they still have to cook, clean and look after their children. Another reason is technology. A lot of people use their smartphones in bed to check social media or watch videos, and the light from the screen makes it difficult to fall asleep. As a result, they often feel tired the next morning.\n\nThere are several things that can be done to solve this problem. Firstly, companies should not send emails to employees in the evening, so that workers can relax after work. Some companies in Europe have already introduced rules like this. Secondly, people should stop using their phones at least one hour before they go to bed. They could read a book instead. Finally, the government could run campaigns, for example on television and social media, to teach people about the importance of sleep.\n\nIn conclusion, adults do not get enough sleep because of their busy lives and technology. However, this problem can be reduced if companies, individuals and the government take action, so that people can be healthier and more productive.",
        comments: [
          "Task Response: both questions are answered with relevant ideas, but the introduction does not give a short answer, and solutions could be developed further.",
          "Coherence and Cohesion: balanced paragraphs, but Firstly, Secondly, Finally is predictable.",
          "Lexical Resource: adequate, with some good collocations (run campaigns).",
          "Grammar: generally accurate with some complex sentences.",
        ],
        next: "Answer both questions briefly in the introduction, and develop each solution with how it would work and how it connects to a cause.",
      },
      {
        band: 7,
        answer:
          "Although doctors recommend at least seven hours of sleep a night, a large number of adults regularly manage far less. This is largely due to the demands of work and the habit of using screens late at night, and it could be addressed through changes in both workplace culture and personal routines.\n\nThe most significant cause is pressure from work. Long hours and lengthy commutes, which in large cities can take two hours a day, leave many people with little free time in the evening, and the expectation that employees will answer messages after work means they rarely switch off completely. A second factor is technology: phones and tablets keep the mind active, and the light they give off can delay the body's natural signals that it is time to sleep. As a result, many people go to bed later than they intend.\n\nSeveral measures could help. Employers could introduce clear rules on contacting staff outside working hours, as some companies have already done, and allow flexible start times for those with long journeys. At the same time, individuals could adopt simple habits, such as putting their phones away an hour before bed. Public health campaigns explaining the link between poor sleep and accidents might also persuade people to treat rest as a priority. Of these measures, workplace rules are likely to have the greatest effect, because they remove the main cause rather than relying on individuals to change.\n\nIn conclusion, adults sleep too little mainly because of work pressure and late-night screen use, but workplace policies, personal routines and public awareness could all help to reverse this trend.",
        comments: [
          "Task Response: both questions are answered fully, and solutions match the causes.",
          "Coherence and Cohesion: clear progression, with natural referencing and linking.",
          "Lexical Resource: precise (switch off completely, treat rest as a priority).",
          "Grammar: a wide range of structures, almost error-free.",
        ],
        next: "Develop the second cause as fully as the first, and use a little more precise, less common vocabulary where it fits naturally.",
      },
    ],
    band8Next: "To reach band 9, each solution would be evaluated as well as explained, and the language would be completely natural and precise throughout.",
  },
};

export type SpeakingBandSet = { question: string; samples: BandSample[] };

/** Answers to each Speaking lesson's example question at bands 5 to 8. */
export const SPEAKING_BAND_SAMPLES: Record<string, SpeakingBandSet> = {
  "speaking-how-it-is-marked": {
    question: "Do you enjoy cooking?",
    samples: [
      {
        band: 5,
        answer: "Yes, I enjoy cooking. Cooking is good. I cook rice and eggs. I like it.",
        comments: ["Fluency: short, separate sentences with no linking.", "Vocabulary: basic and repeated (cook, good, like).", "Grammar: only simple present sentences."],
        next: "Add a reason with because and one detail, and avoid repeating the question's words.",
      },
      {
        band: 6,
        answer: "Yes, I enjoy cooking quite a lot. I usually cook dinner for my family at the weekend, because during the week I'm too busy with work. My favourite thing to cook is pasta, because it's easy and everybody likes it.",
        comments: ["Fluency: the answer is extended, with reasons.", "Vocabulary: enough to talk about the topic, but quite plain.", "Grammar: mostly accurate; because is used twice in the same pattern."],
        next: "Vary your linking (although, which, so) and add a contrast between past and present.",
      },
      {
        band: 7,
        answer: "I do, actually, although I only really got into it when I moved out of my parents' place. At first I could barely boil an egg, but now I'll happily spend a Sunday afternoon trying a new recipe, mostly simple curries because they're hard to get wrong.",
        comments: ["Fluency: one idea developed with a past-and-present contrast.", "Vocabulary: natural phrases (got into it, barely boil an egg).", "Grammar: a mix of past and present forms with clauses."],
        next: "Add a short reflection or personal comment, and use even more precise, idiomatic language naturally.",
      },
      {
        band: 8,
        answer: "I do, yes, probably more than I'd like to admit. It started as a project to fill the evenings when I first lived alone, but it's turned into my way of switching off after work. There's something really satisfying about taking a handful of random ingredients and turning them into a decent meal, although I have to say my experiments don't always go to plan.",
        comments: ["Fluency: effortless and well organised, with a natural personal tone.", "Vocabulary: precise and idiomatic (switching off, don't always go to plan).", "Grammar: a wide range of structures used flexibly and accurately."],
        next: "At band 9 the answer would be fully natural throughout, with complete control of every structure and pronunciation that is effortless to follow.",
      },
    ],
  },
  "speaking-part-1": {
    question: "Do you prefer mornings or evenings?",
    samples: [
      {
        band: 5,
        answer: "I prefer evenings. In the morning I am tired and I don't like to wake up early. In the evening I can relax and watch TV.",
        comments: ["Fluency: answers the question with a reason, but the ideas are listed.", "Vocabulary: basic.", "Grammar: simple sentences, accurate."],
        next: "Link the ideas (whereas, so) and add one specific detail.",
      },
      {
        band: 6,
        answer: "I'd say evenings, because I'm not really a morning person. I usually feel sleepy until about ten o'clock, but in the evening I have more energy, so I like to meet my friends or go to the gym.",
        comments: ["Fluency: a direct answer, a reason and a detail.", "Vocabulary: some natural phrases (not really a morning person).", "Grammar: accurate, with simple linking."],
        next: "Add a contrast or exception, and use a few less common phrases.",
      },
      {
        band: 7,
        answer: "Definitely evenings. I find it really hard to concentrate first thing, whereas by about eight at night my mind feels much clearer, so that's usually when I do my studying. Weekends are the exception, though, because I like getting to the market early.",
        comments: ["Fluency: direct answer, reason and contrast, linked smoothly.", "Vocabulary: natural phrases (first thing, my mind feels clearer).", "Grammar: complex sentences with whereas and so."],
        next: "Add a light personal reflection and even more precise, idiomatic language.",
      },
      {
        band: 8,
        answer: "Evenings, without a doubt. I've tried to become one of those people who gets up at six and goes for a run, but it's never lasted more than a week. I just seem to come alive later in the day, which is probably why I do my best studying after dinner, when the house is quiet.",
        comments: ["Fluency: natural, relaxed and well developed.", "Vocabulary: idiomatic and precise (come alive, without a doubt).", "Grammar: flexible use of present perfect, relative clauses and which to comment."],
        next: "At band 9 the answer would show this level of naturalness in every answer, with no hesitation or slips.",
      },
    ],
  },
  "speaking-part-2": {
    question: "Describe a useful object you own. You should say what it is, when you got it, how you use it, and explain why it is useful to you.",
    samples: [
      {
        band: 5,
        answer: "I want to talk about my phone. I got it last year. I use it every day for messages and music. It is useful because I can do many things. I like it very much. That's all.",
        comments: ["Fluency: on topic, but stops after about 20 seconds.", "Vocabulary: basic and general (many things).", "Grammar: simple sentences only."],
        next: "Plan a detail for every point on the card and spend most of your time on the explain line.",
      },
      {
        band: 6,
        answer: "I'd like to talk about my laptop. I bought it two years ago when I started university. It is a silver laptop and it is quite light, so I can take it everywhere. I use it every day for my studies, for example writing essays and doing research, and in the evening I watch films on it. It is useful because I can do almost everything on it, and when I am at home in the holidays, I use it to talk to my friends on video calls…",
        comments: ["Fluency: covers every point and keeps going, with some repetition of it is.", "Vocabulary: adequate for the topic.", "Grammar: a mix of simple and complex sentences, mostly accurate."],
        next: "Add a short story or example, and give two different reasons in the explain line.",
      },
      {
        band: 7,
        answer: "I'm going to talk about my bicycle, which I bought second-hand about four years ago when I moved to the city. It's nothing special to look at, a bit old and scratched, but it's incredibly reliable. I ride it almost every day to get to work, and at weekends I sometimes cycle along the river with friends. The main reason it's so useful is that it saves me a lot of money, because public transport here is quite expensive, and it also keeps me fit without having to pay for a gym…",
        comments: ["Fluency: well organised, with the explain line developed.", "Vocabulary: good range (second-hand, reliable, nothing special to look at).", "Grammar: relative clauses and complex sentences, mostly accurate."],
        next: "Add vivid detail the listener can picture, and a personal or reflective reason.",
      },
      {
        band: 8,
        answer: "I'd like to talk about something quite ordinary, which is a folding umbrella my aunt gave me when I started university about three years ago. It's tiny, about the size of a water bottle, so it lives permanently at the bottom of my bag. I hardly ever think about it until the sky suddenly turns grey, and then it's a lifesaver. The reason it matters to me is partly practical, because I walk everywhere and the weather here is completely unpredictable, but it's also a bit sentimental. My aunt is the most organised person I know, and every time I open it I think of her telling me that being prepared is half the battle…",
        comments: ["Fluency: a clear shape, from the object to its meaning.", "Vocabulary: vivid and idiomatic (lives permanently at the bottom of my bag, a lifesaver).", "Grammar: a wide range used naturally."],
        next: "At band 9 this control would last the full two minutes with no repetition or hesitation.",
      },
    ],
  },
  "speaking-part-3": {
    question: "Do you think people will still read printed books in the future?",
    samples: [
      {
        band: 5,
        answer: "Yes, I think so. I like printed books. I read them every night. They are better than phones.",
        comments: ["Fluency: short, and a personal answer to a general question.", "Vocabulary: basic.", "Grammar: simple sentences."],
        next: "Talk about people in general, give a reason and an example, and consider the other side.",
      },
      {
        band: 6,
        answer: "I think people will still read printed books, but fewer people than now. Nowadays many people read on their phones or tablets because it is more convenient and cheaper. However, some people, especially older people, still prefer paper books because they are easier for their eyes. So I think printed books will not disappear completely.",
        comments: ["Fluency: an opinion, a reason and the other side.", "Vocabulary: adequate, some repetition (people, books).", "Grammar: accurate, with simple future forms."],
        next: "Use more precise vocabulary and speculative language (might, I imagine, it wouldn't surprise me).",
      },
      {
        band: 7,
        answer: "I think they'll still be around, but they'll probably be less common. E-books are cheaper and much more convenient, especially for people who travel a lot, so I'd expect most younger readers to switch to screens. Having said that, a lot of people still enjoy the feel of a real book, and printed books are popular as gifts, so I don't think they'll disappear.",
        comments: ["Fluency: balanced and coherent.", "Vocabulary: good range (switch to screens, the feel of a real book).", "Grammar: a mix of future forms and complex sentences."],
        next: "Qualify the opinion more precisely and end with a speculative point of your own.",
      },
      {
        band: 8,
        answer: "I think they'll survive, but probably as more of a niche product. The main reason is that screens are simply more convenient: you can carry thousands of books on one device and they're often cheaper. Having said that, a lot of people find it harder to concentrate on a screen, and printed books make good gifts, so I can't imagine them disappearing completely. If anything, they might become something people buy because they want to, rather than because they have to.",
        comments: ["Fluency: a clear, qualified position developed logically.", "Vocabulary: precise (a niche product, if anything).", "Grammar: flexible speculation (might become, I can't imagine)."],
        next: "At band 9, every Part 3 answer would show this depth, with complete accuracy and natural delivery.",
      },
    ],
  },
};
