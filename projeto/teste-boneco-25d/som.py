# Sons dos testes 2.5D: `python som.py` = Ivou (7,5 s, mix.wav); `python som.py dupla` = Davi e Ivou (8 s, mix-dupla.wav), 
# sintetizados aqui, no quadro exato de cada movimento. Rodar em projeto/teste-boneco-25d.
import os, sys
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "estudio", "audio"))
from dsp import SR, ns, rng, lp, bp, pan, place, fades, make_ir, convolve_st, integrated, colored, norm_to, true_peak, write_wav
import sfx_gen as G

DUPLA = "dupla" in sys.argv; DUR = 8.0 if DUPLA else 7.5
N = ns(DUR); seco, molhado = np.zeros((2, N)), np.zeros((2, N)); r = rng(2525)
F_PET = 188  # quadro do peteleco (dupla25Cena.ts)
def ev(x, f, lufs, p=0.0, rev=0.2):
    y = norm_to(pan(x, p) if np.ndim(x) == 1 else x, lufs); place(seco, y, f / 30); place(molhado, y, f / 30, rev)
def t_(d): return np.arange(ns(d)) / SR
def grave(f0, d, rel, clique):
    t = t_(d); return fades(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2.2 * np.exp(-t / 0.025))) / SR) * np.exp(-t / rel) + clique * lp(colored(len(t), r, 0.2), 2500) * np.exp(-t / 0.018), 0.001, 0.05)
def pano(d=0.16):  # camisa mexendo
    t = t_(d); return fades(bp(colored(len(t), r, 0.4), 700, 4200) * np.sin(np.pi * t / d) ** 2, 0.005, 0.02)

ar = G.breeze(DUR, r, 1.0); place(seco, norm_to(pan(ar, 0) if np.ndim(ar) == 1 else ar, -38), 0)
if DUPLA:
    for i, f in enumerate((26, 35, 43, 52, 59, 68, 74, 82)): ev(G.stroll_step(r, 0.3), f, -28 + i % 2, [-0.1, 0.1][i % 2])  # chinelo arrastando
    ev(pano(0.5), 18, -31); ev(pano(0.4), 54, -32); ev(G.stroll_step(r, 0.4), 104, -27, -0.2)
    ev(G.whoosh(0.5, r, 0.6), 90, -22, 0.6); ev(grave(80, 0.35, 0.08, 1.0), 104, -16, 0.35); ev(G.stroll_step(r, 1.0), 104, -20, 0.35)  # o Ivou cai
    ev(pano(0.2), 117, -27, -0.3); ev(G.whoosh(0.2, r, 0.6, 500, 3200), 121, -14, 0.1)  # desvia e o soco passa
    d = 1.75; t = t_(d); u = t / d                                                       # câmera lenta: o tom despenca, sopro grave girando, e sobe de volta
    f0 = 46 + 150 * np.exp(-t / 0.12) + 60 * np.clip((u - 0.85) / 0.15, 0, 1) ** 2
    s = np.sin(2 * np.pi * np.cumsum(f0) / SR) * (0.35 + 0.65 * np.exp(-t / 0.25)) + 0.5 * bp(colored(len(t), r, 0.7), 120, 900) * (0.5 + 0.5 * np.sin(np.pi * u))
    s = fades(s, 0.005, 0.15); p = 0.7 * np.sin(np.pi * 2 * (u - 0.5) * 0.5)
    ev(np.stack([s * np.sqrt((1 - p) / 2), s * np.sqrt((1 + p) / 2)]), 126, -17, 0, 0.35)
    for f in (136, 148, 160): ev(grave(58, 0.3, 0.09, 0.1), f, -20)                      # coração
    ev(G.whoosh(0.25, r, 0.7, 400, 2400), 170, -20, -0.1); ev(G.clink(r, 1400, 0.15), 179, -29)  # volta ao normal, a mão de metal encosta
    ev(G.clink(r, 1900, 0.35), F_PET, -14, 0, 0.3); ev(grave(150, 0.25, 0.05, 1.3), F_PET, -13, 0, 0.3)  # PLIM: peteleco
    for f in (193, 198, 203): ev(G.stroll_step(r, 0.8), f, -23, 0.3)                     # cambaleia
    for f in (205, 210, 215): ev(G.stroll_step(r, 0.3), f, -28, -0.1)
    ev(pano(0.25), 209, -29)
else:
    for i, f in enumerate((37, 46, 56, 65, 74, 83, 90, 96)): ev(G.stroll_step(r, 0.5), f, -25 + i % 2, [-0.1, 0.1][i % 2])
    ev(pano(0.4), 32, -32); ev(pano(0.4), 58, -32); ev(pano(), 96, -27); ev(pano(), 100, -26)      # vira, sobe a guarda
    ev(G.stroll_step(r, 0.9), 118, -22); ev(pano(0.2), 115, -27)                                     # agacha
    ev(grave(90, 0.25, 0.06, 0.8), 123, -21); ev(G.whoosh(0.5, r, 0.45), 123, -16, 0.1)              # salta girando
    ev(grave(70, 0.4, 0.09, 1.0), 137, -17); ev(G.stroll_step(r, 1.0), 137, -20)                     # cai
    ev(G.whoosh(0.22, r, 0.7, 500, 3200), 141, -15, -0.2)                                            # o braço sai
    ev(grave(50, 1.1, 0.32, 1.2), 146, -9.5, 0, 0.35)                                                # soco na câmera
    t = t_(0.25); ev(fades(np.tanh(3 * bp(colored(len(t), r, 0.5), 180, 2600)) * np.exp(-t / 0.05), 0.001, 0.03), 146, -12)
    ev(pano(0.25), 169, -26)
    for f in (189, 192, 195, 198): ev(G.whoosh(0.12, r, 0.5, 400, 1800), f, -27, -0.15)              # sacode a mão
    ev(pano(0.2), 208, -29)

x = seco + 0.45 * convolve_st(molhado, make_ir(0.8, 5, early=[(0.045, 0.5, -0.5), (0.08, 0.35, 0.6)], density_lp=4500))
x *= 10 ** ((-17 - integrated(x)) / 20); teto = 10 ** (-3 / 20); jan = ns(0.004)
env = np.maximum.reduce([np.roll(np.abs(x).max(0), k) for k in range(-jan, jan + 1, 8)])
k = np.hanning(jan * 2 + 1); g = np.convolve(np.minimum(1, teto / np.maximum(env, 1e-9)), k / k.sum(), "same")
x = lp(np.clip(x * g, -teto, teto), 17000); x[:, -ns(0.3):] *= np.linspace(1, 0, ns(0.3))
write_wav(os.path.join(AQUI, "mix-dupla.wav" if DUPLA else "mix.wav"), x); print("LUFS", round(integrated(x), 1), "pico", round(true_peak(x), 1))
