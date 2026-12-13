import type { ListeningTest, Option, Question, QuestionType } from "./types";
import { FULL_LISTENING_2, FULL_LISTENING_3 } from "./listening-tests-2";

/** Original listening content written for this platform. Audio is spoken by the browser from these scripts. */

type Q = Omit<Question, "type" | "paragraph">;

function qs(type: QuestionType, part: number, wordLimit: number | undefined, items: Q[]): Question[] {
  return items.map((q) => ({ ...q, type, paragraph: String(part), ...(wordLimit ? { wordLimit } : {}) }));
}

const abc = (a: string, b: string, c: string): Option[] => [
  { value: "A", label: a },
  { value: "B", label: b },
  { value: "C", label: c },
];

const letters = (s: string): Option[] => s.split("").map((v) => ({ value: v, label: "" }));

const NARRATOR = { sex: "male" } as const;

export const LISTENING_PRACTICE_1: ListeningTest = {
  id: "listening-practice-1",
  skill: "listening",
  title: "Joining a photography course",
  subtitle: "Listening practice · Part 1 · 10 questions",
  mode: "practice",
  audioMin: 5,
  checkSec: 120,
  parts: [
    {
      title: "A phone call to a community centre",
      speakers: { Narrator: NARRATOR, Woman: { sex: "female" }, Man: { sex: "male" } },
      script: [
        { speaker: "Narrator", text: "Listening practice, Part 1. You will hear a man phoning a community centre about an evening course. First, you have some time to look at questions 1 to 7.", pauseAfter: 20 },
        { speaker: "Narrator", text: "Now listen carefully and answer questions 1 to 7." },
        { speaker: "Woman", text: "Good afternoon, Westfield Community Centre. How can I help?" },
        { speaker: "Man", text: "Hello. I saw a poster about your evening courses, and I'm interested in the photography one." },
        { speaker: "Woman", text: "Ah yes, Photography for Beginners. Let me take a few details. What's your name?" },
        { speaker: "Man", text: "Daniel Pryce. That's P, R, Y, C, E." },
        { speaker: "Woman", text: "Thank you. Is a mobile number the best way to contact you?" },
        { speaker: "Man", text: "Actually, email is better, because I'm often in meetings during the day." },
        { speaker: "Woman", text: "No problem, I'll note that down. The course runs for eight weeks, and there are two groups. The Monday group is already full, I'm afraid, but there are still places on Wednesday." },
        { speaker: "Man", text: "Wednesday's fine." },
        { speaker: "Woman", text: "Classes start at seven and finish at half past eight. They're held in the Garden Room, on the ground floor, rather than the main hall, which is being repainted." },
        { speaker: "Man", text: "And how much does it cost?" },
        { speaker: "Woman", text: "The full price is 96 pounds for the eight weeks. If you're a member of the centre, it's 80." },
        { speaker: "Man", text: "I'm not a member, so it'll be the full price." },
        { speaker: "Woman", text: "Have you got a camera?" },
        { speaker: "Man", text: "Only the one on my phone. Is that a problem?" },
        { speaker: "Woman", text: "Not at first. But from week four you'll need a camera where you can change the settings yourself. The tutor can lend you one if you don't want to buy one yet. Oh, and please bring a notebook to every class. The tutor likes students to write down the settings for each photo." },
        { speaker: "Man", text: "Who is the tutor?" },
        { speaker: "Woman", text: "Maria Lindqvist. She's a professional photographer, and she's taught here for six years." },
        { speaker: "Man", text: "Sorry, how do you spell her surname?" },
        { speaker: "Woman", text: "L, I, N, D, Q, V, I, S, T. Lindqvist." },
        { speaker: "Narrator", text: "Before you hear the rest of the conversation, you have some time to look at questions 8 to 10.", pauseAfter: 15 },
        { speaker: "Narrator", text: "Now listen and answer questions 8 to 10." },
        { speaker: "Man", text: "Can I ask a couple more questions about the course? What will we actually be photographing? I don't want to spend the whole time indoors." },
        { speaker: "Woman", text: "There's a bit of everything. Portraits in the first weeks. Landscapes and city scenes are covered too, but only briefly. The highlight for most people is the final session, when the group goes down to the harbour at sunset." },
        { speaker: "Man", text: "And is there any homework?" },
        { speaker: "Woman", text: "Not formal homework, and there's no test at the end. But each week the tutor sets a small challenge, like taking five photos of the same object. Then at the start of the next class, everyone shows the group one picture they took. It's very relaxed." },
        { speaker: "Man", text: "Great. How do I pay?" },
        { speaker: "Woman", text: "By card or cash. We don't take payment over the phone, I'm afraid, and the online form isn't working this week." },
        { speaker: "Man", text: "Then I'll come in on Friday and pay at reception." },
        { speaker: "Narrator", text: "That is the end of the practice test. You now have two minutes to check your answers." },
      ],
      groups: [
        {
          type: "l_form_completion",
          title: "Questions 1 to 7",
          instructions: "Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
          questions: qs("l_form_completion", 1, 1, [
            { number: 1, prompt: "Name: Daniel Pryce. Preferred contact:", answers: ["email", "e-mail"], explanation: "He rejects the mobile number: email is better because he is often in meetings.", evidence: "Actually, email is better" },
            { number: 2, prompt: "Day of class:", answers: ["Wednesday"], explanation: "The Monday group is full, so there are only places on Wednesday.", evidence: "there are still places on Wednesday" },
            { number: 3, prompt: "Room: the", tail: "Room (ground floor)", answers: ["Garden"], explanation: "Classes are in the Garden Room, not the main hall, which is being repainted.", evidence: "They're held in the Garden Room" },
            { number: 4, prompt: "Cost for non-members: £", answers: ["96", "£96"], explanation: "He is not a member, so he pays the full price of 96 pounds. 80 is the member price.", evidence: "The full price is 96 pounds" },
            { number: 5, prompt: "Needs a camera with adjustable settings from week", answers: ["4", "four"], explanation: "A phone is fine at first, but from week four a camera with settings is needed.", evidence: "from week four you'll need a camera" },
            { number: 6, prompt: "Bring a", tail: "to every class", answers: ["notebook"], explanation: "Students write down the settings for each photo in a notebook.", evidence: "please bring a notebook to every class" },
            { number: 7, prompt: "Tutor: Maria", answers: ["Lindqvist"], explanation: "The surname is spelt L, I, N, D, Q, V, I, S, T.", evidence: "L, I, N, D, Q, V, I, S, T" },
          ]),
        },
        {
          type: "l_multiple_choice",
          title: "Questions 8 to 10",
          instructions: "Choose the correct letter, A, B or C.",
          questions: qs("l_multiple_choice", 1, undefined, [
            { number: 8, prompt: "What do most students enjoy most?", options: abc("taking portraits", "the evening at the harbour", "photographing city scenes"), answers: ["B"], explanation: "City scenes are covered only briefly. The highlight for most people is the final session at the harbour.", evidence: "The highlight for most people is the final session" },
            { number: 9, prompt: "What happens at the start of each class?", options: abc("Students take a short test.", "The tutor marks the homework.", "Each student shows one photo."), answers: ["C"], explanation: "There is no test and no formal homework. Everyone shows the group one picture.", evidence: "everyone shows the group one picture they took" },
            { number: 10, prompt: "How will the man pay?", options: abc("over the phone", "online", "at reception"), answers: ["C"], explanation: "Phone payment is not possible and the online form is not working, so he will pay at reception.", evidence: "I'll come in on Friday and pay at reception" },
          ]),
        },
      ],
    },
  ],
};

