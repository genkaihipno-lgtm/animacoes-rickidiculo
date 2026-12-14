# Som do Ivou parte 6: voz (Mário, com as mesmas folgas do vídeo) + trilha Incompetech + efeitos (sons/ com a batida medida, sfx da parte 5).
# Rodar em projeto/ivou-parte6:  python mix6.py  -> mix.wav (48 kHz, 160,5 s, -14 LUFS, -1,5 dBTP)
import subprocess, os, json
DUR = 160.5
FOLGAS = [(0, 0), (56.25, 7), (58.25, 8.2), (95.2, 14.2), (111.3, 18.5)]  # iguais às de nucleo.ts
SONS = {os.path.basename(d["arq"])[:-4]: d for d in json.load(open("../sons/LISTA.json", encoding="utf8"))}
FS = os.path.join("..", "biblioteca", "freesound"); MU = os.path.join("..", "biblioteca", "musica", "incompetech")
WH = os.path.join(FS, "whoosh", "449996__djt4nn3r__whoosh_short_mid.wav"); WH2 = os.path.join(FS, "whoosh", "486234__bennettfilmteacher__whoosh-for-whip-zoom.wav")
POP = os.path.join(FS, "pop", "328119__dsg__pop-9.flac"); MAGIC = os.path.join(FS, "magica-brilho", "511485__mlaudio__cartoon_wink_magic_sparkle.wav")
ev = []
def s(n, at, g=-8, dur=None, ini=0, fd=0.02):
    "som da pasta sons/: a BATIDA dele cai em `at`"
    d = SONS[n]; b = d["batida"] if dur is None else 0; t0 = max(0, at - b); ev.append((os.path.join("..", "sons", d["arq"]), ini, dur or d["dur"], t0, g, fd))
def x(n, at, g=-12, dur=2.0, ini=0, fd=0.02): ev.append((os.path.join("sfx", n + ".wav"), ini, dur, at, g, fd))
def w(at, g=-13, forte=False): ev.append((WH2 if forte else WH, 0, 1.0, at, g, 0.05))
def pop(at, g=-11): ev.append((POP, 0, 0.5, at, g, 0))
def passos(a, b, cad, g=-13):
    i, t = 0, a
    while t < b: s(f"passo-pedra-0{i % 6 + 1}", t, g); i += 1; t += 1 / cad

