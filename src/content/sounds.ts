import type { ScriptLine, VoiceSpec } from "./types";

/**
 * The 44 sounds of British English and common ways to spell each one.
 *
 * The idea is sound first, spelling second: one sound can have several spellings, and one
 * spelling can have several sounds. The layout, word choice and wording here are our own.
 *
 * In a word, square brackets mark the letters that make the sound: "m[o]ther", "l[a]t[e]".
 */
export type Sound = { id: string; ipa: string; words: string[] };

export const CONSONANTS: Sound[] = [
  { id: "p", ipa: "p", words: ["[p]en", "ha[pp]y"] },
  { id: "b", ipa: "b", words: ["[b]ook", "ru[bb]ish"] },
  { id: "t", ipa: "t", words: ["[t]en", "bu[tt]er"] },
  { id: "d", ipa: "d", words: ["[d]esk", "a[dd]ress"] },
  { id: "k", ipa: "k", words: ["[c]at", "[k]ey", "bla[ck]", "s[ch]ool"] },
  { id: "g", ipa: "ɡ", words: ["[g]ame", "e[gg]", "[gu]itar"] },
  { id: "f", ipa: "f", words: ["[f]ish", "co[ff]ee", "[ph]one"] },
  { id: "v", ipa: "v", words: ["[v]isit", "ha[ve]"] },
  { id: "th-three", ipa: "θ", words: ["[th]ree", "ba[th]"] },
  { id: "th-this", ipa: "ð", words: ["[th]is", "bro[th]er"] },
  { id: "s", ipa: "s", words: ["[s]even", "cla[ss]", "[c]ity", "[sc]ience"] },
  { id: "z", ipa: "z", words: ["[z]oo", "mu[s]ic"] },
  { id: "sh", ipa: "ʃ", words: ["[sh]op", "[s]ugar", "sta[ti]on", "ma[ch]ine"] },
  { id: "zh", ipa: "ʒ", words: ["televi[si]on", "u[s]ually"] },
  { id: "h", ipa: "h", words: ["[h]at", "[wh]o"] },
  { id: "ch", ipa: "tʃ", words: ["[ch]eese", "ki[tch]en", "pic[t]ure"] },
  { id: "j", ipa: "dʒ", words: ["[j]acket", "oran[ge]", "bri[dge]"] },
  { id: "m", ipa: "m", words: ["[m]ap", "su[mm]er", "cli[mb]"] },
  { id: "n", ipa: "n", words: ["[n]ame", "di[nn]er", "[kn]ow"] },
  { id: "ng", ipa: "ŋ", words: ["si[ng]", "thi[n]k"] },
  { id: "l", ipa: "l", words: ["[l]eg", "ye[ll]ow"] },
  { id: "r", ipa: "r", words: ["[r]ed", "so[rr]y", "[wr]ite"] },
  { id: "w", ipa: "w", words: ["[w]ater", "[wh]ite"] },
  { id: "y", ipa: "j", words: ["[y]es", "[y]oung"] },
];

export const VOWELS: Sound[] = [
  { id: "ee", ipa: "iː", words: ["sl[ee]p", "t[ea]m", "m[e]"] },
  { id: "i", ipa: "ɪ", words: ["s[i]x", "g[y]m"] },
  { id: "e", ipa: "e", words: ["b[e]d", "br[ea]d"] },
  { id: "a", ipa: "æ", words: ["b[a]g", "h[a]nd"] },
  { id: "ar", ipa: "ɑː", words: ["c[ar]", "f[a]ther", "[au]nt"] },
  { id: "o", ipa: "ɒ", words: ["h[o]t", "w[a]nt"] },
  { id: "or", ipa: "ɔː", words: ["f[or]k", "w[al]k", "d[augh]ter", "dr[aw]"] },
  { id: "oo-foot", ipa: "ʊ", words: ["f[oo]t", "p[u]t", "c[oul]d"] },
  { id: "oo-food", ipa: "uː", words: ["f[oo]d", "bl[ue]", "gr[ou]p", "fr[ui]t"] },
  { id: "u", ipa: "ʌ", words: ["[u]ncle", "m[o]ther", "c[ou]sin"] },
  { id: "er", ipa: "ɜː", words: ["g[ir]l", "n[ur]se", "w[or]k", "[ear]ly"] },
  { id: "schwa", ipa: "ə", words: ["teach[er]", "doct[or]", "[a]bout"] },
  { id: "ay", ipa: "eɪ", words: ["l[a]t[e]", "tr[ai]n", "d[ay]", "gr[ea]t"] },
  { id: "igh", ipa: "aɪ", words: ["t[i]m[e]", "n[igh]t", "m[y]", "b[uy]"] },
  { id: "oy", ipa: "ɔɪ", words: ["b[oy]", "n[oi]sy"] },
  { id: "ow", ipa: "aʊ", words: ["m[ou]th", "t[ow]n"] },
  { id: "oh", ipa: "əʊ", words: ["h[o]m[e]", "b[oa]t", "sn[ow]"] },
  { id: "ear", ipa: "ɪə", words: ["n[ear]", "h[ere]"] },
  { id: "air", ipa: "eə", words: ["ch[air]", "wh[ere]", "b[ear]"] },
  { id: "ure", ipa: "ʊə", words: ["t[our]"] },
];

export const SOUNDS = [...CONSONANTS, ...VOWELS];

/** The word without its marks. */
export const plainWord = (marked: string) => marked.replace(/[[\]]/g, "");

/** The word cut into pieces, with the marked letters flagged. */
export function wordParts(marked: string): { text: string; on: boolean }[] {
  return marked
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((p) => (p.startsWith("[") ? { text: p.slice(1, -1), on: true } : { text: p, on: false }));
}

export type WordSegment = { id: string; speakers: Record<string, VoiceSpec>; script: ScriptLine[] };

/** A recording of a list of words, one per line, so that each can be played on its own. */
export const wordListSegment = (id: string, words: string[]): WordSegment => ({
  id,
  speakers: { Speaker: { sex: "female" } },
  script: words.map((w) => ({ speaker: "Speaker", text: `${plainWord(w)}.`, pauseAfter: 1.5 })),
});

export const soundSegment = (s: Sound) => wordListSegment(`sound-${s.id}`, s.words);
