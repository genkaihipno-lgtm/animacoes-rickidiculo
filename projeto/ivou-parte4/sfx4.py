# Efeitos sintetizados do Ivou parte 4 (o que não tem na biblioteca do Freesound):
# rua (trânsito longe + passarinhos), zumbido dos PCs da lan, moeda, caixa registradora, tique do contador,
# tampa de madeira, cofre de aço, chave, lápis, teclado, notificação, rodinhas do carrinho, cortina, papel, impacto, brilho.
# Rodar em projeto/ivou-parte4:  python sfx4.py  -> sfx/*.wav (48 kHz, mono)
import numpy as np, wave, os
R = 48000
rng = np.random.default_rng(4)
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
def lp(x, k):  # passa-baixa de um polo (vetorizado por blocos seria mais rápido; aqui basta)
    from scipy.signal import lfilter
    return lfilter([k], [1, k - 1], x)
def noise(d): return rng.standard_normal(int(d * R))
def put(x, s, c, g=1.0):
    s = int(s * R); e = min(len(x), s + len(c)); x[s:e] += c[: e - s] * g
def thump(f0=55, d=0.35, click=0.2):
    t = t_(d); f = f0 * (1 + 1.5 * np.exp(-t / 0.02))
    return np.sin(2 * np.pi * np.cumsum(f) / R) * env(d, 0.003, 0.09) + click * lp(noise(d), 0.2) * env(d, 0.001, 0.01)
def bell(f, d, parts=(1, 2.4, 3.9)):
    t = t_(d); return sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t / (d / (1 + m))) / (1 + m) for m in parts)

# rua do bairro: trânsito longe (ronco que vai e vem), uma moto passando, passarinhos de vez em quando. 30 s
d = 30.0; t = t_(d)
x = lp(noise(d), 0.004) * 6 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 9.0))
moto = np.sin(2 * np.pi * np.cumsum(70 + 25 * np.sin(np.pi * np.clip((t - 12) / 4, 0, 1))) / R)
x += 0.35 * moto * np.exp(-((t - 14) ** 2) / 2.5) * (1 + 0.3 * lp(noise(d), 0.05))
for k in range(14):
    s = rng.uniform(0.5, d - 1); n = rng.integers(2, 5)
    for j in range(n):
        dd = 0.08; tt = t_(dd); f = rng.uniform(3000, 4200)
        c = np.sin(2 * np.pi * np.cumsum(f + 900 * np.sin(np.pi * tt / dd)) / R) * np.sin(np.pi * tt / dd)
        put(x, s + j * 0.13, c, 0.12)
save("rua", x)

# lan house: zumbido dos PCs + ventoinhas. 10 s (faz loop)
d = 10.0; t = t_(d)
save("lan", np.sin(2 * np.pi * 60 * t) * 0.25 + np.sin(2 * np.pi * 120 * t) * 0.12 + 0.5 * lp(noise(d), 0.03) + 0.08 * lp(noise(d), 0.4))

# moeda caindo no balcão (tlim + quiquezinhos)
d = 1.2; x = np.zeros(int(d * R))
for k, (s, g) in enumerate([(0, 1), (0.16, 0.6), (0.27, 0.4), (0.34, 0.25), (0.39, 0.15)]):
    put(x, s, bell(2950 + 40 * k, 0.5, (1, 2.76, 5.4)), g)
save("moeda", x)

# caixa registradora: clique da gaveta + "ching"
d = 1.4; x = np.zeros(int(d * R))
put(x, 0, lp(noise(0.05), 0.5) * env(0.05, 0.001, 0.008), 1.2)
put(x, 0.06, thump(90, 0.2, 0.6), 0.6)
put(x, 0.12, bell(2093, 1.2) + bell(2637, 1.2) * 0.6, 0.9)
save("registradora", x)

# tique do contador (madeira curta)
save("tique", bell(1500, 0.12, (1, 2.9)) + 0.4 * lp(noise(0.12), 0.6) * env(0.12, 0.001, 0.006))

