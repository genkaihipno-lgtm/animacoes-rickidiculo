# Revisão do vídeo final: folhas com 1 quadro a cada 2 s, o último quadro de cada plano, quadros pretos/congelados e volume.
# Rodar em projeto/ivou-parte4 depois do juntar.py.
import subprocess, os, glob, re
V = "ivou_parte4_cara_de_paisagem.mp4"
os.makedirs("qa", exist_ok=True)
for f in glob.glob("qa/*.jpg"): os.remove(f)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-vf", "fps=1/2,scale=270:-1,tile=7x4:padding=4", "qa/folha_%02d.jpg"], check=True)
# último quadro de cada plano (onde o "creep" mais aperta e corta gente na borda)
FIM = [3.3, 5.75, 12.45, 17.4, 29.9, 33.6, 37.4, 43.9, 51.0, 56.1, 61.3, 70.3, 80.3, 86.7, 95.6, 100.6, 104.9, 112.0, 121.0, 127.3, 132.5, 136.9, 142.9, 147.3, 151.9, 159.0, 168.0]
sel = "+".join(f"eq(n\\,{round(t * 30) - 2})" for t in FIM)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-vf", f"select='{sel}',scale=270:-1,tile=7x4:padding=4", "-fps_mode", "vfr", "qa/fim_planos.jpg"], check=True)
r = subprocess.run(["ffmpeg", "-v", "info", "-i", V, "-vf", "blackdetect=d=0.2:pix_th=0.06,freezedetect=n=0.002:d=1.5", "-af", "ebur128=peak=true",
                    "-f", "null", "-"], capture_output=True, text=True).stderr
for l in r.splitlines():
    if "black_start" in l or "freeze_start" in l or "freeze_duration" in l: print(l.strip())
m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)
print("loudness integrada", m[-1] if m else "?", "LUFS | pico", p[-1] if p else "?", "dBFS")
print(sorted(glob.glob("qa/*.jpg")))
