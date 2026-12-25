"""The breath that the voice model adds after a last sound like "p", "t" or "ch"."""
import re

import numpy as np

SR = 24000
STEP = SR // 200


def loudness(a):
    """Loudness in dB, every 5 ms."""
    return 20 * np.log10(np.sqrt(np.convolve(a**2, np.ones(STEP * 3) / (STEP * 3), "same")[::STEP].clip(0)) + 1e-6)


def shorten_breath(a, word):
    """After a last sound like "p" or "ch" the voice model breathes out for so long that "cheap" can sound like "cheapy"."""
    last = word.rstrip()[-1]
    level = loudness(a)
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
        hiss = loudness(np.diff(a, n=3, prepend=[0, 0, 0]))
        hiss[: max(0, int(np.where(level > level.max() - 10)[0][-1]) - 20)] = -99
        hold = int(np.where(hiss > hiss.max() - 12)[0][-1])
    else:
        return a
    t = np.arange(len(a)) / SR - hold * STEP / SR
    return a * 10 ** (-np.clip(t, 0, None) * 400 / 20).astype(np.float32)


def shorten_last_breath(samples, sr, phonemes):
    """The same for a sentence, in its last word only: "What shall we eat?" was heard as "What shall we eat, ta?"."""
    last = re.sub(r"[^\w]", "", phonemes)[-1:]
    n = min(len(samples), int(0.7 * SR))
    if sr != SR or last not in tuple("ptk\u0283\u02a7") or not samples[-n:].any():
        return samples
    return np.concatenate([samples[:-n], shorten_breath(samples[-n:], last.replace("\u02a7", "\u0283"))])
