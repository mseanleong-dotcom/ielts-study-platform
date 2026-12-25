// Writes every listening and Speaking script, with its hash and Kokoro voices, as JSON for generate-audio.py.
// Run: npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
import { allAudioSegments, EXAMINER_DELIVERY, kokoroCast, PRE_DELIVERY, preKokoroCast, scriptHash, speakingAudioSegments, speakingKokoroCast } from "../src/content/audio";
import { EXAMINER } from "../src/content/speaking";
import { preAudioSegments } from "../src/content/pre-ielts";
import { WORD_ID } from "../src/content/sounds";

const preIelts = new Set(preAudioSegments().map((s) => s.id));
const speaking = new Set(speakingAudioSegments().map((s) => s.id));

const segments = allAudioSegments().map((s) => {
  const isSpeaking = speaking.has(s.id) && Boolean(s.speakers[EXAMINER]);
  return {
    id: s.id,
    hash: scriptHash(s),
    voices: isSpeaking ? speakingKokoroCast(s.speakers) : preIelts.has(s.id) ? preKokoroCast(s.speakers) : kokoroCast(s.speakers),
    // Single words are recorded by scripts/word_audio.py, which checks each one.
    word: s.id.startsWith(WORD_ID) ? s.script[0].text.replace(/\.$/, "") : undefined,
    // Speed and sentence pause by speaker, where they differ from the default.
    delivery: isSpeaking
      ? { [EXAMINER]: EXAMINER_DELIVERY }
      : preIelts.has(s.id) && !s.id.startsWith(WORD_ID)
        ? Object.fromEntries(Object.keys(s.speakers).map((name) => [name, PRE_DELIVERY]))
        : undefined,
    script: s.script,
  };
});
process.stdout.write(JSON.stringify(segments, null, 1));