/** The short Listening part of the entry placement test, taken after the Reading part. */
export const PLACEMENT_LISTENING: ListeningTest = {
  id: "placement-listening-1",
  skill: "listening",
  title: "Placement test: Listening",
  subtitle: "Part 2 of 2 · Listening · 6 questions · about 4 minutes",
  mode: "practice",
  audioMin: 2,
  checkSec: 60,
  parts: [
    {
      title: "A phone call to a sports centre",
      speakers: { Narrator: NARRATOR, Josh: { sex: "male" }, Amira: { sex: "female" } },
      script: [
        { speaker: "Narrator", text: "Placement test, Listening. You will hear a student phoning a university sports centre. The recording plays once. You have some time to look at questions 1 to 6.", pauseAfter: 15 },
        { speaker: "Josh", text: "University Sports Centre, Josh speaking." },
        { speaker: "Amira", text: "Hi. I'd like to join the gym. I'm a first-year student." },
        { speaker: "Josh", text: "Great. Can I take your name?" },
        { speaker: "Amira", text: "Amira Haddad. Haddad is H, A, double D, A, D." },
        { speaker: "Josh", text: "Thanks. Student membership is normally 120 pounds a year, but if you join before the end of October, it's 95." },
        { speaker: "Amira", text: "Oh good, I'll join now then." },
        { speaker: "Josh", text: "What would you like to use the centre for?" },
        { speaker: "Amira", text: "I did think about the climbing wall, but my friend says it's always crowded. So mainly the pool, really. Maybe a yoga class later on." },
        { speaker: "Josh", text: "The pool is quietest early in the morning. Lunchtimes are very busy, and in the evenings it's mostly booked by clubs." },
        { speaker: "Amira", text: "What do I need to bring on my first visit?" },
        { speaker: "Josh", text: "Your student card, so we can print your membership card, and a padlock for the lockers. Towels are provided." },
        { speaker: "Amira", text: "And where exactly is the centre? I've only been on campus a week." },
        { speaker: "Josh", text: "It's behind the library, next to the main car park. You can't miss it." },
        { speaker: "Narrator", text: "That is the end of the Listening part. You have one minute to check your answers." },
      ],
      groups: [
        {
          type: "l_form_completion",
          title: "Questions 1 and 2",
          instructions: "Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",
          questions: qs("l_form_completion", 1, 1, [
            { number: 1, prompt: "Surname:", answers: ["Haddad"], explanation: "She spells it: H, A, double D, A, D.", evidence: "Haddad is H, A, double D, A, D." },
            { number: 2, prompt: "Yearly fee if she joins now: £", answers: ["95", "£95"], explanation: "120 pounds is the normal price. Joining before the end of October costs 95.", evidence: "if you join before the end of October, it's 95" },
          ]),
        },
        {
          type: "l_multiple_choice",
          title: "Questions 3 and 4",
          instructions: "Choose the correct letter, A, B or C.",
          questions: qs("l_multiple_choice", 1, undefined, [
            { number: 3, prompt: "What will Amira mainly use the centre for?", options: abc("climbing", "yoga", "swimming"), answers: ["C"], explanation: "Climbing is ruled out and yoga is only “maybe later”. She will mainly use the pool.", evidence: "So mainly the pool, really." },
            { number: 4, prompt: "When is the pool quietest?", options: abc("early in the morning", "at lunchtime", "in the evening"), answers: ["A"], explanation: "Lunchtimes are busy and evenings are booked by clubs.", evidence: "The pool is quietest early in the morning." },
          ]),
        },
        {
          type: "l_short_answer",
          title: "Questions 5 and 6",
          instructions: "Answer the questions. Write NO MORE THAN TWO WORDS for each answer.",
          questions: qs("l_short_answer", 1, 2, [
            { number: 5, prompt: "Apart from her student card, what must Amira bring on her first visit?", answers: ["padlock", "a padlock"], explanation: "She needs a padlock for the lockers. Towels are provided.", evidence: "a padlock for the lockers" },
            { number: 6, prompt: "Which building is the sports centre behind?", answers: ["library", "the library"], explanation: "It is behind the library. It is next to the car park, not behind it.", evidence: "It's behind the library" },
          ]),
        },
      ],
    },
  ],
};

