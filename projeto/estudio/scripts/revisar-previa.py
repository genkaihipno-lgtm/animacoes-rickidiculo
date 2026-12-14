# Folha de revisão de um vídeo (ou dos blocos da prévia): python scripts/revisar-previa.py saida.jpg de ate passo colunas video-ou-pasta [quadros-por-bloco fps-do-bloco]
# Com uma pasta, os blocos p_0000.mp4, p_0600.mp4... são lidos direto (nome = quadro do projeto a 60 por segundo).
import subprocess, sys, os, glob, io
from PIL import Image, ImageDraw, ImageFont
out, de, ate, passo, cols, alvo = sys.argv[1], *map(float, sys.argv[2:5]), int(sys.argv[5]), sys.argv[6]
F = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 20); ims = []; t = de
while t < ate - 1e-6:
    arq, s = alvo, t
    if os.path.isdir(alvo):
        ini = [int(os.path.basename(p)[2:-4]) for p in glob.glob(os.path.join(alvo, "p_*.mp4")) if "tmp" not in p]
        a = max(i for i in ini if i <= t * 60 + 1e-6); arq, s = os.path.join(alvo, f"p_{a:04d}.mp4"), t - a / 60
    b = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{s:.3f}", "-i", arq, "-frames:v", "1", "-vf", "scale=234:-2", "-f", "image2pipe", "-c:v", "mjpeg", "-"], capture_output=True).stdout
    if b:
        im = Image.open(io.BytesIO(b)).convert("RGB"); ImageDraw.Draw(im).text((5, 4), f"{t:.2f}", font=F, fill="#ffe600", stroke_width=3, stroke_fill="black"); ims.append(im)
    t += passo
w, h = ims[0].size; S = Image.new("RGB", (w * cols, h * -(-len(ims) // cols)))
for i, im in enumerate(ims): S.paste(im, (i % cols * w, i // cols * h))
S.save(out, quality=85)
