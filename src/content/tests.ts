import type { ReadingTest } from "./types";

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
];

export function getTest(id: string) {
  return READING_TESTS.find((t) => t.id === id);
}

export function allQuestions(test: ReadingTest) {
  return test.groups.flatMap((g) => g.questions);
}
