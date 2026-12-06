# TRAVAS do vídeo pronto (o que dá para medir não fica em lembrete: o vídeo não sai se falhar).
# Diferente do short_qa.py (que só relata), aqui cada item é PASSOU ou BARRADO, e o script sai com erro se algo barrar.
# Uso: python scripts/travas_video.py <video.mp4> [planejados.json]
#   planejados.json (opcional): {"flash": [72, 76], "planned": [[a, b], ...]}  quadros de flash/corte que podem pular
# Travas:
#   1 formato: 1080x1920 ou 1440x2560, 30 fps, com áudio
#   2 volume: -16 a -13 LUFS integrado, pico real <= -1 dBTP
#   3 áudio não corta: o último 0,1 s está baixinho (a fala não termina cortada)
#   4 quadro preto ou branco fora do planejado
#   5 quadro corrompido (pulo brusco no meio de um plano)
#   6 imagem parada: nenhum trecho de mais de 1,5 s sem nada mexer (regra "nada fica parado")
import json, subprocess, sys
import numpy as np

vid = sys.argv[1]
meta = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else {}
planned = set()
for a, b in meta.get("planned", []) + ([meta["flash"]] if "flash" in meta else []):
    planned.update(range(a - 1, b + 2))
run = lambda *a: subprocess.run(a, capture_output=True, text=True)
res = []
def trava(nome, ok, info):
    res.append(ok); print(f"[{'PASSOU' if ok else 'BARRADO'}] {nome}: {info}")

pr = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate", "-of", "json", vid).stdout)
v = next(s for s in pr["streams"] if s["codec_type"] == "video")
au = [s for s in pr["streams"] if s["codec_type"] == "audio"]
fps = eval(v["r_frame_rate"])
trava("1 formato", (v["width"], v["height"]) in ((1080, 1920), (1440, 2560)) and abs(fps - 30) < 0.01 and bool(au),
      f"{v['width']}x{v['height']}, {fps:g} fps, áudio {'sim' if au else 'NÃO'}")

if au:
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    tail = e[e.rfind("Summary:"):]
    I = float(tail.split("I:")[1].split("LUFS")[0]); P = float(tail.split("Peak:")[1].split("dBFS")[0])
    trava("2 volume", -16 <= I <= -13 and P <= -1.0, f"{I:.1f} LUFS, pico {P:.1f} dBTP (alvo -16..-13 e <= -1)")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vid, "-map", "0:a:0", "-ac", "1", "-ar", "8000", "-f", "f32le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32)
    end = 20 * np.log10(np.sqrt(np.mean(a[-800:] ** 2)) + 1e-9)
    trava("3 áudio não corta", end < -35, f"último 0,1 s a {end:.0f} dB (precisa < -35)")

W, H = 90, 160
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
n = len(F); mean = F.mean((1, 2)) / 255
bw = [i for i in range(n) if (mean[i] < 0.04 or mean[i] > 0.93) and i not in planned]
trava("4 preto/branco", not bw, f"{len(bw)} quadro(s) {bw[:8]}" if bw else "nenhum")

diff = np.abs(np.diff(F, axis=0)).mean((1, 2))
med = np.array([np.median(diff[max(0, i - 8):i + 9]) for i in range(len(diff))])
# pulo brusco que VOLTA no quadro seguinte = quadro corrompido (corte de cena não volta)
bad = [i + 1 for i in range(len(diff) - 1) if diff[i] > 4 * med[i] + 2 and diff[i + 1] > 4 * med[i] + 2 and (i + 1) not in planned
       and np.abs(F[i + 2] - F[i]).mean() < 0.5 * diff[i]]
trava("5 quadro corrompido", not bad, f"{len(bad)} quadro(s) {bad[:8]}" if bad else "nenhum")

still = diff < 0.12  # quase nada muda (o "creep" mais lento da câmera fica acima disso)
runs, s0 = [], None
for i, st in enumerate(list(still) + [False]):
    if st and s0 is None: s0 = i
    if not st and s0 is not None:
        if i - s0 >= 8: runs.append((s0, i))
        s0 = None
longos = [(a, b) for a, b in runs if (b - a) / fps > 1.5]
tot = sum(b - a for a, b in runs) / fps
trava("6 imagem parada", not longos, (f"trechos parados > 1,5 s: " + ", ".join(f"{a / fps:.1f}-{b / fps:.1f} s" for a, b in longos)) if longos
      else f"nenhum trecho longo (total de quase-parado: {tot:.1f} s)")

print("RESULTADO:", "PODE ENTREGAR" if all(res) else f"BARRADO ({res.count(False)} trava(s))")
sys.exit(0 if all(res) else 1)
