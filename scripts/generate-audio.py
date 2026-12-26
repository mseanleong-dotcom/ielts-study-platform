"""Generate listening MP3s with the open-source Kokoro voice model (Apache 2.0).

Setup (once):
  python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx soundfile
  download kokoro-v1.0.onnx and voices-v1.0.bin from
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
Run:
  npx tsx scripts/export-audio-scripts.ts > /tmp/audio-scripts.json
  /tmp/tts/bin/python scripts/generate-audio.py /tmp/audio-scripts.json /path/to/model-dir [--all]

The Pre-IELTS girls and women are recorded first, by lively_voice.py.

Single words (ids starting "word-") are recorded and checked by word_audio.py, which needs extra setup.

Only scripts whose text changed since the last run are generated, unless --all is given.
To record some scripts again, for example after changing SAY, give --only=id,id.
Needs ffmpeg on the PATH.
"""
import json, os, re, subprocess, sys, tempfile
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

from breath import shorten_last_breath
from lively_voice import file_name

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
LONG_A_WORDS = re.compile(r"\b(after\w*|class\w*|glass\w*|grass|danc\w*|last|past|fast|ask\w*|answer\w*|bath\w*|path|plant\w*|staff|password\w*|castles?|passports?|basketball|laugh\w*|examples?|graphs?|paragraphs?|advantages?|disadvantages?)\b", re.I)


# Words that the pronunciation dictionary gets wrong or unclear: the text, its sounds in the dictionary, the right sounds.
SAY = [
    (r"\bKiran\b", "k\u02c8\u025c\u02d0\u0279\u0259n", "k\u02c8\u026a\u0279\u0259n"),
    (r"\bFrederic\b", "f\u0279\u025bd\u02c8\u025b\u0279\u026ak", "f\u0279\u02c8\u025bd\u0279\u026ak"),
    (r"\bHokulea\b", "h\u02c8\u0259\u028akj\u028al\u02cci\u0259", "h\u02cc\u0259\u028aku\u02d0l\u02c8e\u026a\u0259"),
    # The usual English way to say it, "Lindquist"; with a v it is heard as "Lindfist".
    (r"\bLindqvist\b", "l\u02c8\u026andkv\u026ast", "l\u02c8\u026andkw\u026ast"),
    # It rhymes with "sun"; the dictionary's version is heard as "non".
    (r"\b[Nn]one\b", "n\u02c8\u0252n", "n\u02c8\u028cn"),
    (r"\bwelcome\b", "w\u02c8\u025blk\u028cm", "w\u02c8\u025blk\u0259m"),
    (r"\b[Ee]xcit(ing|ed)\b", "\u025bks\u02c8a\u026at", "\u026aks\u02c8a\u026at"),
    (r"\benvironment\b", "\u025bnv\u02c8a\u026a", "\u026anv\u02c8a\u026a"),
    (r"\bLisbon\b", "l\u02c8\u026asb\u0259n", "l\u02c8\u026azb\u0259n"),
    (r"\bexpensive\b", "\u025bksp\u02c8\u025bns", "\u026aksp\u02c8\u025bns"),
    # The habit in the past has the sound /s/; the dictionary gives the /z/ of "I used a pen".
    (r"(?<!was )(?<!were )(?<!is )(?<!are )\b[Uu]sed to\b", "j\u02c8u\u02d0zd", "j\u02c8u\u02d0st"),
    (r"\buse to\b", "j\u02c8u\u02d0z", "j\u02c8u\u02d0s"),
    (r"\b[Tt]rousers\b", "t\u0279\u02c8a\u028as\u0259z", "t\u0279\u02c8a\u028az\u0259z"),
    (r"\bExcuse me\b", "\u025bkskj\u02c8u\u02d0s", "\u026akskj\u02c8u\u02d0z"),
    # The verb, not the noun.
    (r"\bships use\b", "\u0283\u02c8\u026aps j\u02c8u\u02d0s", "\u0283\u02c8\u026aps j\u02c8u\u02d0z"),
]

# The voice model often breathes out loudly, or clicks, after a sentence recorded on its own: "Good morning" is heard as
# "Good morning, T". Such a sentence is recorded again with one of these after it, and cut out at the pause between them.
FOLLOW_ONS = ["We can move on to the next one now.", "Let me tell you a little more about it.", "Now we can go on to another one.", "Please tell me the reason."]
# A sentence whose last sound is one of these ends in real noise, so a noisy ending is right.
ENDS_IN_NOISE = re.compile("[ptkbd\u0261f v\u03b8\u00f0sz\u0283\u0292\u02a7\u02a4h]$".replace(" ", ""))


def levels(samples, sr):
    """Loudness in dB of each 10 ms."""
    step = sr // 100
    n = len(samples) // step
    return 20 * np.log10(np.sqrt((samples[: n * step].reshape(n, step) ** 2).mean(axis=1)) + 1e-6)


def breath(samples, sr):
    """Milliseconds of breath noise at the end, after the voice has stopped."""
    step = sr // 100
    loud = np.where(levels(samples, sr)[:-1] > -45)[0]
    if len(loud) == 0:
        return 0
    i = loud[-1]
    while i > 0:
        power = np.abs(np.fft.rfft(samples[i * step : (i + 2) * step] * np.hanning(2 * step))) ** 2
        if power[50:].sum() <= 0.25 * power[2:20].sum():
            break
        i -= 1
    return int(loud[-1] - i) * 10


