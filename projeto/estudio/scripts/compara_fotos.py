# Compara duas pastas de fotos com o mesmo nome (ex.: antes/ e depois/ do teste_base.mjs).
# Diz, para cada foto, quantos pixels mudaram e a maior diferença; "IGUAL" quando não mudou nada.
# Uso: python scripts/compara_fotos.py <pasta_antes> <pasta_depois> [tolerancia=2]
#   tolerância: diferença por canal (0-255) que ainda conta como igual (o render por software varia 1-2 pontos).
import sys, os
import numpy as np
from PIL import Image

a, b = sys.argv[1], sys.argv[2]
tol = int(sys.argv[3]) if len(sys.argv) > 3 else 2
nomes = sorted(n for n in os.listdir(a) if n.lower().endswith((".png", ".jpg")))
ruins = 0
for n in nomes:
    pb = os.path.join(b, n)
    if not os.path.exists(pb):
        print(f"{n}: FALTA na segunda pasta"); ruins += 1; continue
    x = np.asarray(Image.open(os.path.join(a, n)).convert("RGB"), np.int16)
    y = np.asarray(Image.open(pb).convert("RGB"), np.int16)
    if x.shape != y.shape:
        print(f"{n}: tamanho diferente {x.shape} x {y.shape}"); ruins += 1; continue
    d = np.abs(x - y).max(-1)
    mud = (d > tol).mean() * 100
    if mud == 0: print(f"{n}: IGUAL (maior diferença {d.max()})")
    else:
        ruins += 1
        print(f"{n}: MUDOU {mud:.3f}% dos pixels (maior diferença {d.max()})")
print("RESULTADO:", "tudo igual" if ruins == 0 else f"{ruins} foto(s) diferente(s)")
sys.exit(1 if ruins else 0)
