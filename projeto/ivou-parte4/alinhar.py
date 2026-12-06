# Marca o tempo de cada palavra da narração (faster-whisper) e troca o texto pelo do roteiro
# (o whisper às vezes escreve "para" no lugar de "pra", "2013" no lugar de "dois mil e treze" etc.).
# Antes: ffmpeg -i narracao.mp3 -ac 1 -ar 16000 voice16k.wav
# Saída: words.json no formato do estúdio ([{text, start, end}]) e narracao_palavras.json (bruto).
import json, re, sys, difflib
from pathlib import Path
from faster_whisper import WhisperModel

AQUI = Path(__file__).parent
DEST = AQUI.parent / "estudio" / "src" / "videos" / "ivou4" / "words.json"

model = WhisperModel("small", device="cpu", compute_type="int8")
from scipy.io import wavfile
sr, pcm = wavfile.read(str(AQUI / "voice16k.wav"))
segs, _ = model.transcribe((pcm.astype("float32") / 32768.0), language="pt", word_timestamps=True, beam_size=5)
raw = []
for s in segs:
    for w in s.words:
        raw.append({"text": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
(AQUI / "narracao_palavras.json").write_text(json.dumps(raw, ensure_ascii=False, indent=1), encoding="utf-8")

norm = lambda t: re.sub(r"[^\wà-ú]", "", t.lower())
script = (AQUI / "narracao_texto.txt").read_text(encoding="utf-8").split()
A = [norm(w["text"]) for w in raw]
B = [norm(w) for w in script]
out = []
sm = difflib.SequenceMatcher(a=A, b=B, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            out.append({"text": script[j1 + k], "start": raw[i1 + k]["start"], "end": raw[i1 + k]["end"]})
    elif j2 > j1:
        # palavras do roteiro que o whisper ouviu diferente: divide o tempo do trecho entre elas
        if i2 > i1:
            t0, t1 = raw[i1]["start"], raw[i2 - 1]["end"]
        else:
            t0 = out[-1]["end"] if out else 0.0
            t1 = raw[i1]["start"] if i1 < len(raw) else t0 + 0.3 * (j2 - j1)
        n = j2 - j1
        for k in range(n):
            out.append({"text": script[j1 + k], "start": round(t0 + (t1 - t0) * k / n, 2), "end": round(t0 + (t1 - t0) * (k + 1) / n, 2)})
        print("trecho ajustado:", " ".join(script[j1:j2]), "<-", " ".join(w["text"] for w in raw[i1:i2]))
DEST.parent.mkdir(parents=True, exist_ok=True)
DEST.write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding="utf-8")
print(len(out), "palavras; fim", out[-1]["end"])
