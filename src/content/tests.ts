import type { ReadingTest } from "./types";
import { FULL_TESTS } from "./full-tests";

const HEADINGS = [
  { value: "i", label: "A choice between light and heavy designs" },
  { value: "ii", label: "Who pays and who gains" },
  { value: "iii", label: "Holding back the rain" },
  { value: "iv", label: "Cooling that is felt mostly close to the roof" },
  { value: "v", label: "Homes for creatures, if planned well" },
  { value: "vi", label: "The history of rooftop gardens" },
  { value: "vii", label: "Reducing noise inside buildings" },
];

/** Original practice content written for this platform. */
export const READING_TESTS: ReadingTest[] = [
  {
    id: "green-roofs",
    title: "Gardens above the street",
    subtitle: "Practice passage · 13 questions",
    mode: "practice",
    durationMin: 20,
    parts: [
      {
        passage: {
          title: "Gardens above the street",
          lede: "Planted roofs are spreading across cities. What do they really deliver?",
          paragraphs: [
            { label: "A", text: "On a clear summer afternoon, a dark roof can become far hotter than the air around it, and the heat it soaks up during the day is released slowly through the night. Multiply that by thousands of buildings and the result is a city that stays noticeably warmer than the countryside around it, a pattern known as the urban heat island. Planners looking for ways to cool their cities have increasingly turned their attention upward, to the vast, empty surfaces on top of buildings. One answer that has gained ground is to cover those surfaces with plants." },
            { label: "B", text: "A green roof cools in two ways. The layer of soil and vegetation shades the waterproof membrane beneath it, so less heat reaches the structure. At the same time, plants draw water from the soil and release it as vapour through their leaves, a process called evapotranspiration, which carries heat away much as sweating cools the human body. The effect is greatest on the roof itself and in the rooms directly below, where occupants may find they need less air conditioning. Down at street level, however, researchers have found that the cooling is modest unless a large share of the roofs in a district are planted." },
            { label: "C", text: "Rain is the second concern. When a storm hits a conventional roof, the water runs straight into gutters and drains, and in a heavy downpour the drainage network can be overwhelmed. A planted roof behaves more like a sponge: the growing medium holds a portion of the rainfall, and what is not held is released gradually rather than all at once. This buys time for the drains. The benefit has limits, though. If the soil is already saturated from earlier rain, a second storm a day later will find it able to hold very little." },
            { label: "D", text: "Not all green roofs are alike. Extensive roofs use a thin layer of growing medium, often only a few centimetres deep, planted with hardy, low-growing species such as sedum. They are light, need little care and can often be added to an existing building without major work. Intensive roofs are closer to conventional gardens, with deep soil that can support shrubs and even small trees. They offer more space for people to use, but their weight may require a reinforced structure, and they usually need regular watering and maintenance." },
            { label: "E", text: "Planted roofs can also give wildlife a foothold in places where little else grows. Insects, spiders and nesting birds have all been recorded on them. Yet the value for nature depends heavily on design. A uniform mat of sedum supports far fewer species than a varied planting with different heights and flowering times. Some designers now add features such as fallen logs, small mounds of stones and patches of bare sand, which give burrowing bees somewhere to nest." },
            { label: "F", text: "Why, then, are green roofs not everywhere? The main obstacle is cost. A planted roof is more expensive to install than a conventional one, and much of the benefit, such as cooler streets and less pressure on public drains, is shared by the wider city rather than enjoyed by the owner who paid for it. To close that gap, some cities offer subsidies to building owners, while others require green roofs on certain new developments. Supporters also point out that by shielding the membrane from sunlight and frost, the planting may allow the roof underneath to last considerably longer." },
          ],
        },
        groups: [
          {
            type: "matching_headings",
            title: "Questions 1 to 4",
            instructions: "The passage has six paragraphs, A to F. Choose the correct heading for paragraphs B to E from the list below. There are more headings than paragraphs.",
            options: HEADINGS,
            questions: [
              { number: 1, type: "matching_headings", prompt: "Paragraph B", answers: ["iv"], paragraph: "B", explanation: "B says the cooling is greatest on the roof and the rooms below, and modest at street level." },
              { number: 2, type: "matching_headings", prompt: "Paragraph C", answers: ["iii"], paragraph: "C", explanation: "C is about how the roof holds rainfall and releases it slowly." },
              { number: 3, type: "matching_headings", prompt: "Paragraph D", answers: ["i"], paragraph: "D", explanation: "D contrasts light extensive roofs with heavy intensive roofs." },
              { number: 4, type: "matching_headings", prompt: "Paragraph E", answers: ["v"], paragraph: "E", explanation: "E: wildlife uses green roofs, but the value depends on design." },
            ],
          },
          {
            type: "tfng",
            title: "Questions 5 to 9",
            instructions: "Do the following statements agree with the information in the passage? Choose TRUE if the statement agrees, FALSE if it contradicts, NOT GIVEN if there is no information on this.",
            questions: [
              { number: 5, type: "tfng", prompt: "On sunny days, dark roofs can become hotter than the surrounding air.", answers: ["TRUE"], paragraph: "A", explanation: "A: “a dark roof can become far hotter than the air around it”." },
              { number: 6, type: "tfng", prompt: "Green roofs cool streets significantly even when only a few buildings in an area have them.", answers: ["FALSE"], paragraph: "B", explanation: "B: street-level cooling is modest unless a large share of roofs are planted." },
              { number: 7, type: "tfng", prompt: "A green roof absorbs the same amount of water in every storm.", answers: ["FALSE"], paragraph: "C", explanation: "C: a saturated roof can hold very little in a second storm." },
              { number: 8, type: "tfng", prompt: "Intensive green roofs are more common than extensive ones in most cities.", answers: ["NOT GIVEN"], paragraph: "D", explanation: "D compares the two types but says nothing about which is more common." },
              { number: 9, type: "tfng", prompt: "Sedum is the most expensive plant used on green roofs.", answers: ["NOT GIVEN"], paragraph: "D", explanation: "Sedum is described as hardy and low-growing; its price is never mentioned." },
            ],
          },
          {
            type: "sentence_completion",
            title: "Questions 10 to 13",
            instructions: "Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
            questions: [
              { number: 10, type: "sentence_completion", prompt: "Plants release water vapour through their leaves in a process known as", answers: ["evapotranspiration"], wordLimit: 2, paragraph: "B", explanation: "B names the process: evapotranspiration." },
              { number: 11, type: "sentence_completion", prompt: "Because of their weight, intensive roofs may need a", tail: "structure.", answers: ["reinforced"], wordLimit: 2, paragraph: "D", explanation: "D: “their weight may require a reinforced structure”." },
              { number: 12, type: "sentence_completion", prompt: "Burrowing bees can nest in patches of", answers: ["bare sand", "sand"], wordLimit: 2, paragraph: "E", explanation: "E: “patches of bare sand, which give burrowing bees somewhere to nest”." },
              { number: 13, type: "sentence_completion", prompt: "To help with costs, some cities give building owners", answers: ["subsidies", "subsidy"], wordLimit: 2, paragraph: "F", explanation: "F: “some cities offer subsidies to building owners”." },
            ],
          },
        ],
      },
    ],
  },
];

