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

export const FULL_TEST_2: ReadingTest = {
  id: "full-2",
  title: "Full Reading Test 2",
  subtitle: "3 passages · 40 questions",
  mode: "full",
  durationMin: 60,
  parts: [
    {
      passage: {
        title: "The humble pencil",
        lede: "An everyday tool with a surprisingly complicated history and manufacture.",
        paragraphs: [
          { label: "A", text: "The pencil is so ordinary that it is easy to forget how much thought has gone into it. Billions are made every year, and a single one can draw a line many kilometres long before it is used up. Yet the object we know today is the result of several centuries of experiment, accident and steady improvement, and its name still carries a reminder of a mistake." },
          { label: "B", text: "That mistake concerns the material in its core. People still speak of pencil lead, but pencils have never contained the metal. In the sixteenth century, a large deposit of unusually pure graphite was found in northern England. At the time, the black, greasy substance was thought to be a form of lead, and it was named accordingly. Shepherds are said to have used it to mark their sheep, and before long it was being cut into sticks for writing and drawing." },
          { label: "C", text: "Pure graphite of that quality turned out to be rare, and the English deposit was guarded closely. Elsewhere, makers had to find ways to use poorer graphite, and the most important breakthrough came at the end of the eighteenth century, when powdered graphite was mixed with clay and water, formed into thin rods and baked. This method made it possible to produce good pencils almost anywhere. It also allowed makers to control hardness: the more clay in the mixture, the harder the pencil and the paler its line, while more graphite gives a softer, darker mark." },
          { label: "D", text: "The modern process follows the same principle. The graphite and clay are ground together, mixed with water into a paste and pressed through a narrow opening to form long strings, which are cut into lengths and dried. The rods are then baked in a kiln at a very high temperature, which hardens them, before being soaked in wax so that they glide smoothly across paper. Meanwhile, the wood is prepared separately. Blocks of cedar are cut into thin slats, and parallel grooves are cut into each slat. The leads are laid in the grooves, a second slat is glued on top, and the sandwich is pressed until the glue sets. Finally, the blocks are cut into individual pencils, which are shaped and painted, and many are fitted with an eraser." },
          { label: "E", text: "The choice of wood matters more than most users realise. A good pencil wood must be soft enough to sharpen easily, yet straight-grained so that it does not split. Cedar has long been preferred for these reasons, and manufacturers have increasingly turned to wood from managed forests. Some companies have experimented with pencils made from recycled paper or plastic, though these are usually harder to sharpen cleanly." },
          { label: "F", text: "Despite the spread of computers and tablets, the pencil has not disappeared. Artists value the range of tones it can produce, carpenters use it to mark measurements on wood, and many students prefer it for mathematics because mistakes can be rubbed out. It needs no battery, works at almost any angle and can even write in conditions where ink would freeze, which helps to explain why the simple pencil has survived every new technology so far." },
        ],
      },
      groups: [
        {
          type: "tfng",
          title: "Questions 1 to 5",
          instructions: TFNG_INS,
          questions: [
            { number: 1, type: "tfng", prompt: "Pencils have always contained a small amount of lead.", answers: ["FALSE"], paragraph: "B", explanation: "B: “pencils have never contained the metal”." },
            { number: 2, type: "tfng", prompt: "The graphite found in England was at first believed to be lead.", answers: ["TRUE"], paragraph: "B", explanation: "B: it “was thought to be a form of lead”." },
            { number: 3, type: "tfng", prompt: "The English graphite deposit was the largest in the world.", answers: ["NOT GIVEN"], paragraph: "B", explanation: "B calls it a large deposit, but never compares it with deposits elsewhere." },
            { number: 4, type: "tfng", prompt: "Adding more clay to the mixture produces a darker line.", answers: ["FALSE"], paragraph: "C", explanation: "C: more clay makes the pencil harder “and the paler its line”." },
            { number: 5, type: "tfng", prompt: "Pencils made from recycled materials are often harder to sharpen.", answers: ["TRUE"], paragraph: "E", explanation: "E: they “are usually harder to sharpen cleanly”." },
          ],
        },
        {
          type: "diagram_labelling",
          title: "Questions 6 to 9",
          instructions: "Complete the flow chart. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          diagram: "pencil-process",
          questions: [
            { number: 6, type: "diagram_labelling", prompt: "Gap 6: graphite is ground and mixed with", answers: ["clay"], wordLimit: 2, paragraph: "D", explanation: "D: “The graphite and clay are ground together”." },
            { number: 7, type: "diagram_labelling", prompt: "Gap 7: the rods are hardened in a", answers: ["kiln"], wordLimit: 2, paragraph: "D", explanation: "D: “The rods are then baked in a kiln”." },
            { number: 8, type: "diagram_labelling", prompt: "Gap 8: blocks of cedar are cut into", answers: ["thin slats", "slats"], wordLimit: 2, paragraph: "D", explanation: "D: “Blocks of cedar are cut into thin slats”." },
            { number: 9, type: "diagram_labelling", prompt: "Gap 9: the pencils are shaped and", answers: ["painted"], wordLimit: 2, paragraph: "D", explanation: "D: the pencils “are shaped and painted”." },
          ],
        },
        {
          type: "multiple_choice",
          title: "Questions 10 to 13",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            { number: 10, type: "multiple_choice", prompt: "What was the importance of the late eighteenth-century method?", options: abcd("It made the English graphite last longer.", "It allowed good pencils to be made from poorer graphite.", "It removed the need to bake the leads.", "It made pencils cheaper than pens."), answers: ["B"], paragraph: "C", explanation: "C: mixing graphite with clay “made it possible to produce good pencils almost anywhere”, using poorer graphite." },
            { number: 11, type: "multiple_choice", prompt: "Why are the leads soaked in wax?", options: abcd("to make them darker", "to protect them from water", "to help them move smoothly on paper", "to make them stick to the wood"), answers: ["C"], paragraph: "D", explanation: "D: they are soaked in wax “so that they glide smoothly across paper”." },
            { number: 12, type: "multiple_choice", prompt: "According to paragraph E, a good pencil wood must be", options: abcd("hard and heavy.", "soft and straight-grained.", "dark and smooth.", "cheap and recycled."), answers: ["B"], paragraph: "E", explanation: "E: “soft enough to sharpen easily, yet straight-grained”." },
            { number: 13, type: "multiple_choice", prompt: "Which advantage of pencils is NOT mentioned in paragraph F?", options: abcd("They need no battery.", "They work at almost any angle.", "They are cheaper than other tools.", "They can write where ink would freeze."), answers: ["C"], paragraph: "F", explanation: "F mentions batteries, angles and freezing ink, but not price." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Taking back the city centre",
        lede: "Should cars be banned from the heart of our cities? A transport writer argues the case, with some reservations.",
        paragraphs: [
          { label: "A", text: "Walk through the centre of almost any large city and you will notice how much of the space is given to cars, moving or parked. Pavements are narrow, crossings are few, and the noise rarely stops. Over the past twenty years, a number of cities have begun to reverse this, closing central streets to private vehicles and handing them back to people on foot and on bicycles. I believe this is one of the most sensible changes a city can make." },
          { label: "B", text: "The usual objection comes from shopkeepers, who fear that customers who cannot drive to their door will go elsewhere. It is an understandable worry, but in my experience it is usually mistaken. Surveys of shoppers repeatedly show that business owners overestimate how many of their customers arrive by car. People on foot tend to visit more often, stay longer and look in more windows than people who drive in, park and leave." },
          { label: "C", text: "The benefits for health are harder to dispute. Fewer cars mean cleaner air, and cleaner air means fewer breathing problems, particularly among children and older people. Quieter streets also make it easier to sleep, talk and think. And when walking and cycling feel safe and pleasant, people do more of them, which brings further gains." },
          { label: "D", text: "None of this means that closing streets is simple. A ban introduced overnight, without good public transport in place, simply pushes traffic onto neighbouring roads and makes life harder for people who have no alternative to driving. Disabled people, delivery drivers and those who work unusual hours all need to be considered from the start, not as an afterthought. The cities that have done this well have phased the changes in over several years and kept exemptions for those who genuinely need them." },
          { label: "E", text: "There is also the question of who benefits. When a city centre becomes calmer and more attractive, rents often rise, and the small shops and residents that gave the area its character can be pushed out. I do not think this is a reason to keep the cars, but it is a reason for city governments to protect affordable housing and local businesses as part of the same plan." },
          { label: "F", text: "Perhaps the strongest argument for car-free centres is the simplest: people like them. In city after city, the initial protests have faded once the changes were in place, and few residents would now vote to bring the traffic back. The question for most cities is no longer whether to reduce cars in the centre, but how quickly and how fairly to do it." },
        ],
      },
      groups: [
        {
          type: "ynng",
          title: "Questions 14 to 19",
          instructions: YNNG_INS,
          questions: [
            { number: 14, type: "ynng", prompt: "Closing central streets to cars is a sensible policy.", answers: ["YES"], paragraph: "A", explanation: "A: “I believe this is one of the most sensible changes a city can make.”" },
            { number: 15, type: "ynng", prompt: "Shopkeepers are usually right to fear losing customers.", answers: ["NO"], paragraph: "B", explanation: "B: the worry is understandable “but in my experience it is usually mistaken”." },
            { number: 16, type: "ynng", prompt: "Shoppers on foot visit shops more often than those who drive.", answers: ["YES"], paragraph: "B", explanation: "B: “People on foot tend to visit more often”." },
            { number: 17, type: "ynng", prompt: "Car bans should be introduced as quickly as possible.", answers: ["NO"], paragraph: "D", explanation: "D: a ban introduced overnight causes problems; good cities “phased the changes in over several years”." },
            { number: 18, type: "ynng", prompt: "Rising rents are a good reason to keep cars in city centres.", answers: ["NO"], paragraph: "E", explanation: "E: “I do not think this is a reason to keep the cars”." },
            { number: 19, type: "ynng", prompt: "Electric cars should be allowed in car-free areas.", answers: ["NOT GIVEN"], paragraph: "D", explanation: "The writer never mentions electric cars." },
          ],
        },
        {
          type: "matching_information",
          title: "Questions 20 to 23",
          instructions: "The passage has six paragraphs, A to F. Which paragraph contains the following information? You may use any letter more than once.",
          options: letters("A", "B", "C", "D", "E", "F"),
          questions: [
            { number: 20, type: "matching_information", prompt: "groups of people whose needs must be planned for", answers: ["D"], paragraph: "D", explanation: "D: disabled people, delivery drivers and those who work unusual hours." },
            { number: 21, type: "matching_information", prompt: "a description of how city centres look today", answers: ["A"], paragraph: "A", explanation: "A: narrow pavements, few crossings, constant noise." },
            { number: 22, type: "matching_information", prompt: "a possible unwanted effect on local residents", answers: ["E"], paragraph: "E", explanation: "E: rising rents can push out residents and small shops." },
            { number: 23, type: "matching_information", prompt: "a change in public opinion over time", answers: ["F"], paragraph: "F", explanation: "F: initial protests faded once the changes were in place." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 24 to 26",
          instructions: two("sentences"),
          questions: [
            { number: 24, type: "sentence_completion", prompt: "Business owners tend to overestimate how many customers arrive by", answers: ["car"], wordLimit: 2, paragraph: "B", explanation: "B: owners “overestimate how many of their customers arrive by car”." },
            { number: 25, type: "sentence_completion", prompt: "Without good", tail: "in place, a sudden ban moves traffic onto other roads.", answers: ["public transport"], wordLimit: 2, paragraph: "D", explanation: "D: “without good public transport in place”." },
            { number: 26, type: "sentence_completion", prompt: "City governments should protect local businesses and", answers: ["affordable housing"], wordLimit: 2, paragraph: "E", explanation: "E: “protect affordable housing and local businesses”." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Sleep and memory",
        lede: "Scientists increasingly see sleep not as time lost, but as time the brain uses to learn.",
        paragraphs: [
          { label: "A", text: "For much of history, sleep was seen as a period of rest in which little of importance happened. Over the past few decades, however, researchers have built up a very different picture. While the body is still, the brain remains busy, and a growing body of evidence suggests that some of this activity helps to strengthen and organise what we learnt during the day." },
          { label: "B", text: "A typical night's sleep is made up of several cycles, each lasting roughly ninety minutes. Within each cycle, the brain moves through lighter stages of sleep into deep, slow-wave sleep and then into rapid eye movement, or REM, sleep, the stage most strongly associated with vivid dreams. Deep sleep is more common in the first half of the night, while REM sleep becomes longer towards the morning." },
          { label: "C", text: "Many studies follow a similar design. Volunteers learn something, such as a list of word pairs or a sequence of finger movements, and are then tested after a period that either includes sleep or does not. Again and again, those who have slept remember more. Recordings of brain activity suggest that during deep sleep, memories of recent events are replayed, as if the brain were rehearsing them and transferring them into longer-term storage." },
          { label: "D", text: "Sleep does not only preserve memories; it may also help us to make sense of them. In one well-known type of experiment, volunteers solved problems that contained a hidden rule which made the task much quicker. People who slept between attempts were considerably more likely to discover the rule than those who stayed awake for the same length of time. Some researchers believe that REM sleep, in particular, helps the brain to link new information with what it already knows." },
          { label: "E", text: "Even a short sleep during the day can help. Naps of under half an hour have been found to improve alertness and performance on some memory tasks, without leaving people feeling heavy and confused afterwards, which can happen when a nap lasts long enough to reach deep sleep." },
          { label: "F", text: "These findings have practical consequences. Students who stay up all night before an examination may be undermining the very learning they are trying to secure. The problem is made worse for teenagers, whose body clocks naturally shift later during adolescence, so that they find it hard to fall asleep early but must still get up for school. This has led some schools to experiment with later start times, and several have reported improvements in attendance and attention." },
        ],
      },
      groups: [
        {
          type: "matching_headings",
          title: "Questions 27 to 32",
          instructions: "The passage has six paragraphs, A to F. Choose the correct heading for each paragraph from the list below. There are more headings than paragraphs.",
          options: [
            { value: "i", label: "How sleep is organised through the night" },
            { value: "ii", label: "Implications for young people and schools" },
            { value: "iii", label: "A changing view of what sleep is for" },
            { value: "iv", label: "The benefits of a brief rest" },
            { value: "v", label: "Seeing patterns after sleeping" },
            { value: "vi", label: "Why some people need less sleep" },
            { value: "vii", label: "Testing memory with and without sleep" },
            { value: "viii", label: "The dangers of sleeping pills" },
          ],
          questions: [
            { number: 27, type: "matching_headings", prompt: "Paragraph A", answers: ["iii"], paragraph: "A", explanation: "A: sleep was seen as rest, but researchers now have “a very different picture”." },
            { number: 28, type: "matching_headings", prompt: "Paragraph B", answers: ["i"], paragraph: "B", explanation: "B: cycles, stages, and when each stage occurs." },
            { number: 29, type: "matching_headings", prompt: "Paragraph C", answers: ["vii"], paragraph: "C", explanation: "C: volunteers are tested after a period with or without sleep." },
            { number: 30, type: "matching_headings", prompt: "Paragraph D", answers: ["v"], paragraph: "D", explanation: "D: sleepers were more likely to discover a hidden rule." },
            { number: 31, type: "matching_headings", prompt: "Paragraph E", answers: ["iv"], paragraph: "E", explanation: "E: naps of under half an hour." },
            { number: 32, type: "matching_headings", prompt: "Paragraph F", answers: ["ii"], paragraph: "F", explanation: "F: students, teenagers' body clocks and later school start times." },
          ],
        },
        {
          type: "tfng",
          title: "Questions 33 to 36",
          instructions: TFNG_INS,
          questions: [
            { number: 33, type: "tfng", prompt: "Each sleep cycle lasts around an hour and a half.", answers: ["TRUE"], paragraph: "B", explanation: "B: each cycle lasts “roughly ninety minutes”." },
            { number: 34, type: "tfng", prompt: "REM sleep is longest at the start of the night.", answers: ["FALSE"], paragraph: "B", explanation: "B: REM sleep “becomes longer towards the morning”." },
            { number: 35, type: "tfng", prompt: "Most people dream in colour.", answers: ["NOT GIVEN"], paragraph: "B", explanation: "Dreams are mentioned, but not whether they are in colour." },
            { number: 36, type: "tfng", prompt: "Long naps can leave people feeling confused.", answers: ["TRUE"], paragraph: "E", explanation: "E: a nap long enough to reach deep sleep can leave people “heavy and confused”." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 37 to 40",
          instructions: two("sentences"),
          questions: [
            { number: 37, type: "sentence_completion", prompt: "During deep sleep, recent memories appear to be", answers: ["replayed"], wordLimit: 2, paragraph: "C", explanation: "C: “memories of recent events are replayed”." },
            { number: 38, type: "sentence_completion", prompt: "Volunteers who slept were more likely to find a", tail: "that made the task quicker.", answers: ["hidden rule"], wordLimit: 2, paragraph: "D", explanation: "D: problems “contained a hidden rule which made the task much quicker”." },
            { number: 39, type: "sentence_completion", prompt: "During adolescence, teenagers' body clocks naturally", answers: ["shift later"], wordLimit: 2, paragraph: "F", explanation: "F: “whose body clocks naturally shift later”." },
            { number: 40, type: "sentence_completion", prompt: "Some schools with later start times report better attention and", answers: ["attendance"], wordLimit: 2, paragraph: "F", explanation: "F: “improvements in attendance and attention”." },
          ],
        },
      ],
    },
  ],
};

export const FULL_TEST_3: ReadingTest = {
  id: "full-3",
  title: "Full Reading Test 3",
  subtitle: "3 passages · 40 questions",
  mode: "full",
  durationMin: 60,
  parts: [
    {
      passage: {
        title: "The long road to the modern bicycle",
        lede: "The bicycle took most of the nineteenth century to reach the shape we know today.",
        paragraphs: [
          { label: "A", text: "The bicycle looks so simple that it is tempting to think it was invented all at once. In fact, its familiar form emerged slowly, through a series of designs that each solved one problem while creating another. Several of those designs were popular for a time and then disappeared almost completely." },
          { label: "B", text: "The earliest ancestor, which appeared in the early nineteenth century, had two wheels in a line and a wooden frame, but no pedals at all. Riders sat astride it and pushed themselves along with their feet, rather like a child on a modern balance bike. These running machines were briefly fashionable among wealthy young men, but they were heavy, hard to steer and of little practical use on the rough roads of the time." },
          { label: "C", text: "The next important step was to attach pedals directly to the front wheel. This allowed riders to keep their feet off the ground, but it created a new limitation: with each turn of the pedals, the wheel turned exactly once, so the only way to travel faster was to make the front wheel bigger. The result was the high-wheeler, whose front wheel could be taller than a man. It was fast on a good road, but the rider sat so high that a sudden stop could throw him over the handlebars, and riding it was regarded as a dangerous sport for the young and athletic." },
          { label: "D", text: "The design that finally replaced it became known as the safety bicycle. Its two wheels were of similar size, and the rider sat between them on a saddle low enough to put a foot on the ground. The key change was the chain, which connected the pedals to the rear wheel through a large chainwheel and a smaller sprocket. Because the chainwheel had more teeth than the sprocket, each turn of the pedals turned the rear wheel more than once, so speed no longer depended on wheel size." },
          { label: "E", text: "One more improvement made the safety bicycle truly comfortable: the pneumatic tyre, a rubber tube filled with air. Earlier bicycles had run on solid rubber or even iron rims, and every stone in the road was felt by the rider. Air-filled tyres absorbed much of this shaking and also allowed bicycles to roll more easily." },
          { label: "F", text: "With these changes in place, the bicycle spread rapidly. For many people it offered a cheap form of personal transport for the first time, allowing workers to live further from factories and making it easier to travel between villages. It was also widely seen as giving women greater freedom of movement, and it encouraged changes in clothing that made riding practical." },
        ],
      },
      groups: [
        {
          type: "diagram_labelling",
          title: "Questions 1 to 4",
          instructions: "Label the diagram. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          diagram: "bicycle",
          questions: [
            { number: 1, type: "diagram_labelling", prompt: "Label 1: connects the pedals to the rear wheel", answers: ["chain"], wordLimit: 2, paragraph: "D", explanation: "D: “the chain, which connected the pedals to the rear wheel”." },
            { number: 2, type: "diagram_labelling", prompt: "Label 2: where the rider sits", answers: ["saddle"], wordLimit: 2, paragraph: "D", explanation: "D: “the rider sat between them on a saddle”." },
            { number: 3, type: "diagram_labelling", prompt: "Label 3: a rubber tube filled with air", answers: ["pneumatic tyre", "pneumatic tyres", "pneumatic tire"], wordLimit: 2, paragraph: "E", explanation: "E: “the pneumatic tyre, a rubber tube filled with air”." },
            { number: 4, type: "diagram_labelling", prompt: "Label 4: what the rider pushes with their feet", answers: ["pedals", "pedal"], wordLimit: 2, paragraph: "D", explanation: "D: the chain connected “the pedals to the rear wheel”." },
          ],
        },
        {
          type: "tfng",
          title: "Questions 5 to 9",
          instructions: TFNG_INS,
          questions: [
            { number: 5, type: "tfng", prompt: "The earliest two-wheeled machines had no pedals.", answers: ["TRUE"], paragraph: "B", explanation: "B: it had “no pedals at all”." },
            { number: 6, type: "tfng", prompt: "Running machines were widely used by working people.", answers: ["FALSE"], paragraph: "B", explanation: "B: they were fashionable among wealthy young men and “of little practical use”." },
            { number: 7, type: "tfng", prompt: "On a high-wheeler, the front wheel turned once for each turn of the pedals.", answers: ["TRUE"], paragraph: "C", explanation: "C: “with each turn of the pedals, the wheel turned exactly once”." },
            { number: 8, type: "tfng", prompt: "High-wheelers were cheaper to buy than safety bicycles.", answers: ["NOT GIVEN"], paragraph: "C", explanation: "The passage never compares the prices of the two designs." },
            { number: 9, type: "tfng", prompt: "Pneumatic tyres made bicycles harder to push along.", answers: ["FALSE"], paragraph: "E", explanation: "E: they “allowed bicycles to roll more easily”." },
          ],
        },
        {
          type: "multiple_choice",
          title: "Questions 10 to 13",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            { number: 10, type: "multiple_choice", prompt: "Why did high-wheelers have such large front wheels?", options: abcd("to make them easier to steer", "to make them faster", "to make them safer to stop", "to carry heavier riders"), answers: ["B"], paragraph: "C", explanation: "C: “the only way to travel faster was to make the front wheel bigger”." },
            { number: 11, type: "multiple_choice", prompt: "What was the main danger of riding a high-wheeler?", options: abcd("The wheels often broke.", "The rider could be thrown forward when stopping suddenly.", "The pedals were hard to reach.", "It could not be ridden on rough roads."), answers: ["B"], paragraph: "C", explanation: "C: “a sudden stop could throw him over the handlebars”." },
            { number: 12, type: "multiple_choice", prompt: "On the safety bicycle, speed no longer depended on", options: abcd("the size of the wheels.", "the weight of the rider.", "the type of tyre.", "the height of the saddle."), answers: ["A"], paragraph: "D", explanation: "D: “speed no longer depended on wheel size”." },
            { number: 13, type: "multiple_choice", prompt: "According to paragraph F, the bicycle allowed workers to", options: abcd("work shorter hours.", "live further from their workplace.", "earn higher wages.", "travel abroad more easily."), answers: ["B"], paragraph: "F", explanation: "F: “allowing workers to live further from factories”." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Letting nature back in",
        lede: "Rewilding projects let land return to a wilder state. A conservation writer weighs the idea.",
        paragraphs: [
          { label: "A", text: "Traditional conservation has often meant protecting particular species or habitats by managing them closely: cutting back scrub, controlling water levels, planting the right trees. Rewilding takes a different approach. Instead of deciding in detail what a piece of land should look like, it aims to restore natural processes, such as grazing, flooding and the movement of animals, and then to step back and let the landscape find its own shape." },
          { label: "B", text: "I find much of this appealing. Many managed nature reserves are small and isolated, and keeping them in a fixed state requires constant work and money. A larger area where natural processes are allowed to operate may, over time, support a greater variety of wildlife and need less intervention. On several former farms where rewilding has been tried, the number of birds, insects and plants has risen markedly within a decade." },
          { label: "C", text: "The most controversial part of rewilding is the return of animals that have long been absent, particularly large ones. Bringing back grazing animals such as wild cattle or horses is now fairly common, and I think it is justified, because their feeding and trampling create the varied patchwork of habitats on which many smaller species depend. The return of predators such as wolves or lynx is a different matter, and I understand why farmers who keep sheep are anxious about it." },
          { label: "D", text: "Critics also argue that rewilding takes land out of food production at a time when the world needs more food. This argument deserves an answer, but it is weaker than it first appears. Much of the land used for rewilding has been poor farmland that produced little and depended heavily on public money. Using it to store carbon, hold back floodwater and support wildlife may be a better use of that money." },
          { label: "E", text: "What concerns me more is that rewilding is sometimes presented as a project that excludes people. If local communities see it as something imposed on them by outsiders, it will fail, however good the science. The most successful schemes I have seen involve local people from the beginning, create jobs in tourism and land management, and allow traditional activities such as walking to continue." },
          { label: "F", text: "Rewilding is not a replacement for every other kind of conservation, and it will not suit every landscape. But as one approach among several, it offers something that careful management alone cannot: the chance to see what nature does when it is given room." },
        ],
      },
      groups: [
        {
          type: "matching_headings",
          title: "Questions 14 to 18",
          instructions: "The passage has six paragraphs, A to F. Choose the correct heading for paragraphs A to E from the list below. There are more headings than paragraphs.",
          options: [
            { value: "i", label: "A different way of protecting nature" },
            { value: "ii", label: "Bringing animals back, with one reservation" },
            { value: "iii", label: "The importance of local support" },
            { value: "iv", label: "Answering a concern about food" },
            { value: "v", label: "Early results that are encouraging" },
            { value: "vi", label: "The history of national parks" },
            { value: "vii", label: "How rewilding is funded abroad" },
          ],
          questions: [
            { number: 14, type: "matching_headings", prompt: "Paragraph A", answers: ["i"], paragraph: "A", explanation: "A: rewilding takes “a different approach” to conservation." },
            { number: 15, type: "matching_headings", prompt: "Paragraph B", answers: ["v"], paragraph: "B", explanation: "B: numbers of birds, insects and plants “risen markedly within a decade”." },
            { number: 16, type: "matching_headings", prompt: "Paragraph C", answers: ["ii"], paragraph: "C", explanation: "C: grazing animals are justified; predators are “a different matter”." },
            { number: 17, type: "matching_headings", prompt: "Paragraph D", answers: ["iv"], paragraph: "D", explanation: "D: responds to the argument that rewilding takes land out of food production." },
            { number: 18, type: "matching_headings", prompt: "Paragraph E", answers: ["iii"], paragraph: "E", explanation: "E: schemes fail if local communities feel excluded." },
          ],
        },
        {
          type: "ynng",
          title: "Questions 19 to 23",
          instructions: YNNG_INS,
          questions: [
            { number: 19, type: "ynng", prompt: "Small, isolated nature reserves are expensive to keep in a fixed state.", answers: ["YES"], paragraph: "B", explanation: "B: keeping them fixed “requires constant work and money”." },
            { number: 20, type: "ynng", prompt: "Reintroducing grazing animals cannot be justified.", answers: ["NO"], paragraph: "C", explanation: "C: “I think it is justified”." },
            { number: 21, type: "ynng", prompt: "Sheep farmers' worries about predators are understandable.", answers: ["YES"], paragraph: "C", explanation: "C: “I understand why farmers who keep sheep are anxious”." },
            { number: 22, type: "ynng", prompt: "Wolves should be returned to every country where they once lived.", answers: ["NOT GIVEN"], paragraph: "C", explanation: "The writer gives no view on returning wolves everywhere." },
            { number: 23, type: "ynng", prompt: "Rewilding should replace all other forms of conservation.", answers: ["NO"], paragraph: "F", explanation: "F: “Rewilding is not a replacement for every other kind of conservation”." },
          ],
        },
        {
          type: "multiple_choice",
          title: "Questions 24 to 26",
          instructions: "Choose the correct letter, A, B, C or D.",
          questions: [
            { number: 24, type: "multiple_choice", prompt: "What does rewilding mainly aim to restore?", options: abcd("particular rare species", "natural processes", "traditional farming methods", "planted forests"), answers: ["B"], paragraph: "A", explanation: "A: “it aims to restore natural processes”." },
            { number: 25, type: "multiple_choice", prompt: "Why does the writer support the return of grazing animals?", options: abcd("They attract tourists.", "They reduce the risk of fire.", "They create a variety of habitats for smaller species.", "They provide meat for local people."), answers: ["C"], paragraph: "C", explanation: "C: they create “the varied patchwork of habitats on which many smaller species depend”." },
            { number: 26, type: "multiple_choice", prompt: "What does the writer say about much of the land used for rewilding?", options: abcd("It was very productive farmland.", "It was poor farmland that relied on public money.", "It had never been farmed.", "It belonged to national parks."), answers: ["B"], paragraph: "D", explanation: "D: it “has been poor farmland that produced little and depended heavily on public money”." },
          ],
        },
      ],
    },
    {
      passage: {
        title: "Why we put things off",
        lede: "Procrastination is often blamed on laziness. Research suggests a different explanation.",
        paragraphs: [
          { label: "A", text: "Almost everyone delays tasks they know they should do, and for some people the habit causes real harm, from missed deadlines to unpaid bills. Procrastination is commonly treated as a problem of time management or simple laziness. Psychologists who study it increasingly describe it in another way: as a problem of managing emotions." },
          { label: "B", text: "On this view, people do not put off tasks because they are unaware of the time, but because the task brings an unpleasant feeling, such as boredom, anxiety or self-doubt. Delaying it provides immediate relief from that feeling. The relief is real but short-lived, and it comes at a cost later, when the task still has to be done in less time, often accompanied by guilt. Because the relief arrives at once and the cost arrives later, the habit is easily reinforced." },
          { label: "C", text: "This also helps to explain why some tasks are delayed more than others. Tasks that are unclear, with no obvious first step, are particularly likely to be postponed, as are those that seem to test a person's ability. A student who believes that an essay will reveal whether they are really intelligent may find it far harder to begin than one who sees it as a routine exercise." },
          { label: "D", text: "Perhaps surprisingly, harsh self-criticism tends to make matters worse. In one study, students who forgave themselves for putting off revision before a first examination procrastinated less before the next one than those who had been hard on themselves. Self-criticism seems to add to the negative feelings attached to the task, making it even more tempting to avoid." },
          { label: "E", text: "Several practical techniques follow from this research. One is to make the first step very small and specific, such as writing a single sentence or opening a document, so that starting feels less threatening. Another is to remove distractions in advance, for example by leaving a phone in another room. A third is to set an implementation intention, a plan that states exactly when and where a task will be done." },
          { label: "F", text: "None of these methods works for everyone, and occasional delay is normal. But understanding procrastination as a response to feelings, rather than a flaw of character, may itself help people to approach it more calmly and therefore more successfully." },
        ],
      },
      groups: [
        {
          type: "matching_information",
          title: "Questions 27 to 31",
          instructions: "The passage has six paragraphs, A to F. Which paragraph contains the following information? You may use any letter more than once.",
          options: letters("A", "B", "C", "D", "E", "F"),
          questions: [
            { number: 27, type: "matching_information", prompt: "an explanation of why the habit of delay continues", answers: ["B"], paragraph: "B", explanation: "B: relief comes at once and the cost later, so the habit is reinforced." },
            { number: 28, type: "matching_information", prompt: "examples of the harm that delay can cause", answers: ["A"], paragraph: "A", explanation: "A: “from missed deadlines to unpaid bills”." },
            { number: 29, type: "matching_information", prompt: "a study comparing two attitudes students took towards themselves", answers: ["D"], paragraph: "D", explanation: "D: students who forgave themselves versus those who were hard on themselves." },
            { number: 30, type: "matching_information", prompt: "a way of keeping distractions away", answers: ["E"], paragraph: "E", explanation: "E: “leaving a phone in another room”." },
            { number: 31, type: "matching_information", prompt: "types of task that people are especially likely to delay", answers: ["C"], paragraph: "C", explanation: "C: unclear tasks and tasks that seem to test ability." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 32 to 36",
          instructions: two("sentences"),
          questions: [
            { number: 32, type: "sentence_completion", prompt: "Psychologists increasingly see procrastination as a problem of managing", answers: ["emotions"], wordLimit: 2, paragraph: "A", explanation: "A: “as a problem of managing emotions”." },
            { number: 33, type: "sentence_completion", prompt: "Delaying a task gives immediate", tail: "from unpleasant feelings.", answers: ["relief"], wordLimit: 2, paragraph: "B", explanation: "B: “Delaying it provides immediate relief from that feeling.”" },
            { number: 34, type: "sentence_completion", prompt: "Tasks with no obvious", tail: "are especially likely to be put off.", answers: ["first step"], wordLimit: 2, paragraph: "C", explanation: "C: “Tasks that are unclear, with no obvious first step”." },
            { number: 35, type: "sentence_completion", prompt: "Harsh", tail: "tends to make procrastination worse.", answers: ["self-criticism"], wordLimit: 2, paragraph: "D", explanation: "D: “harsh self-criticism tends to make matters worse”." },
            { number: 36, type: "sentence_completion", prompt: "A plan stating exactly when and where a task will be done is called an implementation", answers: ["intention"], wordLimit: 2, paragraph: "E", explanation: "E: “an implementation intention, a plan that states exactly when and where”." },
          ],
        },
        {
          type: "tfng",
          title: "Questions 37 to 40",
          instructions: TFNG_INS,
          questions: [
            { number: 37, type: "tfng", prompt: "People mainly procrastinate because they lose track of time.", answers: ["FALSE"], paragraph: "B", explanation: "B: people do not put off tasks “because they are unaware of the time”." },
            { number: 38, type: "tfng", prompt: "Students who forgave themselves procrastinated less before their next examination.", answers: ["TRUE"], paragraph: "D", explanation: "D: they “procrastinated less before the next one”." },
            { number: 39, type: "tfng", prompt: "Procrastination is more common among older adults than among students.", answers: ["NOT GIVEN"], paragraph: "A", explanation: "The passage never compares age groups." },
            { number: 40, type: "tfng", prompt: "The techniques described work for everybody.", answers: ["FALSE"], paragraph: "F", explanation: "F: “None of these methods works for everyone”." },
          ],
        },
      ],
    },
  ],
};

export const FULL_TESTS: ReadingTest[] = [FULL_TEST_1, FULL_TEST_2, FULL_TEST_3];
