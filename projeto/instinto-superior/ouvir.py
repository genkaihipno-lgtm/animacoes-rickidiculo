import json,sys
from faster_whisper import WhisperModel
from scipy.io import wavfile
m=WhisperModel("small",device="cpu",compute_type="int8")
for f in ("mario","vo"):
    sr,p=wavfile.read(f+".16k.wav")
    s,_=m.transcribe(p.astype("float32")/32768,language="pt",word_timestamps=True,beam_size=5)
    r=[{"text":w.word.strip(),"start":round(w.start,2),"end":round(w.end,2)} for x in s for w in x.words]
    json.dump(r,open(f+"_palavras.json","w",encoding="utf8"),ensure_ascii=False)
    print(" ".join(f"{w['text']}@{w['start']}" for w in r))
