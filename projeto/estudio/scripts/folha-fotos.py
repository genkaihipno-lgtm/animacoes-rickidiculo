# junta fotos numa folha: python folha-fotos.py saida.jpg colunas prefixo n t0,t1,... (corta os 28% de baixo com "72")
import sys
from PIL import Image, ImageDraw
out, cols, pre, n = sys.argv[1], int(sys.argv[2]), sys.argv[3], int(sys.argv[4]); ts = sys.argv[5].split(",") if len(sys.argv) > 5 else [str(i) for i in range(n)]
import os
w0 = Image.open(f"{pre}0.jpg").size
ims = [Image.open(f"{pre}{i}.jpg") if os.path.exists(f"{pre}{i}.jpg") else Image.new("RGB", w0) for i in range(n)]; w, h = ims[0].size; h = int(h * 0.72); W = 1900 // cols; H = int(h * W / w); rows = -(-n // cols)
S = Image.new("RGB", (W * cols, H * rows))
for i, im in enumerate(ims):
    S.paste(im.crop((0, 0, w, h)).resize((W, H)), (i % cols * W, i // cols * H)); ImageDraw.Draw(S).text((i % cols * W + 5, i // cols * H + 4), ts[i], fill="yellow", stroke_width=2, stroke_fill="black")
S.save(out, quality=90)
