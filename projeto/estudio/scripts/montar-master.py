# MASTER de um vídeo renderizado em blocos (mini curso de 15/12/2026, módulo 9).
#   python montar-master.py <pasta_dos_blocos> <audio.wav> <saida.mp4> [--quadros N] [--celular saida_1080.mp4] [--preset medium]
# 1. confere os blocos: mesmo formato, 60/1, quantos quadros (a soma tem de bater com --quadros)
# 2. áudio: uma trilha só, levada a -14 LUFS e -1,5 dBTP (loudnorm em duas passagens), AAC 48 kHz 320k
# 3. vídeo: se os blocos já saíram em BT.709 com faixa de TV, junta sem recomprimir (-c copy);
#    senão (blocos antigos: yuvj420p / faixa cheia / bt470bg), recomprime UMA vez convertendo a matriz de cor de verdade
# 4. GOP de 30 (metade de 60), 2 B-frames, faststart, marcas BT.709 completas; confere tudo no fim.
#    --celular: faz também uma cópia 1080x1920 (TikTok e Reels reduzem para isso de qualquer jeito).
import glob, json, os, re, subprocess, sys

def roda(c, **k): return subprocess.run(c, capture_output=True, text=True, **k)
def sonda(arq, campos="stream=codec_type,width,height,pix_fmt,color_space,color_range,color_transfer,color_primaries,r_frame_rate,avg_frame_rate"):
    return json.loads(roda(["ffprobe", "-v", "error", "-show_entries", campos, "-of", "json", arq]).stdout)
