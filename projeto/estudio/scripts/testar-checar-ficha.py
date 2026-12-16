# TESTE DAS CHECAGENS DE CÂMERA, MONTAGEM E TEXTO do checar-ficha.py (16/12/2026).
# Monta duas fichas de mentira com os bonecos parados de uma ficha real: uma LIMPA e uma com um erro plantado de cada tipo,
# roda o checar-ficha.py nas duas e confere: na limpa nenhum código novo aparece; na errada cada código aparece no tempo certo.
#   python scripts/testar-checar-ficha.py out/t25/ficha.json
import json, math, os, subprocess, sys, tempfile
import numpy as np

base = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "out/t25/ficha.json", encoding="utf8"))
atores = base["quadros"][-1]["atores"]
for a in atores: a.pop("desenho", None)
pA, pB = (np.array(a["ossos"]["peito"]) for a in atores[:2])
M = (pA + pB) / 2
W, H, FPS = 1080, 1920, 60

def cam(pos, look, fov=45, roll=0.0):
    c = {"pos": [float(v) for v in pos], "look": [float(v) for v in look], "fov": fov}
    if roll: c["roll"] = roll
    return c
def orbita(ang, dist=2.4, alvo=M, alt=0.15, fov=45):  # câmera em volta do alvo; ang 0 = do lado da frente (z maior)
    return cam([alvo[0] + dist * math.sin(math.radians(ang)), alvo[1] + alt, alvo[2] + dist * math.cos(math.radians(ang))], alvo, fov)
def proj(c, p):
    o = np.array(c["pos"]); f = np.array(c["look"]) - o; f /= np.linalg.norm(f); r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f)
    v = np.array(p) - o; z = v @ f; k = (H / 2) / math.tan(math.radians(c["fov"]) / 2)
    return W / 2 + (v @ r) / z * k, H / 2 - (v @ u) / z * k

def ficha(planos, textos=(), fonte=None):
    """planos: lista de (quadros, função i_local -> cam); textos: (de, ate, texto, x, y, w, h)"""
    Q, cortes, t = [], [], 0
    for n, fc in planos:
        if t: cortes.append(t / FPS)
        for k in range(n):
            Q.append({"q": t, "t": t / FPS, "cam": fc(k), "atores": atores, "objetos": {}, "textos": []}); t += 1
    for de, ate, txt, x, y, w, h in textos:
        for i in range(de, min(ate, t)): Q[i]["textos"].append({"texto": txt, "x": x, "y": y, "w": w, "h": h})
    return {"nome": "teste", "fps": FPS, "W": W, "H": H, "quadros": Q, "caixas": [], "eventos": [], "cortes": cortes, "fonte": fonte,
            "pisoDo": base["pisoDo"]}

def roda(f):
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "f.json"); json.dump(f, open(p, "w", encoding="utf8"))
        out = subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), "checar-ficha.py"), p], capture_output=True, text=True, encoding="utf8", env={**os.environ, "PYTHONIOENCODING": "utf-8"}).stdout
    return [l for l in out.splitlines() if l[:4] in ("CAM-", "MONT", "TXT-")]

NOVOS = ("CAM-", "MONT-", "TXT-")
falhas = 0
def confere(nome, linhas, esperado):
    global falhas
    achou = {}
    for l in linhas: achou.setdefault(l.split()[0], []).append(float(l.split()[1].rstrip("s")))
    for cod, t in esperado:
        ok = cod in achou and (t is None or any(abs(x - t) < 0.1 for x in achou[cod]))
        print(f"  {'ok ' if ok else 'FALHOU'} {cod} {'' if t is None else f'em {t:.2f} s'}"); falhas += not ok
    extra = sorted(set(achou) - {c for c, _ in esperado})
    if extra: print(f"  FALHOU: códigos a mais: {extra}"); falhas += 1; print("\n".join("    " + l[:150] for l in linhas if l.split()[0] in extra))

