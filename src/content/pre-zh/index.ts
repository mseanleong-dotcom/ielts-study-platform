import type { PreUnit } from "../pre-ielts";
import { CHOOSE } from "../pre-units/kit";
import { PAGE_ZH } from "./pages";
import { FAMILY_ZH } from "./meet-my-family";
import { MY_DAY_ZH } from "./my-day";
import { FRIENDS_AND_FEELINGS_ZH } from "./friends-and-feelings";
import { THEN_AND_NOW_ZH } from "./then-and-now";
import { WAYS_TO_LEARN_ZH } from "./ways-to-learn";
import { ONE_FAMILY_THREE_LANGUAGES_ZH } from "./one-family-three-languages";
import { A_STRANGE_EVENING_ZH } from "./a-strange-evening";
import { HEALTHY_CHOICES_ZH } from "./healthy-choices";
import { FROM_MARKET_TO_TABLE_ZH } from "./from-market-to-table";
import { WHAT_I_WEAR_AND_WHY_ZH } from "./what-i-wear-and-why";
import { THE_BIG_MATCH_ZH } from "./the-big-match";
import { HOW_ITS_MADE_ZH } from "./how-its-made";
import { GETTING_THINGS_FIXED_ZH } from "./getting-things-fixed";
import { SMART_SHOPPING_ZH } from "./smart-shopping";
import { READY_TO_TRAVEL_ZH } from "./ready-to-travel";
import { CITY_ON_THE_MOVE_ZH } from "./city-on-the-move";
import { WILD_PLACES_ZH } from "./wild-places";
import { WHEN_THE_STORM_CAME_ZH } from "./when-the-storm-came";
import { SMALL_STEPS_BIG_CHANGE_ZH } from "./small-steps-big-change";
import { IN_THE_NEWS_ZH } from "./in-the-news";
import { WORKING_IT_OUT_TOGETHER_ZH } from "./working-it-out-together";
import { MY_FUTURE_JOB_ZH } from "./my-future-job";
import { FROM_SENTENCES_TO_A_PARAGRAPH_ZH } from "./from-sentences-to-a-paragraph";
import { WHAT_DO_YOU_THINK_ZH } from "./what-do-you-think";
import { READING_A_SIMPLE_CHART_ZH } from "./reading-a-simple-chart";
import { TWO_CHARTS_ONE_STORY_ZH } from "./two-charts-one-story";
import { LONGER_PASSAGES_ZH } from "./longer-passages";
import { TRUE_FALSE_OR_NOT_SAID_ZH } from "./true-false-or-not-said";
import { LISTENING_TO_A_TALK_ZH } from "./listening-to-a-talk";
import { SPEAK_FOR_A_MINUTE_ZH } from "./speak-for-a-minute";
import { RULES_AT_SCHOOL_ZH } from "./rules-at-school";
import { MY_ROOM_ZH } from "./my-room";
import { WHAT_SHALL_WE_EAT_ZH } from "./what-shall-we-eat";
import { FREE_TIME_FUN_ZH } from "./free-time-fun";
import { FINDING_YOUR_WAY_ZH } from "./finding-your-way";
import { THE_RIGHT_OUTFIT_ZH } from "./the-right-outfit";
import { CAN_I_HELP_YOU_ZH } from "./can-i-help-you";
import { STAY_ACTIVE_ZH } from "./stay-active";
import { I_DONT_FEEL_WELL_ZH } from "./i-dont-feel-well";
import { RAIN_OR_SHINE_ZH } from "./rain-or-shine";
import { A_TRIP_TO_REMEMBER_ZH } from "./a-trip-to-remember";
import { GETTING_THERE_ZH } from "./getting-there";
import { SCREENS_AND_SONGS_ZH } from "./screens-and-songs";
import { STAYING_IN_TOUCH_ZH } from "./staying-in-touch";
import { HOW_DO_YOU_FEEL_ZH } from "./how-do-you-feel";
import { YOU_ARE_INVITED_ZH } from "./you-are-invited";
import { PEOPLE_AT_WORK_ZH } from "./people-at-work";
import { OUR_GREEN_WEEKEND_ZH } from "./our-green-weekend";

