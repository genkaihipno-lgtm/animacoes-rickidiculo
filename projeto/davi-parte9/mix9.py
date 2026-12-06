# (no kit, os sons do Freesound vêm em .mp3 no pacote sons-parte9)
# Mixagem da parte 9: voz (Mário) + trilha Incompetech por trecho (com ducking) + efeitos (Freesound CC0 e sfx9.py).
# Rodar em projeto/davi-parte9:  python mix9.py  -> mix.wav (48 kHz, 241 s, -14 LUFS, -1,5 dBTP)
import subprocess, os
# voice.wav = narracao.mp3 convertida para 48 kHz (o kit traz só o mp3)
import os as _os, subprocess as _sp
if not _os.path.exists("voice.wav"): _sp.run(["ffmpeg", "-y", "-v", "error", "-i", "narracao.mp3", "-ar", "48000", "voice.wav"], check=True)
B = os.path.join("..", "biblioteca")
FS = os.path.join(B, "freesound")
MU = os.path.join(B, "musica", "incompetech")
DUR = 7230 / 30
sx = lambda n: os.path.join("sfx", n + ".wav")
WH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.mp3")
WH2 = os.path.join(FS, "whoosh", "486234__bennettfilmteacher__whoosh-for-whip-zoom.mp3")
STEPS = os.path.join(FS, "passos", "642956__filippopolverini__indoor-footsteps-foley.mp3")
NIGHT = os.path.join(FS, "ambiente-quarto-noite", "379925__the_sound_side__room-tone-night-ambience-rumble-cricket.mp3")
LAB = os.path.join(FS, "ambiente-laboratorio", "688249__saangosu__lab_ambience.mp3")
CLASS = os.path.join(FS, "ambiente-sala-de-aula", "258094__joedeshon__classroom_ambiance.mp3")
DOOR = os.path.join(FS, "porta", "333249__barnface__door-openclose-weather-stripping.mp3")
MAGIC = os.path.join(FS, "magica-brilho", "877981__qvantor__whoosh-magic-sparkle.mp3")