def without_click(samples, sr):
    """Drop a click that comes after the end of the speech."""
    loud = levels(samples, sr) > -62
    i = len(loud) - 1
    while i > 0 and not loud[i]:
        i -= 1
    j = i
    while j > 0 and loud[j]:
        j -= 1
    if i - j <= 4 and j > 10 and not loud[j - 6 : j + 1].any():
        return samples[: (j - 5) * (sr // 100)]
    return samples


def speech_span(level):
    loud = np.where(level > -40)[0]
    return loud[0], loud[-1]


def speak(kokoro, phonemes, voice, speed):
    """One sentence, or a line of them, with a clean ending."""
    def say(p):
        a, sr = kokoro.create(p, is_phonemes=True, voice=voice, speed=speed, lang="en-gb")
        return a.astype(np.float32), sr

    plain, sr = say(phonemes)
    plain = without_click(plain, sr)
    if ENDS_IN_NOISE.search(re.sub(r"[^\w]", "", phonemes)) or breath(plain, sr) < 50 or len(phonemes) > 400:
        return plain, sr
    step = sr // 100
    spoken_for = speech_span(levels(plain, sr))[1] - breath(plain, sr) // 10
    best, best_breath = plain, breath(plain, sr)
    for follow_on in FOLLOW_ONS:
        follow_on = kokoro.tokenizer.phonemize(follow_on, "en-gb")
        a, _ = say(phonemes + " " + follow_on)
        level = levels(a, sr)
        start, end = speech_span(levels(say(follow_on)[0], sr))
        last = speech_span(level)[1]
        # Only the pause between the two sentences will do, or the last word is cut off ("Goodbye" became "Good b").
        # After it there is no more speech than the follow-on alone, which is said a little faster here. A short pause
        # before the sentence should have ended is a gap inside a word.
        pauses, i = [], 0
        while i < len(level):
            j = i
            while j < len(level) and level[j] < -40:
                j += 1
            inside_a_word = j - i < 10 and i < spoken_for - 8
            if j - i >= 5 and i > 5 and 0.6 < (last - j) / (end - start) <= 0.95 and not inside_a_word:
                pauses.append((i, j))
            i = j + 1
        if not pauses:
            continue
        i, j = min(pauses, key=lambda p: abs(p[0] - spoken_for))
        if abs(i - spoken_for) > max(15, 0.25 * spoken_for):
            continue
        # The quietest point, or an earlier one that is quiet enough: a breath can follow it.
        quiet = np.where(level[i:j] < -58)[0]
        cut = a[: (i + int(quiet[0] if len(quiet) else np.argmin(level[i:j]))) * step].copy()
        fade = min(len(cut), 2 * step)
        cut[-fade:] *= np.linspace(1, 0, fade)
        if breath(cut, sr) < best_breath:
            best, best_breath = cut, breath(cut, sr)
        if best_breath <= 20:
            break
    print(f"  clean ending: {breath(plain, sr)} -> {best_breath} ms of breath, {phonemes[-40:]}" + ("  CHECK" if best_breath >= 50 else ""), flush=True)
    return best, sr


def corrected(kokoro, text, long_a):
    """The phonemes of a sentence, with known mistakes put right."""
    words = {m.group(0).lower() for m in LONG_A_WORDS.finditer(text)} if long_a else set()
    fixes = [(old, new) for pattern, old, new in SAY if re.search(pattern, text)]
    phonemes = kokoro.tokenizer.phonemize(text, "en-gb")
    for old, new in fixes:
        if old not in phonemes:
            print(f"CHECK: SAY found no {old} in: {text}", flush=True)
        phonemes = phonemes.replace(old, new)
    # "One", "ones" and "everyone" rhyme with "sun".
    phonemes = re.sub(r"(?<!s)w([\u02c8\u02cc]?)\u0252n(z?)\b", "w\\1\u028cn\\2", phonemes)
    for w in words:
        p = kokoro.tokenizer.phonemize(w, "en-gb")
        phonemes = phonemes.replace(p, re.sub(r"(?<=[\u02c8\u02cc])a(?!\u026a|\u028a)", "\u0251\u02d0", p))
    return phonemes


SENTENCE = re.compile(r"(?<=[.?!])\s+(?=[A-Z])")


def lively_line(text):
    """A line of a Pre-IELTS girl or woman, which lively_voice.py has already recorded and checked."""
    samples, _ = sf.read(os.path.join(os.environ.get("LIVELY_DIR", "/tmp/lively"), file_name(text)), dtype="float32")
    return samples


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
            if seg["voices"][line["speaker"]] == "qwen_lily":
                samples = lively_line(line["text"])
                parts.append(samples)
                lines.append([round(t, 2), round(t + len(samples) / sr, 2)])
                t += len(samples) / sr
                prev = line
                continue
            voice = voice_for(kokoro, seg["voices"][line["speaker"]])
            # With a sentence pause set, each sentence is spoken on its own and joined with that much silence.
            sentences = SENTENCE.split(line["text"].strip()) if d.get("sentencePause") else [line["text"]]
            chunks = []
            for i, sentence in enumerate(sentences):
                if i:
                    chunks.append(np.zeros(int(d["sentencePause"] * sr), dtype=np.float32))
                phonemes = corrected(kokoro, spoken(sentence), d.get("longA"))
                audio_part, sr = speak(kokoro, phonemes, voice, d.get("speed", 1.0))
                chunks.append(shorten_last_breath(audio_part, sr, phonemes))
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
