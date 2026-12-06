# Mixagem do Ivou parte 4: voz (Mário) + trilha Incompetech por trecho (com ducking) + efeitos (Freesound CC0 e sfx4.py).
# Rodar em projeto/ivou-parte4:  python mix4.py  -> mix.wav (48 kHz, 168 s, -14 LUFS, -1,5 dBTP)
import subprocess, os
B = os.path.join("..", "biblioteca")
FS = os.path.join(B, "freesound")
MU = os.path.join(B, "musica", "incompetech")
DUR = 5040 / 30
sx = lambda n: os.path.join("sfx", n + ".wav")
WH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.wav")
WH2 = os.path.join(FS, "whoosh", "486234__bennettfilmteacher__whoosh-for-whip-zoom.wav")
POP = os.path.join(FS, "pop", "328119__dsg__pop-9.flac")
MAGIC = os.path.join(FS, "magica-brilho", "511485__mlaudio__cartoon_wink_magic_sparkle.wav")
AGUA = os.path.join(FS, "agua", "336386__moai15__pouring_water_04.wav")
STEPS = os.path.join(FS, "passos", "642956__filippopolverini__indoor-footsteps-foley.wav")

# trilha: (arquivo, início no vídeo, fim no vídeo, início no arquivo, ganho dB)
MUSIC = [
    ("Investigations.mp3", 0.0, 17.5, 0, -17),      # a foto, a cara de paisagem
    ("Thinking Music.mp3", 17.3, 43.9, 0, -18),     # reação é informação, a sombra do poste
    ("Carefree.mp3", 43.7, 80.4, 0, -19),           # a Curva e o lado bom
    ("Dark Fog.mp3", 80.2, 100.7, 0, -15),          # "Mas...": o lado ruim
    ("Sneaky Snitch.mp3", 100.5, 136.9, 0, -19),    # o Ivou conserta com quatro regras
    ("Lightless Dawn.mp3", 136.7, 151.9, 0, -16),   # a senha e a pergunta
    ("Spy Glass.mp3", 151.7, DUR, 0, -15),          # a sombra fecha a conta, o vereador
]
# efeitos: (arquivo, início no arquivo, duração, instante no vídeo, ganho dB, fade s)
ev = [
    (sx("lan"), 0, 10.0, 0.0, -20, 0.6), (sx("lan"), 0, 7.4, 10.0, -20, 0.6),
    (WH2, 0, 1.0, 0.0, -10, 0.05),
    (POP, 0, 0.5, 12.6, -8, 0), (POP, 0, 0.5, 15.0, -8, 0), (sx("brilho"), 0, 1.2, 15.4, -14, 0.05),
    (WH, 0, 1.0, 17.25, -10, 0.05),
    (sx("lan"), 0, 7.5, 29.9, -20, 0.5),
    (WH, 0, 1.0, 33.45, -12, 0.05), (MAGIC, 0, 1.0, 34.0, -12, 0.05),
    (WH, 0, 1.0, 37.25, -10, 0.05),
    (sx("lan"), 0, 7.1, 43.9, -20, 0.5), (sx("tampa"), 0, 0.9, 45.6, -6, 0.02), (MAGIC, 0, 1.0, 46.4, -12, 0.05),
    (WH, 0, 1.0, 50.85, -10, 0.05), (AGUA, 1.0, 4.0, 51.6, -14, 0.3),
    (sx("rua"), 0, 14.2, 56.1, -14, 0.6),
    (sx("moeda"), 0, 1.2, 57.7, -8, 0), (sx("registradora"), 0, 1.4, 58.5, -10, 0),
    (sx("tique"), 0, 0.12, 62.56, -6, 0), (sx("tique"), 0, 0.12, 63.32, -6, 0),
    (sx("tique"), 0, 0.12, 64.64, -6, 0), (sx("tique"), 0, 0.12, 66.2, -6, 0),
    (sx("registradora"), 0, 1.4, 68.44, -14, 0),
    (WH, 0, 1.0, 70.15, -10, 0.05),
    (sx("impacto"), 0, 1.6, 80.3, -10, 0.05), (sx("rua"), 10, 6.4, 80.3, -14, 0.5),
    (WH, 0, 1.0, 86.55, -10, 0.05), (sx("papel"), 0, 0.6, 92.1, -14, 0.02),
    (sx("lan"), 0, 9.3, 95.6, -20, 0.5), (sx("chave"), 0, 0.8, 97.0, -10, 0.02),
    (sx("lapis"), 0, 3.0, 101.2, -12, 0.1),
    (sx("lan"), 0, 7.1, 104.9, -20, 0.5), (sx("moeda"), 0, 1.2, 107.7, -10, 0), (sx("cofre"), 0, 1.6, 108.4, -8, 0.02),
    (sx("rua"), 3, 20.5, 112.0, -15, 0.5), (sx("carrinho"), 0, 3.0, 113.6, -12, 0.2),
    (sx("registradora"), 0, 1.4, 118.4, -14, 0),
    (sx("notificacao"), 0, 0.6, 123.2, -8, 0), (sx("notificacao"), 0, 0.6, 126.4, -9, 0),
    (sx("notificacao"), 0, 0.6, 129.5, -9, 0), (sx("notificacao"), 0, 0.6, 129.8, -10, 0), (sx("notificacao"), 0, 0.6, 130.1, -11, 0),
    (sx("rua"), 20, 4.4, 132.5, -15, 0.4), (sx("registradora"), 0, 1.4, 134.6, -12, 0), (sx("moeda"), 0, 1.2, 136.0, -12, 0),
    (sx("servidor"), 0, 4.0, 136.9, -16, 0.4), (sx("servidor"), 0, 4.0, 140.6, -16, 0.4),
    (sx("teclado"), 0, 2.5, 139.0, -12, 0.05),
    (sx("lan"), 0, 4.6, 147.3, -20, 0.5),
    (sx("rua"), 5, 7.1, 151.9, -14, 0.6), (sx("cortina"), 0, 1.0, 157.6, -8, 0.05),
    (WH, 0, 1.0, 158.85, -10, 0.05), (sx("papel"), 0, 0.6, 160.2, -12, 0.02),
    (STEPS, 0.0, 0.8, 159.2, -6, 0.1),
    (sx("impacto"), 0, 2.0, 163.0, -8, 0.05),
]

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav"]
fc = []
n = 1
mus_labels = []
for i, (fn, a, b, ss, g) in enumerate(MUSIC):
    args += ["-stream_loop", "-1", "-ss", str(ss), "-i", os.path.join(MU, fn)]
    d = b - a
    # some um instante no "Mas..." (80,3 s) e volta logo depois
    gate = "volume='if(between(t+%.2f,80.25,80.9),0.0,1)':eval=frame," % a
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