/**
 * Chinese help for Pre-IELTS, by the exact English it explains.
 *
 * Chinese says what to do and explains rules. English stays the language students learn and are tested in, so these
 * stay in English only: texts, recordings, examples, questions, options, hints, word meanings, useful phrases and model answers.
 * Titles, instructions and explanations all have Chinese.
 * Write standard written Chinese (書面語) with Hong Kong and Macau wording, and keep English words in English.
 */
export type ZhNotes = Record<string, string>;

/** Instructions and notes that are the same in many units. */
export const SHARED_ZH = {
  "There are 8 steps. You do not have to finish them in one day: two or three short visits work well.": "這個單元有 8 個步驟，不必在一天內完成，分兩三次短時間學習，效果也很好。",
  "Think about these questions, or ask a friend. Use any words you know.": "想一想這些問題，或者問問朋友。用你已經懂得的英文回答就可以了。",
  "Listen to each word and say it. Then read the example.": "聆聽每個生字，跟着讀出來，然後閱讀例句。",
  "Tap each word. Listen, say it, and look at the yellow letters: they all make the same sound.": "按一下每個生字，聆聽並跟着讀，同時留意黃色的字母：它們的讀音都相同。",
  "Tap each one. Listen and say it, and look at the yellow letters.": "逐個按一下，聆聽並跟着讀，同時留意黃色的字母。",
  "Listen where there is a recording. Choose the best answer, then check it.": "如有錄音，請先聆聽。選出最合適的答案，然後按「Check」核對。",
  [CHOOSE]: "選出最合適的答案，然後按「Check」核對。如有需要，可按「Hint」看提示。",
  "Play each recording, then choose the right picture. You can listen as many times as you like.": "播放每段錄音，然後選出正確的圖片。你可以重複聆聽，次數不限。",
  "Play each short recording, then choose the best answer. Listen for the main idea. You do not need every word.": "播放每段短錄音，然後選出最合適的答案。聽懂主要意思就可以，不必聽懂每個字。",
  "Read the email. Write ONE word in each gap.": "閱讀電郵，在每個空格填寫一個英文字。",
  "Read each notice or message. Choose the sentence with the right meaning.": "閱讀每則告示或訊息，選出意思正確的句子。",
  "Read the article. For each question, choose the right answer.": "閱讀文章，為每條問題選出正確答案。",
  "Read each question and answer it out loud. Try to say two or three sentences each time.": "閱讀每條問題，然後大聲回答。每次試着說兩至三句。",
  "Look at the three pictures. They show one story. Write the story. Write 35 words or more.": "看看三張圖片，它們組成一個故事。把故事寫出來，最少 35 個字。",
  "say why you like it": "說明你喜歡它的原因",
  "After did, use the normal form of the verb.": "did 之後要用動詞原形。",
  "Try the task yourself first. Then compare.": "先自己試做，然後與範文比較。",
  "Choose or type an answer first.": "請先選擇或輸入答案。",
  "Not quite. Look again, or use the hint.": "還未答對。再看一次題目，或按「Hint」看提示。",
  "You got every quiz question right first time. If the rest of this unit was easy too, you can go up a level. If not, carry on here.": "你每條題目都一次答對。如果這個單元的其他部分也很容易，可以升上一個程度；否則請繼續留在這裏學習。",
  "That's fine. The level below will help you to build a strong base, and you can come back here later.": "覺得太難也沒關係。先學習較淺的程度，打好基礎，之後可以再回來。",
  "Use for with a length of time.": "後面是一段時間，所以用 for。",
  "Play each short conversation, then choose the best answer. Listen for the main idea, not for single words.": "播放每段短對話，然後選出最合適的答案。留意主要意思，不要只聽個別的字。",
  "Play each short recording and choose the right picture. You will hear about more than one picture, so listen to the end.": "播放每段短錄音，然後選出正確的圖片。錄音會提到多於一張圖片，所以要聽到最後。",
  "Read the article. For each question, choose the right answer: A, B, C or D.": "閱讀文章，為每條問題在 A、B、C 或 D 中選出正確答案。",
  "Five sentences are missing from this article. Choose the best sentence, A to H, for each gap. Look at the sentences before and after the gap. You do not need three of the sentences.": "這篇文章缺少了五個句子。為每個空格在 A 至 H 中選出最合適的句子。留意空格前後的句子。有三個句子是用不着的。",
  "start with the sentence": "以那個句子開頭",
  "give your story a clear ending": "為故事寫一個清楚的結局",
  "Read the article and choose the best word for each gap. Read the whole sentence before you choose.": "閱讀文章，為每個空格選出最合適的字。先讀完整個句子，然後才選擇。",
  "finish with a clear opinion": "最後清楚說出你的看法",
  "We say more than + a number.": "「多於」某個數目，用 more than + 數字。",
  "finish politely": "有禮貌地結尾",
  "Use who or that for a person.": "說人用 who 或 that。",
  "give your article a title": "為文章寫一個標題",
  "Learn the grammar step by step, in the order of the units. Do the unit's words first if the topic is new.": "按單元的次序，逐步學習文法。如果題目對你來說是新的，先學習該單元的生字。",
  "Revise one grammar topic at a time. Open a point to see the rules, examples and common mistakes, then practise it in its unit.": "每次溫習一個文法題目。按開一項，看看規則、例子和常見錯誤，然後到所屬單元練習。",
  "Questions": "問句",
  "Answer questions about yourself": "回答關於自己的問題",
  "He gives a reason with because.": "他用 because 說明原因。",
  "I answered in sentences, not single words.": "我用完整的句子回答，不是只說一個字。",
  "I wrote about all three points.": "我寫齊了全部三點。",
  "I wrote 25 words or more.": "我寫了最少 25 個字。",
  "My question ends with a question mark.": "我的問句以問號結尾。",
  "I started with Hi and finished with my name.": "我以 Hi 開頭，以自己的名字結尾。",
  "He starts with Hi and ends with his name.": "他以 Hi 開頭，以自己的名字結尾。",
  "I gave a reason with because.": "我用 because 說明原因。",
  "I checked my capital letters and full stops.": "我檢查了大寫字母和句號。",
  "House and home": "房屋與家居",
  "Which floor?": "哪一層樓？",
  "Negatives and questions": "否定句和問句",
  "I said where things are.": "我說明了東西在哪裏。",
  "Food and drink": "飲食",
  "fill the gaps in an email with one word": "在電郵的每個空格填寫一個字",
  "Clothes": "衣服",
  "Should and shouldn't": "should 和 shouldn't",
  "use 14 words about sport": "運用 14 個關於運動的生字",
  "I gave a reason.": "我說明了原因。",
  "use 14 words about health": "運用 14 個關於健康的生字",
  "Weather": "天氣",
  "Time words": "表示時間的字",
  "Write a story from three pictures": "看三張圖片寫故事",
  "I wrote about all three pictures.": "三張圖片的內容我都寫了。",
  "I wrote 35 words or more.": "我寫了最少 35 個字。",
  "I used the past simple.": "我用了簡單過去式。",
  "Travel and holidays": "旅行與假期",
  "Entertainment and media": "娛樂與媒體",
  "I said two or three sentences each time.": "我每次都說了兩三句。",
  "I wrote 30 words or more.": "我寫了最少 30 個字。",
  "Work and jobs": "工作與職業",
  "What do you do?": "What do you do? 是甚麼意思？",
  "Where for places": "說地方用 where",
  "The natural world": "大自然",
  "I said how the people felt.": "我說出了人物的感受。",
  "The strong part of long words": "長的字要重讀哪裏",
  "Six short conversations": "六段短對話",
  "understand the main idea of short conversations": "聽懂短對話的主要意思",
  "I started and finished like a friend.": "我的開頭和結尾都像寫給朋友。",
  "Choose the right picture": "選出正確的圖片",
  "Describe a photo for one minute": "用一分鐘描述照片",
  "I spoke for about one minute.": "我說了大約一分鐘。",
  "I gave my article a title.": "我為文章寫了標題。",
  "I answered all three questions.": "我回答了全部三條問題。",
  "I wrote about 80 words.": "我寫了大約 80 個字。",
  "I used three or more words from this unit.": "我用了這個單元的三個或以上的生字。",
  "I answered every question in the email.": "我回答了電郵裏的每條問題。",
  "I wrote about 100 words.": "我寫了大約 100 個字。",
  "put missing sentences back into an article": "把缺少的句子放回文章裏",
  "I asked my partner questions.": "我向同伴提問。",
  "Write a story": "寫一個故事",
  "I said how I felt.": "我說出了自己的感受。",
  "I started with the right sentence.": "我以指定的句子開頭。",
  "I used two or more words from this unit.": "我用了這個單元的兩個或以上的生字。",
  "My story has a clear ending.": "我的故事有清楚的結局。",
  "Choose the missing words": "選出缺少的字",
  "Choose the best idea": "選出最好的主意",
  "Reply to a friend's email": "回覆朋友的電郵",
  "Each paragraph answers one question from the notice.": "每段回答告示裏的一條問題。",
  "I gave reasons for my advice.": "我為建議說明了原因。",
  "find the main idea in six short conversations": "找出六段短對話的主要意思",
  "discuss ideas and choose one, and write a 100-word email": "討論主意並選出一個，再寫一封 100 字的電郵",
  "I talked about all five ideas.": "我談論了全部五個主意。",
  "I chose one idea at the end.": "我最後選了一個主意。",
  "My article has a title.": "我的文章有標題。",
  "fill the gaps in an article": "填寫文章的空格",
  "The first sentence answers the question.": "第一句回答了問題。",
  "I gave a reason and an example.": "我寫了原因和例子。",
  "I wrote about 120 words.": "我寫了大約 120 個字。",
  "I wrote one Overall sentence without numbers.": "我寫了一句沒有數字的 Overall 句子。",
  "I wrote about 90 words.": "我寫了大約 90 個字。",
  "I wrote about 110 words.": "我寫了大約 110 個字。",
  "Read the meaning and choose the word. Try not to look at the list above. Use the hint if you are stuck.": "閱讀意思，然後選出正確的字。盡量不要看上面的生字表。如有需要，可按「Hint」看提示。",
  "Listen, type the word, then check it. After two tries you will see the answer and a way to remember it.": "聆聽後輸入英文字，然後按「Check」核對。試兩次之後，就會看到答案和記住它的方法。",
  "Not quite. Listen again, or use the hint.": "還未答對。再聽一次，或按「Hint」看提示。",
} satisfies ZhNotes;