export const FULL_LISTENING_1: ListeningTest = {
  id: "listening-full-1",
  skill: "listening",
  title: "Full Listening Test 1",
  subtitle: "4 parts · 40 questions",
  mode: "full",
  audioMin: 22,
  checkSec: 120,
  parts: [
    {
      title: "Part 1: Booking a holiday cottage",
      speakers: { Narrator: NARRATOR, Sam: { sex: "male" }, Jean: { sex: "female" } },
      script: [
        { speaker: "Narrator", text: "Full Listening Test 1. Part 1. You will hear a woman phoning a holiday cottage agency to make a booking. First, you have some time to look at questions 1 to 5.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen carefully and answer questions 1 to 5." },
        { speaker: "Sam", text: "Good morning, Fernlea Holiday Cottages. Sam speaking." },
        { speaker: "Jean", text: "Oh, hello. I'd like to book a cottage for the summer, if you still have anything available." },
        { speaker: "Sam", text: "We have a few left. Let me take some details first. Could I have your name?" },
        { speaker: "Jean", text: "Yes, it's Jean Pellow." },
        { speaker: "Sam", text: "Is that spelt P, E, L, O?" },
        { speaker: "Jean", text: "Not quite. It's P, E, double L, O, W." },
        { speaker: "Sam", text: "Thank you. And how many of you will there be?" },
        { speaker: "Jean", text: "Two adults. And we were going to bring four children, because my nephew was coming, but he's going to a football camp now. So three children. One of them is a baby. She's only ten months old." },
        { speaker: "Sam", text: "That's fine. Did you have a particular cottage in mind?" },
        { speaker: "Jean", text: "My friend stayed in Kingfisher Cottage last year and loved it." },
        { speaker: "Sam", text: "I'm sorry, Kingfisher is fully booked for the whole of August. But Heron Cottage is right next door, and it's almost identical. It sleeps six." },
        { speaker: "Jean", text: "Heron. That sounds perfect." },
        { speaker: "Sam", text: "When would you like to arrive?" },
        { speaker: "Jean", text: "We'd hoped for Saturday the twelfth of August." },
        { speaker: "Sam", text: "Heron has guests until the thirteenth, I'm afraid, so the earliest you could arrive is Monday the fourteenth." },
        { speaker: "Jean", text: "The fourteenth is fine." },
        { speaker: "Narrator", text: "Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen and answer questions 6 to 10." },
        { speaker: "Sam", text: "And how long would you like to stay?" },
        { speaker: "Jean", text: "A week, so seven nights." },
        { speaker: "Sam", text: "Right. In August the price is normally 95 pounds a night. But because you're arriving on a Monday, which is less popular, I can offer you 85 a night." },
        { speaker: "Jean", text: "That's very kind. Is there anything extra to pay?" },
        { speaker: "Sam", text: "Bed linen and towels are included. You mentioned a baby, so would you like us to provide a cot? That's 5 pounds for the week." },
        { speaker: "Jean", text: "Yes, please. We've got a high chair we can bring, but a cot would save a lot of space in the car." },
        { speaker: "Sam", text: "I'll add that. Now, parking. There's no space in front of the cottage, because the lane is very narrow. Guests park in the field behind the farmhouse. It's only a two-minute walk." },
        { speaker: "Jean", text: "And how do we get the keys?" },
        { speaker: "Sam", text: "If you arrive before five, the owners can let you in. But most people arrive later, so we leave the keys at the post office in the village. It's open until eight in summer." },
        { speaker: "Jean", text: "Great. And do you need a deposit?" },
        { speaker: "Sam", text: "Yes. Most customers pay 30 percent. But as it's less than six weeks until your holiday, we'll need 50 percent now, and the rest when you arrive." },
        { speaker: "Jean", text: "That's fine. I'll pay by card now." },
        { speaker: "Narrator", text: "That is the end of Part 1.", pauseAfter: 5 },
      ],
      groups: [
        {
          type: "l_form_completion",
          title: "Questions 1 to 10",
          instructions: "Complete the booking form below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
          questions: qs("l_form_completion", 1, 2, [
            { number: 1, prompt: "Name: Jean", answers: ["Pellow"], explanation: "Sam spells it wrongly first. Jean corrects him: P, E, double L, O, W.", evidence: "It's P, E, double L, O, W." },
            { number: 2, prompt: "Number of children:", answers: ["3", "three"], explanation: "Four were planned, but the nephew is not coming now, so three.", evidence: "So three children." },
            { number: 3, prompt: "Cottage:", tail: "Cottage", answers: ["Heron"], explanation: "Kingfisher is fully booked, so Sam offers Heron Cottage next door.", evidence: "But Heron Cottage is right next door" },
            { number: 4, prompt: "Arrival date: Monday", tail: "August", answers: ["14th", "14", "fourteenth", "the 14th", "the fourteenth"], explanation: "She hoped for the twelfth, but Heron is free only from Monday the fourteenth.", evidence: "the earliest you could arrive is Monday the fourteenth" },
            { number: 5, prompt: "Length of stay:", tail: "nights", answers: ["7", "seven"], explanation: "“A week, so seven nights.”", evidence: "A week, so seven nights." },
            { number: 6, prompt: "Price per night: £", answers: ["85", "£85"], explanation: "95 pounds is the normal August price. Arriving on a Monday brings it down to 85.", evidence: "I can offer you 85 a night" },
            { number: 7, prompt: "Extra: a", tail: "(£5 for the week)", answers: ["cot", "baby cot"], explanation: "They will bring their own high chair. The agency provides a cot for 5 pounds.", evidence: "would you like us to provide a cot?" },
            { number: 8, prompt: "Parking: in the", tail: "behind the farmhouse", answers: ["field"], explanation: "There is no space by the cottage, so guests park in the field.", evidence: "Guests park in the field behind the farmhouse." },
            { number: 9, prompt: "Collect keys from the", tail: "in the village", answers: ["post office"], explanation: "Most people arrive after five, so the keys are left at the post office.", evidence: "we leave the keys at the post office in the village" },
            { number: 10, prompt: "Deposit to pay now:", tail: "%", answers: ["50", "50%", "fifty"], explanation: "Most customers pay 30 percent, but with less than six weeks to go she must pay 50 percent.", evidence: "we'll need 50 percent now" },
          ]),
        },
      ],
    },
    {
      title: "Part 2: Welcome to a nature reserve",
      speakers: { Narrator: NARRATOR, Ruth: { sex: "female" } },
      script: [
        { speaker: "Narrator", text: "Part 2. You will hear a volunteer warden welcoming visitors to a nature reserve. First, you have some time to look at questions 11 to 14.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen carefully and answer questions 11 to 14." },
        { speaker: "Ruth", text: "Good morning, everyone, and welcome to Hollin Water nature reserve. My name's Ruth, and I'm one of the volunteer wardens. Before you set off, I'll give you a bit of background, and then I'll show you where everything is." },
        { speaker: "Ruth", text: "The reserve opened to the public twelve years ago. Before that, the land was a gravel quarry. When the quarry closed, the company that owned it could have sold the site for housing, and many people expected that. Instead, it was handed over to a local wildlife trust, and the old pits slowly filled with water to form the lake you'll see today." },
        { speaker: "Ruth", text: "Most of our work is done by volunteers. We have about sixty on our list, though on a typical weekend there are only around a dozen here. Path repairs and picking up litter are important, but they're quick jobs. The single biggest job, which takes far more of our time than anything else, is cutting back willow trees. If we didn't, they'd spread into the reed beds, and the reed beds are where our rarest birds nest." },
        { speaker: "Ruth", text: "A lot of visitors ask about the best time to see wildlife. People assume it's summer, and summer is certainly our busiest season for visitors. But for birds, winter is far better, because thousands of ducks and geese arrive from the north to spend the cold months on the lake. In summer, many of the birds are hidden in the reeds." },
        { speaker: "Ruth", text: "One last thing. Please keep dogs on a lead at all times. That's not because of the other visitors, or the sheep in the next field. It's because the birds that nest on the ground are very easily disturbed, and a single dog can cause a whole colony to abandon its nests." },
        { speaker: "Narrator", text: "Now look at the map. You have some time to look at questions 15 to 20.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen and answer questions 15 to 20." },
        { speaker: "Ruth", text: "Right, let's look at the map. We're standing at the main gate, at the bottom of the map. Just inside the gate, on your left, is the old shop, which is now the toilet block. The café, though, is on the other side, so on your right as you come in. It's the first building you'll reach from here, and it does excellent soup." },
        { speaker: "Ruth", text: "If you walk straight up the main path, you'll come to a crossroads, where the cross path runs from east to west. There's an information board on the far left-hand corner of the crossroads, but that's not what I want to point out. On the right-hand side, just before you reach the crossing, is the first-aid point. If anyone feels unwell, that's where you'll find one of us." },
        { speaker: "Ruth", text: "If you turn left at the crossroads and follow the path all the way to the end, you'll reach the adventure playground. It's at the very western end of the path, well away from the birds. Turn right instead, and at the far eastern end of the path you'll find bike hire. Bikes can be used on the cross path, but not around the lake." },
        { speaker: "Ruth", text: "Now, the lake. The main path stops at the water's edge. On the western shore, that's the left-hand side as you look at the lake, there's the picnic area, with tables in the shade of some big oak trees. The eastern shore is where the boat jetty is, but that's for staff only. And if you walk right round to the far side of the lake, the northern shore, you'll find the bird hide, directly across the water from where the main path ends. It's a wooden hut with viewing windows, and it's the best place to watch the winter ducks." },
        { speaker: "Narrator", text: "That is the end of Part 2.", pauseAfter: 5 },
      ],
      groups: [
        {
          type: "l_multiple_choice",
          title: "Questions 11 to 14",
          instructions: "Choose the correct letter, A, B or C.",
          questions: qs("l_multiple_choice", 2, undefined, [
            { number: 11, prompt: "Before the reserve opened, the site was", options: abc("farmland.", "a quarry.", "a housing estate."), answers: ["B"], explanation: "The land was a gravel quarry. Housing was only expected, and never built.", evidence: "Before that, the land was a gravel quarry." },
            { number: 12, prompt: "What takes up most of the volunteers' time?", options: abc("cutting back trees", "repairing paths", "collecting litter"), answers: ["A"], explanation: "Paths and litter are quick jobs. Cutting back willow takes far more time than anything else.", evidence: "The single biggest job, which takes far more of our time than anything else, is cutting back willow trees." },
            { number: 13, prompt: "According to the warden, the best season for seeing birds is", options: abc("spring.", "summer.", "winter."), answers: ["C"], explanation: "Summer is busiest for visitors, but winter is far better for birds.", evidence: "But for birds, winter is far better" },
            { number: 14, prompt: "Dogs must be kept on a lead because", options: abc("other visitors have complained.", "there are sheep nearby.", "birds nesting on the ground are easily disturbed."), answers: ["C"], explanation: "Visitors and sheep are mentioned and ruled out: “It's because the birds that nest on the ground are very easily disturbed.”", evidence: "It's because the birds that nest on the ground are very easily disturbed" },
          ]),
        },
        {
          type: "l_map_labelling",
          title: "Questions 15 to 20",
          instructions: "Label the map below. Choose the correct letter, A to I.",
          diagram: "reserve-plan",
          options: letters("ABCDEFGHI"),
          questions: qs("l_map_labelling", 2, undefined, [
            { number: 15, prompt: "Café", answers: ["B"], explanation: "Just inside the gate on the left (A) is the toilet block. The café is on the right as you come in: B.", evidence: "on your right as you come in" },
            { number: 16, prompt: "First-aid point", answers: ["D"], explanation: "On the right of the main path, just before the crossroads: D. The information board is C.", evidence: "On the right-hand side, just before you reach the crossing, is the first-aid point." },
            { number: 17, prompt: "Adventure playground", answers: ["F"], explanation: "Turn left (west) at the crossroads and go to the end of the path: F.", evidence: "at the very western end of the path" },
            { number: 18, prompt: "Bike hire", answers: ["E"], explanation: "Turn right (east) and go to the far end of the path: E.", evidence: "at the far eastern end of the path you'll find bike hire" },
            { number: 19, prompt: "Picnic area", answers: ["G"], explanation: "On the western (left-hand) shore of the lake: G. The jetty is on the eastern shore, H.", evidence: "On the western shore, that's the left-hand side as you look at the lake, there's the picnic area" },
            { number: 20, prompt: "Bird hide", answers: ["I"], explanation: "On the northern shore, directly across the water from the end of the main path: I.", evidence: "the northern shore, you'll find the bird hide" },
          ]),
        },
      ],
    },
    {
      title: "Part 3: Two students discuss a research project",
      speakers: { Narrator: NARRATOR, Beth: { sex: "female" }, Kiran: { sex: "male" } },
      script: [
        { speaker: "Narrator", text: "Part 3. You will hear two students, Kiran and Beth, discussing their research project on food waste in the university canteen. First, you have some time to look at questions 21 to 25.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen carefully and answer questions 21 to 25." },
        { speaker: "Beth", text: "Hi Kiran. Shall we go through the project before we see Professor Lowe on Friday?" },
        { speaker: "Kiran", text: "Good idea. I've been thinking about how we chose the topic. We wrote that it was because food waste is in the news so much, but really it was the canteen manager who got us started, wasn't it?" },
        { speaker: "Beth", text: "That's true. She asked whether a student project could help her cut costs, and that gave us a real problem to work on. The news coverage just made it easier to find background reading." },
        { speaker: "Kiran", text: "And the data collection. I thought weighing the leftover food every day would be the hardest part." },
        { speaker: "Beth", text: "So did I, but the scales were easy once we had a routine. What I found really hard was getting people to fill in the questionnaire. Hardly anyone wanted to stop on their way out of the canteen." },
        { speaker: "Kiran", text: "Yes, we only got about ninety responses in the end, which is fewer than we hoped. So what surprised you most in the results?" },
        { speaker: "Beth", text: "I'd expected the main waste to be vegetables, because people leave them on their plates. And there was a lot of that. But the biggest single category by weight was bread. The rolls that come free with soup, which most people don't even touch." },
        { speaker: "Kiran", text: "Right. And chips were lower than either of us guessed. So what should we recommend? Smaller portions?" },
        { speaker: "Beth", text: "The manager said portion sizes are fixed by the catering company, so that's out. I think the most practical thing is to stop giving bread automatically and let people ask for it." },
        { speaker: "Kiran", text: "Agreed. Signs asking people to waste less wouldn't do much on their own." },
        { speaker: "Beth", text: "How do you feel about the project overall?" },
        { speaker: "Kiran", text: "Honestly, I enjoyed the statistics more than I expected, and we worked well as a team. But what I'll really take away is how useful it was to work for a real client. Next time I'd want that again." },
        { speaker: "Narrator", text: "Now look at questions 26 to 30.", pauseAfter: 25 },
        { speaker: "Narrator", text: "Now listen and answer questions 26 to 30." },
        { speaker: "Beth", text: "Let's go through the report section by section. The introduction?" },
        { speaker: "Kiran", text: "I reread it last night. I think it's fine as it is. It's short, and it explains why the canteen matters." },
        { speaker: "Beth", text: "The method section is very long, though. All those details about how we checked the scales." },
        { speaker: "Kiran", text: "We need them, but not in the main text. Let's put those details at the end, in the appendix, so the method reads more easily." },
        { speaker: "Beth", text: "The results are the part I'm least happy with. It's just a long list of numbers." },
        { speaker: "Kiran", text: "A bar chart showing each type of food by weight would make it much clearer. I can draw one this weekend." },
        { speaker: "Beth", text: "What about the discussion?" },
        { speaker: "Kiran", text: "That's my section, and I know it's weak. I'll rewrite it completely, now that we know bread is the main issue." },
        { speaker: "Beth", text: "And the recommendations. They're quite short. Do you think we need more there?" },
        { speaker: "Kiran", text: "The ideas are fine, but they need more evidence. If we had a week's figures from after the bread change, that would really help. Could we ask the manager to try it for a week?" },
        { speaker: "Beth", text: "Good idea. I'll email her today." },
        { speaker: "Narrator", text: "That is the end of Part 3.", pauseAfter: 5 },
      ],
      groups: [
        {
          type: "l_multiple_choice",
          title: "Questions 21 to 25",
          instructions: "Choose the correct letter, A, B or C.",
          questions: qs("l_multiple_choice", 3, undefined, [
            { number: 21, prompt: "What first led the students to choose their topic?", options: abc("a request from the canteen manager", "news reports about food waste", "a lecture they attended"), answers: ["A"], explanation: "They wrote that it was the news, but “really it was the canteen manager who got us started”.", evidence: "really it was the canteen manager who got us started" },
            { number: 22, prompt: "What did Beth find most difficult about collecting data?", options: abc("weighing the leftover food", "setting up a daily routine", "getting questionnaire responses"), answers: ["C"], explanation: "The scales were easy once they had a routine. Getting people to fill in the questionnaire was hard.", evidence: "What I found really hard was getting people to fill in the questionnaire." },
            { number: 23, prompt: "Which type of food was wasted most by weight?", options: abc("vegetables", "bread", "chips"), answers: ["B"], explanation: "Vegetables were expected, but bread was the biggest single category. Chips were lower than expected.", evidence: "the biggest single category by weight was bread" },
            { number: 24, prompt: "What do the students decide to recommend?", options: abc("offering bread only when people ask", "serving smaller portions", "putting up signs about waste"), answers: ["A"], explanation: "Portions are fixed by the caterer and signs would not do much. They choose bread on request.", evidence: "stop giving bread automatically and let people ask for it" },
            { number: 25, prompt: "What does Kiran value most about the project?", options: abc("learning statistics", "working as a team", "working for a real client"), answers: ["C"], explanation: "He mentions statistics and teamwork, but “what I'll really take away” is working for a real client.", evidence: "what I'll really take away is how useful it was to work for a real client" },
          ]),
        },
        {
          type: "l_matching",
          title: "Questions 26 to 30",
          instructions: "What do the students decide about each section of their report? Choose FIVE answers from the box and write the correct letter, A to F, next to questions 26 to 30.",
          options: [
            { value: "A", label: "It needs more data." },
            { value: "B", label: "It should be shortened by cutting examples." },
            { value: "C", label: "Kiran will rewrite it." },
            { value: "D", label: "It can stay as it is." },
            { value: "E", label: "Some details will move to the appendix." },
            { value: "F", label: "It needs a chart." },
          ],
          questions: qs("l_matching", 3, undefined, [
            { number: 26, prompt: "Introduction", answers: ["D"], explanation: "“I think it's fine as it is.”", evidence: "I think it's fine as it is." },
            { number: 27, prompt: "Method", answers: ["E"], explanation: "The details are needed, but they will go in the appendix. Nothing is cut, so not B.", evidence: "Let's put those details at the end, in the appendix" },
            { number: 28, prompt: "Results", answers: ["F"], explanation: "A bar chart will make the numbers clearer. Kiran will draw it, but he is not rewriting the section.", evidence: "A bar chart showing each type of food by weight would make it much clearer." },
            { number: 29, prompt: "Discussion", answers: ["C"], explanation: "Kiran says it is his section and he will rewrite it completely.", evidence: "I'll rewrite it completely" },
            { number: 30, prompt: "Recommendations", answers: ["A"], explanation: "The ideas need more evidence: a week's figures from after the bread change.", evidence: "If we had a week's figures from after the bread change, that would really help." },
          ]),
        },
      ],
    },
    {
      title: "Part 4: A lecture on the natural ice trade",
      speakers: { Narrator: NARRATOR, Lecturer: { sex: "male" } },
      script: [
        { speaker: "Narrator", text: "Part 4. You will hear a lecture about the trade in natural ice. First, you have some time to look at questions 31 to 40.", pauseAfter: 30 },
        { speaker: "Narrator", text: "Now listen carefully and answer questions 31 to 40." },
        { speaker: "Lecturer", text: "Good morning. Today we're looking at an industry that has almost completely disappeared: the trade in natural ice. Before electric refrigeration, ice was cut from frozen lakes and rivers in winter and stored for use in the warmer months. For centuries, this was a luxury for the wealthy. Large country houses in Europe had ice houses, which were brick chambers built partly underground. There, ice packed in straw could last for many months." },
        { speaker: "Lecturer", text: "The trade became an industry in the early nineteenth century, and the person most often credited with this is a Boston merchant called Frederic Tudor. In 1806 he shipped a cargo of ice to the Caribbean island of Martinique. People laughed at the idea, and the first voyage lost money, mainly because a lot of the ice melted before it could be sold. Tudor's real breakthrough was insulation. After testing different materials, he found that sawdust, which sawmills were throwing away, kept ice frozen far longer than anything else, and it cost almost nothing." },
        { speaker: "Lecturer", text: "Harvesting was hard, cold and dangerous work. Once the ice on a lake was thick enough, usually at least thirty centimetres, workers marked out a grid on the surface. At first they cut the blocks with hand saws. But from the 1820s, horses pulled a kind of plough with metal blades that cut deep grooves in the ice, which made the work many times faster. The blocks were then floated along a channel to the shore and lifted into huge wooden storehouses." },
        { speaker: "Lecturer", text: "By the middle of the century, ice from New England was being shipped as far as India. Demand at home was growing too. Ice was used to keep fish fresh and to cool drinks in hotels. Hospitals used it to bring down fevers. But the most important customers of all were breweries, which needed cold temperatures throughout the year." },
        { speaker: "Lecturer", text: "However, the industry had serious weaknesses. A warm winter meant a poor harvest, and in those years prices rose sharply. Pollution was another problem. As cities grew, the rivers near them became dirty, and doctors began to warn that ice cut from them could spread disease." },
        { speaker: "Lecturer", text: "These problems encouraged the development of machines that could make ice artificially. Early ice-making plants were expensive, but they could produce clean ice in any season. By the 1930s, the electric refrigerator was becoming common in homes, and the natural ice trade quickly collapsed. Today, the main reminder of it is in our language. In many places, older people still call the fridge the icebox." },
        { speaker: "Narrator", text: "That is the end of the Listening test. You now have two minutes to check your answers." },
      ],
      groups: [
        {
          type: "l_sentence_completion",
          title: "Questions 31 to 36",
          instructions: "Complete the sentences below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
          questions: qs("l_sentence_completion", 4, 2, [
            { number: 31, prompt: "For centuries, natural ice was a luxury for the", tail: ".", answers: ["wealthy"], explanation: "“For centuries, this was a luxury for the wealthy.”", evidence: "this was a luxury for the wealthy" },
            { number: 32, prompt: "In ice houses, ice was packed in", tail: "so it lasted for months.", answers: ["straw"], explanation: "“Ice packed in straw could last for many months.”", evidence: "ice packed in straw could last for many months" },
            { number: 33, prompt: "Tudor's first voyage lost money because a lot of the ice", tail: "before it was sold.", answers: ["melted"], explanation: "“A lot of the ice melted before it could be sold.”", evidence: "a lot of the ice melted before it could be sold" },
            { number: 34, prompt: "Tudor found that", tail: ", a waste product from sawmills, was the best insulation.", answers: ["sawdust"], explanation: "Sawdust, which sawmills were throwing away, kept ice frozen longest.", evidence: "he found that sawdust, which sawmills were throwing away" },
            { number: 35, prompt: "Ice was harvested once it was at least", tail: "thick.", answers: ["30 centimetres", "thirty centimetres", "30 cm", "30cm", "30 centimeters", "thirty centimeters"], explanation: "“Usually at least thirty centimetres.” Write the unit too: 30 alone is not a thickness.", evidence: "usually at least thirty centimetres" },
            { number: 36, prompt: "From the 1820s,", tail: "pulled a plough that cut grooves in the ice.", answers: ["horses"], explanation: "Hand saws came first. From the 1820s, horses pulled a plough with metal blades.", evidence: "from the 1820s, horses pulled a kind of plough" },
          ]),
        },
        {
          type: "l_short_answer",
          title: "Questions 37 to 40",
          instructions: "Answer the questions below. Write NO MORE THAN TWO WORDS for each answer.",
          questions: qs("l_short_answer", 4, 2, [
            { number: 37, prompt: "Who were the most important customers for ice?", answers: ["breweries", "brewers"], explanation: "Fish, hotels and hospitals are mentioned first, but “the most important customers of all were breweries”.", evidence: "the most important customers of all were breweries" },
            { number: 38, prompt: "What caused a poor harvest and high prices?", answers: ["warm winter", "warm winters"], explanation: "“A warm winter meant a poor harvest, and in those years prices rose sharply.”", evidence: "A warm winter meant a poor harvest" },
            { number: 39, prompt: "What did doctors warn that ice from city rivers could spread?", answers: ["disease", "diseases"], explanation: "Doctors warned that ice cut from dirty rivers could spread disease.", evidence: "ice cut from them could spread disease" },
            { number: 40, prompt: "What do some older people still call the fridge?", answers: ["icebox", "the icebox", "ice box"], explanation: "“Older people still call the fridge the icebox.”", evidence: "older people still call the fridge the icebox" },
          ]),
        },
      ],
    },
  ],
};

export const LISTENING_TESTS: ListeningTest[] = [LISTENING_PRACTICE_1, FULL_LISTENING_1, FULL_LISTENING_2, FULL_LISTENING_3];

export function getListeningTest(id: string) {
  return [...LISTENING_TESTS, PLACEMENT_LISTENING].find((t) => t.id === id);
}

export function listeningGroups(test: ListeningTest) {
  return test.parts.flatMap((p) => p.groups);
}

export function listeningQuestions(test: ListeningTest) {
  return listeningGroups(test).flatMap((g) => g.questions);
}

/** The script as plain text, for searching and for the transcript. */
export function partTranscript(part: ListeningTest["parts"][number]) {
  return part.script.map((l) => l.text).join(" ");
}
