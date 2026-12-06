# Folha de fotos para o dono aprovar (lições do "O Motor", 06/12/2026):
#  - tudo NUMERADO e grande ("a 7"), para ele apontar sem escrever um parágrafo;
#  - as cenas de RISCO vêm primeiro (mão segurando objeto, pose difícil, personagem novo, lugar com profundidade, efeito);
#  - depois de um conserto, --antes <pasta> mostra SÓ as fotos que mudaram (ele não assiste de novo o que já aprovou).
# Uso: python scripts/folha_de_fotos.py <prefixo das fotos> <saida> [por_folha=12] [--risco 120,300:mão com banana,...]
#                                       [--antes <pasta ou prefixo da rodada anterior>]
#   as fotos são <prefixo><quadro>.jpg (as do bridge-stills.mjs). Sai <saida>_1.jpg, <saida>_2.jpg ... e <saida>.txt (número -> quadro).
import sys, glob, os, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont

args = sys.argv[1:]
def opt(name):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return None
risco_s, antes = opt("--risco"), opt("--antes")
prefix, out = args[0], args[1]
per = int(args[2]) if len(args) > 2 else 12
quadro = lambda p: int(re.findall(r"(\d+)\.(?:jpg|png)$", p)[0])
files = sorted(glob.glob(prefix + "*.jpg") + glob.glob(prefix + "*.png"), key=quadro)
risco = {}
for item in (risco_s.split(",") if risco_s else []):
    q, _, why = item.partition(":"); risco[int(q)] = why or "risco"

if antes:  # só o que mudou desde a rodada anterior
    base = antes if not os.path.isdir(antes) else os.path.join(antes, "")
    def velho(p):
        q = quadro(p)
        for c in glob.glob(f"{base}*{q}.jpg") + glob.glob(f"{base}*{q}.png"):
            if quadro(c) == q: return c
    keep = []
    for p in files:
        v = velho(p)
        if not v: keep.append(p); continue
        a = np.asarray(Image.open(p).convert("RGB").resize((180, 320)), np.int16)
        b = np.asarray(Image.open(v).convert("RGB").resize((180, 320)), np.int16)
        if (np.abs(a - b).max(-1) > 12).mean() > 0.002: keep.append(p)
    print(f"mudaram {len(keep)} de {len(files)} fotos")
    files = keep
files = [p for p in files if quadro(p) in risco] + [p for p in files if quadro(p) not in risco]  # risco primeiro
if not files: print("nada mudou: nenhuma folha"); sys.exit(0)

def fonte(n):
    for f in ("arialbd.ttf", "DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(f, n)
        except Exception: pass
    return ImageFont.load_default()
cols, lista = 6, []
for n in range(0, len(files), per):
    part = files[n:n + per]
    ims = [Image.open(p).convert("RGB") for p in part]
    w, h = ims[0].size
    rows = (len(ims) + cols - 1) // cols
    big, small = fonte(max(28, w // 5)), fonte(max(16, w // 14))
    sheet = Image.new("RGB", (cols * w, rows * h), "#222")
    d = ImageDraw.Draw(sheet)
    for i, (p, im) in enumerate(zip(part, ims)):
        x, y, num, q = (i % cols) * w, (i // cols) * h, n + i + 1, quadro(p)
        sheet.paste(im.resize((w, h)), (x, y))
        cor = "#ff3b30" if q in risco else "#ffd400"
        d.rounded_rectangle([x + 8, y + 8, x + 8 + w // 3.2, y + 8 + w // 4.2], 12, fill="#111")
        d.text((x + 16, y + 6), str(num), fill=cor, font=big)
        d.text((x + 10, y + h - w // 11), f"quadro {q}  ({q / 30:.1f} s)", fill=cor, font=small, stroke_width=3, stroke_fill="#111")
        if q in risco:
            d.rectangle([x, y + h - w // 5.2, x + w, y + h - w // 9.5], fill="#ff3b30")
            d.text((x + 10, y + h - w // 5.4), f"RISCO: {risco[q]}"[:28], fill="#ffffff", font=small)
        lista.append(f"{num}\tquadro {q}\t{q / 30:.1f} s" + (f"\tRISCO: {risco[q]}" if q in risco else ""))
    name = f"{out}_{n // per + 1}.jpg"
    sheet.save(name, quality=85)
    print("folha", name, sheet.size)
open(f"{out}.txt", "w", encoding="utf-8").write("\n".join(lista) + "\n")
print("lista", f"{out}.txt")