/** The Chinese of each unit. */
export const PRE_ZH: Record<string, ZhNotes> = {
  "meet-my-family": FAMILY_ZH,
  "my-day": MY_DAY_ZH,
  "rules-at-school": RULES_AT_SCHOOL_ZH,
  "my-room": MY_ROOM_ZH,
  "what-shall-we-eat": WHAT_SHALL_WE_EAT_ZH,
  "free-time-fun": FREE_TIME_FUN_ZH,
  "finding-your-way": FINDING_YOUR_WAY_ZH,
  "the-right-outfit": THE_RIGHT_OUTFIT_ZH,
  "can-i-help-you": CAN_I_HELP_YOU_ZH,
  "stay-active": STAY_ACTIVE_ZH,
  "i-dont-feel-well": I_DONT_FEEL_WELL_ZH,
  "rain-or-shine": RAIN_OR_SHINE_ZH,
  "a-trip-to-remember": A_TRIP_TO_REMEMBER_ZH,
  "getting-there": GETTING_THERE_ZH,
  "screens-and-songs": SCREENS_AND_SONGS_ZH,
  "staying-in-touch": STAYING_IN_TOUCH_ZH,
  "how-do-you-feel": HOW_DO_YOU_FEEL_ZH,
  "you-are-invited": YOU_ARE_INVITED_ZH,
  "people-at-work": PEOPLE_AT_WORK_ZH,
  "our-green-weekend": OUR_GREEN_WEEKEND_ZH,
  "friends-and-feelings": FRIENDS_AND_FEELINGS_ZH,
  "then-and-now": THEN_AND_NOW_ZH,
  "ways-to-learn": WAYS_TO_LEARN_ZH,
  "one-family-three-languages": ONE_FAMILY_THREE_LANGUAGES_ZH,
  "a-strange-evening": A_STRANGE_EVENING_ZH,
  "healthy-choices": HEALTHY_CHOICES_ZH,
  "from-market-to-table": FROM_MARKET_TO_TABLE_ZH,
  "what-i-wear-and-why": WHAT_I_WEAR_AND_WHY_ZH,
  "the-big-match": THE_BIG_MATCH_ZH,
  "how-its-made": HOW_ITS_MADE_ZH,
  "getting-things-fixed": GETTING_THINGS_FIXED_ZH,
  "smart-shopping": SMART_SHOPPING_ZH,
  "ready-to-travel": READY_TO_TRAVEL_ZH,
  "city-on-the-move": CITY_ON_THE_MOVE_ZH,
  "wild-places": WILD_PLACES_ZH,
  "when-the-storm-came": WHEN_THE_STORM_CAME_ZH,
  "small-steps-big-change": SMALL_STEPS_BIG_CHANGE_ZH,
  "in-the-news": IN_THE_NEWS_ZH,
  "working-it-out-together": WORKING_IT_OUT_TOGETHER_ZH,
  "my-future-job": MY_FUTURE_JOB_ZH,
  "from-sentences-to-a-paragraph": FROM_SENTENCES_TO_A_PARAGRAPH_ZH,
  "what-do-you-think": WHAT_DO_YOU_THINK_ZH,
  "reading-a-simple-chart": READING_A_SIMPLE_CHART_ZH,
  "two-charts-one-story": TWO_CHARTS_ONE_STORY_ZH,
  "longer-passages": LONGER_PASSAGES_ZH,
  "true-false-or-not-said": TRUE_FALSE_OR_NOT_SAID_ZH,
  "listening-to-a-talk": LISTENING_TO_A_TALK_ZH,
  "speak-for-a-minute": SPEAK_FOR_A_MINUTE_ZH,
};

