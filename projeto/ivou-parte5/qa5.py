# Revisão do vídeo final: folhas com 1 quadro a cada 2 s, o último quadro de cada plano, quadros pretos/congelados e volume.
# Rodar em projeto/ivou-parte5 depois do juntar.py.
import subprocess, os, glob, re
V = "ivou_parte5_tapa_olho.mp4"
os.makedirs("qa", exist_ok=True)
for f in glob.glob("qa/*.jpg"): os.remove(f)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-vf", "fps=1/2,scale=270:-1,tile=8x4:padding=4", "qa/folha_%02d.jpg"], check=True)
# último quadro de cada plano (onde o "creep" mais aperta e corta gente na borda)
FIM = [4.74, 6.94, 10.6, 17.72, 21.92, 26.16, 30.6, 34.0, 40.02, 45.46, 50.16, 55.44, 63.0, 68.9, 74.1, 78.64, 89.6, 101.5, 106.06, 114.2, 117.5, 119.64, 127.84, 130.18, 137.32, 141.16, 144.32, 149.06, 157.24, 165.0]
sel = "+".join(f"eq(n\\,{round(t * 30) - 2})" for t in FIM)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-vf", f"select='{sel}',scale=270:-1,tile=8x4:padding=4", "-fps_mode", "vfr", "qa/fim_planos.jpg"], check=True)
r = subprocess.run(["ffmpeg", "-v", "info", "-i", V, "-vf", "blackdetect=d=0.2:pix_th=0.06,freezedetect=n=0.002:d=1.5", "-af", "ebur128=peak=true",
                    "-f", "null", "-"], capture_output=True, text=True).stderr
for l in r.splitlines():
    if "black_start" in l or "freeze_start" in l or "freeze_duration" in l: print(l.strip())
m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r); p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)
print("loudness integrada", m[-1] if m else "?", "LUFS | pico", p[-1] if p else "?", "dBFS")
print(sorted(glob.glob("qa/*.jpg")))
