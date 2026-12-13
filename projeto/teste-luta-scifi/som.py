# Som da luta sci-fi de teste (12 s): tudo sintetizado aqui (sem baixar nada), no quadro exato de cada golpe.
# Regras do estudo (LUTAS-SCIFI-REF5.md): a carga SOBE de tom, um respiro de quase silêncio antes da pancada, cada
# lutador tem o timbre dele (Ivou = quente e áspero, Davi = vidro e sino) e o fim é silêncio com grilo.
# Rodar em projeto/teste-luta-scifi:  python som.py  -> mix.wav  (python som.py 25 -> mix25.wav)
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "estudio", "audio"))
from dsp import SR, ns, rng, lp, hp, bp, pan, st, place, fades, make_ir, convolve_st, integrated, colored, norm_to, true_peak, write_wav
import sfx_gen as G

DUR = 12.0
N = ns(DUR)
Q = lambda f: f / 30.0
seco, molhado = np.zeros((2, N)), np.zeros((2, N))
r = rng(1212)


def t_(d):
    return np.arange(ns(d)) / SR


def tom(f, d):
    """seno com frequência que varia (f = número ou vetor)"""
    return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, t_(d).shape)) / SR)


def ev(x, f, lufs, p=0.0, rev=0.2):
    """põe o som no quadro f, com volume em LUFS momentâneo, lado p e quanto vai para o eco do campinho"""
    y = norm_to(pan(x, p) if np.ndim(x) == 1 else x, lufs)
    place(seco, y, Q(f)); place(molhado, y, Q(f), rev)


# ---- timbres ------------------------------------------------------------------------------------------------------------------
def grave(f0=52, d=0.7, rel=0.2, clique=0.35):
    t = t_(d)
    return fades(tom(f0 * (1 + 2.2 * np.exp(-t / 0.025)), d) * np.exp(-t / rel) + clique * lp(colored(len(t), r, 0.2), 2500) * np.exp(-t / 0.018), 0.001, 0.05)


def tiro(sobe=1.0):  # dedo do Ivou: "pium" curto
    t = t_(0.28); f = 260 + 1500 * sobe * np.exp(-t / 0.05)
    return fades((np.tanh(2.5 * tom(f, 0.28)) * 0.7 + 0.3 * colored(len(t), r, 0.3)) * np.exp(-t / 0.07), 0.001, 0.02)


def atravessa():  # papel vegetal: sopro que some
    t = t_(0.3)
    return fades(bp(colored(len(t), r, 0.4), 1800, 7000) * np.sin(np.pi * t / 0.3) ** 2, 0.005, 0.02)


def carga(d):  # sobe quase duas oitavas e treme cada vez mais rápido
    t = t_(d); u = t / d; f = 110 * 2 ** (1.9 * u ** 1.5); trem = 1 + 0.35 * np.sin(2 * np.pi * np.cumsum(6 + 22 * u) / SR)
    return fades((np.tanh(1.8 * tom(f, d)) + 0.5 * tom(f * 1.503, d) + 0.35 * tom(f * 4.01, d) * u + 0.3 * u * bp(colored(len(t), r, 0.5), 900, 5000)) * trem * (0.12 + u ** 1.6), 0.02, 0.01)


def raio(d, f0, aspero, vidro=0.0):  # corpo do raio ligado
    t = t_(d); z = colored(len(t), r, 0.7); ond = 1 + 0.06 * np.sin(2 * np.pi * 23 * t)
    x = np.tanh(3 * aspero * (tom(f0 * ond, d) + 0.7 * tom(f0 * 1.5 * ond, d) + 0.4 * tom(f0 * 2.02, d))) + 0.8 * bp(z, 250, 3500) + vidro * (tom(f0 * 8.03, d) + 0.6 * tom(f0 * 12.1, d)) * (0.6 + 0.4 * np.sin(2 * np.pi * 31 * t))
    return fades(x, 0.004, 0.2)


def sino(f, d=0.9, rel=0.25):  # toque no escudo
    t = t_(d)
    return fades(sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t / (rel / (1 + 0.5 * i))) * a for i, (m, a) in enumerate([(1, 1), (2.76, 0.55), (5.4, 0.3), (8.9, 0.15)])) + 0.25 * hp(colored(len(t), r, 0), 3000) * np.exp(-t / 0.01), 0.001, 0.05)


