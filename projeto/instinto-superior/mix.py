# Mixagem: voz (Mário + Lucinda) + trilha por trecho (baixa sozinha quando alguém fala) + efeitos. python mix.py -> mix.wav (48 kHz, -14 LUFS)
import subprocess, os
B = os.path.join("..", "biblioteca"); FS = os.path.join(B, "freesound"); MU = os.path.join(B, "musica", "incompetech"); IV = os.path.join("..", "ivou-parte5", "sfx"); DUR = 173.74
s = lambda n: os.path.join("sfx", n + ".wav"); iv = lambda n: os.path.join(IV, n + ".wav"); m = lambda n: os.path.join(MU, n + ".mp3")
WH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.wav"); POP = os.path.join(FS, "pop", "328119__dsg__pop-9.flac"); PLAT = None
MUSIC = [ # (arquivo, de, até, início no arquivo, ganho dB)
    (m("Impact Prelude"), 0.0, 4.9, 0, -17), (m("Sneaky Snitch"), 5.9, 13.9, 0, -18), (m("Comic Plodding"), 13.95, 19.2, 0, -19), (m("Dark Fog"), 19.2, 25.0, 0, -17),
    (s("berimbau"), 25.0, 33.9, 0, -17), (m("Thinking Music"), 33.8, 40.0, 0, -19), (s("berimbau"), 39.95, 44.8, 0, -16), (m("Thinking Music"), 44.75, 50.8, 8, -19), (s("berimbau"), 50.75, 54.3, 0, -16),
    (m("Thinking Music"), 54.2, 63.7, 20, -19), (s("berimbau"), 63.7, 69.9, 0, -13), (m("Thinking Music"), 69.85, 78.5, 34, -19), (m("Severe Tire Damage"), 86.1, 88.1, 0, -22),
    (m("Lightless Dawn"), 111.5, 127.0, 0, -15), (m("Hitman"), 127.05, 129.2, 0, -17), (m("Impact Prelude"), 130.3, 134.0, 5, -14),
    (m("Dark Fog"), 135.2, 155.4, 0, -14), (m("Hitman"), 155.45, 161.0, 0, -17), (m("Sneaky Snitch"), 162.7, 166.7, 4, -18), (s("berimbau"), 166.65, 172.2, 0, -18)]
