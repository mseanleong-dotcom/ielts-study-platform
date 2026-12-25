import type { Option, VoiceSpec } from "../types";

/** Small helpers for writing units. */

export const abc = (...labels: string[]): Option[] => labels.map((label, i) => ({ value: "ABCDEFGH"[i], label }));
export const CHOOSE = "Choose the best answer, then check it. Use the hint if you are stuck.";
export const LISTEN = "Listen where there is a recording. Choose the best answer, then check it.";
export const GIRL: VoiceSpec = { sex: "female" };
export const BOY: VoiceSpec = { sex: "male" };
