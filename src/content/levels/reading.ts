import type { Option } from "../types";
import type { LessonLevels } from "./types";

const abcd = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCD"[i], label }));
const letters = (n: number): Option[] => "ABCDEFGHI".slice(0, n).split("").map((v) => ({ value: v, label: `Paragraph ${v}` }));

/** Reading levels, by lesson slug. Original content written for this platform. */
export const READING_LEVELS: Record<string, LessonLevels> = {
  "matching-headings": {
    foundation: {
      focus: "Find the one main idea of a short paragraph.",
      tips: [
        "Cover the heading list. Read the paragraph and say its main idea in four or five words first.",
        "The first sentence usually gives the topic. Check that the last sentence agrees with it.",
        "Cross out each heading once you have used it, so the list gets shorter as you go.",
      ],
    },
    core: {
      focus: "Paragraphs where the topic sentence is not the main idea, and headings that share the paragraph's words.",
      tips: [
        "Look for turning words such as however, yet and in practice. The main idea often comes after them.",
        "Be suspicious of a heading that repeats a striking word from the paragraph. Examiners use word matches as distractors.",
        "Do the paragraphs you are sure of first. Leave the hardest one until the list is shorter.",
      ],
      instructions: "Choose the best heading for each paragraph. There are two extra headings.",
      options: [
        { value: "i", label: "The hidden cost of a popular choice" },
        { value: "ii", label: "A shift in who takes responsibility" },
        { value: "iii", label: "Measuring benefits that were once ignored" },
        { value: "iv", label: "Why early efforts failed" },
        { value: "v", label: "Resistance from an unexpected group" },
        { value: "vi", label: "Comparing two cities' approaches" },
        { value: "vii", label: "Plans for the coming decade" },
      ],
      items: [
        { prompt: "In the 1970s, several cities tried to increase tree cover by planting thousands of young trees along main roads. Within five years, most had died. They had been planted in hard, compacted soil, were rarely watered and were often damaged by delivery vehicles, problems that nobody had been asked to monitor.", answers: ["iv"], hint: "What happened to the trees, and why?", why: "The paragraph explains why the first planting schemes did not work: poor soil, no watering, damage and no monitoring." },
        { prompt: "For decades, street trees were valued mainly for their appearance. More recently, researchers have begun to put figures on what trees actually do: how much rainwater they catch, how many degrees they cool a street in summer, and how much they reduce the energy nearby buildings use for air conditioning.", answers: ["iii"], hint: "Compare what people valued before with what researchers do now.", why: "Researchers now put numbers on benefits (rainwater, cooling, energy) that used to be overlooked." },
        { prompt: "Not everyone welcomes new trees. In some neighbourhoods, the strongest objections have come not from builders but from residents themselves, who worry about leaves blocking drains, roots lifting pavements and branches cutting off light to their windows.", answers: ["v"], hint: "Who objects, and is that the group you would expect?", why: "You might expect builders to object, but the opposition comes from residents: an unexpected group." },
        { prompt: "Many councils, short of money, now hand the care of young trees to local volunteers. Residents agree to water a particular tree through its first three summers, and in return they can choose the kind of tree planted outside their home.", answers: ["ii"], hint: "Who used to look after the trees, and who does now?", why: "Care moves from the council to residents: a change in who is responsible." },
        { prompt: "Fast-growing species such as poplar give shade quickly, which makes them attractive to councils that want visible results. However, they are short-lived and drop large branches as they age, so the money saved at planting is often spent several times over on repairs and removal.", answers: ["i"], hint: "The paragraph turns at however. What does it say after that?", why: "Fast-growing trees are popular, but the later costs of repairs and removal are hidden at first." },
      ],
    },
    advanced: {
      focus: "Abstract, academic paragraphs where several headings seem to fit.",
      tips: [
        "Ask what the writer is doing in the paragraph: describing, challenging, explaining a method, weighing a cost. Headings often name that purpose.",
        "A heading must cover the whole paragraph. If it fits only one sentence, it is a detail, not the main idea.",
        "When two headings seem right, find the sentence that would prove each one. The heading with a sentence-level proof is usually wrong; the one that sums up everything is right.",
      ],
      instructions: "Choose the best heading for each paragraph. There are two extra headings.",
      options: [
        { value: "i", label: "The limits of enthusiasm as a substitute for training" },
        { value: "ii", label: "Questioning a long-held distinction" },
        { value: "iii", label: "How technology widened participation" },
        { value: "iv", label: "A method for turning unreliable data into useful evidence" },
        { value: "v", label: "Effects that reach beyond the research itself" },
        { value: "vi", label: "The cost of recruiting volunteers" },
        { value: "vii", label: "Disagreement over who owns the results" },
      ],
      items: [
        { prompt: "It has long been assumed that a clear line separates professional scientists from amateurs: the former produce knowledge, while the latter at most supply raw observations. Historians of science have increasingly challenged this picture, pointing out that much nineteenth-century natural history was carried out by people with no formal position, whose published work was cited on equal terms with that of university researchers.", answers: ["ii"], hint: "What has long been assumed, and what are historians doing to that assumption?", why: "The line between professionals and amateurs is the long-held distinction; historians challenge it." },
        { prompt: "Until the late 1990s, taking part in a large survey usually meant posting paper forms to a central office, which limited projects to a dedicated few. Cheap smartphones, with built-in cameras and location data, changed the scale of what was possible: a single bird count can now draw contributions from hundreds of thousands of people across several continents.", answers: ["iii"], hint: "What changed the number of people who could take part?", why: "Smartphones let far more people contribute: technology widened participation." },
        { prompt: "Critics point out that untrained observers misidentify species, round their numbers and report more sightings near their homes than elsewhere. Rather than discarding such records, statisticians have developed models that estimate each participant's error rate from their past submissions and weight their reports accordingly, so that a large volume of imperfect data can still reveal reliable trends.", answers: ["iv"], hint: "The problems come first, but what is most of the paragraph about?", why: "The errors are the starting point; the main idea is the statistical method that makes the data usable. Heading i fits only the first sentence." },
        { prompt: "Surveys of participants suggest that the effects of these projects are not confined to the data. Volunteers report paying closer attention to their surroundings, and some go on to campaign for the protection of local habitats, outcomes that funders increasingly list among their reasons for supporting such work.", answers: ["v"], hint: "Are these effects on the research, or on something else?", why: "Changes in volunteers' behaviour and campaigning are effects beyond the research." },
        { prompt: "As commercial companies have begun to use volunteer-collected data to train software, a dispute has emerged. Some participants argue that they gave their time for public benefit and that their observations should not become private property; the companies reply that the data were openly licensed from the start.", answers: ["vii"], hint: "What are the two sides arguing about?", why: "Volunteers and companies disagree about whether the data can become private property: who owns the results." },
      ],
    },
  },

  "matching-information": {
    foundation: {
      focus: "Find which short paragraph contains a fact, a reason or an example.",
      tips: [
        "Decide what kind of information you need: a reason, a date, a number, a description.",
        "Read each paragraph once with that question in mind.",
        "Remember a paragraph can be the answer more than once.",
      ],
    },
    core: {
      focus: "Longer paragraphs, statements in a different order, and one paragraph used twice.",
      tips: [
        "Turn each statement into a type of information: an example of, a reason why, evidence that, a problem with.",
        "Read the passage once, paragraph by paragraph, and check all the statements against each paragraph as you go.",
        "If you have not used a paragraph and have one statement left, check that paragraph first, but do not assume.",
      ],
      instructions: "Which paragraph, A to E, contains the following information? You may use any letter more than once.",
      extract:
        "A: The trial began in 2022, when 61 companies agreed to reduce staff hours by a fifth for six months without cutting pay. The firms ranged from a small bakery to a software company employing several hundred people.\n\nB: Organisers had expected the main difficulty to be fitting the same work into less time. In practice, several managers said the harder task was persuading clients that the company would still be reachable on the day off. Most solved this by staggering days so that someone was always available.\n\nC: At the end of the trial, 56 companies chose to continue with the shorter week, and 18 made it permanent. Staff reported fewer days off sick, and the number of people leaving their jobs fell by more than half compared with the same period a year earlier.\n\nD: Not every sector found the change easy. In one restaurant, where customers expect service every day, reducing hours meant hiring two extra part-time workers, which wiped out most of the savings the owner had hoped for.\n\nE: Researchers warn against reading too much into the results. The companies volunteered to take part, so they were probably more open to the idea, and better suited to it, than a typical employer would be.",
      options: letters(5),
      items: [
        { prompt: "a reason the findings may not apply to all businesses", answers: ["E"], hint: "Which paragraph says the companies were not typical?", why: "E: the firms volunteered, so they were probably more suited to the idea than a typical employer." },
        { prompt: "the range of organisations that took part", answers: ["A"], hint: "Look for the smallest and largest examples.", why: "A: from a small bakery to a software company employing several hundred people." },
        { prompt: "a problem that turned out to be more serious than expected", answers: ["B"], hint: "Expected versus in practice.", why: "B: managers found persuading clients harder than fitting work into less time." },
        { prompt: "an example of a change that increased costs", answers: ["D"], hint: "Who had to spend more money?", why: "D: the restaurant hired two extra workers, which wiped out its savings." },
        { prompt: "evidence that employees were more likely to stay with their company", answers: ["C"], hint: "Stay is the opposite of leave.", why: "C: the number of people leaving their jobs fell by more than half." },
        { prompt: "how firms made sure customers could still contact them", answers: ["B"], hint: "One paragraph is the answer twice.", why: "B: staggering days so someone was always available." },
      ],
    },
    advanced: {
      focus: "Statements that describe the function of information (a misconception, a compromise, a rejected idea), not its topic.",
      tips: [
        "Statements at this level name what a sentence does: a misconception, a concession, a proposal, a consequence. Learn to spot the signal words: it is often said, in fact, was rejected, as a result.",
        "Words like often said, widely believed and commonly assumed signal a misconception. The correction follows.",
        "Do not match on topic words. Every paragraph here mentions time; only one gives a safety concern.",
      ],
      instructions: "Which paragraph, A to F, contains the following information?",
      extract:
        "A: Before the railways, each town kept its own time, set by the position of the sun at noon. Because the sun reaches its highest point later the further west one travels, Bristol's clocks ran about ten minutes behind London's, a difference that hardly mattered when the journey between them took the better part of a day.\n\nB: Faster trains made local time a practical nuisance. A timetable listing departures in several local times was confusing to read and, more seriously, two trains using the same single track under different clocks could be scheduled into the same section at once.\n\nC: The obvious remedy, a single national time, met resistance that is easy to underestimate today. Some newspapers argued that the hour shown by the sun was the true time and that railway time was an artificial convenience imposed by private companies. In a number of towns, public clocks were fitted with two minute hands, one for each time.\n\nD: It is often said that Greenwich time was adopted overnight by act of parliament. In fact, most of the country had adopted it voluntarily by the mid-1850s; the law that made it official was not passed until 1880, and it largely confirmed what had already happened.\n\nE: Extending the idea internationally raised a different problem. At a conference in 1884, delegates agreed on a prime meridian through Greenwich, but a proposal for a single universal day, under which clocks everywhere would show the same hour, was rejected as impractical for daily life.\n\nF: Time zones, now taken for granted, remain partly political. Several large countries use a single zone across a vast width, so that in their far west the sun may not rise until mid-morning, while others shift their clocks by half an hour to set themselves apart from a neighbour.",
      options: letters(6),
      items: [
        { prompt: "a widely held but inaccurate belief", answers: ["D"], hint: "Look for it is often said, followed by in fact.", why: "D: it is often said that Greenwich time was adopted overnight by law. In fact, it was adopted voluntarily long before." },
        { prompt: "a safety concern", answers: ["B"], hint: "Which paragraph describes a possible accident?", why: "B: two trains on the same single track could be scheduled into the same section at once." },
        { prompt: "an idea that was considered and turned down", answers: ["E"], hint: "Find a proposal and what happened to it.", why: "E: a single universal day was proposed but rejected as impractical." },
        { prompt: "an attempt to satisfy both sides of a disagreement", answers: ["C"], hint: "Something that showed two times at once.", why: "C: public clocks with two minute hands, one for each time." },
        { prompt: "an explanation of why nearby places once kept different times", answers: ["A"], hint: "Why were Bristol's clocks behind London's?", why: "A: the sun reaches its highest point later further west." },
        { prompt: "a reference to decisions influenced by national identity", answers: ["F"], hint: "Which countries want to be different from a neighbour?", why: "F: some countries shift their clocks by half an hour to set themselves apart from a neighbour." },
      ],
    },
  },

  "true-false-not-given": {
    foundation: {
      focus: "Short extracts where the key word is easy to find.",
      tips: [
        "Find the sentence the statement is about before you decide anything.",
        "Watch small words: all, most, some, only, always.",
        "If you cannot find the information at all, the answer is probably NOT GIVEN.",
      ],
    },
    core: {
      focus: "Paraphrased statements and FALSE answers hidden in a reason or a detail.",
      tips: [
        "The statement will rarely use the passage's words. Look for synonyms: preserve for resist decay, warm for heat.",
        "Check every part of the statement. A true topic with a wrong reason is FALSE.",
        "For NOT GIVEN, ask: could this be true or false and the passage still be right? If yes, it is NOT GIVEN.",
      ],
      instructions: "Read the extract, then answer TRUE, FALSE or NOT GIVEN.",
      extract:
        "Honey has been found in Egyptian tombs more than three thousand years old, and it is often claimed that such honey is still safe to eat. Honey resists decay because it contains very little water and is mildly acidic, conditions in which most bacteria cannot survive. Bees also add an enzyme that produces small amounts of hydrogen peroxide, a natural antiseptic. Producers heat much of the honey sold in supermarkets to stop it from crystallising, although this destroys some of the enzyme. Crystallised honey is perfectly safe and can be made liquid again by warming the jar gently.",
      items: [
        { prompt: "The oldest honey ever discovered was found in Egypt.", answers: ["NOT GIVEN"], hint: "Does the extract say it is the oldest ever?", why: "The extract mentions honey in Egyptian tombs, but never says it is the oldest ever found." },
        { prompt: "Honey's low water content helps to protect it from bacteria.", answers: ["TRUE"], hint: "Why does honey resist decay?", why: "It resists decay because it contains very little water, so most bacteria cannot survive." },
        { prompt: "The antiseptic in honey comes from an enzyme added by bees.", answers: ["TRUE"], hint: "What produces the hydrogen peroxide?", why: "Bees add an enzyme that produces hydrogen peroxide, a natural antiseptic." },
        { prompt: "Heating honey has no effect on its natural enzymes.", answers: ["FALSE"], hint: "What does heating do to the enzyme?", why: "Heating destroys some of the enzyme, so it does have an effect." },
        { prompt: "Supermarket honey is heated mainly to kill bacteria.", answers: ["FALSE"], hint: "The topic is right. Is the reason right?", why: "It is heated to stop it from crystallising, not to kill bacteria." },
        { prompt: "Warming crystallised honey spoils its flavour.", answers: ["NOT GIVEN"], hint: "Is flavour mentioned anywhere?", why: "Warming makes it liquid again; its flavour is never mentioned." },
      ],
    },
    advanced: {
      focus: "Academic extracts with averages, ranges, limitations and hedged claims.",
      tips: [
        "An average is not a rule. If the passage gives an average and a range, a statement about everyone or exactly one number is usually FALSE.",
        "Limitations matter. When researchers did not examine something, any statement about it is NOT GIVEN, even if it sounds likely.",
        "Do the arithmetic when you need to: 250 days is more than eight months.",
      ],
      instructions: "Read the extract, then answer TRUE, FALSE or NOT GIVEN.",
      extract:
        "A widely reported study in 2009 concluded that it takes, on average, 66 days for a new behaviour to become automatic, although individual participants ranged from 18 to more than 250 days. The figure is frequently quoted as though it were a rule, yet the study involved fewer than a hundred volunteers, all of whom chose their own habit, such as drinking water with lunch or running before dinner. Missing a single day did not appear to set people back significantly, a finding that contradicts the popular advice never to break a chain. The researchers did not examine whether habits formed in this way lasted beyond the twelve weeks of the study.",
      items: [
        { prompt: "The study found that most people formed a habit in exactly 66 days.", answers: ["FALSE"], hint: "Is 66 days a rule or an average?", why: "66 days was an average; individuals ranged from 18 to more than 250 days." },
        { prompt: "Some participants took more than eight months to form a habit.", answers: ["TRUE"], hint: "How many months is 250 days?", why: "More than 250 days is more than eight months." },
        { prompt: "The researchers chose which habit each participant would form.", answers: ["FALSE"], hint: "Who chose the habit?", why: "The volunteers chose their own habit." },
        { prompt: "Later studies have repeated the 2009 findings.", answers: ["NOT GIVEN"], hint: "Does the extract mention any later research?", why: "No later studies are mentioned." },
        { prompt: "Occasionally missing a day had little effect on forming a habit.", answers: ["TRUE"], hint: "Find the sentence about missing a single day.", why: "Missing a single day did not appear to set people back significantly." },
        { prompt: "Most habits formed during the study had disappeared a year later.", answers: ["NOT GIVEN"], hint: "What did the researchers not examine?", why: "They did not examine whether the habits lasted beyond twelve weeks." },
      ],
    },
  },

  "yes-no-not-given": {
    foundation: {
      focus: "Short opinion texts where the writer uses I think or in my view.",
      tips: [
        "Find the writer's own words: I think, in my view, I believe.",
        "Separate them from what other people say: some people, critics, supporters.",
        "No view on that exact point means NOT GIVEN.",
      ],
    },
    core: {
      focus: "Writers who concede a point, report critics and give opinions without saying I think.",
      tips: [
        "Opinions hide in adjectives and adverbs: understandably, deserves, sadly, rightly. They show the writer's view without I think.",
        "That is not to say signals a concession: the writer accepts part of the other side.",
        "A strong statement (no value for any students) is often NO when the writer only criticises part of something.",
      ],
      instructions: "Read the extract, then answer YES, NO or NOT GIVEN about the writer's views.",
      extract:
        "Schools in several countries have experimented with abolishing homework for younger pupils, and the results deserve more attention than they have received. Critics claim that children will fall behind, but in the schools I have visited, reading levels have held steady while pupils seem noticeably less anxious. That is not to say homework is useless: for older students preparing for exams, regular practice at home is clearly valuable. What I object to is the assumption that more hours always mean more learning. Parents, understandably, often judge a school by how much work it sends home, and teachers feel under pressure to meet that expectation.",
      items: [
        { prompt: "The writer thinks the experiments have received too little attention.", answers: ["YES"], hint: "What do the results deserve?", why: "The results deserve more attention than they have received." },
        { prompt: "The writer agrees with critics that children will fall behind.", answers: ["NO"], hint: "What has the writer seen in schools?", why: "The writer reports the critics' claim, then says reading levels have held steady." },
        { prompt: "The writer believes homework has no value for any students.", answers: ["NO"], hint: "Look at the sentence that begins That is not to say.", why: "Homework is clearly valuable for older students preparing for exams." },
        { prompt: "The writer thinks pupils without homework read more books for pleasure.", answers: ["NOT GIVEN"], hint: "Reading levels are mentioned. Is reading for pleasure?", why: "Reading levels held steady; reading for pleasure is never discussed." },
        { prompt: "The writer can see why parents judge schools by the amount of homework.", answers: ["YES"], hint: "Which adverb shows the writer's attitude to parents?", why: "Understandably shows that the writer sees why parents do this." },
        { prompt: "The writer believes teachers should ignore parents' expectations.", answers: ["NOT GIVEN"], hint: "Does the writer say what teachers should do?", why: "The writer says teachers feel pressure, but not what they should do about it." },
      ],
    },
    advanced: {
      focus: "Balanced arguments with qualified views, where NO and NOT GIVEN are easy to confuse.",
      tips: [
        "A qualified view is still a view. In many instances, unanswerable gives a clear YES on that point.",
        "Quantities matter: several communities is not most communities. If the writer does not commit to the bigger claim, choose NOT GIVEN.",
        "Check the order of actions in a recommendation. Decisions follow from the evidence is the opposite of deciding first.",
      ],
      instructions: "Read the extract, then answer YES, NO or NOT GIVEN about the writer's views.",
      extract:
        "It has become fashionable to argue that museums should return every object acquired during the colonial period. The moral case is, in many instances, unanswerable: objects taken by force have no rightful place in a foreign collection, and institutions that delayed returning them have done their reputations lasting damage. Yet the argument is sometimes extended to cases where it fits poorly. A carving bought openly from its maker, at a fair price, a century ago is not obviously comparable to one seized during a military raid, and treating the two alike risks weakening the claims that matter most. Nor is it clear that every community of origin wants its objects back; several have preferred long-term loans or shared exhibitions. Museums would do better to publish the full history of each item, however uncomfortable, and let decisions follow from the evidence.",
      items: [
        { prompt: "The writer believes objects taken by force should not stay in foreign museums.", answers: ["YES"], hint: "What does the writer say about objects taken by force?", why: "They have no rightful place in a foreign collection." },
        { prompt: "The writer thinks museums that delayed returns have not been harmed by doing so.", answers: ["NO"], hint: "What happened to those institutions' reputations?", why: "They have done their reputations lasting damage." },
        { prompt: "The writer considers all colonial-era objects to be equivalent cases.", answers: ["NO"], hint: "Compare the carving that was bought with the one that was seized.", why: "A carving bought at a fair price is not obviously comparable to one seized in a raid." },
        { prompt: "The writer believes most communities of origin would prefer loans to returns.", answers: ["NOT GIVEN"], hint: "Several or most?", why: "The writer says several communities preferred loans, but gives no view on most." },
        { prompt: "The writer suggests that treating all cases alike could weaken the strongest claims.", answers: ["YES"], hint: "What does treating the two alike risk?", why: "It risks weakening the claims that matter most." },
        { prompt: "The writer thinks museums should decide on returns before researching an object's history.", answers: ["NO"], hint: "Which comes first in the writer's recommendation?", why: "Museums should publish the history and let decisions follow from the evidence." },
      ],
    },
  },

  "multiple-choice": {
    foundation: {
      focus: "Short extracts with three options and one clear answer.",
      tips: [
        "Find the part of the extract the question is about before you read the options.",
        "Answer in your own words, then find the option that matches.",
        "An option can be true and still not answer the question.",
      ],
    },
    core: {
      focus: "Four options, reasons and purpose questions, and options that are true but not the answer.",
      tips: [
        "Questions follow the order of the passage. Use that to find the right part quickly.",
        "Purpose questions (why does the writer mention ...?) ask what the detail shows, not what it says.",
        "Words like greatest, main and most important mean several options are mentioned. Find the one the writer ranks highest.",
      ],
      instructions: "Read the extract, then choose the correct letter, A, B, C or D.",
      extract:
        "Before the 1950s, cargo was loaded onto ships item by item: sacks, barrels and crates were carried up gangways or lifted in nets, a process that could keep a vessel in port for a week. Malcolm McLean, a trucking businessman, is usually credited with the idea of packing goods into standard steel boxes that could move directly from lorry to ship to train. His first converted ship sailed in 1956 carrying 58 containers. The idea was not entirely new; railways had used smaller boxes for decades. What McLean added was a whole system, including cranes and port layouts designed around the box. The greatest effect was not on speed but on cost: loading charges fell by more than 90 per cent, which made it economical to manufacture goods far from where they were sold. Dock workers' unions, however, resisted the change in many ports, since far fewer people were needed.",
      items: [
        { prompt: "What was the main problem with loading cargo before the 1950s?", options: abcd("Goods were often stolen.", "Ships spent a long time in port.", "There were too few ships.", "Workers were often injured."), answers: ["B"], hint: "Find what kept a vessel in port.", why: "Loading item by item could keep a vessel in port for a week." },
        { prompt: "Why does the writer mention railways?", options: abcd("To show that the basic idea already existed.", "To explain where McLean worked before.", "To compare the speed of trains and ships.", "To show that McLean's boxes were smaller."), answers: ["A"], hint: "Look at the sentence that begins The idea was not entirely new.", why: "Railways had used smaller boxes for decades, so the idea was not entirely new." },
        { prompt: "What was McLean's main contribution?", options: abcd("He invented the steel box.", "He built the first container ship from new.", "He designed a complete system around the container.", "He persuaded railways to use containers."), answers: ["C"], hint: "What did McLean add?", why: "What McLean added was a whole system, including cranes and port layouts." },
        { prompt: "According to the writer, the most important effect of containers was", options: abcd("faster voyages.", "safer ports.", "more jobs at the docks.", "lower costs of moving goods."), answers: ["D"], hint: "The greatest effect was not on ...", why: "The greatest effect was not on speed but on cost: loading charges fell by more than 90 per cent." },
        { prompt: "Why did dock workers' unions oppose containers?", options: abcd("Containers needed fewer workers.", "Wages were cut.", "The boxes were dangerous to lift.", "Ports were moved away from cities."), answers: ["A"], hint: "Find the word since in the last sentence.", why: "Unions resisted since far fewer people were needed." },
      ],
    },
    advanced: {
      focus: "Writer's purpose, attitude and inference questions on an academic extract.",
      tips: [
        "For attitude questions, decide first whether the attitude is positive, negative or mixed. That removes two options quickly.",
        "Main purpose questions are about the whole extract. An option that fits one sentence is a trap.",
        "Inference is allowed only as far as the passage goes. If an option needs facts the passage does not give, rule it out.",
      ],
      instructions: "Read the extract, then choose the correct letter, A, B, C or D.",
      extract:
        "For much of the twentieth century, the placebo effect was treated as a nuisance: a source of noise to be subtracted from clinical trials so that the real effect of a drug could be seen. A smaller group of researchers has argued that it deserves study in its own right. Their most striking finding is that placebos can sometimes work even when patients are told openly that they are taking a pill with no active ingredient. In one trial of people with a long-term bowel condition, those given such honest placebos reported greater relief than an untreated group. Sceptics respond that what improves in these studies is largely what patients report, such as pain or tiredness, rather than measurable signs of disease, and that the ritual of care, an attentive doctor and a regular routine, may matter more than the pill itself. The researchers do not entirely disagree; indeed, some now describe their subject not as the effect of a dummy pill but as the effect of the treatment context as a whole.",
      items: [
        { prompt: "How did most twentieth-century researchers regard the placebo effect?", options: abcd("As a promising treatment.", "As evidence that most drugs do not work.", "As something that got in the way of measuring drugs.", "As a danger to patients."), answers: ["C"], hint: "What is a nuisance, and what was subtracted?", why: "It was a nuisance: noise to be subtracted so the real effect of a drug could be seen." },
        { prompt: "What is surprising about the honest placebo finding?", options: abcd("Patients improved even though they knew the pill was inactive.", "The pills contained a small amount of medicine.", "The untreated group improved the most.", "Doctors did not know which pill they were giving."), answers: ["A"], hint: "What were patients told?", why: "Placebos worked even when patients were told openly that the pill had no active ingredient." },
        { prompt: "What do the sceptics claim?", options: abcd("The trials were too small.", "Improvements are mainly in symptoms that patients describe.", "Patients were not telling the truth.", "Honest placebos are more effective than drugs."), answers: ["B"], hint: "What improves, according to the sceptics?", why: "What improves is largely what patients report, such as pain or tiredness, rather than measurable signs." },
        { prompt: "How do the researchers respond to the sceptics?", options: abcd("They reject the criticism completely.", "They refuse to comment.", "They ask for more funding.", "They partly accept it and redefine their subject."), answers: ["D"], hint: "Do not entirely disagree, and then indeed.", why: "They do not entirely disagree, and some now study the treatment context as a whole." },
        { prompt: "In the last sentence, the treatment context as a whole refers to", options: abcd("everything surrounding the treatment, such as the doctor's attention.", "the cost of the treatment.", "the hospital building.", "the chemicals in the pill."), answers: ["A"], hint: "Look back at the ritual of care.", why: "It refers to the ritual of care: an attentive doctor and a regular routine, as well as the pill." },
        { prompt: "What is the writer's main purpose?", options: abcd("To argue that placebos should replace drugs.", "To criticise the sceptics.", "To describe how thinking about the placebo effect has changed.", "To explain how clinical trials are designed."), answers: ["C"], hint: "What happens from the first sentence to the last?", why: "The extract moves from placebo as noise, to a subject of study, to the treatment context: a change in thinking." },
      ],
    },
  },

  "sentence-completion": {
    foundation: {
      focus: "Short extracts where the sentence uses many of the same words.",
      tips: [
        "Predict the type of word: a noun, a number, an adjective.",
        "Find the matching sentence and copy the word exactly.",
        "Count the words. A hyphenated word counts as one.",
      ],
    },
    core: {
      focus: "Sentences that paraphrase the extract, with grammar clues around the gap.",
      tips: [
        "Use the grammar of the sentence. After a or an you need a singular noun; after because you need a reason.",
        "Expect synonyms. Biggest running cost may be the largest share of running costs in the passage.",
        "Read your finished sentence. If it does not make sense or is not grammatical, check again.",
      ],
      instructions: "Complete each sentence with NO MORE THAN TWO WORDS from the extract.",
      wordLimit: 2,
      extract:
        "The first commercial vertical farm opened in Singapore in 2012, growing leafy vegetables in stacked trays under artificial light. Supporters point out that such farms use up to 95 per cent less water than open fields, because water is recycled through the system rather than lost to the soil. They also avoid pesticides, since insects cannot easily enter a sealed building. The main obstacle is energy: lighting and climate control make up the largest share of running costs. For this reason, most vertical farms grow high-value crops such as herbs and salad leaves, rather than staple foods like wheat or rice, which would never cover the cost of the electricity.",
      items: [
        { prompt: "Vertical farms grow plants in stacked trays under", tail: "light.", answers: ["artificial"], hint: "What kind of light?", why: "Stacked trays under artificial light." },
        { prompt: "They save water because it is", tail: "instead of being lost to the soil.", answers: ["recycled"], hint: "What happens to the water in the system?", why: "Water is recycled through the system rather than lost to the soil." },
        { prompt: "Pesticides are rarely needed because", tail: "find it hard to get into the building.", answers: ["insects"], hint: "Who cannot easily enter?", why: "Insects cannot easily enter a sealed building." },
        { prompt: "The biggest running costs come from lighting and", tail: ".", answers: ["climate control"], hint: "Two words that make up the largest share.", why: "Lighting and climate control make up the largest share of running costs." },
        { prompt: "Most vertical farms grow valuable crops, for example herbs and", tail: ".", answers: ["salad leaves"], hint: "Such as herbs and ...", why: "High-value crops such as herbs and salad leaves." },
        { prompt: "Wheat and rice are not grown because they could not pay for the", tail: ".", answers: ["electricity"], hint: "What would they never cover the cost of?", why: "They would never cover the cost of the electricity." },
      ],
    },
    advanced: {
      focus: "Dense academic extracts where the sentence reorganises the information.",
      tips: [
        "The answer is often a word you would not expect to copy: a quality (evenly), a verb (collapse), or a term the writer defines.",
        "Find where the passage defines or names something. Known as, called and so-called often sit right before an answer.",
        "Check word form. If the sentence needs an adverb, a noun from the passage will not fit even if the meaning is close.",
      ],
      instructions: "Complete each sentence with NO MORE THAN TWO WORDS from the extract.",
      wordLimit: 2,
      extract:
        "Permafrost, ground that remains frozen for at least two consecutive years, covers nearly a quarter of the exposed land in the Northern Hemisphere. Its importance for the climate lies less in the ice than in what the ice preserves: the remains of plants and animals that built up over thousands of years without decomposing. As the ground thaws, microbes break this organic matter down, releasing carbon dioxide and, where conditions are waterlogged, methane, a gas with a far stronger short-term warming effect. Estimates of how much carbon could be released vary widely, chiefly because thaw does not proceed evenly. In some areas, ground ice melts suddenly, causing the surface to collapse into hollows known as thermokarst, which expose deeper layers far faster than gradual warming from above would. Researchers have therefore begun to treat abrupt thaw as a separate process in their models, rather than as an extreme form of gradual change.",
      items: [
        { prompt: "Permafrost is ground that stays frozen for a minimum of two", tail: "years.", answers: ["consecutive"], hint: "Two ... years in a row.", why: "At least two consecutive years." },
        { prompt: "When the ground thaws,", tail: "break down material that has been preserved.", answers: ["microbes"], hint: "Who or what breaks the organic matter down?", why: "Microbes break this organic matter down." },
        { prompt: "In waterlogged ground, thawing releases", tail: ", which warms the climate more strongly in the short term.", answers: ["methane"], hint: "A gas with a stronger short-term effect.", why: "Where conditions are waterlogged, methane." },
        { prompt: "Estimates differ mainly because thaw does not happen", tail: ".", answers: ["evenly"], hint: "The sentence needs an adverb.", why: "Thaw does not proceed evenly." },
        { prompt: "When ground ice melts suddenly, the surface can", tail: "into hollows.", answers: ["collapse"], hint: "The sentence needs a verb.", why: "Causing the surface to collapse into hollows." },
        { prompt: "Scientists now model", tail: "as a distinct process.", answers: ["abrupt thaw"], hint: "What do researchers treat as a separate process?", why: "Researchers treat abrupt thaw as a separate process in their models." },
      ],
    },
  },

  "diagram-labelling": {
    foundation: {
      focus: "Simple diagrams with few labels, described in order.",
      tips: [
        "Look at the diagram first and find the labels that are already there.",
        "Find those words in the extract; the answers are close by.",
        "Copy the words exactly and keep to the word limit.",
      ],
    },
    core: {
      focus: "Diagrams with more parts and a description that does not follow the picture from top to bottom.",
      tips: [
        "Trace the description with your finger. It may follow the flow of water or air, not the layout of the page.",
        "Position words matter: above, at the base, inside, at the top of.",
        "Leave out describing words when the limit is tight: insulated storage cylinder becomes storage cylinder.",
      ],
      instructions: "Label the diagram. Choose NO MORE THAN TWO WORDS from the extract for each answer.",
      wordLimit: 2,
      diagram: "solar-heater",
      extract:
        "A solar water heater has two main parts. On the roof, a flat collector panel, painted black to absorb as much sunlight as possible, contains thin copper tubes. Water in the tubes warms up and, because warm water rises, it flows upwards into an insulated storage cylinder placed above the panel. Cooler water from the bottom of the cylinder sinks back down a return pipe to the panel, so the water circulates without a pump. When the sky is overcast, an electric heating element inside the cylinder provides back-up. Hot water is drawn off from the top of the cylinder, and a cold-water inlet at the base refills it.",
      items: [
        { prompt: "Label 1", answers: ["collector panel", "panel"], hint: "The flat, black part on the roof.", why: "A flat collector panel, painted black." },
        { prompt: "Label 2", answers: ["copper tubes", "tubes"], hint: "What does the panel contain?", why: "The panel contains thin copper tubes." },
        { prompt: "Label 3", answers: ["storage cylinder", "cylinder"], hint: "Where does warm water flow to?", why: "Into an insulated storage cylinder placed above the panel." },
        { prompt: "Label 4", answers: ["return pipe"], hint: "How does cooler water get back to the panel?", why: "Cooler water sinks back down a return pipe to the panel." },
        { prompt: "Label 5", answers: ["heating element", "electric heating"], hint: "What provides back-up inside the cylinder?", why: "An electric heating element inside the cylinder." },
        { prompt: "Label 6", answers: ["cold-water inlet", "inlet"], hint: "What refills the cylinder at its base?", why: "A cold-water inlet at the base. The hyphenated word counts as one." },
      ],
    },
    advanced: {
      focus: "Cross-sections and historical structures, where you must understand how the parts work together.",
      tips: [
        "Read for function as well as position: what each part does tells you where it must be.",
        "A cross-section shows inside and outside at once. Decide which labels are underground, inside or on top.",
        "Many words in the extract describe a part without naming it. Copy the name, not the description.",
      ],
      instructions: "Label the diagram. Choose ONE WORD ONLY from the extract for each answer.",
      wordLimit: 1,
      diagram: "ice-house",
      extract:
        "Before refrigeration, large country estates stored winter ice in an ice house, a structure designed to keep it frozen well into summer. Most of the building lay underground, where temperatures stay low and stable all year. The ice was packed into an egg-shaped chamber lined with brick, whose curved walls helped it hold its shape as the ice slowly melted. Layers of straw were placed between the blocks of ice to slow the transfer of heat. At the bottom of the chamber, a drain allowed meltwater to escape, since standing water would have made the ice melt faster. Access was through a long passage closed by a series of doors, each creating a pocket of still air that acted as insulation. Above ground, the whole structure was covered by a mound of earth, often planted with trees for shade.",
      items: [
        { prompt: "Label 1", answers: ["trees"], hint: "What grew on top for shade?", why: "The mound was often planted with trees for shade." },
        { prompt: "Label 2", answers: ["mound", "earth"], hint: "What covered the whole structure? One word only.", why: "The structure was covered by a mound of earth." },
        { prompt: "Label 3", answers: ["brick"], hint: "What lined the chamber walls?", why: "An egg-shaped chamber lined with brick." },
        { prompt: "Label 4", answers: ["straw"], hint: "What was placed between the blocks of ice?", why: "Layers of straw were placed between the blocks." },
        { prompt: "Label 5", answers: ["drain"], hint: "What let meltwater escape at the bottom?", why: "At the bottom of the chamber, a drain allowed meltwater to escape." },
        { prompt: "Label 6", answers: ["doors", "door"], hint: "What closed the passage?", why: "A long passage closed by a series of doors." },
      ],
    },
  },
};
