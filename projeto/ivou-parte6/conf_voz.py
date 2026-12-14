# confere a voz dentro da mix: transcreve e compara com as palavras da legenda (já com as folgas)
import json, re, unicodedata, difflib
from scipy.io import wavfile  # antes: ffmpeg -i mix.wav -ac 1 -ar 16000 mix.16k.wav
from faster_whisper import WhisperModel
F=[(0,0),(56.25,7),(58.25,8.2),(95.2,14.2),(111.3,18.5)]
n=lambda s: re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode())
L=[(n(w["text"]), w["start"]+[f for a,f in F if w["start"]>=a][-1]) for w in json.load(open("../estudio/src/videos/ivou6/words.json",encoding="utf8"))]
segs,_=WhisperModel("small",device="cpu",compute_type="int8").transcribe(wavfile.read("mix.16k.wav")[1].astype("float32")/32768,language="pt",word_timestamps=True)
O=[(n(w.word),w.start) for s in segs for w in s.words]
m=difflib.SequenceMatcher(None,[a for a,_ in L],[a for a,_ in O],autojunk=False)
d=[O[b+i][1]-L[a+i][1] for a,b,k in m.get_matching_blocks() for i in range(k)]
print("palavras iguais",len(d),"de",len(L),"| atraso medio %.2f, pior %.2f"%(sum(d)/len(d),max(map(abs,d))))
for t,i1,i2,j1,j2 in m.get_opcodes():
    if t!="equal": print(round(L[min(i1,len(L)-1)][1],1),[a for a,_ in L[i1:i2]],"->",[a for a,_ in O[j1:j2]])
