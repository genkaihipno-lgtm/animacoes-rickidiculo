# Efeitos sintetizados da parte 9 (o que não tem na biblioteca do Freesound): coração, vidro, alarme, campainha,
# servo, lâmina, campo de força, faíscas, porta batendo, impacto, zumbido de rádio, mosca, notificação, persiana de aço.
# Rodar em projeto/davi-parte9:  python sfx9.py  -> sfx/*.wav (48 kHz, mono)
import numpy as np, wave, os
R = 48000
rng = np.random.default_rng(9)
os.makedirs("sfx", exist_ok=True)

def save(name, x):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.89
    with wave.open(f"sfx/{name}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def t_(d): return np.arange(int(d * R)) / R
def env(d, a, rel):
    t = t_(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / rel)
def lp(x, k):  # passa-baixa simples de um polo
    y = np.zeros_like(x); a = k; acc = 0.0
    for i, v in enumerate(x): acc += a * (v - acc); y[i] = acc
    return y
def noise(d): return rng.standard_normal(int(d * R))

def thump(f0=55, d=0.35, click=0.2):
    t = t_(d); f = f0 * (1 + 1.5 * np.exp(-t / 0.02))
    return np.sin(2 * np.pi * np.cumsum(f) / R) * env(d, 0.003, 0.09) + click * lp(noise(d), 0.2) * env(d, 0.001, 0.01)

# coração: "tum-tum" a 180 bpm, 3 s
hb = np.zeros(int(3.2 * R))
for k in range(9):
    s = int(k * (60 / 180) * R)
    a = thump(60, 0.25); b = thump(52, 0.25) * 0.7
    hb[s:s + len(a)] += a; s2 = s + int(0.11 * R); hb[s2:s2 + len(b)] += b
save("coracao", hb)

# vidro estilhaçando: estalo + muitos tilintares agudos
d = 1.6; x = lp(noise(d), 0.5) * env(d, 0.001, 0.05) * 1.2
for i in range(70):
    s = int(abs(rng.normal(0.05, 0.25)) * R); f = rng.uniform(2500, 9000); dd = rng.uniform(0.05, 0.3)
    tt = t_(dd); c = np.sin(2 * np.pi * f * tt) * np.exp(-tt / (dd / 4)) * rng.uniform(0.1, 0.5)
    e = min(len(x), s + len(c)); x[s:e] += c[: e - s]
save("vidro", x)

# alarme: dois tons alternando, 3 s
t = t_(3.0); f = np.where((t * 4) % 1 < 0.5, 960, 720)
save("alarme", np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * 0.4 * (0.6 + 0.4 * np.sin(2 * np.pi * 4 * t)))

# campainha: ding-dong
def bell(f, d):
    t = t_(d); return sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t / (d / (1 + m))) / (1 + m) for m in (1, 2.4, 3.9))
dd = np.zeros(int(2.0 * R)); a = bell(880, 1.0); b = bell(698, 1.4)
dd[: len(a)] += a; dd[int(0.45 * R): int(0.45 * R) + len(b)] += b
save("campainha", dd)

# servo (braço biônico mexendo) 0,6 s
t = t_(0.6); f = 180 + 120 * np.sin(np.pi * t / 0.6)
save("servo", (np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * 0.3 + 0.4 * lp(noise(0.6), 0.1)) * np.sin(np.pi * t / 0.6))

# lâmina saindo: raspão + "shing" metálico
d = 1.2; t = t_(d); x = lp(noise(d), 0.6) * np.exp(-t / 0.04) * 0.6
for f in (3200, 4870, 6100): x += np.sin(2 * np.pi * f * t) * np.exp(-t / 0.35) * 0.3
save("lamina", x)

# campo de força ligando: zumbido que sobe + brilho
d = 1.4; t = t_(d); f = 90 + 160 * (1 - np.exp(-t / 0.3))
x = np.sin(2 * np.pi * np.cumsum(f) / R) * 0.6 + np.sin(2 * np.pi * np.cumsum(f * 3.01) / R) * 0.25
x += np.sin(2 * np.pi * np.cumsum(1200 + 2400 * t) / R) * np.exp(-t / 0.25) * 0.3
save("campo", x * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.3))
# impacto no campo (zap)
d = 0.7; t = t_(d); save("zap", (np.sin(2 * np.pi * np.cumsum(1800 * np.exp(-t / 0.08) + 120) / R) + 0.6 * lp(noise(d), 0.4)) * np.exp(-t / 0.12))

# faíscas de solda: estalidos
d = 2.5; x = np.zeros(int(d * R))
for i in range(260):
    s = int(rng.uniform(0, d - 0.02) * R); c = noise(0.012) * np.exp(-t_(0.012) / 0.002); x[s:s + len(c)] += c * rng.uniform(0.2, 1)
save("faiscas", x + 0.15 * lp(noise(d), 0.05))

# porta batendo e impacto grave
save("porta_bate", thump(48, 0.6, 0.6) + 0.5 * lp(noise(0.6), 0.08) * env(0.6, 0.001, 0.06))
d = 2.0; t = t_(d); f = 40 + 60 * np.exp(-t / 0.08)
save("impacto", np.sin(2 * np.pi * np.cumsum(f) / R) * env(d, 0.002, 0.6) + 0.7 * lp(noise(d), 0.15) * env(d, 0.001, 0.12))

# zumbido de rádio (o que o detector "ouve") e a mosca
d = 3.0; t = t_(d)
save("radio", (np.sign(np.sin(2 * np.pi * 217 * t)) * 0.3 + 0.4 * lp(noise(d), 0.3)) * (0.6 + 0.4 * (np.sin(2 * np.pi * 7 * t) > 0)))
save("mosca", np.sin(2 * np.pi * np.cumsum(230 + 25 * np.sin(2 * np.pi * 3.1 * t) + 8 * rng.standard_normal(len(t))) / R) * 0.7
     + 0.3 * np.sin(2 * np.pi * np.cumsum(460 + 50 * np.sin(2 * np.pi * 3.1 * t)) / R))

# notificação de celular
x = np.zeros(int(0.6 * R)); a = bell(1320, 0.25); b = bell(1760, 0.35); x[: len(a)] += a; x[int(0.12 * R): int(0.12 * R) + len(b)] += b
save("notificacao", x)

# persiana de aço descendo: ronco metálico com chacoalho
d = 1.3; t = t_(d); x = lp(noise(d), 0.03) * 1.5
for i in range(40):
    s = int(rng.uniform(0, d - 0.05) * R); c = np.sin(2 * np.pi * rng.uniform(600, 1400) * t_(0.05)) * np.exp(-t_(0.05) / 0.01); x[s:s + len(c)] += c * 0.4
x[-int(0.15 * R):] += thump(70, 0.15, 0.4)[: int(0.15 * R)] * 2
save("persiana", x)

# brilho de transformação (subida mágica)
d = 1.5; t = t_(d); x = sum(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.5 * t)) / R) * np.exp(-((t - 0.5) ** 2) / 0.12) for f0 in (660, 990, 1320))
save("brilho", x + 0.2 * lp(noise(d), 0.7) * np.exp(-((t - 0.5) ** 2) / 0.1))

# zumbido elétrico grave (subsolo, telas)
d = 4.0; t = t_(d); save("hum", np.sin(2 * np.pi * 60 * t) * 0.6 + np.sin(2 * np.pi * 120 * t) * 0.3 + 0.1 * lp(noise(d), 0.02))
print("ok", sorted(os.listdir("sfx")))
