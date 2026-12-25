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
To record some scripts again, for example after changing SAY or CLEAN_ENDINGS, give --only=id,id.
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


# Words that the pronunciation dictionary gets wrong or unclear: the text, its sounds in the dictionary, the right sounds.
SAY = [
    (r"\bKiran\b", "k\u02c8\u025c\u02d0\u0279\u0259n", "k\u02c8\u026a\u0279\u0259n"),
    (r"\bFrederic\b", "f\u0279\u025bd\u02c8\u025b\u0279\u026ak", "f\u0279\u02c8\u025bd\u0279\u026ak"),
    (r"\bHokulea\b", "h\u02c8\u0259\u028akj\u028al\u02cci\u0259", "h\u02cc\u0259\u028aku\u02d0l\u02c8e\u026a\u0259"),
    # The usual English way to say it, "Lindquist"; with a v it is heard as "Lindfist".
    (r"\bLindqvist\b", "l\u02c8\u026andkv\u026ast", "l\u02c8\u026andkw\u026ast"),
    # It rhymes with "sun"; the dictionary's version is heard as "non".
    (r"\b[Nn]one\b", "n\u02c8\u0252n", "n\u02c8\u028cn"),
    # The verb, not the noun.
    (r"\bships use\b", "\u0283\u02c8\u026aps j\u02c8u\u02d0s", "\u0283\u02c8\u026aps j\u02c8u\u02d0z"),
]

# Short sentences after which the voice model adds a small extra sound ("Good morning" is heard as "Good morning, T").
# The recording is faded out once it is this many dB below its loudest point.
CLEAN_ENDINGS = {"Good morning.": 13, "Why?": 13, "Have you ever bought food online?": 13, "Hi Kiran.": 13}

# Here a fade does not help, but the sentence is clean when the voice model gets it without its question mark.
NO_END_MARK = {"And what can I call you?"}


def clean_ending(samples, sr, drop):
    step = sr // 100
    n = len(samples) // step
    level = 20 * np.log10(np.sqrt((samples[: n * step].reshape(n, step) ** 2).mean(axis=1)) + 1e-6)
    end = int(np.where(level > level.max() - drop)[0][-1] + 1) * step
    out = samples[: end + int(0.05 * sr)].copy()
    out[end:] *= np.cos(np.linspace(0, np.pi / 2, len(out) - end)) ** 2
    return out


def corrected(kokoro, text, long_a):
    """The phonemes of a sentence with known mistakes put right, or None if it has none."""
    words = {m.group(0).lower() for m in LONG_A_WORDS.finditer(text)} if long_a else set()
    fixes = [(old, new) for pattern, old, new in SAY if re.search(pattern, text)]
    if not words and not fixes:
        return None
    phonemes = kokoro.tokenizer.phonemize(text, "en-gb")
    for old, new in fixes:
        if old not in phonemes:
            print(f"CHECK: SAY found no {old} in: {text}", flush=True)
        phonemes = phonemes.replace(old, new)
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
    only = next((set(a[7:].split(",")) for a in sys.argv if a.startswith("--only=")), None)
    segments = json.load(open(scripts_path))
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    kokoro = Kokoro(os.path.join(model_dir, "kokoro-v1.0.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
    os.makedirs(OUT, exist_ok=True)
    keep = {s["id"] for s in segments}
    manifest = {k: v for k, v in manifest.items() if k in keep}
    words, doubtful = None, []
    for seg in segments:
        old = manifest.get(seg["id"])
        if only is not None and seg["id"] not in only:
            continue
        if only is None and not regenerate_all and old and old["hash"] == seg["hash"] and old.get("voice") == voice_key(seg) and os.path.exists(os.path.join(ROOT, "public", old["src"].lstrip("/"))):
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
                if sentence in NO_END_MARK:
                    sentence = sentence.rstrip("?")
                if i:
                    chunks.append(np.zeros(int(d["sentencePause"] * sr), dtype=np.float32))
                fixed = corrected(kokoro, spoken(sentence), d.get("longA"))
                audio_part, sr = kokoro.create(fixed or spoken(sentence), is_phonemes=bool(fixed), voice=voice, speed=d.get("speed", 1.0), lang="en-gb")
                audio_part = audio_part.astype(np.float32)
                if sentence in CLEAN_ENDINGS:
                    audio_part = clean_ending(audio_part, sr, CLEAN_ENDINGS[sentence])
                chunks.append(audio_part)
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
