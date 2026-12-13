# Som da luta de teste no jeito do anime (tudo gerado por codigo). Uso: python som.py saida.wav
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "estudio", "audio"))
import dsp as d, sfx_gen as s
FPS, DUR = 30, 8.2
n = d.ns(DUR); mix = np.zeros((2, n)); T = lambda f: f / FPS
def env(m, pts): return np.interp(np.arange(m) / d.ns(1.0), [p[0] for p in pts], [p[1] for p in pts])
def mono(x): return x if x.ndim == 1 else x.mean(axis=0)
def poe(x, q, g=1.0, p=0.0):
    x = mono(np.asarray(x)); x = x / (np.abs(x).max() + 1e-9) * g; i = d.ns(T(q)); m = min(len(x), n - i)
    if m > 0: mix[0, i:i + m] += x[:m] * np.sqrt((1 - p) / 2) * 1.2; mix[1, i:i + m] += x[:m] * np.sqrt((1 + p) / 2) * 1.2
def tom(dur, f0, f1, dec): t = np.arange(d.ns(dur)) / d.ns(1.0); f = f1 + (f0 - f1) * np.exp(-t * 14); return np.sin(2 * np.pi * np.cumsum(f) / d.ns(1.0)) * np.exp(-t * dec)
def golpe(q, g):  # estalo seco + pancada grave + cauda de ar
    r = d.rng(q); m = d.ns(0.9); t = np.arange(m) / d.ns(1.0); ru = r.standard_normal(m)
    poe(tom(0.9, 170, 42, 6) , q, 0.8 * g); poe(d.bp(ru, 700, 4200) * np.exp(-t * 34), q, 0.42 * g); poe(d.lp(ru, 260) * np.exp(-t * 4.5), q, 0.42 * g); poe(d.bp(ru, 1800, 7000) * np.exp(-t * 7), q + 1, 0.07 * g)
def sobe(a, b, g, f0, f1):
    m = d.ns(T(b - a)); t = np.linspace(0, 1, m); f = f0 * (f1 / f0) ** t; x = np.sin(2 * np.pi * np.cumsum(f) / d.ns(1.0)) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.503) / d.ns(1.0)); poe((x + 0.8 * d.bp(d.rng(a).standard_normal(m), 400, 2600)) * t ** 2.2, a, g)
# coracao e respiro antes de despertar
for q in (2, 5, 12, 15): poe(tom(0.25, 90, 48, 16), q, 0.4)
sobe(6, 26, 0.34, 90, 420); golpe(26, 0.95)
# zumbido da aura (chama viva: ruido que treme a 15 por segundo)
m = d.ns(T(232 - 26)); t = np.arange(m) / d.ns(1.0); r = d.rng(7); tr = 0.7 + 0.3 * np.interp(t, np.arange(0, 9, 1 / 15), r.random(135))
ch = (d.bp(r.standard_normal(m), 180, 900) * 1.0 + 0.18 * np.sin(2 * np.pi * 110 * t) + 0.14 * np.sin(2 * np.pi * 166 * t)) * tr
poe(ch * env(m, [(0, 1), (T(18), 0.75), (T(21), 0.15), (T(43), 0.15), (T(45), 0.7), (T(120), 0.6), (T(180), 0.6), (T(206), 0)]), 26, 0.20)
poe(s.whoosh(0.62, d.rng(3), peak=0.88, f_lo=160, f_hi=1500), 46, 0.5); golpe(63, 0.42)
for i in range(23): # chuva de socos: um sopro por pose, alternando o lado
    poe(s.whoosh(0.13 + 0.03 * (i % 3), d.rng(100 + i), peak=0.4, f_lo=500 + 90 * (i % 5), f_hi=2600 + 260 * (i % 4)), 70 + 2 * i, 0.24 + 0.08 * (i % 3 == 0), 0.6 * (1 if i % 2 else -1))
golpe(118, 1.0); golpe(123, 0.35)
def pedras(q, k, g):
    r = d.rng(q * 3)
    for i in range(k): m = d.ns(0.06); poe(d.bp(r.standard_normal(m), 500, 2400) * np.exp(-np.arange(m) / d.ns(0.010)), q + r.random() * 22, g * (0.4 + 0.6 * r.random()), r.random() * 1.4 - 0.7)
pedras(30, 9, 0.10); pedras(130, 11, 0.12)
sobe(148, 171, 0.36, 70, 520); poe(s.whoosh(0.2, d.rng(9), peak=0.8, f_lo=300, f_hi=3000), 167, 0.5); golpe(172, 1.25)
poe(s.whoosh(0.7, d.rng(11), peak=0.2, f_lo=200, f_hi=2200), 186, 0.42, 0.5); pedras(184, 16, 0.12)
poe(tom(1.2, 660, 655, 3) + 0.5 * tom(1.2, 990, 985, 4), 224, 0.10) # a aura apaga
mix = d.fades(mix, 0.01, 0.25); mix = np.tanh(mix * 1.05); mix = mix * (0.80 / np.abs(mix).max()); d.write_wav(sys.argv[1], mix); print("LUFS", d.integrated(mix), "pico", d.true_peak(mix))
