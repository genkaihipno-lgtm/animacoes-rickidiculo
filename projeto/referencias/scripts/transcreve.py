# Transcreve a narração com tempo por palavra. Uso: python -I transcreve.py <video> <saida.json>
import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
import subprocess, numpy as np  # o PyAV instalado não bate com o faster-whisper: decodifica pelo ffmpeg
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
segs, info = m.transcribe(np.frombuffer(raw, np.float32), word_timestamps=True, vad_filter=True)
out = {"lingua": info.language, "segmentos": []}
for s in segs:
    out["segmentos"].append({"ini": round(s.start, 2), "fim": round(s.end, 2), "texto": s.text.strip(),
                             "palavras": [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for w in (s.words or [])]})
json.dump(out, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(sys.argv[1], info.language, len(out["segmentos"]))
