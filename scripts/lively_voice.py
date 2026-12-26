"""Records the lines of the Pre-IELTS girls and women with Qwen3-TTS (Apache 2.0), which has more rise and fall than Kokoro.

It copies the voice and British accent of scripts/voices/lily.flac, a sample made with Kokoro's bf_lily (Apache 2.0)
at speed 0.72. The new voice copies the pace too, and a slow sample suits A2 and B1 students.
The sample ends with silence, so that the lines fade out naturally too.
A voice that Qwen makes from a description says "car" with an American "r", so it is not used.

Setup (once):
  python3.12 -m venv /tmp/q/v && /tmp/q/v/bin/pip install qwen-tts sherpa-onnx soundfile scipy praat-parselmouth
  download Qwen/Qwen3-TTS-12Hz-1.7B-Base from https://huggingface.co (Apache 2.0)
  WHISPER_DIR and PARAKEET_DIR: the speech recognisers described in ears.py
Run, before generate-audio.py:
  /tmp/q/v/bin/python scripts/lively_voice.py /tmp/audio-scripts.json /path/to/Qwen3-TTS-12Hz-1.7B-Base

Each line is recorded until both recognisers hear the right words and it is lively, not too fast and at her usual
pitch (short lines can come out like another person). It is then saved in LIVELY_DIR (default /tmp/lively) for
generate-audio.py. Lines that are already there are kept: delete a file to record that line again.
"""
import hashlib, json, os, re, sys
import numpy as np
import soundfile as sf

from breath import SR, STEP, loudness
from ears import recognisers, transcript

HERE = os.path.dirname(os.path.abspath(__file__))
SAMPLE = os.path.join(HERE, "voices", "lily.flac")
SAMPLE_TEXT = "Hello, everyone! Are you ready for the weekend? I've got some really exciting news. We're going to have a picnic by the river, and there'll be music, too."
BATCH = 6
TRIES = 6
USUAL_PITCH = 195  # Hz

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
ORDINALS = {"1st": "first", "2nd": "second", "3rd": "third", "5th": "fifth", "9th": "ninth", "12th": "twelfth"}
# Other ways that a recogniser writes the same words.
SAME = {"favour": "favor", "tyre": "tire", "ok": "okay", "onto": "ontoo", "dolby": "dalby",  "favourite": "favorite", "colour": "color", "centre": "center", "practise": "practice", "programme": "program", "grey": "gray", "mum": "mom", "theatre": "theater", "metres": "meters", "kilometres": "kilometers", "jon": "john", "neighbors": "neighbours", "may": "mei", "mae": "mei", "caf\u00e9": "cafe", "hi": "high", "to": "too", "two": "too", "by": "buy", "bye": "buy", "for": "four"}


def number(m):
    n = int(m.group(0))
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + (" " + ONES[n % 10] if n % 10 else "")
    return "a hundred" if n == 100 else m.group(0)


def plain(text):
    """A sentence without the differences that don't matter: capitals, stops, numbers in figures, British spelling."""
    text = text.lower().replace("\u2019", "'").replace("-", " ")
    text = re.sub(r"\b(\d\d?)[: .]?(\d\d)\b(?! dollars)", lambda m: m.group(0) if len(m.group(0)) < 4 else f"{m.group(1)} {m.group(2)}", text)
    text = text.replace("%", " per cent").replace("percent", "per cent").replace("alright", "all right")
    text = re.sub(r"\$(\d+)", r"\1 dollars", text)
    text = re.sub(r"\u00a3(\d+)", r"\1 pounds", text)
    text = re.sub(r"\b\d+(st|nd|rd|th)\b", lambda m: ORDINALS.get(m.group(0), m.group(0)), text)
    text = re.sub(r"\d+", number, text)
    for short, full in {"'re": " are", "'m": " am", "'ll": " will", "'ve": " have"}.items():
        text = text.replace(short, full)
    words = [SAME.get(w, w) for w in re.findall(r"[a-z\u00e9]+", text)]
    return "".join(words)


def tidy(a):
    """Without the silence around the line, and at an even loudness."""
    level = loudness(a)
    loud = np.where(level > level.max() - 48)[0]
    a = a[max(0, loud[0] - 8) * STEP : (loud[-1] + 14) * STEP].copy()
    n = SR // 50
    a[:n] *= np.linspace(0, 1, n)
    a[-n:] *= np.linspace(1, 0, n)
    a *= 0.12 / np.sqrt(np.mean(a[np.abs(a) > 0.02] ** 2))
    return (a * min(1, 0.95 / np.abs(a).max())).astype(np.float32)