# tampa de caixa de madeira abrindo: rangido curto + toque
d = 0.9; t = t_(d); f = 260 + 140 * np.sin(np.pi * t / 0.6)
x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * 0.2 * np.clip(np.sin(np.pi * t / 0.6), 0, 1) * (0.6 + 0.4 * (np.sin(2 * np.pi * 31 * t) > 0))
x = lp(x, 0.3); put(x, 0.62, thump(110, 0.25, 0.5), 0.8)
save("tampa", x)

# cofre: girar do segredo (cliques) + porta de aço fechando
d = 1.6; x = np.zeros(int(d * R))
for k in range(6): put(x, 0.05 + k * 0.09, bell(2400, 0.05, (1, 3.3)), 0.4)
put(x, 0.75, thump(65, 0.8, 0.8), 1.2)
put(x, 0.75, bell(380, 0.8, (1, 2.3, 4.1)), 0.35)
save("cofre", x)

# chave: chacoalho de chaveiro
d = 0.8; x = np.zeros(int(d * R))
for k in range(16): put(x, rng.uniform(0, 0.55), bell(rng.uniform(3500, 6500), 0.12, (1, 2.7)), rng.uniform(0.2, 0.6))
save("chave", x)

# lápis no papel (quatro riscos)
d = 3.0; t = t_(d); x = np.zeros(int(d * R))
for k in range(4):
    dd = 0.5; tt = t_(dd); c = lp(noise(dd), 0.5) * np.sin(np.pi * tt / dd) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt))
    put(x, k * 0.72, c, 1.0)
save("lapis", x)

# teclado digitando (2,5 s)
d = 2.5; x = np.zeros(int(d * R)); s = 0.0
while s < d - 0.1:
    put(x, s, lp(noise(0.03), 0.6) * env(0.03, 0.0005, 0.004) + bell(rng.uniform(1800, 2600), 0.03, (1,)) * 0.3, rng.uniform(0.5, 1))
    s += rng.uniform(0.07, 0.16)
save("teclado", x)

# notificação de celular
x = np.zeros(int(0.6 * R)); put(x, 0, bell(1320, 0.25)); put(x, 0.12, bell(1760, 0.35))
save("notificacao", x)

# rodinhas do carrinho na calçada (3 s)
d = 3.0; t = t_(d)
x = lp(noise(d), 0.05) * (0.7 + 0.3 * (np.sin(2 * np.pi * 5.5 * t) > 0.7)) * np.minimum(1, t / 0.2) * np.minimum(1, (d - t) / 0.3)
for k in range(8): put(x, 0.3 + k * 0.33, thump(140, 0.08, 0.8), 0.25)
save("carrinho", x)

# cortina fechando (pano arrastando + argolas)
d = 1.0; t = t_(d); x = lp(noise(d), 0.15) * np.sin(np.pi * t / d) ** 0.7
for k in range(5): put(x, 0.1 + k * 0.15, bell(2900, 0.08, (1, 2.4)), 0.15)
save("cortina", x)

# papel (panfleto)
d = 0.6; t = t_(d); save("papel", lp(noise(d), 0.7) * np.abs(np.sin(2 * np.pi * 5 * t)) * np.exp(-t / 0.25))

# impacto grave (virada e final)
d = 2.0; t = t_(d); f = 40 + 60 * np.exp(-t / 0.08)
save("impacto", np.sin(2 * np.pi * np.cumsum(f) / R) * env(d, 0.002, 0.6) + 0.7 * lp(noise(d), 0.15) * env(d, 0.001, 0.12))

# brilho (ideia / "vou calcular")
d = 1.5; t = t_(d); x = sum(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 1.5 * t)) / R) * np.exp(-((t - 0.5) ** 2) / 0.12) for f0 in (660, 990, 1320))
save("brilho", x + 0.2 * lp(noise(d), 0.7) * np.exp(-((t - 0.5) ** 2) / 0.1))

# zumbido grave do servidor (sala do computador)
d = 4.0; t = t_(d); save("servidor", np.sin(2 * np.pi * 55 * t) * 0.5 + np.sin(2 * np.pi * 110 * t) * 0.3 + 0.3 * lp(noise(d), 0.02))
print("ok", sorted(os.listdir("sfx")))
