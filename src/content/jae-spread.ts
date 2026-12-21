import type { JaeExercise } from "./jae";

/** A fixed, even-looking order of target positions, so answers do not cluster on A and B. */
const ORDER = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3];

/**
 * Move each item's right answer to a spread of letters, keeping the wording of every option.
 * Only for sets whose explanations do not name option letters. With keepFirst (spotting errors),
 * A stays NO CHANGE and only wrong-answer items move, among B to D.
 */
export function spreadAnswers(ex: JaeExercise, keepFirst = false, seed = ""): JaeExercise {
  // Start each set at a different point in ORDER, so sets do not share one pattern.
  let start = 0;
  for (const c of seed + ex.id) start = (start * 31 + c.charCodeAt(0)) % ORDER.length;
  return {
    ...ex,
    items: ex.items.map((item, i) => {
      const opts = item.options;
      if (!opts || opts.length !== 4) return item;
      const from = opts.findIndex((o) => o.value === item.answers[0]);
      if (from < 0 || (keepFirst && from === 0)) return item;
      const to = keepFirst ? 1 + (ORDER[(start + i) % ORDER.length] % 3) : ORDER[(start + i) % ORDER.length];
      const labels = opts.map((o) => o.label);
      [labels[from], labels[to]] = [labels[to], labels[from]];
      return { ...item, options: labels.map((label, j) => ({ value: "ABCD"[j], label })), answers: ["ABCD"[to]] };
    }),
  };
}