/** The notes for one page: those of a unit, and those that any page can use. */
export const zhNotes = (slug?: string): ZhNotes => ({ ...SHARED_ZH, ...PAGE_ZH, ...(slug ? PRE_ZH[slug] : {}) });

/** Titles of a unit. Their Chinese always shows, at every level. */
export function zhHeadings(unit: PreUnit): string[] {
  const { sounds: s, grammar: g, focus: f } = unit;
  return [
    unit.name, unit.topic, unit.summary, unit.realLife.title,
    ...(s.title ? [s.title] : []), s.extra.title, ...(s.more ? [s.more.title] : []),
    g.title, ...g.points.map((p) => p.name),
    unit.reading.title, unit.listening.title, unit.speaking.title, unit.writing.title,
    ...(f ? [f.title, ...f.steps.map((x) => x.name)] : []),
  ];
}

/** The English in a unit that needs Chinese. */
export function zhNeeded(unit: PreUnit): string[] {
  const { sounds: s, grammar: g, speaking, writing, focus: f } = unit;
  const sets = [s.practice, g.practice, unit.reading, unit.listening, unit.quiz];
  return [
    ...zhHeadings(unit),
    ...unit.goals, unit.realLife.text, ...(f ? [f.text, ...f.steps.map((x) => x.text)] : []),
    s.how, s.watchOut, s.extra.rule, ...(s.more ? [s.more.rule] : []),
    ...g.points.flatMap((p) => [p.rule, ...(p.timelines ?? []).map((t) => t.note)]), ...g.mistakes.map((m) => m.why),
    ...sets.flatMap((x) => [x.instructions, ...x.items.map((it) => it.why)]),
    speaking.task, writing.task, ...writing.points,
    ...speaking.modelNotes, ...writing.modelNotes, ...speaking.checklist, ...writing.checklist,
  ];
}