# 1) LIMPA: planos de tamanhos diferentes, ângulos bem diferentes, câmera com ease, texto bem posto e com tempo de leitura
lento = lambda a0, a1, n: (lambda k: orbita(a0 + (a1 - a0) * (0.5 - 0.5 * math.cos(math.pi * k / (n - 1)))))
cA = orbita(0); hx, hy = proj(cA, atores[0]["ossos"]["cabeca"])
limpa = ficha([(150, lento(-5, 5, 150)), (90, lambda k: orbita(40, 1.6, pA, fov=35)), (240, lambda k: orbita(-10)), (60, lambda k: orbita(-50, 1.5, pB, fov=35)), (180, lambda k: orbita(5))],
              textos=[(20, 160, "O Ivou achou o celular", 160, 330, 700, 90), (250, 380, "Mas...", 380, 330, 300, 90)])
print("LIMPA (nenhum código novo):"); confere("limpa", roda(limpa), [])

# 2) COM ERROS plantados
with tempfile.TemporaryDirectory() as fonte:
    open(os.path.join(fonte, "cena.ts"), "w").write("const tremor = Math.random() * 4;\n")
    robo = lambda k: cam(M + np.array([-0.3 + 0.6 * k / 239, 0.15, 2.4]), M + np.array([-0.3 + 0.6 * k / 239, 0, 0]))  # 0,15 m/s, devagar
    errada = ficha([
        (120, lambda k: orbita(0)),                     # 0-119
        (4, lambda k: orbita(60, 1.6, pA)),            # 120-123 flash (MONT-FLASH em 2,00 s)
        (120, lambda k: orbita(0)),                     # 124-243
        (120, lambda k: orbita(8)),                     # 244-363 jump: 8° e mesmo tamanho (MONT-JUMP em 4,07 s)
        (120, lambda k: orbita(180)),                   # 364-483 do outro lado da linha (MONT-180 em 6,07 s)
        (240, robo),                                    # 484-723 câmera andando reto em velocidade constante (CAM-ROBO em 8,07 s)
        (120, lambda k: {**orbita(0), "roll": math.radians(2)}),  # 724-843 horizonte torto (CAM-HORIZONTE em 12,07 s)
    ], textos=[(10, 100, "fora da zona", 160, 60, 500, 90),                          # TXT-ZONA em 0,17 s
               (130, 150, "texto rapido demais para ler", 160, 330, 700, 90),     # TXT-TEMPO em 2,17 s
               (153, 260, "outro", 160, 330, 300, 90),                            # intervalo de 2 q (TXT-TEMPO aviso em 2,55 s)
               (160, 230, "na cara", int(hx - 150), int(hy - 40), 300, 80)],   # TXT-COLISAO em 2,67 s (plano com orbita(0))
        fonte=fonte)
    print("COM ERROS:")
    confere("errada", roda(errada), [("MONT-FLASH", 2.00), ("MONT-JUMP", 4.07), ("MONT-180", 6.07), ("CAM-ROBO", None), ("CAM-HORIZONTE", 12.07),
                                     ("TXT-ZONA", 0.17), ("TXT-TEMPO", 2.17), ("TXT-TEMPO", 2.55), ("TXT-COLISAO", 2.67), ("CAM-RANDOM", None)])
# 3) RITMO E CÂMERA: 6 planos iguais (MONT-RITMO), câmera sempre girando (CAM-SEMPRE), um giro rápido (CAM-JUDDER) e um que arranca de repente (CAM-TRANCO)
def pan(ang, graus):  # câmera parada em orbita(ang), olhando girada 'graus' para o lado
    c = orbita(ang); o = np.array(c["pos"]); v = M - o; a = math.radians(graus)
    v2 = np.array([v[0] * math.cos(a) - v[2] * math.sin(a), v[1], v[0] * math.sin(a) + v[2] * math.cos(a)]); return cam(o, o + v2)
ritmo = ficha([(120, lambda k: pan(0, 0.08 * k)), (120, lambda k: pan(60, -0.08 * k)), (120, lambda k: pan(0, 1.2 * k)),
               (120, lambda k: pan(60, 0.08 * k)), (120, lambda k: pan(0, 0 if k < 60 else 0.1 * (k - 60))), (120, lambda k: pan(60, -0.08 * k))])
print("RITMO E CÂMERA:")
confere("ritmo", roda(ritmo), [("MONT-RITMO", 0.0), ("CAM-SEMPRE", None), ("CAM-JUDDER", None), ("CAM-TRANCO", 9.0)])
print("TUDO CERTO" if not falhas else f"{falhas} FALHA(S)"); sys.exit(1 if falhas else 0)