ev = [ # (arquivo, início no arquivo, duração, instante, ganho dB, fade)
    (s("giro"), 0, 3.0, 0.1, -6, .05), (s("giro"), 0, 1.6, 3.3, -9, .05), (s("plac"), 0, .7, 4.98, 2, 0), (s("mola"), 0, .5, 5.5, -12, 0), (iv("carimbo"), 0, .5, 6.8, -8, 0),
    (POP, 0, .5, 8.95, -10, 0), (iv("brilho"), 0, 1.4, 9.0, -14, .05), (s("vup"), 0, .32, 10.1, -12, 0), (s("vup"), 0, .32, 10.7, -12, 0), (s("vup"), 0, .32, 11.2, -12, 0),
    (s("vuplento"), 0, 1.6, 14.0, -8, .05), (POP, 0, .5, 14.9, -10, 0), (POP, 0, .5, 16.42, -9, 0), (POP, 0, .5, 16.92, -9, 0), (POP, 0, .5, 17.5, -9, 0), (s("plac"), 0, .7, 18.5, -3, 0), (s("erro"), 0, .5, 18.75, -14, 0),
    (s("sino"), 0, 3.0, 19.3, -14, .05), (s("espada"), 0, 1.6, 22.3, -8, 0), (WH, 0, 1, 24.9, -13, .05), (WH, 0, 1, 31.6, -12, .05), (s("tum"), 0, .5, 33.85, -10, 0),
    (s("vuplento"), 0, 1.0, 33.7, -10, .05), (s("mola"), 0, .5, 35.4, -13, 0), (POP, 0, .5, 35.9, -11, 0), (iv("brilho"), 0, 1.4, 37.0, -14, .05), (s("mola"), 0, .5, 38.4, -12, 0),
    (s("plim"), 0, .9, 40.6, -9, 0), (s("vup"), 0, .32, 41.3, -10, 0), (s("tum"), 0, .5, 42.07, -7, 0), (WH, 0, 1, 42.65, -12, .05), (s("vuplento"), 0, 1.0, 44.6, -11, .05),
    (POP, 0, .5, 45.9, -11, 0), (s("erro"), 0, .5, 47.9, -14, 0), (iv("brilho"), 0, 1.2, 49.8, -15, .05), (s("plim"), 0, .9, 51.2, -9, 0), (WH, 0, 1, 52.1, -12, .05), (s("vuplento"), 0, 1.0, 54.0, -11, .05),
    (POP, 0, .5, 54.9, -11, 0), (s("vup"), 0, .32, 56.4, -11, 0), (s("vup"), 0, .32, 57.2, -11, 0), (s("vup"), 0, .32, 57.8, -11, 0), (POP, 0, .5, 60.2, -10, 0), (s("erro"), 0, .5, 60.95, -16, 0), (iv("bip"), 0, .1, 61.85, -9, 0), (s("plim"), 0, .9, 62.2, -10, 0), (s("vup"), 0, .32, 63.3, -7, 0),
    *[(WH, 0, .6, t, -15, .05) for t in (63.65, 64.5, 65.35, 66.2)], (s("chuva"), 0, .9, 64.55, -15, .1), *[(iv("tique"), 0, .12, 63.9 + i * .22, -14, 0) for i in range(14)],
    *[(s("vup"), 0, .32, 67.1 + (f - 8) / 30, -5, 0) for f in (8, 22, 36, 51)], (s("pof"), 0, .4, 69.3, -3, 0), (s("mola"), 0, .5, 69.4, -13, 0),
    (s("vuplento"), 0, 1.0, 69.7, -11, .05), *[(iv("bip"), 0, .1, t, -15, 0) for t in (70.6, 72.2, 74.0, 75.6)], (iv("brilho"), 0, 1.2, 76.4, -13, .05), (s("plim"), 0, .9, 76.7, -10, 0),
    (s("tum"), 0, .5, 78.6, -5, 0), (s("gelo"), 0, 2.2, 80.2, -7, .02), (s("coracao"), 0, 1, 79.2, -7, 0), (s("coracao"), 0, 1, 81.3, -8, 0), (s("coracao"), 0, 1, 82.3, -8, 0), (s("coracao"), 0, 1, 83.3, -8, 0), (iv("gaveta"), 0, .6, 84.3, -12, 0),
    (s("plim"), 0, .9, 87.0, -10, 0), (s("mar"), 0, 12, 88.0, -13, .8), (s("mar"), 0, 12, 99.6, -13, .8), *[(s("coracao"), 0, 1, 90.5 + t, -10, 0) for t in (0, 1.1, 2.3, 3.6, 5.0)], (s("plim"), 0, .9, 103.6, -11, 0), (s("sino"), 0, 3, 106.6, -13, .05),
    (s("espada"), 0, 1.0, 115.9, -15, .05), (iv("brilho"), 0, 1.2, 116.4, -14, .05), (s("espada"), 0, 1.6, 118.5, -9, 0), (s("sino"), 0, 3, 119.3, -11, .05), (iv("brilho"), 0, 1.4, 123.9, -10, .05),
    (s("coracao"), 0, 1, 127.4, -7, 0), (iv("bip"), 0, .1, 128.35, -10, 0), (s("coracao"), 0, 1, 128.6, -5, 0), (s("despertar"), 0, 5.5, 129.05, -2, .02), (s("giro"), 0, 2.9, 130.4, -7, .05), (s("tum"), 0, .5, 132.95, 0, 0), (iv("carimbo"), 0, .5, 133.5, -8, 0), (s("plim"), 0, .9, 133.5, -8, 0),
    (s("vup"), 0, .32, 135.35, -6, 0), (iv("desce"), 0, 1, 136.1, -13, .05), *[(iv("gaveta"), 0, .5, 137.6 + i * .42, -14, 0) for i in range(6)], (iv("bip"), 0, .1, 140.2, -10, 0), (iv("gaveta"), 0, .6, 141.5, -9, 0), (s("erro"), 0, .5, 141.9, -13, 0),
    (POP, 0, .5, 143.8, -11, 0), (s("erro"), 0, .5, 145.0, -13, 0), (s("mar"), 1, 6.3, 146.4, -10, .3), (iv("glitch"), 0, 1.2, 152.8, -20, .1), (iv("brilho"), 0, 1.4, 153.5, -15, .05),
    (s("vup"), 0, .32, 156.9, -8, 0), (s("vuplento"), 0, 1.2, 157.0, -9, .05), (s("mola"), 0, .5, 157.75, -11, 0), (s("espada"), 0, .8, 160.95, -15, .05), (s("vup"), 0, .32, 161.45, -5, 0), (s("plac"), 0, .7, 161.75, 3, 0), (iv("desce"), 0, 1, 161.95, -14, .05), (iv("carimbo"), 0, .5, 162.55, -8, 0),
    (WH, 0, 1, 165.0, -13, .05), (POP, 0, .5, 165.4, -10, 0), (s("mar"), 2, 7.2, 166.5, -19, .5), (s("giro"), 0, 1.5, 172.2, -6, .03)]
arg = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav"]; fc = []; n = 1
for i, (f, a, b, ss, g) in enumerate(MUSIC):
    arg += ["-stream_loop", "-1", "-ss", str(ss), "-i", f]; d = b - a
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{d:.2f},asetpts=N/SR/TB,volume={g}dB,afade=t=in:d=0.15,afade=t=out:st={max(0, d - .35):.2f}:d=0.35,adelay={int(a * 1000)}:all=1[m{i}]"); n += 1
fc.append("".join(f"[m{i}]" for i in range(len(MUSIC))) + f"amix=inputs={len(MUSIC)}:normalize=0,apad,atrim=0:{DUR}[mus]")
for k, (f, ss, d, at, g, fd) in enumerate(ev):
    arg += ["-ss", str(ss), "-t", str(d), "-i", f]; fa = f",afade=t=in:d={fd},afade=t=out:st={max(0, d - fd)}:d={fd}" if fd else ""
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB{fa},adelay={int(at * 1000)}:all=1[e{k}]"); n += 1
fc.append("[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][vs]"); fc.append("[mus][vs]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=300[md]")
fc.append("".join(f"[e{k}]" for k in range(len(ev))) + f"amix=inputs={len(ev)}:normalize=0,volume=-7dB[fx]"); fc.append(f"[v][md][fx]amix=inputs=3:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
open("filtro.txt", "w").write(";".join(fc)); subprocess.run(arg + ["-/filter_complex", "filtro.txt", "-map", "[out]", "-ar", "48000", "mix.wav"], check=True); os.remove("filtro.txt"); print("ok mix.wav")
