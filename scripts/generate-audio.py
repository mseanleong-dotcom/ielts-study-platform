"""Generate listening MP3s with the open-source Kokoro voice model (Apache 2.0).

Setup (once):
  python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx soundfile
  download kokoro-v1.0.onnx and voices-v1.0.bin from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Run:
  npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
  /tmp/tts/bin/python scripts/generate-audio.py /tmp/audio-scripts.json /path/to/model-dir [--all]

Single words (ids starting "word-") are recorded and checked by word_audio.py, which needs extra setup.

Only scripts whose text changed since the last run are generated, unless --all is given.
Needs ffmpeg on the PATH.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "audio")
MANIFEST = os.path.join(ROOT, "src", "content", "audio-manifest.json")

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
PLURAL_TENS = {"twenty": "twenties", "thirty": "thirties", "forty": "forties", "fifty": "fifties", "sixty": "sixties", "seventy": "seventies", "eighty": "eighties", "ninety": "nineties"}


def two(n):
    if n < 20:
        return ONES[n]
    t, o = divmod(n, 10)
    return TENS[t] + ("" if o == 0 else " " + ONES[o])


def year(m):
    """1806 -> eighteen oh six; 1820s -> eighteen twenties (the model reads years as plain numbers)."""
    hi, lo, plural = int(m.group(1)), int(m.group(2)), m.group(3)
    if plural and lo % 10 == 0 and lo >= 20:
        return f"{two(hi)} {PLURAL_TENS[TENS[lo // 10]]}"
    if lo == 0:
        return f"{two(hi)} hundred" + ("s" if plural else "")
    if lo < 10:
        return f"{two(hi)} oh {ONES[lo]}"
    return f"{two(hi)} {two(lo)}"


def spoken(text):
    # The voice model says "aunt" the American way ("ant"); this spelling gives the British sound.
    text = re.sub(r"\b[Aa]unt(s?)\b", r"arnt\1", text)
    return re.sub(r"\b(1[1-9])(\d\d)(s?)\b", year, text)


# The pronunciation dictionary says these words with the short a of "cat"; standard British English has a long one.
LONG_A_WORDS = re.compile(r"\b(after\w*|class\w*|glass\w*|grass|danc\w*|last|past|fast|ask\w*|answer\w*|bath\w*|path|plants?|castles?|passports?)\b", re.I)


def british(kokoro, text):
    """The phonemes of a sentence with long a's put right, or None if it has none of these words."""
    words = {m.group(0).lower() for m in LONG_A_WORDS.finditer(text)}
    if not words:
        return None
    phonemes = kokoro.tokenizer.phonemize(text, "en-gb")
    for w in words:
        p = kokoro.tokenizer.phonemize(w, "en-gb")
        phonemes = phonemes.replace(p, re.sub(r"(?<=[\u02c8\u02cc])a(?!\u026a|\u028a)", "\u0251\u02d0", p))
    return phonemes


SENTENCE = re.compile(r"(?<=[.?!])\s+(?=[A-Z])")


def voice_for(kokoro, spec):
    """A Kokoro voice name, or a weighted blend such as "bf_emma*0.6+bf_isabella*0.4"."""
    if "+" not in spec and "*" not in spec:
        return spec
    style = None
    for part in spec.split("+"):
        name, _, weight = part.partition("*")
        v = kokoro.get_voice_style(name.strip()) * float(weight or 1)
        style = v if style is None else style + v
    return style


def voice_key(seg):
    """What the recording depends on besides the text: stored so a voice change re-records it."""
    return json.dumps([seg["voices"], seg.get("delivery")], sort_keys=True) if seg.get("delivery") else None


def save(manifest):
    with open(MANIFEST, "w") as f:
        json.dump(dict(sorted(manifest.items())), f, indent=1)
        f.write("\n")


def main():
    scripts_path, model_dir = sys.argv[1], sys.argv[2]
    regenerate_all = "--all" in sys.argv
    segments = json.load(open(scripts_path))
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    kokoro = Kokoro(os.path.join(model_dir, "kokoro-v1.0.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
    os.makedirs(OUT, exist_ok=True)
    keep = {s["id"] for s in segments}
    manifest = {k: v for k, v in manifest.items() if k in keep}
    words, doubtful = None, []
    for seg in segments:
        old = manifest.get(seg["id"])
        if not regenerate_all and old and old["hash"] == seg["hash"] and old.get("voice") == voice_key(seg) and os.path.exists(os.path.join(ROOT, "public", old["src"].lstrip("/"))):
            continue
        parts, lines, t, sr = [], [], 0.0, 24000
        prev = None
        for line in seg["script"]:
            if seg.get("word"):
                if words is None:
                    from word_audio import WordRecorder
                    words = WordRecorder(model_dir)
                samples, ok = words.record(seg["word"])
                if not ok:
                    doubtful.append(seg["word"])
                parts.append(samples)
                t += len(samples) / sr
                lines.append([0.0, round(t, 2)])
                prev = {"pauseAfter": 0.1}
                continue
            if prev is not None:
                gap = prev.get("pauseAfter") or (0.25 if prev["speaker"] == line["speaker"] else 0.45)
                parts.append(np.zeros(int(gap * sr), dtype=np.float32))
                t += gap
            d = (seg.get("delivery") or {}).get(line["speaker"]) or {}
            voice = voice_for(kokoro, seg["voices"][line["speaker"]])
            # With a sentence pause set, each sentence is spoken on its own and joined with that much silence.
            sentences = SENTENCE.split(line["text"].strip()) if d.get("sentencePause") else [line["text"]]
            chunks = []
            for i, sentence in enumerate(sentences):
                if i:
                    chunks.append(np.zeros(int(d["sentencePause"] * sr), dtype=np.float32))
                fixed = british(kokoro, spoken(sentence)) if d.get("longA") else None
                audio_part, sr = kokoro.create(fixed or spoken(sentence), is_phonemes=bool(fixed), voice=voice, speed=d.get("speed", 1.0), lang="en-gb")
                chunks.append(audio_part.astype(np.float32))
            samples = np.concatenate(chunks)
            parts.append(samples)
            dur = len(samples) / sr
            lines.append([round(t, 2), round(t + dur, 2)])
            t += dur
            prev = line
        tail = prev.get("pauseAfter") or 0.5
        parts.append(np.zeros(int(tail * sr), dtype=np.float32))
        t += tail
        audio = np.concatenate(parts)
        with tempfile.NamedTemporaryFile(suffix=".wav") as wav:
            sf.write(wav.name, audio, sr)
            mp3 = os.path.join(OUT, seg["id"] + ".mp3")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav.name, "-ac", "1", "-c:a", "libmp3lame", "-q:a", "2" if seg.get("word") else "6", mp3], check=True)
        manifest[seg["id"]] = {"src": f"/audio/{seg['id']}.mp3", "hash": seg["hash"], "duration": round(t, 2), "lines": lines}
        if voice_key(seg):
            manifest[seg["id"]]["voice"] = voice_key(seg)
        save(manifest)
        print(f"{seg['id']}: {t:.0f} s, {os.path.getsize(mp3) // 1024} KB", flush=True)
    if doubtful:
        print("Listen to these words before publishing:", ", ".join(doubtful))
    save(manifest)


if __name__ == "__main__":
    main()
