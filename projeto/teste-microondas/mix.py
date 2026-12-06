# Mixagem do teste "A água que ferve sem bolha": voz + música (Incompetech, ducking) + efeitos CC0 do Freesound.
# Rodar dentro de projeto/teste-microondas:  python mix.py   -> mix.wav (48 kHz, 26,2 s, -14 LUFS, -1,5 dBTP)
import subprocess, os
B = os.path.join("..", "biblioteca")
FS = os.path.join(B, "freesound")
MUS = os.path.join(B, "musica", "incompetech", "Investigations.mp3")
DUR = 786 / 30

# (arquivo, início no arquivo, duração, instante no vídeo, ganho dB, fade s)
HUM = os.path.join(FS, "micro-ondas", "389748__buzbe20__microwave-souds-and-beeps.wav")
BEEPS = os.path.join(FS, "micro-ondas", "470588__mrrap4food__microwave-buttons-beep.wav")
DOOR = os.path.join(FS, "micro-ondas", "470592__mrrap4food__microwave-door-opening-and-closing.wav")
POP = os.path.join(FS, "pop", "328119__dsg__pop-9.flac")
WHOOSH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.wav")
POUR = os.path.join(FS, "agua", "624776__augustclaire2211__pouring-water-into-a-mug.wav")
ROOM = os.path.join(FS, "ambiente-quarto-noite", "613147__waweee__room-night-ambience-quiet.wav")
ev = [
    (ROOM, 8.0, DUR, 0.0, 6, 0.5),            # quarto/cozinha à noite, bem baixo
    (WHOOSH, 0.0, 1.0, 3.95, -10, 0.05),      # flash -> lupa da água
    (BEEPS, 1.3, 0.6, 4.05, 4, 0.05),         # bip de ligar
    (HUM, 6.0, 13.3, 4.03, 0, 0.4),           # zumbido do micro-ondas ligado (cenas 2-5)
    (WHOOSH, 0.0, 1.0, 10.55, -12, 0.05),     # lupa do arranhão
    (WHOOSH, 0.0, 1.0, 14.0, -12, 0.05),      # lupa do copo liso
    (HUM, 31.8, 0.8, 17.3, 6, 0.05),          # bip de pronto
    (DOOR, 1.3, 1.0, 17.45, 6, 0.05),         # porta abrindo
    (POP, 0.0, 0.1, 18.52, -16, 0.0),         # colher encosta na água
    (POUR, 5.8, 1.6, 18.62, 8, 0.15),         # erupção: a água espirra
    (POP, 0.0, 0.1, 18.63, -6, 0.0),
    (WHOOSH, 0.0, 1.0, 19.25, -8, 0.05),      # o rapaz pula pra trás
]
for i in range(7):                             # bolhas nascendo no arranhão (lupa)
    ev.append((POP, 0.0, 0.1, (318 + 14) / 30 + i * 0.42, -20 + (i % 3) * 2, 0.0))

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav", "-i", MUS]
fc = []
for k, (f, ss, d, at, g, fd) in enumerate(ev):
    args += ["-ss", str(ss), "-t", str(d), "-i", f]
    n = k + 2
    fade = f",afade=t=in:d={fd},afade=t=out:st={max(0, d - fd)}:d={fd}" if fd else ""
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB{fade},adelay={int(at * 1000)}:all=1[e{k}]")
# música: baixa, some um instante antes da erupção e volta suave na pergunta final
fc.append(f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{DUR},volume='if(between(t,18.4,20.5),0.0,1)':eval=frame,volume=-17dB,afade=t=in:d=0.6,afade=t=out:st={DUR - 1.2}:d=1.2[mus]")
fc.append("[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][vsc]")
fc.append("[mus][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[mduck]")
fc.append("[" + "][".join(f"e{k}" for k in range(len(ev))) + f"]amix=inputs={len(ev)}:normalize=0,volume=-7dB[fx]")
fc.append(f"[v][mduck][fx]amix=inputs=3:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
args += ["-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "mix.wav"]
subprocess.run(args, check=True)
print("ok mix.wav")
