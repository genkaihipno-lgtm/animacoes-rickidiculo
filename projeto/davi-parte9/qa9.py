# Revisão do vídeo final: folhas com 1 quadro a cada 3 s, quadros pretos/congelados e volume. Rodar em projeto/davi-parte9.
import subprocess, os, glob, re
V = "davi_parte9_sem_limite.mp4"
os.makedirs("qa", exist_ok=True)
for f in glob.glob("qa/*.jpg"): os.remove(f)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-vf", "fps=1/3,scale=270:-1,tile=8x5:padding=4", "qa/folha_%02d.jpg"], check=True)
r = subprocess.run(["ffmpeg", "-v", "info", "-i", V, "-vf", "blackdetect=d=0.2:pix_th=0.06,freezedetect=n=0.002:d=1.5", "-af", "ebur128=peak=true",
                    "-f", "null", "-"], capture_output=True, text=True).stderr
for l in r.splitlines():
    if "black_start" in l or "freeze_start" in l or "freeze_duration" in l: print(l.strip())
m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)
print("loudness integrada", m[-1] if m else "?", "LUFS | pico", p[-1] if p else "?", "dBFS")
print(sorted(glob.glob("qa/folha_*.jpg")))
