// Writes every listening script, with its hash and Kokoro voices, as JSON for generate-audio.py.
// Run: npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
import { allAudioSegments, kokoroCast, scriptHash } from "../src/content/audio";

const segments = allAudioSegments().map((s) => ({
  id: s.id,
  hash: scriptHash(s),
  voices: kokoroCast(s.speakers),
  script: s.script,
}));
process.stdout.write(JSON.stringify(segments, null, 1));
