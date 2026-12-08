# Efeitos sintetizados do Ivou parte 5 (o que não tem na biblioteca do Freesound nem na pasta sfx da parte 4, copiada pra cá):
# ferro de solda, motorzinho do robozinho, apito do tapa-olho, carga elétrica + estalo da quebra, chiado digital do HUD,
# gaveta deslizando, batida dupla (pupila dobrando), carimbo, porta de carro, tom descendo (Curva cinza).
# Rodar em projeto/ivou-parte5:  python sfx5.py  -> sfx/*.wav (48 kHz, mono)
import numpy as np, wave, os
from scipy.signal import lfilter
R = 48000
rng = np.random.default_rng(5)
os.makedirs("sfx", exist_ok=True)

def save(name, x):
    x = np.asarray(x, dtype=np.float64); x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(f"sfx/{name}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype(np.int16).tobytes())
def t_(d): return np.arange(int(d * R)) / R
def env(d, a, rel): t = t_(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / rel)
def lp(x, k): return lfilter([k], [1, k - 1], x)
def noise(d): return rng.standard_normal(int(d * R))
def put(x, s, c, g=1.0): s = int(s * R); e = min(len(x), s + len(c)); x[s:e] += c[: e - s] * g
def thump(f0=55, d=0.35, click=0.2):
    t = t_(d); f = f0 * (1 + 1.5 * np.exp(-t / 0.02))
    return np.sin(2 * np.pi * np.cumsum(f) / R) * env(d, 0.003, 0.09) + click * lp(noise(d), 0.2) * env(d, 0.001, 0.01)
def bell(f, d, parts=(1, 2.4, 3.9)):
    t = t_(d); return sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t / (d / (1 + m))) / (1 + m) for m in parts)

# ferro de solda: chiado fino que vem e vai (1,8 s)
d = 1.8; t = t_(d); x = (noise(d) - lp(noise(d), 0.3)) * (0.4 + 0.6 * (np.sin(2 * np.pi * 1.6 * t) > 0)) * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.2)
save("solda", x)
# motorzinho do robozinho andando (2,4 s): zumbido agudo + rodinhas
d = 2.4; t = t_(d); f = 380 + 60 * np.minimum(1, t / 0.4)
x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * 0.18 + 0.25 * lp(noise(d), 0.08)
x = lp(x, 0.25) * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.3)
save("robo", x)
# apito do tapa-olho (três bipes)
x = np.zeros(int(1.0 * R))
for k in range(3): put(x, k * 0.22, np.sin(2 * np.pi * 1760 * t_(0.12)) * env(0.12, 0.005, 0.08))
save("apito", x)
# bipe curto (mira, letras, etiquetas)
save("bip", np.sin(2 * np.pi * 2350 * t_(0.09)) * env(0.09, 0.002, 0.03) + 0.4 * np.sin(2 * np.pi * 3520 * t_(0.09)) * env(0.09, 0.002, 0.02))
# carga elétrica subindo (1,3 s) que termina no estalo da quebra
d = 1.6; t = t_(d); f = 120 * 2 ** (t * 3.2)
x = np.sin(2 * np.pi * np.cumsum(f) / R) * np.minimum(1, t / 1.25) * (t < 1.3) * 0.6 + 0.3 * lp(noise(d), 0.5) * (t < 1.3) * t
crack = lp(noise(0.3), 0.9) * env(0.3, 0.0005, 0.05) * 2 + thump(48, 0.3, 0.9)
put(x, 1.28, crack); save("carga", x)
# chiado digital do HUD (4,5 s): bipes e ruído picotado
d = 4.5; x = np.zeros(int(d * R)); s = 0.0
while s < d - 0.1:
    c = np.sin(2 * np.pi * rng.uniform(900, 4200) * t_(0.05)) * env(0.05, 0.001, 0.02) if rng.random() < 0.6 else lp(noise(0.04), 0.8) * 0.5
    put(x, s, c, rng.uniform(0.2, 0.7)); s += rng.uniform(0.05, 0.16)
save("glitch", x)
# gaveta deslizando (0,6 s) + batente
d = 0.6; t = t_(d); x = lp(noise(d), 0.12) * np.sin(np.pi * np.minimum(1, t / 0.45)) * (t < 0.45)
put(x, 0.45, thump(160, 0.15, 0.7), 0.6); save("gaveta", x)
# batida dupla (pupila dobrando)
x = np.zeros(int(1.0 * R)); put(x, 0, thump(52, 0.4, 0.3)); put(x, 0.22, thump(46, 0.5, 0.3), 0.8); save("batida", x)
# carimbo
x = np.zeros(int(0.5 * R)); put(x, 0, thump(90, 0.3, 1.0)); put(x, 0, lp(noise(0.08), 0.6) * env(0.08, 0.0005, 0.01), 0.8); save("carimbo", x)
# porta de carro batendo
x = np.zeros(int(0.8 * R)); put(x, 0, lp(noise(0.05), 0.5) * env(0.05, 0.001, 0.01), 0.6); put(x, 0.03, thump(70, 0.6, 0.6)); put(x, 0.03, bell(240, 0.4, (1, 2.1)), 0.15); save("portacarro", x)
# tom descendo (a Curva fica cinza)
d = 1.0; t = t_(d); save("desce", np.sin(2 * np.pi * np.cumsum(660 * 2 ** (-t * 1.2)) / R) * env(d, 0.01, 0.4))
print("ok", sorted(os.listdir("sfx")))
