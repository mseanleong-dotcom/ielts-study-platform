"""Record single words so that they sound exactly right.

The voice model is trained on sentences. Given one word on its own it adds a small extra sound
("sun" comes out as "the sun"), which is no good for teaching sounds. So each word is spoken at
the end of a sentence, cut out using the model's own timings, and then checked: several takes are
made, a phoneme recogniser and two speech recognisers listen to them, and the best take wins.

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
VOICE = "bf_emma"
CARRIERS = ["Now listen to the word: ", "Now listen to the word \u2014 ", "Please say this word: ", "The word is this. ", "Here is the next word: ", "Can you say this word: ", "Look at the word: "]
SPEEDS = [0.85, 0.75, 0.95, 1.0]
# How far below the loudest point (dB) the word is taken to have ended.
TAILS = [38, 26, 18, 13]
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
    "usually": "j\u02c8u\u02d0\u0292u\u0259li",
}
# Words that sound the same, or that a recogniser writes another way.
SAME = [{"son", "sun"}, {"write", "right"}, {"buy", "by", "bye"}, {"know", "no"}, {"three", "3"}, {"six", "6"}, {"gym", "jim"}, {"ten", "10"}, {"seven", "7"}, {"eight", "8", "ate"},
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
        self.vocab = self.kokoro.tokenizer.vocab
        # The recogniser's model file is in torch's old format; it holds plain tensors only.
        load = torch.load
        torch.load = lambda *a, **k: load(*a, **{**k, "weights_only": False})
        from allosaurus.app import read_recognizer
        self.phones = read_recognizer()
        torch.load = load
        w = os.environ["WHISPER_DIR"]
        self.whisper = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{w}/small.en-encoder.int8.onnx", decoder=f"{w}/small.en-decoder.int8.onnx", tokens=f"{w}/small.en-tokens.txt", num_threads=4)
        p = os.environ["PARAKEET_DIR"]
        self.parakeet = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{p}/encoder.int8.onnx", decoder=f"{p}/decoder.int8.onnx", joiner=f"{p}/joiner.int8.onnx", tokens=f"{p}/tokens.txt", num_threads=4, model_type="nemo_transducer")
        self.distance = panphon.distance.Distance()

    def phonemes(self, text):
        p = self.kokoro.tokenizer.phonemize(text, "en-gb").replace("r", "\u0279").replace("i\u0259", "\u026a\u0259").replace("\u0250", "\u0259")
        # A word on its own is always stressed.
        return p if "\u02c8" in p else p.replace("\u02cc", "\u02c8")

    def cuts(self, carrier, word, speed):
        """The word cut out of one sentence, once for each tail length, with how quiet the start is."""
        before = self.phonemes(carrier)
        before = "".join(c for c in before if c in self.vocab).rstrip() + " "
        tokens = [self.vocab[c] for c in before + word + "." if c in self.vocab]
        style = np.asarray(self.kokoro.get_voice_style(VOICE)[len(tokens)], np.float32).reshape(1, -1)
        a, d = self.kokoro.sess.run(None, {"tokens": [[0] + tokens + [0]], "style": style, "speed": np.full(1, speed, np.float32)})
        a, d = a.ravel(), np.asarray(d).ravel()
        start = d[: 1 + len(before)].sum() * len(a) / d.sum()
        step = SR // 200
        level = 20 * np.log10(np.sqrt(np.convolve(a**2, np.ones(step * 3) / (step * 3), "same")[::step].clip(0)) + 1e-6)
        # The timings run about 0.15 s behind the sound, so the word starts at the quietest point before that.
        t = int(start) // step
        lo, hi = max(0, t - 50), max(1, t - 14)
        x = lo + int(np.argmin(level[lo:hi]))
        top = level[x:].max()
        fade_in, fade_out = int(0.006 * SR), int(0.05 * SR)
        for tail in TAILS:
            end = np.where(level > top - tail)[0][-1]
            w = a[x * step : min(len(a), (end + 12) * step)].copy()
            w[:fade_in] *= np.linspace(0, 1, fade_in)
            w[-fade_out:] *= np.linspace(1, 0, fade_out)
            yield w, float(top - level[x])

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
            heard = [self.hear(m, t[3]) for m in (self.parakeet, self.whisper)]
            return t, " / ".join(heard), sum(letters(h) in same for h in heard)

        def finish(best):
            t, text, ok = best
            print(f"{'ok   ' if ok == 2 else 'CHECK'} {word}: said {ph}, heard {t[1]} and \"{text}\" ({t[0]:.2f})", flush=True)
            return (t[2] / np.abs(t[2]).max() * 0.8).astype(np.float32), ok == 2

        takes = []
        for speed in SPEEDS:
            for c in CARRIERS:
                for w, gap in self.cuts(c, ph, speed):
                    w16 = resample_poly(w, 2, 3).astype(np.float32)
                    heard, dist = self.check_phones(w16, target)
                    # A quiet start means that nothing of the sentence before it is left in the clip.
                    t = [dist + max(0, 35 - gap) * 0.2, heard, w, w16]
                    if t[0] < 0.1:
                        r = result(t)
                        if r[2] == 2:
                            return finish(r)
                        # The word itself is right but something is wrong with this clip.
                        t[0] += 1
                    takes.append(t)
        best = None
        for t in sorted(takes, key=lambda t: t[0])[:40]:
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