def explosao():
    d = 2.0; t = t_(d)
    return fades(1.2 * tom(44 * (1 + 2.5 * np.exp(-t / 0.04)), d) * np.exp(-t / 0.4) + np.tanh(2 * lp(colored(len(t), r, 0.9), 1400)) * np.exp(-t / 0.35) + 0.5 * hp(colored(len(t), r, 0.3), 2000) * np.exp(-t / 0.06), 0.001, 0.3)


def cacos(d=1.5, n=80):
    x = np.zeros(ns(d))
    for _ in range(n):
        a = ns(min(d - 0.2, abs(r.normal(0.02, 0.35)))); dd = r.uniform(0.04, 0.16); tt = t_(dd)
        c = np.sin(2 * np.pi * r.uniform(1800, 7500) * tt) * np.exp(-tt / (dd / 4)) * r.uniform(0.1, 0.5); x[a:a + len(c)] += c[:len(x) - a]
    return x + np.pad(hp(colored(ns(0.12), r, 0.2), 1500) * np.exp(-t_(0.12) / 0.025), (0, ns(d) - ns(0.12)))


def papelzinho(d=1.4):  # pedacinhos de papel caindo no chão
    x = np.zeros(ns(d))
    for _ in range(46):
        a = ns(r.uniform(0, d - 0.06)); n = ns(0.03); x[a:a + n] += bp(colored(n, r, 0.1), 2500, 9000) * np.hanning(n) * r.uniform(0.2, 1)
    return x


def passo():
    return G.stroll_step(r, 0.5)


def plaft(f=420, d=0.16):  # chinelo
    t = t_(d)
    return fades(bp(colored(len(t), r, 0.2), 500, 4500) * np.exp(-t / 0.022) + 0.8 * tom(f * np.exp(-t / 0.2), d) * np.exp(-t / 0.03), 0.0005, 0.02)


def voo(d, pico, lo=300, hi=2400):
    return G.whoosh(d, r, pico, lo, hi)


# ---- ambiente da noite (para no impacto do vazio e volta sozinho no fim) ---------------------------------------------------------
grilo = st(G.crickets(DUR, r, 4)); brisa = G.breeze(DUR, r, 1.0, 0.2, 700)
t = np.arange(N) / SR
vol = np.interp(t, [0, Q(34), Q(40), Q(84), Q(94), Q(111), Q(118.5), Q(119), Q(138), Q(150), Q(152), Q(222), Q(236), Q(250), Q(281), Q(290), Q(304), Q(312), Q(328), 12], [1, 0.9, 0.25, 0.3, 0.8, 0.9, 0.9, 0, 0.3, 0.7, 0.1, 0.15, 0.4, 0.3, 0.3, 0.8, 0.8, 0.05, 0.9, 1])
seco += norm_to(grilo, -37, "integrated") * vol + norm_to(brisa, -40, "integrated") * vol

# ---- partitura (número = quadro) -----------------------------------------------------------------------------------------------------
for f in (3, 12, 21, 30):
    ev(passo(), f, -27, 0.45)
for i, f in enumerate((4, 14, 24)):
    ev(tiro(1 - 0.08 * i), f, -18, -0.35); ev(atravessa(), f + 1, -21, 0.4, 0.3)
ev(carga(Q(24)), 37, -15, -0.1, 0.15)
ev(grave(60, 0.8, 0.22, 0.6), 61, -12, -0.2); ev(raio(Q(22), 92, 1.0), 62, -14, -0.05, 0.3); ev(sino(620), 63, -15, 0.4, 0.4); ev(sino(940, 0.6, 0.15), 65, -19, 0.4, 0.4)
ev(lp(colored(ns(0.6), r, 0.8), 900) * np.hanning(ns(0.6)), 65, -22, 0.45)  # arrasto no chão
# bocejo: ar que abre e fecha
tb = t_(0.42); ev(bp(colored(len(tb), r, 0.6), 350, 1500) * np.sin(np.pi * tb / 0.42) ** 1.5 + 0.5 * tom(np.interp(tb, [0, 0.2, 0.42], [150, 210, 120]), 0.42) * np.sin(np.pi * tb / 0.42) ** 2, 86, -22, 0.1)
ev(sino(1320, 0.8, 0.3), 104, -22, 0.2, 0.4)  # faísca no dedo: pequena de propósito
ev(voo(0.5, 0.06, 400, 3600), 119, -12, 0.2); ev(grave(70, 0.5, 0.12, 0.9), 119, -12, 0.2); ev(raio(Q(8), 180, 0.5, 0.35), 119, -15, 0.1)
ev(explosao(), 127, -10, -0.35, 0.35); ev(G.wood_crack(r), 127, -15, -0.35)
for i, f in enumerate((131, 134, 139)):
    ev(grave(170 + 30 * i, 0.12, 0.03, 1.2), f, -25 - i, -0.3)
