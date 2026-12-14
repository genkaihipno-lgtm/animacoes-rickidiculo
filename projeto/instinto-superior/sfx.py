# Sons feitos por conta do vídeo do Instinto Superior: berimbau com tambor (treinos), chinelada, espuma, mar, chuva, espada, coração, despertar.
# Rodar em projeto/instinto-superior:  python sfx.py  -> sfx/*.wav (48 kHz, mono)
import numpy as np, wave, os
from scipy.signal import lfilter
R = 48000; rng = np.random.default_rng(7); os.makedirs("sfx", exist_ok=True)
def save(n, x):
    x = np.asarray(x, float); x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(f"sfx/{n}.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype(np.int16).tobytes())
T = lambda d: np.arange(int(d * R)) / R
lp = lambda x, k: lfilter([k], [1, k - 1], x)
ru = lambda d: rng.standard_normal(int(d * R))
def env(d, a, r): t = T(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def put(x, s, c, g=1.0): s = int(s * R); e = min(len(x), s + len(c)); x[s:e] += c[: e - s] * g
def arame(f, d=0.9, chia=0.0): # corda de aço batida pela baqueta, com a cabaça
    t = T(d); x = sum(np.sin(2 * np.pi * f * m * t * (1 + 0.0004 * m * m)) * np.exp(-t * (3.2 + 1.1 * m)) / m ** 0.8 for m in range(1, 12))
    x += 0.5 * lp(ru(d), 0.6) * env(d, 0.0005, 0.008)
    if chia: x = x * (1 - 0.5 * chia) + chia * np.sign(np.sin(2 * np.pi * f * t)) * ru(d) * 0.22 * np.exp(-t * 9)
    return x
def caxixi(d=0.09): return (ru(d) - lp(ru(d), 0.35)) * env(d, 0.012, 0.025)
def atab(f, d=0.45): t = T(d); return np.sin(2 * np.pi * np.cumsum(f * (1 + 0.5 * np.exp(-t / 0.02))) / R) * env(d, 0.002, 0.13) + 0.3 * lp(ru(d), 0.35) * env(d, 0.0005, 0.012)
# berimbau: 8 compassos, 104 bpm (toque de roda: tch tch dom, dim)
s = 60 / 104 / 4; x = np.zeros(int(s * 128 * R))
for b in range(8):
    o = b * 16 * s
    for k, f, c, g in ((0, 147, .9, .5), (1, 147, .9, .45), (2, 131, 0, 1), (4, 147, 0, .9), (6, 147, 0, .35), (8, 147, .9, .5), (9, 147, .9, .45), (10, 131, 0, 1), (12, 147, 0, .9), (14, 131 if b % 2 else 147, 0, .6)): put(x, o + k * s, arame(f * 1.5, 0.9, c), g * 0.5)
    for k in (0, 1, 2, 4, 6, 8, 9, 10, 12, 14): put(x, o + k * s, caxixi(), 0.35)
    for k, f, g in ((0, 78, 1), (3, 118, .5), (6, 78, .8), (8, 78, .9), (11, 118, .5), (12, 165, .55), (14, 78, .7)): put(x, o + k * s, atab(f), g * 0.9)
save("berimbau", np.tanh(x * 0.9))
x = np.zeros(int(0.7 * R)); put(x, 0, lp(ru(0.12), 0.85) * env(0.12, 0.0004, 0.018), 1.6); put(x, 0.001, atab(150, 0.3), 0.9); put(x, 0.004, (ru(0.1) - lp(ru(0.1), 0.4)) * env(0.1, 0.0005, 0.02), 0.8); save("plac", np.tanh(x * 1.6))
x = np.zeros(int(0.4 * R)); put(x, 0, lp(ru(0.3), 0.08) * env(0.3, 0.004, 0.05), 3); put(x, 0, atab(105, 0.3), 0.5); save("pof", x)
x = np.zeros(int(0.5 * R)); put(x, 0, atab(95, 0.4)); put(x, 0, lp(ru(0.15), 0.5) * env(0.15, 0.001, 0.02), 0.6); save("tum", x)
def vup(d=0.32): t = T(d); u = t / d; n = ru(d); return (lp(n, 0.35) - lp(n, 0.06)) * np.sin(np.pi * u) ** 2.2
save("vup", vup()); x = vup(1.6); save("vuplento", x)
x = np.zeros(int(3 * R)) # giro do chinelo em câmera lenta: vup, vup, vup
for k in range(5): put(x, k * 0.58, vup(0.5), 0.8 + 0.05 * k)
save("giro", x)
d = 12; t = T(d); mar = lp(ru(d), 0.06) * (0.35 + 0.65 * (0.5 - 0.5 * np.cos(2 * np.pi * t / 4.0)) ** 1.6) + 0.05 * (ru(d) - lp(ru(d), 0.3)) * (0.5 - 0.5 * np.cos(2 * np.pi * (t - 0.5) / 4.0)) ** 3; save("mar", mar)
d = 1.2; x = (ru(d) - lp(ru(d), 0.25)) * 0.5 + lp(ru(d), 0.1); save("chuva", x * np.minimum(1, T(d) / 0.1) * np.minimum(1, (d - T(d)) / 0.2))
d = 1.6; t = T(d); x = sum(np.sin(2 * np.pi * f * t * (1 + 0.02 * np.exp(-t * 6))) * np.exp(-t * (2.5 + i)) for i, f in enumerate((2730, 4120, 5960, 7410))) * 0.3 + (ru(d) - lp(ru(d), 0.5)) * env(d, 0.05, 0.08) * 0.6; save("espada", x)
x = np.zeros(int(1.0 * R)); put(x, 0, atab(52, 0.4)); put(x, 0.24, atab(46, 0.4), 0.75); save("coracao", x)
d = 5.5; t = T(d); f = 70 * 2 ** (np.minimum(t, 1.0) * 1.6) # despertar: sobe, abre e fica brilhando
x = np.sin(2 * np.pi * np.cumsum(f) / R) * np.minimum(1, t) * np.exp(-np.maximum(0, t - 1) * 1.4) * 0.7 + lp(ru(d), 0.2) * np.clip(t, 0, 1) ** 2 * np.exp(-np.maximum(0, t - 1) * 3) * 0.7
for k, n in enumerate((392, 587, 784, 1175, 1568)): x += np.sin(2 * np.pi * n * t + 2.4 * np.sin(2 * np.pi * 4.6 * t) * 0.3) * np.clip((t - 0.9) / 0.25, 0, 1) * np.exp(-np.maximum(0, t - 1.1) * (0.7 + 0.12 * k)) * 0.13
save("despertar", x * np.minimum(1, (d - t) / 0.6))
d = 0.9; t = T(d); save("plim", sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 6) * (t > s0) for f, s0 in ((1319, 0), (1760, 0.07), (2637, 0.14))) )
d = 0.5; t = T(d); save("mola", np.sin(2 * np.pi * np.cumsum(170 + 260 * t / d + 60 * np.sin(2 * np.pi * 17 * t)) / R) * np.exp(-t * 5))
d = 0.5; t = T(d); save("erro", np.sign(np.sin(2 * np.pi * np.where(t < 0.18, 196, 147) * t)) * 0.4 * np.minimum(1, (d - t) / 0.1) * (np.abs(t - 0.19) > 0.015))
d = 2.2; t = T(d); save("gelo", sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 1.8) for f in (1244, 1865, 2489)) * 0.3 * np.minimum(1, t / 0.01) + atab(60, d) * 0.9)
d = 3.0; t = T(d); save("sino", sum(np.sin(2 * np.pi * 220 * m * t) * np.exp(-t * (0.9 + 0.5 * i)) / (i + 1) for i, m in enumerate((1, 2.01, 2.83, 4.2))))
print("ok", sorted(os.listdir("sfx")))
