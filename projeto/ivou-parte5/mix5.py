# Mixagem do Ivou parte 5: voz (Mário) + trilha Incompetech por trecho (com ducking) + efeitos (Freesound CC0, sfx da parte 4 e sfx5.py).
# Rodar em projeto/ivou-parte5:  python mix5.py  -> mix.wav (48 kHz, 165 s, -14 LUFS, -1,5 dBTP)
import subprocess, os
B = os.path.join("..", "biblioteca")
FS = os.path.join(B, "freesound")
MU = os.path.join(B, "musica", "incompetech")
DUR = 4950 / 30
sx = lambda n: os.path.join("sfx", n + ".wav")
WH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.wav")
WH2 = os.path.join(FS, "whoosh", "486234__bennettfilmteacher__whoosh-for-whip-zoom.wav")
POP = os.path.join(FS, "pop", "328119__dsg__pop-9.flac")
MAGIC = os.path.join(FS, "magica-brilho", "511485__mlaudio__cartoon_wink_magic_sparkle.wav")
AGUA = os.path.join(FS, "agua", "336386__moai15__pouring_water_04.wav")
STEPS = os.path.join(FS, "passos", "642956__filippopolverini__indoor-footsteps-foley.wav")

# trilha: (arquivo, início no vídeo, fim no vídeo, início no arquivo, ganho dB)
MUSIC = [
    ("Investigations.mp3", 0.0, 17.8, 0, -17),      # a sala vazia, o recibo
    ("Spy Glass.mp3", 17.6, 30.7, 0, -18),          # o convite, a cara do vereador
    ("Crypto.mp3", 30.5, 68.9, 0, -19),             # a bancada, o tapa-olho e a ciência
    ("Volatile Reaction.mp3", 68.7, 101.6, 0, -18), # a quebra e as gavetas
    ("Carefree.mp3", 101.4, 119.7, 0, -19),         # a proposta
    ("Dark Fog.mp3", 119.5, 141.3, 0, -15),         # "Mas...": o outro lado
    ("Lightless Dawn.mp3", 141.1, 149.2, 0, -16),   # cara de paisagem e a pergunta
    ("Unseen Horrors.mp3", 149.0, DUR, 0, -16),     # o alerta e quem deu a senha
]
# silêncios curtos da música: o estalo da quebra e o "Mas..."
GATES = [(72.15, 72.75), (119.6, 120.25)]
# efeitos: (arquivo, início no arquivo, duração, instante no vídeo, ganho dB, fade s)
ev = [
    (sx("rua"), 0, 17.7, 0.0, -27, 0.8), (sx("chave"), 0, 0.8, 0.4, -12, 0.02), (STEPS, 0.0, 1.5, 0.2, -12, 0.2),
    (WH, 0, 1.0, 4.6, -12, 0.05), (sx("papel"), 0, 0.6, 7.8, -8, 0.02), (sx("papel"), 0, 0.6, 8.2, -10, 0.02), (sx("bip"), 0, 0.1, 8.82, -12, 0),
    (WH, 0, 1.0, 14.2, -14, 0.05),
    (sx("rua"), 3, 8.5, 17.7, -14, 0.5), (sx("portacarro"), 0, 0.8, 18.0, -10, 0), (sx("papel"), 0, 0.6, 19.3, -9, 0.02),
    (WH2, 0, 1.0, 26.0, -12, 0.05), (sx("servidor"), 0, 4.0, 26.2, -28, 0.4),
    (sx("lan"), 0, 3.5, 30.6, -20, 0.4), (sx("solda"), 0, 1.8, 30.6, -14, 0.1), (sx("robo"), 0, 1.6, 30.9, -18, 0.2), (sx("brilho"), 0, 1.2, 32.9, -14, 0.05),
    (WH, 0, 1.0, 33.9, -12, 0.05), (sx("bip"), 0, 0.1, 35.6, -12, 0), (POP, 0, 0.5, 37.2, -10, 0), (POP, 0, 0.5, 38.5, -10, 0), (POP, 0, 0.5, 38.0, -12, 0),
    (WH, 0, 1.0, 39.9, -12, 0.05), (sx("bip"), 0, 0.1, 42.6, -10, 0), (sx("bip"), 0, 0.1, 43.4, -10, 0), (sx("bip"), 0, 0.1, 44.2, -10, 0),
    (sx("lan"), 0, 4.7, 45.46, -20, 0.4), (sx("bip"), 0, 0.1, 47.6, -9, 0), (sx("robo"), 0, 2.4, 47.9, -10, 0.1),
    (WH, 0, 1.0, 50.0, -12, 0.05), (sx("bip"), 0, 0.1, 51.8, -12, 0), (sx("bip"), 0, 0.1, 53.5, -12, 0),
    (sx("lan"), 0, 7.5, 55.44, -20, 0.5), (WH, 0, 1.0, 55.8, -14, 0.05), (POP, 0, 0.5, 57.4, -10, 0), (sx("tique"), 0, 0.12, 59.5, -8, 0),
    (WH, 0, 1.0, 62.9, -12, 0.05), (sx("glitch"), 0, 1.5, 65.3, -20, 0.1),
    (sx("lan"), 0, 5.2, 68.9, -20, 0.4), (sx("carga"), 0, 1.6, 70.96, -6, 0), (sx("impacto"), 0, 2.0, 72.24, -6, 0.05), (MAGIC, 0, 1.0, 72.3, -10, 0.05),
    (sx("glitch"), 0, 4.5, 74.1, -14, 0.2), (sx("impacto"), 0, 1.2, 77.7, -12, 0.05),
    (WH, 0, 1.0, 78.5, -12, 0.05), (sx("brilho"), 0, 1.4, 80.0, -16, 0.05), (POP, 0, 0.5, 82.3, -12, 0), (sx("brilho"), 0, 1.4, 86.9, -12, 0.05),
    (sx("gaveta"), 0, 0.6, 89.4, -9, 0), (sx("gaveta"), 0, 0.6, 90.9, -9, 0), (sx("gaveta"), 0, 0.6, 94.7, -9, 0), (sx("gaveta"), 0, 0.6, 96.0, -9, 0),
    *[(sx("bip"), 0, 0.1, tb, -13, 0) for tb in (89.6, 90.46, 91.08, 91.78, 92.68, 93.54, 94.18, 95.0, 95.76, 96.7)],
    (MAGIC, 0, 1.0, 97.66, -8, 0.05),
    (POP, 0, 0.5, 98.4, -10, 0), (sx("notificacao"), 0, 0.6, 98.85, -12, 0), (POP, 0, 0.5, 99.3, -10, 0), (sx("notificacao"), 0, 0.6, 99.75, -12, 0),
    (POP, 0, 0.5, 100.1, -10, 0), (sx("notificacao"), 0, 0.6, 100.55, -12, 0),
    (WH2, 0, 1.0, 101.3, -12, 0.05), (sx("servidor"), 0, 4.0, 101.5, -28, 0.4),
    (WH, 0, 1.0, 105.9, -12, 0.05), *[(sx("moeda"), 0, 0.6, 106.4 + 0.45 * i, -14, 0) for i in range(5)], (sx("registradora"), 0, 1.4, 112.15, -12, 0),
    (sx("servidor"), 0, 3.3, 114.2, -18, 0.3), (sx("bip"), 0, 0.1, 116.8, -10, 0),
    (sx("rua"), 6, 2.2, 117.5, -14, 0.3), (sx("tique"), 0, 0.12, 117.75, -7, 0), (sx("tique"), 0, 0.12, 118.25, -7, 0), (sx("tique"), 0, 0.12, 118.75, -7, 0),
    (sx("servidor"), 0, 4.0, 120.5, -28, 0.4), (sx("batida"), 0, 1.0, 126.12, -4, 0),
    (sx("lan"), 0, 2.4, 127.84, -20, 0.3), (sx("teclado"), 0, 1.3, 128.4, -10, 0.05),
    (WH, 0, 1.0, 130.0, -12, 0.05), (sx("carimbo"), 0, 0.5, 131.62, -6, 0), (sx("moeda"), 0, 1.0, 135.4, -12, 0), (sx("bip"), 0, 0.1, 136.84, -10, 0),
    (WH2, 0, 1.0, 138.0, -12, 0.05), (sx("desce"), 0, 1.0, 139.7, -10, 0.05),
    (POP, 0, 0.5, 143.2, -10, 0),
    (sx("apito"), 0, 1.0, 149.9, -6, 0), (sx("servidor"), 0, 4.0, 150.6, -22, 0.4), (sx("servidor"), 0, 4.0, 154.0, -22, 0.4),
    (sx("notificacao"), 0, 0.6, 152.6, -10, 0), (sx("bip"), 0, 0.1, 154.82, -10, 0), (sx("bip"), 0, 0.1, 155.92, -10, 0),
    (sx("impacto"), 0, 2.0, 159.56, -8, 0.05), (sx("impacto"), 0, 2.0, 161.9, -12, 0.05),
]

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav"]
fc = []
n = 1
mus_labels = []
for i, (fn, a, b, ss, g) in enumerate(MUSIC):
    args += ["-stream_loop", "-1", "-ss", str(ss), "-i", os.path.join(MU, fn)]
    d = b - a
    # some um instante no estalo da quebra e no "Mas..." e volta logo depois
    gate = "volume='if(" + "+".join("between(t+%.2f,%.2f,%.2f)" % (a, g0, g1) for g0, g1 in GATES) + ",0.0,1)':eval=frame,"
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{d:.2f},asetpts=N/SR/TB,{gate}volume={g}dB,afade=t=in:d=0.6,afade=t=out:st={max(0, d - 0.8):.2f}:d=0.8,adelay={int(a * 1000)}:all=1[m{i}]")
    mus_labels.append(f"m{i}"); n += 1
fc.append("[" + "][".join(mus_labels) + f"]amix=inputs={len(mus_labels)}:normalize=0,apad,atrim=0:{DUR:.2f}[mus]")
for k, (f, ss, d, at, g, fd) in enumerate(ev):
    args += ["-ss", str(ss), "-t", str(d), "-i", f]
    fade = f",afade=t=in:d={fd},afade=t=out:st={max(0, d - fd)}:d={fd}" if fd else ""
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB{fade},adelay={int(at * 1000)}:all=1[e{k}]")
    n += 1
fc.append("[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][vsc]")
fc.append("[mus][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[mduck]")
fc.append("[" + "][".join(f"e{k}" for k in range(len(ev))) + f"]amix=inputs={len(ev)}:normalize=0,volume=-6dB[fx]")
fc.append(f"[v][mduck][fx]amix=inputs=3:normalize=0,apad,atrim=0:{DUR:.2f},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
args += ["-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "mix.wav"]
subprocess.run(args, check=True)
print("ok mix.wav")
