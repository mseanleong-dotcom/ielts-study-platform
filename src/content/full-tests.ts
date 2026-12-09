import type { Option, ReadingTest } from "./types";

/** Full-length Academic Reading tests: 3 passages, 40 questions, 60 minutes. Original content. */

const TFNG_INS =
  "Do the following statements agree with the information in the passage? Choose TRUE if the statement agrees, FALSE if it contradicts, NOT GIVEN if there is no information on this.";
const YNNG_INS =
  "Do the following statements agree with the views of the writer? Choose YES if the statement agrees with the views of the writer, NO if it contradicts them, NOT GIVEN if it is impossible to say what the writer thinks about this.";
const two = (what: string) => `Complete the ${what}. Choose NO MORE THAN TWO WORDS from the passage for each answer.`;
const letters = (...ls: string[]): Option[] => ls.map((l) => ({ value: l, label: `Paragraph ${l}` }));
const abcd = (a: string, b: string, c: string, d: string): Option[] => [
  { value: "A", label: a },
  { value: "B", label: b },
  { value: "C", label: c },
  { value: "D", label: d },
];

export const FULL_TEST_1: ReadingTest = {
  id: "full-1",
  title: "Full Reading Test 1",
  subtitle: "3 passages · 40 questions",
  mode: "full",
  durationMin: 60,
  parts: [
    {
      passage: {
        title: "Salt: from the sea to the table",
        lede: "How one of the world's most common minerals is produced, and why it once mattered so much.",
        paragraphs: [
          { label: "A", text: "Few substances have shaped human history as quietly as salt. Long before refrigeration, it was the main way to keep meat and fish from spoiling, because salt draws water out of food and makes it difficult for bacteria to survive. Communities that controlled a reliable source of salt could store food through the winter and trade the surplus, and many early roads and settlements grew up along the routes by which salt was carried." },
          { label: "B", text: "Because it was so essential, salt was also easy to tax. Governments in many parts of the world placed duties on its production or sale, knowing that people could not simply stop buying it. Such taxes were often deeply unpopular, as they fell hardest on poorer households, for whom salt made up a larger share of spending. In several countries, resentment over the price of salt played a part in wider protests against the authorities." },
          { label: "C", text: "Today, salt is obtained in two main ways. Rock salt is mined from underground deposits left behind when ancient seas dried up millions of years ago. In some mines it is cut out in solid blocks; in others, water is pumped down to dissolve the salt, and the resulting brine is brought to the surface and heated until the water boils away. The second method, solar evaporation, relies on the sun and the wind, and is used in warm, dry coastal regions." },
          { label: "D", text: "A solar salt works is a carefully managed series of shallow ponds. Sea water is first let in through a sluice gate into a large reservoir, where sand and mud settle to the bottom. From there it flows slowly through a chain of evaporation ponds. As the water evaporates, the brine becomes steadily more concentrated, and minerals such as calcium carbonate settle out along the way. When the brine is close to saturation, it is moved to crystallising pans, where a crust of salt forms on the surface and sinks. Workers then rake the crystals into heaps beside the pans to drain and dry before they are washed and packed." },
          { label: "E", text: "The process is slow. Depending on the weather, it can take several months for sea water to pass from the reservoir to the crystallising pans, and an unusually wet summer can sharply reduce the harvest. On the other hand, solar salt works use very little fuel, and the ponds often provide feeding grounds for wading birds, which has led some to be protected as nature reserves." },
          { label: "F", text: "In the kitchen, the differences between types of salt are smaller than their prices suggest. Chemically, almost all table salt and sea salt is sodium chloride. Some expensive sea salts contain traces of other minerals that may affect their colour or texture, but the amounts are too small to make a meaningful difference to health. Most table salt has an anti-caking agent added so that it pours freely, and in many countries iodine is also added, because a lack of iodine in the diet can cause health problems." },
        ],
      },
      groups: [
        {
          type: "tfng",
          title: "Questions 1 to 5",
          instructions: TFNG_INS,
          questions: [
            { number: 1, type: "tfng", prompt: "Salt was once the main method of preserving meat and fish.", answers: ["TRUE"], paragraph: "A", explanation: "A: before refrigeration, salt “was the main way to keep meat and fish from spoiling”." },
            { number: 2, type: "tfng", prompt: "Salt taxes affected rich and poor households equally.", answers: ["FALSE"], paragraph: "B", explanation: "B: the taxes “fell hardest on poorer households”." },
            { number: 3, type: "tfng", prompt: "Underground rock salt was formed when ancient seas dried up.", answers: ["TRUE"], paragraph: "C", explanation: "C: deposits were “left behind when ancient seas dried up”." },
            { number: 4, type: "tfng", prompt: "Pumping water into salt mines produces more salt than solar evaporation does.", answers: ["NOT GIVEN"], paragraph: "C", explanation: "C describes both methods but never compares how much salt each produces." },
            { number: 5, type: "tfng", prompt: "Solar salt works need large amounts of fuel.", answers: ["FALSE"], paragraph: "E", explanation: "E: “solar salt works use very little fuel”." },
          ],
        },
        {
          type: "diagram_labelling",
          title: "Questions 6 to 9",
          instructions: "Label the diagram. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          diagram: "salt-works",
          questions: [
            { number: 6, type: "diagram_labelling", prompt: "Label 6: where sea water is let in", answers: ["sluice gate", "gate"], wordLimit: 2, paragraph: "D", explanation: "D: sea water is let in “through a sluice gate”." },
            { number: 7, type: "diagram_labelling", prompt: "Label 7: where the brine becomes more concentrated", answers: ["evaporation ponds"], wordLimit: 2, paragraph: "D", explanation: "D: the water “flows slowly through a chain of evaporation ponds”." },
            { number: 8, type: "diagram_labelling", prompt: "Label 8: where a crust of salt forms", answers: ["crystallising pans", "crystallizing pans"], wordLimit: 2, paragraph: "D", explanation: "D: “crystallising pans, where a crust of salt forms”." },
            { number: 9, type: "diagram_labelling", prompt: "Label 9: where the crystals drain and dry", answers: ["heaps"], wordLimit: 2, paragraph: "D", explanation: "D: workers “rake the crystals into heaps beside the pans to drain and dry”." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 10 to 13",
          instructions: two("sentences"),
          questions: [
            { number: 10, type: "sentence_completion", prompt: "Salt keeps food from spoiling by drawing out", answers: ["water"], wordLimit: 2, paragraph: "A", explanation: "A: “salt draws water out of food”." },
            { number: 11, type: "sentence_completion", prompt: "When salt is dissolved underground, it reaches the surface in the form of", answers: ["brine"], wordLimit: 2, paragraph: "C", explanation: "C: “the resulting brine is brought to the surface”." },
            { number: 12, type: "sentence_completion", prompt: "Some salt works are protected as nature reserves because they offer feeding grounds for", answers: ["wading birds"], wordLimit: 2, paragraph: "E", explanation: "E: the ponds “provide feeding grounds for wading birds”." },
            { number: 13, type: "sentence_completion", prompt: "For health reasons, many countries add", tail: "to table salt.", answers: ["iodine"], wordLimit: 2, paragraph: "F", explanation: "F: “in many countries iodine is also added”." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Lessons in the open air",
        lede: "A growing number of schools teach part of every week outdoors. A writer who visited them makes the case.",
        paragraphs: [
          { label: "A", text: "When people picture a school, they picture a building: corridors, classrooms, rows of desks. Yet in a growing number of schools, part of every week is now spent outdoors, whatever the weather. Some of these schools are in the countryside, but many are in cities, where lessons take place in parks, playgrounds and even car parks. I have visited a dozen such schools over the past two years, and I have come away convinced that the idea deserves to be taken far more seriously than it usually is." },
          { label: "B", text: "The case for outdoor learning is often made in terms of health. Children who spend time outside are more physically active, and there is reasonable evidence that daylight helps to regulate sleep. These benefits are real, but I think they are the least interesting part of the argument. Physical activity could, after all, be increased simply by adding more sport to the timetable." },
          { label: "C", text: "What struck me most was the effect on how children learn. A mathematics lesson on measurement becomes something different when pupils have to work out the height of a tree using only its shadow and a metre stick. A science lesson on habitats is no longer a page in a book but a search under logs and stones. Teachers repeatedly told me that pupils who struggle to concentrate indoors often become the most engaged members of the class once the lesson moves outside." },
          { label: "D", text: "Critics raise practical objections, and some of them are fair. Outdoor lessons take longer to prepare, and teachers need training to run them safely. Bad weather calls for suitable clothing, which not every family can afford. Schools that have made outdoor learning work have usually solved this by keeping a supply of waterproof clothing that any child can borrow, an inexpensive measure that removes one of the most common excuses." },
          { label: "E", text: "A more serious objection is that time spent outdoors is time taken away from preparing for examinations. I do not find this convincing. The outdoor lessons I observed were not breaks from the curriculum; they taught the same content by other means. Nor is there any sign that pupils at these schools do worse in national tests, although it is too early to say whether they do better." },
          { label: "F", text: "Some advocates go further and argue that all lessons should take place outside. Here I part company with them. Writing a long essay, using a microscope or practising a musical instrument all benefit from a quiet, dry room with good light. Outdoor learning works best as one part of a varied week, not as a replacement for the classroom." },
          { label: "G", text: "If outdoor learning is to spread, the most important change is not in funding but in attitudes. Head teachers need to see it as a way of teaching, not as a reward for good behaviour or an activity for the last week of term. Where that shift has happened, the results speak for themselves." },
        ],
      },
      groups: [
        {
          type: "matching_headings",
          title: "Questions 14 to 18",
          instructions: "The passage has seven paragraphs, A to G. Choose the correct heading for paragraphs B to F from the list below. There are more headings than paragraphs.",
          options: [
            { value: "i", label: "Practical problems and a cheap solution" },
            { value: "ii", label: "A benefit that matters less than it seems" },
            { value: "iii", label: "Where the writer draws a line" },
            { value: "iv", label: "Learning by doing" },
            { value: "v", label: "No sacrifice in examination results" },
            { value: "vi", label: "The cost of building outdoor classrooms" },
            { value: "vii", label: "Why parents prefer indoor schools" },
            { value: "viii", label: "A change in thinking is needed" },
          ],
          questions: [
            { number: 14, type: "matching_headings", prompt: "Paragraph B", answers: ["ii"], paragraph: "B", explanation: "B: the health benefits are real but “the least interesting part of the argument”." },
            { number: 15, type: "matching_headings", prompt: "Paragraph C", answers: ["iv"], paragraph: "C", explanation: "C: measuring a tree, searching under logs: pupils learn by doing." },
            { number: 16, type: "matching_headings", prompt: "Paragraph D", answers: ["i"], paragraph: "D", explanation: "D: preparation, training and clothing, solved by a supply of clothing to borrow." },
            { number: 17, type: "matching_headings", prompt: "Paragraph E", answers: ["v"], paragraph: "E", explanation: "E: no sign that pupils do worse in national tests." },
            { number: 18, type: "matching_headings", prompt: "Paragraph F", answers: ["iii"], paragraph: "F", explanation: "F: the writer disagrees that all lessons should be outside." },
          ],
        },
        {
          type: "ynng",
          title: "Questions 19 to 23",
          instructions: YNNG_INS,
          questions: [
            { number: 19, type: "ynng", prompt: "Outdoor learning should be given more serious attention.", answers: ["YES"], paragraph: "A", explanation: "A: the idea “deserves to be taken far more seriously than it usually is”." },
            { number: 20, type: "ynng", prompt: "Health benefits are the strongest argument for outdoor learning.", answers: ["NO"], paragraph: "B", explanation: "B: the writer calls them “the least interesting part of the argument”." },
            { number: 21, type: "ynng", prompt: "Outdoor lessons take more time to prepare than indoor lessons.", answers: ["YES"], paragraph: "D", explanation: "D: some objections “are fair. Outdoor lessons take longer to prepare”." },
            { number: 22, type: "ynng", prompt: "Every lesson should eventually be taught outdoors.", answers: ["NO"], paragraph: "F", explanation: "F: “Here I part company with them.”" },
            { number: 23, type: "ynng", prompt: "Outdoor learning suits younger children better than older ones.", answers: ["NOT GIVEN"], paragraph: "F", explanation: "The writer never compares children of different ages." },
          ],
        },
        {
          type: "multiple_choice",
          title: "Questions 24 to 26",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            { number: 24, type: "multiple_choice", prompt: "According to paragraph A, where do outdoor lessons take place?", options: abcd("only in the countryside", "in both rural and urban areas", "mostly inside school buildings", "only in public parks"), answers: ["B"], paragraph: "A", explanation: "A: some schools are in the countryside, “but many are in cities”." },
            { number: 25, type: "multiple_choice", prompt: "Which example of an outdoor mathematics lesson does the writer give?", options: abcd("counting the trees in a park", "measuring a tree's height from its shadow", "drawing a map of the playground", "timing a running race"), answers: ["B"], paragraph: "C", explanation: "C: pupils “work out the height of a tree using only its shadow and a metre stick”." },
            { number: 26, type: "multiple_choice", prompt: "What does the writer see as the most important change needed?", options: abcd("more funding", "better clothing", "a change in attitudes", "more teacher training"), answers: ["C"], paragraph: "G", explanation: "G: “the most important change is not in funding but in attitudes”." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Finding the way",
        lede: "Birds, turtles and fish cross thousands of kilometres and arrive where they need to be. How?",
        paragraphs: [
          { label: "A", text: "Every autumn, billions of birds leave their breeding grounds and fly to places they may never have seen before, sometimes thousands of kilometres away. Young birds of many species make this first journey alone, without adults to follow, yet they arrive in the right region. How they do it has puzzled scientists for well over a century, and although much has been learnt, the full answer is still not known." },
          { label: "B", text: "One part of the answer is the sun. Experiments with caged birds have shown that, during the migration season, they become restless and tend to face in the direction in which they would normally fly. When the apparent position of the sun was shifted using mirrors, the birds changed direction accordingly. Because the sun moves across the sky during the day, using it as a compass also requires an accurate sense of time, which birds appear to have in the form of an internal clock." },
          { label: "C", text: "Many birds migrate at night, however, and for them the stars matter. In a series of experiments in a planetarium, young birds raised under an artificial night sky learnt to orient themselves by the point around which the stars appeared to rotate. When the projected sky was made to rotate around a different star, the birds adjusted their heading to match. This suggests that what they learn is not a fixed map of the constellations but the centre of rotation, which in the northern hemisphere lies close to the Pole Star." },
          { label: "D", text: "A third cue is the Earth's magnetic field. Birds kept in conditions where the field was artificially altered changed the direction in which they tried to fly. Exactly how they sense the field is still debated. One theory proposes that it involves special molecules in the eye, which would mean that birds may in some sense see the magnetic field; another points to tiny particles of iron-containing minerals in the beak. The two mechanisms are not mutually exclusive, and both may play a role." },
          { label: "E", text: "Birds are not the only long-distance navigators. Sea turtles hatch on sandy beaches, swim out to sea and spend years crossing entire oceans, yet many females return to lay their eggs on the same stretch of coast where they themselves hatched. Researchers believe the turtles learn the particular magnetic signature of their home beach as hatchlings and later search for it. Salmon perform a similar feat, finding their way back from the ocean to their home river and then relying largely on smell to identify the exact stream." },
          { label: "F", text: "Human activity may be making these journeys harder. Bright artificial lights can disorient birds flying at night, drawing them towards cities and lit buildings, and newly hatched turtles can head inland towards street lights instead of towards the sea. Some coastal towns now dim their lights during the nesting season, and several cities switch off decorative lighting on tall buildings during the main migration periods." },
        ],
      },
      groups: [
        {
          type: "matching_information",
          title: "Questions 27 to 31",
          instructions: "The passage has six paragraphs, A to F. Which paragraph contains the following information? You may use any letter more than once.",
          options: letters("A", "B", "C", "D", "E", "F"),
          questions: [
            { number: 27, type: "matching_information", prompt: "an example of animals relying on their sense of smell", answers: ["E"], paragraph: "E", explanation: "E: salmon rely “largely on smell to identify the exact stream”." },
            { number: 28, type: "matching_information", prompt: "a description of how moving the apparent position of the sun affected birds", answers: ["B"], paragraph: "B", explanation: "B: when the sun's position was shifted with mirrors, the birds changed direction." },
            { number: 29, type: "matching_information", prompt: "two possible explanations for one ability", answers: ["D"], paragraph: "D", explanation: "D: molecules in the eye, or iron-containing particles in the beak." },
            { number: 30, type: "matching_information", prompt: "steps taken to reduce a harmful effect of human activity", answers: ["F"], paragraph: "F", explanation: "F: towns dim lights and cities switch off decorative lighting." },
            { number: 31, type: "matching_information", prompt: "a mention of birds that travel without older birds to guide them", answers: ["A"], paragraph: "A", explanation: "A: young birds “make this first journey alone, without adults to follow”." },
          ],
        },
        {
          type: "multiple_choice",
          title: "Questions 32 to 35",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            { number: 32, type: "multiple_choice", prompt: "In the planetarium experiments, what did the young birds learn to use?", options: abcd("the shapes of particular constellations", "the brightest star in the sky", "the point around which the stars rotate", "the position of the moon"), answers: ["C"], paragraph: "C", explanation: "C: what they learn is “the centre of rotation”, not a fixed map of constellations." },
            { number: 33, type: "multiple_choice", prompt: "Why do birds that steer by the sun need a sense of time?", options: abcd("The sun's position changes during the day.", "They only migrate in the morning.", "Days become shorter in autumn.", "The sun cannot be seen at night."), answers: ["A"], paragraph: "B", explanation: "B: “Because the sun moves across the sky during the day”, they need an internal clock." },
            { number: 34, type: "multiple_choice", prompt: "What does the writer say about the two theories of magnetic sensing?", options: abcd("One has been proved wrong.", "Both may be correct.", "Neither has been tested.", "They apply to different species."), answers: ["B"], paragraph: "D", explanation: "D: they “are not mutually exclusive, and both may play a role”." },
            { number: 35, type: "multiple_choice", prompt: "According to paragraph E, many female sea turtles", options: abcd("lay eggs on many different beaches.", "return to the coast where they hatched.", "follow other turtles back to land.", "stay close to the shore all their lives."), answers: ["B"], paragraph: "E", explanation: "E: many females return “to the same stretch of coast where they themselves hatched”." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 36 to 40",
          instructions: two("sentences"),
          questions: [
            { number: 36, type: "sentence_completion", prompt: "In the migration season, birds kept in cages become", answers: ["restless"], wordLimit: 2, paragraph: "B", explanation: "B: “they become restless”." },
            { number: 37, type: "sentence_completion", prompt: "To use the sun as a compass, birds rely on an", tail: "that tells them the time.", answers: ["internal clock"], wordLimit: 2, paragraph: "B", explanation: "B: birds have a sense of time “in the form of an internal clock”." },
            { number: 38, type: "sentence_completion", prompt: "One theory suggests that molecules in a bird's", tail: "detect the magnetic field.", answers: ["eye", "eyes"], wordLimit: 2, paragraph: "D", explanation: "D: “special molecules in the eye”." },
            { number: 39, type: "sentence_completion", prompt: "Turtles may find their home beach by recognising its magnetic", answers: ["signature"], wordLimit: 2, paragraph: "E", explanation: "E: turtles learn “the particular magnetic signature of their home beach”." },
            { number: 40, type: "sentence_completion", prompt: "Newly hatched turtles may move inland towards", tail: "instead of the sea.", answers: ["street lights", "streetlights"], wordLimit: 2, paragraph: "F", explanation: "F: hatchlings “head inland towards street lights instead of towards the sea”." },
          ],
        },
      ],
    },
  ],
};

export const FULL_TESTS: ReadingTest[] = [FULL_TEST_1];