/** Every test a student can open at /test/[id]. */
export function playableTests(): ReadingTest[] {
  return [...READING_TESTS, ...FULL_TESTS];
}

export function getTest(id: string) {
  return playableTests().find((t) => t.id === id);
}

export function allGroups(test: ReadingTest) {
  return test.parts.flatMap((p) => p.groups);
}

export function allQuestions(test: ReadingTest) {
  return allGroups(test).flatMap((g) => g.questions);
}

/**
 * Entry placement test: one shorter original passage covering every Reading question type.
 * Not listed with the practice tests; taken from /start.
 */
export const PLACEMENT_TEST: ReadingTest = {
  id: "placement-1",
  title: "Placement test: Reading",
  subtitle: "Part 1 of 2 · Reading · 12 questions · a short Listening part comes next",
  mode: "practice",
  durationMin: 15,
  parts: [
    {
      passage: {
        title: "Borrowing instead of buying",
        lede: "Tool libraries lend drills and ladders the way ordinary libraries lend books.",
        paragraphs: [
          { label: "A", text: "Most tools in an ordinary household spend almost all of their lives in a drawer or a shed. A ladder may be needed twice a year; a saw, perhaps once. Tool libraries start from this simple observation. Instead of every family owning its own set of equipment, members borrow what they need, use it, and bring it back, in the same way that readers borrow books." },
          { label: "B", text: "The details vary from place to place. Some tool libraries charge a small yearly membership fee, while others are free and rely on donations. Members usually search an online catalogue, reserve an item and collect it from a counter staffed by volunteers. Most tools are lent for one week. When something comes back damaged, volunteers carry out repairs where they can, and many libraries began life in community centres or empty shops." },
          { label: "C", text: "The most obvious benefit is financial: borrowing a pressure washer for a weekend costs far less than buying one. But supporters argue that the advantages go further. Fewer tools need to be manufactured if each one is shared among many households, and storage space at home is freed up. Many tool libraries also run workshops where members learn to fix furniture or bicycles, and neighbours who might never have met end up working side by side." },
          { label: "D", text: "Running such a service is harder than it looks. Borrowers sometimes return items late or broken, volunteers move on, and insurance can be expensive. A number of tool libraries depend on grants from local councils or charities, and some have closed after that funding came to an end. Those that survive tend to have a core of committed volunteers and a steady income, however small." },
          { label: "E", text: "Several recent developments may make tool libraries more stable. In some towns they now share a building with the public library, which gives them a permanent home and a ready supply of visitors. Others have introduced online booking linked to lockers that let members collect tools 24 hours a day, so the service no longer depends on volunteers being present." },
        ],
      },
      groups: [
        {
          type: "matching_headings",
          title: "Questions 1 to 4",
          instructions: "The passage has five paragraphs, A to E. Choose the correct heading for paragraphs B to E from the list below. There are more headings than paragraphs.",
          options: [
            { value: "i", label: "Keeping the doors open is not easy" },
            { value: "ii", label: "How a borrowing service is run" },
            { value: "iii", label: "More than just saving money" },
            { value: "iv", label: "New homes and new technology" },
            { value: "v", label: "Why people rarely buy tools today" },
            { value: "vi", label: "A famous inventor's workshop" },
          ],
          questions: [
            { number: 1, type: "matching_headings", prompt: "Paragraph B", answers: ["ii"], paragraph: "B", explanation: "B describes fees, the catalogue, lending periods and repairs: how the service runs." },
            { number: 2, type: "matching_headings", prompt: "Paragraph C", answers: ["iii"], paragraph: "C", explanation: "C starts with the money saved, then says the advantages go further." },
            { number: 3, type: "matching_headings", prompt: "Paragraph D", answers: ["i"], paragraph: "D", explanation: "D lists the difficulties and closures: keeping the service going is hard." },
            { number: 4, type: "matching_headings", prompt: "Paragraph E", answers: ["iv"], paragraph: "E", explanation: "E: sharing the public library's building, and online booking with lockers." },
          ],
        },
        {
          type: "tfng",
          title: "Questions 5 to 8",
          instructions: "Do the following statements agree with the information in the passage? Choose TRUE if the statement agrees, FALSE if it contradicts, NOT GIVEN if there is no information on this.",
          questions: [
            { number: 5, type: "tfng", prompt: "Most household tools are used only rarely.", answers: ["TRUE"], paragraph: "A", explanation: "A: most tools “spend almost all of their lives in a drawer or a shed”." },
            { number: 6, type: "tfng", prompt: "Every tool library charges its members a fee.", answers: ["FALSE"], paragraph: "B", explanation: "B: some charge a fee, “while others are free”." },
            { number: 7, type: "tfng", prompt: "Workshops at tool libraries are attended mainly by retired people.", answers: ["NOT GIVEN"], paragraph: "C", explanation: "C mentions workshops but not who attends them." },
            { number: 8, type: "tfng", prompt: "Some tool libraries have closed after losing grant money.", answers: ["TRUE"], paragraph: "D", explanation: "D: “some have closed after that funding came to an end”." },
          ],
        },
        {
          type: "sentence_completion",
          title: "Questions 9 to 12",
          instructions: "Complete the sentences. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.",
          questions: [
            { number: 9, type: "sentence_completion", prompt: "Most tools are lent for one", answers: ["week"], wordLimit: 2, paragraph: "B", explanation: "B: “Most tools are lent for one week”." },
            { number: 10, type: "sentence_completion", prompt: "When tools come back damaged, volunteers try to make", answers: ["repairs"], wordLimit: 2, paragraph: "B", explanation: "B: “volunteers carry out repairs where they can”." },
            { number: 11, type: "sentence_completion", prompt: "In some towns, tool libraries share a building with the", answers: ["public library"], wordLimit: 2, paragraph: "E", explanation: "E: “they now share a building with the public library”." },
            { number: 12, type: "sentence_completion", prompt: "Lockers let members collect tools", tail: "a day.", answers: ["24 hours", "twenty-four hours"], wordLimit: 2, paragraph: "E", explanation: "E: lockers “let members collect tools 24 hours a day”." },
          ],
        },
      ],
    },
  ],
};