def late_sound(a):
    """A short extra sound, such as a click or a breath, that comes after the line has ended."""
    quiet = loudness(a) < loudness(a).max() - 34
    i = len(quiet) - 1
    while i > 0 and quiet[i]:
        i -= 1
    end = i
    while i > 0 and not quiet[i]:
        i -= 1
    start = i
    while i > 0 and quiet[i]:
        i -= 1
    return (start - i) * 5 >= 150 and (end - start) * 5 < 200


def manner(a, words):
    """How many of these are wrong: her usual pitch, enough rise and fall, and a pace that students can follow."""
    import parselmouth

    pitch = parselmouth.Sound(a.astype(np.float64), SR).to_pitch_ac(0.01, 110, very_accurate=True, octave_jump_cost=0.6, pitch_ceiling=500)
    hz = pitch.selected_array["frequency"]
    notes = 12 * np.log2(hz[hz > 0] / USUAL_PITCH)
    if len(notes) < 10:
        return 3
    low, middle, high = np.percentile(notes, [5, 50, 95])
    return int(abs(middle) > 3) + int(high - low < (8 if words > 4 else 5)) + int(words > 4 and words / (len(a) / SR) * 60 > 205)


def slower(a, words):
    """A line that is too fast after every try, at a pace that students can follow. The notes stay the same."""
    import parselmouth
    from parselmouth.praat import call

    factor = min(1.25, words / (len(a) / SR) * 60 / 200)
    return call(parselmouth.Sound(a.astype(np.float64), SR), "Lengthen (overlap-add)", 110, 500, factor).values[0].astype(np.float32) if factor > 1.02 else a


def cut_short(a):
    """Whether the sound stops before it has faded out."""
    level = loudness(a)
    return level[-8:-2].mean() > level.max() - 42


def file_name(text):
    return hashlib.sha1(text.encode()).hexdigest()[:16] + ".wav"


def lines_to_record(segments, voice):
    texts = [line["text"] for s in segments if not s.get("word") for line in s["script"] if s["voices"][line["speaker"]] == voice]
    return sorted(set(texts), key=lambda t: (len(t), t))


def main():
    import torch
    from qwen_tts import Qwen3TTSModel
    from scipy.signal import resample_poly
    
    segments, model_dir = json.load(open(sys.argv[1])), sys.argv[2]
    out = os.environ.get("LIVELY_DIR", "/tmp/lively")
    os.makedirs(out, exist_ok=True)
    model = Qwen3TTSModel.from_pretrained(model_dir, device_map="cpu", dtype=torch.bfloat16)
    prompt = model.create_voice_clone_prompt(ref_audio=SAMPLE, ref_text=SAMPLE_TEXT)
    ears = recognisers()
    todo = [t for t in lines_to_record(segments, "qwen_lily") if not os.path.exists(os.path.join(out, file_name(t)))]
    best = {}
    for attempt in range(TRIES):
        for i in range(0, len(todo), BATCH):
            batch = todo[i : i + BATCH]
            torch.manual_seed(1000 * attempt + i)
            longest = max(len(t.split()) for t in batch)
            takes, _ = model.generate_voice_clone(text=batch, language=["English"] * len(batch), voice_clone_prompt=prompt * len(batch), max_new_tokens=int(12.5 * (longest / 1.4 + 4)))
            for text, a in zip(batch, takes):
                a = np.asarray(a, dtype=np.float32)
                stops = cut_short(a)
                a = tidy(a)
                low = resample_poly(a, 2, 3).astype(np.float32)
                heard = [transcript(e, low) for e in ears]
                # A wrong word matters more than the way it is said.
                faults = 10 * (sum(plain(h) != plain(text) for h in heard) + late_sound(a) + stops) + manner(a, len(text.split()))
                if text not in best or faults < best[text][0]:
                    best[text] = (faults, heard)
                    if faults == 0:
                        sf.write(os.path.join(out, file_name(text)), a, SR, subtype="PCM_16")
                    else:
                        sf.write(os.path.join(out, "doubtful-" + file_name(text)), a, SR, subtype="PCM_16")
            print(f"try {attempt + 1}: {min(i + BATCH, len(todo))}/{len(todo)}", flush=True)
        todo = [t for t in todo if best[t][0]]
    for t in todo:
        # The best take is used, but someone should look at it.
        take = os.path.join(out, "doubtful-" + file_name(t))
        a, _ = sf.read(take, dtype="float32")
        sf.write(os.path.join(out, file_name(t)), slower(a, len(t.split())) if len(t.split()) > 4 else a, SR, subtype="PCM_16")
        print("CHECK", best[t][0], t, "|", best[t][1], flush=True)


if __name__ == "__main__":
    main()
