"""Two speech recognisers that check recordings: Whisper small.en and Parakeet, both from
https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models. WHISPER_DIR and PARAKEET_DIR say where they are."""
import os

import numpy as np

THREADS = int(os.environ.get("THREADS", 4))


def recognisers():
    """Parakeet, then Whisper."""
    import sherpa_onnx

    w, p = os.environ["WHISPER_DIR"], os.environ["PARAKEET_DIR"]
    whisper = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f"{w}/small.en-encoder.int8.onnx", decoder=f"{w}/small.en-decoder.int8.onnx", tokens=f"{w}/small.en-tokens.txt", num_threads=THREADS)
    parakeet = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{p}/encoder.int8.onnx", decoder=f"{p}/decoder.int8.onnx", joiner=f"{p}/joiner.int8.onnx", tokens=f"{p}/tokens.txt", num_threads=THREADS, model_type="nemo_transducer")
    return parakeet, whisper


def transcript(recogniser, w16):
    """What a recogniser hears in a clip at 16 kHz."""
    s = recogniser.create_stream()
    s.accept_waveform(16000, np.concatenate([np.zeros(6400, np.float32), w16, np.zeros(9600, np.float32)]))
    recogniser.decode_stream(s)
    return s.result.text.strip()
