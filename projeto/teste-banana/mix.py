# Mixagem do teste "Banana é radioativa?": voz + música (Incompetech, com ducking) + efeitos CC0 do Freesound.
# Rodar dentro de projeto/teste-banana:  python mix.py   -> mix.wav (48 kHz, 14,2 s, -14 LUFS, -1,5 dBTP)
import subprocess, os
B = os.path.join("..", "biblioteca")
FS = os.path.join(B, "freesound")
MUS = os.path.join(B, "musica", "incompetech", "Investigations.mp3")
FPS, DUR = 30, 426 / 30
if not os.path.exists("voice.wav"):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "narracao_B.mp3", "-ar", "48000", "voice.wav"], check=True)

POP = os.path.join(FS, "pop", "328119__dsg__pop-9.mp3")
WHIP = os.path.join(FS, "whoosh", "486234__bennettfilmteacher__whoosh-for-whip-zoom.mp3")
WHOOSH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.mp3")
SPARK = os.path.join(FS, "magica-brilho", "877981__qvantor__whoosh-magic-sparkle.mp3")
ev = [  # (arquivo, início no arquivo, duração, instante no vídeo s, ganho dB, fade s)
    (WHIP, 0.0, 0.8, 24 / FPS, -8, 0.05),      # câmera avança até a banana
    (SPARK, 0.0, 1.4, 72 / FPS, -6, 0.1),      # a lupa abre
    (WHOOSH, 0.0, 0.9, 198 / FPS, -10, 0.05),  # câmera recua para o plano aberto
    (WHOOSH, 0.0, 0.6, 386 / FPS, -14, 0.05),  # dá de ombros
    (POP, 0.0, 0.12, 407 / FPS, -4, 0.0),      # mordida
]
t = 3.796
while t < 5.9:                                  # o potássio-40 "solta radiação" na lupa (dois átomos piscando)
    ev.append((POP, 0.0, 0.1, t, -18, 0.0)); ev.append((POP, 0.0, 0.1, t + 0.5 / 1.3, -20, 0.0)); t += 1 / 1.3
k = 0
for f in range(244, 300, 4):                    # bananas caindo no monte
    ev.append((POP, 0.0, 0.1, f / FPS, -16 + (k % 3) * 2, 0.0)); k += 1

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav", "-i", MUS]
fc = []
for n, (f, ss, d, at, g, fd) in enumerate(ev):
    args += ["-ss", str(ss), "-t", str(d), "-i", f]
    fade = f",afade=t=in:d={fd},afade=t=out:st={max(0, d - fd)}:d={fd}" if fd else ""
    fc.append(f"[{n + 2}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB{fade},adelay={int(at * 1000)}:all=1[e{n}]")
fc.append(f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{DUR},volume=-16dB,afade=t=in:d=0.4,afade=t=out:st={DUR - 1.0}:d=1.0[mus]")
fc.append("[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][vsc]")
fc.append("[mus][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[mduck]")
fc.append("[" + "][".join(f"e{n}" for n in range(len(ev))) + f"]amix=inputs={len(ev)}:normalize=0,volume=-6dB[fx]")
fc.append(f"[v][mduck][fx]amix=inputs=3:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
args += ["-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "mix.wav"]
subprocess.run(args, check=True)
print("ok mix.wav")
