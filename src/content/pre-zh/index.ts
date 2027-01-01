import type { PreUnit } from "../pre-ielts";
import { CHOOSE } from "../pre-units/kit";
import { FAMILY_ZH } from "./meet-my-family";
import { MY_DAY_ZH } from "./my-day";
import { FRIENDS_AND_FEELINGS_ZH } from "./friends-and-feelings";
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
};

/** The English in a unit that needs Chinese when the unit has Chinese help. */
export function zhNeeded(unit: PreUnit): string[] {
  const { sounds: s, grammar: g } = unit;
  const sets = [s.practice, g.practice, unit.reading, unit.listening, unit.quiz];
  return [
    s.how, s.watchOut, s.extra.rule, ...(s.more ? [s.more.rule] : []),
    g.title, ...g.points.flatMap((p) => [p.rule, ...(p.timelines ?? []).map((t) => t.note)]), ...g.mistakes.map((m) => m.why),
    ...sets.flatMap((x) => [x.instructions, ...x.items.map((it) => it.why)]),
    unit.speaking.task, unit.writing.task, ...unit.writing.points,
  ];
}
