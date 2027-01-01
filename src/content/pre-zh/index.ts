import type { PreUnit } from "../pre-ielts";
import { CHOOSE } from "../pre-units/kit";
import { FAMILY_ZH } from "./meet-my-family";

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
  "Listen where there is a recording. Choose the best answer, then check it.": "如有錄音，請先聆聽。選出最合適的答案，然後按「Check」核對。",
  [CHOOSE]: "選出最合適的答案，然後按「Check」核對。如有需要，可按「Hint」看提示。",
  "Try the task yourself first. Then compare.": "先自己試做，然後與範文比較。",
  "Choose or type an answer first.": "請先選擇或輸入答案。",
  "Not quite. Look again, or use the hint.": "還未答對。再看一次題目，或按「Hint」看提示。",
  "You got every quiz question right first time. If the rest of this unit was easy too, you can go up a level. If not, carry on here.": "你每條題目都一次答對。如果這個單元的其他部分也很容易，可以升上一個程度；否則請繼續留在這裏學習。",
  "That's fine. The level below will help you to build a strong base, and you can come back here later.": "覺得太難也沒關係。先學習較淺的程度，打好基礎，之後可以再回來。",
} satisfies ZhNotes;

/** Units that have Chinese help so far. */
export const PRE_ZH: Record<string, ZhNotes> = { "meet-my-family": FAMILY_ZH };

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
