# Troca na narração original o trecho "Mas o espião... desculpa." pelo regravado ("Senha nova" soava como "Sem a nova").
import json, subprocess, numpy as np
R = 48000
def ler(a): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",a,"-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True).stdout,dtype=np.float32).copy()
x, n = ler("narracao_original.mp3"), ler("narracao_trecho.mp3")
w = json.load(open("narracao_palavras.json", encoding="utf8"))
t = [p["text"].lower().strip(".,") for p in w]
k = next(i for i in range(len(t)) if t[i:i+3] == ["mas","o","espião"]); f = next(i for i in range(k, len(t)) if t[i] == "desculpa")
def vale(a, b):  # ponto mais quieto do intervalo
    s = x[int(a*R):int(b*R)]; e = np.convolve(s**2, np.ones(2400)/2400, "same"); return int(a*R) + int(e.argmin())
a, b = vale(w[k-1]["end"]-.15, w[k]["start"]+.15), vale(w[f]["end"]-.15, w[f+1]["start"]+.15)
on = np.where(np.abs(n) > .012)[0]; n = n[max(0,on[0]-int(.06*R)): on[-1]+int(.1*R)]
rms = lambda s: np.sqrt(np.mean(s[np.abs(s) > .02]**2))
n *= rms(x[a:b]) / rms(n); n = np.clip(n, -.95, .95); d = int(.01*R)
for s in (n,): s[:d] *= np.linspace(0,1,d); s[-d:] *= np.linspace(1,0,d)
A, B = x[:a].copy(), x[b:].copy(); A[-d:] *= np.linspace(1,0,d); B[:d] *= np.linspace(0,1,d)
z = np.zeros(int(.22*R), np.float32); y = np.concatenate([A, z, n, z, B]).astype(np.float32)
print("troca", a/R, b/R, "novo total", len(y)/R)
subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar",str(R),"-ac","1","-i","-","-b:a","192k","narracao.mp3"], input=y.tobytes(), check=True)
