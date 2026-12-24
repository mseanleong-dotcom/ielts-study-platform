// Writes every listening and Speaking script, with its hash and Kokoro voices, as JSON for generate-audio.py.
// Run: npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
import { allAudioSegments, EXAMINER_DELIVERY, kokoroCast, PRE_DELIVERY, scriptHash, speakingAudioSegments, speakingKokoroCast } from "../src/content/audio";
import { EXAMINER } from "../src/content/speaking";
import { preAudioSegments } from "../src/content/pre-ielts";

const preIelts = new Set(preAudioSegments().map((s) => s.id));
const speaking = new Set(speakingAudioSegments().map((s) => s.id));

const segments = allAudioSegments().map((s) => {
  const isSpeaking = speaking.has(s.id) && Boolean(s.speakers[EXAMINER]);
  return {
    id: s.id,
    hash: scriptHash(s),
    voices: isSpeaking ? speakingKokoroCast(s.speakers) : kokoroCast(s.speakers),
    // Speed and sentence pause by speaker, where they differ from the default.
    delivery: isSpeaking
      ? { [EXAMINER]: EXAMINER_DELIVERY }
      : preIelts.has(s.id)
        ? Object.fromEntries(Object.keys(s.speakers).map((name) => [name, PRE_DELIVERY]))
        : undefined,
    script: s.script,
  };
});
process.stdout.write(JSON.stringify(segments, null, 1));
