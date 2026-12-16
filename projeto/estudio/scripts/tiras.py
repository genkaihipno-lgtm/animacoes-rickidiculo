# TIRAS de 12 quadros SEGUIDOS (mini curso de 15/12/2026, módulo 10): foto espaçada esconde salto, quadro repetido e pé deslizando.
#   python tiras.py <video.mp4> <t1> [t2 ...] [--saida pasta] [--modo normal|fantasma|diferenca|cinza|espelho]
# normal: 12 quadros a partir de t-6 · fantasma: onion skin (8 quadros somados: arcos e pé deslizando)
# diferenca: só o que mudou (parado, z-fighting, linha tremendo) · cinza: valores · espelho: assimetria e erro de desenho
# Tudo a 360 px de largura, o tamanho real do vídeo no celular.
import os, subprocess, sys
a = sys.argv[1:]
if len(a) < 2: sys.exit("uso: tiras.py video.mp4 t1 [t2 ...] [--saida pasta] [--modo normal]")
opt = lambda k, d: a[a.index(k) + 1] if k in a else d
VID, SAI, MODO = a[0], opt("--saida", "tiras"), opt("--modo", "normal")
ts = [float(x) for x in a[1:] if x.replace(".", "", 1).isdigit()]
os.makedirs(SAI, exist_ok=True)
fps = eval(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", VID], capture_output=True, text=True).stdout.strip())
extra = {"normal": "", "fantasma": "tmix=frames=8,", "diferenca": "tblend=all_mode=difference,eq=brightness=0.05:contrast=4,", "cinza": "format=gray,", "espelho": "hflip,"}[MODO]
for t in ts:
    ini = max(0, t - 6 / fps); out = os.path.join(SAI, f"tira_{MODO}_{t:07.2f}.jpg")
    vf = f"{extra}scale=360:-2,drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='%{{frame_num}}':start_number={round(ini * fps)}:x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.5,tile=6x2:padding=4:color=0x222222"
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{ini:.4f}", "-i", VID, "-frames:v", "1", "-vf", vf.replace("-frames", ""), "-update", "1", out], capture_output=True, text=True)
    print(out if not r.returncode else r.stderr.strip()[-300:])
