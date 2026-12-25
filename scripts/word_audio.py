"""Record single words so that they sound exactly right.

The voice model is trained on sentences. Given one word on its own it adds a small extra sound
("sun" comes out as "the sun"), which is no good for teaching sounds. So each word is spoken at
the end of a sentence, after a pause. The clip starts in that pause and runs until the voice has died
away, so no sound of the word is cut short: cutting closer than that once clipped the last sound of
"skirt" and "stomach ache", and the speech recognisers did not notice. Several takes are made, a
phoneme recogniser and two speech recognisers listen to them, and the best take wins.

Extra setup, on top of generate-audio.py:
  pip install onnx allosaurus sherpa-onnx scipy
  two speech recognisers from https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models:
  sherpa-onnx-whisper-small.en (set WHISPER_DIR) and sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8 (set PARAKEET_DIR)
"""
import os, re, sys, tempfile
import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

SR = 24000
STEP = SR // 200
VOICE = "bf_emma"
THREADS = int(os.environ.get("THREADS", 4))
# The dots make the voice stop before the word, so that the word can be cut out in silence.
CARRIERS = ["Here is the next word... ", "Now listen to the word... ", "Now listen to this one... ", "Now, please say this word... ", "Can you say this word... ", "Look at the picture... "]
SPEEDS = [0.85, 0.92, 0.78, 1.0, 0.7]
# The clip ends when the sound is this far below its loudest point (dB), which is silence to the ear.
SILENCE = 48
# The pause before the word must be at least this quiet (dB below the loudest point).
PAUSE = 38
# Standard British sounds, where the pronunciation dictionary gives something else.
SAY = {
    "aunt": "\u02c8\u0251\u02d0nt",
    "bath": "b\u02c8\u0251\u02d0\u03b8",
    "class": "kl\u02c8\u0251\u02d0s",
    "past": "p\u02c8\u0251\u02d0st",
    "fast": "f\u02c8\u0251\u02d0st",
    "ask": "\u02c8\u0251\u02d0sk",
    "castle": "k\u02c8\u0251\u02d0s\u0259l",
    "passport": "p\u02c8\u0251\u02d0sp\u0254\u02d0t",
    "excuse": "\u026akskj\u02c8u\u02d0z",  # The verb, as in "excuse me".
    "they": "\u00f0\u02c8e\u026a",
    "early": "\u02c8\u025c\u02d0li",
    "laugh": "l\u02c8\u0251\u02d0f",
    "grass": "\u0261\u0279\u02c8\u0251\u02d0s",
    "password": "p\u02c8\u0251\u02d0sw\u025c\u02d0d",
    "staff": "st\u02c8\u0251\u02d0f",
    "plant": "pl\u02c8\u0251\u02d0nt",
    "scissors": "s\u02c8\u026az\u0259z",
    "opinion": "\u0259p\u02c8\u026anj\u0259n",
    "enjoy": "\u026and\u0292\u02c8\u0254\u026a",
    "environment": "\u026anv\u02c8a\u026a\u0279\u0259nm\u0259nt",
    "trousers": "t\u0279\u02c8a\u028az\u0259z",
    "exciting": "\u026aks\u02c8a\u026at\u026a\u014b",
    "expensive": "\u026aksp\u02c8\u025bns\u026av",
    "welcome": "w\u02c8\u025blk\u0259m",
    "usually": "j\u02c8u\u02d0\u0292u\u0259li",
}
# Words that sound the same, or that a recogniser writes another way.
SAME = [{"their", "there", "theyre"}, {"week", "weak"}, {"son", "sun"}, {"write", "right"}, {"buy", "by", "bye"}, {"know", "no"}, {"three", "3"}, {"six", "6"}, {"gym", "jim"}, {"ten", "10"}, {"seven", "7"}, {"eight", "8", "ate"},
        {"where", "wear"}, {"wait", "weight"}, {"break", "brake"}, {"blue", "blew"}, {"here", "hear"}, {"red", "read"}, {"bear", "bare"}, {"pear", "pair", "pare"}, {"shoe", "shoo"}, {"great", "grate"}, {"bread", "bred"},
        {"or", "oar"}, {"whose", "whos"}, {"sale", "sail"}, {"high", "hi"}, {"four", "for", "4"}, {"prize", "prise", "pries"}, {"right", "write"}, {"rained", "reigned"}, {"cheap", "cheep"}, {"beach", "beech"}, {"jeans", "genes", "gene"}, {"ball", "bawl"}, {"thirty", "30"}, {"cash", "cache"}, {"rest", "wrest"}, {"piece", "peace"}, {"meat", "meet"}, {"road", "rode"}, {"whole", "hole"}, {"build", "billed"}, {"sweet", "suite"}, {"floor", "flaw"}, {"tea", "t"}, {"practise", "practice"}, {"nose", "knows"}, {"new", "knew"}, {"day", "dei"}, {"key", "quay"}, {"teaches", "teachers"}, {"watches", "watchers"}, {"neighbour", "neighbor"}, {"grandparents", "grandparent's"}, {"parents", "parent's"}]
