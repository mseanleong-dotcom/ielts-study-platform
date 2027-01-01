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

from breath import SR, STEP, loudness, shorten_breath
from ears import THREADS, recognisers, transcript

VOICE = "bf_emma"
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
    "used to": "j\u02c8u\u02d0st t\u0259",
    "used to live": "j\u02c8u\u02d0st t\u0259 l\u02c8\u026av",
    "used to play": "j\u02c8u\u02d0st t\u0259 pl\u02c8e\u026a",
    "didn't use to play": "d\u02c8\u026adnt j\u02c8u\u02d0s t\u0259 pl\u02c8e\u026a",
    "a lot of people": "\u0259 l\u02c8\u0252t \u0259v p\u02c8i\u02d0p\u0259l",
    "black and white": "bl\u02c8ak \u0259n w\u02c8a\u026at",
    "bread and butter": "b\u0279\u02c8\u025bd \u0259n b\u02c8\u028ct\u0259",
    "translate": "t\u0279anzl\u02c8e\u026at",
    "translation": "t\u0279anzl\u02c8e\u026a\u0283\u0259n",
    "afternoon": "\u02cc\u0251\u02d0ft\u0259n\u02c8u\u02d0n",
    "advanced": "\u0259dv\u02c8\u0251\u02d0nst",
    "embarrassed": "\u026amb\u02c8a\u0279\u0259st",
    "encourage": "\u026ank\u02c8\u028c\u0279\u026ad\u0292",
    "explain": "\u026akspl\u02c8e\u026an",
    "a bit of": "\u0259 b\u02c8\u026at \u0259v",
    "a lot of": "\u0259 l\u02c8\u0252t \u0259v",
    "a glass of": "\u0259 \u0261l\u02c8\u0251\u02d0s \u0259v",
    "a slice of": "\u0259 sl\u02c8a\u026as \u0259v",
    "a bowl of": "\u0259 b\u02c8\u0259\u028al \u0259v",
    "a bottle of": "\u0259 b\u02c8\u0252t\u0259l \u0259v",
    "hot and spicy": "h\u02c8\u0252t \u0259n sp\u02c8a\u026asi",
    "salt and pepper": "s\u02c8\u0252lt \u0259n p\u02c8\u025bp\u0259",
    "fish and chips": "f\u02c8\u026a\u0283 \u0259n t\u0283\u02c8\u026aps",
    "glass": "\u0261l\u02c8\u0251\u02d0s",
    "boarding pass": "b\u02c8\u0254\u02d0d\u026a\u014b p\u02c8\u0251\u02d0s",
    "casual": "k\u02c8a\u0292u\u0259l",
    "recipe": "\u0279\u02c8\u025bs\u026api",
    "refund": "\u0279\u02c8i\u02d0f\u028cnd",
    "exchange": "\u026akst\u0283\u02c8e\u026and\u0292",
    "explore": "\u026akspl\u02c8\u0254\u02d0",
    # Weak in the middle of a sentence, strong in a negative and at the end.
    "it was made": "\u026at w\u0259z m\u02c8e\u026ad",
    "it was found": "\u026at w\u0259z f\u02c8a\u028and",
    "they were made": "\xf0e\u026a w\u0259 m\u02c8e\u026ad",
    "they were sent": "\xf0e\u026a w\u0259 s\u02c8\u025bnt",
    "it wasn't broken": "\u026at w\u02c8\u0252z\u0259nt b\u0279\u02c8\u0259\u028ak\u0259n",
    "they weren't sold": "\xf0e\u026a w\u02c8\u025c\u02d0nt s\u02c8\u0259\u028ald",
    "yes, they were": "j\u02c8\u025bs, \xf0e\u026a w\u02c8\u025c\u02d0",
    "thirteen": "\u03b8\u02cc\u025c\u02d0t\u02c8i\u02d0n",
    "sixteen": "s\u02cc\u026akst\u02c8i\u02d0n",
    "eighteen": "\u02cce\u026at\u02c8i\u02d0n",
    "three pounds fifteen": "\u03b8\u0279\u02c8i\u02d0 p\u02c8a\u028andz f\u02cc\u026aft\u02c8i\u02d0n",
    "four pounds nineteen": "f\u02c8\u0254\u02d0 p\u02c8a\u028andz n\u02cca\u026ant\u02c8i\u02d0n",
    # Two nouns: the first one is strong.
    "bus stop": "b\u02c8\u028cst\u02cc\u0252p",
    "car park": "k\u02c8\u0251\u02d0 p\u02cc\u0251\u02d0k",
    "traffic jam": "t\u0279\u02c8af\u026ak d\u0292\u02ccam",
    "post office": "p\u02c8\u0259\u028ast \u02cc\u0252f\u026as",
    "bus station": "b\u02c8\u028cs st\u02cce\u026a\u0283\u0259n",
    "sports centre": "sp\u02c8\u0254\u02d0ts s\u02cc\u025bnt\u0259",
    "a car park": "\u0259 k\u02c8\u0251\u02d0 p\u02cc\u0251\u02d0k",
    "a bus station": "\u0259 b\u02c8\u028cs st\u02cce\u026a\u0283\u0259n",
    # Phrasal verbs: the small word is strong, except in "look after".
    "work it out": "w\u025c\u02d0k \u026at \u02c8a\u028at",
    "work out": "w\u025c\u02d0k \u02c8a\u028at",
    "find out": "fa\u026and \u02c8a\u028at",
    "carry on": "k\u02cca\u0279i \u02c8\u0252n",
    "hand in": "h\u02ccand \u02c8\u026an",
    "hand it in": "h\u02ccand \u026at \u02c8\u026an",
    "turn up": "t\u025c\u02d0n \u02c8\u028cp",
    "turn down": "t\u02cc\u025c\u02d0n d\u02c8a\u028an",
    "turn it down": "t\u02cc\u025c\u02d0n \u026at d\u02c8a\u028an",
    "throw away": "\u03b8\u0279\u02cc\u0259\u028a \u0259w\u02c8e\u026a",
    "take part": "t\u02cce\u026ak p\u02c8\u0251\u02d0t",
    "look after": "l\u02c8\u028ak \u02cc\u0251\u02d0ft\u0259",
    "so do i": "s\u0259\u028a du\u02d0 \u02c8a\u026a",
    "so am i": "s\u0259\u028a \u0259m \u02c8a\u026a",
    "so can i": "s\u0259\u028a k\u0259n \u02c8a\u026a",
    "nor do i": "n\u0254\u02d0 du\u02d0 \u02c8a\u026a",
    "nor am i": "n\u0254\u02d0\u0279 \u0259m \u02c8a\u026a",
    "path": "p\u02c8\u0251\u02d0\u03b8",
    "photograph": "f\u02c8\u0259\u028at\u0259\u0261\u0279\u02cc\u0251\u02d0f",
    "experience": "\u026aksp\u02c8\u026a\u0259\u0279\u026a\u0259ns",
    "underground": "\u02c8\u028cnd\u0259\u0261\u0279\u02cca\u028and",
    # The verb. "A record" is the noun.
    "record": "\u0279\u026ak\u02c8\u0254\u02d0d",
    "for example": "f\u0259\u0279 \u026a\u0261z\u02c8\u0251\u02d0mp\u0259l",
    "example": "\u026a\u0261z\u02c8\u0251\u02d0mp\u0259l",
    "as a result": "\u0259z \u0259 \u0279\u026az\u02c8\u028clt",
    "paragraph": "p\u02c8a\u0279\u0259\u0261\u0279\u02cc\u0251\u02d0f",
    "after all": "\u02cc\u0251\u02d0ft\u0259\u0279 \u02c8\u0254\u02d0l",
    "after school": "\u02cc\u0251\u02d0ft\u0259 sk\u02c8u\u02d0l",
    "a pair of shoes": "\u0259 p\u02c8e\u0259\u0279 \u0259v \u0283\u02c8u\u02d0z",
    "for me": "f\u0259 m\u02c8i\u02d0",
    "of course": "\u0259v k\u02c8\u0254\u02d0s",
    "first of all": "f\u02cc\u025c\u02d0st \u0259v \u02c8\u0254\u02d0l",
    "advantage": "\u0259dv\u02c8\u0251\u02d0nt\u026ad\u0292",
    "disadvantage": "d\u02cc\u026as\u0259dv\u02c8\u0251\u02d0nt\u026ad\u0292",
    "bar chart": "b\u02c8\u0251\u02d0 t\u0283\u02cc\u0251\u02d0t",
    "line graph": "l\u02c8a\u026an \u0261\u0279\u02cc\u0251\u02d0f",
    "whereas": "w\u02cce\u0259\u0279\u02c8az",
    "two point five": "t\u02ccu\u02d0 p\u02cc\u0254\u026ant f\u02c8a\u026av",
    "six point three": "s\u02cc\u026aks p\u02cc\u0254\u026ant \u03b8\u0279\u02c8i\u02d0",
    "a third of the class": "\u0259 \u03b8\u02cc\u025c\u02d0d \u0259v\u00f0\u0259 kl\u02c8\u0251\u02d0s",
    "half of the students": "h\u02cc\u0251\u02d0f \u0259v\u00f0\u0259 stj\u02c8u\u02d0d\u0259nts",
    # Fast speech: "gonna".
    "i'm going to pack": "a\u026am \u0261\u0259n\u0259 p\u02c8ak",
    "we're going to fly": "w\u026a\u0259 \u0261\u0259n\u0259 fl\u02c8a\u026a",
    "she's going to stay": "\u0283i\u02d0z \u0261\u0259n\u0259 st\u02c8e\u026a",
    # Natural speech: "t" and "d" go before a consonant, and "can" is weak.
    "last week": "l\u02c8\u0251\u02d0s w\u02c8i\u02d0k",
    "last evening": "l\u02cc\u0251\u02d0st \u02c8i\u02d0vn\u026a\u014b",
    "next day": "n\u02c8\u025bks d\u02c8e\u026a",
    "first thing": "f\u02c8\u025c\u02d0s \u03b8\u02c8\u026a\u014b",
    "most people": "m\u02c8\u0259\u028as p\u02c8i\u02d0p\u0259l",
    "cold day": "k\u02c8\u0259\u028al d\u02c8e\u026a",
    "second time": "s\u02c8\u025bk\u0259n t\u02c8a\u026am",
    "next one": "n\u02c8\u025bkst w\u02cc\u028cn",
    "most of them": "m\u02c8\u0259\u028ast \u0259v \u00f0\u0259m",
    "i can swim": "a\u026a k\u0259n sw\u02c8\u026am",
    "she can cook": "\u0283i\u02d0 k\u0259n k\u02c8\u028ak",
    "we can see it": "wi\u02d0 k\u0259n s\u02c8i\u02d0 \u026at",
    "vehicle": "v\u02c8i\u02d0\u026ak\u0259l",
    "restaurant": "\u0279\u02c8\u025bst\u0259\u0279\u0252nt",
    "experiment": "\u026aksp\u02c8\u025b\u0279\u026am\u0259nt",
    "individual": "\u02cc\u026and\u026av\u02c8\u026ad\u0292u\u0259l",
    # The adjective. The verb ends like "rate".
    "separate": "s\u02c8\u025bp\u0259\u0279\u0259t",
    "bathroom": "b\u02c8\u0251\u02d0\u03b8\u0279u\u02d0m",
    "experiment": "\u026aksp\u02c8\u025b\u0279\u026am\u0259nt",
    "employment": "\u026ampl\u02c8\u0254\u026am\u0259nt",
    "employee": "\u02cc\u025bmpl\u0254\u026a\u02c8i\u02d0",
    "autumn": "\u02c8\u0254\u02d0t\u0259m",
    "avalanche": "\u02c8av\u0259l\u02cc\u0251\u02d0n\u0283",
    "according to": "\u0259k\u02c8\u0254\u02d0d\u026a\u014b t\u028a",
}
# Words that sound the same, or that a recogniser writes another way.
SAME = [{"favourite", "favorite"}, {"aren't", "aunt"}, {"their", "there", "theyre"}, {"week", "weak"}, {"son", "sun"}, {"write", "right"}, {"buy", "by", "bye"}, {"know", "no"}, {"three", "3"}, {"six", "6"}, {"gym", "jim"}, {"ten", "10"}, {"seven", "7"}, {"eight", "8", "ate"},
        {"where", "wear"}, {"wait", "weight"}, {"break", "brake"}, {"blue", "blew"}, {"here", "hear"}, {"red", "read"}, {"bear", "bare"}, {"pear", "pair", "pare"}, {"shoe", "shoo"}, {"great", "grate"}, {"bread", "bred"},
        {"or", "oar"}, {"whose", "whos"}, {"sale", "sail"}, {"high", "hi"}, {"four", "for", "4"}, {"prize", "prise", "pries"}, {"right", "write"}, {"rained", "reigned"}, {"cheap", "cheep"}, {"beach", "beech"}, {"jeans", "genes", "gene"}, {"ball", "bawl"}, {"thirty", "30"}, {"cash", "cache"}, {"rest", "wrest"}, {"piece", "peace"}, {"meat", "meet"}, {"road", "rode"}, {"programme", "program"}, {"whole", "hole"}, {"build", "billed"}, {"sweet", "suite"}, {"floor", "flaw"}, {"tea", "t"}, {"practise", "practice"}, {"nose", "knows"}, {"new", "knew"}, {"day", "dei"}, {"key", "quay"}, {"teaches", "teachers"}, {"watches", "watchers"}, {"neighbour", "neighbor"}, {"grandparents", "grandparent's"}, {"parents", "parent's"}, {"apologise", "apologize"}, {"realise", "realize"}, {"realised", "realized"}, {"neighbourhood", "neighborhood"}, {"flu", "flew"}, {"course", "coarse"}, {"steak", "stake"}, {"lock", "loch", "locke"}, {"didn't use to play", "didn't used to play"}, {"sixteen", "16"}, {"thirteen", "13"}, {"eighteen", "18"}, {"sixty", "60"}, {"eighty", "80"}, {"two pounds fifty", "£2.50", "2 pounds 50"}, {"three pounds fifteen", "£3.15", "3 pounds 15"}, {"six pounds eighty", "£6.80", "6 pounds 80"}, {"four pounds nineteen", "£4.19", "4 pounds 19"}, {"flavour", "flavor"}, {"raw", "roar"}, {"sauce", "source"}, {"caught", "court"}, {"beat", "beet"}, {"queue", "cue", "q"}, {"waste", "waist"}, {"plain", "plane"}, {"i'm going to pack", "i'm gonna pack"}, {"we're going to fly", "we're gonna fly"}, {"she's going to stay", "she's gonna stay"}, {"they weren't sold", "they werent sold"}, {"i'll call you", "i will call you"}, {"I'd help", "I would help"}, {"fare", "fair"}, {"route", "root"}, {"heal", "heel", "he'll"}, {"wave", "waive"}, {"warn", "worn"}, {"boss", "bos"}, {"turn up", "turnip"}, {"sports centre", "sports center"}, {"feed", "fede"}, {"review", "revue"}, {"to record", "2 record"}, {"to present", "2 present"}, {"to increase", "2 increase"}, {"to interview", "2 interview"}, {"to report", "2 report"}, {"to review", "2 review"}, {"nor do I", "nor do eye"}, {"advertisement", "advertizement"}, {"humid", "humed"}, {"harbour", "harbor"}, {"fifty per cent", "50", "50 percent"}, {"ten per cent", "10", "10 percent"}, {"nineteen ninety", "1990"}, {"twenty ten", "2010", "2010s"}, {"twenty twenty-five", "2025"}, {"two point five", "2.5"}, {"six point three", "6.3"}, {"two thirds", "2/3", "two-thirds"}, {"three quarters", "3/4", "3 quarters"}, {"a half", "1/2"}, {"a third", "1/3"}, {"a quarter", "1/4"}, {"four books", "4 books", "for books"}, {"four o'clock", "4 o'clock", "4:00"}, {"in favour of", "in favor of"}, {"main", "mane", "maine"}, {"rose", "rows"}, {"link", "linc"}, {"reach", "reech"}, {"fewer", "fuer"}, {"forty", "40"}, {"ninety", "90"}, {"theatre", "theater"}, {"thousand", "1000"}, {"catalogue", "catalog"}, {"jewellery", "jewelry"}, {"aluminium", "aluminum"}, {"organise", "organize"}, {"behaviour", "behavior"}]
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
        import onnx, torch, panphon.distance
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
        self.parakeet, self.whisper = recognisers()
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
        level = loudness(a)
        # The timings can run a little behind the sound, so the word starts at the quietest point near its timing.
        t = int(start) // STEP
        lo, hi = max(0, t - 60), max(1, t + 4)
        x = lo + int(np.argmin(level[lo:hi]))
        top = level[x:].max()
        end = min(len(level) - 1, int(np.where(level > top - SILENCE)[0][-1]) + 12)
        # Skip most of the pause, but keep the quiet beginning of sounds such as "h" and "f".
        x = max(x, x + int(np.argmax(level[x:] > top - PAUSE)) - 10)
        w = a[x * STEP : (end + 1) * STEP].copy()
        w = shorten_breath(w, word)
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
        voiced = np.where(loudness(a) > loudness(a).max() - 10)[0][-1] * STEP // n
        count, last = 0, -99
        for i in range(voiced + 10, len(peak) - 5):
            around = np.median(peak[max(0, i - 15) : i + 16])
            if peak[i] > 4 * around and peak[i] > 0.03 * peak.max():
                if i > last + 5:
                    count += 1
                last = i
        return count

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
        return transcript(recogniser, w16)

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