# --- gancho: corre na parede, escorrega, cai em câmera lenta
passos(0.1, 1.9, 4.2, -9); s("vento-longo-04", 0.4, -14); s("arrastar-01", 1.95, -6); s("vento-longo-03", 2.9, -12); s("camera-lenta", 2.5, -9)
# --- quem sabia a senha?
w(4.5); x("servidor", 4.6, -24, 1.8); x("rua", 8.4, -24, 2.6, 2, 0.4); w(11); x("bip", 11.5, -12, 0.09); x("notificacao", 11.9, -12, 0.6); x("glitch", 14.8, -16, 2.0, 0, 0.1); x("batida", 15.3, -8, 1.0)
w(17.1); [pop(17.6 + 0.35 * i, -16) for i in range(8)]; x("carimbo", 22.9, -8, 0.5); x("cofre", 23.4, -14, 1.0)
for t in (25.6, 28.0, 30.3): x("notificacao", t, -15, 0.6)
w(32.5); x("bip", 33.6, -13, 0.09); x("bip", 33.8, -13, 0.09); s("energia-zumbido-02", 34.4, -14)
w(35.3); x("rua", 35.3, -20, 5.8, 0, 0.4); s("porta-carro-01", 37.2, -9); x("lapis", 39.4, -8, 0.6); x("rua", 41.15, -18, 6.2, 5, 0.4); w(43.35, -15); s("porta-carro-02", 45.0, -8); s("corpo-pesado", 45.2, -12) if "corpo-pesado" in SONS else None; x("impacto", 45.5, -10, 1.2)
s("energia-zumbido-01", 48.6, -11)
# --- a ciência do tênis
w(49.7); [pop(t, -13) for t in (50.6, 51.6, 53.0, 54.2)]
# --- perseguição
passos(56.35, 57.9, 4.4, -8); s("vento-golpe-13", 57.35, -8); s("arrastar-04", 58.2, -5); s("mega-vento-01", 58.3, -8); s("soco-forte-01", 59.05, -4); s("corpo-no-chao-02", 59.15, -6)
passos(59.45, 60.1, 4, -9); s("tapa-07", 60.15, -8); passos(60.3, 61.4, 4.4, -8); s("vento-longo-01", 61.75, -6); passos(62.05, 63.1, 4.4, -8); s("arrastar-02", 63.2, -5)
w(63.4); pop(64.1, -13); s("vento-longo-02", 65.8, -8); s("arrancada", 65.6, -7, 2.0, 0, 0.3); s("gemido-esforco-03", 65.45, -12); s("corpo-no-chao-01", 66.42, -4); s("bloqueio-01", 66.43, -10)
[s("motor-loop-01", 67.0 + 0.4 * i, -13, 0.6, 0.1, 0.1) for i in range(4)]; w(67.35)
# --- a lanterna do passado
x("rua", 68.4, -24, 2.9, 3, 0.4); w(71.3); s("energia-zumbido-04", 72.3, -13); x("brilho", 75.0, -14, 1.2); s("campo-loop", 76.0, -22, 3.0, 0, 0.5); w(79); s("energia-zumbido-03", 80.4, -14)
x("tique", 82.35, -8, 0.1); s("campo-loop", 82.5, -15, 5.0, 0, 0.5); x("brilho", 83.4, -11, 1.2); x("batida", 86.9, -6, 1.0); s("alarme-02", 87.15, -14)
w(87.5); [x("tique", t, -11, 0.1) for t in (89.2, 89.6, 90.0, 90.4)]; s("computador-01", 92.2, -20, 3.2, 0, 0.3); x("desce", 94.6, -11, 1.0)
w(95.5); [x("moeda", 96.0 + 0.4 * i, -14, 0.6) for i in range(6)]; ev.append((MAGIC, 0, 1.0, 98.5, -13, 0.05))
s("alarme-02", 100.9, -10); s("robo-03", 101.2, -9); x("robo", 101.3, -9, 2.0, 0, 0.1); s("robo-05", 102.4, -11)
# --- a luta na chuva
s("chuva", 103.35, -20, 19.0, 0, 0.6); s("tapa-03", 103.47, -5); s("gemido-esforco-01", 103.6, -10); passos(103.4, 105.0, 3.4, -13); s("gemido-esforco-05", 104.5, -12); s("vento-golpe-05", 105.0, -6); s("arrastar-07", 105.1, -8); s("corpo-no-chao-06", 105.54, -3); s("pancada-04", 105.55, -8)
s("vento-golpe-13", 105.5, -8); passos(106.9, 107.5, 5, -8)
for i in range(3): s(f"metal-batida-0{i + 2}", 107.58 + 0.24 * i, -9)
s("vento-longo-01", 108.4, -6); s("metal-caindo-02", 108.6, -5); s("bloqueio-05", 108.6, -3); s("pulo-queda-03", 108.95, -5)
s("vento-longo-05", 111.15, -5); s("escudo-04", 111.3, -10)
# --- a capa
w(111.9); s("campo-loop", 113, -24, 5.0, 0, 0.5); s("teleporte-01", 119.3, -7); ev.append((MAGIC, 0, 1.0, 119.3, -12, 0.05)); s("vento-golpe-05", 120.15, -9); s("soco-forte-02", 120.35, -2); s("corpo-no-chao-04", 120.4, -7); s("maquina-desligando", 121.9, -10)
x("batida", 122.6, -10, 1.0); s("alarme-02", 124.0, -14); x("glitch", 124.1, -16, 1.4, 0, 0.1)
s("chuva", 125.4, -20, 4.5, 8, 0.6); s("vento-golpe-03", 125.8, -5); s("metal-caindo-01", 126.02, -3); s("pancada-08", 126.03, -6); s("robo-01", 127.15, -8); s("robo-04", 127.4, -9); s("vento-longo-01", 127.9, -9); x("impacto", 128.4, -8, 1.6)
s("multidao", 127.8, -24, 2.4, 0, 0.5)
# --- o conserto
x("teclado", 130.1, -11, 1.2); x("brilho", 131.35, -14, 1.0); x("tampa", 132.35, -6, 0.6); w(133.2); [x("chave", 133.9 + 1.05 * i, -12, 0.6) for i in range(5)]
w(139.9); x("chave", 142.0, -12, 0.6)
x("servidor", 143.4, -22, 4.0, 0, 0.4); x("tique", 144.4, -8, 0.1); s("energia-zumbido-04", 145.6, -13); s("campo-loop", 146.4, -16, 4.4, 0, 0.6); s("teleporte-02", 147.0, -12); x("batida", 149.2, -5, 1.0)
w(150.9); pop(151.7); x("gaveta", 152.9, -9, 0.6); pop(154.4)
w(156.2); x("batida", 157.0, -10, 1.0); s("energia-zumbido-01", 158.0, -13); pop(158.3, -13); x("impacto", 159.9, -5, 0.6)