# The phoneme recogniser's own symbols.
HEARD = [
    (r"\u0259\u028a", "ow"), (r"e\u026a", "ej"), (r"a\u026a", "aj"), (r"a\u028a", "aw"), (r"\u0254\u026a", "oj"),
    (r"\u026a\u0259", "\u026a\u0279"), (r"e\u0259", "\u025b\u0279"), (r"\u028a\u0259", "\u028a\u0279"),
    (r"a(?![jw])", "\u00e6"), (r"e(?!j)", "\u025b"), ("\u025c", "\u025b"), ("\u0252", "\u0254"), ("\u02d0", ""),
]


def letters(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


class WordRecorder:
    def __init__(self, model_dir):
        import onnx, torch, sherpa_onnx, panphon.distance
        from kokoro_onnx import Kokoro
        timed = os.path.join(model_dir, "kokoro-timed.onnx")
        if not os.path.exists(timed):
            # The same model, with its internal phoneme lengths added as a second output.
            m = onnx.load(os.path.join(model_dir, "kokoro-v1.0.onnx"))
            node = next(n for n in m.graph.node if "/encoder/Round_output_0" in n.input)
            m.graph.node.append(onnx.helper.make_node("Identity", [node.output[0]], ["duration"]))
            m.graph.output.append(onnx.helper.make_tensor_value_info("duration", onnx.TensorProto.FLOAT, None))
            onnx.save(m, timed)
        self.kokoro = Kokoro(timed, os.path.join(model_dir, "voices-v1.0.bin"))
        self.kokoro.sess = self.session(timed)
        self.vocab = self.kokoro.tokenizer.vocab
        # The recogniser's model file is in torch's old format; it holds plain tensors only.
        load = torch.load
        torch.load = lambda *a, **k: load(*a, **{**k, "weights_only": False})
        from allosaurus.app import read_recognizer
        self.phones = read_recognizer()
        torch.load = load
        w = os.environ["WHISPER_DIR"]
        self.whisper = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{w}/small.en-encoder.int8.onnx", decoder=f"{w}/small.en-decoder.int8.onnx", tokens=f"{w}/small.en-tokens.txt", num_threads=THREADS)
        p = os.environ["PARAKEET_DIR"]
        self.parakeet = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{p}/encoder.int8.onnx", decoder=f"{p}/decoder.int8.onnx", joiner=f"{p}/joiner.int8.onnx", tokens=f"{p}/tokens.txt", num_threads=THREADS, model_type="nemo_transducer")
        self.distance = panphon.distance.Distance()

    @staticmethod
    def session(path):
        import onnxruntime
        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = THREADS
        return onnxruntime.InferenceSession(path, options, providers=["CPUExecutionProvider"])

    def phonemes(self, text):
        p = self.kokoro.tokenizer.phonemize(text, "en-gb").replace("r", "\u0279").replace("i\u0259", "\u026a\u0259").replace("\u0250", "\u0259")
        # A word on its own is always stressed.
        return p if "\u02c8" in p else p.replace("\u02cc", "\u02c8")

    def cut(self, carrier, word, speed):
        """The word cut out of one sentence, with a penalty for a noisy pause or for extra sounds after the word."""
        before = self.phonemes(carrier)
        before = "".join(c for c in before if c in self.vocab).rstrip() + " "
        tokens = [self.vocab[c] for c in before + word + "." if c in self.vocab]
        style = np.asarray(self.kokoro.get_voice_style(VOICE)[len(tokens)], np.float32).reshape(1, -1)
        a, d = self.kokoro.sess.run(None, {"tokens": [[0] + tokens + [0]], "style": style, "speed": np.full(1, speed, np.float32)})
        a, d = a.ravel(), np.asarray(d).ravel()
        start = d[: 1 + len(before)].sum() * len(a) / d.sum()
        level = self.level(a)
        # The timings can run a little behind the sound, so the word starts at the quietest point near its timing.
        t = int(start) // STEP
        lo, hi = max(0, t - 60), max(1, t + 4)
        x = lo + int(np.argmin(level[lo:hi]))
        top = level[x:].max()
        end = min(len(level) - 1, int(np.where(level > top - SILENCE)[0][-1]) + 12)
        # Skip most of the pause, but keep the quiet beginning of sounds such as "h" and "f".
        x = max(x, x + int(np.argmax(level[x:] > top - PAUSE)) - 10)
        w = a[x * STEP : (end + 1) * STEP].copy()
        w = self.shorten_breath(w, word)
        fade_in, fade_out = int(0.01 * SR), int(0.05 * SR)
        w[:fade_in] *= np.linspace(0, 1, fade_in)
        w[-fade_out:] *= np.linspace(1, 0, fade_out)
        pause = float(top - level[lo:hi].min())
        extra = max(0, self.bursts(level[x:end], top) - self.final_stops(word))
        return w, max(0, PAUSE - pause) * 0.1 + extra + max(0, self.clicks(a[x * STEP : end * STEP]) - self.final_stops(word))

    @staticmethod
    def clicks(a):
        """Sharp clicks after the last vowel, which the voice model sometimes leaves in a fading sound."""
        n = SR // 1000
        peak = np.abs(a[: len(a) // n * n]).reshape(-1, n).max(1)
        voiced = np.where(WordRecorder.level(a) > WordRecorder.level(a).max() - 10)[0][-1] * STEP // n
        count, last = 0, -99
        for i in range(voiced + 10, len(peak) - 5):
            around = np.median(peak[max(0, i - 15) : i + 16])
            if peak[i] > 4 * around and peak[i] > 0.03 * peak.max():
                if i > last + 5:
                    count += 1
                last = i
        return count

    @staticmethod
    def shorten_breath(a, word):
        """After a last sound like "p" or "ch" the voice model breathes out for so long that "cheap" can sound like "cheapy"."""
        last = word.rstrip()[-1]
        level = WordRecorder.level(a)
        tail = max(0, int(np.where(level > level.max() - 10)[0][-1]) - 20)
        if last in "pbtdk\u0261":
            # The burst is the biggest jump out of the silence just before it.
            jump = level[tail + 3 :] - level[tail:-3]
            low = level[tail:-3] < level.max() - 18
            if not low.any():
                return a
            burst = tail + 3 + int(np.argmax(np.where(low, jump, -99)))
            if jump[burst - tail - 3] < 8:
                return a
            hold = burst + (10 if last in "td" else 7)
        elif last in "szfv\u03b8\u00f0\u0283\u0292":
            hiss = WordRecorder.level(np.diff(a, n=3, prepend=[0, 0, 0]))
            hiss[: max(0, int(np.where(level > level.max() - 10)[0][-1]) - 20)] = -99
            hold = int(np.where(hiss > hiss.max() - 12)[0][-1])
        else:
            return a
        t = np.arange(len(a)) / SR - hold * STEP / SR
        return a * 10 ** (-np.clip(t, 0, None) * 400 / 20).astype(np.float32)

    @staticmethod
    def level(a):
        return 20 * np.log10(np.sqrt(np.convolve(a**2, np.ones(STEP * 3) / (STEP * 3), "same")[::STEP].clip(0)) + 1e-6)

    @staticmethod
    def bursts(level, top):
        """How many times the sound comes back after it has almost stopped, following the last strong vowel."""
        n, low = 0, None
        for v in level[int(np.where(level > top - 10)[0][-1]) :]:
            low = v if low is None else min(low, v)
            if v > low + 10 and v > top - 38 and low < top - 25:
                n, low = n + 1, v
        return n

    @staticmethod
    def final_stops(word):
        """The sounds at the end of a word that are made by stopping the air and letting it go, as in "stomach"."""
        return len(re.sub(r"[^pbtdk\u0261]", "", re.split(r"[aeiou\u0259\u026a\u0251\u0252\u0254\u025b\u025c\u028a\u028c\u02d0]", word)[-1]))

    def check_phones(self, w16, target):
        with tempfile.NamedTemporaryFile(suffix=".wav") as f:
            sf.write(f.name, np.concatenate([np.zeros(3200, np.float32), w16, np.zeros(3200, np.float32)]), 16000)
            heard = self.phones.recognize(f.name, "eng").replace(" ", "").replace("\u02d0", "").replace("\u02b0", "")
        return heard, self.distance.weighted_feature_edit_distance(target, heard) / max(1, len(target))

    def hear(self, recogniser, w16):
        s = recogniser.create_stream()
        s.accept_waveform(16000, np.concatenate([np.zeros(6400, np.float32), w16, np.zeros(9600, np.float32)]))
        recogniser.decode_stream(s)
        return s.result.text.strip()

    def record(self, word):
        ph = SAY.get(word.lower()) or self.phonemes(word)
        target = re.sub("[\u02c8\u02cc .]", "", ph)
        for a, b in HEARD:
            target = re.sub(a, b, target)
        same = {letters(word)} | next(({letters(x) for x in s} for s in SAME if word.lower() in s), set())

        def result(t):
            # A word that is only just clear passes at one loudness and fails at another, so both are tried.
            clip = t[3] / np.abs(t[3]).max() * 0.8
            heard = [[self.hear(m, clip * loud) for loud in (1, 0.5)] for m in (self.parakeet, self.whisper)]
            return t, " / ".join(h[0] for h in heard), sum(all(letters(x) in same for x in h) for h in heard)

        def finish(best):
            t, text, ok = best
            print(f"{'ok   ' if ok == 2 else 'CHECK'} {word}: said {ph}, heard {t[1]} and \"{text}\" ({t[0]:.2f})", flush=True)
            return (t[2] / np.abs(t[2]).max() * 0.8).astype(np.float32), ok == 2

        takes = []
        for speed in SPEEDS:
            for c in CARRIERS:
                w, penalty = self.cut(c, ph, speed)
                w16 = resample_poly(w, 2, 3).astype(np.float32)
                heard, dist = self.check_phones(w16, target)
                t = [dist + penalty, heard, w, w16]
                if t[0] < 0.1:
                    r = result(t)
                    if r[2] == 2:
                        return finish(r)
                    # The word itself is right but something is wrong with this clip.
                    t[0] += 1
                takes.append(t)
        best = None
        for t in sorted(takes, key=lambda t: t[0]):
            r = result(t)
            if r[2] == 2:
                return finish(r)
            if best is None or r[2] > best[2]:
                best = r
        return finish(best)


if __name__ == "__main__":
    r = WordRecorder(sys.argv[1])
    os.makedirs(sys.argv[2], exist_ok=True)
    for word in sys.argv[3:]:
        a, _ = r.record(word)
        sf.write(os.path.join(sys.argv[2], word.replace(" ", "-") + ".wav"), a, SR)