# trilha: (arquivo, início no vídeo, fim no vídeo, início no arquivo, ganho dB)
MUSIC = [
    ("Hitman.mp3", 0.0, 15.6, 0, -15),
    ("Dark Fog.mp3", 15.4, 31.8, 0, -13),
    ("Volatile Reaction.mp3", 31.6, 95.8, 0, -17),
    ("Lightless Dawn.mp3", 95.6, 107.0, 0, -14),
    ("Crypto.mp3", 106.8, 141.8, 0, -16),
    ("Investigations.mp3", 141.6, 184.7, 0, -16),
    ("Unseen Horrors.mp3", 184.5, 207.7, 0, -14),
    ("Darkest Child.mp3", 207.5, DUR, 0, -14),
]
# efeitos: (arquivo, início no arquivo, duração, instante no vídeo, ganho dB, fade s)
ev = [
    (STEPS, 0.0, 2.5, 0.0, 2, 0.1),
    (NIGHT, 5.0, 15.0, 0.0, 4, 0.5),
    (WH, 0, 1.0, 6.55, -8, 0.05), (sx("brilho"), 0, 0.8, 6.8, -16, 0.05), (sx("brilho"), 0, 0.8, 7.5, -16, 0.05),
    (WH2, 0, 1.0, 9.15, -8, 0.05), (sx("mosca"), 0, 2.0, 9.5, -18, 0.2),
    (DOOR, 0.0, 0.6, 11.6, 0, 0.02), (sx("porta_bate"), 0, 0.6, 12.08, -2, 0.0),
    (sx("coracao"), 0, 3.2, 12.8, -10, 0.1),
    (sx("impacto"), 0, 2.0, 17.22, -4, 0.05), (sx("vidro"), 0, 0.7, 17.24, -10, 0.05),
    (sx("vidro"), 0, 1.6, 26.74, -2, 0.05), (sx("impacto"), 0, 1.5, 26.74, -6, 0.05),
    (sx("brilho"), 0, 1.5, 28.1, -4, 0.05), (MAGIC, 0, 1.5, 29.7, -4, 0.05),
    (WH, 0, 1.0, 31.55, -8, 0.05), (WH, 0, 1.0, 40.55, -10, 0.05),
    (sx("notificacao"), 0, 0.6, 40.9, -6, 0), (sx("notificacao"), 0, 0.6, 42.8, -6, 0), (sx("notificacao"), 0, 0.6, 44.5, -6, 0),
    (sx("servo"), 0, 0.6, 49.15, -6, 0.02), (WH, 0, 1.0, 49.5, -8, 0.05), (WH2, 0, 1.0, 51.96, -6, 0.05),
    (sx("hum"), 0, 4.0, 54.6, -24, 0.3), (sx("hum"), 0, 3.0, 57.0, -21, 0.3),
    (sx("persiana"), 0, 1.3, 65.75, -7, 0.02), (sx("campo"), 0, 1.4, 66.85, -13, 0.05),
    (sx("hum"), 0, 4.0, 68.3, -26, 0.3), (WH, 0, 1.0, 70.55, -10, 0.05),
    (sx("servo"), 0, 0.6, 76.7, -6, 0.02), (sx("servo"), 0, 0.6, 79.5, -6, 0.02),
    (sx("lamina"), 0, 1.2, 80.3, 0, 0.02), (sx("campo"), 0, 1.4, 82.9, -10, 0.05),
    (WH, 0, 1.0, 84.25, -10, 0.05),
    (sx("persiana"), 0, 0.6, 88.3, -12, 0.02), (sx("zap"), 0, 0.7, 92.28, -2, 0.02), (sx("faiscas"), 0, 2.5, 93.1, -14, 0.1),
    (sx("notificacao"), 0, 0.6, 99.05, -6, 0), (sx("notificacao"), 0, 0.6, 99.35, -7, 0), (sx("notificacao"), 0, 0.6, 99.65, -8, 0),
    (sx("servo"), 0, 0.6, 100.9, -4, 0.02), (sx("impacto"), 0, 1.0, 101.4, -8, 0.05),
    (NIGHT, 20.0, 2.8, 104.0, 2, 0.3),
    (sx("brilho"), 0, 1.5, 109.9, -6, 0.05), (WH, 0, 1.0, 111.45, -10, 0.05),
    (MAGIC, 0, 1.5, 121.95, -6, 0.05), (sx("hum"), 0, 2.0, 124.5, -22, 0.3),
    (CLASS, 3.0, 3.6, 129.6, -2, 0.3), (sx("notificacao"), 0, 0.6, 131.6, -6, 0),
    (sx("alarme"), 0, 1.4, 140.1, -14, 0.05),
    (NIGHT, 30.0, 12.0, 141.6, 4, 0.5), (STEPS, 3.0, 1.4, 141.6, -4, 0.1),
    (sx("campainha"), 0, 2.0, 143.05, -4, 0.02),
    (DOOR, 0.0, 0.8, 148.3, -2, 0.02), (DOOR, 1.0, 0.8, 152.4, -2, 0.02),
    (sx("hum"), 0, 4.0, 153.6, -26, 0.3),
    (sx("alarme"), 0, 1.9, 159.3, -10, 0.05), (sx("impacto"), 0, 1.0, 159.3, -10, 0.05),
    (WH, 0, 1.0, 161.15, -10, 0.05), (sx("radio"), 0, 3.0, 162.6, -16, 0.3), (sx("radio"), 0, 2.0, 169.7, -14, 0.1),
    (WH2, 0, 1.0, 172.1, -6, 0.05), (sx("mosca"), 0, 3.0, 173.0, -18, 0.3),
    (MAGIC, 0, 1.0, 179.55, -10, 0.05), (sx("mosca"), 0, 1.5, 182.9, -14, 0.2),
    (NIGHT, 40.0, 11.5, 184.5, 4, 0.5),
    (sx("impacto"), 0, 2.0, 190.85, -5, 0.05),
    (DOOR, 0.0, 0.8, 205.75, -4, 0.02),
    (sx("vidro"), 0, 0.5, 210.55, -16, 0.02), (sx("impacto"), 0, 1.5, 210.55, -10, 0.05),
    (NIGHT, 60.0, 10.0, 214.1, 4, 0.5),
    (sx("campo"), 0, 1.4, 219.6, -16, 0.05), (sx("notificacao"), 0, 0.6, 221.8, -10, 0),
    (sx("mosca"), 0, 3.0, 227.4, -18, 0.3), (WH2, 0, 1.0, 229.4, -10, 0.05), (sx("mosca"), 0, 2.4, 229.5, -13, 0.3),
    (sx("impacto"), 0, 2.0, 238.55, -6, 0.05),
]

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav"]
fc = []
n = 1
mus_labels = []
for i, (fn, a, b, ss, g) in enumerate(MUSIC):
    args += ["-stream_loop", "-1", "-ss", str(ss), "-i", os.path.join(MU, fn)]
    d = b - a
    # some um instante antes das batidas grandes ("quebrou", "vilão") e volta logo depois
    gate = "volume='if(between(t+%.2f,17.0,17.8)+between(t+%.2f,190.55,191.6),0.0,1)':eval=frame," % (a, a)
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