MUSIC = [("Hitman.mp3", 0, 4.75, 0, -14), ("Investigations.mp3", 4.5, 17.3, 0, -18), ("Spy Glass.mp3", 17.1, 35.5, 0, -18), ("Sneaky Snitch.mp3", 35.3, 45.2, 0, -19), ("Crypto.mp3", 45.0, 56.5, 0, -18),
    ("Volatile Reaction.mp3", 56.2, 68.6, 0, -12), ("Thinking Music.mp3", 68.4, 83.5, 0, -17), ("Dark Fog.mp3", 83.35, 101.3, 0, -14), ("Aggressor.mp3", 101.2, 112.1, 0, -14), ("Crypto.mp3", 111.9, 122.3, 20, -18),
    ("Impact Prelude.mp3", 125.3, 130.0, 0, -13), ("Carefree.mp3", 129.9, 143.6, 0, -20), ("Ghost Story.mp3", 143.4, 156.4, 0, -15), ("Unseen Horrors.mp3", 156.2, DUR, 0, -15)]

args = ["ffmpeg", "-y", "-v", "error", "-i", "voice.wav"]; fc = []; n = 1
fc.append(f"[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit={len(FOLGAS)}" + "".join(f"[p{i}]" for i in range(len(FOLGAS))))
for i, (a, f) in enumerate(FOLGAS):
    b = FOLGAS[i + 1][0] if i + 1 < len(FOLGAS) else 999
    fc.append(f"[p{i}]atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.01,adelay={int((a + f) * 1000)}:all=1[q{i}]")
fc.append("".join(f"[q{i}]" for i in range(len(FOLGAS))) + f"amix=inputs={len(FOLGAS)}:normalize=0,apad,atrim=0:{DUR},asplit=2[v][vsc]")
for i, (fn, a, b, ss, g) in enumerate(MUSIC):
    args += ["-stream_loop", "-1", "-ss", str(ss), "-i", os.path.join(MU, fn)]; d = b - a
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:{d:.2f},asetpts=N/SR/TB,volume={g}dB,afade=t=in:d=0.3,afade=t=out:st={max(0, d - 0.6):.2f}:d=0.6,adelay={int(a * 1000)}:all=1[m{i}]"); n += 1
fc.append("".join(f"[m{i}]" for i in range(len(MUSIC))) + f"amix=inputs={len(MUSIC)}:normalize=0,apad,atrim=0:{DUR}[mus]")
for k, (f, ss, d, at, g, fd) in enumerate(ev):
    assert os.path.exists(f), f
    args += ["-ss", str(ss), "-t", str(d), "-i", f]; fade = f",afade=t=in:d={min(fd, 0.004) if fd < 0.03 else fd},afade=t=out:st={max(0, d - max(fd, 0.02)):.3f}:d={max(fd, 0.02)}"
    fc.append(f"[{n}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB{fade},adelay={int(at * 1000)}:all=1[e{k}]"); n += 1
fc.append("[mus][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[mduck]")
fc.append("".join(f"[e{k}]" for k in range(len(ev))) + f"amix=inputs={len(ev)}:normalize=0,volume=-4dB[fx]")
fc.append(f"[v][mduck][fx]amix=inputs=3:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
open("mix_filtro.txt", "w").write(";\n".join(fc))
subprocess.run(args + ["-/filter_complex", "mix_filtro.txt", "-map", "[out]", "-ar", "48000", "mix.wav"], check=True); os.remove("mix_filtro.txt")
print("ok mix.wav", len(ev), "efeitos")
