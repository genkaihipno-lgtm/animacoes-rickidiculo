# Desenha o SVG da sonda (travas_cena.mjs --foto) por cima da foto, para conferir se as cabeças e caixas batem.
# Uso: python scripts/sobrepor.py <foto> <svg> [saida.jpg]   (precisa do cairosvg OU do chromium para converter o SVG)
import sys, re
from PIL import Image, ImageDraw
foto, svg = sys.argv[1], sys.argv[2]
out = sys.argv[3] if len(sys.argv) > 3 else svg.replace(".svg", ".jpg")
im = Image.open(foto).convert("RGB"); k = im.width / 1080
d = ImageDraw.Draw(im)
s = open(svg).read()
for cx, cy, r, c in re.findall(r'<circle cx="([-\d.e]+)" cy="([-\d.e]+)" r="([-\d.e]+)" fill="none" stroke="(#\w+)"', s):
    cx, cy, r = float(cx) * k, float(cy) * k, float(r) * k
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=c, width=3)
for x, y, w, h, c in re.findall(r'<rect x="([-\d.e]+)" y="([-\d.e]+)" width="([-\d.e]+)" height="([-\d.e]+)" fill="none" stroke="(#\w+)"', s):
    x, y, w, h = (float(v) * k for v in (x, y, w, h))
    d.rectangle([x, y, x + w, y + h], outline=c, width=3)
im.save(out, quality=85); print(out)