ev(lp(colored(ns(0.27), r, 0.5), 1800) * np.linspace(0.2, 1, ns(0.27)), 143, -24, -0.1); ev(grave(95, 0.25, 0.06, 0.8), 151, -20, -0.1)
ev(tiro(1.2), 151, -14, -0.4); ev(sino(780, 0.6, 0.2), 151, -16, 0.4)
d = Q(45); tt = t_(d); sobe = np.interp(tt / d, [0, 0.55, 1], [1, 1, 1.5])
ev(raio(d, 88 * sobe, 1.0), 155, -15, -0.45, 0.25); ev(raio(d, 176 * sobe, 0.45, 0.4), 155, -16, 0.45, 0.25); ev(grave(58, 0.6, 0.18, 0.7), 155, -13)
ev(explosao(), 200, -9.5, -0.05, 0.4); ev(grave(38, 1.4, 0.5, 0.0), 200, -13)
for f in (222, 228, 233):  # escudo falhando
    ev(raio(0.1, 240 - 2 * (f - 222), 0.5, 0.5), f, -22, 0.25)
ev(sino(660, 0.35, 0.1), 243, -23, -0.1); ev(sino(990, 0.6, 0.2), 246, -22, -0.1)  # ideia
for i, f0 in enumerate((251, 261, 271)):
    lado = [0.3, 0.2, 0.3][i]
    ev(voo(0.22, 0.08, 500, 2600), f0 + 1, -18, -0.2); ev(sino([560, 470, 380][i], 0.6, 0.16), f0 + 5, -14.5, lado, 0.35); ev(grave([120, 160, 75][i], 0.3, 0.07, 1.0), f0 + 5, -14, lado)
ev(G.clink(r, 900, 0.3), 276, -20, 0.3)  # a lixeira é de lata
for f in range(283, 304, 5):  # chinelo girando: um "vup" por volta
    ev(voo(0.14, 0.06, 250, 900), f, -27 + (f - 283) * 0.12, (f - 293) / 30)
ev(plaft(), 304.5, -20, 0.1, 0.1)
ev(raio(Q(6), 310, 0.4, 0.6) * np.linspace(0.3, 1, ns(Q(6))), 306, -21, 0.1)
ev(cacos(), 312, -11.5, 0.1, 0.4); ev(grave(64, 0.7, 0.2, 0.5), 312, -13)
ev(papelzinho(), 318, -27, 0.1, 0.1)
ev(plaft(300, 0.14), 339, -19, 0.35, 0.12)  # ...na cabeça
ev(plaft(340, 0.1), 346, -27, 0.35, 0.1)
V25 = "25" in sys.argv  # luta com os bonecos 2.5D (mix25.wav): no fim o Ivou se vira para a câmera
if V25:
    for f in (348, 351): ev(passo(), f, -26, -0.35)

# ---- eco do campinho (prédios em volta) e saída ----------------------------------------------------------------------------------------
eco = convolve_st(molhado, make_ir(0.9, 5, early=[(0.045, 0.5, -0.5), (0.08, 0.35, 0.6)], density_lp=4500))
x = seco + eco * 0.5
x *= 10 ** ((-15.0 - integrated(x)) / 20)
teto = 10 ** (-3.0 / 20)
env = np.abs(x).max(0); jan = ns(0.004)
env = np.maximum.reduce([np.roll(env, k) for k in range(-jan, jan + 1, 8)])
g = np.minimum(1, teto / np.maximum(env, 1e-9)); k = np.hanning(jan * 2 + 1); g = np.convolve(g, k / k.sum(), "same")
x = lp(np.clip(x * g, -teto, teto), 17000)
x[:, -ns(0.25):] *= np.linspace(1, 0, ns(0.25))
write_wav(os.path.join(os.path.dirname(os.path.abspath(__file__)), "mix25.wav" if V25 else "mix.wav"), x)
print("LUFS", round(integrated(x), 1), "pico", round(true_peak(x), 1))
