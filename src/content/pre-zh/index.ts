import type { PreUnit } from "../pre-ielts";
import { CHOOSE } from "../pre-units/kit";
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
 * stay in English only: texts, recordings, examples, questions, options, hints, word meanings and model answers.
 * Write standard written Chinese (書面語) with Hong Kong and Macau wording, and keep English words in English.
 */
export type ZhNotes = Record<string, string>;

/** Instructions that are the same in many units. */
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
} satisfies ZhNotes;

/** Units that have Chinese help so far. */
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

/** The English in a unit that needs Chinese when the unit has Chinese help. */
export function zhNeeded(unit: PreUnit): string[] {
  const { sounds: s, grammar: g } = unit;
  const sets = [s.practice, g.practice, unit.reading, unit.listening, unit.quiz];
  const tasks = [unit.speaking.task, unit.writing.task, ...unit.writing.points];
  // Bridge units have Chinese for the instructions and the grammar title only: rules and answers stay in English, as in IELTS.
  if (unit.stage === 3) return [g.title, ...sets.map((x) => x.instructions), ...tasks];
  return [
    s.how, s.watchOut, s.extra.rule, ...(s.more ? [s.more.rule] : []),
    g.title, ...g.points.flatMap((p) => [p.rule, ...(p.timelines ?? []).map((t) => t.note)]), ...g.mistakes.map((m) => m.why),
    ...sets.flatMap((x) => [x.instructions, ...x.items.map((it) => it.why)]),
    ...tasks,
  ];
}