def quadros(arq): return int(roda(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", arq]).stdout.strip())

a = sys.argv[1:]
if len(a) < 3: sys.exit(__doc__ if __doc__ else "uso: montar-master.py blocos audio.wav saida.mp4 [--quadros N] [--celular saida.mp4]")
pasta, audio, saida = a[0], a[1], a[2]
esperado = int(a[a.index("--quadros") + 1]) if "--quadros" in a else None
celular = a[a.index("--celular") + 1] if "--celular" in a else None
PRESET = a[a.index("--preset") + 1] if "--preset" in a else "medium"  # slow = arquivo menor, ~3x mais demorado no notebook
blocos = sorted(f for f in glob.glob(os.path.join(pasta, "*.mp4")) if not f.endswith(".tmp.mp4"))
if not blocos: sys.exit("nenhum bloco em " + pasta)

# ---- 1. blocos ----
v0 = [s for s in sonda(blocos[0])["streams"] if s["codec_type"] == "video"][0]
chave = lambda s: (s["width"], s["height"], s["pix_fmt"], s.get("color_space"), s.get("color_range"), s["r_frame_rate"])
tot, erros = 0, []
for b in blocos:
    ss = sonda(b)["streams"]; v = [s for s in ss if s["codec_type"] == "video"][0]
    if chave(v) != chave(v0): erros.append(f"{os.path.basename(b)}: formato diferente {chave(v)}")
    if any(s["codec_type"] == "audio" for s in ss): erros.append(f"{os.path.basename(b)}: bloco com áudio (renderize com --muted)")
    if v["r_frame_rate"] != v.get("avg_frame_rate"): erros.append(f"{os.path.basename(b)}: taxa variável {v['r_frame_rate']} x {v.get('avg_frame_rate')}")
    tot += quadros(b)
print(f"blocos: {len(blocos)}  quadros: {tot}" + (f"  (esperado {esperado})" if esperado else ""))
if esperado and tot != esperado: erros.append(f"faltam ou sobram quadros: {tot} x {esperado}")
for e in erros: print("  ERRO", e)
if erros and "--forcar" not in a: sys.exit("corrija os blocos (ou use --forcar)")
lista = os.path.join(pasta, "lista.txt")
open(lista, "w").write("".join(f"file '{os.path.basename(b)}'\n" for b in blocos))
fps = eval(v0["r_frame_rate"])
cor_ok = v0["pix_fmt"] == "yuv420p" and v0.get("color_space") == "bt709" and v0.get("color_range") in ("tv", None)

# ---- 2. áudio: medir e normalizar ----
med = roda(["ffmpeg", "-hide_banner", "-i", audio, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).stderr
m = json.loads(med[med.rindex("{"):med.rindex("}") + 1])
filtro_a = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
            f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000")
print(f"áudio antes: {m['input_i']} LUFS, pico {m['input_tp']} dBTP")

# ---- 3. vídeo ----
marcas = ["-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv"]
gop = ["-g", str(round(fps / 2)), "-keyint_min", str(round(fps / 2)), "-sc_threshold", "0", "-bf", "2", "-flags", "+cgop"]
SP = ",setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"  # sem isto o x264 grava primaries/transfer como "unknown"
def x264(vf, crf="16"): return ["-vf", vf + SP, "-c:v", "libx264", "-preset", PRESET, "-crf", crf, "-profile:v", "high", "-pix_fmt", "yuv420p", "-tune", "animation", *gop, *marcas]
entrada = ["-f", "concat", "-safe", "0", "-i", lista, "-i", audio]
if cor_ok: video = ["-c:v", "copy"]; print("vídeo: blocos já em BT.709 -> junta sem recomprimir")
else:
    origem = "bt601" if v0.get("color_space") in ("bt470bg", "smpte170m", None) else v0["color_space"]
    faixa = "pc" if v0.get("color_range") == "pc" or v0["pix_fmt"].startswith("yuvj") else "tv"
    conv = f"scale=in_color_matrix={origem}:in_range={faixa}:out_color_matrix=bt709:out_range=tv:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p"
    video = x264(conv); print(f"vídeo: blocos em {v0['pix_fmt']}/{v0.get('color_space')}/{v0.get('color_range')} -> converte para BT.709 (recomprime uma vez)")
r = roda(["ffmpeg", "-y", "-v", "error", *entrada, "-map", "0:v:0", "-map", "1:a:0", *video, "-af", filtro_a, "-c:a", "aac", "-b:a", "320k", "-ar", "48000",
          "-movflags", "+faststart", saida])
if r.returncode: sys.exit(r.stderr)
if celular:
    r = roda(["ffmpeg", "-y", "-v", "error", "-i", saida, "-map", "0", *x264("scale=1080:1920:flags=lanczos,format=yuv420p", "18"), "-c:a", "copy", "-movflags", "+faststart", celular])
    if r.returncode: sys.exit(r.stderr)

# ---- 4. conferir ----
for arq in [saida] + ([celular] if celular else []):
    s = sonda(arq, "stream=codec_type,width,height,pix_fmt,color_space,color_range,color_primaries,color_transfer,r_frame_rate,duration:format=duration")
    v = [x for x in s["streams"] if x["codec_type"] == "video"][0]; au = [x for x in s["streams"] if x["codec_type"] == "audio"]
    dv, da = float(v["duration"]), float(au[0]["duration"]) if au else 0
    n = quadros(arq)
    print(f"\n{arq}: {v['width']}x{v['height']} {v['pix_fmt']} {v.get('color_space')}/{v.get('color_primaries')}/{v.get('color_transfer')}/{v.get('color_range')}  {v['r_frame_rate']}  {n} quadros")
    print(f"  duração vídeo {dv:.3f} s, áudio {da:.3f} s" + ("  <- DIFERENÇA MAIOR QUE 1 QUADRO" if abs(dv - da) > 1 / fps else ""))
    if n != tot: print(f"  ERRO: {n} quadros no master x {tot} nos blocos")
    if v.get("color_space") != "bt709": print("  ERRO: cor não ficou BT.709")
    lo = roda(["ffmpeg", "-hide_banner", "-i", arq, "-af", "loudnorm=I=-14:TP=-1.5:print_format=json", "-f", "null", "-"]).stderr
    lm = json.loads(lo[lo.rindex("{"):lo.rindex("}") + 1]); print(f"  áudio: {lm['input_i']} LUFS, pico {lm['input_tp']} dBTP")
